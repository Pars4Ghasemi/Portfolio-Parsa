import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { locales, type Locale } from "@/i18n/config";
import { parseFrontmatter, type FrontmatterValue } from "./frontmatter";

/**
 * Content access layer. Pages only use the exports below; a later phase can
 * replace the file reads with Supabase queries without touching pages.
 * Everything is resolved at build time (static export).
 */

export interface ProjectSummary {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  featured?: boolean;
  /** ISO date; used for ordering only. */
  date: string;
  problem?: string;
  method?: string;
  result?: string;
  repo?: string;
  demo?: string;
}
export interface Project extends ProjectSummary {
  body: string;
}
export interface PostSummary {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  readingMinutes: number;
}
export interface Post extends PostSummary {
  body: string;
}

const ROOT = path.join(process.cwd(), "src", "content");
const WORDS_PER_MINUTE = 200;

type Kind = "projects" | "posts";
type Raw = { slug: string; data: Record<string, FrontmatterValue>; body: string; file: string };

const fail = (file: string, msg: string): never => {
  throw new Error(`[content] ${file}: ${msg}`);
};
const str = (r: Raw, key: string, required = true): string | undefined => {
  const v = r.data[key];
  if (v === undefined) return required ? fail(r.file, `missing "${key}"`) : undefined;
  if (typeof v !== "string" || v === "") return fail(r.file, `"${key}" must be a non-empty string`);
  return v;
};
const list = (r: Raw, key: string, required: boolean): string[] => {
  const v = r.data[key];
  if (v === undefined) return required ? fail(r.file, `missing "${key}"`) : [];
  if (!Array.isArray(v) || (required && v.length === 0)) return fail(r.file, `"${key}" must be a list`);
  return v;
};
const bool = (r: Raw, key: string): boolean | undefined => {
  const v = r.data[key];
  if (v === undefined) return undefined;
  return typeof v === "boolean" ? v : fail(r.file, `"${key}" must be true or false`);
};
const isoDate = (r: Raw): string => {
  const d = str(r, "date")!;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(Date.parse(d))) fail(r.file, `"date" must be ISO YYYY-MM-DD, got "${d}"`);
  return d;
};
const url = (r: Raw, key: string): string | undefined => {
  const v = str(r, key, false);
  if (v !== undefined && !/^https?:\/\//.test(v)) fail(r.file, `"${key}" must be an http(s) URL`);
  return v;
};

const FILE_RE = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.(en|de)\.md$/;

function readAll(kind: Kind): Record<Locale, Raw[]> {
  const dir = path.join(ROOT, kind);
  const out: Record<Locale, Raw[]> = { en: [], de: [] };
  for (const name of readdirSync(dir)) {
    if (name.startsWith(".") || name === "README.md") continue;
    const m = FILE_RE.exec(name);
    const file = `src/content/${kind}/${name}`;
    if (!m) throw new Error(`[content] ${file}: file name must be <slug>.<en|de>.md (lowercase, hyphens)`);
    const { data, body } = parseFrontmatter(readFileSync(path.join(dir, name), "utf8"), file);
    if (data.draft === true) continue;
    out[m[2] as Locale].push({ slug: m[1], data, body, file });
  }
  // Every published slug must exist in all languages.
  const sets = locales.map((l) => new Set(out[l].map((r) => r.slug)));
  const all = new Set(sets.flatMap((s) => [...s]));
  for (const slug of all) {
    locales.forEach((l, i) => {
      if (!sets[i].has(slug)) {
        throw new Error(`[content] ${kind}/${slug}: missing "${l}" counterpart (${slug}.${l}.md, or it is a draft)`);
      }
    });
  }
  return out;
}

const cache = new Map<Kind, Record<Locale, Raw[]>>();
const load = (kind: Kind): Record<Locale, Raw[]> => {
  let v = cache.get(kind);
  if (!v) cache.set(kind, (v = readAll(kind)));
  return v;
};

const newestFirst = <T extends { date: string; slug: string }>(a: T, b: T) =>
  b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);

const toProject = (r: Raw): Project => ({
  slug: r.slug,
  title: str(r, "title")!,
  summary: str(r, "summary")!,
  date: isoDate(r),
  stack: list(r, "stack", true),
  featured: bool(r, "featured"),
  problem: str(r, "problem", false),
  method: str(r, "method", false),
  result: str(r, "result", false),
  repo: url(r, "repo"),
  demo: url(r, "demo"),
  body: r.body,
});
const toPost = (r: Raw): Post => ({
  slug: r.slug,
  title: str(r, "title")!,
  summary: str(r, "summary")!,
  date: isoDate(r),
  tags: list(r, "tags", false),
  readingMinutes: Math.max(1, Math.ceil(r.body.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE)),
  body: r.body,
});

export function getProjects(lang: Locale): ProjectSummary[] {
  return load("projects")[lang]
    .map(toProject)
    .sort(newestFirst);
}
export function getProject(lang: Locale, slug: string): Project | undefined {
  const r = load("projects")[lang].find((x) => x.slug === slug);
  return r && toProject(r);
}
export const getProjectSlugs = (): string[] => load("projects").en.map((r) => r.slug);

export function getPostList(lang: Locale): PostSummary[] {
  return load("posts")[lang]
    .map(toPost)
    .sort(newestFirst)
    .map((p) => ({ slug: p.slug, title: p.title, summary: p.summary, date: p.date, tags: p.tags, readingMinutes: p.readingMinutes }));
}
export function getPost(lang: Locale, slug: string): Post | undefined {
  const r = load("posts")[lang].find((x) => x.slug === slug);
  return r && toPost(r);
}
export const getPostSlugs = (): string[] => load("posts").en.map((r) => r.slug);

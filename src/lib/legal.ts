import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";
import { parseFrontmatter } from "./frontmatter";

export type LegalPageName = "imprint" | "privacy";

export interface LegalPage {
  title: string;
  /** ISO date of the last substantive change. */
  updated: string;
  body: string;
}

/** Legal pages are Markdown in src/content/legal/<name>.<lang>.md. */
export function getLegalPage(lang: Locale, name: LegalPageName): LegalPage {
  const file = `${name}.${lang}.md`;
  const { data, body } = parseFrontmatter(
    readFileSync(path.join(process.cwd(), "src", "content", "legal", file), "utf8"),
    `legal/${file}`,
  );
  const { title, updated } = data;
  if (typeof title !== "string" || typeof updated !== "string") {
    throw new Error(`[content] legal/${file}: "title" and "updated" are required strings`);
  }
  return { title, updated, body };
}

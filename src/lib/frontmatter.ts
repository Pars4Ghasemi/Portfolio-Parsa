/**
 * Minimal frontmatter parser for the YAML subset used by content files:
 *   key: value            (string, optionally "quoted" or 'quoted')
 *   key: true | false     (boolean)
 *   key: [a, b, c]        (inline list)
 *   key:                  (block list, followed by "- item" lines)
 *     - a
 *   # comment lines and blank lines are ignored
 * Anything else throws, so malformed content fails the build.
 */
export type FrontmatterValue = string | boolean | string[];

export interface ParsedDocument {
  data: Record<string, FrontmatterValue>;
  body: string;
}

const unquote = (raw: string): string => {
  const v = raw.trim();
  if (v.length >= 2 && ((v[0] === '"' && v.at(-1) === '"') || (v[0] === "'" && v.at(-1) === "'"))) {
    return v.slice(1, -1);
  }
  return v;
};

const splitInline = (inner: string): string[] =>
  inner.trim() === "" ? [] : inner.split(",").map(unquote).filter((s) => s !== "");

export function parseFrontmatter(source: string, file: string): ParsedDocument {
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const match = /^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(text);
  if (!match) throw new Error(`[content] ${file}: missing frontmatter block (--- ... ---)`);

  const data: Record<string, FrontmatterValue> = {};
  let listKey: string | null = null;

  match[1].split("\n").forEach((line, i) => {
    const where = `${file}: frontmatter line ${i + 1}`;
    if (line.trim() === "" || line.trim().startsWith("#")) return;

    const item = /^\s+-\s+(.*)$/.exec(line);
    if (item) {
      if (!listKey) throw new Error(`[content] ${where}: list item without a key`);
      (data[listKey] as string[]).push(unquote(item[1]));
      return;
    }

    const kv = /^([A-Za-z][A-Za-z0-9_-]*):(?:\s+(.*))?$/.exec(line);
    if (!kv) throw new Error(`[content] ${where}: cannot parse "${line}"`);
    const [, key, rawValue = ""] = kv;
    if (key in data) throw new Error(`[content] ${where}: duplicate key "${key}"`);

    listKey = null;
    const value = rawValue.trim();
    if (value === "") {
      data[key] = [];
      listKey = key;
    } else if (value === "true" || value === "false") {
      data[key] = value === "true";
    } else if (value.startsWith("[")) {
      if (!value.endsWith("]")) throw new Error(`[content] ${where}: unterminated list`);
      data[key] = splitInline(value.slice(1, -1));
    } else {
      data[key] = unquote(value);
    }
  });

  return { data, body: text.slice(match[0].length).trim() };
}

const fs = require("fs");
const path = require("path");

const base = path.join(__dirname, "../../../RejulineTR/src/pages");
const out = path.join(__dirname, "../lib/content/blog.ts");

for (const [file, locale] of [
  ["tr/Blog.vue", "tr"],
  ["en/Blog.vue", "en"],
]) {
  const src = fs.readFileSync(path.join(base, file), "utf8");
  const start = src.indexOf("const posts = [");
  const end = src.indexOf("]\n\nexport default", start);
  const endAlt = src.indexOf("]\r\n\r\nexport default", start);
  const finalEnd = end !== -1 ? end : endAlt;
  if (start === -1 || finalEnd === -1) {
    console.log("fail", file);
    continue;
  }
  const arrCode = src.slice(start + "const posts = ".length, finalEnd + 1);
  // eslint-disable-next-line no-eval
  const posts = eval(arrCode);
  fs.writeFileSync(
    path.join(__dirname, `../lib/content/blog-${locale}.json`),
    JSON.stringify(posts, null, 2)
  );
  console.log(locale, posts.length);
}

const tr = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../lib/content/blog-tr.json"), "utf8")
);
const en = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../lib/content/blog-en.json"), "utf8")
);

const ts = `import type { Locale } from "@/lib/i18n/config";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  id: string;
  image: string;
  title: string;
  excerpt: string;
  blocks: BlogBlock[];
};

export const blogPosts: Record<Locale, BlogPost[]> = {
  en: ${JSON.stringify(en, null, 2)} as BlogPost[],
  tr: ${JSON.stringify(tr, null, 2)} as BlogPost[],
};
`;

fs.writeFileSync(out, ts);
console.log("wrote blog.ts");

// Imports (or updates) a blog post from scripts/blog-posts/<slug>.md into the
// NewsPost table so it appears in the admin dashboard and on /news.
//
// Usage (from the project root, with the Node environment activated):
//   node scripts/import-blog-post.mjs real-estate-investment-in-north-carolina
//
// The post is created as PUBLISHED. Re-running updates the same slug.
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient } from "@prisma/client";

const name = process.argv[2];
if (!name || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Usage: node scripts/import-blog-post.mjs <post-file-name-without-.md>");
  process.exit(1);
}

// Load DATABASE_URL from .env when it is not already in the environment.
if (!process.env.DATABASE_URL && existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split(/\r?\n/)) {
    const match = /^\s*DATABASE_URL\s*=\s*(.*)\s*$/.exec(line);
    if (match) process.env.DATABASE_URL = match[1].replace(/^['"]|['"]$/g, "");
  }
}

const file = resolve("scripts/blog-posts", `${name}.md`);
const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const parts = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
if (!parts) throw new Error("Post file needs front matter between --- lines.");

const meta = {};
for (const line of parts[1].split("\n")) {
  const index = line.indexOf(":");
  if (index > 0) meta[line.slice(0, index).trim()] = line.slice(index + 1).trim();
}
const markdown = parts[2].trim();

for (const key of ["title", "slug", "excerpt", "category", "author", "seoTitle", "seoDescription"]) {
  if (!meta[key]) throw new Error(`Missing front matter field: ${key}`);
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug)) throw new Error("Invalid slug.");

const seo = {
  focusKeyword: meta.focusKeyword || undefined,
  keywords: meta.keywords || undefined,
  canonicalUrl: meta.canonicalUrl || undefined,
  ogImage: meta.ogImage || undefined,
  imageAlt: meta.imageAlt || undefined,
  noindex: meta.noindex === "true" || undefined,
};

const prisma = new PrismaClient();
try {
  const existing = await prisma.newsPost.findUnique({ where: { slug: meta.slug } });
  // Keep an existing (already live) publish date; otherwise publish now. A date in
  // the future would keep the post hidden as "scheduled".
  const keep = existing?.publishedAt && existing.publishedAt <= new Date() ? existing.publishedAt : null;
  const publishedAt = meta.publishedAt ? new Date(meta.publishedAt) : keep ?? new Date();
  const data = {
    title: meta.title,
    slug: meta.slug,
    excerpt: meta.excerpt,
    content: { markdown, seo },
    featuredImage: meta.featuredImage || "",
    category: meta.category,
    author: meta.author,
    status: "PUBLISHED",
    seoTitle: meta.seoTitle,
    seoDescription: meta.seoDescription,
    publishedAt,
  };
  if (existing) {
    await prisma.newsPost.update({ where: { id: existing.id }, data });
    console.log(`Updated post: /news/${meta.slug}`);
  } else {
    await prisma.newsPost.create({ data });
    console.log(`Created post: /news/${meta.slug}`);
  }
} finally {
  await prisma.$disconnect();
}

/**
 * Shape stored in NewsPost.content (JSON column) for blog posts written in the
 * admin editor. Keeping SEO extras inside this JSON avoids a database schema
 * change on the production SQLite file.
 */
export type BlogSeo = {
  focusKeyword?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  imageAlt?: string;
  noindex?: boolean;
};

export type BlogContent = {
  markdown: string;
  seo: BlogSeo;
};

export function parseBlogContent(value: unknown): BlogContent | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (typeof record.markdown !== "string") return null;
  const seo = record.seo && typeof record.seo === "object" ? (record.seo as BlogSeo) : {};
  return { markdown: record.markdown, seo };
}

export function stripMarkdown(markdown: string) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function readingTimeFor(markdown: string) {
  const words = stripMarkdown(markdown).split(" ").filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

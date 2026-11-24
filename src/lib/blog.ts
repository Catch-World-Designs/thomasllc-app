import { prisma } from "@/lib/prisma";
import { parseBlogContent, readingTimeFor, type BlogSeo } from "@/lib/blog-content";
import { getAllNewsArticles, type NewsArticle } from "@/lib/news-data";
import { imageLibrary } from "@/lib/site";

export type PublicPost = Omit<NewsArticle, "content"> & {
  /** Present for posts written in the admin editor. */
  markdown?: string;
  /** Present for the hardcoded legacy articles. */
  legacyContent?: NewsArticle["content"];
  updatedAt: string;
  seo: BlogSeo;
};

function fromLegacy(article: NewsArticle): PublicPost {
  return {
    ...article,
    legacyContent: article.content,
    updatedAt: article.publishedAt,
    seo: {},
  };
}

type Row = Awaited<ReturnType<typeof prisma.newsPost.findFirst>>;

function fromRow(row: NonNullable<Row>): PublicPost | null {
  let parsed = parseBlogContent(row.content);
  if (!parsed) {
    const text = (row.content as { text?: unknown } | null)?.text;
    if (typeof text !== "string") return null;
    parsed = { markdown: text, seo: {} };
  }
  const publishedAt = (row.publishedAt ?? row.createdAt).toISOString();
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    seoTitle: row.seoTitle || row.title,
    seoDescription: row.seoDescription || row.excerpt,
    category: row.category,
    author: row.author,
    publishedAt,
    updatedAt: row.updatedAt.toISOString(),
    featuredImage: row.featuredImage || imageLibrary.founderChicagoTrade,
    imageAlt: parsed.seo.imageAlt || row.title,
    readingTime: readingTimeFor(parsed.markdown),
    markdown: parsed.markdown,
    seo: parsed.seo,
  };
}

async function publishedRows() {
  try {
    const rows = await prisma.newsPost.findMany({
      where: { status: "PUBLISHED", publishedAt: { lte: new Date() } },
      orderBy: { publishedAt: "desc" },
    });
    return rows.map(fromRow).filter((post): post is PublicPost => post !== null);
  } catch (error) {
    // Never take the public site down because the database is unavailable.
    console.error("Could not load blog posts", error);
    return [];
  }
}

/** Database posts merged with the legacy articles, newest first. */
export async function getAllPosts(): Promise<PublicPost[]> {
  const db = await publishedRows();
  const taken = new Set(db.map((post) => post.slug));
  const legacy = getAllNewsArticles().filter((a) => !taken.has(a.slug)).map(fromLegacy);
  return [...db, ...legacy].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getPostBySlug(slug: string): Promise<PublicPost | undefined> {
  return (await getAllPosts()).find((post) => post.slug === slug);
}

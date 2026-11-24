import { z } from "zod";

const status = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
const requiredText = z.string().trim().min(1).max(10_000);
const optionalText = z.string().trim().max(10_000).optional();
const slug = z.string().trim().min(1).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const order = z.number().int().min(0).max(10_000);
const jsonValue = z.unknown().refine(
  (value) => {
    try {
      return JSON.stringify(value).length <= 100_000;
    } catch {
      return false;
    }
  },
  "Content is too large.",
);

const assetUrl = z.string().trim().max(500).refine(
  (value) => !value || value.startsWith("/") || /^https:\/\/[a-z0-9.-]+(?:\/|$)/i.test(value),
  "Asset URL must be local or HTTPS.",
);
const websiteUrl = z.string().trim().max(500).refine(
  (value) => !value || /^https:\/\/[a-z0-9.-]+(?:\/|$)/i.test(value),
  "Website URL must use HTTPS.",
);

const schemas = {
  pages: z.object({
    title: requiredText,
    slug,
    heroTitle: requiredText,
    heroSubtitle: optionalText,
    bodyContent: jsonValue,
    seoTitle: requiredText,
    seoDescription: requiredText,
    seoKeywords: optionalText,
    status,
  }).strict(),
  projects: z.object({
    title: requiredText,
    slug,
    category: requiredText,
    location: optionalText,
    summary: requiredText,
    description: requiredText,
    image: assetUrl.optional(),
    status,
    featured: z.boolean(),
  }).strict(),
  news: z.object({
    title: requiredText,
    slug,
    excerpt: requiredText,
    content: jsonValue,
    featuredImage: assetUrl.optional(),
    category: requiredText,
    author: requiredText,
    status,
    seoTitle: requiredText,
    seoDescription: requiredText,
    publishedAt: z.string().datetime().nullable().optional(),
  }).strict(),
  portfolio: z.object({
    title: requiredText,
    category: requiredText,
    description: requiredText,
    image: assetUrl.optional(),
    order,
  }).strict(),
  companies: z.object({
    name: requiredText,
    description: requiredText,
    industry: requiredText,
    website: websiteUrl.optional(),
    logo: assetUrl.optional(),
    order,
  }).strict(),
};

export const newsCreateSchema = schemas.news.partial({
  featuredImage: true, author: true, seoTitle: true, seoDescription: true, content: true,
}).extend({ status: status.default("DRAFT") });

export type AdminResource = keyof typeof schemas;

export function isAdminResource(value: string): value is AdminResource {
  return value in schemas;
}

export function parseAdminResourcePatch(resource: AdminResource, value: unknown) {
  return schemas[resource].partial().parse(value);
}

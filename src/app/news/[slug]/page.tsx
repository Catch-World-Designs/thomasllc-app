import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { getPostBySlug } from "@/lib/blog";
import { Markdown } from "@/components/site/markdown";
import { imageLibrary, siteConfig } from "@/lib/site";
import { serializeJsonLd } from "@/components/site/json-ld";
import styles from "../news.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPostBySlug(slug);
  if (!article) return {};

  return {
    // Editor-written posts use the exact meta title the SEO editor typed (no site-name suffix).
    title: article.markdown ? { absolute: article.seoTitle || article.title } : article.seoTitle || article.title,
    description: article.seoDescription,
    alternates: { canonical: article.seo.canonicalUrl || `/news/${article.slug}` },
    keywords: article.seo.keywords || article.seo.focusKeyword || undefined,
    robots: article.seo.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: article.title,
      description: article.seoDescription,
      url: `${siteConfig.url}/news/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: [{ url: article.seo.ogImage || article.featuredImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.seoDescription,
      images: [article.seo.ogImage || article.featuredImage],
    },
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPostBySlug(slug);
  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.seoDescription,
    image: [`${siteConfig.url}${article.featuredImage}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      name: article.author,
      url: `${siteConfig.url}/thomas-everette-jr`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/news/${article.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />

      {/* Article Header */}
      <header className={styles.articleHeader}>
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/news">News & Media</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>{article.category}</span>
          </nav>
          <Reveal>
            <p className="eyebrow">{article.category}</p>
            <h1 className={styles.articleDetailTitle}>{article.title}</h1>
            <div className={styles.articleDetailMeta}>
              <span>
                <strong>Published:</strong> {new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
              <span>·</span>
              <span>
                <strong>Author:</strong> {article.author}
              </span>
              <span>·</span>
              <span>
                <strong>Reading time:</strong> {article.readingTime}
              </span>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Featured Image */}
      <section className={styles.articleFeaturedImageSection}>
        <div className="container" style={{ maxWidth: 1040 }}>
          <Reveal>
            <div className={styles.articleFeaturedImage}>
              <Image
                src={article.featuredImage}
                alt={article.imageAlt}
                fill
                priority
                unoptimized={article.featuredImage.startsWith("/uploads/")}
                sizes="(max-width: 1040px) 100vw, 1040px"
              />
            </div>
            <span className={styles.articleImageCaption}>{article.imageAlt}</span>
          </Reveal>
        </div>
      </section>

      {/* Article Body */}
      <article className={styles.articleBodySection}>
        <div className={styles.articleContainer}>
          <Reveal>
            {article.legacyContent?.lead ? (
              <p className={styles.articleLead}>{article.legacyContent.lead}</p>
            ) : null}
            <div className={styles.articleContent}>
              {article.markdown ? <Markdown source={article.markdown} /> : null}
              {article.legacyContent?.sections.map((section, idx) => (
                <div key={idx}>
                  {section.heading ? <h2>{section.heading}</h2> : null}
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              ))}
            </div>

            {article.legacyContent?.keyTakeaways && article.legacyContent.keyTakeaways.length > 0 ? (
              <div className={styles.keyTakeaways}>
                <h3>Key Takeaways</h3>
                <ul>
                  {article.legacyContent.keyTakeaways.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Author Box (founder bio only for posts authored by the founder) */}
            {!article.markdown || /everette/i.test(article.author) ? (
            <div className={styles.articleAuthorBox}>
              <div className={styles.authorAvatar}>
                <Image src={imageLibrary.founderOffice} alt={article.author} fill sizes="72px" />
              </div>
              <div className={styles.authorInfo}>
                <h4>{article.author}</h4>
                <p>
                  Founder & Managing Member of Thomas Everette Jr., LLC. Real estate investor, developer, and entrepreneur
                  focused on commercial, multifamily, and strategic property acquisitions across North Carolina.
                </p>
                <p style={{ marginTop: 8 }}>
                  <Link href="/thomas-everette-jr" style={{ color: "var(--bronze)", fontWeight: 600 }}>
                    Read Full Founder Story →
                  </Link>
                </p>
              </div>
            </div>
            ) : null}

            <div style={{ marginTop: 40 }}>
              <Link href="/news" className="button button-outline">
                <ArrowLeft size={16} aria-hidden="true" />
                Back to News & Media
              </Link>
            </div>
          </Reveal>
        </div>
      </article>

      <CtaBand
        title="Interested in collaborating with our team?"
        text="Contact Thomas Everette Jr., LLC regarding commercial real estate, acquisitions, or development opportunities."
        label="Contact Our Office"
        href="/contact"
      />
    </>
  );
}

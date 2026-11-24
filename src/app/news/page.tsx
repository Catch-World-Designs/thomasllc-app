import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { getAllPosts } from "@/lib/blog";
import { imageLibrary, siteConfig } from "@/lib/site";
import styles from "./news.module.css";

export const metadata: Metadata = {
  title: "News & Media",
  description:
    "Official news, acquisitions, industry perspectives, and company announcements from Thomas Everette Jr., LLC.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: `News & Media | ${siteConfig.name}`,
    description:
      "Official news, acquisitions, industry perspectives, and company announcements from Thomas Everette Jr., LLC.",
    url: `${siteConfig.url}/news`,
    images: [{ url: imageLibrary.founderChicagoTrade }],
  },
  twitter: {
    card: "summary_large_image",
    title: `News & Media | ${siteConfig.name}`,
    description:
      "Official news, acquisitions, industry perspectives, and company announcements from Thomas Everette Jr., LLC.",
    images: [imageLibrary.founderChicagoTrade],
  },
};

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const articles = await getAllPosts();

  return (
    <>
      <section className={styles.newsHero}>
        <div
          className={styles.newsHeroImage}
        >
          <Image
            src={imageLibrary.founderChicagoTrade}
            alt="Thomas Everette Jr. in front of the Chicago Board of Trade building"
            fill
            priority
            sizes="(max-width: 900px) 58vw, 46vw"
          />
        </div>
        <div className="container">
          <Reveal className={styles.newsHeroCopy}>
            <p className="eyebrow">News & Media</p>
            <h1>Company Announcements & Industry Insights</h1>
            <p>
              Stay informed with official updates from Thomas Everette Jr., LLC, covering real estate acquisitions,
              development milestones, market insights, and industry conferences.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.articleGrid}>
            {articles.map((article) => (
              <Link href={`/news/${article.slug}`} className={styles.articleCard} key={article.id}>
                <div className={styles.articleImageWrapper}>
                  <div className={styles.articleImage}>
                    <Image
                      src={article.featuredImage}
                      alt={article.imageAlt}
                      fill
                      unoptimized={article.featuredImage.startsWith("/uploads/")}
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </div>
                  <span className={styles.articleCategoryBadge}>{article.category}</span>
                </div>
                <div className={styles.articleCardBody}>
                  <div>
                    <div className={styles.articleMeta}>
                      <span>{new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                      <span>·</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h2 className={styles.articleCardTitle}>{article.title}</h2>
                    <p className={styles.articleExcerpt}>{article.excerpt}</p>
                  </div>
                  <div className={styles.articleCardFooter}>
                    <span>Read Article</span>
                    <ArrowRight aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Media Relations"
        title="Media & Partnership Inquiries"
        text="For press inquiries, interview requests, or official company statements, please contact our office."
        label="Contact Our Office"
        href="/contact"
      />
    </>
  );
}

import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ContentSections } from "@/components/site/content-sections";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { pageContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(pageContent)
    .filter((slug) => slug !== "news" && slug !== "founder-story" && slug !== "thomas-everette-jr")
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "founder-story") {
    return {
      title: "Thomas Everette Jr. | Founder Story",
      alternates: { canonical: "/thomas-everette-jr" },
    };
  }

  const page = pageContent[slug];
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: `${page.title} | ${siteConfig.name}`,
      description: page.description,
      url: `${siteConfig.url}/${slug}`,
      images: [{ url: page.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | ${siteConfig.name}`,
      description: page.description,
      images: [page.image],
    },
  };
}

export default async function EditorialPage({ params }: PageProps) {
  const { slug } = await params;
  if (slug === "founder-story") {
    redirect("/thomas-everette-jr");
  }
  if (slug === "news") {
    redirect("/news");
  }
  if (slug === "thomas-everette-jr") {
    redirect("/thomas-everette-jr");
  }

  const page = pageContent[slug];
  if (!page) notFound();

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        image={page.image}
        actionLabel={page.ctaLabel}
        actionHref={page.ctaHref}
      />
      <ContentSections sections={page.sections} />
      <CtaBand title={page.ctaTitle} text={page.ctaText} label={page.ctaLabel} href={page.ctaHref} />
    </>
  );
}

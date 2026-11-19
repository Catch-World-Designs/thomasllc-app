import { imageLibrary, siteConfig } from "@/lib/site";
import { pageContent } from "@/lib/content";
import { getNewsArticleBySlug } from "@/lib/news-data";

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function breadcrumbLabel(pathname: string) {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  if (!slug) return "Home";
  if (slug === "news") return "News & Media";
  if (slug.startsWith("news/")) {
    return getNewsArticleBySlug(slug.slice("news/".length))?.title || "Article";
  }
  if (pageContent[slug]) return pageContent[slug].title;
  const labels: Record<string, string> = {
    acquisitions: "Acquisitions",
    "affordable-workforce-housing": "Affordable & Workforce Housing",
    "investor-relations": "Investor Relations",
    contact: "Contact",
    "thomas-everette-jr": "Thomas Everette Jr.",
    "privacy-policy": "Privacy Policy",
    "terms-of-use": "Terms of Use",
  };
  return labels[slug] || slug.replaceAll("-", " ");
}

export function JsonLd({ nonce, pathname = "/" }: { nonce?: string; pathname?: string }) {
  const telephoneNumbers = siteConfig.phoneNumbers.map((phone) => phone.number);
  const cleanPathname = pathname.split("?")[0].replace(/\/$/, "") || "/";
  const isHome = cleanPathname === "/";
  const segments = cleanPathname.split("/").filter(Boolean);
  const breadcrumb = !isHome
    ? {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          ...(segments.length > 1
            ? [{ "@type": "ListItem", position: 2, name: segments[0] === "news" ? "News & Media" : breadcrumbLabel(`/${segments[0]}`), item: `${siteConfig.url}/${segments[0]}` }]
            : []),
          { "@type": "ListItem", position: segments.length > 1 ? 3 : 2, name: breadcrumbLabel(cleanPathname), item: `${siteConfig.url}${cleanPathname}` },
        ],
      }
    : null;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
        telephone: telephoneNumbers,
        description: siteConfig.description,
        sameAs: siteConfig.socialLinks.map((link) => link.href),
        founder: {
          "@id": `${siteConfig.url}/#founder`,
        },
        address: {
          "@type": "PostalAddress",
          ...siteConfig.offices[0].structuredAddress,
        },
        areaServed: [
          {
            "@type": "State",
            name: "North Carolina",
          },
          {
            "@type": "AdministrativeArea",
            name: "Southeastern United States",
          },
        ],
        knowsAbout: [
          "Commercial Real Estate",
          "Multifamily Real Estate Investment",
          "Property Acquisitions",
          "Real Estate Development",
          "Asset Management",
          "Commercial Redevelopment",
        ],
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#founder`,
        name: siteConfig.founderName,
        alternateName: [
          "Thomas J. Everette",
          "Thomas Everette",
          siteConfig.founderFormalName,
        ],
        jobTitle: "Founder & Managing Member",
        worksFor: {
          "@id": `${siteConfig.url}/#organization`,
        },
        url: `${siteConfig.url}/thomas-everette-jr`,
        image: `${siteConfig.url}${imageLibrary.founderOffice}`,
        description:
          "Thomas Everette Jr. is a North Carolina real estate investor, developer and entrepreneur with operating experience spanning commercial transportation, property acquisition, business development and asset management.",
        address: {
          "@type": "PostalAddress",
          ...siteConfig.offices[0].structuredAddress,
        },
        knowsAbout: [
          "Real Estate Investment",
          "Real Estate Development",
          "Commercial Real Estate",
          "Multifamily Investments",
          "Property Acquisitions",
          "Asset Management",
          "Commercial Transportation",
          "Entrepreneurship",
        ],
      },
      ...siteConfig.offices.map((office, index) => ({
        "@type": "RealEstateAgent",
        "@id": `${siteConfig.url}/${index === 0 ? "#tarboro-office" : "#raleigh-office"}`,
        name: `${siteConfig.name} - ${office.label}`,
        url: siteConfig.url,
        email: siteConfig.email,
        telephone: telephoneNumbers,
        address: {
          "@type": "PostalAddress",
          ...office.structuredAddress,
        },
        areaServed: ["North Carolina", "Southeastern United States"],
        parentOrganization: {
          "@id": `${siteConfig.url}/#organization`,
        },
      })),
      ...(isHome
        ? [{
            "@type": "WebSite",
            "@id": `${siteConfig.url}/#website`,
            url: siteConfig.url,
            name: siteConfig.name,
            publisher: { "@id": `${siteConfig.url}/#organization` },
          }]
        : []),
      ...(breadcrumb ? [breadcrumb] : []),
    ],
  };

  return (
    <script
      nonce={nonce}
      suppressHydrationWarning
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

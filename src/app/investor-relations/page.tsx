import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { InvestorForm } from "@/components/forms/investor-form";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/link-button";
import { imageLibrary, siteConfig } from "@/lib/site";
import styles from "../opportunity-pages.module.css";
import { FocalImage } from "@/components/ui/focal-image";

export const metadata: Metadata = {
  title: "Investor Relations",
  description:
    "Explore real estate joint ventures, equity investments, development partnerships, and strategic acquisitions with Thomas Everette Jr., LLC.",
  alternates: { canonical: "/investor-relations" },
  openGraph: {
    title: `Investor Relations | ${siteConfig.name}`,
    description:
      "Explore real estate joint ventures, equity investments, development partnerships, and strategic acquisitions with Thomas Everette Jr., LLC.",
    url: `${siteConfig.url}/investor-relations`,
    images: [{ url: imageLibrary.founderOffice }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Investor Relations | ${siteConfig.name}`,
    description:
      "Explore real estate joint ventures, equity investments, development partnerships, and strategic acquisitions with Thomas Everette Jr., LLC.",
    images: [imageLibrary.founderOffice],
  },
};

const areas = [
  "Multifamily Acquisitions",
  "Affordable & Workforce Housing",
  "Commercial Redevelopment",
  "Development Projects",
  "Joint Ventures",
  "Equity Investments",
  "Strategic Acquisitions",
  "Development Partnerships",
  "Long-Term Asset Growth",
];

export default function InvestorRelationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Investor Relations"
        title="Partner With Us"
        subtitle="Relationship-driven real estate partnerships grounded in disciplined acquisition, active management, and long-term value creation."
        image={imageLibrary.founderOffice}
        actionLabel="Inquire Now"
        actionHref="#investor-form"
      />

      <section className="section">
        <div className={`container ${styles.intro}`}>
          <Reveal>
            <p className="eyebrow">Investment Partnerships</p>
            <h2>Aligned capital. Clear strategy. Active stewardship.</h2>
          </Reveal>
          <Reveal className={styles.introCopy}>
            <p>
              Thomas Everette Jr., LLC welcomes discussions with qualified investors, family offices, and institutional
              partners interested in commercial real estate, multifamily assets, affordable and workforce housing development,
              and ground-up development projects across North Carolina and the Southeastern United States.
            </p>
            <p>
              Under the leadership of Thomas J. Everette Jr., our partnership approach emphasizes direct communication,
              conservative financial underwriting, practical on-the-ground execution, and an ownership mindset throughout
              the life of every investment.
            </p>
            <div style={{ marginTop: 24 }}>
              <LinkButton href="/thomas-everette-jr" variant="dark">
                Read Founder Story & Strategy <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership & Discipline Visual Section */}
      <section className="section surface-sand">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, alignItems: "center" }}>
            <Reveal>
              <div style={{ position: "relative", width: "100%", aspectRatio: "4/5", borderRadius: "var(--section-image-radius)", overflow: "hidden", boxShadow: "var(--shadow)" }}>
                <FocalImage
                  src={imageLibrary.founderOffice}
                  alt="Thomas J. Everette Jr. in executive office reviewing real estate investments"
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow">Executive Stewardship</p>
              <h2 className="heading-lg" style={{ marginBottom: 20 }}>
                Discipline that protects and compounds capital.
              </h2>
              <p className="body-lg" style={{ color: "var(--slate)", marginBottom: 18 }}>
                Our investment thesis centers on durable fundamentals rather than short-term speculation. We underwrite
                properties for downside resilience, identifying assets with realistic operating upside through professional
                management, strategic capital improvements, and proactive tenant relations.
              </p>
              <p className="body-lg" style={{ color: "var(--slate)", marginBottom: 28 }}>
                Every partnership is structured with aligned interests, transparent reporting, and dedicated attention
                from our principal leadership.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <LinkButton href="/affordable-workforce-housing" variant="outline">Affordable Housing</LinkButton>
                <LinkButton href="/commercial-real-estate" variant="outline">Commercial Real Estate</LinkButton>
                <LinkButton href="/development-projects" variant="outline">Development Projects</LinkButton>
                <LinkButton href="/companies" variant="outline">Our Companies</LinkButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section surface-dark">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Potential Investment Areas</p>
            <h2 className="heading-xl">Opportunities structured around shared objectives.</h2>
          </Reveal>
          <div className={styles.criteria}>
            {areas.map((item, index) => (
              <Reveal delay={index * 0.035} key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.formSection}`} id="investor-form">
        <div className={`container ${styles.formLayout}`}>
          <Reveal className={styles.formIntro}>
            <p className="eyebrow">Investor Inquiry</p>
            <h2>Begin a confidential conversation.</h2>
            <p>Share your areas of interest and our office will review the inquiry for alignment.</p>
            <p className={styles.disclaimer}>
              Information provided on this website is for general informational purposes only and does not constitute
              an offer to sell or solicitation of an offer to buy securities or investment products. All investment
              opportunities are subject to review, qualification, and applicable legal documentation.
            </p>
          </Reveal>
          <Reveal><InvestorForm /></Reveal>
        </div>
      </section>

      <CtaBand
        title="Review our investment portfolio."
        text="Learn more about the asset classes and value-creation themes that guide our real estate work."
        label="View Investment Portfolio"
        href="/investment-portfolio"
        secondaryLabel="Contact Our Office"
        secondaryHref="/contact"
      />
    </>
  );
}

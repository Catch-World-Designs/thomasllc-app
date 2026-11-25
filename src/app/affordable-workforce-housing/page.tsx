import type { Metadata } from "next";
import { ArrowRight, Building, Home, Layers, Sparkles, Users } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/link-button";
import { imageLibrary, siteConfig } from "@/lib/site";
import oppStyles from "../opportunity-pages.module.css";
import styles from "./affordable-housing.module.css";
import { FocalImage } from "@/components/ui/focal-image";

export const metadata: Metadata = {
  title: "Affordable & Workforce Housing Development in North Carolina",
  description:
    "Thomas Everette Jr., LLC evaluates and pursues opportunities in affordable rental communities, workforce housing development, attainable homeownership, and responsible residential revitalization in North Carolina.",
  alternates: { canonical: "/affordable-workforce-housing" },
  openGraph: {
    title: `Affordable & Workforce Housing Development in North Carolina | ${siteConfig.name}`,
    description:
      "Thomas Everette Jr., LLC evaluates and pursues opportunities in affordable rental communities, workforce housing development, and attainable homeownership in North Carolina.",
    url: `${siteConfig.url}/affordable-workforce-housing`,
    images: [{ url: imageLibrary.project01 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Affordable & Workforce Housing Development in North Carolina | ${siteConfig.name}`,
    description:
      "Thomas Everette Jr., LLC evaluates and pursues opportunities in affordable rental communities, workforce housing development, and attainable homeownership in North Carolina.",
    images: [imageLibrary.project01],
  },
};

const corePillars = [
  {
    icon: Home,
    title: "Affordable Rental Communities",
    description:
      "High-quality, professionally maintained rental apartments structured for long-term operational stability and resident affordability.",
  },
  {
    icon: Users,
    title: "Workforce Housing Development",
    description:
      "Attainable housing purposefully located near major regional employment hubs, health facilities, education centers, and municipal services.",
  },
  {
    icon: Building,
    title: "Attainable Homeownership",
    description:
      "Sensibly planned residential homes providing first-time buyers and working households a viable pathway to equity and long-term security.",
  },
  {
    icon: Layers,
    title: "Residential Communities",
    description:
      "Master-planned subdivisions that emphasize walkability, durable construction standards, neighborhood safety, and community integration.",
  },
  {
    icon: Sparkles,
    title: "Responsible Redevelopment",
    description:
      "Transforming underutilized parcels and infill real estate into productive, community-focused residential neighborhoods.",
  },
];

const constructionMedia = [
  {
    image: imageLibrary.project01,
    stage: "Construction Progress",
    title: "Residential development project in progress",
    alt: "Residential development project in progress",
  },
  {
    image: imageLibrary.project02,
    stage: "Elevation Stage",
    title: "Workforce housing front elevation and construction progress",
    alt: "Workforce housing front elevation and construction progress",
  },
  {
    image: imageLibrary.project03,
    stage: "Multi-Building Stage",
    title: "Multi-building residential development under construction",
    alt: "Multi-building residential development under construction",
  },
  {
    image: imageLibrary.project04,
    stage: "Site Operations",
    title: "Active residential construction and site operations",
    alt: "Active residential construction and site operations",
  },
  {
    image: imageLibrary.project05,
    stage: "Development Overview",
    title: "Housing development project under construction",
    alt: "Housing development project under construction",
  },
  {
    image: imageLibrary.project07,
    stage: "Site Preparation",
    title: "Early site preparation and groundwork",
    alt: "Early site preparation and groundwork",
  },
  {
    image: imageLibrary.project08,
    stage: "Foundation Phase",
    title: "Early foundation and framing phase",
    alt: "Early foundation and framing phase",
  },
  {
    image: imageLibrary.project09,
    stage: "Roof Assembly",
    title: "Roof-truss staging and framing materials",
    alt: "Roof-truss staging and framing materials",
  },
  {
    image: imageLibrary.project10,
    stage: "Framing Preparation",
    title: "Framing material preparation and site progress",
    alt: "Framing material preparation and site progress",
  },
  {
    image: imageLibrary.project11,
    stage: "Structural Framing",
    title: "First-story framing and structure progress",
    alt: "First-story framing and structure progress",
  },
];

const collaborationAreas = [
  "Municipal Housing Needs Analysis",
  "Landowner Joint Ventures",
  "Public-Private Housing Partnerships",
  "Underutilized Infill Redevelopment",
  "Workforce Housing Equity Partnerships",
  "Nonprofit & Housing Organization Alliances",
  "Long-Term Rental Asset Preservation",
  "Attainable Subdivision Master-Planning",
];

export default function AffordableWorkforceHousingPage() {
  return (
    <>
      <PageHero
        eyebrow="Community-Focused Real Estate"
        title="Affordable & Workforce Housing Development in North Carolina"
        subtitle="Evaluating and pursuing opportunities to deliver attainable residential communities, workforce apartments, and responsible neighborhood revitalization across North Carolina."
        image={imageLibrary.project01}
        actionLabel="Submit Property / Partnership"
        actionHref="/acquisitions#property-form"
      />

      {/* Introduction Section */}
      <section className="section">
        <div className={`container ${oppStyles.intro}`}>
          <Reveal>
            <p className="eyebrow">Strategic Purpose</p>
            <h2>Quality housing built for working families and resilient communities.</h2>
          </Reveal>
          <Reveal className={oppStyles.introCopy}>
            <p>
              The demand for quality, reasonably priced housing continues to accelerate throughout North Carolina.
              As regional employment expands and living costs increase, essential workers—including healthcare staff,
              teachers, emergency responders, municipal personnel, and service industry professionals—increasingly face
              a shortage of attainable residential options.
            </p>
            <p>
              Thomas Everette Jr., LLC is dedicated to evaluating and pursuing opportunities in affordable housing development
              in North Carolina and workforce housing development across Eastern North Carolina and neighboring growth corridors.
              Our approach treats housing not merely as a transaction, but as a long-term civic asset that supports economic
              stability, strengthens neighborhoods, and enhances regional vitality.
            </p>
            <p>
              Interested in exploring opportunities with municipalities, landowners, lenders, housing organizations and development
              partners, our firm brings an operator-led discipline to underwriting, project execution, and long-term asset management.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <LinkButton href="/contact" variant="dark">
                Discuss an Opportunity <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/development-projects" variant="outline">
                View Development Projects
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Development Pillars Section */}
      <section className="section surface-sand">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Areas of Opportunity</p>
            <h2 className="heading-xl">Core focus areas in community housing.</h2>
            <p className="body-lg" style={{ color: "var(--slate)", maxWidth: 740, marginTop: 16 }}>
              We evaluate opportunities where sound site selection, conservative financial underwriting, and disciplined
              construction management create lasting, attainable places for individuals and families to thrive.
            </p>
          </Reveal>
          <div className={oppStyles.process} style={{ marginTop: 52 }}>
            {corePillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal delay={index * 0.06} key={pillar.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div style={{ margin: "20px 0 10px", display: "flex", alignItems: "center", gap: 10, color: "var(--teal)" }}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promotional Composite / Leadership Section */}
      <section className="section">
        <div className="container">
          <div className={styles.promotionalGrid}>
            <Reveal className={styles.promotionalImageWrapper}>
              <div className={styles.promotionalImage}>
                <FocalImage
                  src={imageLibrary.project06}
                  alt="Thomas Everette Jr. at a residential development site"
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
              <span className={styles.promotionalCaption}>
                Thomas Everette Jr. at a residential development site
              </span>
            </Reveal>
            <Reveal className={styles.promotionalCopy} delay={0.08}>
              <p className="eyebrow">Operator-Led Oversight</p>
              <h2>Grounded leadership from site acquisition to project delivery.</h2>
              <p>
                Successful community-focused real estate development requires hands-on involvement at every milestone.
                Thomas Everette Jr. brings direct, operational leadership to site evaluation, zoning, entitlement reviews,
                and construction oversight.
              </p>
              <p>
                By maintaining active dialogue with project engineers, general contractors, and trade specialists, our office
                ensures that housing developments meet stringent performance specifications while preserving affordability
                and architectural appeal.
              </p>
              <p>
                Whether evaluating opportunities for attainable homes in North Carolina or exploring public-private housing
                partnerships, our priority is disciplined, long-term stewardship that benefits the community for decades to come.
              </p>
              <div style={{ marginTop: 24 }}>
                <LinkButton href="/thomas-everette-jr" variant="dark">
                  Read Founder Story
                </LinkButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Project Progress Media Gallery */}
      <section className="section surface-sand">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Construction Progress</p>
            <h2 className="heading-xl">Residential development milestones.</h2>
            <p className="body-lg" style={{ color: "var(--slate)", maxWidth: 780, marginTop: 14 }}>
              Visual documentation tracking residential construction progress from early site groundwork and foundation stages
              through framing and multi-building development.
            </p>
          </Reveal>

          <div className={styles.galleryGrid}>
            {constructionMedia.map((item, index) => (
              <Reveal className={styles.galleryCard} delay={index * 0.04} key={item.title}>
                <div className={styles.galleryImage}>
                  <FocalImage src={item.image} alt={item.alt} sizes="(max-width: 900px) 100vw, 33vw" />
                </div>
                <div className={styles.galleryCaption}>
                  <span className={styles.galleryStage}>{item.stage}</span>
                  <span className={styles.galleryTitle}>{item.title}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.galleryNotice}>
            <strong>Project Notice:</strong> All imagery represents active and completed residential construction stages.
            Location withheld until project completion to respect private developer operations and community confidentiality.
          </Reveal>
        </div>
      </section>

      {/* Collaboration & Partnerships Section (Surface Dark) */}
      <section className="section surface-dark">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Partnership Opportunities</p>
            <h2 className="heading-xl">Collaborating to expand attainable housing supply.</h2>
            <p className="body-lg" style={{ color: "rgba(247, 245, 240, 0.76)", maxWidth: 780, marginTop: 16 }}>
              Thomas Everette Jr., LLC is interested in exploring opportunities with municipalities, landowners, lenders,
              housing organizations and development partners who share an interest in responsible, community-focused development.
            </p>
          </Reveal>

          <div className={oppStyles.criteria}>
            {collaborationAreas.map((item, index) => (
              <Reveal delay={index * 0.035} key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ marginTop: 48, textAlign: "center" }}>
              <p style={{ color: "rgba(247, 245, 240, 0.65)", fontSize: "0.92rem", maxWidth: 680, margin: "0 auto 24px" }}>
                Our firm actively reviews acquisition candidates, vacant parcels, and potential joint ventures. Every submission
                is evaluated through a professional, confidential review process.
              </p>
              <LinkButton href="/contact">Connect With Our Development Office</LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <CtaBand
        title="Discuss an affordable or workforce housing opportunity."
        text="Whether you represent a municipal agency, own land suitable for residential development, or seek an experienced development partner, our office welcomes a confidential conversation."
        label="Contact Our Office"
        href="/contact"
        secondaryLabel="Submit Property"
        secondaryHref="/acquisitions#property-form"
      />
    </>
  );
}

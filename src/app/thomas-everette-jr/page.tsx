import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/link-button";
import { imageLibrary, siteConfig } from "@/lib/site";
import { serializeJsonLd } from "@/components/site/json-ld";
import styles from "./profile.module.css";
import { FocalImage } from "@/components/ui/focal-image";

export const metadata: Metadata = {
  title: "Thomas Everette Jr. | North Carolina Real Estate Investor & Entrepreneur",
  description:
    "Thomas Everette Jr. is a North Carolina real estate investor, developer and entrepreneur with operating experience spanning commercial transportation, property acquisition, real estate development, business management and asset management.",
  alternates: { canonical: "/thomas-everette-jr" },
  openGraph: {
    title: "Thomas Everette Jr. | North Carolina Real Estate Investor & Entrepreneur",
    description:
      "Thomas Everette Jr. is a North Carolina real estate investor, developer and entrepreneur with operating experience spanning commercial transportation, property acquisition, real estate development, business management and asset management.",
    url: `${siteConfig.url}/thomas-everette-jr`,
    images: [{ url: imageLibrary.founderOffice }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thomas Everette Jr. | North Carolina Real Estate Investor & Entrepreneur",
    description:
      "Thomas Everette Jr. is a North Carolina real estate investor, developer and entrepreneur with operating experience spanning commercial transportation, property acquisition, real estate development, business management and asset management.",
    images: [imageLibrary.founderOffice],
  },
};

export default function ThomasEveretteJrPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/thomas-everette-jr#profilepage`,
        url: `${siteConfig.url}/thomas-everette-jr`,
        name: "Thomas Everette Jr. | North Carolina Real Estate Investor & Entrepreneur",
        description:
          "Thomas Everette Jr. is a North Carolina real estate investor, developer and entrepreneur with operating experience spanning commercial transportation, property acquisition, real estate development, business management and asset management.",
        mainEntity: {
          "@id": `${siteConfig.url}/#founder`,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#founder`,
        name: "Thomas Everette Jr.",
        alternateName: ["Thomas J. Everette", "Thomas Everette", "Thomas J. Everette Jr."],
        jobTitle: "Founder & Managing Member",
        worksFor: {
          "@type": "Organization",
          name: "Thomas Everette Jr., LLC",
          url: siteConfig.url,
        },
        description:
          "North Carolina real estate investor, developer, and entrepreneur with operating experience spanning commercial transportation, property acquisition, real estate development, business management, and asset management.",
        image: `${siteConfig.url}${imageLibrary.founderOffice}`,
        url: `${siteConfig.url}/thomas-everette-jr`,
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
          "Business Management",
          "Entrepreneurship",
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(profileSchema) }}
      />

      {/* Top Hero Section: Clear Title, Description & Action Button */}
      <PageHero
        eyebrow="Founder & Managing Member"
        title="Thomas Everette Jr."
        subtitle="A proven track record spanning commercial transportation, property acquisition, real-estate development, business management, and active asset stewardship."
        image={imageLibrary.founderExecutiveOffice}
        actionLabel="Explore Portfolio"
        actionHref="/investment-portfolio"
      />

      {/* Leadership, Development and Legacy Section */}
      <section className={styles.leadershipSection} aria-label="Leadership, Development and Legacy">
        <div className="container">
          <div className={styles.leadershipGrid}>
            <Reveal className={styles.leadershipImageWrapper}>
              <div className={styles.leadershipImage}>
                <FocalImage
                  src={imageLibrary.leadershipLegacy}
                  alt="Thomas Everette Jr. and Tamia D. Everette reviewing architectural plans, representing family leadership, real estate development, and legacy"
                  quality={90}
                  sizes="(max-width: 900px) 100vw, 55vw"
                />
              </div>
              <span className={styles.leadershipCaption}>
                Tamia D. Everette & Thomas Everette Jr. · Real Estate Leadership & Legacy
              </span>
            </Reveal>
            <Reveal className={styles.storyCopy} delay={0.08}>
              <p className="eyebrow">Family Leadership & Vision</p>
              <h2>Leadership, Development and Legacy</h2>
              <p>
                At Thomas Everette Jr., LLC, our pursuit of real estate excellence is rooted in enduring family leadership,
                generational stewardship, and a commitment to transforming North Carolina communities. Standing side by side,
                Thomas Everette Jr. and Tamia D. Everette lead with a unified philosophy: building enduring physical assets
                that enrich lives, foster neighborhood pride, and compound meaningful value across generations.
              </p>
              <p>
                Whether reviewing architectural blueprints, directing workforce housing initiatives, or coordinating ground-up
                commercial projects, our leadership team combines disciplined underwriting with a heartfelt dedication to the people
                and municipalities we serve. For us, real estate development is not merely about erecting buildings—it is about creating
                lasting generational legacy.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 1. Commercial Transportation: Operating Experience */}
      <section className={styles.storySection}>
        <div className="container">
          <div className={`${styles.storyGrid} ${styles.storyGridReverse}`}>
            <Reveal className={styles.storyCopy}>
              <p className="eyebrow">Operational Foundations</p>
              <h2>Commercial Transportation & Logistics Mastery</h2>
              <p>
                Before establishing a major footprint in commercial property acquisitions and real estate development, Thomas Everette
                built robust operational foundations in commercial transportation and logistics. Directing a commercial fleet and logistics
                enterprise required hands-on oversight across vehicle maintenance schedules, fuel efficiency optimization, driver dispatch,
                strict Department of Transportation (DOT) regulatory compliance, and time-critical client fulfillment.
              </p>
              <p>
                Operating in demanding, asset-intensive environments taught an uncompromising respect for preventative maintenance,
                disciplined cost control, and continuous cash-flow vigilance. These rigorous daily operating fundamentals now directly
                inform how Thomas evaluates physical structures, assesses mechanical systems, and manages capital expenditures across
                real estate portfolios.
              </p>
            </Reveal>
            <Reveal className={styles.storyImageWrapper} delay={0.08}>
              <div className={styles.storyImage}>
                <FocalImage src={imageLibrary.founderTanBlazer} alt="Thomas Everette Jr. representing operational discipline and business leadership" sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Business Management & Enterprise Leadership */}
      <section className={`section surface-dark ${styles.storySection}`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <Reveal className={styles.storyCopy}>
              <p className="eyebrow">Enterprise Execution</p>
              <h2>Business Management & Corporate Governance</h2>
              <p>
                Throughout his entrepreneurial career, Thomas has demonstrated that sustained commercial success requires sound
                business management, institutional accountability, and direct leadership. Scaling multi-venture enterprises demanded
                assembling reliable vendor and contractor networks, negotiating complex commercial contracts, and instituting performance
                metrics across every operational unit.
              </p>
              <p>
                Thomas’s management acumen bridges the gap between high-level strategic planning and boots-on-the-ground operational execution.
                By uniting capital discipline with decisive managerial oversight, he has cultivated long-standing credibility with financial
                institutions, private partners, and regional government bodies.
              </p>
            </Reveal>
            <Reveal className={styles.storyImageWrapper} delay={0.08}>
              <div className={`${styles.storyImage} ${styles.storyImageLandscape}`}>
                <FocalImage src={imageLibrary.boardroom} alt="Executive boardroom reflecting strategic planning and corporate governance" sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Property Acquisition */}
      <section className={styles.storySection}>
        <div className="container">
          <div className={`${styles.storyGrid} ${styles.storyGridReverse}`}>
            <Reveal className={styles.storyCopy}>
              <p className="eyebrow">Strategic Sourcing</p>
              <h2>Disciplined Property Acquisition</h2>
              <p>
                Recognizing physical real estate as the cornerstone of generational wealth creation, Thomas channeled operating capital into
                strategic property acquisitions. His acquisition strategy targets residential portfolios, multifamily communities, and commercial
                corridors where disciplined underwriting identifies substantial operational and physical upside.
              </p>
              <p>
                Thomas approaches acquisitions from an owner-operator perspective: thoroughly analyzing in-place cash flows, tenant stability,
                deferred maintenance liabilities, and local demographic momentum. By identifying underperforming assets and structuring favorable
                transactions, the firm creates immediate equity through stabilization, strategic capital investments, and attentive management.
              </p>
            </Reveal>
            <Reveal className={styles.storyImageWrapper} delay={0.08}>
              <div className={`${styles.storyImage} ${styles.storyImageLandscape}`}>
                <FocalImage src={imageLibrary.commercial} alt="Commercial property acquisition and redevelopment project" sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Real-Estate Development */}
      <section className={`section surface-sand ${styles.storySection}`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <Reveal className={styles.storyCopy}>
              <p className="eyebrow">Development & Construction</p>
              <h2>Real-Estate Development & Community Vitality</h2>
              <p>
                Through Thomas Everette Jr., LLC, development initiatives encompass single-family residential subdivisions, attainable
                workforce housing, and commercial adaptive reuse projects across Eastern North Carolina and Southeastern corridors.
                Thomas actively steers every milestone—from raw land acquisition, zoning variances, and municipal entitlements to architectural
                design, engineering, and active general construction.
              </p>
              <p>
                His frequent presence on active job sites ensures that projects adhere strictly to safety guidelines, material specifications,
                and delivery schedules. By prioritizing durable construction techniques and energy-efficient building standards, each project
                is constructed to withstand decades of use while elevating neighborhood aesthetics.
              </p>
            </Reveal>
            <Reveal className={styles.storyImageWrapper} delay={0.08}>
              <div className={styles.storyImage}>
                <FocalImage src={imageLibrary.founderDevelopmentSite} alt="Thomas Everette Jr. reviewing architectural blueprints on an active development site" sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Asset Management & Long-Term Stewardship */}
      <section className={styles.storySection}>
        <div className="container">
          <div className={`${styles.storyGrid} ${styles.storyGridReverse}`}>
            <Reveal className={styles.storyCopy}>
              <p className="eyebrow">Active Stewardship</p>
              <h2>Asset Management & Value Preservation</h2>
              <p>
                Rather than treating properties as transient trade assets, Thomas manages real estate portfolios with a dedicated
                long-term stewardship philosophy. Active asset management requires ongoing reinvestment: executing proactive preventative
                maintenance, maintaining strong tenant relationships, upgrading building amenities, and optimizing operating expenditures.
              </p>
              <p>
                This proactive stewardship model results in consistently high tenant retention rates, reduced vacancy downtime, and robust
                net operating income (NOI). By pairing attentive daily property management with multi-year capital expenditure planning,
                Thomas protects invested capital and compounds portfolio equity sustainably over time.
              </p>
            </Reveal>
            <Reveal className={styles.storyImageWrapper} delay={0.08}>
              <div className={`${styles.storyImage} ${styles.storyImageLandscape}`}>
                <FocalImage src={imageLibrary.waterfront} alt="Waterfront mixed-use development illustrating long-term asset management" sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Guiding Philosophy */}
      <section className={`section surface-dark ${styles.storySection}`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <Reveal className={styles.storyCopy}>
              <p className="eyebrow">Guiding Values</p>
              <h2>Founder Philosophy & Community Stewardship</h2>
              <p>
                “Real estate is a sacred, long-term commitment to the people who inhabit our spaces and the communities where we build,”
                says Thomas. “Our guiding formula is simple: underwrite conservatively, execute responsibly, maintain our properties
                attentively, and honor every commitment made to partners, residents, and local municipalities.”
              </p>
              <p>
                A core pillar of this mission is our active focus on attainable workforce housing and responsible neighborhood revitalization.
                By expanding quality residential housing options across North Carolina, Thomas Everette Jr., LLC seeks to leave a legacy
                of lasting community vitality and shared prosperity.
              </p>
            </Reveal>
            <Reveal className={styles.storyImageWrapper} delay={0.08}>
              <div className={styles.storyImage}>
                <FocalImage src={imageLibrary.founderBrick} alt="Thomas Everette Jr. beside architectural brickwork representing structural strength" sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Explore the Business - Internal Navigation Cards */}
      <section className={styles.exploreBusiness}>
        <div className="container">
          <Reveal>
            <p className="eyebrow">Explore the Business</p>
            <h2 className="heading-xl">Discover our real estate platforms and ventures.</h2>
          </Reveal>
          <div className={styles.exploreGrid}>
            <Reveal className={styles.exploreCard}>
              <div>
                <h3>Investment Portfolio</h3>
                <p>Diversified holdings spanning residential properties, multifamily communities, commercial corridors, and land developments.</p>
              </div>
              <LinkButton href="/investment-portfolio" variant="outline">
                View Portfolio
              </LinkButton>
            </Reveal>
            <Reveal className={styles.exploreCard} delay={0.05}>
              <div>
                <h3>Affordable & Workforce Housing</h3>
                <p>Community-focused housing development, attainable rental communities, and responsible property revitalization in North Carolina.</p>
              </div>
              <LinkButton href="/affordable-workforce-housing" variant="outline">
                Explore Workforce Housing
              </LinkButton>
            </Reveal>
            <Reveal className={styles.exploreCard} delay={0.05}>
              <div>
                <h3>Commercial Real Estate</h3>
                <p>Retail, professional office, and industrial properties positioned for operational improvement and long-term demand.</p>
              </div>
              <LinkButton href="/commercial-real-estate" variant="outline">
                Explore Commercial Real Estate
              </LinkButton>
            </Reveal>
            <Reveal className={styles.exploreCard} delay={0.1}>
              <div>
                <h3>Development Projects</h3>
                <p>Ground-up and adaptive reuse developments planned for lasting utility, architectural distinction, and community vitality.</p>
              </div>
              <LinkButton href="/development-projects" variant="outline">
                Explore Development Projects
              </LinkButton>
            </Reveal>
            <Reveal className={styles.exploreCard} delay={0.15}>
              <div>
                <h3>Investor Relations</h3>
                <p>Strategic joint ventures, equity partnerships, and acquisition collaborations for qualified investors.</p>
              </div>
              <LinkButton href="/investor-relations" variant="outline">
                Investor Relations
              </LinkButton>
            </Reveal>
            <Reveal className={styles.exploreCard} delay={0.2}>
              <div>
                <h3>Affiliated Companies</h3>
                <p>A multi-venture entrepreneurial platform spanning real estate, investment, and commercial transportation.</p>
              </div>
              <LinkButton href="/companies" variant="outline">
                View Companies
              </LinkButton>
            </Reveal>
            <Reveal className={styles.exploreCard} delay={0.25}>
              <div>
                <h3>Contact Our Office</h3>
                <p>Direct communication regarding acquisitions, joint ventures, development sites, or general inquiries.</p>
              </div>
              <LinkButton href="/contact" variant="dark">
                Contact Office
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Discuss an acquisition or partnership opportunity."
        text="Connect directly with Thomas Everette Jr., LLC regarding real estate opportunities across North Carolina and the Southeast."
        label="Contact Our Office"
        href="/contact"
      />
    </>
  );
}

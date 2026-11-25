import Link from "next/link";
import { ArrowDownRight, Building2, ChartNoAxesCombined, KeyRound, MoveUpRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { FocusGrid } from "@/components/site/focus-grid";
import { HomeHero } from "@/components/site/home-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { LinkButton } from "@/components/ui/link-button";
import { Reveal } from "@/components/ui/reveal";
import { imageLibrary, siteConfig } from "@/lib/site";
import styles from "./page.module.css";
import { FocalImage } from "@/components/ui/focal-image";

const services = [
  {
    icon: KeyRound,
    title: "Real Estate Acquisitions",
    text: "Residential, commercial, and multifamily opportunities selected for strong fundamentals and identifiable growth potential.",
    href: "/acquisitions",
  },
  {
    icon: Building2,
    title: "Property Development",
    text: "From site planning through completion, initiatives include attainable residential neighborhoods, workforce housing, and commercial projects planned for lasting utility.",
    href: "/development-projects",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Asset Management",
    text: "Strategic oversight and operational discipline designed to protect, improve, and compound asset value.",
    href: "/investment-portfolio",
  },
];

const principles = [
  "Strategic Acquisitions",
  "Affordable & Workforce Housing",
  "Value-Add Assets",
  "Multifamily Focus",
  "Commercial Redevelopment",
  "Long-Term Ownership",
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      
      {/* Introduction Section */}
      <section className={`section ${styles.intro}`} id="introduction">
        <div className="container">
          <Reveal className={styles.introGrid}>
            <div>
              <p className="eyebrow">A Disciplined Investment Platform</p>
              <h2 className="heading-xl">Real estate decisions grounded in operations, stewardship, and time.</h2>
            </div>
            <div className={styles.introCopy}>
              <p>
                Thomas Everette Jr., LLC is a North Carolina-based real estate investment and development company
                focused on opportunities that create enduring value for investors, residents, and communities.
              </p>
              <p>
                Under the leadership of Thomas Everette Jr., the company acquires, develops, manages, and repositions
                residential, multifamily, commercial, and mixed-use properties throughout North Carolina and the Southeast—with
                a dedicated emphasis on affordable housing development, workforce housing, and community-focused development initiatives.
              </p>
              <LinkButton href="/about" variant="dark">Learn About Our Approach</LinkButton>
            </div>
          </Reveal>
          <div className={styles.principles}>
            {principles.map((principle, index) => (
              <Reveal className={styles.principle} delay={index * 0.04} key={principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{principle}</strong>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section with Linked Executive-Office Portrait */}
      <section className={styles.leadership} id="leadership">
        <div className="container">
          <div className={styles.leadershipGrid}>
            <Reveal className={styles.leadershipImageWrapper}>
              <Link
                href="/thomas-everette-jr"
                className={styles.leadershipImageLink}
                aria-label="Read Thomas Everette Jr. founder story"
              >
                <div className={styles.leadershipImage}>
                  <FocalImage
                    src={imageLibrary.founderExecutiveOffice}
                    alt="Thomas J. Everette Jr. seated at desk in executive office"
                    sizes="(max-width: 900px) 100vw, 40vw"
                  />
                </div>
                <span className={styles.leadershipImageCaption}>
                  {siteConfig.founderFormalName} · Founder & Managing Member
                </span>
              </Link>
            </Reveal>
            <Reveal className={styles.leadershipCopy} delay={0.08}>
              <p className="eyebrow">Company Leadership</p>
              <h2>{siteConfig.founderFormalName}</h2>
              <p className={styles.leadershipLead}>
                Founder & Managing Member guiding strategic acquisitions, community-focused development, and long-term asset stewardship.
              </p>
              <p>
                Thomas Everette Jr. brings a practical, operator-first perspective to real estate investment and development.
                With roots in commercial transportation and enterprise management, his approach prioritizes disciplined underwriting,
                hands-on property stewardship, and community-focused development partnerships.
              </p>
              <p>
                Under his direction, Thomas Everette Jr., LLC identifies underutilized assets across North Carolina and neighboring markets,
                advancing workforce housing, affordable housing development, and commercial repositioning to generate resilient, long-term returns.
              </p>
              <div className={styles.leadershipTags}>
                <span className={styles.leadershipTag}>Real Estate Investment</span>
                <span className={styles.leadershipTag}>Workforce Housing</span>
                <span className={styles.leadershipTag}>Property Development</span>
                <span className={styles.leadershipTag}>Affordable Housing</span>
                <span className={styles.leadershipTag}>Asset Management</span>
                <span className={styles.leadershipTag}>Commercial Acquisitions</span>
              </div>
              <LinkButton href="/thomas-everette-jr" variant="dark">
                Read the Founder Story
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Section */}
      <section className={styles.editorial}>
        <div className={`${styles.editorialGrid} container`}>
          <Reveal className={styles.editorialImageMain}>
            <div>
              <FocalImage src={imageLibrary.commercial} alt="Commercial redevelopment property" sizes="(max-width: 900px) 100vw, 58vw" />
            </div>
            <span>Commercial Redevelopment · Southeastern United States</span>
          </Reveal>
          <Reveal className={styles.editorialCopy} delay={0.08}>
            <p className="eyebrow">The Everette Standard</p>
            <h2>See the asset clearly. Build the value deliberately.</h2>
            <p>
              Our work begins with a grounded view of location, operations, physical condition, and market demand.
              The plan that follows is designed to be executable, resilient, and focused on sustainable compounding.
            </p>
            <LinkButton href="/investment-portfolio" variant="dark">Explore Portfolio Strategy</LinkButton>
          </Reveal>
          <Reveal className={styles.editorialImageSmall} delay={0.12}>
            <div>
              <FocalImage src={imageLibrary.boardroom} alt="Investor boardroom discussion" sizes="(max-width: 900px) 82vw, 32vw" />
            </div>
            <span>Disciplined underwriting · Active stewardship</span>
          </Reveal>
        </div>
      </section>

      {/* Services Section */}
      <section className={`section surface-dark ${styles.services}`}>
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="An integrated approach to real estate value creation."
              description="Acquisition, development, and asset management work together as one disciplined operating system."
            />
          </Reveal>
          <div className={styles.serviceGrid}>
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal className={styles.serviceCard} delay={index * 0.07} key={service.title}>
                  <span className={styles.serviceIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <Icon aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <LinkButton href={service.href} variant="outline">Explore</LinkButton>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Areas of Focus */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Areas of Focus"
              title="A diversified strategy. A consistent standard."
              description="We pursue assets where active ownership, operational improvement, and patient capital make a measurable difference."
            />
          </Reveal>
          <FocusGrid />
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.mission}>
        <div className={styles.missionImage}>
          <FocalImage src={imageLibrary.waterfront} alt="Waterfront real estate development" sizes="100vw" />
        </div>
        <div className={styles.missionShade} />
        <div className={`${styles.missionInner} container`}>
          <Reveal className={styles.missionCopy}>
            <p className="eyebrow">Our Mission</p>
            <blockquote>
              “Acquire quality real estate, improve underutilized assets, and create sustainable growth through
              disciplined investment and sound management.”
            </blockquote>
            <LinkButton href="/thomas-everette-jr">Founder Story</LinkButton>
          </Reveal>
        </div>
      </section>

      {/* Pathways Section */}
      <section className={`section ${styles.pathways}`}>
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="Work With Us" title="Two pathways. One professional review process." />
          </Reveal>
          <div className={styles.pathwayGrid}>
            <Reveal className={styles.pathway}>
              <div className={styles.pathwayImage}>
                <FocalImage src={imageLibrary.commercial} alt="Commercial acquisition opportunity" sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <span>For Property Owners</span>
              <h3>Submit an acquisition opportunity.</h3>
              <p>Share details about a multifamily, commercial, hospitality, land, or value-add property.</p>
              <LinkButton href="/acquisitions#property-form" variant="dark">Submit Property</LinkButton>
              <ArrowDownRight aria-hidden="true" />
            </Reveal>
            <Reveal className={`${styles.pathway} ${styles.pathwayDark}`} delay={0.08}>
              <div className={styles.pathwayImage}>
                <FocalImage src={imageLibrary.boardroom} alt="Investor partnership discussion" sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <span>For Qualified Investors</span>
              <h3>Explore strategic partnerships.</h3>
              <p>Discuss joint ventures, equity investments, development partnerships, and strategic acquisitions.</p>
              <LinkButton href="/investor-relations#investor-form">Investor Inquiry</LinkButton>
              <ArrowDownRight aria-hidden="true" />
            </Reveal>
          </div>
          <Reveal className={styles.closingNote}>
            <span>North Carolina rooted. Southeastern perspective.</span>
            <MoveUpRight aria-hidden="true" />
            <p>Founder-led relationships with an institutional standard of presentation and review.</p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Thomas Everette Jr., LLC"
        title="Let’s discuss the opportunity in front of you."
        text="Whether you are considering a property sale, investment partnership, development, or business relationship, our office welcomes a direct conversation."
        label="Contact Our Office"
        href="/contact"
        secondaryLabel="View Portfolio"
        secondaryHref="/investment-portfolio"
      />
    </>
  );
}

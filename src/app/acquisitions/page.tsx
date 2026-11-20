import type { Metadata } from "next";
import { PropertyForm } from "@/components/forms/property-form";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { imageLibrary, siteConfig } from "@/lib/site";
import styles from "../opportunity-pages.module.css";

export const metadata: Metadata = {
  title: "Acquisitions | Sell Your Property",
  description:
    "Submit apartment buildings, commercial properties, hotels, retail centers, land, distressed assets, and value-add opportunities to Thomas Everette Jr., LLC.",
  alternates: { canonical: "/acquisitions" },
  openGraph: {
    title: `Acquisitions | ${siteConfig.name}`,
    description:
      "Submit apartment buildings, commercial properties, hotels, retail centers, land, distressed assets, and value-add opportunities to Thomas Everette Jr., LLC.",
    url: `${siteConfig.url}/acquisitions`,
    images: [{ url: imageLibrary.commercial }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Acquisitions | ${siteConfig.name}`,
    description:
      "Submit apartment buildings, commercial properties, hotels, retail centers, land, distressed assets, and value-add opportunities to Thomas Everette Jr., LLC.",
    images: [imageLibrary.commercial],
  },
};

const criteria = ["Apartment Buildings", "Commercial Properties", "Hotels & Hospitality", "Retail Centers", "Vacant Land", "Distressed Assets", "Industrial Properties", "Value-Add Investments"];
const process = [
  ["Submit", "Share the property details and supporting documents."],
  ["Review", "Our team conducts a confidential preliminary review."],
  ["Evaluate", "We assess fit, fundamentals, condition, and transaction structure."],
  ["Discuss", "Qualified opportunities move into direct discussion and diligence."],
];

export default function AcquisitionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Property Acquisitions"
        title="Sell Your Property"
        subtitle="A direct, confidential process for owners of commercial, multifamily, hospitality, land, and value-add assets."
        image={imageLibrary.commercial}
        actionLabel="Submit Property Form"
        actionHref="#property-form"
      />
      <section className="section">
        <div className={`container ${styles.intro}`}>
          <Reveal>
            <p className="eyebrow">Acquisition Strategy</p>
            <h2>We look for assets where disciplined ownership can unlock durable value.</h2>
          </Reveal>
          <Reveal className={styles.introCopy}>
            <p>
              Thomas Everette Jr., LLC is actively evaluating properties across North Carolina and the Southeastern
              United States. We welcome direct submissions from owners, brokers, lenders, and qualified representatives.
            </p>
            <p>
              Every opportunity is reviewed independently. Our process is professional, confidential, and focused on
              practical transaction terms.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section surface-dark">
        <div className="container">
          <Reveal>
            <p className="eyebrow">What We Acquire</p>
            <h2 className="heading-xl">Property types currently under consideration.</h2>
          </Reveal>
          <div className={styles.criteria}>
            {criteria.map((item, index) => (
              <Reveal delay={index * 0.035} key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Our Review Process</p>
            <h2 className="heading-xl">Clear steps. Direct communication.</h2>
          </Reveal>
          <div className={styles.process}>
            {process.map(([title, text], index) => (
              <Reveal delay={index * 0.06} key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className={`section ${styles.formSection}`} id="property-form">
        <div className={`container ${styles.formLayout}`}>
          <Reveal className={styles.formIntro}>
            <p className="eyebrow">Confidential Submission</p>
            <h2>Submit a property for review.</h2>
            <p>Provide as much detail as practical. Our office will contact you if the opportunity fits current criteria.</p>
            <p className={styles.disclaimer}>
              Submission of property information does not guarantee an offer or transaction. All opportunities are
              reviewed independently by Thomas Everette Jr., LLC.
            </p>
          </Reveal>
          <Reveal><PropertyForm /></Reveal>
        </div>
      </section>
      <CtaBand
        title="Prefer to speak with our office?"
        text="Contact us directly regarding a time-sensitive acquisition or development opportunity."
        label="Contact Our Office"
        href="/contact"
      />
    </>
  );
}

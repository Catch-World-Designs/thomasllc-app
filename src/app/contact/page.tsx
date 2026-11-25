import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { imageLibrary, siteConfig } from "@/lib/site";
import styles from "../opportunity-pages.module.css";
import { FocalImage } from "@/components/ui/focal-image";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Thomas Everette Jr., LLC in Tarboro and Raleigh, North Carolina regarding real estate acquisitions, development, investor relations, and media inquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description:
      "Contact Thomas Everette Jr., LLC in Tarboro and Raleigh, North Carolina regarding real estate acquisitions, development, investor relations, and media inquiries.",
    url: `${siteConfig.url}/contact`,
    images: [{ url: imageLibrary.founderBrickHorizontal }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${siteConfig.name}`,
    description:
      "Contact Thomas Everette Jr., LLC in Tarboro and Raleigh, North Carolina regarding real estate acquisitions, development, investor relations, and media inquiries.",
    images: [imageLibrary.founderBrickHorizontal],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Contact Our Office"
        subtitle="Connect with Thomas Everette Jr., LLC regarding acquisitions, development, investment partnerships, business opportunities, or media inquiries."
        image={imageLibrary.founderBrickHorizontal}
        actionLabel="Send a Message"
        actionHref="#contact-form"
      />

      <section className={`section ${styles.formSection}`}>
        <div className={`container ${styles.contactGrid}`}>
          <Reveal className={styles.contactDetails}>
            {/* Approachable Portrait */}
            <div style={{ marginBottom: 36 }}>
              <div style={{ position: "relative", width: "100%", aspectRatio: "4/5", borderRadius: "var(--section-image-radius)", overflow: "hidden", boxShadow: "var(--shadow)", marginBottom: 12 }}>
                <FocalImage
                  src={imageLibrary.founderBrick}
                  alt="Thomas Everette Jr. wearing a burgundy polo shirt beside an architectural brick pillar"
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover", objectPosition: "center 18%" }}
                />
              </div>
              <span style={{ fontSize: "0.76rem", color: "var(--bronze)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
                Thomas J. Everette Jr. · Managing Member
              </span>
            </div>

            <div>
              <span>Corporate Office</span>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.offices[0].address)}`}
                target="_blank"
                rel="noreferrer"
              >
                <address>
                  {siteConfig.offices[0].addressLines.map((line, index) => (
                    <span key={line}>
                      {line}
                      {index < siteConfig.offices[0].addressLines.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </address>
              </a>
            </div>

            <div>
              <span>Raleigh Office</span>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.offices[1].address)}`}
                target="_blank"
                rel="noreferrer"
              >
                <address>
                  {siteConfig.offices[1].addressLines.map((line, index) => (
                    <span key={line}>
                      {line}
                      {index < siteConfig.offices[1].addressLines.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </address>
              </a>
            </div>

            <div>
              <span>Mailing Address (Separate)</span>
              <address>
                {siteConfig.mailingAddress.addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < siteConfig.mailingAddress.addressLines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </address>
            </div>

            <div>
              <span>Telephone Numbers</span>
              <address className={styles.telephoneLinks}>
                {siteConfig.phoneNumbers.map((phone) => (
                  <a href={phone.href} key={phone.href}>{phone.number}</a>
                ))}
              </address>
            </div>

            <div>
              <span>Email</span>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>

            <div>
              <span>Website</span>
              <a href={siteConfig.url}>thomaseverettejrllc.com</a>
            </div>

            <div>
              <span>Official Social Profiles</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn · Thomas J. Everette</a>
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer">Facebook · Thomas Everette Jr., LLC</a>
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">Instagram · @thomaseverettejrllc</a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <p className="eyebrow">Send an Inquiry</p>
            <h2 className="heading-lg" style={{ marginBottom: 36 }}>How can our office help?</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

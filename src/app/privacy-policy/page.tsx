import type { Metadata } from "next";
import { imageLibrary, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the privacy policy for Thomas Everette Jr., LLC and how website inquiries and personal information are handled.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    description: "Read the privacy policy for Thomas Everette Jr., LLC and how website inquiries and personal information are handled.",
    url: `${siteConfig.url}/privacy-policy`,
    images: [{ url: imageLibrary.hero }],
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="section" style={{ paddingTop: 180 }}>
      <div className="container" style={{ maxWidth: 900 }}>
        <p className="eyebrow">Legal</p>
        <h1 className="heading-xl">Privacy Policy</h1>
        <div className="body-lg" style={{ marginTop: 46 }}>
          <p>Thomas Everette Jr., LLC collects information you voluntarily provide through contact, property submission, investor inquiry, and newsletter forms.</p>
          <p>This information is used to review inquiries, communicate with you, maintain business records, protect the website, and comply with applicable legal obligations. We do not sell personal information.</p>
          <p>Information may be shared with service providers that support website hosting, email delivery, file storage, security, and business operations, subject to appropriate confidentiality obligations.</p>
          <p>You may request access, correction, or deletion of your information by emailing info@thomasjeverette.com. Certain records may be retained where required for security, legal, or legitimate business purposes.</p>
          <p>This policy may be updated periodically. The effective date of the current version is June 20, 2026.</p>
        </div>
      </div>
    </article>
  );
}

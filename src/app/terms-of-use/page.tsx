import type { Metadata } from "next";
import { imageLibrary, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Review the terms governing use of the Thomas Everette Jr., LLC website and its informational content.",
  alternates: { canonical: "/terms-of-use" },
  openGraph: {
    title: `Terms of Use | ${siteConfig.name}`,
    description: "Review the terms governing use of the Thomas Everette Jr., LLC website and its informational content.",
    url: `${siteConfig.url}/terms-of-use`,
    images: [{ url: imageLibrary.hero }],
  },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <article className="section" style={{ paddingTop: 180 }}>
      <div className="container" style={{ maxWidth: 900 }}>
        <p className="eyebrow">Legal</p>
        <h1 className="heading-xl">Terms of Use</h1>
        <div className="body-lg" style={{ marginTop: 46 }}>
          <p>This website provides general information about Thomas Everette Jr., LLC and its business interests. Content may be changed or withdrawn without notice.</p>
          <p>Nothing on this website constitutes legal, tax, financial, or investment advice, an offer to sell securities, or a solicitation of an offer to buy securities or investment products.</p>
          <p>Property submissions and other inquiries do not create an agency, fiduciary, partnership, investment, or contractual relationship and do not guarantee an offer or transaction.</p>
          <p>Website content, branding, design, and original materials are owned by Thomas Everette Jr., LLC unless otherwise stated and may not be reproduced without permission.</p>
          <p>Use of this website is subject to applicable law. These terms are effective June 20, 2026.</p>
        </div>
      </div>
    </article>
  );
}

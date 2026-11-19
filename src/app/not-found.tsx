import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="section" style={{ paddingTop: 180 }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <p className="eyebrow">404 · Page Not Found</p>
        <h1 className="heading-xl">The page you requested is unavailable.</h1>
        <p className="body-lg" style={{ marginTop: 24 }}>
          Return to the homepage or explore Thomas Everette Jr., LLC&apos;s real estate investment and development work.
        </p>
        <p style={{ marginTop: 32 }}>
          <Link className="button button-dark" href="/">Return Home</Link>
        </p>
      </div>
    </main>
  );
}

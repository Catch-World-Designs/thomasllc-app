import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { siteConfig } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Admin Login", robots: { index: false, follow: false } };

const verificationMessages: Record<string, { type: "success" | "error"; text: string }> = {
  "pending-approval": {
    type: "success",
    text: "Your email is verified. You can sign in once an existing administrator approves your account.",
  },
  expired: {
    type: "error",
    text: "This verification link has expired. Submit the registration again to receive a new link.",
  },
  invalid: {
    type: "error",
    text: "This verification link is invalid or has already been used.",
  },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ verification?: string; email?: string; password?: string }>;
}) {
  const { verification, email, password } = await searchParams;
  if (email || password) redirect("/admin/login");
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") || undefined;
  const host = (requestHeaders.get("host") || "").split(":")[0].toLowerCase();
  const localDevelopment =
    process.env.NODE_ENV !== "production" &&
    ["localhost", "127.0.0.1", "::1"].includes(host);
  return (
    <div className={styles.page}>
      <div className={styles.brandPanel}>
        <div className={styles.mark}>{siteConfig.shortName}</div>
        <div>
          <p>Thomas J Everette</p>
          <h1>Website Administration</h1>
          <span>Content · Leads · Media · SEO</span>
        </div>
      </div>
      <div className={styles.formPanel}>
        <div className={styles.formCard}>
          <LoginForm
            recaptchaSiteKey={localDevelopment ? "" : process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
            nonce={nonce}
            localDevelopment={localDevelopment}
            initialMessage={verification ? verificationMessages[verification] : undefined}
          />
        </div>
      </div>
    </div>
  );
}

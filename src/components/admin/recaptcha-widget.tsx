"use client";

import Script from "next/script";
import styles from "./login-form.module.css";

type RecaptchaApi = {
  ready?: (callback: () => void) => void;
  execute?: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi;
  }
}

export async function executeRecaptcha(siteKey: string, action: "admin_login" | "admin_register") {
  return new Promise<string>((resolve, reject) => {
    const api = window.grecaptcha;
    if (!api || typeof api.ready !== "function" || typeof api.execute !== "function") {
      reject(new Error("reCAPTCHA is not ready."));
      return;
    }
    api.ready(() => {
      api.execute?.(siteKey, { action }).then(resolve).catch(reject);
    });
  });
}

export function RecaptchaWidget({ siteKey, nonce }: { siteKey: string; nonce?: string }) {
  if (!siteKey) return null;

  return (
    <div className={styles.captcha}>
      <Script
        id="google-recaptcha-v3"
        nonce={nonce}
        src={`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`}
        strategy="afterInteractive"
      />
      <p>Protected by reCAPTCHA. Google Privacy Policy and Terms apply.</p>
    </div>
  );
}

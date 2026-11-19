"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { FormStatus } from "@/components/forms/form-status";
import styles from "./forms.module.css";

export function InvestorForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/investor-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Submission failed.");
      form.reset();
      setStatus("success");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Submission failed.");
      setStatus("error");
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="investor-website">Website</label>
        <input id="investor-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={styles.field}>
        <label htmlFor="investor-name">Name *</label>
        <input id="investor-name" name="name" autoComplete="name" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="investor-email">Email *</label>
        <input id="investor-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="investor-phone">Phone</label>
        <input id="investor-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className={styles.field}>
        <label htmlFor="investor-company">Company</label>
        <input id="investor-company" name="company" autoComplete="organization" />
      </div>
      <div className={styles.field}>
        <label htmlFor="investor-type">Investor Type *</label>
        <select id="investor-type" name="investorType" required defaultValue="">
          <option value="" disabled>Select investor type</option>
          <option>Individual</option>
          <option>Family Office</option>
          <option>Institutional</option>
          <option>Developer / Operator</option>
          <option>Lender</option>
          <option>Other</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="investment-interest">Investment Interest *</label>
        <select id="investment-interest" name="investmentInterest" required defaultValue="">
          <option value="" disabled>Select an area</option>
          <option>Multifamily Acquisitions</option>
          <option>Affordable & Workforce Housing</option>
          <option>Commercial Redevelopment</option>
          <option>Development Projects</option>
          <option>Joint Ventures</option>
          <option>Strategic Acquisitions</option>
        </select>
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="investment-range">Estimated Investment Range</label>
        <select id="investment-range" name="investmentRange" defaultValue="">
          <option value="">Prefer not to disclose</option>
          <option>Under $250,000</option>
          <option>$250,000 – $500,000</option>
          <option>$500,000 – $1,000,000</option>
          <option>$1,000,000 – $5,000,000</option>
          <option>$5,000,000+</option>
        </select>
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="investor-message">Message</label>
        <textarea id="investor-message" name="message" />
      </div>
      <div className={styles.consent}>
        <input id="investor-consent" name="consent" type="checkbox" value="accepted" required />
        <label htmlFor="investor-consent">
          I consent to being contacted regarding this inquiry and understand that submitting this form does not
          constitute an offer, solicitation, or investment agreement.
        </label>
      </div>
      <FormStatus
        status={status}
        successMessage="Thank you. Your investor inquiry has been received for confidential review."
        errorMessage={error}
      />
      <div className={styles.submitRow}>
        <button className="button button-primary" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting…" : "Submit Investor Inquiry"}
          <Send aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

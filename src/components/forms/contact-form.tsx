"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { FormStatus } from "@/components/forms/form-status";
import styles from "./forms.module.css";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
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
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-name">Name *</label>
        <input id="contact-name" name="name" autoComplete="name" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-email">Email *</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-phone">Phone</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className={styles.field}>
        <label htmlFor="inquiry-type">Inquiry Type *</label>
        <select id="inquiry-type" name="inquiryType" required defaultValue="">
          <option value="" disabled>Select an inquiry type</option>
          <option>General Inquiry</option>
          <option>Property Acquisition</option>
          <option>Investor Relations</option>
          <option>Development Opportunity</option>
          <option>Affordable or Workforce Housing</option>
          <option>Media Inquiry</option>
          <option>Other</option>
        </select>
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="contact-message">Message *</label>
        <textarea id="contact-message" name="message" required />
      </div>
      <FormStatus
        status={status}
        successMessage="Thank you. Your message has been received and our office will review it."
        errorMessage={error}
      />
      <div className={styles.submitRow}>
        <button className="button button-primary" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting…" : "Send Inquiry"}
          <Send aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { FormStatus } from "@/components/forms/form-status";
import styles from "./forms.module.css";

export function PropertyForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      const response = await fetch("/api/property-submission", {
        method: "POST",
        body: new FormData(form),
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
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="property-company-url">Leave this field empty</label>
        <input
          id="property-company-url"
          name="companyUrl"
          tabIndex={-1}
          autoComplete="new-password"
          data-form-type="other"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="owner-name">Owner Name *</label>
        <input id="owner-name" name="ownerName" autoComplete="name" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="property-email">Email *</label>
        <input id="property-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="property-phone">Phone *</label>
        <input id="property-phone" name="phone" type="tel" autoComplete="tel" minLength={7} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="property-type">Property Type *</label>
        <select id="property-type" name="propertyType" required defaultValue="">
          <option value="" disabled>Select property type</option>
          <option>Apartment Building / Multifamily</option>
          <option>Commercial Property</option>
          <option>Retail Center</option>
          <option>Hotel / Hospitality</option>
          <option>Industrial / Warehouse</option>
          <option>Vacant Land</option>
          <option>Distressed / Value-Add Asset</option>
          <option>Other</option>
        </select>
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="property-address">Property Address *</label>
        <input id="property-address" name="propertyAddress" autoComplete="street-address" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="property-city">City *</label>
        <input id="property-city" name="city" autoComplete="address-level2" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="property-state">State *</label>
        <input id="property-state" name="state" autoComplete="address-level1" defaultValue="NC" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="asking-price">Asking Price</label>
        <input id="asking-price" name="askingPrice" inputMode="decimal" placeholder="$" />
      </div>
      <div className={styles.field}>
        <label htmlFor="occupancy-status">Occupancy Status</label>
        <select id="occupancy-status" name="occupancyStatus" defaultValue="">
          <option value="">Select occupancy</option>
          <option>Vacant</option>
          <option>Partially Occupied</option>
          <option>Fully Occupied</option>
          <option>Owner Occupied</option>
          <option>Not Applicable</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-method">Preferred Contact Method</label>
        <select id="contact-method" name="preferredContactMethod" defaultValue="Email">
          <option>Email</option>
          <option>Phone</option>
          <option>Text Message</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="property-files">Documents / Photos</label>
        <input id="property-files" name="files" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" multiple />
        <span className={styles.helper}>PDF, JPG, PNG, or WebP. Maximum five files, 8 MB each.</span>
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="property-details">Property Details *</label>
        <textarea
          id="property-details"
          name="propertyDetails"
          minLength={15}
          required
          placeholder="Include size, units, current use, condition, timing, and any other relevant details."
        />
      </div>
      <div className={styles.consent}>
        <input id="property-consent" name="consent" type="checkbox" value="accepted" required />
        <label htmlFor="property-consent">
          I confirm that I am authorized to submit this information and consent to being contacted about this
          property. Submission does not guarantee an offer or transaction.
        </label>
      </div>
      <FormStatus
        status={status}
        successMessage="Thank you. The property has been submitted for confidential review."
        errorMessage={error}
      />
      <div className={styles.submitRow}>
        <button className="button button-primary" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting…" : "Submit Property for Review"}
          <Send aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

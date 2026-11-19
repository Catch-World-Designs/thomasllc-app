"use client";

import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { primaryNavigation, siteConfig } from "@/lib/site";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brandRibbon}>
        <div className="container">
          <p className={styles.brandRibbonText}>
            Disciplined Real Estate Investment · Strategic Acquisitions · Enduring Community Stewardship across North Carolina
          </p>
        </div>
      </div>
      <div className={`${styles.main} container`}>
        <div className={styles.statement}>
          <p className="eyebrow">Thomas Everette Jr., LLC</p>
          <h2>Building value that lasts beyond the transaction.</h2>
          <Link href="/contact">
            Discuss an opportunity <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.columns}>
          <div>
            <p className={styles.label}>Office</p>
            <a href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address)}`} target="_blank" rel="noreferrer">
              <MapPin aria-hidden="true" />
              <span>
                <span className={styles.contactName}>Corporate Office</span>
                {siteConfig.addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < siteConfig.addressLines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </span>
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.offices[1].address)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin aria-hidden="true" />
              <span>
                <span className={styles.contactName}>Raleigh Office</span>
                {siteConfig.offices[1].addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < siteConfig.offices[1].addressLines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </span>
            </a>
            <address className={styles.contactItem}>
              <MapPin aria-hidden="true" />
              <span>
                <span className={styles.contactName}>Mailing Address</span>
                {siteConfig.mailingAddress.addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < siteConfig.mailingAddress.addressLines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </span>
            </address>
            {siteConfig.phoneNumbers.map((phone) => (
              <a href={phone.href} key={phone.href}>
                <Phone aria-hidden="true" />
                {phone.number}
              </a>
            ))}
            <a href={`mailto:${siteConfig.email}`}>
              <Mail aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>
          <div>
            <p className={styles.label}>Explore</p>
            {primaryNavigation.slice(0, 7).map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </div>
          <div>
            <p className={styles.label}>Connect</p>
            {primaryNavigation.slice(7).map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(247, 245, 240, 0.1)", display: "flex", flexDirection: "column", gap: 10 }}>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Thomas Everette Jr. on LinkedIn">
                <Linkedin aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Thomas Everette Jr., LLC on Facebook">
                <Facebook aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Thomas Everette Jr., LLC on Instagram">
                <Instagram aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className={`${styles.legal} container`}>
        <div className={styles.copyright}>
          <span>© {new Date().getFullYear()} Thomas Everette Jr., LLC</span>
          <span className={styles.credit}>
            Designed By{" "}
            <a href="https://cwdezigns.com/" target="_blank" rel="noopener noreferrer">
              CWDEZIGNS
            </a>
          </span>
        </div>
        <div>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-use">Terms of Use</Link>
          <Link href="/admin/login">Admin</Link>
        </div>
      </div>
    </footer>
  );
}

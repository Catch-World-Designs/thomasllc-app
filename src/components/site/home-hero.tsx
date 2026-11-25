"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, MoveDownRight } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { imageLibrary } from "@/lib/site";
import styles from "./home-hero.module.css";
import { FocalImage } from "@/components/ui/focal-image";

export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const image = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      // Background subtle zoom-in without blocking or delaying text visibility
      if (image.current) {
        gsap.fromTo(image.current, { scale: 1.04 }, { scale: 1, duration: 1.8, ease: "power2.out" });
      }
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section className={styles.hero} ref={root}>
      <div ref={image} className={styles.background}>
        <FocalImage
          src={imageLibrary.hero}
          alt="Modern commercial architecture representing real estate investment and development"
          priority
          sizes="100vw"
        />
      </div>
      <div className={styles.overlay} />
      <div className={styles.frame} aria-hidden="true" />
      <div className={`${styles.content} container`}>
        <div className={styles.copy}>
          <p className="eyebrow" data-hero-eyebrow>North Carolina · Southeastern United States</p>
          <h1 className="display" aria-label="Building places. Compounding value.">
            <span className={styles.line}><span data-hero-line>Building places.</span></span>
            <span className={`${styles.line} ${styles.accent}`}><span data-hero-line>Compounding value.</span></span>
          </h1>
          <p className={styles.description} data-hero-copy>
            Building long-term value through strategic acquisition, development, and management of residential,
            commercial, multifamily, and mixed-use real estate assets.
          </p>
          <div className="button-row" data-hero-actions>
            <LinkButton href="/investment-portfolio">View Portfolio</LinkButton>
            <LinkButton href="/acquisitions#property-form" variant="outline">Submit Property</LinkButton>
          </div>
        </div>
        <div className={styles.heroCard} data-hero-meta>
          <span className={styles.heroCardIndex}>01 / 05</span>
          <MoveDownRight aria-hidden="true" />
          <p>Real estate investment, development, acquisition, and active asset management.</p>
          <small>Thomas Everette Jr., LLC</small>
        </div>
        <div className={styles.meta} data-hero-meta>
          <span>Investment · Development · Asset Management</span>
          <a href="#introduction">
            <ArrowDown aria-hidden="true" />
            Explore our approach
          </a>
        </div>
      </div>
    </section>
  );
}

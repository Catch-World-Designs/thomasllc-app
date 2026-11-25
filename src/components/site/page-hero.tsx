import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import styles from "./page-hero.module.css";
import { FocalImage } from "@/components/ui/focal-image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  actionLabel?: string;
  actionHref?: string;
};

export function PageHero({ eyebrow, title, subtitle, image, actionLabel, actionHref }: PageHeroProps) {
  const isFounderStoryHero = image.includes("executive-office");

  return (
    <section className={`${styles.hero} ${isFounderStoryHero ? styles.founderStoryHero : ""}`}>
      <div
        className={`${styles.image} ${image.includes("09_10_41") || image.includes("navy-pinstripe") || image.includes("brick-portrait-horizontal") || image.includes("executive-office") ? styles.founderImage : ""}`}
      >
        <FocalImage
          src={image}
          alt={`${title} — Thomas Everette Jr., LLC`}
          priority
          sizes="100vw"
        />
      </div>
      <div className={styles.overlay} />
      <div className={`${styles.inner} container`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight aria-hidden="true" />
          <span aria-current="page">{title}</span>
        </nav>
        <div className={styles.copy}>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {actionLabel && actionHref && (
            <div className={styles.actions}>
              <LinkButton href={actionHref}>{actionLabel}</LinkButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

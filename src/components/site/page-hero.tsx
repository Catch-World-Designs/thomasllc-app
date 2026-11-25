import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import styles from "./page-hero.module.css";
import { FocalImage } from "@/components/ui/focal-image";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  actionLabel?: string;
  actionHref?: string;
  /** Alt text for the hero photo (default: the page title). */
  imageAlt?: string;
  /** Breadcrumb trail. Default: Home > title. The last item is the current page. */
  breadcrumbs?: Crumb[];
  /** Small line under the subtitle (for example date, author, reading time). */
  meta?: React.ReactNode;
  /** "article" uses a smaller title and a shorter hero, for long headlines. */
  variant?: "default" | "article";
  /** Smaller title on phones, for long headlines that would otherwise break mid-word. */
  compactTitle?: boolean;
  unoptimized?: boolean;
};

export function PageHero({
  eyebrow, title, subtitle, image, actionLabel, actionHref,
  imageAlt, breadcrumbs, meta, variant = "default", compactTitle, unoptimized,
}: PageHeroProps) {
  const crumbs: Crumb[] = breadcrumbs ?? [{ label: "Home", href: "/" }, { label: title }];
  const isFounderStoryHero = image.includes("executive-office");

  return (
    <section className={`${styles.hero} ${isFounderStoryHero ? styles.founderStoryHero : ""} ${variant === "article" ? styles.article : ""} ${compactTitle ? styles.compactTitle : ""}`}>
      <div
        className={`${styles.image} ${image.includes("09_10_41") || image.includes("navy-pinstripe") || image.includes("brick-portrait-horizontal") || image.includes("executive-office") ? styles.founderImage : ""}`}
      >
        <FocalImage
          src={image}
          alt={imageAlt || `${title} — Thomas Everette Jr., LLC`}
          priority
          unoptimized={unoptimized}
          sizes="100vw"
        />
      </div>
      <div className={styles.overlay} />
      <div className={`${styles.inner} container`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1;
            return (
              <span className={styles.crumb} key={`${crumb.label}-${index}`}>
                {crumb.href && !last ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current={last ? "page" : undefined}>{crumb.label}</span>}
                {!last ? <ChevronRight aria-hidden="true" /> : null}
              </span>
            );
          })}
        </nav>
        <div className={styles.copy}>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {meta ? <div className={styles.meta}>{meta}</div> : null}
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

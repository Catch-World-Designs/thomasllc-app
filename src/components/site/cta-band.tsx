import { LinkButton } from "@/components/ui/link-button";
import styles from "./cta-band.module.css";

type CtaBandProps = {
  eyebrow?: string;
  title: string;
  text: string;
  label: string;
  href: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaBand({
  eyebrow = "Start a Conversation",
  title,
  text,
  label,
  href,
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <section className={styles.section}>
      <div className={`${styles.inner} container`}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className={styles.action}>
          <p>{text}</p>
          <div className="button-row">
            <LinkButton href={href}>{label}</LinkButton>
            {secondaryLabel && secondaryHref ? (
              <LinkButton href={secondaryHref} variant="outline">{secondaryLabel}</LinkButton>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

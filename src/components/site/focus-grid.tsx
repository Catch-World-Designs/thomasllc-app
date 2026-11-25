import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { focusAreas } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import styles from "./focus-grid.module.css";
import { FocalImage } from "@/components/ui/focal-image";

export function FocusGrid() {
  return (
    <div className={styles.grid}>
      {focusAreas.map((area, index) => (
        <Reveal className={styles.reveal} delay={index * 0.05} key={area.title}>
          <Link className={styles.card} href={area.href}>
            <div className={styles.image}>
              <FocalImage src={area.image} alt={area.title} sizes="(max-width: 600px) 100vw, (max-width: 1040px) 50vw, 25vw" />
            </div>
            <div className={styles.shade} />
            <span className={styles.number}>{area.number}</span>
            <div className={styles.content}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </div>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

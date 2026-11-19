import { Check } from "lucide-react";
import Image from "next/image";
import type { ContentSection } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import styles from "./content-sections.module.css";

function isPortraitImage(src?: string): boolean {
  if (!src) return false;
  if (src.includes("leadership") || src.includes("tamia-everette")) return false;
  return (
    src.includes("thomas-everette-jr") &&
    !src.includes("chicago-board-of-trade")
  ) || src.includes("09_10_41");
}

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <>
      {sections.map((section, sectionIndex) => {
        const isPortrait = isPortraitImage(section.image);

        return (
          <section
            className={`${styles.section} ${
              section.tone === "dark" ? "surface-dark" : section.tone === "sand" ? "surface-sand" : ""
            }`}
            key={`${section.title}-${sectionIndex}`}
          >
            <div className="container">
              {isPortrait ? (
                <div>
                  <Reveal className={styles.heading}>
                    <div>
                      {section.eyebrow ? <p className="eyebrow">{section.eyebrow}</p> : null}
                      <h2>{section.title}</h2>
                    </div>
                  </Reveal>
                  <div className={styles.portraitLayout}>
                    <Reveal className={styles.portraitVisual}>
                      <div
                        className={`${styles.portraitImage} ${section.image?.includes("09_10_41") ? styles.founderPortraitImage : ""} ${section.image?.includes("project-media/06-") ? styles.projectPromotionalImage : ""}`}
                      >
                        <Image
                          src={section.image!}
                          alt={section.imageAlt || section.title}
                          fill
                          sizes="(max-width: 900px) 100vw, 50vw"
                        />
                      </div>
                      <div className={styles.visualMeta}>
                        <span>{String(sectionIndex + 1).padStart(2, "0")}</span>
                        <p>{section.eyebrow || "Thomas Everette Jr., LLC"}</p>
                      </div>
                    </Reveal>
                    <div className={styles.portraitCopy}>
                      {section.body ? (
                        <div className={styles.body}>
                          {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </div>
                      ) : null}
                      {section.items ? (
                        <div className={styles.portraitItems}>
                          {section.items.map((item) => (
                            <div className={styles.portraitItem} key={item.title}>
                              <Check aria-hidden="true" />
                              <div>
                                <h3>{item.title}</h3>
                                {item.text ? <p>{item.text}</p> : null}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <Reveal className={styles.heading}>
                    <div>
                      {section.eyebrow ? <p className="eyebrow">{section.eyebrow}</p> : null}
                      <h2>{section.title}</h2>
                    </div>
                    {section.body ? (
                      <div className={styles.body}>
                        {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    ) : null}
                  </Reveal>
                  {section.image ? (
                    <Reveal className={styles.visual}>
                      <div
                        className={`${styles.visualImage} ${section.image.includes("leadership") ? styles.leadershipVisual : ""}`}
                      >
                        <Image
                          src={section.image}
                          alt={section.imageAlt || section.title}
                          fill
                          sizes="(max-width: 900px) 100vw, 80vw"
                        />
                      </div>
                      <div className={styles.visualMeta}>
                        <span>{String(sectionIndex + 1).padStart(2, "0")}</span>
                        <p>{section.eyebrow || "Thomas Everette Jr., LLC"}</p>
                      </div>
                    </Reveal>
                  ) : null}
                  {section.items ? (
                    <div className={styles.items}>
                      {section.items.map((item, index) => (
                        <Reveal className={styles.item} delay={index * 0.035} key={item.title}>
                          <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                          <Check aria-hidden="true" />
                          <h3>{item.title}</h3>
                          {item.text ? <p>{item.text}</p> : null}
                        </Reveal>
                      ))}
                    </div>
                  ) : null}
                </>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}

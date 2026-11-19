"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SiteMotion() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (pathname.startsWith("/admin") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      if (progress.current) {
        gsap.set(progress.current, { scaleX: 0, transformOrigin: "left center" });
        gsap.to(progress.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }

      // Ensure header and hero copy are immediately visible without blank delay


      const sections = gsap.utils.toArray<HTMLElement>("#main-content > section:not(:first-child)");
      sections.forEach((section) => {
        const headings = section.querySelectorAll<HTMLElement>("h2, blockquote");
        if (headings.length) {
          gsap.fromTo(
            headings,
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.05,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 82%",
                once: true,
              },
            },
          );
        }
      });

      const parallaxImages = gsap.utils.toArray<HTMLElement>(
        [
          '[class*="visualImage"]',
          '[class*="editorialImageMain"] > div',
          '[class*="editorialImageSmall"] > div',
          '[class*="missionImage"]',
          '[class*="pathwayImage"]',
          '[class*="focus-grid_image"]',
        ].join(","),
      );

      parallaxImages.forEach((image) => {
        gsap.fromTo(
          image,
          { backgroundPositionY: "58%" },
          {
            backgroundPositionY: "42%",
            ease: "none",
            scrollTrigger: {
              trigger: image,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });

      const imageWindows = gsap.utils.toArray<HTMLElement>(
        '[class*="visual"], [class*="editorialImageMain"], [class*="editorialImageSmall"]',
      );
      imageWindows.forEach((windowElement) => {
        gsap.fromTo(
          windowElement,
          { autoAlpha: 0, y: 55, scale: 0.975 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: windowElement,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    });

    return () => context.revert();
  }, [pathname]);

  return <div ref={progress} className="scroll-progress" aria-hidden="true" />;
}

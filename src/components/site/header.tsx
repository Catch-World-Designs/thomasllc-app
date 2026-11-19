"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { primaryNavigation, siteConfig } from "@/lib/site";
import styles from "./header.module.css";

const primaryDesktopLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Founder Story", href: "/thomas-everette-jr" },
  { label: "Development", href: "/development-projects" },
  { label: "Portfolio", href: "/investment-portfolio" },
];

const moreDesktopLinks = [
  { label: "Commercial", href: "/commercial-real-estate" },
  { label: "Investor Relations", href: "/investor-relations" },
  { label: "Companies", href: "/companies" },
  { label: "News & Media", href: "/news" },
  { label: "Affordable Housing", href: "/affordable-workforce-housing" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isLightPage = pathname === "/news";

  const isMoreActive = moreDesktopLinks.some((item) => item.href === pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = open ? "hidden" : previousBodyOverflow;
    document.documentElement.style.overflow = open ? "hidden" : previousHtmlOverflow;

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open && !dropdownOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open, dropdownOpen]);

  return (
    <header className={`${styles.header} ${isLightPage ? styles.light : ""} ${scrolled ? styles.scrolled : ""} ${open ? styles.menuActive : ""}`}>
      <div className={`${styles.inner} container`}>
        <Link className={styles.brand} href="/" aria-label="Thomas Everette Jr., LLC home">
          <span className={styles.mark}>{siteConfig.shortName}</span>
          <span className={styles.brandText}>
            {siteConfig.founderName}
            <small>Investment · Development · Management</small>
          </span>
        </Link>
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {primaryDesktopLinks.map((item) => (
            <Link className={pathname === item.href ? styles.active : ""} href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <div
            className={styles.dropdown}
            ref={dropdownRef}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              className={`${styles.dropdownButton} ${isMoreActive ? styles.active : ""}`}
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownOpen((value) => !value)}
            >
              <span>More</span>
              <ChevronDown className={`${styles.dropdownChevron} ${dropdownOpen ? styles.chevronOpen : ""}`} aria-hidden="true" />
            </button>
            {dropdownOpen && (
              <div className={styles.dropdownMenu} role="menu">
                {moreDesktopLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.dropdownLink} ${pathname === item.href ? styles.dropdownLinkActive : ""}`}
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
        <Link className={styles.headerCta} href="/acquisitions#property-form">
          Submit Property
        </Link>
        <button
          className={styles.menuButton}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <div
        className={`${styles.mobilePanel} ${open ? styles.mobileOpen : ""}`}
        id="mobile-navigation"
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          {primaryNavigation.map((item, index) => (
            <Link
              className={pathname === item.href ? styles.mobileActive : ""}
              href={item.href}
              key={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.mobileFooter}>
          <Link href="/investor-relations" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            Investor Inquiry
          </Link>
          <Link href="/acquisitions#property-form" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            Submit Property
          </Link>
        </div>
      </div>
    </header>
  );
}

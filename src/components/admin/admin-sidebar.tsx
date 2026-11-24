"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  FileText,
  Images,
  Inbox,
  Landmark,
  LogOut,
  Mail,
  Newspaper,
  Search,
  MailCheck,
  ShieldCheck,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/site";
import styles from "./admin-sidebar.module.css";

const links = [
  { label: "Overview", href: "/admin", icon: BarChart3 },
  { label: "Pages", href: "/admin/pages", icon: FileText },
  { label: "Projects", href: "/admin/projects", icon: Building2 },
  { label: "Portfolio", href: "/admin/portfolio", icon: Landmark },
  { label: "Blog Posts", href: "/admin/news", icon: Newspaper },
  { label: "Companies", href: "/admin/companies", icon: BriefcaseBusiness },
  { label: "Contact Inquiries", href: "/admin/contact-inquiries", icon: Mail },
  { label: "Investor Inquiries", href: "/admin/investor-inquiries", icon: Users },
  { label: "Property Submissions", href: "/admin/property-submissions", icon: Inbox },
  { label: "Media Library", href: "/admin/media", icon: Images },
  { label: "SEO Settings", href: "/admin/seo", icon: Search },
  { label: "Users", href: "/admin/users", icon: ShieldCheck },
  { label: "Email Notifications", href: "/admin/settings", icon: MailCheck },
];

export function AdminSidebar({ name, role }: { name: string; role: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className={styles.sidebar}>
      <Link className={styles.brand} href="/admin">
        <span>{siteConfig.shortName}</span>
        <div>Thomas J Everette<small>Administration</small></div>
      </Link>
      <nav aria-label="Administration">
        {links.filter((item) => role !== "EDITOR" || ["/admin/news", "/admin/media"].includes(item.href)).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link className={active ? styles.active : ""} href={item.href} key={item.href}>
              <Icon aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className={styles.user}>
        <div>
          <strong>{name}</strong>
          <span>{role.replace("_", " ")}</span>
        </div>
        <button type="button" onClick={logout} aria-label="Sign out">
          <LogOut aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}

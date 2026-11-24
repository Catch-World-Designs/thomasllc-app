import {
  FilePenLine,
  Mail,
  Newspaper,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await getSession();
  if (session?.role === "EDITOR") redirect("/admin/news");
  const [contacts, investors, properties, publishedNews, drafts, activity] = await Promise.all([
    prisma.contactInquiry.count(),
    prisma.investorInquiry.count(),
    prisma.propertySubmission.count(),
    prisma.newsPost.count({ where: { status: "PUBLISHED" } }),
    prisma.page.count({ where: { status: "DRAFT" } }),
    prisma.activityLog.findMany({ take: 8, orderBy: { createdAt: "desc" } }),
  ]);
  const metrics = [
    { label: "Contact Inquiries", value: contacts, icon: Mail, href: "/admin/contact-inquiries" },
    { label: "Investor Inquiries", value: investors, icon: Users, href: "/admin/investor-inquiries" },
    { label: "Property Submissions", value: properties, icon: TrendingUp, href: "/admin/property-submissions" },
    { label: "Published News", value: publishedNews, icon: Newspaper, href: "/admin/news" },
    { label: "Draft Pages", value: drafts, icon: FilePenLine, href: "/admin/pages" },
  ];
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p>Administration</p>
          <h1>Dashboard Overview</h1>
          <span>Monitor inquiries, content, and recent website activity.</span>
        </div>
        <Link href="/admin/news"><Plus aria-hidden="true" /> Create News Post</Link>
      </header>
      <section className={styles.metrics}>
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Link href={metric.href} key={metric.label}>
              <Icon aria-hidden="true" />
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </Link>
          );
        })}
      </section>
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <p>Audit Trail</p>
            <h2>Recent Activity</h2>
          </div>
        </div>
        {activity.length ? (
          <div className={styles.activity}>
            {activity.map((item) => (
              <div key={item.id}>
                <span>{item.action}</span>
                <strong>{item.resource}</strong>
                <time>{item.createdAt.toLocaleString("en-US")}</time>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>No administrator activity has been recorded yet.</div>
        )}
      </section>
    </div>
  );
}

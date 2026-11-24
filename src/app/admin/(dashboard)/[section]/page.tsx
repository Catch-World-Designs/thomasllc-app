import { notFound } from "next/navigation";
import { NotificationSettings } from "@/components/admin/notification-settings";
import { BlogManager } from "@/components/admin/blog-manager";
import { getSession } from "@/lib/auth";
import { ResourceManager } from "@/components/admin/resource-manager";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const sections: Record<string, { title: string; description: string }> = {
  pages: {
    title: "Website Pages",
    description: "Page copy, hero content, publication status aur SEO metadata manage karein.",
  },
  projects: {
    title: "Development Projects",
    description: "Development projects aur featured project content manage karein.",
  },
  portfolio: {
    title: "Portfolio Sectors",
    description: "Investment portfolio categories aur focus areas manage karein.",
  },
  news: {
    title: "News & Media",
    description: "Official company updates create, edit aur publish karein.",
  },
  companies: {
    title: "Companies",
    description: "Affiliated businesses aur venture descriptions manage karein.",
  },
  "contact-inquiries": {
    title: "Contact Inquiries",
    description: "Website se aane wali general inquiries review aur track karein.",
  },
  "investor-inquiries": {
    title: "Investor Inquiries",
    description: "Confidential investor aur partnership inquiries review karein.",
  },
  "property-submissions": {
    title: "Property Submissions",
    description: "Owners aur representatives ki acquisition opportunities review karein.",
  },
  media: {
    title: "Media Library",
    description: "Approved website files aur images upload aur manage karein.",
  },
  seo: {
    title: "SEO Settings",
    description: "Page titles, descriptions, keywords aur publishing metadata edit karein.",
  },
  users: {
    title: "Admin Users",
    description: "Administrator accounts aur role-based permissions manage karein.",
  },
  settings: {
    title: "Email Notifications",
    description: "Website form submissions ke recipient inboxes manage karein.",
  },
};

async function getRows(section: string) {
  switch (section) {
    case "pages":
    case "seo":
      return prisma.page.findMany({ orderBy: { updatedAt: "desc" } });
    case "projects":
      return prisma.project.findMany({ orderBy: { updatedAt: "desc" } });
    case "portfolio":
      return prisma.portfolioItem.findMany({ orderBy: { order: "asc" } });
    case "news":
      return prisma.newsPost.findMany({ orderBy: { updatedAt: "desc" } });
    case "companies":
      return prisma.company.findMany({ orderBy: { order: "asc" } });
    case "contact-inquiries":
      return prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" } });
    case "investor-inquiries":
      return prisma.investorInquiry.findMany({ orderBy: { createdAt: "desc" } });
    case "property-submissions":
      return prisma.propertySubmission.findMany({ orderBy: { createdAt: "desc" } });
    case "media":
      return prisma.media.findMany({ orderBy: { createdAt: "desc" } });
    case "users":
      return prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          id: true, name: true, email: true, role: true, active: true,
          emailVerifiedAt: true, approvalStatus: true, createdAt: true,
        },
      });
    case "settings":
      return [];
    default:
      return null;
  }
}

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const details = sections[section];
  if (!details) notFound();
  const session = await getSession();
  if (session?.role === "EDITOR" && !["news", "media"].includes(section)) notFound();

  if (section === "news") {
    const posts = await prisma.newsPost.findMany({ orderBy: { updatedAt: "desc" } });
    return (
      <BlogManager
        initialPosts={JSON.parse(JSON.stringify(posts))}
        authorName={session?.name || "Thomas Everette Jr., LLC"}
        readOnly={session?.role === "VIEWER"}
      />
    );
  }

  if (section === "settings") {
    const recipients = await prisma.notificationRecipient.findMany({ orderBy: { createdAt: "asc" } });
    return (
      <NotificationSettings
        initialRecipients={JSON.parse(JSON.stringify(recipients))}
        deliveryConfigured={Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM)}
        sender={process.env.EMAIL_FROM || "Not configured"}
      />
    );
  }

  const rows = await getRows(section);
  if (rows === null) notFound();

  return (
    <ResourceManager
      section={section === "seo" ? "pages" : section}
      apiSection={section === "seo" ? "pages" : undefined}
      title={details.title}
      description={details.description}
      initialRows={JSON.parse(JSON.stringify(rows))}
    />
  );
}

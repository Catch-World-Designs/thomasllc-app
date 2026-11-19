import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (email && password) {
    if (password.length < 10) {
      throw new Error("The administrator password must contain at least 10 characters.");
    }
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.upsert({
      where: { email },
      update: {
        name: "Thomas Everette Jr. Administrator",
        passwordHash,
        role: "SUPER_ADMIN",
        active: true,
      },
      create: {
        name: "Thomas Everette Jr. Administrator",
        email,
        passwordHash,
        role: "SUPER_ADMIN",
        active: true,
      },
    });
  }

  const companies = [
    {
      name: "Thomas Everette Jr., LLC",
      industry: "Real Estate Investment & Development",
      description:
        "Real estate investment, development, acquisition, and asset management company focused on residential, multifamily, commercial, hospitality, and mixed-use properties.",
      order: 1,
    },
    {
      name: "Everette Investments",
      industry: "Investment",
      description:
        "Investment-focused business platform connected to real estate and long-term asset growth.",
      order: 2,
    },
    {
      name: "Big 8 Transport",
      industry: "Commercial Transportation",
      description:
        "Commercial transportation business connected to Thomas Everette Jr.'s broader entrepreneurial and operating background.",
      order: 3,
    },
  ];

  for (const company of companies) {
    const existing = await prisma.company.findFirst({ where: { name: company.name } });
    if (!existing) await prisma.company.create({ data: company });
  }

  const notificationRecipients = [
    { label: "Primary Operations", email: "catchwagent10@gmail.com" },
    { label: "Company Information", email: "info@thomasjeverette.com" },
  ];

  for (const recipient of notificationRecipients) {
    await prisma.notificationRecipient.upsert({
      where: { email: recipient.email },
      update: { label: recipient.label, active: true },
      create: recipient,
    });
  }

  const newsPosts = [
    {
      title: "Thomas Everette Jr. Attends Chicago Real Estate Conference",
      slug: "chicago-real-estate-conference",
      excerpt:
        "Thomas Everette Jr. engaged with national commercial real estate leaders, market perspectives, and industry developments during recent sessions in Chicago.",
      content: {
        lead: "Staying attuned to broader market cycles, institutional capital perspectives, and evolving regional fundamentals is central to disciplined real estate stewardship. In late August, Thomas Everette Jr. traveled to Chicago to participate in industry discussions and connect with fellow commercial property operators.",
      },
      featuredImage: "/images/thomas-everette-jr-chicago-board-of-trade.webp",
      category: "Industry Engagement",
      author: "Thomas J. Everette Jr.",
      status: "PUBLISHED" as const,
      seoTitle: "Thomas Everette Jr. Attends Chicago Real Estate Conference",
      seoDescription:
        "Thomas Everette Jr. attended real estate industry sessions in Chicago, engaging with commercial property trends, macroeconomic fundamentals, and executive networking.",
      publishedAt: new Date("2026-08-20"),
    },
    {
      title: "A Disciplined Approach to Real Estate Investment",
      slug: "disciplined-approach-to-real-estate-investment",
      excerpt:
        "Why conservative underwriting, rigorous due diligence, and patient stewardship outlast short-term market speculation in commercial property acquisitions.",
      content: {
        lead: "In commercial real estate, sustainable value is rarely created through speculative momentum. It is built through disciplined underwriting, comprehensive due diligence, and a relentless focus on asset-level operations.",
      },
      featuredImage: "/images/thomas-everette-jr-navy-suit-office.webp",
      category: "Investment Strategy",
      author: "Thomas J. Everette Jr.",
      status: "PUBLISHED" as const,
      seoTitle: "A Disciplined Approach to Real Estate Investment | Thomas Everette Jr., LLC",
      seoDescription:
        "Explore the core investment principles guiding Thomas Everette Jr., LLC across property underwriting, risk awareness, and long-term asset management.",
      publishedAt: new Date("2026-08-28"),
    },
    {
      title: "Operating Experience That Supports Real Estate Growth",
      slug: "operating-experience-supports-real-estate-growth",
      excerpt:
        "How hands-on experience in commercial transportation and business management shapes a pragmatic, execution-first approach to real estate asset management.",
      content: {
        lead: "Successful real estate ownership is not merely a financial endeavor—it is an operating business. The leadership principles forged in commercial transportation and enterprise management translate directly to effective property stewardship.",
      },
      featuredImage: "/images/thomas-everette-jr-tan-blazer.webp",
      category: "Entrepreneurship & Operations",
      author: "Thomas J. Everette Jr.",
      status: "PUBLISHED" as const,
      seoTitle: "Operating Experience That Supports Real Estate Growth | Thomas Everette Jr., LLC",
      seoDescription:
        "Discover how entrepreneurial operating experience in commercial transportation and business management reinforces disciplined real estate development and asset management.",
      publishedAt: new Date("2026-09-04"),
    },
  ];

  for (const post of newsPosts) {
    await prisma.newsPost.upsert({
      where: { slug: post.slug },
      update: post,
      create: post,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

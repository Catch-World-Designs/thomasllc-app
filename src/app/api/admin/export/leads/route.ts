import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";

function csvCell(value: unknown) {
  const text = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

export async function GET() {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const [contacts, investors, properties] = await Promise.all([
    prisma.contactInquiry.findMany(),
    prisma.investorInquiry.findMany(),
    prisma.propertySubmission.findMany(),
  ]);
  const rows = [["Type", "Name", "Email", "Phone", "Interest / Property", "Status", "Created"]];
  contacts.forEach((item) => rows.push(["Contact", item.name, item.email, item.phone || "", item.inquiryType, item.status, item.createdAt.toISOString()]));
  investors.forEach((item) => rows.push(["Investor", item.name, item.email, item.phone || "", item.investmentInterest, item.status, item.createdAt.toISOString()]));
  properties.forEach((item) => rows.push(["Property", item.ownerName, item.email, item.phone, `${item.propertyType} — ${item.propertyAddress}`, item.status, item.createdAt.toISOString()]));
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="thomas-everette-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

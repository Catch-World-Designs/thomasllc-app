import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { publicMutationGuard } from "@/lib/api";
import { sendAdminNotification } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { cleanText } from "@/lib/security";
import { extensionForType, fileSignatureMatches, safeOriginalName } from "@/lib/upload-security";

export const runtime = "nodejs";

const schema = z.object({
  ownerName: z.string().min(2).max(120),
  email: z.string().email().max(180),
  phone: z.string().min(7).max(40),
  propertyType: z.string().min(2).max(120),
  propertyAddress: z.string().min(4).max(240),
  city: z.string().min(2).max(100),
  state: z.string().min(2).max(50),
  askingPrice: z.string().max(80).optional().default(""),
  propertyDetails: z.string().min(15).max(10000),
  occupancyStatus: z.string().max(80).optional().default(""),
  preferredContactMethod: z.string().max(40).optional().default(""),
  consent: z.literal("accepted"),
});

const allowedTypes = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);

export async function POST(request: NextRequest) {
  const blocked = publicMutationGuard(request, "property", 42 * 1024 * 1024, "multipart");
  if (blocked) return blocked;
  try {
    const form = await request.formData();
    const trap = String(form.get("companyUrl") || "");
    if (trap) return NextResponse.json({ ok: true });
    const input = schema.parse({
      ownerName: form.get("ownerName"),
      email: form.get("email"),
      phone: form.get("phone"),
      propertyType: form.get("propertyType"),
      propertyAddress: form.get("propertyAddress"),
      city: form.get("city"),
      state: form.get("state"),
      askingPrice: form.get("askingPrice"),
      propertyDetails: form.get("propertyDetails"),
      occupancyStatus: form.get("occupancyStatus"),
      preferredContactMethod: form.get("preferredContactMethod"),
      consent: form.get("consent"),
    });

    const uploadDir = path.resolve(process.env.PRIVATE_UPLOAD_DIR || "./storage/private-uploads");
    const storedFiles: { name: string; url: string; type: string; size: number }[] = [];
    const files = form.getAll("files").filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (files.length > 5) {
      return NextResponse.json({ error: "Please upload no more than five files." }, { status: 400 });
    }
    await mkdir(uploadDir, { recursive: true });
    for (const file of files) {
      if (!allowedTypes.has(file.type) || file.size > 8 * 1024 * 1024) {
        return NextResponse.json({ error: "Each file must be a PDF, JPG, PNG, or WebP under 8 MB." }, { status: 400 });
      }
      const bytes = new Uint8Array(await file.arrayBuffer());
      const extension = extensionForType(file.type);
      if (!extension || !fileSignatureMatches(file.type, bytes)) {
        return NextResponse.json({ error: "An uploaded file did not match its declared format." }, { status: 400 });
      }
      const fileName = `${randomUUID()}${extension}`;
      await writeFile(path.join(uploadDir, fileName), bytes, { flag: "wx", mode: 0o600 });
      storedFiles.push({
        name: safeOriginalName(file.name),
        url: `/api/admin/files/${fileName}`,
        type: file.type,
        size: file.size,
      });
    }

    const submission = await prisma.propertySubmission.create({
      data: {
        ownerName: cleanText(input.ownerName),
        email: input.email.toLowerCase(),
        phone: cleanText(input.phone),
        propertyType: cleanText(input.propertyType),
        propertyAddress: cleanText(input.propertyAddress),
        city: cleanText(input.city),
        state: cleanText(input.state),
        askingPrice: cleanText(input.askingPrice),
        propertyDetails: cleanText(input.propertyDetails),
        occupancyStatus: cleanText(input.occupancyStatus),
        preferredContactMethod: cleanText(input.preferredContactMethod),
        fileUploads: storedFiles,
      },
    });
    await sendAdminNotification({
      type: "property",
      subject: `New property submission: ${input.propertyType}`,
      replyTo: input.email,
      fields: {
        Owner: input.ownerName,
        Email: input.email,
        Phone: input.phone,
        Type: input.propertyType,
        Address: `${input.propertyAddress}, ${input.city}, ${input.state}`,
        "Asking Price": input.askingPrice,
        Occupancy: input.occupancyStatus,
        Details: input.propertyDetails,
        Files: storedFiles.map((file) => file.url).join(", "),
      },
    });
    return NextResponse.json({ ok: true, id: submission.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const labels: Record<string, string> = {
        ownerName: "Owner Name",
        email: "Email",
        phone: "Phone",
        propertyType: "Property Type",
        propertyAddress: "Property Address",
        city: "City",
        state: "State",
        askingPrice: "Asking Price",
        propertyDetails: "Property Details",
        occupancyStatus: "Occupancy Status",
        preferredContactMethod: "Preferred Contact Method",
        consent: "Consent checkbox",
      };
      const fields = [...new Set(error.issues.map((issue) => labels[String(issue.path[0])] || String(issue.path[0])))]
        .filter(Boolean)
        .join(", ");
      return NextResponse.json({ error: `Please check these fields: ${fields}.` }, { status: 400 });
    }
    console.error("Property submission error", error);
    return NextResponse.json({ error: "We could not submit the property. Please contact our office directly." }, { status: 500 });
  }
}

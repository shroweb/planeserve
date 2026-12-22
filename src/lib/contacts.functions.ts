// Server functions for the public contact form and the admin contacts list.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  currentAdmin,
  escapeHtml,
  loadServerAuth,
  sendAdminJourneyEmail,
  sendJourneyEmail,
} from "@/lib/app.functions";
import { ENQUIRY_SUBJECTS, buildContacts, type ContactSource } from "@/lib/contacts";

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().trim().min(1).max(120),
      email: z.string().trim().email().max(200),
      company: z.string().trim().max(160).default(""),
      aircraftType: z.string().trim().max(160).default(""),
      subject: z.enum(["enrolment", "supplier", "amo", "media", "other"]),
      message: z.string().trim().min(1).max(5000),
    }),
  )
  .handler(async ({ data }) => {
    const subject = ENQUIRY_SUBJECTS[data.subject];

    let saved = false;
    try {
      const { db, schema } = await loadServerAuth();
      await db
        .insert(schema.contactEnquiries)
        .values({ ...data, id: `enq_${crypto.randomUUID()}`, subject });
      saved = true;
    } catch (error) {
      // Keep going: the desk can still receive the message by email.
      console.error("Failed to save contact enquiry:", error);
    }

    const title = `Website enquiry: ${subject}`;
    const body = `
      <p><strong>Name:</strong> ${escapeHtml(data.name)}<br />
      <strong>Email:</strong> <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a><br />
      <strong>Company:</strong> ${escapeHtml(data.company || "Not provided")}<br />
      <strong>Aircraft type:</strong> ${escapeHtml(data.aircraftType || "Not provided")}</p>
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>`;
    const [desk] = await Promise.all([
      sendJourneyEmail("ops@aircraftprogram.com", title, title, body),
      sendAdminJourneyEmail(title, title, body),
    ]);

    // Only tell the visitor it was sent if it is stored or reached the desk.
    if (!saved && !desk.ok) throw new Error("Unable to send your message.");
    return { ok: true };
  });

function isMissingTable(error: unknown): boolean {
  const e = error as { code?: string; cause?: { code?: string } } | null;
  return e?.code === "42P01" || e?.cause?.code === "42P01";
}

export const getAdminContacts = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, eq, db, schema } = await loadServerAuth();

  const [profiles, aog, parts, enquiries, suppliers, supplierTeam, aircraft] = await Promise.all([
    db.select().from(schema.profiles).where(eq(schema.profiles.isAdmin, false)),
    db.select().from(schema.aogRequests).orderBy(desc(schema.aogRequests.createdAt)),
    db.select().from(schema.partsRequests).orderBy(desc(schema.partsRequests.createdAt)),
    db
      .select()
      .from(schema.contactEnquiries)
      .orderBy(desc(schema.contactEnquiries.createdAt))
      .catch((error: unknown) => {
        // The rest of the list still works before migration 0012 has been run.
        if (isMissingTable(error)) return [];
        throw error;
      }),
    db.select().from(schema.supplierCompanies),
    db.select().from(schema.supplierTeamMembers),
    db.select().from(schema.aircraft),
  ]);

  const companyByUser = new Map(profiles.map((p) => [p.userId, p.company]));
  const supplierNames = new Map(suppliers.map((s) => [s.id, s.name]));

  // Most trusted first: see buildContacts.
  const sources: ContactSource[] = [
    ...profiles.map((p) => ({
      type: "Customer" as const,
      name: p.name,
      email: p.email,
      phone: p.phone,
      company: p.company,
      at: p.createdAt,
      summary: "Account created",
    })),
    ...suppliers.map((s) => ({
      type: "Supplier" as const,
      name: s.contactName,
      email: s.contactEmail,
      phone: s.contactPhone,
      company: s.name,
      at: s.createdAt,
      summary: `Supplier: ${s.name}`,
    })),
    ...supplierTeam.map((m) => ({
      type: "Supplier" as const,
      name: m.name,
      email: m.email,
      phone: m.phone,
      company: supplierNames.get(m.supplierCompanyId),
      at: m.createdAt,
      summary: `Supplier team: ${m.role}`,
    })),
    ...aog.map((r) => ({
      type: "AOG request" as const,
      name: r.contactName,
      email: r.contactEmail,
      phone: r.contactPhone,
      company: companyByUser.get(r.userId),
      at: r.createdAt,
      summary: [r.caseReference || r.id, r.registration, r.partNumber || r.affectedSystem].join(
        " · ",
      ),
    })),
    ...parts.map((r) => ({
      type: "Part request" as const,
      name: r.name,
      email: r.email,
      phone: r.phone,
      company: r.company,
      at: r.createdAt,
      summary: [r.reference, r.partNumber, r.aircraftType].join(" · "),
      detail: r.additionalNotes,
    })),
    ...enquiries.map((r) => ({
      type: "Website enquiry" as const,
      name: r.name,
      email: r.email,
      company: r.company,
      at: r.createdAt,
      summary: [r.subject, r.aircraftType].filter(Boolean).join(" · "),
      detail: r.message,
    })),
    ...aircraft.map((a) => ({
      type: "Flight crew" as const,
      name: a.picName,
      email: a.picEmail,
      phone: a.picPhone,
      company: companyByUser.get(a.userId),
      at: a.createdAt,
      summary: `Pilot in command: ${a.registration}`,
    })),
  ];

  return buildContacts(sources);
});

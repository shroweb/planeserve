// Server functions for the 2026 build plan: utilisation, maintenance planning,
// document review/expiry, team tasks, shipment timeline, reporting, supplier
// performance, Parts Passport, spares, pre-positioning and the website parts list.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { loadServerAuth, currentUser, currentAdmin, assertOwnsAircraft } from "@/lib/app.functions";
import { partSlug } from "@/lib/website-parts";

const iso = (d: Date | null | undefined) => (d ? d.toISOString() : null);
const optDate = z
  .string()
  .nullable()
  .optional()
  .transform((v) => (v ? new Date(v) : null));
const newId = (prefix: string) => `${prefix}_${crypto.randomUUID()}`;

export const UTILISATION_COMPONENTS = ["Airframe", "Engine 1", "Engine 2", "APU"] as const;
export const DOCUMENT_REVIEW_STAGES = [
  "Received",
  "Being checked",
  "Customer action needed",
  "Accepted",
] as const;
export const TASK_STATUSES = ["To do", "In progress", "Done"] as const;
export const SHIPMENT_STAGES = [
  "Collected from supplier",
  "Departed origin",
  "In transit",
  "Arrived destination country",
  "Held at customs",
  "Customs cleared",
  "Out for delivery",
  "Delivered to aircraft",
  "Delay / exception",
] as const;
export const SPARE_STATUSES = [
  "Serviceable",
  "Unserviceable",
  "In repair",
  "Installed",
  "Reserved",
] as const;

// ── Utilisation & maintenance planning (items 3, 4, 5, 7, 8) ─────────────────

export type UtilisationRecord = {
  id: string;
  component: string;
  recordedOn: string;
  hours: number;
  cycles: number | null;
  note: string;
};

export type MaintenanceItemRecord = {
  id: string;
  aircraftId: string;
  title: string;
  component: string;
  ataChapter: string;
  partNumber: string;
  dueDate: string | null;
  dueHours: number | null;
  dueCycles: number | null;
  status: string;
  notes: string;
  sourcingRequestId: string | null;
  completedAt: string | null;
};

export const getAircraftPlanning = createServerFn({ method: "GET" })
  .inputValidator(z.object({ aircraftId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, asc, db, schema } = await loadServerAuth();
    await assertOwnsAircraft(db, schema, eq, data.aircraftId, user.id);
    const [util, items] = await Promise.all([
      db
        .select()
        .from(schema.aircraftUtilisation)
        .where(eq(schema.aircraftUtilisation.aircraftId, data.aircraftId))
        .orderBy(asc(schema.aircraftUtilisation.recordedOn)),
      db
        .select()
        .from(schema.maintenanceItems)
        .where(eq(schema.maintenanceItems.aircraftId, data.aircraftId))
        .orderBy(asc(schema.maintenanceItems.dueDate)),
    ]);
    return {
      utilisation: util.map((u): UtilisationRecord => ({
        id: u.id,
        component: u.component,
        recordedOn: u.recordedOn.toISOString(),
        hours: u.hours,
        cycles: u.cycles,
        note: u.note,
      })),
      items: items.map(toMaintenanceRecord),
    };
  });

function toMaintenanceRecord(m: {
  id: string;
  aircraftId: string;
  title: string;
  component: string;
  ataChapter: string;
  partNumber: string;
  dueDate: Date | null;
  dueHours: number | null;
  dueCycles: number | null;
  status: string;
  notes: string;
  sourcingRequestId: string | null;
  completedAt: Date | null;
}): MaintenanceItemRecord {
  return {
    ...m,
    dueDate: iso(m.dueDate),
    completedAt: iso(m.completedAt),
  };
}

export const addUtilisation = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      aircraftId: z.string().min(1),
      component: z.enum(UTILISATION_COMPONENTS),
      recordedOn: z.string().min(1),
      hours: z.number().min(0).max(1_000_000),
      cycles: z.number().int().min(0).max(10_000_000).nullable().default(null),
      note: z.string().max(500).default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, db, schema } = await loadServerAuth();
    await assertOwnsAircraft(db, schema, eq, data.aircraftId, user.id);
    await db.insert(schema.aircraftUtilisation).values({
      id: newId("util"),
      aircraftId: data.aircraftId,
      userId: user.id,
      component: data.component,
      recordedOn: new Date(data.recordedOn),
      hours: data.hours,
      cycles: data.cycles,
      note: data.note,
    });
    return { ok: true };
  });

export const deleteUtilisation = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .delete(schema.aircraftUtilisation)
      .where(
        and(
          eq(schema.aircraftUtilisation.id, data.id),
          eq(schema.aircraftUtilisation.userId, user.id),
        ),
      );
    return { ok: true };
  });

export const saveMaintenanceItem = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().optional(),
      aircraftId: z.string().min(1),
      title: z.string().min(1).max(200),
      component: z.enum(UTILISATION_COMPONENTS),
      ataChapter: z.string().max(40).default(""),
      partNumber: z.string().max(80).default(""),
      dueDate: optDate,
      dueHours: z.number().min(0).nullable().default(null),
      dueCycles: z.number().int().min(0).nullable().default(null),
      notes: z.string().max(2000).default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await assertOwnsAircraft(db, schema, eq, data.aircraftId, user.id);
    const { id, ...fields } = data;
    if (id) {
      await db
        .update(schema.maintenanceItems)
        .set(fields)
        .where(
          and(eq(schema.maintenanceItems.id, id), eq(schema.maintenanceItems.userId, user.id)),
        );
      return { id };
    }
    const newItemId = newId("mx");
    await db.insert(schema.maintenanceItems).values({ id: newItemId, userId: user.id, ...fields });
    return { id: newItemId };
  });

export const setMaintenanceItemStatus = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1), done: z.boolean() }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .update(schema.maintenanceItems)
      .set({ status: data.done ? "Done" : "Open", completedAt: data.done ? new Date() : null })
      .where(
        and(eq(schema.maintenanceItems.id, data.id), eq(schema.maintenanceItems.userId, user.id)),
      );
    return { ok: true };
  });

export const deleteMaintenanceItem = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .delete(schema.maintenanceItems)
      .where(
        and(eq(schema.maintenanceItems.id, data.id), eq(schema.maintenanceItems.userId, user.id)),
      );
    return { ok: true };
  });

// Item 8: after a sourcing request is opened from a requirement, link the two.
export const linkMaintenanceSourcing = createServerFn({ method: "POST" })
  .inputValidator(z.object({ itemId: z.string().min(1), requestId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const [req] = await db
      .select({ userId: schema.aogRequests.userId })
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.requestId));
    if (!req || req.userId !== user.id) throw new Error("Access denied.");
    await db
      .update(schema.maintenanceItems)
      .set({ sourcingRequestId: data.requestId })
      .where(
        and(
          eq(schema.maintenanceItems.id, data.itemId),
          eq(schema.maintenanceItems.userId, user.id),
        ),
      );
    return { ok: true };
  });

// Fleet-wide upcoming items for the dashboard.
export const getFleetPlanningSummary = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, inArray, asc, db, schema } = await loadServerAuth();
  const aircraft = await db
    .select({ id: schema.aircraft.id, registration: schema.aircraft.registration })
    .from(schema.aircraft)
    .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt)));
  const ids = aircraft.map((a) => a.id);
  if (!ids.length) return { aircraft, items: [], utilisation: [], documents: [] };
  const [items, utilisation, documents] = await Promise.all([
    db
      .select()
      .from(schema.maintenanceItems)
      .where(
        and(
          inArray(schema.maintenanceItems.aircraftId, ids),
          eq(schema.maintenanceItems.status, "Open"),
        ),
      ),
    db
      .select()
      .from(schema.aircraftUtilisation)
      .where(inArray(schema.aircraftUtilisation.aircraftId, ids))
      .orderBy(asc(schema.aircraftUtilisation.recordedOn)),
    db
      .select()
      .from(schema.aircraftDocuments)
      .where(inArray(schema.aircraftDocuments.aircraftId, ids)),
  ]);
  return {
    aircraft,
    items: items.map(toMaintenanceRecord),
    utilisation: utilisation.map((u) => ({
      aircraftId: u.aircraftId,
      component: u.component,
      recordedOn: u.recordedOn.toISOString(),
      hours: u.hours,
      cycles: u.cycles,
    })),
    documents: documents.map((d) => ({
      id: d.id,
      aircraftId: d.aircraftId,
      documentType: d.documentType,
      fileName: d.fileName,
      expiresAt: iso(d.expiresAt),
      reviewStatus: d.reviewStatus,
      reviewNote: d.reviewNote,
    })),
  };
});

// ── Documents: expiry (item 10) and review stages (item 9) ───────────────────

export const setDocumentExpiry = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1), expiresAt: optDate }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .update(schema.aircraftDocuments)
      .set({ expiresAt: data.expiresAt })
      .where(
        and(eq(schema.aircraftDocuments.id, data.id), eq(schema.aircraftDocuments.userId, user.id)),
      );
    return { ok: true };
  });

export const getDocumentReviewQueue = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { eq, desc, db, schema } = await loadServerAuth();
  const rows = await db
    .select({ doc: schema.aircraftDocuments, aircraft: schema.aircraft })
    .from(schema.aircraftDocuments)
    .innerJoin(schema.aircraft, eq(schema.aircraft.id, schema.aircraftDocuments.aircraftId))
    .orderBy(desc(schema.aircraftDocuments.createdAt));
  return rows.map(({ doc, aircraft }) => ({
    id: doc.id,
    registration: aircraft.registration,
    makeModel: aircraft.makeModel,
    documentType: doc.documentType,
    fileName: doc.fileName,
    storageKey: doc.storageKey,
    expiresAt: iso(doc.expiresAt),
    reviewStatus: doc.reviewStatus,
    reviewNote: doc.reviewNote,
    createdAt: doc.createdAt.toISOString(),
  }));
});

export const setDocumentReview = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      reviewStatus: z.enum(DOCUMENT_REVIEW_STAGES),
      reviewNote: z.string().max(1000).default(""),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    const [doc] = await db
      .update(schema.aircraftDocuments)
      .set({ reviewStatus: data.reviewStatus, reviewNote: data.reviewNote })
      .where(eq(schema.aircraftDocuments.id, data.id))
      .returning();
    if (doc && data.reviewStatus === "Customer action needed") {
      await db.insert(schema.notifications).values({
        id: newId("ntf"),
        userId: doc.userId,
        category: "AOG",
        title: `Action needed: ${doc.documentType}`,
        body: data.reviewNote || "The desk needs something from you on this document.",
        requestId: null,
        isRead: false,
        createdAt: new Date(),
      });
    }
    return { ok: true };
  });

// ── Team tasks (item 11) ──────────────────────────────────────────────────────

export type TaskRecord = {
  id: string;
  title: string;
  assignee: string;
  nextAction: string;
  dueDate: string | null;
  status: string;
  aircraftId: string | null;
  requestId: string | null;
  completedAt: string | null;
  createdAt: string;
};

export const getTasks = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, desc, db, schema } = await loadServerAuth();
  const [tasks, members, aircraft, cases] = await Promise.all([
    db
      .select()
      .from(schema.teamTasks)
      .where(eq(schema.teamTasks.userId, user.id))
      .orderBy(desc(schema.teamTasks.createdAt)),
    db
      .select({ name: schema.teamMembers.memberName })
      .from(schema.teamMembers)
      .where(eq(schema.teamMembers.userId, user.id)),
    db
      .select({ id: schema.aircraft.id, registration: schema.aircraft.registration })
      .from(schema.aircraft)
      .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt))),
    db
      .select({
        id: schema.aogRequests.id,
        registration: schema.aogRequests.registration,
        affectedSystem: schema.aogRequests.affectedSystem,
        status: schema.aogRequests.status,
      })
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.userId, user.id))
      .orderBy(desc(schema.aogRequests.createdAt)),
  ]);
  return {
    me: user.name,
    tasks: tasks.map((t): TaskRecord => ({
      ...t,
      dueDate: iso(t.dueDate),
      completedAt: iso(t.completedAt),
      createdAt: t.createdAt.toISOString(),
    })),
    people: [user.name, ...members.map((m) => m.name)].filter(Boolean),
    aircraft,
    cases: cases.filter((c) => !["Resolved", "Cancelled"].includes(c.status)),
  };
});

export const saveTask = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().optional(),
      title: z.string().min(1).max(200),
      assignee: z.string().max(120).default(""),
      nextAction: z.string().max(500).default(""),
      dueDate: optDate,
      status: z.enum(TASK_STATUSES).default("To do"),
      aircraftId: z.string().nullable().default(null),
      requestId: z.string().nullable().default(null),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    if (data.aircraftId) await assertOwnsAircraft(db, schema, eq, data.aircraftId, user.id);
    const { id, ...fields } = data;
    const completedAt = fields.status === "Done" ? new Date() : null;
    if (id) {
      await db
        .update(schema.teamTasks)
        .set({ ...fields, completedAt })
        .where(and(eq(schema.teamTasks.id, id), eq(schema.teamTasks.userId, user.id)));
      return { id };
    }
    const taskId = newId("task");
    await db
      .insert(schema.teamTasks)
      .values({ id: taskId, userId: user.id, ...fields, completedAt });
    return { id: taskId };
  });

export const deleteTask = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .delete(schema.teamTasks)
      .where(and(eq(schema.teamTasks.id, data.id), eq(schema.teamTasks.userId, user.id)));
    return { ok: true };
  });

// ── Shipment & customs timeline (item 19) ────────────────────────────────────

export type ShipmentEventRecord = {
  id: string;
  stage: string;
  location: string;
  note: string;
  occurredAt: string;
};

export const getShipmentEvents = createServerFn({ method: "GET" })
  .inputValidator(z.object({ requestId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, asc, db, schema } = await loadServerAuth();
    if (!user.isAdmin) {
      const [req] = await db
        .select({ userId: schema.aogRequests.userId })
        .from(schema.aogRequests)
        .where(eq(schema.aogRequests.id, data.requestId));
      if (!req || req.userId !== user.id) throw new Error("Access denied.");
    }
    const rows = await db
      .select()
      .from(schema.shipmentEvents)
      .where(eq(schema.shipmentEvents.requestId, data.requestId))
      .orderBy(asc(schema.shipmentEvents.occurredAt));
    return rows.map((r): ShipmentEventRecord => ({
      id: r.id,
      stage: r.stage,
      location: r.location,
      note: r.note,
      occurredAt: r.occurredAt.toISOString(),
    }));
  });

export const addShipmentEvent = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      requestId: z.string().min(1),
      stage: z.enum(SHIPMENT_STAGES),
      location: z.string().max(120).default(""),
      note: z.string().max(1000).default(""),
      occurredAt: z.string().min(1),
    }),
  )
  .handler(async ({ data }) => {
    const admin = await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db.insert(schema.shipmentEvents).values({
      id: newId("ship"),
      requestId: data.requestId,
      stage: data.stage,
      location: data.location,
      note: data.note,
      occurredAt: new Date(data.occurredAt),
      createdByUserId: admin.id,
    });
    const [req] = await db
      .select({ userId: schema.aogRequests.userId, registration: schema.aogRequests.registration })
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.requestId));
    if (req) {
      await db.insert(schema.notifications).values({
        id: newId("ntf"),
        userId: req.userId,
        category: "AOG",
        title: `${req.registration}: ${data.stage}`,
        body: [data.location, data.note].filter(Boolean).join(" · "),
        requestId: data.requestId,
        isRead: false,
        createdAt: new Date(),
      });
    }
    return { ok: true };
  });

export const deleteShipmentEvent = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db.delete(schema.shipmentEvents).where(eq(schema.shipmentEvents.id, data.id));
    return { ok: true };
  });

// ── Reporting (item 13) and supplier performance (item 18) ────────────────────

const median = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

export const getAdminReports = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { asc, db, schema } = await loadServerAuth();
  const [requests, events, rfqs, quotes, suppliers] = await Promise.all([
    db.select().from(schema.aogRequests),
    db.select().from(schema.aogStatusEvents).orderBy(asc(schema.aogStatusEvents.createdAt)),
    db.select().from(schema.supplierRfqs),
    db.select().from(schema.supplierQuotes),
    db.select().from(schema.supplierCompanies),
  ]);

  // Time spent in each status = gap until the next status event.
  const byRequest = new Map<string, { status: string; at: Date }[]>();
  for (const r of requests) byRequest.set(r.id, [{ status: "Submitted", at: r.createdAt }]);
  for (const e of events) {
    const list = byRequest.get(e.requestId);
    if (list && !(e.status === "Submitted" && list.length === 1)) {
      list.push({ status: e.status, at: e.createdAt });
    }
  }
  const stageMins = new Map<string, number[]>();
  const now = Date.now();
  const openCases: { id: string; registration: string; status: string; mins: number }[] = [];
  const resolveHours: { month: string; hours: number }[] = [];
  for (const r of requests) {
    const list = byRequest.get(r.id) ?? [];
    for (let i = 0; i < list.length - 1; i++) {
      const mins = (list[i + 1].at.getTime() - list[i].at.getTime()) / 60000;
      if (mins >= 0)
        (
          stageMins.get(list[i].status) ?? stageMins.set(list[i].status, []).get(list[i].status)!
        ).push(mins);
    }
    const last = list[list.length - 1];
    if (last && !["Resolved", "Cancelled"].includes(r.status)) {
      openCases.push({
        id: r.id,
        registration: r.registration,
        status: r.status,
        mins: (now - last.at.getTime()) / 60000,
      });
    }
    const resolved = list.find((x) => x.status === "Resolved");
    if (resolved) {
      resolveHours.push({
        month: r.createdAt.toISOString().slice(0, 7),
        hours: (resolved.at.getTime() - r.createdAt.getTime()) / 3600000,
      });
    }
  }
  const stages = [...stageMins.entries()]
    .filter(([s]) => !["Resolved", "Cancelled"].includes(s))
    .map(([status, xs]) => ({ status, cases: xs.length, medianMins: median(xs) ?? 0 }))
    .sort((a, b) => b.medianMins - a.medianMins);

  const months = new Map<string, { opened: number; resolveHours: number[] }>();
  for (const r of requests) {
    const k = r.createdAt.toISOString().slice(0, 7);
    (months.get(k) ?? months.set(k, { opened: 0, resolveHours: [] }).get(k)!).opened += 1;
  }
  for (const x of resolveHours) months.get(x.month)?.resolveHours.push(x.hours);
  const monthly = [...months.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([month, v]) => ({
      month,
      opened: v.opened,
      medianResolveHours: median(v.resolveHours),
    }));

  const supplierPerformance = suppliers
    .map((s) => {
      const theirs = rfqs.filter((r) => r.supplierCompanyId === s.id);
      const replied = theirs.filter((r) => r.respondedAt);
      const replyMins = replied.map((r) => (r.respondedAt!.getTime() - r.sentAt.getTime()) / 60000);
      const theirQuotes = quotes.filter((q) => q.supplierName === s.name);
      return {
        id: s.id,
        name: s.name,
        country: s.country,
        coverage: s.geographicCoverage,
        aircraftTypes: s.aircraftTypes,
        status: s.status,
        rfqsSent: theirs.length,
        replied: replied.length,
        medianReplyMins: median(replyMins),
        quotes: theirQuotes.length,
        quotesWon: theirQuotes.filter((q) => q.approvedAt).length,
      };
    })
    .sort((a, b) => b.rfqsSent - a.rfqsSent);

  return {
    totals: {
      cases: requests.length,
      open: openCases.length,
      medianResolveHours: median(resolveHours.map((x) => x.hours)),
    },
    stages,
    stuck: openCases.sort((a, b) => b.mins - a.mins).slice(0, 10),
    monthly,
    supplierPerformance,
  };
});

// ── Parts Passport (item 20) ──────────────────────────────────────────────────

export const getPartsPassport = createServerFn({ method: "GET" })
  .inputValidator(z.object({ aircraftId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, inArray, desc, db, schema } = await loadServerAuth();
    await assertOwnsAircraft(db, schema, eq, data.aircraftId, user.id);
    const cases = await db
      .select()
      .from(schema.aogRequests)
      .where(
        and(
          eq(schema.aogRequests.aircraftId, data.aircraftId),
          eq(schema.aogRequests.status, "Resolved"),
        ),
      )
      .orderBy(desc(schema.aogRequests.updatedAt));
    const ids = cases.map((c) => c.id);
    const [quotes, attachments] = ids.length
      ? await Promise.all([
          db
            .select()
            .from(schema.supplierQuotes)
            .where(inArray(schema.supplierQuotes.requestId, ids)),
          db
            .select()
            .from(schema.aogRequestAttachments)
            .where(inArray(schema.aogRequestAttachments.requestId, ids)),
        ])
      : [[], []];
    return cases.map((c) => {
      const q = quotes.find((x) => x.requestId === c.id && x.approvedAt);
      return {
        id: c.id,
        date: c.updatedAt.toISOString(),
        affectedSystem: c.affectedSystem,
        ataChapter: c.ataChapter ?? "",
        partNumber: c.partNumber ?? "",
        condition: q?.condition ?? "",
        paperwork: q?.paperwork ?? "",
        awbNumber: q?.awbNumber || c.awbNumber || "",
        documents: attachments
          .filter((a) => a.requestId === c.id)
          .map((a) => ({ fileName: a.fileName, storageKey: a.storageKey })),
      };
    });
  });

// ── Spare components (item 14) and pre-positioning (item 15) ─────────────────

export type SpareRecord = {
  id: string;
  partNumber: string;
  serialNumber: string;
  description: string;
  aircraftType: string;
  location: string;
  status: string;
  traceDocs: string;
  notes: string;
  updatedAt: string;
  events: { id: string; event: string; note: string; occurredAt: string }[];
};

export const getSpares = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, inArray, desc, db, schema } = await loadServerAuth();
  const spares = await db
    .select()
    .from(schema.spareComponents)
    .where(eq(schema.spareComponents.userId, user.id))
    .orderBy(desc(schema.spareComponents.updatedAt));
  const events = spares.length
    ? await db
        .select()
        .from(schema.spareComponentEvents)
        .where(
          inArray(
            schema.spareComponentEvents.componentId,
            spares.map((s) => s.id),
          ),
        )
        .orderBy(desc(schema.spareComponentEvents.occurredAt))
    : [];
  return spares.map((s): SpareRecord => ({
    id: s.id,
    partNumber: s.partNumber,
    serialNumber: s.serialNumber,
    description: s.description,
    aircraftType: s.aircraftType,
    location: s.location,
    status: s.status,
    traceDocs: s.traceDocs,
    notes: s.notes,
    updatedAt: s.updatedAt.toISOString(),
    events: events
      .filter((e) => e.componentId === s.id)
      .map((e) => ({
        id: e.id,
        event: e.event,
        note: e.note,
        occurredAt: e.occurredAt.toISOString(),
      })),
  }));
});

export const saveSpare = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().optional(),
      partNumber: z.string().min(1).max(80),
      serialNumber: z.string().max(80).default(""),
      description: z.string().max(200).default(""),
      aircraftType: z.string().max(120).default(""),
      location: z.string().max(120).default(""),
      status: z.enum(SPARE_STATUSES).default("Serviceable"),
      traceDocs: z.string().max(500).default(""),
      notes: z.string().max(2000).default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const { id, ...fields } = data;
    if (id) {
      const [before] = await db
        .select()
        .from(schema.spareComponents)
        .where(and(eq(schema.spareComponents.id, id), eq(schema.spareComponents.userId, user.id)));
      if (!before) throw new Error("Not found.");
      await db
        .update(schema.spareComponents)
        .set({ ...fields, updatedAt: new Date() })
        .where(eq(schema.spareComponents.id, id));
      const changes: string[] = [];
      if (before.status !== fields.status)
        changes.push(`Status: ${before.status} → ${fields.status}`);
      if (before.location !== fields.location)
        changes.push(`Moved: ${before.location || "—"} → ${fields.location || "—"}`);
      if (changes.length) {
        await db.insert(schema.spareComponentEvents).values({
          id: newId("spev"),
          componentId: id,
          event: changes.join(" · "),
        });
      }
      return { id };
    }
    const spareId = newId("spare");
    await db.insert(schema.spareComponents).values({ id: spareId, userId: user.id, ...fields });
    await db.insert(schema.spareComponentEvents).values({
      id: newId("spev"),
      componentId: spareId,
      event: `Added · ${fields.status}${fields.location ? ` at ${fields.location}` : ""}`,
    });
    return { id: spareId };
  });

export const addSpareEvent = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      componentId: z.string().min(1),
      event: z.string().min(1).max(200),
      note: z.string().max(1000).default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const [own] = await db
      .select({ id: schema.spareComponents.id })
      .from(schema.spareComponents)
      .where(
        and(
          eq(schema.spareComponents.id, data.componentId),
          eq(schema.spareComponents.userId, user.id),
        ),
      );
    if (!own) throw new Error("Not found.");
    await db.insert(schema.spareComponentEvents).values({ id: newId("spev"), ...data });
    return { ok: true };
  });

export const deleteSpare = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const deleted = await db
      .delete(schema.spareComponents)
      .where(
        and(eq(schema.spareComponents.id, data.id), eq(schema.spareComponents.userId, user.id)),
      )
      .returning({ id: schema.spareComponents.id });
    if (deleted.length) {
      await db
        .delete(schema.spareComponentEvents)
        .where(eq(schema.spareComponentEvents.componentId, data.id));
    }
    return { ok: true };
  });

// Where the operator's AOG cases happen vs where their serviceable spares sit.
export const getPrePositioning = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, db, schema } = await loadServerAuth();
  const [cases, spares, aircraft] = await Promise.all([
    db.select().from(schema.aogRequests).where(eq(schema.aogRequests.userId, user.id)),
    db.select().from(schema.spareComponents).where(eq(schema.spareComponents.userId, user.id)),
    db
      .select({
        registration: schema.aircraft.registration,
        baseAirport: schema.aircraft.baseAirport,
        makeModel: schema.aircraft.makeModel,
      })
      .from(schema.aircraft)
      .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt))),
  ]);
  const norm = (s: string | null | undefined) => (s ?? "").trim().toUpperCase();
  const locations = new Map<
    string,
    {
      location: string;
      cases: number;
      grounded: number;
      systems: Map<string, number>;
      spares: { partNumber: string; description: string; status: string }[];
      based: string[];
    }
  >();
  const get = (raw: string) => {
    const key = norm(raw) || "UNKNOWN";
    if (!locations.has(key))
      locations.set(key, {
        location: raw.trim() || "Location not recorded",
        cases: 0,
        grounded: 0,
        systems: new Map(),
        spares: [],
        based: [],
      });
    return locations.get(key)!;
  };
  for (const c of cases) {
    const l = get(c.location ?? "");
    l.cases += 1;
    if (c.urgency === "Aircraft grounded") l.grounded += 1;
    const sys = c.affectedSystem || "Other";
    l.systems.set(sys, (l.systems.get(sys) ?? 0) + 1);
  }
  for (const s of spares) {
    if (s.status === "Installed") continue;
    get(s.location).spares.push({
      partNumber: s.partNumber,
      description: s.description,
      status: s.status,
    });
  }
  for (const a of aircraft) if (a.baseAirport) get(a.baseAirport).based.push(a.registration);
  return [...locations.values()]
    .map((l) => ({
      location: l.location,
      cases: l.cases,
      grounded: l.grounded,
      topSystems: [...l.systems.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([system, count]) => ({ system, count })),
      spares: l.spares,
      serviceableSpares: l.spares.filter((s) => s.status === "Serviceable").length,
      based: l.based,
    }))
    .sort((a, b) => b.cases - a.cases || b.based.length - a.based.length);
});

// ── Website parts list ────────────────────────────────────────────────────────

export type WebsitePartRecord = {
  id: string;
  partNumber: string;
  description: string;
  aircraftTypes: string;
  condition: string;
  certStatus: string;
  quantity: number;
  location: string;
  published: boolean;
};

const toWebsitePart = (p: WebsitePartRecord & Record<string, unknown>): WebsitePartRecord => ({
  id: p.id,
  partNumber: p.partNumber,
  description: p.description,
  aircraftTypes: p.aircraftTypes,
  condition: p.condition,
  certStatus: p.certStatus,
  quantity: p.quantity,
  location: p.location,
  published: p.published,
});

async function loadPublishedParts() {
  try {
    const { eq, asc, db, schema } = await loadServerAuth();
    const rows = await db
      .select()
      .from(schema.websiteParts)
      .where(eq(schema.websiteParts.published, true))
      .orderBy(asc(schema.websiteParts.partNumber));
    // Location is internal; don't publish it.
    return rows.map((r) => ({
      ...toWebsitePart(r),
      location: "",
      updatedAt: iso(r.updatedAt),
    }));
  } catch (err) {
    // Public pages must not break if the table is missing or the database is down.
    console.error("[website-parts] could not load published parts", err);
    return [];
  }
}

export const getPublishedParts = createServerFn({ method: "GET" }).handler(() =>
  loadPublishedParts(),
);

export const getPublishedPart = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1).max(120) }))
  .handler(async ({ data }) => {
    const parts = await loadPublishedParts();
    const part = parts.find((p) => partSlug(p.partNumber) === data.slug.toLowerCase());
    if (!part) return null;
    const related = parts
      .filter((p) => p.id !== part.id)
      .map((p) => ({
        p,
        score: p.aircraftTypes
          .toLowerCase()
          .split(/[,/;]+/)
          .filter((t) => t.trim() && part.aircraftTypes.toLowerCase().includes(t.trim())).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(({ p }) => p);
    return { part, related };
  });

export const getWebsitePartsAdmin = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();
  const rows = await db
    .select()
    .from(schema.websiteParts)
    .orderBy(desc(schema.websiteParts.updatedAt));
  return rows.map(toWebsitePart);
});

export const saveWebsitePart = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().optional(),
      partNumber: z.string().min(1).max(80),
      description: z.string().max(200).default(""),
      aircraftTypes: z.string().max(200).default(""),
      condition: z.string().max(40).default(""),
      certStatus: z.string().max(120).default(""),
      quantity: z.number().int().min(0).max(100000).default(1),
      location: z.string().max(120).default(""),
      published: z.boolean().default(false),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    const { id, ...fields } = data;
    if (id) {
      await db
        .update(schema.websiteParts)
        .set({ ...fields, updatedAt: new Date() })
        .where(eq(schema.websiteParts.id, id));
      return { id };
    }
    const partId = newId("wpart");
    await db.insert(schema.websiteParts).values({ id: partId, ...fields });
    return { id: partId };
  });

export const deleteWebsitePart = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db.delete(schema.websiteParts).where(eq(schema.websiteParts.id, data.id));
    return { ok: true };
  });

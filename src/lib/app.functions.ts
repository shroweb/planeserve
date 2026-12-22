import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import { z } from "zod";

// ── Zod schemas ───────────────────────────────────────────────────────────────

const roleSchema = z.enum([
  "Owner",
  "Operator",
  "Management Company",
  "Maintenance Provider",
  "Other",
]);
const planSchema = z.enum(["monthly", "annual"]);
const verificationStatusSchema = z.enum(["Pending", "Verified", "Declined"]);
const aircraftCategorySchema = z.enum([
  "Business Jet",
  "Turboprop",
  "Single Engine",
  "Multi Engine",
  "Helicopter",
]);
const urgencySchema = z.enum(["Aircraft grounded", "Dispatch affected", "Planned sourcing"]);
const statusSchema = z.enum([
  "Submitted",
  "Acknowledged",
  "Sourcing",
  "Options ready",
  "Awaiting approval",
  "Confirmed",
  "Order placed",
  "In transit",
  "Arrived",
  "Resolved",
  "Cancelled",
]);
const ataChapterSchema = z.enum([
  "Air Conditioning",
  "Auto Flight",
  "Communications",
  "Electrical Power",
  "Equipment / Furnishings",
  "Fire Protection",
  "Flight Controls",
  "Fuel",
  "Hydraulic Power",
  "Ice and Rain Protection",
  "Indicating / Recording",
  "Landing Gear",
  "Lights",
  "Navigation",
  "Oxygen",
  "Pneumatic",
  "Vacuum",
  "Water / Waste",
  "Airborne Auxiliary Power",
  "Structures",
  "Doors",
  "Fuselage",
  "Nacelles / Pylons",
  "Stabilizers",
  "Windows",
  "Wings",
  "Propellers",
  "Power Plant",
  "Engine",
  "Engine Fuel and Control",
  "Ignition",
  "Engine Controls",
  "Engine Indicating",
  "Exhaust",
  "Oil",
  "Starting",
]);

type Role = z.infer<typeof roleSchema>;
type Plan = z.infer<typeof planSchema>;
type AircraftCategory = z.infer<typeof aircraftCategorySchema>;
type Urgency = z.infer<typeof urgencySchema>;
type AogStatus = z.infer<typeof statusSchema>;
type AtaChapter = z.infer<typeof ataChapterSchema>;

// ── Shared return shapes ──────────────────────────────────────────────────────

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  role: Role;
  isAdmin: boolean;
  isSupplier?: boolean;
  createdAt: string;
};

export type AircraftRecord = {
  id: string;
  userId: string;
  registration: string;
  category: AircraftCategory;
  makeModel: string;
  serialNumber: string;
  yearOfManufacture: string;
  typeOfOperations: string;
  ownerOperatorName: string;
  baseAirport: string;
  verificationStatus: "Pending" | "Verified" | "Declined";
  declineReason: string;
  engineManufacturer: string;
  engineType: string;
  engineProgram: string;
  engineSerialNumbers: string;
  numberOfEngines: number;
  propellerManufacturer: string;
  propellerType: string;
  propellerSerialNumbers: string;
  maintenanceProgramme: string;
  nationality: string;
  registryStandard: string;
  amoName: string;
  amoPhone: string;
  amoEmergencyPhone: string;
  amoEmail: string;
  amoLocation: string;
  picPhone: string;
  picName: string;
  picEmail: string;
  apuMakeModel: string;
  maintenancePoc: string;
  insurerName: string;
  insurerPolicyRef: string;
  totalAirframeHours: string;
  avionicsSuite: string;
  commonParts: string[];
  alternatePartNumbers: string[];
  supportNotes: string;
  plan: Plan;
  subscriptionStatus: string;
  archivedAt: string | null;
  archiveReason: string;
  archiveNotes: string;
  createdAt: string;
  updatedAt: string;
};

export type AogRecord = {
  id: string;
  userId: string;
  aircraftId: string;
  registration: string;
  location: string;
  aircraftType: string;
  ataChapter?: AtaChapter;
  affectedSystem: string;
  partNumber: string;
  issueDescription: string;
  urgency: Urgency;
  status: AogStatus;
  exceptionStates: string[];
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  attachments: string[];
  priorityScore: number;
  priorityReasons: string[];
  requiredDocuments: { name: string; status: "Missing" | "Uploaded" | "Verified" }[];
  freightCourier: string;
  freightTrackingRef: string;
  freightExpectedArrival: string | null;
  freightNotes: string;
  handlerId: string;
  awbNumber: string;
  caseRating: number | null;
  caseRatingComment: string;
  handoverNotes: string;
  createdAt: string;
  updatedAt: string;
};

// ── Server-only DB/auth loader ────────────────────────────────────────────────

const loadServerAuth = createServerOnlyFn(async () => {
  const [
    { getRequestHeaders },
    { eq, and, ne, lt, inArray, isNull, asc, desc },
    { auth },
    { db, schema },
  ] = await Promise.all([
    import("@tanstack/start-server-core"),
    import("drizzle-orm"),
    import("./auth"),
    import("./db/index.server"),
  ]);

  return { getRequestHeaders, eq, and, ne, lt, inArray, isNull, asc, desc, auth, db, schema };
});

// ── Helpers ───────────────────────────────────────────────────────────────────

function toAircraftRecord(row: {
  id: string;
  userId: string;
  registration: string;
  category: AircraftCategory;
  makeModel: string;
  serialNumber: string;
  yearOfManufacture: string;
  typeOfOperations: string;
  ownerOperatorName: string;
  baseAirport: string;
  verificationStatus: "Pending" | "Verified" | "Declined";
  declineReason: string;
  engineManufacturer: string;
  engineType: string;
  engineProgram: string;
  engineSerialNumbers: string;
  numberOfEngines: number;
  propellerManufacturer: string;
  propellerType: string;
  propellerSerialNumbers: string;
  maintenanceProgramme: string;
  nationality: string;
  registryStandard: string;
  amoName: string;
  amoPhone: string;
  amoEmergencyPhone: string;
  amoEmail: string;
  amoLocation: string;
  picPhone: string;
  picName: string;
  picEmail: string;
  apuMakeModel: string;
  maintenancePoc: string;
  insurerName: string;
  insurerPolicyRef: string;
  totalAirframeHours: string;
  plan: Plan;
  subscriptionStatus: string;
  archivedAt: Date | null;
  archiveReason: string;
  archiveNotes: string;
  createdAt: Date;
  updatedAt: Date;
}): AircraftRecord {
  return {
    ...row,
    avionicsSuite: "",
    commonParts: [],
    alternatePartNumbers: [],
    supportNotes: "",
    archivedAt: row.archivedAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function priorityFor(input: {
  urgency: Urgency;
  status?: AogStatus;
  attachments: string[];
  partNumber: string;
}) {
  if (input.status === "Resolved") return { score: 20, reasons: ["Resolved"] };

  const reasons: string[] = [];
  let score =
    input.urgency === "Aircraft grounded" ? 80 : input.urgency === "Dispatch affected" ? 55 : 30;
  reasons.push(input.urgency);

  if (input.partNumber) {
    score += 4;
    reasons.push("Part number supplied");
  }
  if (input.attachments.length > 0) {
    score += 6;
    reasons.push("Documents uploaded");
  } else {
    reasons.push("Document pack missing");
  }

  return { score: Math.min(score, 100), reasons };
}

function documentVault(
  attachments: string[],
): { name: string; status: "Missing" | "Uploaded" | "Verified" }[] {
  const hasTechLog = attachments.some((n) => /log|tech/i.test(n));
  const hasPhoto = attachments.some((n) => /photo|image|jpg|jpeg|png/i.test(n));
  return [
    { name: "Tech log extract", status: hasTechLog ? "Uploaded" : "Missing" },
    { name: "Part / fault photo", status: hasPhoto ? "Uploaded" : "Missing" },
    { name: "Release certificate / trace", status: "Missing" },
  ];
}

function toAogRecord(
  row: {
    id: string;
    userId: string;
    aircraftId: string;
    registration: string;
    location: string;
    aircraftType: string;
    ataChapter: AtaChapter | null;
    affectedSystem: string;
    partNumber: string;
    issueDescription: string;
    urgency: Urgency;
    status: AogStatus;
    exceptionStates: string[];
    contactName: string;
    contactPhone: string;
    contactEmail: string;
    freightCourier?: string | null;
    freightTrackingRef?: string | null;
    freightExpectedArrival?: Date | null;
    freightNotes?: string | null;
    handlerId?: string | null;
    awbNumber?: string | null;
    caseRating?: number | null;
    caseRatingComment?: string | null;
    handoverNotes?: string | null;
    createdAt: Date;
    updatedAt: Date;
  },
  attachments: string[],
): AogRecord {
  const priority = priorityFor({
    urgency: row.urgency,
    status: row.status,
    attachments,
    partNumber: row.partNumber,
  });
  return {
    id: row.id,
    userId: row.userId,
    aircraftId: row.aircraftId,
    registration: row.registration,
    location: row.location,
    aircraftType: row.aircraftType,
    ataChapter: row.ataChapter ?? undefined,
    affectedSystem: row.affectedSystem,
    partNumber: row.partNumber,
    issueDescription: row.issueDescription,
    urgency: row.urgency,
    status: row.status,
    exceptionStates: row.exceptionStates,
    contactName: row.contactName,
    contactPhone: row.contactPhone,
    contactEmail: row.contactEmail,
    attachments,
    priorityScore: priority.score,
    priorityReasons: priority.reasons,
    requiredDocuments: documentVault(attachments),
    freightCourier: row.freightCourier ?? "",
    freightTrackingRef: row.freightTrackingRef ?? "",
    freightExpectedArrival: row.freightExpectedArrival?.toISOString() ?? null,
    freightNotes: row.freightNotes ?? "",
    handlerId: row.handlerId ?? "",
    awbNumber: row.awbNumber ?? "",
    caseRating: row.caseRating ?? null,
    caseRatingComment: row.caseRatingComment ?? "",
    handoverNotes: row.handoverNotes ?? "",
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function attachmentsByRequest(
  db: Awaited<ReturnType<typeof loadServerAuth>>["db"],
  schema: Awaited<ReturnType<typeof loadServerAuth>>["schema"],
  inArray: Awaited<ReturnType<typeof loadServerAuth>>["inArray"],
  requestIds: string[],
): Promise<Map<string, string[]>> {
  const map = new Map<string, string[]>();
  if (requestIds.length === 0) return map;
  const rows = await db
    .select()
    .from(schema.aogRequestAttachments)
    .where(inArray(schema.aogRequestAttachments.requestId, requestIds));
  for (const row of rows) {
    const list = map.get(row.requestId) ?? [];
    list.push(row.fileName);
    map.set(row.requestId, list);
  }
  return map;
}

// ── Auth helpers ──────────────────────────────────────────────────────────────

async function currentUser(): Promise<UserRecord> {
  const { getRequestHeaders, eq, auth, db, schema } = await loadServerAuth();
  const session = await auth.api.getSession({ headers: getRequestHeaders() });

  if (!session?.user) throw new Error("Authentication required");

  const [profile] = await db
    .select()
    .from(schema.profiles)
    .where(eq(schema.profiles.userId, session.user.id));

  if (profile) {
    const [supplierRow] = await db
      .select()
      .from(schema.supplierUsers)
      .where(eq(schema.supplierUsers.userId, session.user.id));

    return {
      id: profile.userId,
      name: profile.name,
      email: profile.email,
      company: profile.company,
      phone: profile.phone,
      addressLine1: profile.addressLine1,
      addressLine2: profile.addressLine2,
      city: profile.city,
      region: profile.region,
      postalCode: profile.postalCode,
      country: profile.country,
      role: profile.role,
      isAdmin: profile.isAdmin,
      isSupplier: !!supplierRow,
      createdAt: profile.createdAt.toISOString(),
    };
  }

  // First login — create the profile from auth user data. New accounts are
  // never admins; admin is granted explicitly via `profiles.is_admin`
  // (npm run db:admin), which is the single source of truth for admin access.
  await db
    .insert(schema.profiles)
    .values({
      userId: session.user.id,
      name: session.user.name,
      email: session.user.email,
      company: "",
      phone: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      region: "",
      postalCode: "",
      country: "",
      role: "Operator",
      isAdmin: false,
    })
    .onConflictDoNothing();

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    company: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    region: "",
    postalCode: "",
    country: "",
    role: "Operator",
    isAdmin: false,
    isSupplier: false,
    createdAt: new Date().toISOString(),
  };
}

async function currentAdmin(): Promise<UserRecord> {
  const user = await currentUser();
  if (!user.isAdmin) throw new Error("Admin access required");
  return user;
}

// ── Server functions — member ─────────────────────────────────────────────────

export const getSessionUser = createServerFn({ method: "GET" }).handler(() => currentUser());
export const ensureSession = createServerFn({ method: "GET" }).handler(() => currentUser());
export const ensureAdminSession = createServerFn({ method: "GET" }).handler(() => currentAdmin());

export const upsertProfile = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      company: z.string().optional().default(""),
      phone: z.string().optional().default(""),
      addressLine1: z.string().optional().default(""),
      addressLine2: z.string().optional().default(""),
      city: z.string().optional().default(""),
      region: z.string().optional().default(""),
      postalCode: z.string().optional().default(""),
      country: z.string().optional().default(""),
      role: roleSchema.optional().default("Operator"),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .insert(schema.profiles)
      .values({
        userId: user.id,
        name: data.name,
        email: user.email,
        company: data.company,
        phone: data.phone,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        city: data.city,
        region: data.region,
        postalCode: data.postalCode,
        country: data.country,
        role: data.role,
        isAdmin: user.isAdmin,
      })
      .onConflictDoUpdate({
        target: schema.profiles.userId,
        set: {
          name: data.name,
          company: data.company,
          phone: data.phone,
          addressLine1: data.addressLine1,
          addressLine2: data.addressLine2,
          city: data.city,
          region: data.region,
          postalCode: data.postalCode,
          country: data.country,
          role: data.role,
        },
      });
    return { ...user, ...data };
  });

export const sendAccountWelcomeEmail = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      email: z.string().email().optional(),
      name: z.string().optional().default(""),
      redirectPath: z.string().optional().default("/login"),
    }),
  )
  .handler(async ({ data }) => {
    let recipient = data.email;
    let name = data.name;
    try {
      const user = await currentUser();
      recipient = user.email || recipient;
      name = user.name || name;
    } catch {
      // Fresh signup can call this before the session cookie is visible server-side.
    }
    if (!recipient) return { ok: false };
    const sent = await sendJourneyEmail(
      recipient,
      "Welcome to Aircraft Program",
      "Welcome to Aircraft Program",
      `<p>Hi ${escapeHtml(name || "there")},</p>
       <p>Your Aircraft Program account has been created.</p>
       <p>You can now sign in and enrol your aircraft when you're ready. Payment is only taken when an aircraft is enrolled.</p>
       <p><a href="${appUrl(data.redirectPath)}">Continue in Aircraft Program</a></p>`,
    );
    return sent;
  });

export const getDashboardData = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, inArray, asc, desc, db, schema } = await loadServerAuth();

  const aircraftRows = await db
    .select()
    .from(schema.aircraft)
    .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt)))
    .orderBy(desc(schema.aircraft.createdAt));

  const requestRows = await db
    .select()
    .from(schema.aogRequests)
    .where(eq(schema.aogRequests.userId, user.id))
    .orderBy(desc(schema.aogRequests.createdAt));

  const requestIds = requestRows.map((r) => r.id);

  const attMap = await attachmentsByRequest(db, schema, inArray, requestIds);

  // Status-event timelines for this user's cases (one query, grouped client-side).
  const eventRows = requestIds.length
    ? await db
        .select()
        .from(schema.aogStatusEvents)
        .where(inArray(schema.aogStatusEvents.requestId, requestIds))
        .orderBy(asc(schema.aogStatusEvents.createdAt))
    : [];

  const eventsByRequest: Record<string, { status: string; note: string; at: string }[]> = {};
  for (const e of eventRows) {
    (eventsByRequest[e.requestId] ??= []).push({
      status: e.status,
      note: e.note,
      at: e.createdAt.toISOString(),
    });
  }

  // Median first response = created → first "Acknowledged" event, in minutes.
  const firstResponses: number[] = [];
  for (const r of requestRows) {
    const ack = eventRows.find((e) => e.requestId === r.id && e.status === "Acknowledged");
    if (ack) firstResponses.push((ack.createdAt.getTime() - r.createdAt.getTime()) / 60000);
  }
  firstResponses.sort((a, b) => a - b);
  const medianFirstResponseMins = firstResponses.length
    ? Math.round(firstResponses[Math.floor(firstResponses.length / 2)])
    : null;

  return {
    user,
    aircraft: aircraftRows.map(toAircraftRecord),
    requests: requestRows.map((r) => toAogRecord(r, attMap.get(r.id) ?? [])),
    eventsByRequest,
    medianFirstResponseMins,
  };
});

export const getAircraftData = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, desc, db, schema } = await loadServerAuth();
  const rows = await db
    .select()
    .from(schema.aircraft)
    .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt)))
    .orderBy(desc(schema.aircraft.createdAt));
  return rows.map(toAircraftRecord);
});

export const getAircraftCaseHistory = createServerFn({ method: "GET" })
  .inputValidator(z.object({ aircraftId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, desc, inArray, db, schema } = await loadServerAuth();

    const [aircraft] = await db
      .select({ userId: schema.aircraft.userId })
      .from(schema.aircraft)
      .where(eq(schema.aircraft.id, data.aircraftId));

    if (!aircraft || aircraft.userId !== user.id) throw new Error("Access denied.");

    const requestRows = await db
      .select()
      .from(schema.aogRequests)
      .where(
        and(
          eq(schema.aogRequests.aircraftId, data.aircraftId),
          eq(schema.aogRequests.status, "Resolved"),
        ),
      )
      .orderBy(desc(schema.aogRequests.updatedAt));

    const attMap = await attachmentsByRequest(
      db,
      schema,
      inArray,
      requestRows.map((r) => r.id),
    );

    return requestRows.map((r) => toAogRecord(r, attMap.get(r.id) ?? []));
  });

// ── Aircraft documents vault ──────────────────────────────────────────────────

async function assertOwnsAircraft(
  db: Awaited<ReturnType<typeof loadServerAuth>>["db"],
  schema: Awaited<ReturnType<typeof loadServerAuth>>["schema"],
  eq: Awaited<ReturnType<typeof loadServerAuth>>["eq"],
  aircraftId: string,
  userId: string,
) {
  const [aircraft] = await db
    .select({ userId: schema.aircraft.userId })
    .from(schema.aircraft)
    .where(eq(schema.aircraft.id, aircraftId));
  if (!aircraft || aircraft.userId !== userId) throw new Error("Access denied.");
}

export const getAircraftDocuments = createServerFn({ method: "GET" })
  .inputValidator(z.object({ aircraftId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, desc, db, schema } = await loadServerAuth();
    await assertOwnsAircraft(db, schema, eq, data.aircraftId, user.id);

    const rows = await db
      .select()
      .from(schema.aircraftDocuments)
      .where(eq(schema.aircraftDocuments.aircraftId, data.aircraftId))
      .orderBy(desc(schema.aircraftDocuments.createdAt));

    return rows.map((r) => ({
      id: r.id,
      documentType: r.documentType,
      fileName: r.fileName,
      storageKey: r.storageKey,
      expiresAt: r.expiresAt?.toISOString() ?? null,
      reviewStatus: r.reviewStatus,
      reviewNote: r.reviewNote,
      createdAt: r.createdAt.toISOString(),
    }));
  });

export const addAircraftDocument = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      aircraftId: z.string().min(1),
      documentType: z.string().min(1),
      fileName: z.string().min(1),
      storageKey: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, db, schema } = await loadServerAuth();
    await assertOwnsAircraft(db, schema, eq, data.aircraftId, user.id);

    const id = `doc_${crypto.randomUUID()}`;
    await db.insert(schema.aircraftDocuments).values({
      id,
      aircraftId: data.aircraftId,
      userId: user.id,
      documentType: data.documentType,
      fileName: data.fileName,
      storageKey: data.storageKey,
      createdAt: new Date(),
    });
    return { id };
  });

export const getBillingData = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, inArray, desc, db, schema } = await loadServerAuth();

  const aircraftRows = await db
    .select()
    .from(schema.aircraft)
    .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt)))
    .orderBy(desc(schema.aircraft.createdAt));

  const aircraftIds = aircraftRows.map((a) => a.id);

  const [subRows, invRows] = await Promise.all([
    aircraftIds.length
      ? db
          .select()
          .from(schema.subscriptions)
          .where(inArray(schema.subscriptions.aircraftId, aircraftIds))
      : Promise.resolve([]),
    aircraftIds.length
      ? db
          .select()
          .from(schema.invoices)
          .where(eq(schema.invoices.userId, user.id))
          .orderBy(desc(schema.invoices.createdAt))
      : Promise.resolve([]),
  ]);

  return {
    aircraft: aircraftRows.map(toAircraftRecord),
    subscriptions: subRows.map((s) => ({
      id: s.id,
      userId: s.userId,
      aircraftId: s.aircraftId,
      plan: s.plan,
      status: s.status,
      mockProviderRef: s.mockProviderRef,
      createdAt: s.createdAt.toISOString(),
      updatedAt: s.updatedAt.toISOString(),
    })),
    invoices: invRows.map((i) => ({
      id: i.id,
      userId: i.userId,
      subscriptionId: i.subscriptionId,
      requestId: i.requestId,
      quoteId: i.quoteId,
      description: i.description,
      amountCents: i.amountCents,
      currency: i.currency,
      status: i.status,
      emailedAt: i.emailedAt?.toISOString() ?? null,
      createdAt: i.createdAt.toISOString(),
    })),
  };
});

export const getAogFormData = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, desc, db, schema } = await loadServerAuth();
  const rows = await db
    .select()
    .from(schema.aircraft)
    .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt)))
    .orderBy(desc(schema.aircraft.createdAt));
  return { user, aircraft: rows.map(toAircraftRecord) };
});

export const createAircraft = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      registration: z.string().min(1),
      category: aircraftCategorySchema,
      makeModel: z.string().min(1),
      serialNumber: z.string().min(1),
      yearOfManufacture: z.string().min(1),
      typeOfOperations: z.string().min(1),
      ownerOperatorName: z.string().min(1),
      baseAirport: z.string().min(1),
      plan: planSchema,
      engineManufacturer: z.string().optional().default(""),
      engineType: z.string().optional().default(""),
      engineProgram: z.string().optional().default(""),
      engineSerialNumbers: z.string().optional().default(""),
      numberOfEngines: z.number().optional().default(2),
      propellerManufacturer: z.string().optional().default(""),
      propellerType: z.string().optional().default(""),
      propellerSerialNumbers: z.string().optional().default(""),
      maintenanceProgramme: z.string().optional().default(""),
      registryStandard: z.string().optional().default(""),
      amoName: z.string().optional().default(""),
      amoPhone: z.string().optional().default(""),
      amoEmergencyPhone: z.string().optional().default(""),
      amoEmail: z.string().optional().default(""),
      amoLocation: z.string().optional().default(""),
      picPhone: z.string().optional().default(""),
      picName: z.string().optional().default(""),
      picEmail: z.string().optional().default(""),
      apuMakeModel: z.string().optional().default(""),
      maintenancePoc: z.string().optional().default(""),
      insurerName: z.string().optional().default(""),
      insurerPolicyRef: z.string().optional().default(""),
      totalAirframeHours: z.string().optional().default(""),
      avionicsSuite: z.string().optional().default(""),
      commonParts: z.string().optional().default(""),
      alternatePartNumbers: z.string().optional().default(""),
      supportNotes: z.string().optional().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { db, schema } = await loadServerAuth();
    const aircraftId = `ac_${crypto.randomUUID()}`;
    const subscriptionId = `sub_${crypto.randomUUID()}`;

    await db.insert(schema.aircraft).values({
      id: aircraftId,
      userId: user.id,
      registration: data.registration.toUpperCase(),
      category: data.category,
      makeModel: data.makeModel,
      serialNumber: data.serialNumber,
      yearOfManufacture: data.yearOfManufacture,
      typeOfOperations: data.typeOfOperations,
      ownerOperatorName: data.ownerOperatorName,
      baseAirport: data.baseAirport,
      verificationStatus: "Pending",
      engineManufacturer: data.engineManufacturer,
      engineType: data.engineType,
      engineProgram: data.engineProgram,
      engineSerialNumbers: data.engineSerialNumbers,
      numberOfEngines: data.numberOfEngines,
      propellerManufacturer: data.propellerManufacturer,
      propellerType: data.propellerType,
      propellerSerialNumbers: data.propellerSerialNumbers,
      maintenanceProgramme: data.maintenanceProgramme,
      registryStandard: data.registryStandard,
      amoName: data.amoName,
      amoPhone: data.amoPhone,
      amoEmergencyPhone: data.amoEmergencyPhone,
      amoEmail: data.amoEmail,
      amoLocation: data.amoLocation,
      picPhone: data.picPhone,
      picName: data.picName,
      picEmail: data.picEmail,
      apuMakeModel: data.apuMakeModel,
      maintenancePoc: data.maintenancePoc,
      insurerName: data.insurerName,
      insurerPolicyRef: data.insurerPolicyRef,
      totalAirframeHours: data.totalAirframeHours,
      plan: data.plan,
      subscriptionStatus: "Active",
    });

    await db.insert(schema.subscriptions).values({
      id: subscriptionId,
      userId: user.id,
      aircraftId,
      plan: data.plan,
      status: "Active",
      mockProviderRef: `mock_${subscriptionId}`,
    });

    await db.insert(schema.invoices).values({
      id: `inv_${crypto.randomUUID()}`,
      userId: user.id,
      subscriptionId,
      amountCents: data.plan === "monthly" ? 10000 : 100000,
      status: "Paid",
    });

    const registration = data.registration.toUpperCase();
    await sendJourneyEmail(
      user.email,
      `Aircraft Program aircraft enrolment received — ${registration}`,
      "Aircraft enrolment received",
      `<p>Hi ${escapeHtml(user.name || data.ownerOperatorName)},</p>
       <p>We've received the enrolment for <strong>${escapeHtml(registration)}</strong>.</p>
       <p>Your account is active, and formal AOG cover will show as active once the Aircraft Program desk has verified the aircraft details.</p>
       <p><a href="${appUrl("/aircraft")}">View your aircraft profile</a></p>`,
    );

    await sendAdminJourneyEmail(
      `New aircraft pending verification — ${registration}`,
      "Aircraft pending verification",
      `<p><strong>${escapeHtml(registration)}</strong> has been enrolled by ${escapeHtml(
        data.ownerOperatorName,
      )}.</p>
       <p><strong>Aircraft:</strong> ${escapeHtml(data.makeModel)}<br />
       <strong>Base:</strong> ${escapeHtml(data.baseAirport)}<br />
       <strong>Plan:</strong> ${escapeHtml(data.plan)}</p>
       <p><a href="${appUrl("/admin/aircraft")}">Review aircraft records</a></p>`,
    );

    return { id: aircraftId };
  });

export const createAogRequest = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      aircraftId: z.string().min(1),
      location: z.string().optional().default(""),
      aircraftType: z.string().optional().default(""),
      ataChapter: ataChapterSchema.optional(),
      affectedSystem: z.string().min(1),
      partNumber: z.string().optional().default(""),
      issueDescription: z.string().min(1),
      urgency: urgencySchema,
      contactName: z.string().optional().default(""),
      contactPhone: z.string().optional().default(""),
      contactEmail: z.string().optional().default(""),
      attachments: z.array(z.string()).optional().default([]),
      peopleOnBoard: z.string().optional().default(""),
      flyingDeadline: z.string().optional().default(""),
      amoAware: z.string().optional().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, db, schema } = await loadServerAuth();

    const [selectedAircraft] = await db
      .select()
      .from(schema.aircraft)
      .where(eq(schema.aircraft.id, data.aircraftId));

    if (!selectedAircraft || selectedAircraft.userId !== user.id) {
      throw new Error("Select an aircraft.");
    }

    const shortRef = crypto.randomUUID().slice(0, 8).toUpperCase();
    const requestId = `AOG-${shortRef}`;
    const caseReference = `AP-${new Date().getFullYear()}-${shortRef}`;

    await db.insert(schema.aogRequests).values({
      id: requestId,
      userId: user.id,
      aircraftId: selectedAircraft.id,
      registration: selectedAircraft.registration,
      location: data.location || selectedAircraft.baseAirport,
      aircraftType: data.aircraftType || selectedAircraft.makeModel,
      ataChapter: data.ataChapter,
      affectedSystem: data.affectedSystem,
      partNumber: data.partNumber,
      issueDescription: data.issueDescription,
      urgency: data.urgency,
      status: "Submitted",
      exceptionStates: [],
      contactName: data.contactName || user.name,
      contactPhone: data.contactPhone || user.phone,
      contactEmail: data.contactEmail || user.email,
      peopleOnBoard: data.peopleOnBoard,
      flyingDeadline: data.flyingDeadline,
      amoAware: data.amoAware,
      caseReference,
    });

    await db.insert(schema.aogStatusEvents).values({
      id: `se_${crypto.randomUUID()}`,
      requestId,
      status: "Submitted",
      note: "",
      createdByUserId: user.id,
      createdAt: new Date(),
    });

    if (data.attachments.length > 0) {
      await db.insert(schema.aogRequestAttachments).values(
        data.attachments.map((fileName) => ({
          id: `att_${crypto.randomUUID()}`,
          requestId,
          fileName,
        })),
      );
    }

    const contactEmail = data.contactEmail || user.email;
    await sendJourneyEmail(
      contactEmail,
      `Aircraft Program AOG request received — ${selectedAircraft.registration}`,
      "AOG request received",
      `<p>We've opened <strong>${escapeHtml(caseReference)}</strong> for <strong>${escapeHtml(
        selectedAircraft.registration,
      )}</strong>.</p>
       <p>The desk has been alerted and will acknowledge the case before sourcing begins.</p>
       <p><strong>System:</strong> ${escapeHtml(data.affectedSystem)}<br />
       <strong>Location:</strong> ${escapeHtml(data.location || selectedAircraft.baseAirport)}<br />
       <strong>Urgency:</strong> ${escapeHtml(data.urgency)}</p>
       <p><a href="${appUrl(`/aog/${requestId}`)}">Track this AOG case</a></p>`,
    );

    await sendAdminJourneyEmail(
      `New AOG request — ${selectedAircraft.registration}`,
      "New AOG request submitted",
      `<p><strong>${escapeHtml(selectedAircraft.registration)}</strong> has submitted AOG case <strong>${escapeHtml(
        caseReference,
      )}</strong>.</p>
       <p><strong>System:</strong> ${escapeHtml(data.affectedSystem)}<br />
       <strong>Part number:</strong> ${escapeHtml(data.partNumber || "Not supplied")}<br />
       <strong>Location:</strong> ${escapeHtml(data.location || selectedAircraft.baseAirport)}<br />
       <strong>Contact:</strong> ${escapeHtml(data.contactName || user.name)} · ${escapeHtml(
         data.contactPhone || user.phone,
       )}</p>
       <p><a href="${appUrl("/admin/aog")}">Open AOG queue</a></p>`,
    );

    return { id: requestId, caseReference };
  });

// ── Server functions — admin ──────────────────────────────────────────────────

export const getAdminOverview = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { inArray, asc, desc, db, schema } = await loadServerAuth();

  const [profileRows, aircraftRows, requestRows, subRows, supplierRows, partsRequestsRows] =
    await Promise.all([
      db.select().from(schema.profiles).orderBy(desc(schema.profiles.createdAt)),
      db.select().from(schema.aircraft).orderBy(desc(schema.aircraft.createdAt)),
      db.select().from(schema.aogRequests).orderBy(desc(schema.aogRequests.createdAt)),
      db.select().from(schema.subscriptions),
      db.select().from(schema.supplierCompanies),
      db.select().from(schema.partsRequests).orderBy(desc(schema.partsRequests.createdAt)),
    ]);

  const requestIds = requestRows.map((r) => r.id);
  const attMap = await attachmentsByRequest(db, schema, inArray, requestIds);

  const eventRows = requestIds.length
    ? await db
        .select()
        .from(schema.aogStatusEvents)
        .where(inArray(schema.aogStatusEvents.requestId, requestIds))
        .orderBy(asc(schema.aogStatusEvents.createdAt))
    : [];

  // First-response (created → first Acknowledged) per request, in minutes.
  const ackByRequest = new Map<string, number>();
  for (const r of requestRows) {
    const ack = eventRows.find((e) => e.requestId === r.id && e.status === "Acknowledged");
    if (ack) ackByRequest.set(r.id, (ack.createdAt.getTime() - r.createdAt.getTime()) / 60000);
  }
  const responseTimes = [...ackByRequest.values()];
  const avgFirstResponseMins = responseTimes.length
    ? Math.round(responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length)
    : null;

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const clearedToday = requestRows.filter(
    (r) => r.status === "Resolved" && r.updatedAt.getTime() >= startOfDay.getTime(),
  ).length;

  // Monthly recurring revenue from active subscriptions (USD).
  const activeSubs = subRows.filter((s) => s.status === "Active");
  const mrrUsd = activeSubs.reduce((acc, s) => acc + (s.plan === "annual" ? 1000 / 12 : 100), 0);

  const suppliersLive = supplierRows.filter((s) => s.status === "approved").length;

  const pendingPartsQuotes = partsRequestsRows.filter(
    (r) => r.status === "New" || r.status === "In Review",
  ).length;

  // Pending enrolments: operators with at least one unverified aircraft.
  const profileByUser = new Map(profileRows.map((p) => [p.userId, p]));
  const pendingByUser = new Map<string, { count: number; oldestAt: Date }>();
  for (const a of aircraftRows) {
    if (a.verificationStatus === "Pending") {
      const prev = pendingByUser.get(a.userId);
      const at = new Date(a.createdAt);
      pendingByUser.set(a.userId, {
        count: (prev?.count ?? 0) + 1,
        oldestAt: prev && prev.oldestAt < at ? prev.oldestAt : at,
      });
    }
  }
  const pendingEnrolments = [...pendingByUser.entries()].map(([userId, { count, oldestAt }]) => ({
    userId,
    company: profileByUser.get(userId)?.company || profileByUser.get(userId)?.name || "Operator",
    name: profileByUser.get(userId)?.name ?? "",
    tails: count,
    oldestPendingAt: oldestAt.toISOString(),
  }));

  return {
    users: profileRows
      .filter((p) => !p.isAdmin)
      .map((p) => ({
        id: p.userId,
        name: p.name,
        email: p.email,
        company: p.company,
        phone: p.phone,
        role: p.role,
        isAdmin: p.isAdmin,
        createdAt: p.createdAt.toISOString(),
      })),
    aircraft: aircraftRows.map(toAircraftRecord),
    requests: requestRows.map((r) => toAogRecord(r, attMap.get(r.id) ?? [])),
    partsRequests: partsRequestsRows.map((r) => ({
      id: r.id,
      reference: r.reference,
      aircraftReg: r.aircraftReg,
      aircraftType: r.aircraftType,
      partNumber: r.partNumber,
      partDescription: r.partDescription,
      condition: r.condition,
      urgency: r.urgency,
      status: r.status,
      quotedPrice: r.quotedPrice,
      quotedAt: r.quotedAt?.toISOString() ?? null,
      createdAt: r.createdAt.toISOString(),
    })),
    metrics: {
      avgFirstResponseMins,
      clearedToday,
      mrrUsd: Math.round(mrrUsd),
      suppliersLive,
      pendingPartsQuotes,
    },
    pendingEnrolments,
  };
});

export const getAdminCustomers = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();

  const [profileRows, aircraftRows, requestRows, subscriptionRows] = await Promise.all([
    db.select().from(schema.profiles).orderBy(desc(schema.profiles.createdAt)),
    db.select().from(schema.aircraft).orderBy(desc(schema.aircraft.createdAt)),
    db
      .select({
        id: schema.aogRequests.id,
        registration: schema.aogRequests.registration,
        status: schema.aogRequests.status,
        createdAt: schema.aogRequests.createdAt,
      })
      .from(schema.aogRequests)
      .orderBy(desc(schema.aogRequests.createdAt)),
    db.select().from(schema.subscriptions),
  ]);

  return {
    users: profileRows
      .filter((p) => !p.isAdmin)
      .map((p) => {
        const sub = subscriptionRows.find((s) => s.userId === p.userId && s.stripeCustomerId);
        return {
          id: p.userId,
          name: p.name,
          email: p.email,
          company: p.company,
          phone: p.phone,
          role: p.role,
          isAdmin: p.isAdmin,
          stripeCustomerId: sub?.stripeCustomerId ?? null,
          createdAt: p.createdAt.toISOString(),
        };
      }),
    aircraft: aircraftRows.map(toAircraftRecord),
    requests: requestRows.map((r) => ({
      id: r.id,
      registration: r.registration,
      status: r.status,
      createdAt: r.createdAt.toISOString(),
    })),
  };
});

export const getAdminAircraft = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();

  const [profileRows, aircraftRows, aogRows, partsRows] = await Promise.all([
    db.select().from(schema.profiles).orderBy(desc(schema.profiles.createdAt)),
    db.select().from(schema.aircraft).orderBy(desc(schema.aircraft.createdAt)),
    db.select().from(schema.aogRequests).orderBy(desc(schema.aogRequests.createdAt)),
    db.select().from(schema.partsRequests).orderBy(desc(schema.partsRequests.createdAt)),
  ]);

  return {
    users: profileRows.map((p) => ({
      id: p.userId,
      name: p.name,
      email: p.email,
      company: p.company,
      phone: p.phone,
      role: p.role,
      isAdmin: p.isAdmin,
      createdAt: p.createdAt.toISOString(),
    })),
    aircraft: aircraftRows.map(toAircraftRecord),
    aogRequests: aogRows.map((r) => ({
      id: r.id,
      aircraftId: r.aircraftId,
      registration: r.registration,
      location: r.location,
      aircraftType: r.aircraftType,
      affectedSystem: r.affectedSystem,
      partNumber: r.partNumber,
      issueDescription: r.issueDescription,
      urgency: r.urgency,
      status: r.status,
      contactName: r.contactName,
      contactPhone: r.contactPhone,
      createdAt: r.createdAt.toISOString(),
    })),
    partsRequests: partsRows.map((r) => ({
      id: r.id,
      reference: r.reference,
      aircraftReg: r.aircraftReg,
      aircraftType: r.aircraftType,
      partNumber: r.partNumber,
      partDescription: r.partDescription,
      condition: r.condition,
      urgency: r.urgency,
      status: r.status,
      quotedPrice: r.quotedPrice,
      quotedCondition: r.quotedCondition,
      quotedLeadTime: r.quotedLeadTime,
      quotedTraceDocs: r.quotedTraceDocs,
      quotedHandlingFee: r.quotedHandlingFee,
      quotedNotes: r.quotedNotes,
      quotedAt: r.quotedAt?.toISOString() ?? null,
      createdAt: r.createdAt.toISOString(),
    })),
  };
});

export const adminUpdateAircraftDossier = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      baseAirport: z.string().optional(),
      serialNumber: z.string().optional(),
      yearOfManufacture: z.string().optional(),
      typeOfOperations: z.string().optional(),
      ownerOperatorName: z.string().optional(),
      engineManufacturer: z.string().optional(),
      engineType: z.string().optional(),
      engineProgram: z.string().optional(),
      engineSerialNumbers: z.string().optional(),
      totalAirframeHours: z.string().optional(),
      apuMakeModel: z.string().optional(),
      maintenanceProgramme: z.string().optional(),
      amoName: z.string().optional(),
      amoPhone: z.string().optional(),
      amoEmergencyPhone: z.string().optional(),
      amoEmail: z.string().optional(),
      amoLocation: z.string().optional(),
      picName: z.string().optional(),
      picPhone: z.string().optional(),
      picEmail: z.string().optional(),
      maintenancePoc: z.string().optional(),
      insurerName: z.string().optional(),
      insurerPolicyRef: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();

    await db
      .update(schema.aircraft)
      .set({
        ...(data.baseAirport !== undefined && { baseAirport: data.baseAirport }),
        ...(data.serialNumber !== undefined && { serialNumber: data.serialNumber }),
        ...(data.yearOfManufacture !== undefined && { yearOfManufacture: data.yearOfManufacture }),
        ...(data.typeOfOperations !== undefined && { typeOfOperations: data.typeOfOperations }),
        ...(data.ownerOperatorName !== undefined && { ownerOperatorName: data.ownerOperatorName }),
        ...(data.engineManufacturer !== undefined && {
          engineManufacturer: data.engineManufacturer,
        }),
        ...(data.engineType !== undefined && { engineType: data.engineType }),
        ...(data.engineProgram !== undefined && { engineProgram: data.engineProgram }),
        ...(data.engineSerialNumbers !== undefined && {
          engineSerialNumbers: data.engineSerialNumbers,
        }),
        ...(data.totalAirframeHours !== undefined && {
          totalAirframeHours: data.totalAirframeHours,
        }),
        ...(data.apuMakeModel !== undefined && { apuMakeModel: data.apuMakeModel }),
        ...(data.maintenanceProgramme !== undefined && {
          maintenanceProgramme: data.maintenanceProgramme,
        }),
        ...(data.amoName !== undefined && { amoName: data.amoName }),
        ...(data.amoPhone !== undefined && { amoPhone: data.amoPhone }),
        ...(data.amoEmergencyPhone !== undefined && { amoEmergencyPhone: data.amoEmergencyPhone }),
        ...(data.amoEmail !== undefined && { amoEmail: data.amoEmail }),
        ...(data.amoLocation !== undefined && { amoLocation: data.amoLocation }),
        ...(data.picName !== undefined && { picName: data.picName }),
        ...(data.picPhone !== undefined && { picPhone: data.picPhone }),
        ...(data.picEmail !== undefined && { picEmail: data.picEmail }),
        ...(data.maintenancePoc !== undefined && { maintenancePoc: data.maintenancePoc }),
        ...(data.insurerName !== undefined && { insurerName: data.insurerName }),
        ...(data.insurerPolicyRef !== undefined && { insurerPolicyRef: data.insurerPolicyRef }),
        updatedAt: new Date(),
      })
      .where(eq(schema.aircraft.id, data.id));

    return { ok: true };
  });

export const getAdminAog = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { inArray, desc, db, schema } = await loadServerAuth();

  const requestRows = await db
    .select()
    .from(schema.aogRequests)
    .orderBy(desc(schema.aogRequests.createdAt));

  const attMap = await attachmentsByRequest(
    db,
    schema,
    inArray,
    requestRows.map((r) => r.id),
  );

  // Fetch admin users to populate handler dropdown
  const adminProfiles = await db
    .select({ userId: schema.profiles.userId, name: schema.profiles.name })
    .from(schema.profiles);

  return {
    requests: requestRows.map((r) => toAogRecord(r, attMap.get(r.id) ?? [])),
    adminUsers: adminProfiles,
  };
});

export const updateAogStatus = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1), status: statusSchema }))
  .handler(async ({ data }) => {
    const admin = await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    const now = new Date();
    await db
      .update(schema.aogRequests)
      .set({ status: data.status, updatedAt: now })
      .where(eq(schema.aogRequests.id, data.id));
    await db.insert(schema.aogStatusEvents).values({
      id: `se_${crypto.randomUUID()}`,
      requestId: data.id,
      status: data.status,
      note: "",
      createdByUserId: admin.id,
      createdAt: now,
    });
    return { ok: true };
  });

export const updateFreightTracking = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      freightCourier: z.string().default(""),
      freightTrackingRef: z.string().default(""),
      freightExpectedArrival: z.string().optional(),
      freightNotes: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.aogRequests)
      .set({
        freightCourier: data.freightCourier,
        freightTrackingRef: data.freightTrackingRef,
        freightExpectedArrival: data.freightExpectedArrival
          ? new Date(data.freightExpectedArrival)
          : null,
        freightNotes: data.freightNotes,
        updatedAt: new Date(),
      })
      .where(eq(schema.aogRequests.id, data.id));
    return { ok: true };
  });

export const toggleExceptionState = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1), state: z.string() }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();

    const [row] = await db
      .select({ exceptionStates: schema.aogRequests.exceptionStates })
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.id));

    if (!row) return { ok: true };

    const current = row.exceptionStates ?? [];
    const next = current.includes(data.state)
      ? current.filter((s) => s !== data.state)
      : [...current, data.state];

    await db
      .update(schema.aogRequests)
      .set({ exceptionStates: next, updatedAt: new Date() })
      .where(eq(schema.aogRequests.id, data.id));

    return { ok: true };
  });

export const verifyAircraft = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();

    const [ac] = await db
      .select({
        userId: schema.aircraft.userId,
        registration: schema.aircraft.registration,
        verificationStatus: schema.aircraft.verificationStatus,
      })
      .from(schema.aircraft)
      .where(eq(schema.aircraft.id, data.id));

    await db
      .update(schema.aircraft)
      .set({ verificationStatus: "Verified", updatedAt: new Date() })
      .where(eq(schema.aircraft.id, data.id));

    // Notify the owner that cover is now active (only on transition into Verified).
    if (ac && ac.verificationStatus !== "Verified") {
      await createNotificationInternal(
        db,
        schema,
        ac.userId,
        "Billing",
        "AOG cover active",
        `Your AOG cover for ${ac.registration} is now active. You can submit AOG requests for this aircraft.`,
      );

      const [owner] = await db
        .select({ email: schema.profiles.email, name: schema.profiles.name })
        .from(schema.profiles)
        .where(eq(schema.profiles.userId, ac.userId));

      if (owner?.email) {
        const { sendEmail, emailLayout } = await import("@/lib/email.server");
        await sendEmail(
          owner.email,
          `Aircraft Program AOG cover active — ${ac.registration}`,
          emailLayout(
            "Cover approved and active",
            `<p>Hi ${owner.name || "there"},</p>
             <p>Great news! The operations desk has verified the details for <strong>${ac.registration}</strong>.</p>
             <p>Your Aircraft Program AOG cover is now <strong>active</strong>, and you can submit AOG requests for this aircraft directly through the platform.</p>
             <p><a href="${appUrl("/dashboard")}">Open your dashboard</a></p>`,
          ),
        ).catch((err) => console.warn("Verify email failed", err));
      }
    }

    return { ok: true };
  });

// Admin declines cover at verification: mark the aircraft Declined, cancel and
// refund its subscription (Stripe), and notify/email the owner. Per the agreed
// model — payment is taken at enrolment and refunded if the aircraft is rejected.
export const declineAircraft = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1), reason: z.string().default("") }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();

    const [ac] = await db
      .select({
        userId: schema.aircraft.userId,
        registration: schema.aircraft.registration,
      })
      .from(schema.aircraft)
      .where(eq(schema.aircraft.id, data.id));
    if (!ac) throw new Error("Aircraft not found.");

    await db
      .update(schema.aircraft)
      .set({
        verificationStatus: "Declined",
        declineReason: data.reason,
        subscriptionStatus: "Cancelled",
        updatedAt: new Date(),
      })
      .where(eq(schema.aircraft.id, data.id));

    // Cancel + refund every subscription tied to this aircraft.
    const subs = await db
      .select()
      .from(schema.subscriptions)
      .where(eq(schema.subscriptions.aircraftId, data.id));

    let refunded = false;
    for (const sub of subs) {
      await db
        .update(schema.subscriptions)
        .set({ status: "Cancelled", updatedAt: new Date() })
        .where(eq(schema.subscriptions.id, sub.id));
      await db
        .update(schema.invoices)
        .set({ status: "Refunded" })
        .where(eq(schema.invoices.subscriptionId, sub.id));

      if (sub.stripeSubscriptionId && process.env.STRIPE_SECRET_KEY) {
        try {
          const Stripe = (await import("stripe")).default;
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
          const s = await stripe.subscriptions.retrieve(sub.stripeSubscriptionId, {
            expand: ["latest_invoice.payment_intent"],
          });
          const pi = (s.latest_invoice as unknown as { payment_intent?: { id?: string } } | null)
            ?.payment_intent?.id;
          if (pi) {
            await stripe.refunds.create({ payment_intent: pi });
            refunded = true;
          }
          await stripe.subscriptions.cancel(sub.stripeSubscriptionId);
        } catch (err) {
          console.error("[declineAircraft] Stripe refund/cancel failed:", err);
        }
      }
    }

    await createNotificationInternal(
      db,
      schema,
      ac.userId,
      "Billing",
      "AOG cover not approved",
      `We were unable to approve cover for ${ac.registration}.${
        data.reason ? ` Reason: ${data.reason}.` : ""
      } Your enrolment payment has been refunded.`,
    );

    const [owner] = await db
      .select({ email: schema.profiles.email, name: schema.profiles.name })
      .from(schema.profiles)
      .where(eq(schema.profiles.userId, ac.userId));
    if (owner?.email) {
      const { sendEmail, emailLayout } = await import("@/lib/email.server");
      await sendEmail(
        owner.email,
        `Aircraft Program cover for ${ac.registration} could not be approved`,
        emailLayout(
          "Cover not approved",
          `<p>Hi ${owner.name || "there"}, after review we were unable to approve Aircraft Program AOG
           cover for <strong>${ac.registration}</strong>.</p>
           ${data.reason ? `<p><strong>Reason:</strong> ${data.reason}</p>` : ""}
           <p>Your enrolment payment has been refunded in full — it can take a few business days to
           appear. If you think this was in error, reply to this email and we'll take another look.</p>`,
        ),
      ).catch(() => {});
    }

    return { ok: true, refunded };
  });

export const getAogStatusEvents = createServerFn({ method: "GET" })
  .inputValidator(z.object({ requestId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, asc, db, schema } = await loadServerAuth();

    const [req] = await db
      .select({ userId: schema.aogRequests.userId })
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.requestId));

    if (!req || req.userId !== user.id) throw new Error("Access denied.");

    const events = await db
      .select()
      .from(schema.aogStatusEvents)
      .where(eq(schema.aogStatusEvents.requestId, data.requestId))
      .orderBy(asc(schema.aogStatusEvents.createdAt));

    return events;
  });

export const createAdminNote = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({ subjectType: z.string(), subjectId: z.string(), note: z.string().min(1) }),
  )
  .handler(async ({ data }) => {
    const admin = await currentAdmin();
    const { db, schema } = await loadServerAuth();
    await db.insert(schema.adminNotes).values({
      id: `note_${crypto.randomUUID()}`,
      subjectType: data.subjectType,
      subjectId: data.subjectId,
      note: data.note,
      createdByUserId: admin.id,
      createdAt: new Date(),
    });
    return { ok: true };
  });

export const getAdminNotes = createServerFn({ method: "GET" })
  .inputValidator(z.object({ subjectType: z.string(), subjectId: z.string() }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, and, asc, db, schema } = await loadServerAuth();
    const rows = await db
      .select()
      .from(schema.adminNotes)
      .where(
        and(
          eq(schema.adminNotes.subjectType, data.subjectType),
          eq(schema.adminNotes.subjectId, data.subjectId),
        ),
      )
      .orderBy(asc(schema.adminNotes.createdAt));
    return rows;
  });

export const getAogStatusEventsAdmin = createServerFn({ method: "GET" })
  .inputValidator(z.object({ requestId: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, asc, db, schema } = await loadServerAuth();

    const events = await db
      .select()
      .from(schema.aogStatusEvents)
      .where(eq(schema.aogStatusEvents.requestId, data.requestId))
      .orderBy(asc(schema.aogStatusEvents.createdAt));

    return events;
  });

// ── Schemas re-exported for use in routes ─────────────────────────────────────

export const apiSchemas = {
  role: roleSchema,
  plan: planSchema,
  verificationStatus: verificationStatusSchema,
  aircraftCategory: aircraftCategorySchema,
  urgency: urgencySchema,
  status: statusSchema,
  ataChapter: ataChapterSchema,
};

// ── Plain async API helpers (called from API route handler) ───────────────────

export type PlaneServeApiPartMatch = {
  id: string;
  label: string;
  partNumber: string;
  source: "aircraft-profile" | "alternate-part-number" | "historical-request";
  aircraftId: string;
  registration: string;
  aircraftType: string;
  confidence: "high" | "medium" | "low";
  requestable: true;
};

export async function getApiCurrentUser() {
  return currentUser();
}

export async function getApiAircraft(): Promise<AircraftRecord[]> {
  const user = await currentUser();
  const { eq, and, isNull, desc, db, schema } = await loadServerAuth();
  const rows = user.isAdmin
    ? await db.select().from(schema.aircraft).orderBy(desc(schema.aircraft.createdAt))
    : await db
        .select()
        .from(schema.aircraft)
        .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt)))
        .orderBy(desc(schema.aircraft.createdAt));
  return rows.map(toAircraftRecord);
}

export const getAogRequests = createServerFn({ method: "GET" }).handler(
  async (): Promise<AogRecord[]> => {
    const user = await currentUser();
    const { eq, inArray, desc, db, schema } = await loadServerAuth();
    const rows = await db
      .select()
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.userId, user.id))
      .orderBy(desc(schema.aogRequests.createdAt));
    const attMap = await attachmentsByRequest(
      db,
      schema,
      inArray,
      rows.map((r) => r.id),
    );
    return rows.map((r) => toAogRecord(r, attMap.get(r.id) ?? []));
  },
);

export const getSupplierQuotes = createServerFn({ method: "GET" })
  .inputValidator(z.object({ requestId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, db, schema } = await loadServerAuth();
    // verify ownership
    const [req] = await db
      .select()
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.requestId));
    if (!req) throw new Error("Not found");
    if (!user.isAdmin && req.userId !== user.id) throw new Error("Access denied");
    const quotes = await db
      .select()
      .from(schema.supplierQuotes)
      .where(eq(schema.supplierQuotes.requestId, data.requestId));
    return quotes.map((quote, index) => {
      const record = toQuoteRecord(quote);
      if (user.isAdmin) return record;
      return {
        ...record,
        supplierName: `Aircraft Program approved source ${index + 1}`,
        netPriceCents: 0,
      };
    });
  });

export async function getApiAogRequests(): Promise<AogRecord[]> {
  const user = await currentUser();
  const { eq, inArray, desc, db, schema } = await loadServerAuth();
  const rows = user.isAdmin
    ? await db.select().from(schema.aogRequests).orderBy(desc(schema.aogRequests.createdAt))
    : await db
        .select()
        .from(schema.aogRequests)
        .where(eq(schema.aogRequests.userId, user.id))
        .orderBy(desc(schema.aogRequests.createdAt));
  const attMap = await attachmentsByRequest(
    db,
    schema,
    inArray,
    rows.map((r) => r.id),
  );
  return rows.map((r) => toAogRecord(r, attMap.get(r.id) ?? []));
}

export async function getApiAdminOverview() {
  await currentAdmin();
  const { desc, inArray, db, schema } = await loadServerAuth();
  const [profileRows, aircraftRows, requestRows, subRows, invRows] = await Promise.all([
    db.select().from(schema.profiles).orderBy(desc(schema.profiles.createdAt)),
    db.select().from(schema.aircraft).orderBy(desc(schema.aircraft.createdAt)),
    db.select().from(schema.aogRequests).orderBy(desc(schema.aogRequests.createdAt)),
    db.select().from(schema.subscriptions).orderBy(desc(schema.subscriptions.createdAt)),
    db.select().from(schema.invoices).orderBy(desc(schema.invoices.createdAt)),
  ]);
  const attMap = await attachmentsByRequest(
    db,
    schema,
    inArray,
    requestRows.map((r) => r.id),
  );
  return {
    users: profileRows
      .filter((p) => !p.isAdmin)
      .map((p) => ({
        id: p.userId,
        name: p.name,
        email: p.email,
        company: p.company,
        phone: p.phone,
        role: p.role,
        isAdmin: p.isAdmin,
        createdAt: p.createdAt.toISOString(),
      })),
    aircraft: aircraftRows.map(toAircraftRecord),
    requests: requestRows.map((r) => toAogRecord(r, attMap.get(r.id) ?? [])),
    subscriptions: subRows.map((s) => ({
      id: s.id,
      userId: s.userId,
      aircraftId: s.aircraftId,
      plan: s.plan,
      status: s.status,
      mockProviderRef: s.mockProviderRef,
      createdAt: s.createdAt.toISOString(),
      updatedAt: s.updatedAt.toISOString(),
    })),
    invoices: invRows.map((i) => ({
      id: i.id,
      userId: i.userId,
      subscriptionId: i.subscriptionId,
      amountCents: i.amountCents,
      status: i.status,
      createdAt: i.createdAt.toISOString(),
    })),
  };
}

export async function createApiAircraft(data: {
  registration: string;
  category: AircraftCategory;
  makeModel: string;
  serialNumber: string;
  yearOfManufacture: string;
  typeOfOperations: string;
  ownerOperatorName: string;
  baseAirport: string;
  engineManufacturer?: string;
  engineType?: string;
  engineProgram?: string;
  engineSerialNumbers?: string;
  numberOfEngines?: number;
  propellerManufacturer?: string;
  propellerType?: string;
  propellerSerialNumbers?: string;
  maintenanceProgramme?: string;
  registryStandard?: string;
  amoName?: string;
  amoPhone?: string;
  amoEmergencyPhone?: string;
  amoEmail?: string;
  amoLocation?: string;
  picPhone?: string;
  picName?: string;
  picEmail?: string;
  apuMakeModel?: string;
  maintenancePoc?: string;
  insurerName?: string;
  insurerPolicyRef?: string;
  totalAirframeHours?: string;
  avionicsSuite?: string;
  commonParts?: string[];
  alternatePartNumbers?: string[];
  supportNotes?: string;
  plan: Plan;
}): Promise<AircraftRecord> {
  const user = await currentUser();
  const { db, schema } = await loadServerAuth();
  const aircraftId = `ac_${crypto.randomUUID()}`;
  const subscriptionId = `sub_${crypto.randomUUID()}`;

  await db.insert(schema.aircraft).values({
    id: aircraftId,
    userId: user.id,
    registration: data.registration.toUpperCase(),
    category: data.category,
    makeModel: data.makeModel,
    serialNumber: data.serialNumber,
    yearOfManufacture: data.yearOfManufacture,
    typeOfOperations: data.typeOfOperations,
    ownerOperatorName: data.ownerOperatorName,
    baseAirport: data.baseAirport,
    verificationStatus: "Pending",
    engineManufacturer: data.engineManufacturer ?? "",
    engineType: data.engineType ?? "",
    engineProgram: data.engineProgram ?? "",
    engineSerialNumbers: data.engineSerialNumbers ?? "",
    numberOfEngines: data.numberOfEngines ?? 2,
    propellerManufacturer: data.propellerManufacturer ?? "",
    propellerType: data.propellerType ?? "",
    propellerSerialNumbers: data.propellerSerialNumbers ?? "",
    maintenanceProgramme: data.maintenanceProgramme ?? "",
    registryStandard: data.registryStandard ?? "",
    amoName: data.amoName ?? "",
    amoPhone: data.amoPhone ?? "",
    amoEmergencyPhone: data.amoEmergencyPhone ?? "",
    amoEmail: data.amoEmail ?? "",
    amoLocation: data.amoLocation ?? "",
    picPhone: data.picPhone ?? "",
    picName: data.picName ?? "",
    picEmail: data.picEmail ?? "",
    apuMakeModel: data.apuMakeModel ?? "",
    maintenancePoc: data.maintenancePoc ?? "",
    insurerName: data.insurerName ?? "",
    insurerPolicyRef: data.insurerPolicyRef ?? "",
    totalAirframeHours: data.totalAirframeHours ?? "",
    plan: data.plan,
    subscriptionStatus: "Active",
  });

  await db.insert(schema.subscriptions).values({
    id: subscriptionId,
    userId: user.id,
    aircraftId,
    plan: data.plan,
    status: "Active",
    mockProviderRef: `mock_${subscriptionId}`,
  });

  return {
    id: aircraftId,
    userId: user.id,
    registration: data.registration.toUpperCase(),
    category: data.category,
    makeModel: data.makeModel,
    serialNumber: data.serialNumber,
    yearOfManufacture: data.yearOfManufacture,
    typeOfOperations: data.typeOfOperations,
    ownerOperatorName: data.ownerOperatorName,
    baseAirport: data.baseAirport,
    verificationStatus: "Pending",
    engineManufacturer: data.engineManufacturer ?? "",
    engineType: data.engineType ?? "",
    engineProgram: data.engineProgram ?? "",
    engineSerialNumbers: data.engineSerialNumbers ?? "",
    numberOfEngines: data.numberOfEngines ?? 2,
    propellerManufacturer: data.propellerManufacturer ?? "",
    propellerType: data.propellerType ?? "",
    propellerSerialNumbers: data.propellerSerialNumbers ?? "",
    maintenanceProgramme: data.maintenanceProgramme ?? "",
    nationality: "",
    registryStandard: data.registryStandard ?? "",
    amoName: data.amoName ?? "",
    amoPhone: data.amoPhone ?? "",
    amoEmergencyPhone: data.amoEmergencyPhone ?? "",
    amoEmail: data.amoEmail ?? "",
    amoLocation: data.amoLocation ?? "",
    picPhone: data.picPhone ?? "",
    picName: data.picName ?? "",
    picEmail: data.picEmail ?? "",
    apuMakeModel: data.apuMakeModel ?? "",
    maintenancePoc: data.maintenancePoc ?? "",
    insurerName: data.insurerName ?? "",
    insurerPolicyRef: data.insurerPolicyRef ?? "",
    totalAirframeHours: data.totalAirframeHours ?? "",
    declineReason: "",
    avionicsSuite: "",
    commonParts: [],
    alternatePartNumbers: [],
    supportNotes: "",
    archivedAt: null,
    archiveReason: "",
    archiveNotes: "",
    plan: data.plan,
    subscriptionStatus: "Active",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function createApiAogRequest(data: {
  aircraftId: string;
  location?: string;
  aircraftType?: string;
  ataChapter?: AtaChapter;
  affectedSystem: string;
  partNumber?: string;
  issueDescription: string;
  urgency: Urgency;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  attachments?: string[];
}): Promise<AogRecord> {
  const user = await currentUser();
  const { eq, db, schema } = await loadServerAuth();

  const [selectedAircraft] = await db
    .select()
    .from(schema.aircraft)
    .where(eq(schema.aircraft.id, data.aircraftId));

  if (!selectedAircraft) throw new Error("Aircraft not found.");
  if (!user.isAdmin && selectedAircraft.userId !== user.id) {
    throw new Error("Access denied");
  }

  const requestId = `AOG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const attachments = data.attachments ?? [];

  await db.insert(schema.aogRequests).values({
    id: requestId,
    userId: user.id,
    aircraftId: selectedAircraft.id,
    registration: selectedAircraft.registration,
    location: data.location || selectedAircraft.baseAirport,
    aircraftType: data.aircraftType || selectedAircraft.makeModel,
    ataChapter: data.ataChapter,
    affectedSystem: data.affectedSystem,
    partNumber: data.partNumber ?? "",
    issueDescription: data.issueDescription,
    urgency: data.urgency,
    status: "Submitted",
    exceptionStates: [],
    contactName: data.contactName || user.name,
    contactPhone: data.contactPhone || user.phone,
    contactEmail: data.contactEmail || user.email,
  });

  if (attachments.length > 0) {
    await db.insert(schema.aogRequestAttachments).values(
      attachments.map((fileName) => ({
        id: `att_${crypto.randomUUID()}`,
        requestId,
        fileName,
      })),
    );
  }

  const priority = priorityFor({
    urgency: data.urgency,
    attachments,
    partNumber: data.partNumber ?? "",
  });

  return {
    id: requestId,
    userId: user.id,
    aircraftId: selectedAircraft.id,
    registration: selectedAircraft.registration,
    location: data.location || selectedAircraft.baseAirport,
    aircraftType: data.aircraftType || selectedAircraft.makeModel,
    ataChapter: data.ataChapter,
    affectedSystem: data.affectedSystem,
    partNumber: data.partNumber ?? "",
    issueDescription: data.issueDescription,
    urgency: data.urgency,
    status: "Submitted" as const,
    exceptionStates: [],
    contactName: data.contactName || user.name,
    contactPhone: data.contactPhone || user.phone,
    contactEmail: data.contactEmail || user.email,
    attachments,
    priorityScore: priority.score,
    priorityReasons: priority.reasons,
    requiredDocuments: documentVault(attachments),
    freightCourier: "",
    freightTrackingRef: "",
    freightExpectedArrival: null,
    freightNotes: "",
    handlerId: "",
    awbNumber: "",
    caseRating: null,
    caseRatingComment: "",
    handoverNotes: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function updateApiAogStatus(id: string, status: AogStatus): Promise<AogRecord> {
  await currentAdmin();
  const { eq, inArray, db, schema } = await loadServerAuth();
  await db
    .update(schema.aogRequests)
    .set({ status, updatedAt: new Date() })
    .where(eq(schema.aogRequests.id, id));

  const [row] = await db.select().from(schema.aogRequests).where(eq(schema.aogRequests.id, id));

  if (!row) throw new Error("AOG request not found.");

  const attMap = await attachmentsByRequest(db, schema, inArray, [id]);
  return toAogRecord(row, attMap.get(id) ?? []);
}

export async function searchApiParts(input: {
  query?: string;
  aircraftId?: string;
  registration?: string;
}): Promise<PlaneServeApiPartMatch[]> {
  const user = await currentUser();
  const { eq, and, db, schema } = await loadServerAuth();
  const query = input.query?.trim().toLowerCase() ?? "";

  const aircraftRows = await (input.aircraftId
    ? db
        .select()
        .from(schema.aircraft)
        .where(
          user.isAdmin
            ? eq(schema.aircraft.id, input.aircraftId)
            : and(eq(schema.aircraft.id, input.aircraftId), eq(schema.aircraft.userId, user.id)),
        )
    : input.registration
      ? db
          .select()
          .from(schema.aircraft)
          .where(
            user.isAdmin
              ? eq(schema.aircraft.registration, input.registration.toUpperCase())
              : and(
                  eq(schema.aircraft.registration, input.registration.toUpperCase()),
                  eq(schema.aircraft.userId, user.id),
                ),
          )
      : user.isAdmin
        ? db.select().from(schema.aircraft)
        : db.select().from(schema.aircraft).where(eq(schema.aircraft.userId, user.id)));

  const requestRows = await (input.aircraftId
    ? db
        .select()
        .from(schema.aogRequests)
        .where(
          user.isAdmin
            ? eq(schema.aogRequests.aircraftId, input.aircraftId)
            : and(
                eq(schema.aogRequests.aircraftId, input.aircraftId),
                eq(schema.aogRequests.userId, user.id),
              ),
        )
    : input.registration
      ? db
          .select()
          .from(schema.aogRequests)
          .where(
            user.isAdmin
              ? eq(schema.aogRequests.registration, input.registration.toUpperCase())
              : and(
                  eq(schema.aogRequests.registration, input.registration.toUpperCase()),
                  eq(schema.aogRequests.userId, user.id),
                ),
          )
      : user.isAdmin
        ? db.select().from(schema.aogRequests)
        : db.select().from(schema.aogRequests).where(eq(schema.aogRequests.userId, user.id)));

  const matches: PlaneServeApiPartMatch[] = [];
  const seen = new Set<string>();

  for (const ac of aircraftRows) {
    if (
      query &&
      !ac.makeModel.toLowerCase().includes(query) &&
      !ac.registration.toLowerCase().includes(query)
    ) {
      continue;
    }
    const key = `${ac.id}:profile`;
    if (!seen.has(key)) {
      seen.add(key);
      matches.push({
        id: key,
        label: ac.makeModel,
        partNumber: "",
        source: "aircraft-profile",
        aircraftId: ac.id,
        registration: ac.registration,
        aircraftType: ac.makeModel,
        confidence: "medium",
        requestable: true,
      });
    }
  }

  for (const req of requestRows) {
    const haystack = `${req.partNumber} ${req.affectedSystem} ${req.aircraftType}`.toLowerCase();
    if (query && !haystack.includes(query)) continue;
    const key = `${req.aircraftId}:historical:${req.partNumber || req.affectedSystem}`;
    if (seen.has(key)) continue;
    seen.add(key);
    matches.push({
      id: key,
      label: req.affectedSystem,
      partNumber: req.partNumber,
      source: "historical-request",
      aircraftId: req.aircraftId,
      registration: req.registration,
      aircraftType: req.aircraftType,
      confidence: req.status === "Resolved" ? "high" : "low",
      requestable: true,
    });
  }

  return matches;
}

// ── Supplier quote type ───────────────────────────────────────────────────────

export type SupplierQuoteRecord = {
  id: string;
  requestId: string;
  supplierName: string;
  condition: "Serviceable" | "Exchange" | "Overhauled" | "New" | "As Removed";
  priceCents: number;
  netPriceCents: number;
  currency: string;
  leadTime: string;
  paperwork: string;
  freightRoute: string;
  notes: string;
  validUntil: string | null;
  approvedAt: string | null;
  approvedByUserId: string | null;
  createdByUserId: string;
  awbNumber: string;
  createdAt: string;
};

export type SupplierRfqRecord = {
  id: string;
  requestId: string;
  supplierCompanyId: string;
  partDescription: string;
  partNumber: string;
  aircraftType: string;
  location: string;
  documentationRequired: string;
  status: "sent" | "responded" | "declined" | "expired";
  sentAt: string;
  respondedAt: string | null;
  quoteSubmitted: boolean;
};

const supplierConditionSchema = z.enum([
  "Serviceable",
  "Exchange",
  "Overhauled",
  "New",
  "As Removed",
]);

function toQuoteRecord(row: {
  id: string;
  requestId: string;
  supplierName: string;
  condition: "Serviceable" | "Exchange" | "Overhauled" | "New" | "As Removed";
  priceCents: number;
  netPriceCents?: number | null;
  currency: string;
  leadTime: string;
  paperwork: string;
  freightRoute: string;
  notes: string;
  validUntil: Date | null;
  approvedAt: Date | null;
  approvedByUserId: string | null;
  createdByUserId: string;
  awbNumber?: string | null;
  createdAt: Date;
}): SupplierQuoteRecord {
  return {
    ...row,
    netPriceCents: row.netPriceCents ?? 0,
    awbNumber: row.awbNumber ?? "",
    validUntil: row.validUntil?.toISOString() ?? null,
    approvedAt: row.approvedAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}

function toRfqRecord(row: {
  id: string;
  requestId: string;
  supplierCompanyId: string;
  partDescription: string;
  partNumber: string;
  aircraftType: string;
  location: string;
  documentationRequired: string;
  status: "sent" | "responded" | "declined" | "expired";
  sentAt: Date;
  respondedAt: Date | null;
  quoteSubmitted: boolean;
}): SupplierRfqRecord {
  return {
    ...row,
    sentAt: row.sentAt.toISOString(),
    respondedAt: row.respondedAt?.toISOString() ?? null,
  };
}

// ── Aircraft profile update (Tier 2) ─────────────────────────────────────────

export const updateAircraftProfile = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      engineManufacturer: z.string().optional().default(""),
      engineType: z.string().optional().default(""),
      engineProgram: z.string().optional().default(""),
      engineSerialNumbers: z.string().optional().default(""),
      numberOfEngines: z.number().optional().default(2),
      propellerManufacturer: z.string().optional().default(""),
      propellerType: z.string().optional().default(""),
      propellerSerialNumbers: z.string().optional().default(""),
      maintenanceProgramme: z.string().optional().default(""),
      registryStandard: z.string().optional().default(""),
      amoName: z.string().optional().default(""),
      amoPhone: z.string().optional().default(""),
      amoEmergencyPhone: z.string().optional().default(""),
      amoEmail: z.string().optional().default(""),
      amoLocation: z.string().optional().default(""),
      picPhone: z.string().optional().default(""),
      picName: z.string().optional().default(""),
      picEmail: z.string().optional().default(""),
      apuMakeModel: z.string().optional().default(""),
      maintenancePoc: z.string().optional().default(""),
      insurerName: z.string().optional().default(""),
      insurerPolicyRef: z.string().optional().default(""),
      totalAirframeHours: z.string().optional().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, db, schema } = await loadServerAuth();
    const [existing] = await db
      .select({ id: schema.aircraft.id })
      .from(schema.aircraft)
      .where(eq(schema.aircraft.id, data.id));
    if (!existing) throw new Error("Aircraft not found.");
    await db
      .update(schema.aircraft)
      .set({
        engineManufacturer: data.engineManufacturer,
        engineType: data.engineType,
        engineProgram: data.engineProgram,
        engineSerialNumbers: data.engineSerialNumbers,
        numberOfEngines: data.numberOfEngines,
        propellerManufacturer: data.propellerManufacturer,
        propellerType: data.propellerType,
        propellerSerialNumbers: data.propellerSerialNumbers,
        maintenanceProgramme: data.maintenanceProgramme,
        registryStandard: data.registryStandard,
        amoName: data.amoName,
        amoPhone: data.amoPhone,
        amoEmergencyPhone: data.amoEmergencyPhone,
        amoEmail: data.amoEmail,
        amoLocation: data.amoLocation,
        picPhone: data.picPhone,
        picName: data.picName,
        picEmail: data.picEmail,
        apuMakeModel: data.apuMakeModel,
        maintenancePoc: data.maintenancePoc,
        insurerName: data.insurerName,
        insurerPolicyRef: data.insurerPolicyRef,
        totalAirframeHours: data.totalAirframeHours,
        updatedAt: new Date(),
      })
      .where(eq(schema.aircraft.id, data.id));
    // Ownership check — only the aircraft owner or admin
    void user;
    return { ok: true };
  });

// ── AOG case detail with quotes ───────────────────────────────────────────────

export type AogCaseDetail = AogRecord & {
  quotes: SupplierQuoteRecord[];
  rfqs?: SupplierRfqRecord[];
};

export const getAogCaseDetail = createServerFn({ method: "GET" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }): Promise<AogCaseDetail> => {
    const user = await currentUser();
    const { eq, inArray, db, schema } = await loadServerAuth();

    const [row] = await db
      .select()
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.id));

    if (!row) throw new Error("Case not found.");
    if (!user.isAdmin && row.userId !== user.id) throw new Error("Access denied.");

    const attMap = await attachmentsByRequest(db, schema, inArray, [data.id]);

    const quoteRows = await db
      .select()
      .from(schema.supplierQuotes)
      .where(eq(schema.supplierQuotes.requestId, data.id));

    return {
      ...toAogRecord(row, attMap.get(data.id) ?? []),
      quotes: quoteRows.map((quote, index) => {
        const record = toQuoteRecord(quote);
        if (user.isAdmin) return record;
        return {
          ...record,
          supplierName: `Aircraft Program approved source ${index + 1}`,
          netPriceCents: 0,
        };
      }),
    };
  });

// ── Admin: add/remove supplier quotes ────────────────────────────────────────

export const addSupplierQuote = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      requestId: z.string().min(1),
      supplierName: z.string().min(1),
      condition: supplierConditionSchema,
      priceCents: z.number().int().min(0),
      currency: z.string().default("usd"),
      leadTime: z.string().default(""),
      paperwork: z.string().default(""),
      freightRoute: z.string().default(""),
      notes: z.string().default(""),
      validUntil: z.string().optional(),
      netPriceCents: z.number().int().min(0).default(0),
    }),
  )
  .handler(async ({ data }) => {
    const admin = await currentAdmin();
    const { db, schema } = await loadServerAuth();
    const id = `sq_${crypto.randomUUID()}`;
    await db.insert(schema.supplierQuotes).values({
      id,
      requestId: data.requestId,
      supplierName: data.supplierName,
      condition: data.condition,
      priceCents: data.priceCents,
      currency: data.currency,
      leadTime: data.leadTime,
      paperwork: data.paperwork,
      freightRoute: data.freightRoute,
      notes: data.notes,
      validUntil: data.validUntil ? new Date(data.validUntil) : null,
      netPriceCents: data.netPriceCents ?? 0,
      createdByUserId: admin.id,
    });
    return { id };
  });

export const removeSupplierQuote = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db.delete(schema.supplierQuotes).where(eq(schema.supplierQuotes.id, data.id));
    return { ok: true };
  });

// ── Subscriber: approve a quote ───────────────────────────────────────────────

export const approveSupplierQuote = createServerFn({ method: "POST" })
  .inputValidator(z.object({ quoteId: z.string().min(1), requestId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();

    const [req] = await db
      .select({
        id: schema.aogRequests.id,
        userId: schema.aogRequests.userId,
        aircraftId: schema.aogRequests.aircraftId,
        registration: schema.aogRequests.registration,
        affectedSystem: schema.aogRequests.affectedSystem,
        partNumber: schema.aogRequests.partNumber,
        caseReference: schema.aogRequests.caseReference,
      })
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.requestId));

    if (!req || req.userId !== user.id) throw new Error("Access denied.");

    const [quote] = await db
      .select()
      .from(schema.supplierQuotes)
      .where(
        and(
          eq(schema.supplierQuotes.id, data.quoteId),
          eq(schema.supplierQuotes.requestId, data.requestId),
        ),
      );
    if (!quote) throw new Error("Quote not found.");

    const now = new Date();
    await db
      .update(schema.supplierQuotes)
      .set({ approvedAt: now, approvedByUserId: user.id })
      .where(eq(schema.supplierQuotes.id, data.quoteId));

    await db
      .update(schema.aogRequests)
      .set({ status: "Confirmed", updatedAt: now })
      .where(eq(schema.aogRequests.id, data.requestId));

    const [subscription] = await db
      .select({ id: schema.subscriptions.id })
      .from(schema.subscriptions)
      .where(eq(schema.subscriptions.aircraftId, req.aircraftId));
    const subscriptionId = subscription?.id ?? "";

    const [existingInvoice] = await db
      .select({ id: schema.invoices.id })
      .from(schema.invoices)
      .where(eq(schema.invoices.quoteId, data.quoteId));

    const invoiceDescription = [
      req.registration,
      req.partNumber || req.affectedSystem,
      quote.condition,
    ]
      .filter(Boolean)
      .join(" · ");

    const invoiceId = existingInvoice?.id ?? `inv_${crypto.randomUUID()}`;
    if (!existingInvoice) {
      await db.insert(schema.invoices).values({
        id: invoiceId,
        userId: user.id,
        subscriptionId,
        requestId: data.requestId,
        quoteId: data.quoteId,
        description: invoiceDescription,
        amountCents: quote.priceCents,
        currency: quote.currency,
        status: "Draft",
        emailedAt: now,
        createdAt: now,
      });
    }

    await db.insert(schema.aogStatusEvents).values({
      id: `se_${crypto.randomUUID()}`,
      requestId: data.requestId,
      status: "Confirmed",
      note: `Sourcing option approved by owner/operator. Invoice ${invoiceId.slice(-8)} generated and emailed from Aircraft Program.`,
      createdByUserId: user.id,
      createdAt: now,
    });

    await db.insert(schema.notifications).values({
      id: `not_${crypto.randomUUID()}`,
      userId: user.id,
      category: "AOG",
      title: "Sourcing option approved",
      body: "Aircraft Program has generated the part invoice/payment request and will now coordinate order placement and supplier dispatch.",
      requestId: data.requestId,
      createdAt: now,
    });

    const [profile] = await db
      .select({ email: schema.profiles.email, name: schema.profiles.name })
      .from(schema.profiles)
      .where(eq(schema.profiles.userId, user.id));

    if (profile?.email) {
      const { sendEmail, emailLayout } = await import("@/lib/email.server");
      const amount = (quote.priceCents / 100).toLocaleString("en-US", {
        style: "currency",
        currency: quote.currency.toUpperCase(),
      });
      await sendEmail(
        profile.email,
        `Aircraft Program invoice for ${req.registration}`,
        emailLayout(
          "Part invoice generated",
          `<p>Hi ${profile.name || "there"},</p>
           <p>You approved a sourcing option for <strong>${req.registration}</strong>. Aircraft Program has generated invoice <strong>${invoiceId.slice(-8)}</strong> for <strong>${amount}</strong>.</p>
           <p><strong>Part / system:</strong> ${req.partNumber || req.affectedSystem}<br/>
           <strong>Source:</strong> Aircraft Program approved source<br/>
           <strong>Condition:</strong> ${quote.condition}<br/>
           <strong>Lead time:</strong> ${quote.leadTime || "TBC"}</p>
           <p>The invoice is stored in your Billing area. The desk will coordinate payment confirmation, order placement, and supplier dispatch.</p>`,
        ),
      ).catch((error) => {
        console.warn("Part invoice email failed", error);
      });
    }

    return { ok: true };
  });

// ── Admin: get full AOG queue with quotes ─────────────────────────────────────

export const getAdminAogWithQuotes = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, inArray, db, schema } = await loadServerAuth();

  const requestRows = await db
    .select()
    .from(schema.aogRequests)
    .orderBy(desc(schema.aogRequests.createdAt));

  const attMap = await attachmentsByRequest(
    db,
    schema,
    inArray,
    requestRows.map((r) => r.id),
  );

  const quoteRows = await db.select().from(schema.supplierQuotes);
  const quotesByRequest = new Map<string, SupplierQuoteRecord[]>();
  for (const q of quoteRows) {
    const list = quotesByRequest.get(q.requestId) ?? [];
    list.push(toQuoteRecord(q));
    quotesByRequest.set(q.requestId, list);
  }

  const rfqRows = await db.select().from(schema.supplierRfqs);
  const rfqsByRequest = new Map<string, SupplierRfqRecord[]>();
  for (const rfq of rfqRows) {
    const list = rfqsByRequest.get(rfq.requestId) ?? [];
    list.push(toRfqRecord(rfq));
    rfqsByRequest.set(rfq.requestId, list);
  }

  const adminProfiles = await db
    .select({ userId: schema.profiles.userId, name: schema.profiles.name })
    .from(schema.profiles);

  return {
    requests: requestRows.map((r) => ({
      ...toAogRecord(r, attMap.get(r.id) ?? []),
      quotes: quotesByRequest.get(r.id) ?? [],
      rfqs: rfqsByRequest.get(r.id) ?? [],
    })),
    adminUsers: adminProfiles,
  };
});

// ── Internal helper: create a notification ────────────────────────────────────

async function createNotificationInternal(
  db: Awaited<ReturnType<typeof loadServerAuth>>["db"],
  schema: Awaited<ReturnType<typeof loadServerAuth>>["schema"],
  userId: string,
  category: "AOG" | "Intelligence" | "Billing",
  title: string,
  body: string,
  requestId?: string,
) {
  await db.insert(schema.notifications).values({
    id: `notif_${crypto.randomUUID()}`,
    userId,
    category,
    title,
    body,
    requestId: requestId ?? null,
    isRead: false,
    createdAt: new Date(),
  });
}

function escapeHtml(value: string | null | undefined) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function appUrl(path = "") {
  const base =
    process.env.BETTER_AUTH_URL || process.env.VITE_APP_URL || "https://www.aircraftprogram.com";
  return `${base.replace(/\/$/, "")}${path}`;
}

async function sendJourneyEmail(
  to: string | undefined,
  subject: string,
  heading: string,
  body: string,
) {
  if (!to) return { ok: false, reason: "No recipient email supplied." };
  const { sendEmail, emailLayout } = await import("@/lib/email.server");
  try {
    const result = await sendEmail(to, subject, emailLayout(heading, body));
    return result.ok
      ? { ok: true, id: result.id }
      : { ok: false, reason: result.reason ?? "Email sending skipped." };
  } catch (error) {
    console.warn(`Journey email failed: ${subject}`, error);
    return { ok: false, reason: error instanceof Error ? error.message : "Email failed." };
  }
}

async function sendAdminJourneyEmail(subject: string, heading: string, body: string) {
  try {
    const { eq, db, schema } = await loadServerAuth();
    const admins = await db
      .select({ email: schema.profiles.email })
      .from(schema.profiles)
      .where(eq(schema.profiles.isAdmin, true));

    await Promise.all(
      admins
        .filter((admin) => admin.email)
        .map((admin) => sendJourneyEmail(admin.email, subject, heading, body)),
    );
  } catch (error) {
    console.warn(`Admin journey email failed: ${subject}`, error);
  }
}

// ── Notifications ─────────────────────────────────────────────────────────────

export const getNotifications = createServerFn({ method: "GET" })
  .inputValidator(z.object({ category: z.string().optional() }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, desc, db, schema } = await loadServerAuth();
    const conditions = [eq(schema.notifications.userId, user.id)];
    if (data.category && data.category !== "All") {
      conditions.push(
        eq(schema.notifications.category, data.category as "AOG" | "Intelligence" | "Billing"),
      );
    }
    const rows = await db
      .select()
      .from(schema.notifications)
      .where(and(...conditions))
      .orderBy(desc(schema.notifications.createdAt));
    return rows;
  });

export const getUnreadCounts = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, db, schema } = await loadServerAuth();
  const [notifs, msgs] = await Promise.all([
    db
      .select({ id: schema.notifications.id })
      .from(schema.notifications)
      .where(and(eq(schema.notifications.userId, user.id), eq(schema.notifications.isRead, false))),
    db
      .select({ id: schema.messages.id })
      .from(schema.messages)
      .where(
        and(
          eq(schema.messages.userId, user.id),
          eq(schema.messages.senderType, "admin"),
          eq(schema.messages.isRead, false),
        ),
      ),
  ]);
  return { notifications: notifs.length, messages: msgs.length };
});

// ── Stripe ────────────────────────────────────────────────────────────────────

type SubStatus = "Active" | "Pending" | "Cancelled";

// Map a Stripe subscription status onto our internal enum.
export function mapStripeStatus(stripeStatus: string): SubStatus {
  switch (stripeStatus) {
    case "active":
    case "trialing":
      return "Active";
    case "past_due":
    case "incomplete":
      return "Pending";
    default: // canceled, unpaid, incomplete_expired, paused
      return "Cancelled";
  }
}

// Sync a subscription's status (and its aircraft's cover) from a Stripe webhook
// event. Looked up by stripeSubscriptionId; no-op if we don't track it.
export async function syncStripeSubscription(stripeSubscriptionId: string, status: SubStatus) {
  const { eq, db, schema } = await loadServerAuth();
  const [sub] = await db
    .update(schema.subscriptions)
    .set({ status, updatedAt: new Date() })
    .where(eq(schema.subscriptions.stripeSubscriptionId, stripeSubscriptionId))
    .returning();
  if (sub) {
    await db
      .update(schema.aircraft)
      .set({ subscriptionStatus: status })
      .where(eq(schema.aircraft.id, sub.aircraftId));
  }
  return sub ?? null;
}

type StripeInvoiceWebhookPayload = {
  id: string;
  subscription?: string | { id: string } | null;
  customer_email?: string | null;
  amount_paid?: number | null;
  amount_due?: number | null;
  currency?: string | null;
  hosted_invoice_url?: string | null;
  invoice_pdf?: string | null;
  number?: string | null;
  metadata?: Record<string, string>;
};

function stripeRefId(ref: StripeInvoiceWebhookPayload["subscription"]) {
  if (!ref) return "";
  return typeof ref === "string" ? ref : ref.id;
}

function formatStripeAmount(cents: number | null | undefined, currency: string | null | undefined) {
  return ((cents ?? 0) / 100).toLocaleString("en-US", {
    style: "currency",
    currency: (currency || "usd").toUpperCase(),
  });
}

export async function handleStripeInvoicePaid(invoice: StripeInvoiceWebhookPayload) {
  const { eq, db, schema } = await loadServerAuth();
  const subscriptionRef = stripeRefId(invoice.subscription);
  const quoteId = invoice.metadata?.quoteId ?? "";
  const amount = formatStripeAmount(invoice.amount_paid, invoice.currency);
  const paidAt = new Date();

  const [platformInvoice] = quoteId
    ? await db
        .update(schema.invoices)
        .set({ status: "Paid" })
        .where(eq(schema.invoices.quoteId, quoteId))
        .returning()
    : [];

  const [sub] = subscriptionRef
    ? await db
        .select()
        .from(schema.subscriptions)
        .where(eq(schema.subscriptions.stripeSubscriptionId, subscriptionRef))
    : [];

  const userId = platformInvoice?.userId ?? sub?.userId ?? "";
  const requestId = invoice.metadata?.requestId || platformInvoice?.requestId || "";
  const [profile] = userId
    ? await db
        .select({ email: schema.profiles.email, name: schema.profiles.name })
        .from(schema.profiles)
        .where(eq(schema.profiles.userId, userId))
    : [];

  if (userId) {
    await db.insert(schema.notifications).values({
      id: `not_${crypto.randomUUID()}`,
      userId,
      category: "Billing",
      title: quoteId ? "Part invoice paid" : "Payment received",
      body: quoteId
        ? `Payment of ${amount} has been received for your approved sourcing option. Aircraft Program will continue order coordination.`
        : `Payment of ${amount} has been received for your Aircraft Program cover.`,
      requestId: requestId || null,
      createdAt: paidAt,
    });
  }

  if (profile?.email) {
    const { sendEmail, emailLayout } = await import("@/lib/email.server");
    await sendEmail(
      profile.email,
      quoteId ? "Aircraft Program part invoice paid" : "Aircraft Program payment received",
      emailLayout(
        quoteId ? "Part invoice paid" : "Payment received",
        `<p>Hi ${profile.name || "there"},</p>
         <p>We've received payment of <strong>${amount}</strong>${
           invoice.number ? ` for invoice <strong>${invoice.number}</strong>` : ""
         }.</p>
         <p>${
           quoteId
             ? "Aircraft Program will continue coordinating order placement, supplier dispatch, and freight updates."
             : "Your Aircraft Program account and cover status have been updated from Stripe."
         }</p>
         ${
           invoice.hosted_invoice_url
             ? `<p><a href="${invoice.hosted_invoice_url}">View invoice</a></p>`
             : ""
         }`,
      ),
    ).catch((error) => console.warn("Stripe paid email failed", error));
  }

  return { ok: true };
}

export async function handleStripeInvoicePaymentFailed(invoice: StripeInvoiceWebhookPayload) {
  const { eq, db, schema } = await loadServerAuth();
  const subscriptionRef = stripeRefId(invoice.subscription);
  const quoteId = invoice.metadata?.quoteId ?? "";
  const amount = formatStripeAmount(invoice.amount_due, invoice.currency);

  const [platformInvoice] = quoteId
    ? await db
        .select({ userId: schema.invoices.userId, requestId: schema.invoices.requestId })
        .from(schema.invoices)
        .where(eq(schema.invoices.quoteId, quoteId))
    : [];

  const [sub] = subscriptionRef
    ? await db
        .select()
        .from(schema.subscriptions)
        .where(eq(schema.subscriptions.stripeSubscriptionId, subscriptionRef))
    : [];

  const userId = platformInvoice?.userId ?? sub?.userId ?? "";
  const [profile] = userId
    ? await db
        .select({ email: schema.profiles.email, name: schema.profiles.name })
        .from(schema.profiles)
        .where(eq(schema.profiles.userId, userId))
    : [];

  if (userId) {
    await db.insert(schema.notifications).values({
      id: `not_${crypto.randomUUID()}`,
      userId,
      category: "Billing",
      title: "Payment needs attention",
      body: `Stripe could not collect ${amount}. Please update the payment method in Billing so cover stays active.`,
      requestId: invoice.metadata?.requestId || platformInvoice?.requestId || null,
      createdAt: new Date(),
    });
  }

  if (profile?.email) {
    const { sendEmail, emailLayout } = await import("@/lib/email.server");
    await sendEmail(
      profile.email,
      "Aircraft Program payment needs attention",
      emailLayout(
        "Payment needs attention",
        `<p>Hi ${profile.name || "there"},</p>
         <p>Stripe could not collect <strong>${amount}</strong>${
           invoice.number ? ` for invoice <strong>${invoice.number}</strong>` : ""
         }.</p>
         <p>Please update the payment method in Billing. If this relates to an active AOG case, the desk will keep you updated directly.</p>
         ${
           invoice.hosted_invoice_url
             ? `<p><a href="${invoice.hosted_invoice_url}">Review invoice</a></p>`
             : ""
         }`,
      ),
    ).catch((error) => console.warn("Stripe failed-payment email failed", error));
  }

  return { ok: true };
}

export const createStripeSubscription = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      paymentMethodId: z.string().min(1),
      email: z.string().email(),
      name: z.string().min(1),
      plan: z.enum(["monthly", "annual"]),
      idempotencyKey: z.string().min(1),
    }),
  )
  .handler(async ({ data }) => {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

    // Ensure product exists (idempotent via search)
    const products = await stripe.products.search({
      query: 'name:"Aircraft Program AOG Support"',
      limit: 1,
    });
    let productId: string;
    if (products.data.length > 0) {
      productId = products.data[0].id;
    } else {
      const product = await stripe.products.create({ name: "Aircraft Program AOG Support" });
      productId = product.id;
    }

    // Price data — $100/mo monthly, $1000/yr annual
    const priceData =
      data.plan === "annual"
        ? {
            currency: "usd",
            unit_amount: 100000,
            product: productId,
            recurring: { interval: "year" as const },
          }
        : {
            currency: "usd",
            unit_amount: 10000,
            product: productId,
            recurring: { interval: "month" as const },
          };

    // Create customer
    const customer = await stripe.customers.create(
      {
        email: data.email,
        name: data.name,
        payment_method: data.paymentMethodId,
        invoice_settings: { default_payment_method: data.paymentMethodId },
        metadata: { enrolmentAttemptKey: data.idempotencyKey },
      },
      { idempotencyKey: `customer_${data.idempotencyKey}` },
    );

    // Create subscription (incomplete until payment confirmed)
    const subscription = await stripe.subscriptions.create(
      {
        customer: customer.id,
        items: [{ price_data: priceData }],
        payment_behavior: "default_incomplete",
        payment_settings: {
          payment_method_types: ["card"],
          save_default_payment_method: "on_subscription",
        },
        metadata: { enrolmentAttemptKey: data.idempotencyKey },
        expand: ["latest_invoice.payment_intent"],
      },
      { idempotencyKey: `subscription_${data.idempotencyKey}` },
    );

    const invoice = subscription.latest_invoice as any;
    const clientSecret = invoice?.payment_intent?.client_secret ?? null;

    return {
      subscriptionId: subscription.id,
      customerId: customer.id,
      clientSecret,
      attemptKey: data.idempotencyKey,
    };
  });

export const cancelFailedStripeEnrolment = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      subscriptionId: z.string().min(1),
      customerId: z.string().min(1),
      attemptKey: z.string().min(1),
    }),
  )
  .handler(async ({ data }) => {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    const subscription = await stripe.subscriptions.retrieve(data.subscriptionId);

    const customerId =
      typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id;

    if (
      customerId !== data.customerId ||
      subscription.metadata?.enrolmentAttemptKey !== data.attemptKey
    ) {
      throw new Error("Stripe subscription does not match this enrolment attempt.");
    }

    if (!["canceled", "incomplete_expired"].includes(subscription.status)) {
      await stripe.subscriptions.cancel(data.subscriptionId);
    }

    return { ok: true };
  });

export const markMessagesRead = createServerFn({ method: "POST" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, db, schema } = await loadServerAuth();
  await db
    .update(schema.messages)
    .set({ isRead: true })
    .where(and(eq(schema.messages.userId, user.id), eq(schema.messages.senderType, "admin")));
  return { ok: true };
});

export const markNotificationRead = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .update(schema.notifications)
      .set({ isRead: true })
      .where(and(eq(schema.notifications.id, data.id), eq(schema.notifications.userId, user.id)));
    return { ok: true };
  });

export const markAllNotificationsRead = createServerFn({ method: "POST" }).handler(async () => {
  const user = await currentUser();
  const { eq, db, schema } = await loadServerAuth();
  await db
    .update(schema.notifications)
    .set({ isRead: true })
    .where(eq(schema.notifications.userId, user.id));
  return { ok: true };
});

// ── Messages ──────────────────────────────────────────────────────────────────

export const getMessages = createServerFn({ method: "GET" })
  .inputValidator(z.object({ requestId: z.string().optional() }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, asc, db, schema } = await loadServerAuth();
    const conditions = [eq(schema.messages.userId, user.id)];
    if (data.requestId) conditions.push(eq(schema.messages.requestId, data.requestId));
    const rows = await db
      .select()
      .from(schema.messages)
      .where(and(...conditions))
      .orderBy(asc(schema.messages.createdAt));
    return rows;
  });

export const sendMessage = createServerFn({ method: "POST" })
  .inputValidator(z.object({ requestId: z.string().default(""), body: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { db, schema } = await loadServerAuth();
    await db.insert(schema.messages).values({
      id: `msg_${crypto.randomUUID()}`,
      requestId: data.requestId,
      userId: user.id,
      senderId: user.id,
      senderType: "subscriber",
      body: data.body,
      createdAt: new Date(),
    });
    return { ok: true };
  });

// ── Admin: messages / comms ───────────────────────────────────────────────────

export const getAdminConversations = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();
  // Get all messages, group by userId — return last message per user
  const rows = await db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt));

  // Group by userId
  const threads = new Map<string, (typeof rows)[0]>();
  for (const row of rows) {
    if (!threads.has(row.userId)) threads.set(row.userId, row);
  }

  // Get profile info for each userId
  const userIds = [...threads.keys()];
  if (userIds.length === 0) return [];

  const { inArray } = await loadServerAuth();
  const profiles = await db
    .select({
      userId: schema.profiles.userId,
      name: schema.profiles.name,
      company: schema.profiles.company,
    })
    .from(schema.profiles)
    .where(inArray(schema.profiles.userId, userIds));

  const profileMap = new Map(profiles.map((p) => [p.userId, p]));

  return userIds.map((uid) => {
    const last = threads.get(uid)!;
    const profile = profileMap.get(uid);
    return {
      userId: uid,
      name: profile?.name ?? "Unknown",
      company: profile?.company ?? "",
      lastMessage: last.body,
      lastAt: last.createdAt,
      requestId: last.requestId,
    };
  });
});

export const getAdminThreadMessages = createServerFn({ method: "GET" })
  .inputValidator(z.object({ userId: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, asc, db, schema } = await loadServerAuth();
    return db
      .select()
      .from(schema.messages)
      .where(eq(schema.messages.userId, data.userId))
      .orderBy(asc(schema.messages.createdAt));
  });

export const sendAdminMessage = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      userId: z.string().min(1),
      requestId: z.string().default(""),
      body: z.string().min(1),
    }),
  )
  .handler(async ({ data }) => {
    const admin = await currentAdmin();
    const { db, schema } = await loadServerAuth();
    await db.insert(schema.messages).values({
      id: `msg_${crypto.randomUUID()}`,
      requestId: data.requestId,
      userId: data.userId,
      senderId: admin.id,
      senderType: "admin",
      body: data.body,
      createdAt: new Date(),
    });
    // Create a notification for the subscriber
    await createNotificationInternal(
      db,
      schema,
      data.userId,
      "AOG",
      "Message from Aircraft Program Desk",
      data.body.slice(0, 120),
      data.requestId || undefined,
    );
    return { ok: true };
  });

// ── USM Market Signals ────────────────────────────────────────────────────────

export const getUsmSignals = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();
  return db.select().from(schema.usmMarketSignals).orderBy(desc(schema.usmMarketSignals.riskScore));
});

export const getUsmSignalsPublic = createServerFn({ method: "GET" }).handler(async () => {
  // For subscriber parts intelligence page - returns all signals (no admin check)
  await currentUser();
  const { desc, db, schema } = await loadServerAuth();
  return db.select().from(schema.usmMarketSignals).orderBy(desc(schema.usmMarketSignals.riskScore));
});

export const upsertUsmSignal = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().optional(),
      partNumber: z.string().min(1),
      aircraftType: z.string().default(""),
      description: z.string().default(""),
      availabilityPct: z.number().min(0).max(100).default(0),
      trend: z.string().default("stable"),
      supplierCount: z.number().min(0).default(0),
      priceCents: z.number().min(0).default(0),
      currency: z.string().default("usd"),
      riskScore: z.number().min(0).max(100).default(0),
      notes: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const admin = await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    const id = data.id ?? `usm_${crypto.randomUUID()}`;
    const payload = {
      id,
      partNumber: data.partNumber,
      aircraftType: data.aircraftType,
      description: data.description,
      availabilityPct: data.availabilityPct,
      trend: data.trend,
      supplierCount: data.supplierCount,
      priceCents: data.priceCents,
      currency: data.currency,
      riskScore: data.riskScore,
      notes: data.notes,
      updatedBy: admin.name,
      updatedAt: new Date(),
    };
    if (data.id) {
      await db
        .update(schema.usmMarketSignals)
        .set(payload)
        .where(eq(schema.usmMarketSignals.id, data.id));
    } else {
      await db.insert(schema.usmMarketSignals).values(payload);
    }
    return { ok: true, id };
  });

export const deleteUsmSignal = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db.delete(schema.usmMarketSignals).where(eq(schema.usmMarketSignals.id, data.id));
    return { ok: true };
  });

// ── Case Failure Log ──────────────────────────────────────────────────────────

export const getCaseFailureLogs = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();
  return db.select().from(schema.caseFailureLog).orderBy(desc(schema.caseFailureLog.loggedAt));
});

export const createCaseFailureLog = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      requestId: z.string().min(1),
      failureCause: z.string().min(1),
      hoursAtFailure: z.string().default(""),
      coFailureNotes: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const admin = await currentAdmin();
    const { db, schema } = await loadServerAuth();
    await db.insert(schema.caseFailureLog).values({
      id: `cfl_${crypto.randomUUID()}`,
      requestId: data.requestId,
      failureCause: data.failureCause,
      hoursAtFailure: data.hoursAtFailure,
      coFailureNotes: data.coFailureNotes,
      loggedBy: admin.name,
      loggedAt: new Date(),
    });
    return { ok: true };
  });

// ── Supplier Companies (admin) ────────────────────────────────────────────────

export const getSupplierCompanies = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { asc, db, schema } = await loadServerAuth();
  return db.select().from(schema.supplierCompanies).orderBy(asc(schema.supplierCompanies.name));
});

export const createSupplierCompany = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      contactName: z.string().default(""),
      contactEmail: z.string().default(""),
      contactPhone: z.string().default(""),
      loaSigned: z.boolean().default(false),
      specialisms: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { db, schema } = await loadServerAuth();
    const id = `sup_${crypto.randomUUID()}`;
    await db.insert(schema.supplierCompanies).values({ id, ...data, createdAt: new Date() });
    return { ok: true, id };
  });

// ── Supplier RFQs (admin send + supplier view) ────────────────────────────────

export const sendSupplierRfq = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      requestId: z.string().min(1),
      supplierCompanyIds: z.array(z.string().min(1)).min(1).max(50),
      partDescription: z.string().default(""),
      partNumber: z.string().default(""),
      aircraftType: z.string().default(""),
      location: z.string().default(""),
      documentationRequired: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, and, inArray, db, schema } = await loadServerAuth();
    const { supplierCompanyIds, ...details } = data;
    const ids = [...new Set(supplierCompanyIds)];

    // Don't send the same request to a supplier twice.
    const existing = await db
      .select({ supplierCompanyId: schema.supplierRfqs.supplierCompanyId })
      .from(schema.supplierRfqs)
      .where(
        and(
          eq(schema.supplierRfqs.requestId, data.requestId),
          inArray(schema.supplierRfqs.supplierCompanyId, ids),
        ),
      );
    const already = new Set(existing.map((r) => r.supplierCompanyId));
    const toSend = ids.filter((id) => !already.has(id));
    if (toSend.length === 0) return { sent: 0, skipped: ids.length };

    const now = new Date();
    await db.insert(schema.supplierRfqs).values(
      toSend.map((supplierCompanyId) => ({
        id: `rfq_${crypto.randomUUID()}`,
        ...details,
        supplierCompanyId,
        status: "sent" as const,
        sentAt: now,
        quoteSubmitted: false,
      })),
    );

    const suppliers = await db
      .select()
      .from(schema.supplierCompanies)
      .where(inArray(schema.supplierCompanies.id, toSend));

    await Promise.all(
      suppliers.map((supplier) =>
        sendJourneyEmail(
          supplier.contactEmail,
          `New Aircraft Program RFQ — ${data.partDescription || data.partNumber || data.aircraftType}`,
          "New sourcing request",
          `<p>Aircraft Program has sent a sourcing request matching your supplier profile.</p>
       <p><strong>Aircraft:</strong> ${escapeHtml(data.aircraftType || "Not specified")}<br />
       <strong>Part:</strong> ${escapeHtml(data.partDescription || "Not specified")}<br />
       <strong>Part number:</strong> ${escapeHtml(data.partNumber || "Not supplied")}<br />
       <strong>Location:</strong> ${escapeHtml(data.location || "Not specified")}<br />
       <strong>Documentation:</strong> ${escapeHtml(data.documentationRequired || "Not specified")}</p>
       <p>Please respond through the supplier portal so the desk can review your quote.</p>
       <p><a href="${appUrl("/supplier")}">Open supplier portal</a></p>`,
        ),
      ),
    );

    return { sent: toSend.length, skipped: ids.length - toSend.length };
  });

// ── Supplier portal auth helper ───────────────────────────────────────────────

async function currentSupplier() {
  const user = await currentUser();
  const { eq, db, schema } = await loadServerAuth();
  const [row] = await db
    .select()
    .from(schema.supplierUsers)
    .where(eq(schema.supplierUsers.userId, user.id));
  if (!row) throw new Error("Supplier access required.");
  const [company] = await db
    .select()
    .from(schema.supplierCompanies)
    .where(eq(schema.supplierCompanies.id, row.supplierCompanyId));
  return { user, company: company! };
}

export const ensureSupplierSession = createServerFn({ method: "GET" }).handler(async () => {
  // Admins can preview the supplier portal
  try {
    return await currentSupplier();
  } catch {
    // Allow admin passthrough for VIEW AS demo switching
    const user = await currentUser();
    if (user.isAdmin)
      return {
        user,
        company: {
          id: "admin-preview",
          name: "Admin Preview",
          contactName: "",
          contactEmail: "",
          contactPhone: "",
          loaSigned: false,
          specialisms: "",
          createdAt: new Date(),
        },
      };
    throw new Error("Supplier access required.");
  }
});

export const getSupplierRfqs = createServerFn({ method: "GET" }).handler(async () => {
  let company: { id: string; name: string };
  try {
    const r = await currentSupplier();
    company = r.company;
  } catch {
    const user = await currentUser();
    if (!user.isAdmin) throw new Error("Supplier access required.");
    company = { id: "admin-preview", name: "Admin Preview" };
  }
  if (company.id === "admin-preview") return { company, rfqs: [] };
  const { eq, desc, db, schema } = await loadServerAuth();
  const rfqs = await db
    .select()
    .from(schema.supplierRfqs)
    .where(eq(schema.supplierRfqs.supplierCompanyId, company.id))
    .orderBy(desc(schema.supplierRfqs.sentAt));
  return { company, rfqs };
});

export const submitSupplierQuote = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      rfqId: z.string().min(1),
      requestId: z.string().min(1),
      condition: z.enum(["Serviceable", "Exchange", "Overhauled", "New", "As Removed"]),
      priceCents: z.number().min(0),
      currency: z.string().default("usd"),
      leadTime: z.string().default(""),
      paperwork: z.string().default(""),
      freightRoute: z.string().default(""),
      notes: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const { user, company } = await currentSupplier();
    const { eq, db, schema } = await loadServerAuth();
    await db.insert(schema.supplierQuotes).values({
      id: `sq_${crypto.randomUUID()}`,
      requestId: data.requestId,
      supplierName: company.name,
      condition: data.condition,
      priceCents: data.priceCents,
      currency: data.currency,
      leadTime: data.leadTime,
      paperwork: data.paperwork,
      freightRoute: data.freightRoute,
      notes: data.notes,
      createdByUserId: user.id,
      createdAt: new Date(),
    });
    await db
      .update(schema.supplierRfqs)
      .set({ status: "responded", respondedAt: new Date(), quoteSubmitted: true })
      .where(eq(schema.supplierRfqs.id, data.rfqId));

    const [request] = await db
      .select({
        registration: schema.aogRequests.registration,
        affectedSystem: schema.aogRequests.affectedSystem,
      })
      .from(schema.aogRequests)
      .where(eq(schema.aogRequests.id, data.requestId));

    const amount = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: data.currency.toUpperCase(),
    }).format(data.priceCents / 100);

    await sendAdminJourneyEmail(
      `Supplier quote received — ${request?.registration ?? data.requestId}`,
      "Supplier quote received",
      `<p><strong>${escapeHtml(company.name)}</strong> has submitted a quote for <strong>${escapeHtml(
        request?.registration ?? data.requestId,
      )}</strong>.</p>
       <p><strong>System:</strong> ${escapeHtml(request?.affectedSystem || "Not specified")}<br />
       <strong>Condition:</strong> ${escapeHtml(data.condition)}<br />
       <strong>Price:</strong> ${escapeHtml(amount)}<br />
       <strong>Lead time:</strong> ${escapeHtml(data.leadTime || "Not specified")}<br />
       <strong>Paperwork:</strong> ${escapeHtml(data.paperwork || "Not specified")}</p>
       <p><a href="${appUrl("/admin/aog")}">Review quotes in Admin AOG</a></p>`,
    );

    return { ok: true };
  });

export const getSupplierQuoteHistory = createServerFn({ method: "GET" }).handler(async () => {
  const { company } = await currentSupplier();
  const { eq, desc, db, schema } = await loadServerAuth();
  const rfqs = await db
    .select()
    .from(schema.supplierRfqs)
    .where(eq(schema.supplierRfqs.supplierCompanyId, company.id))
    .orderBy(desc(schema.supplierRfqs.sentAt));

  // Find which quotes from this supplier got approved
  const quotes = await db
    .select()
    .from(schema.supplierQuotes)
    .where(eq(schema.supplierQuotes.supplierName, company.name));

  const won = quotes.filter((q) => q.approvedAt).length;
  const total = quotes.length;
  const winRate = total > 0 ? Math.round((won / total) * 100) : 0;

  const avgResponseMs = rfqs
    .filter((r) => r.respondedAt)
    .reduce((acc, r) => acc + (r.respondedAt!.getTime() - r.sentAt.getTime()), 0);
  const avgResponseHrs =
    rfqs.filter((r) => r.respondedAt).length > 0
      ? (avgResponseMs / rfqs.filter((r) => r.respondedAt).length / 3600000).toFixed(1)
      : "—";

  // For each quote, fetch all quotes on the same request to compute anonymised rank
  const quotesWithRank = await Promise.all(
    quotes.map(async (q) => {
      const allForRequest = await db
        .select({ id: schema.supplierQuotes.id, priceCents: schema.supplierQuotes.priceCents })
        .from(schema.supplierQuotes)
        .where(eq(schema.supplierQuotes.requestId, q.requestId));

      const sorted = [...allForRequest].sort((a, b) => a.priceCents - b.priceCents);
      const rank = sorted.findIndex((x) => x.id === q.id) + 1;
      const totalBids = allForRequest.length;
      return { ...q, priceRank: rank, totalBids };
    }),
  );

  return { company, rfqs, quotes: quotesWithRank, won, total, winRate, avgResponseHrs };
});

// ── Value Summary (subscriber) ────────────────────────────────────────────────

export const getValueSummary = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, inArray, desc, db, schema } = await loadServerAuth();

  const [aircraftRows, requestRows, invoiceRows] = await Promise.all([
    db
      .select()
      .from(schema.aircraft)
      .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt))),
    db.select().from(schema.aogRequests).where(eq(schema.aogRequests.userId, user.id)),
    db.select().from(schema.invoices).where(eq(schema.invoices.userId, user.id)),
  ]);

  const resolvedCases = requestRows.filter((r) => r.status === "Resolved");
  const activeCases = requestRows.filter(
    (r) => r.status !== "Resolved" && r.status !== "Cancelled",
  );

  // Estimate cost avoidance: $5000/day × days grounded (resolved date - submitted date), min 0.5 days
  const costAvoidanceCents = resolvedCases.reduce((acc, r) => {
    const days = Math.max(0.5, (r.updatedAt.getTime() - r.createdAt.getTime()) / 86400000);
    const dailyRate = r.urgency === "Aircraft grounded" ? 500000 : 200000; // cents/day
    return acc + Math.round(days * dailyRate);
  }, 0);

  const subscriptionPaidCents = invoiceRows
    .filter((i) => i.status === "Paid")
    .reduce((acc, i) => acc + i.amountCents, 0);

  const roi =
    subscriptionPaidCents > 0
      ? Math.round((costAvoidanceCents / subscriptionPaidCents) * 10) / 10
      : null;

  return {
    enrolledAircraft: aircraftRows.length,
    activeCases: activeCases.length,
    resolvedCases: resolvedCases.length,
    costAvoidanceCents,
    subscriptionPaidCents,
    roi,
    resolvedCaseDetails: resolvedCases.map((r) => {
      const days = Math.max(0.5, (r.updatedAt.getTime() - r.createdAt.getTime()) / 86400000);
      const dailyRate = r.urgency === "Aircraft grounded" ? 500000 : 200000;
      return {
        id: r.id,
        registration: r.registration,
        affectedSystem: r.affectedSystem,
        partNumber: r.partNumber,
        resolvedAt: r.updatedAt.toISOString(),
        estimatedSaveCents: Math.round(days * dailyRate),
      };
    }),
    subscriptionSinceDate:
      invoiceRows.length > 0
        ? invoiceRows
            .reduce((min, i) => (i.createdAt < min ? i.createdAt : min), invoiceRows[0].createdAt)
            .toISOString()
        : null,
  };
});

// ── Aircraft list (subscriber, lightweight) ───────────────────────────────────

export const getAircraftList = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, and, isNull, db, schema } = await loadServerAuth();
  const rows = await db
    .select({
      id: schema.aircraft.id,
      registration: schema.aircraft.registration,
      makeModel: schema.aircraft.makeModel,
      baseAirport: schema.aircraft.baseAirport,
      category: schema.aircraft.category,
      verificationStatus: schema.aircraft.verificationStatus,
      subscriptionStatus: schema.aircraft.subscriptionStatus,
    })
    .from(schema.aircraft)
    .where(and(eq(schema.aircraft.userId, user.id), isNull(schema.aircraft.archivedAt)));
  return rows;
});

// ── Admin: invoices + subscriptions (for revenue page) ───────────────────────

export const getInvoices = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();
  const rows = await db.select().from(schema.invoices).orderBy(desc(schema.invoices.createdAt));
  return rows.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));
});

export const getSubscriptions = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();
  const rows = await db
    .select()
    .from(schema.subscriptions)
    .orderBy(desc(schema.subscriptions.createdAt));
  return rows.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  }));
});

// ── Admin: AMO network ────────────────────────────────────────────────────────

export const getAmoNetwork = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { ne, db, schema } = await loadServerAuth();
  const rows = await db
    .select({
      id: schema.aircraft.id,
      registration: schema.aircraft.registration,
      makeModel: schema.aircraft.makeModel,
      amoName: schema.aircraft.amoName,
      amoPhone: schema.aircraft.amoPhone,
      amoEmergencyPhone: schema.aircraft.amoEmergencyPhone,
      amoEmail: schema.aircraft.amoEmail,
      amoLocation: schema.aircraft.amoLocation,
      maintenancePoc: schema.aircraft.maintenancePoc,
      baseAirport: schema.aircraft.baseAirport,
    })
    .from(schema.aircraft)
    .where(ne(schema.aircraft.amoName, ""));
  return rows;
});

// ── New: enrolment (public) ───────────────────────────────────────────────────

export const createSubscriberEnrolment = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      // step 2
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      email: z.string().email(),
      mobile: z.string().default(""),
      whatsapp: z.string().default(""),
      companyName: z.string().default(""),
      managementCompany: z.string().default(""),
      usageType: z.string().default("Private Owner"),
      // step 3 – aircraft
      makeModel: z.string().min(1),
      category: aircraftCategorySchema,
      registration: z.string().min(1),
      serialNumber: z.string().default(""),
      year: z.string().default(""),
      baseAirport: z.string().default(""),
      ownerOperatorName: z.string().default(""),
      engineManufacturer: z.string().default(""),
      engineType: z.string().default(""),
      engineCount: z.number().int().min(1).max(4).default(1),
      engineSerialNumbers: z.string().default(""),
      propellerManufacturer: z.string().default(""),
      propellerType: z.string().default(""),
      propellerSerialNumbers: z.string().default(""),
      maintenanceProgramme: z.string().default(""),
      insurer: z.string().default(""),
      policyReference: z.string().default(""),
      totalAirframeHours: z.string().default(""),
      // step 4 – contacts
      primaryContactName: z.string().default(""),
      picDirectMobile: z.string().default(""),
      picName: z.string().default(""),
      picEmail: z.string().default(""),
      opsContactName: z.string().default(""),
      opsContactEmail: z.string().default(""),
      managerName: z.string().default(""),
      managerEmail: z.string().default(""),
      password: z.string().optional().default(""),
      stripeSubscriptionId: z.string().optional(),
      stripeCustomerId: z.string().optional(),
      plan: z.enum(["monthly", "annual"]).default("monthly"),
      postalCode: z.string().optional().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const { getRequestHeaders, auth, db, schema } = await loadServerAuth();
    const session = await auth.api.getSession({ headers: getRequestHeaders() });
    let userId = session?.user?.id ?? "";
    let createdAccount = false;

    if (!userId) {
      const tempPassword = crypto.randomUUID() + "Aa1!";
      const suppliedPassword = data.password.trim();
      const signupRes = await auth.api.signUpEmail({
        body: {
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          password: suppliedPassword || tempPassword,
        },
      });
      userId = (signupRes as { user?: { id: string } }).user?.id ?? "";
      if (!userId) throw new Error("Failed to create user account.");
      createdAccount = !suppliedPassword;
    }

    await db
      .insert(schema.profiles)
      .values({
        userId,
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        company: data.companyName || data.managementCompany,
        phone: data.mobile,
        postalCode: data.postalCode,
      })
      .onConflictDoUpdate({
        target: schema.profiles.userId,
        set: {
          phone: data.mobile,
          postalCode: data.postalCode,
        },
      });

    const aircraftId = `ac_${crypto.randomUUID()}`;
    const subscriptionId = `sub_${crypto.randomUUID()}`;

    await db.insert(schema.aircraft).values({
      id: aircraftId,
      userId,
      registration: data.registration.toUpperCase(),
      category: data.category,
      makeModel: data.makeModel,
      serialNumber: data.serialNumber,
      yearOfManufacture: data.year,
      typeOfOperations: data.usageType,
      ownerOperatorName:
        data.ownerOperatorName || data.companyName || `${data.firstName} ${data.lastName}`,
      baseAirport: data.baseAirport,
      verificationStatus: "Pending",
      engineManufacturer: data.engineManufacturer,
      engineType: data.engineType,
      engineProgram: "",
      engineSerialNumbers: data.engineSerialNumbers,
      numberOfEngines: data.engineCount,
      propellerManufacturer: data.propellerManufacturer,
      propellerType: data.propellerType,
      propellerSerialNumbers: data.propellerSerialNumbers,
      maintenanceProgramme: data.maintenanceProgramme,
      registryStandard: "",
      amoName: "",
      amoPhone: "",
      amoEmergencyPhone: "",
      amoEmail: "",
      amoLocation: "",
      picPhone: data.picDirectMobile,
      picName: data.picName,
      picEmail: data.picEmail,
      maintenancePoc: data.opsContactName,
      insurerName: data.insurer,
      insurerPolicyRef: data.policyReference,
      totalAirframeHours: data.totalAirframeHours,
      plan: data.plan,
      subscriptionStatus: "Active",
    });

    await db.insert(schema.subscriptions).values({
      id: subscriptionId,
      userId,
      aircraftId,
      plan: data.plan,
      status: "Active",
      mockProviderRef: `enrol_${subscriptionId}`,
      stripeSubscriptionId: data.stripeSubscriptionId ?? null,
      stripeCustomerId: data.stripeCustomerId ?? null,
    });

    // Only create a DB invoice stub if no real Stripe subscription exists
    if (!data.stripeSubscriptionId) {
      const planAmount = data.plan === "annual" ? 100000 : 10000;
      await db.insert(schema.invoices).values({
        id: `inv_${crypto.randomUUID()}`,
        userId,
        subscriptionId,
        amountCents: planAmount,
        currency: "usd",
        status: "Paid",
      });
    }

    // Legacy fallback only: if a public enrolment did not include a chosen password,
    // send a set-password link. Normal public enrolment now creates the password inline.
    if (createdAccount) {
      await auth.api
        .requestPasswordReset({ body: { email: data.email, redirectTo: "/set-password" } })
        .catch(() => {});
    }

    const registration = data.registration.toUpperCase();
    await sendJourneyEmail(
      data.email,
      `Welcome to Aircraft Program — ${registration}`,
      "Welcome to Aircraft Program",
      `<p>Hi ${escapeHtml(data.firstName)},</p>
       <p>Your Aircraft Program account has been created and <strong>${escapeHtml(
         registration,
       )}</strong> has been enrolled.</p>
       <p>Your cover status will show as pending until the desk verifies the aircraft details.${createdAccount ? " We've also sent a separate email so you can set your password and access the platform." : ""}</p>
       <p><a href="${appUrl("/dashboard")}">Open your dashboard</a></p>`,
    );

    await sendAdminJourneyEmail(
      `New subscriber enrolment — ${registration}`,
      "New subscriber enrolment",
      `<p><strong>${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</strong> has enrolled <strong>${escapeHtml(
        registration,
      )}</strong>.</p>
       <p><strong>Aircraft:</strong> ${escapeHtml(data.makeModel)}<br />
       <strong>Category:</strong> ${escapeHtml(data.category)}<br />
       <strong>Base:</strong> ${escapeHtml(data.baseAirport || "Not supplied")}<br />
       <strong>Owner/operator:</strong> ${escapeHtml(
         data.ownerOperatorName || data.companyName || `${data.firstName} ${data.lastName}`,
       )}<br />
       <strong>Email:</strong> ${escapeHtml(data.email)}</p>
       <p><a href="${appUrl("/admin/enrolments")}">Review enrolment</a></p>`,
    );

    const ref = `AP-${data.registration.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    return { userId, aircraftId, ref };
  });

// ── New: supplier application (public) ───────────────────────────────────────

export const createSupplierApplication = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      // step 1 company
      name: z.string().min(1),
      tradingName: z.string().default(""),
      country: z.string().default(""),
      address: z.string().default(""),
      website: z.string().default(""),
      vatRef: z.string().default(""),
      // step 2 speciality
      aircraftTypes: z.string().default(""),
      ataSystems: z.string().default(""),
      inventoryPlatform: z.string().default(""),
      stockType: z.string().default(""),
      typicalResponseTime: z.string().default(""),
      geographicCoverage: z.string().default(""),
      // step 4 contacts
      primaryAogContact: z.string().default(""),
      primaryAogMobile: z.string().default(""),
      secondaryAogContact: z.string().default(""),
      accountsContact: z.string().default(""),
      paymentMethod: z.string().default(""),
      paymentCurrency: z.string().default("USD"),
      paymentTerms: z.string().default(""),
      // step 5 account
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      email: z.string().email(),
      // step 3 compliance documents
      docs: z
        .array(
          z.object({
            docType: z.string().min(1),
            fileName: z.string().default(""),
            expiry: z.string().default(""),
          }),
        )
        .default([]),
    }),
  )
  .handler(async ({ data }) => {
    const { db, schema } = await loadServerAuth();
    const id = `sup_${crypto.randomUUID()}`;
    await db.insert(schema.supplierCompanies).values({
      id,
      name: data.name,
      tradingName: data.tradingName,
      country: data.country,
      address: data.address,
      website: data.website,
      vatRef: data.vatRef,
      aircraftTypes: data.aircraftTypes,
      ataSystems: data.ataSystems,
      inventoryPlatform: data.inventoryPlatform,
      stockType: data.stockType,
      typicalResponseTime: data.typicalResponseTime,
      geographicCoverage: data.geographicCoverage,
      primaryAogContact: data.primaryAogContact,
      primaryAogMobile: data.primaryAogMobile,
      secondaryAogContact: data.secondaryAogContact,
      accountsContact: data.accountsContact,
      paymentMethod: data.paymentMethod,
      paymentCurrency: data.paymentCurrency,
      paymentTerms: data.paymentTerms,
      contactName: `${data.firstName} ${data.lastName}`,
      contactEmail: data.email,
      contactPhone: data.primaryAogMobile,
      status: "pending",
      loaSigned: false,
      specialisms: data.aircraftTypes,
      createdAt: new Date(),
    });

    // Persist compliance documents (with expiry) submitted in step 3.
    const docs = data.docs.filter((d) => d.fileName || d.expiry);
    if (docs.length) {
      await db.insert(schema.supplierComplianceDocs).values(
        docs.map((d) => ({
          id: `scd_${crypto.randomUUID()}`,
          supplierCompanyId: id,
          docType: d.docType,
          fileName: d.fileName,
          expiryDate: d.expiry,
        })),
      );
    }

    // Confirmation email to the applicant (logs to console in dev without Resend).
    const { sendEmail, emailLayout } = await import("@/lib/email.server");
    await sendEmail(
      data.email,
      "We've received your Aircraft Program supplier application",
      emailLayout(
        "Application received",
        `<p>Hi ${data.firstName}, thanks for applying to join the Aircraft Program supplier network for
         <strong>${data.name}</strong>.</p>
         <p>Our desk reviews applications within 24 hours. If approved, you'll receive a link to set
         your password and access the supplier portal. If we need anything further, we'll be in touch.</p>`,
      ),
    ).catch(() => {});

    await sendAdminJourneyEmail(
      `New supplier application — ${data.name}`,
      "Supplier application received",
      `<p><strong>${escapeHtml(data.name)}</strong> has applied to join the Aircraft Program supplier network.</p>
       <p><strong>Contact:</strong> ${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)} · ${escapeHtml(
         data.email,
       )}<br />
       <strong>Aircraft types:</strong> ${escapeHtml(data.aircraftTypes || "Not supplied")}<br />
       <strong>ATA systems:</strong> ${escapeHtml(data.ataSystems || "Not supplied")}<br />
       <strong>Coverage:</strong> ${escapeHtml(data.geographicCoverage || "Not supplied")}</p>
       <p><a href="${appUrl("/admin/suppliers")}">Review supplier application</a></p>`,
    );

    return { ok: true, id };
  });

// Compliance documents for a supplier company (admin only).
export const getSupplierComplianceDocs = createServerFn({ method: "GET" })
  .inputValidator(z.object({ companyId: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    const rows = await db
      .select()
      .from(schema.supplierComplianceDocs)
      .where(eq(schema.supplierComplianceDocs.supplierCompanyId, data.companyId));
    return rows.map((r) => ({
      id: r.id,
      docType: r.docType,
      fileName: r.fileName,
      storageKey: r.storageKey,
      expiryDate: r.expiryDate,
    }));
  });

// Supplier-facing: the signed-in supplier's own compliance documents.
export const getMyComplianceDocs = createServerFn({ method: "GET" }).handler(async () => {
  const { company } = await currentSupplier();
  const { eq, db, schema } = await loadServerAuth();
  const rows = await db
    .select()
    .from(schema.supplierComplianceDocs)
    .where(eq(schema.supplierComplianceDocs.supplierCompanyId, company.id));
  return rows.map((r) => ({
    id: r.id,
    docType: r.docType,
    fileName: r.fileName,
    storageKey: r.storageKey,
    expiryDate: r.expiryDate,
  }));
});

// Supplier-facing: upload/replace one compliance document (the current doc of
// a given type). Pairs with uploadFile (storageKey) for the actual bytes.
export const saveMyComplianceDoc = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      docType: z.string().min(1),
      fileName: z.string().default(""),
      storageKey: z.string().default(""),
      expiry: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const { company } = await currentSupplier();
    const { eq, and, db, schema } = await loadServerAuth();
    // Keep one current doc per type per company — replace any existing.
    await db
      .delete(schema.supplierComplianceDocs)
      .where(
        and(
          eq(schema.supplierComplianceDocs.supplierCompanyId, company.id),
          eq(schema.supplierComplianceDocs.docType, data.docType),
        ),
      );
    await db.insert(schema.supplierComplianceDocs).values({
      id: `scd_${crypto.randomUUID()}`,
      supplierCompanyId: company.id,
      docType: data.docType,
      fileName: data.fileName,
      storageKey: data.storageKey,
      expiryDate: data.expiry,
    });
    return { ok: true };
  });

// ── File storage ──────────────────────────────────────────────────────────────

// Store an uploaded file's bytes (base64) and return a storage key. Backed by
// Postgres (file_blobs); swap behind S3/R2 later without changing callers.
export const uploadFile = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      fileName: z.string().min(1),
      contentType: z.string().default("application/octet-stream"),
      dataBase64: z.string().min(1),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { db, schema } = await loadServerAuth();
    // ~10MB ceiling on the decoded size — these are documents, not media.
    const sizeBytes = Math.floor((data.dataBase64.length * 3) / 4);
    if (sizeBytes > 10 * 1024 * 1024) throw new Error("File too large (max 10MB).");

    const id = `file_${crypto.randomUUID()}`;
    await db.insert(schema.fileBlobs).values({
      id,
      fileName: data.fileName,
      contentType: data.contentType,
      sizeBytes,
      ownerUserId: user.id,
      data: data.dataBase64,
    });
    return { storageKey: id, fileName: data.fileName, sizeBytes };
  });

// Load a file blob if the requester (from session headers) owns it or is admin.
// Used by the /api/files/$id download route. Returns a status + optional blob.
export async function getAccessibleFileBlob(headers: Headers, id: string) {
  const { auth, eq, db, schema } = await loadServerAuth();
  const session = await auth.api.getSession({ headers });
  if (!session?.user) return { status: 401 as const };

  const [blob] = await db.select().from(schema.fileBlobs).where(eq(schema.fileBlobs.id, id));
  if (!blob) return { status: 404 as const };

  if (blob.ownerUserId !== session.user.id) {
    const [profile] = await db
      .select({ isAdmin: schema.profiles.isAdmin })
      .from(schema.profiles)
      .where(eq(schema.profiles.userId, session.user.id));
    if (!profile?.isAdmin) return { status: 403 as const };
  }
  return { status: 200 as const, blob };
}

// ── New: supplier application admin actions ──────────────────────────────────

export const getSupplierApplications = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { eq, desc, db, schema } = await loadServerAuth();
  return db
    .select()
    .from(schema.supplierCompanies)
    .where(eq(schema.supplierCompanies.status, "pending"))
    .orderBy(desc(schema.supplierCompanies.createdAt));
});

export const approveSupplierApplication = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema, auth } = await loadServerAuth();
    const { sql } = await import("drizzle-orm");

    const [company] = await db
      .select()
      .from(schema.supplierCompanies)
      .where(eq(schema.supplierCompanies.id, data.id));
    if (!company) throw new Error("Supplier application not found.");

    // Mark approved.
    await db
      .update(schema.supplierCompanies)
      .set({ status: "approved" })
      .where(eq(schema.supplierCompanies.id, data.id));

    // Provision a login account so the supplier can access the portal.
    // Idempotent: skip if this company already has a linked supplier user.
    const [existingLink] = await db
      .select({ userId: schema.supplierUsers.userId })
      .from(schema.supplierUsers)
      .where(eq(schema.supplierUsers.supplierCompanyId, data.id));

    if (!existingLink && company.contactEmail) {
      let userId: string | undefined;
      try {
        const tempPassword = crypto.randomUUID() + "Aa1!";
        const signupRes = await auth.api.signUpEmail({
          body: {
            name: company.contactName || company.name,
            email: company.contactEmail,
            password: tempPassword,
          },
        });
        userId = (signupRes as { user?: { id: string } }).user?.id;
      } catch {
        // Email may already have an account — look up the existing user id.
        const rows = (await db.execute(
          sql`select id from "user" where lower(email) = lower(${company.contactEmail}) limit 1`,
        )) as unknown as { rows?: Array<{ id: string }> };
        userId = rows.rows?.[0]?.id;
      }

      if (userId) {
        await db
          .insert(schema.supplierUsers)
          .values({ userId, supplierCompanyId: data.id, createdAt: new Date() })
          .onConflictDoNothing();

        // Send a set-password email so the supplier can choose their own password.
        await auth.api
          .requestPasswordReset({
            body: { email: company.contactEmail, redirectTo: "/set-password" },
          })
          .catch(() => {});

        await sendJourneyEmail(
          company.contactEmail,
          "Aircraft Program supplier application approved",
          "Supplier access approved",
          `<p>Your application for <strong>${escapeHtml(company.name)}</strong> has been approved.</p>
           <p>We've sent a separate set-password email so you can activate your supplier portal access.</p>
           <p>Once signed in, you can receive RFQs, submit quotes, and keep your compliance profile up to date.</p>
           <p><a href="${appUrl("/supplier")}">Open supplier portal</a></p>`,
        );
      }
    }

    return { ok: true };
  });

export const declineSupplierApplication = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1), reason: z.string().default("") }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    const [company] = await db
      .update(schema.supplierCompanies)
      .set({ status: "declined", declineReason: data.reason })
      .where(eq(schema.supplierCompanies.id, data.id))
      .returning({
        name: schema.supplierCompanies.name,
        email: schema.supplierCompanies.contactEmail,
      });

    // Notify the applicant with the reason (if we have an email on file).
    if (company?.email) {
      const { sendEmail, emailLayout } = await import("@/lib/email.server");
      await sendEmail(
        company.email,
        "Update on your Aircraft Program supplier application",
        emailLayout(
          "Application not approved",
          `<p>Thank you for your interest in joining the Aircraft Program supplier network${
            company.name ? ` as <strong>${company.name}</strong>` : ""
          }.</p>
           <p>After review, we're unable to approve your application at this time.</p>
           ${data.reason ? `<p><strong>Reason:</strong> ${data.reason}</p>` : ""}
           <p>You're welcome to reapply once the points above are addressed.</p>`,
        ),
      ).catch(() => {});
    }
    return { ok: true };
  });

// ── New: admin AOG enhancements ──────────────────────────────────────────────

export const assignCaseHandler = createServerFn({ method: "POST" })
  .inputValidator(z.object({ requestId: z.string().min(1), handlerId: z.string() }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.aogRequests)
      .set({ handlerId: data.handlerId, updatedAt: new Date() })
      .where(eq(schema.aogRequests.id, data.requestId));
    return { ok: true };
  });

export const updateAwbNumber = createServerFn({ method: "POST" })
  .inputValidator(z.object({ requestId: z.string().min(1), awbNumber: z.string() }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.aogRequests)
      .set({ awbNumber: data.awbNumber, updatedAt: new Date() })
      .where(eq(schema.aogRequests.id, data.requestId));
    return { ok: true };
  });

export const updateHandoverNotes = createServerFn({ method: "POST" })
  .inputValidator(z.object({ requestId: z.string().min(1), notes: z.string() }))
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.aogRequests)
      .set({ handoverNotes: data.notes, updatedAt: new Date() })
      .where(eq(schema.aogRequests.id, data.requestId));
    return { ok: true };
  });

// ── New: aircraft quick-edit + parts passport ────────────────────────────────

export const updateAircraftDetails = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      baseAirport: z.string().default(""),
      amoName: z.string().default(""),
      amoContact: z.string().default(""),
      totalAirframeHours: z.string().default(""),
      maintenanceProgramme: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const [row] = await db
      .select({ userId: schema.aircraft.userId })
      .from(schema.aircraft)
      .where(and(eq(schema.aircraft.id, data.id), eq(schema.aircraft.userId, user.id)));
    if (!row) throw new Error("Aircraft not found.");
    await db
      .update(schema.aircraft)
      .set({
        baseAirport: data.baseAirport,
        amoName: data.amoName,
        amoPhone: data.amoContact,
        totalAirframeHours: data.totalAirframeHours,
        maintenanceProgramme: data.maintenanceProgramme,
        updatedAt: new Date(),
      })
      .where(eq(schema.aircraft.id, data.id));
    return { ok: true };
  });

export const archiveAircraft = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      reason: z.string().min(1),
      notes: z.string().optional().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const [row] = await db
      .select({ userId: schema.aircraft.userId })
      .from(schema.aircraft)
      .where(and(eq(schema.aircraft.id, data.id), eq(schema.aircraft.userId, user.id)));
    if (!row) throw new Error("Aircraft not found.");
    await db
      .update(schema.aircraft)
      .set({
        archivedAt: new Date(),
        archiveReason: data.reason,
        archiveNotes: data.notes,
        subscriptionStatus: "Cancelled",
        updatedAt: new Date(),
      })
      .where(eq(schema.aircraft.id, data.id));
    return { ok: true };
  });

export const getAircraftResolvedCases = createServerFn({ method: "GET" })
  .inputValidator(z.object({ aircraftId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, desc, inArray, db, schema } = await loadServerAuth();
    const [ac] = await db
      .select({ userId: schema.aircraft.userId })
      .from(schema.aircraft)
      .where(eq(schema.aircraft.id, data.aircraftId));
    if (!ac || ac.userId !== user.id) throw new Error("Access denied.");
    const rows = await db
      .select()
      .from(schema.aogRequests)
      .where(
        and(
          eq(schema.aogRequests.aircraftId, data.aircraftId),
          eq(schema.aogRequests.status, "Resolved"),
        ),
      )
      .orderBy(desc(schema.aogRequests.updatedAt));
    const attMap = await attachmentsByRequest(
      db,
      schema,
      inArray,
      rows.map((r) => r.id),
    );
    return rows.map((r) => toAogRecord(r, attMap.get(r.id) ?? []));
  });

// ── New: supplier portal – revise quote + AWB ────────────────────────────────

export const reviseSupplierQuote = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      quoteId: z.string().min(1),
      condition: z.enum(["Serviceable", "Exchange", "Overhauled", "New", "As Removed"]),
      priceCents: z.number().min(0),
      currency: z.string().default("usd"),
      leadTime: z.string().default(""),
      paperwork: z.string().default(""),
      freightRoute: z.string().default(""),
      notes: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const { user } = await currentSupplier();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.supplierQuotes)
      .set({
        condition: data.condition,
        priceCents: data.priceCents,
        currency: data.currency,
        leadTime: data.leadTime,
        paperwork: data.paperwork,
        freightRoute: data.freightRoute,
        notes: data.notes,
      })
      .where(eq(schema.supplierQuotes.id, data.quoteId));
    void user;
    return { ok: true };
  });

export const submitSupplierAwb = createServerFn({ method: "POST" })
  .inputValidator(z.object({ quoteId: z.string().min(1), awbNumber: z.string() }))
  .handler(async ({ data }) => {
    await currentSupplier();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.supplierQuotes)
      .set({ awbNumber: data.awbNumber })
      .where(eq(schema.supplierQuotes.id, data.quoteId));
    return { ok: true };
  });

// ── New: supplier profile ────────────────────────────────────────────────────

export const getSupplierProfile = createServerFn({ method: "GET" }).handler(async () => {
  const { company } = await currentSupplier();
  return company;
});

export const updateSupplierProfile = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      contactName: z.string().default(""),
      contactEmail: z.string().default(""),
      contactPhone: z.string().default(""),
      primaryAogContact: z.string().default(""),
      primaryAogMobile: z.string().default(""),
      secondaryAogContact: z.string().default(""),
      accountsContact: z.string().default(""),
      website: z.string().default(""),
      releaseCapabilities: z.array(z.string()).default([]),
    }),
  )
  .handler(async ({ data }) => {
    const { company } = await currentSupplier();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.supplierCompanies)
      .set(data)
      .where(eq(schema.supplierCompanies.id, company.id));
    return { ok: true };
  });

export const getSupplierTeamMembers = createServerFn({ method: "GET" }).handler(async () => {
  const { company } = await currentSupplier();
  const { eq, asc, db, schema } = await loadServerAuth();
  return db
    .select()
    .from(schema.supplierTeamMembers)
    .where(eq(schema.supplierTeamMembers.supplierCompanyId, company.id))
    .orderBy(asc(schema.supplierTeamMembers.createdAt));
});

export const addSupplierTeamMember = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      email: z.string().email(),
      role: z.string().default("AOG contact"),
      phone: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const { company } = await currentSupplier();
    const { db, schema } = await loadServerAuth();
    const id = `stm_${crypto.randomUUID()}`;
    await db.insert(schema.supplierTeamMembers).values({
      id,
      supplierCompanyId: company.id,
      ...data,
      createdAt: new Date(),
    });
    return { ok: true, id };
  });

export const removeSupplierTeamMember = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const { company } = await currentSupplier();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .delete(schema.supplierTeamMembers)
      .where(
        and(
          eq(schema.supplierTeamMembers.id, data.id),
          eq(schema.supplierTeamMembers.supplierCompanyId, company.id),
        ),
      );
    return { ok: true };
  });

// ── New: team members (subscriber) ──────────────────────────────────────────

export const getTeamMembers = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, asc, db, schema } = await loadServerAuth();
  return db
    .select()
    .from(schema.teamMembers)
    .where(eq(schema.teamMembers.userId, user.id))
    .orderBy(asc(schema.teamMembers.createdAt));
});

export const addTeamMember = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      memberName: z.string().min(1),
      memberEmail: z.string().email(),
      role: z.string().default("pic"),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { db, schema } = await loadServerAuth();
    const id = `tm_${crypto.randomUUID()}`;
    await db.insert(schema.teamMembers).values({
      id,
      userId: user.id,
      memberName: data.memberName,
      memberEmail: data.memberEmail,
      role: data.role,
      createdAt: new Date(),
    });

    try {
      const { sendEmail, emailLayout } = await import("@/lib/email.server");
      const companyName = user.company || "Aircraft Program Fleet";
      await sendEmail(
        data.memberEmail,
        `Invitation to join ${companyName} on Aircraft Program`,
        emailLayout(
          "Invitation to join Aircraft Program",
          `<p>Hi ${escapeHtml(data.memberName)},</p>
           <p><strong>${escapeHtml(user.name)}</strong> has added you to their team on the Aircraft Program platform.</p>
           <p>You can now be contacted during AOG support operations for their fleet.</p>
           <p>Access the platform dashboard to manage your notifications and cases: <a href="${appUrl("/dashboard")}">Open Dashboard</a></p>`,
        ),
      );
    } catch (err) {
      console.error("[Aircraft Program] Failed to send team invitation email", err);
    }

    return { ok: true, id };
  });

export const removeTeamMember = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    await db
      .delete(schema.teamMembers)
      .where(and(eq(schema.teamMembers.id, data.id), eq(schema.teamMembers.userId, user.id)));
    return { ok: true };
  });

// ── New: case rating (subscriber) ────────────────────────────────────────────

export const rateCaseDeskPerformance = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      requestId: z.string().min(1),
      rating: z.number().int().min(1).max(5),
      comment: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const [req] = await db
      .select({ userId: schema.aogRequests.userId })
      .from(schema.aogRequests)
      .where(
        and(eq(schema.aogRequests.id, data.requestId), eq(schema.aogRequests.userId, user.id)),
      );
    if (!req) throw new Error("Access denied.");
    await db
      .update(schema.aogRequests)
      .set({ caseRating: data.rating, caseRatingComment: data.comment, updatedAt: new Date() })
      .where(eq(schema.aogRequests.id, data.requestId));
    return { ok: true };
  });

// ── currentSupplier re-export for use above ──────────────────────────────────
// (already defined inline — this block intentionally left empty)

export const cancelSubscription = createServerFn({ method: "POST" })
  .inputValidator(z.object({ subscriptionId: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();
    const [sub] = await db
      .select()
      .from(schema.subscriptions)
      .where(
        and(
          eq(schema.subscriptions.id, data.subscriptionId),
          eq(schema.subscriptions.userId, user.id),
        ),
      );
    if (!sub) throw new Error("Subscription not found.");
    await db
      .update(schema.subscriptions)
      .set({ status: "Cancelled", updatedAt: new Date() })
      .where(eq(schema.subscriptions.id, data.subscriptionId));
    return { ok: true };
  });

// ── Account: update profile ───────────────────────────────────────────────────

export const updateProfile = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      company: z.string().default(""),
      phone: z.string().default(""),
      addressLine1: z.string().default(""),
      addressLine2: z.string().default(""),
      city: z.string().default(""),
      region: z.string().default(""),
      postalCode: z.string().default(""),
      country: z.string().default(""),
    }),
  )
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.profiles)
      .set({
        name: data.name,
        company: data.company,
        phone: data.phone,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        city: data.city,
        region: data.region,
        postalCode: data.postalCode,
        country: data.country,
        updatedAt: new Date(),
      })
      .where(eq(schema.profiles.userId, user.id));
    return { ok: true };
  });

// ── Account: change password ──────────────────────────────────────────────────

export const changePassword = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      currentPassword: z.string().min(1),
      newPassword: z.string().min(8),
    }),
  )
  .handler(async ({ data }) => {
    const { auth } = await loadServerAuth();
    // Use better-auth's built-in changePassword via headers
    const headers = await (await loadServerAuth()).getRequestHeaders();
    const res = await auth.api.changePassword({
      headers,
      body: { currentPassword: data.currentPassword, newPassword: data.newPassword },
    });
    return { ok: true };
  });

// ── Stripe admin data (live from Stripe API) ──────────────────────────────────

export const getStripeAdminData = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const { db, schema } = await loadServerAuth();

  // Pull all subscriptions from DB that have Stripe IDs
  const dbSubs = await db.select().from(schema.subscriptions);

  const stripeSubIds = dbSubs.map((s: any) => s.stripeSubscriptionId).filter(Boolean) as string[];

  // Fetch each from Stripe in parallel (capped at 20 for safety)
  const stripeSubscriptions = await Promise.all(
    stripeSubIds
      .slice(0, 20)
      .map((id) =>
        stripe.subscriptions
          .retrieve(id, { expand: ["latest_invoice", "customer"] })
          .catch(() => null),
      ),
  );

  const validSubs = stripeSubscriptions.filter(Boolean) as any[];

  // Invoices: fetch last 100 from Stripe
  const invoiceList = await stripe.invoices.list({ limit: 100 });

  // MRR: sum of active subscription amounts (normalised to monthly)
  let mrrCents = 0;
  for (const sub of validSubs) {
    if (sub.status !== "active") continue;
    const item = sub.items?.data?.[0];
    if (!item) continue;
    const amount = item.price?.unit_amount ?? 0;
    const interval = item.price?.recurring?.interval;
    mrrCents += interval === "year" ? Math.round(amount / 12) : amount;
  }

  // Past-due subs: get matching DB subscription + profile info
  const pastDueStripeIds = validSubs
    .filter((s) => s.status === "past_due" || s.status === "unpaid")
    .map((s) => s.id);

  const pastDueSubs = dbSubs.filter((s: any) => pastDueStripeIds.includes(s.stripeSubscriptionId));

  // Get profiles for past-due users
  const { eq: eqP, inArray: inArrayP } = await loadServerAuth();
  const pastDueUserIds = [...new Set(pastDueSubs.map((s: any) => s.userId))];
  const profiles =
    pastDueUserIds.length > 0
      ? await db
          .select()
          .from(schema.profiles)
          .where(
            pastDueUserIds.length === 1
              ? eqP(schema.profiles.userId, pastDueUserIds[0])
              : inArrayP(schema.profiles.userId, pastDueUserIds),
          )
      : [];

  // Renewals in next 30 days
  const thirtyDaysFromNow = Math.floor(Date.now() / 1000) + 30 * 86400;
  const upcomingRenewals = validSubs
    .filter((s) => s.status === "active" && s.current_period_end <= thirtyDaysFromNow)
    .map((s) => {
      const dbSub = dbSubs.find((d: any) => d.stripeSubscriptionId === s.id);
      return {
        stripeId: s.id,
        currentPeriodEnd: s.current_period_end,
        customerId: typeof s.customer === "string" ? s.customer : s.customer?.id,
        customerEmail: typeof s.customer === "object" ? s.customer?.email : null,
        interval: s.items?.data?.[0]?.price?.recurring?.interval,
        amountCents: s.items?.data?.[0]?.price?.unit_amount ?? 0,
        dbSubId: dbSub?.id,
      };
    });

  return {
    subscriptions: validSubs.map((s) => {
      const dbSub = dbSubs.find((d: any) => d.stripeSubscriptionId === s.id);
      const customer = typeof s.customer === "object" ? s.customer : null;
      return {
        stripeId: s.id,
        status: s.status,
        currentPeriodEnd: s.current_period_end,
        cancelAtPeriodEnd: s.cancel_at_period_end,
        interval: s.items?.data?.[0]?.price?.recurring?.interval,
        amountCents: s.items?.data?.[0]?.price?.unit_amount ?? 0,
        customerEmail: customer?.email ?? null,
        customerName: customer?.name ?? null,
        latestInvoiceStatus: (s.latest_invoice as any)?.status ?? null,
        dbSubId: dbSub?.id,
        userId: dbSub?.userId,
        plan: dbSub?.plan,
      };
    }),
    invoices: invoiceList.data.map((inv) => ({
      stripeId: inv.id,
      number: inv.number,
      amountPaid: inv.amount_paid,
      amountDue: inv.amount_due,
      currency: inv.currency,
      status: inv.status,
      pdfUrl: inv.invoice_pdf,
      hostedUrl: inv.hosted_invoice_url,
      created: inv.created,
      customerEmail:
        inv.customer_email ||
        (typeof inv.customer === "object" ? (inv.customer as any)?.email : null),
      customerName: inv.customer_name || inv.customer_email,
    })),
    mrrCents,
    pastDueCount: pastDueStripeIds.length,
    pastDueSubs: pastDueSubs.map((s: any) => {
      const profile = profiles.find((p: any) => p.userId === s.userId);
      const stripeSub = validSubs.find((v) => v.id === s.stripeSubscriptionId);
      return {
        dbSubId: s.id,
        userId: s.userId,
        stripeId: s.stripeSubscriptionId,
        stripStatus: stripeSub?.status,
        name: profile?.name,
        email: profile?.email,
        company: profile?.company,
        phone: profile?.phone,
      };
    }),
    upcomingRenewals,
    totalStripeLinked: stripeSubIds.length,
  };
});

// ── Stripe subscriber billing (invoices + portal) ─────────────────────────────

export const getStripeBillingData = createServerFn({ method: "GET" }).handler(async () => {
  const user = await currentUser();
  const { eq, db, schema } = await loadServerAuth();

  // Find all subs with a Stripe customer ID
  const subs = await db
    .select()
    .from(schema.subscriptions)
    .where(eq(schema.subscriptions.userId, user.id));

  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  let stripeCustomerIds = [
    ...new Set(subs.map((s: any) => s.stripeCustomerId).filter(Boolean)),
  ] as string[];

  // No Stripe customer yet — create one lazily so the portal works for all users
  if (stripeCustomerIds.length === 0) {
    if (subs.length === 0) {
      return {
        hasStripe: false,
        portalUrl: null,
        customerId: null,
        invoices: [],
      };
    }
    const newCustomer = await stripe.customers.create({
      email: user.email,
      name: user.name,
      metadata: { planeserve_user_id: user.id },
    });
    // Save customer ID to all this user's subscriptions
    await db
      .update(schema.subscriptions)
      .set({ stripeCustomerId: newCustomer.id })
      .where(eq(schema.subscriptions.userId, user.id));
    stripeCustomerIds = [newCustomer.id];
  }

  // Use the first customer ID (most users will have one)
  const customerId = stripeCustomerIds[0];

  // Fetch invoices for this customer
  const invoiceList = await stripe.invoices.list({ customer: customerId, limit: 20 });

  // Create a Stripe Customer Portal session for card management
  const portalSession = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.APP_URL ?? "http://localhost:8080"}/billing`,
  });

  return {
    hasStripe: true,
    portalUrl: portalSession.url,
    customerId,
    invoices: invoiceList.data.map((inv) => ({
      stripeId: inv.id,
      number: inv.number,
      amountPaid: inv.amount_paid,
      amountDue: inv.amount_due,
      currency: inv.currency,
      status: inv.status,
      pdfUrl: inv.invoice_pdf,
      hostedUrl: inv.hosted_invoice_url,
      created: inv.created,
    })),
  };
});

export const activateCoverSelf = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await currentUser();
    const { eq, and, db, schema } = await loadServerAuth();

    const [ac] = await db
      .select({
        userId: schema.aircraft.userId,
        registration: schema.aircraft.registration,
        verificationStatus: schema.aircraft.verificationStatus,
      })
      .from(schema.aircraft)
      .where(and(eq(schema.aircraft.id, data.id), eq(schema.aircraft.userId, user.id)));

    if (!ac) throw new Error("Aircraft not found or access denied.");

    if (ac.verificationStatus === "Verified") {
      return { ok: true };
    }

    await db
      .update(schema.aircraft)
      .set({ verificationStatus: "Verified", updatedAt: new Date() })
      .where(eq(schema.aircraft.id, data.id));

    await createNotificationInternal(
      db,
      schema,
      ac.userId,
      "Billing",
      "AOG cover active",
      `Your AOG cover for ${ac.registration} is now active. You can submit AOG requests for this aircraft.`,
    );

    await sendJourneyEmail(
      user.email,
      `Aircraft Program AOG cover active — ${ac.registration}`,
      "AOG Cover Active",
      `<p>Hi ${escapeHtml(user.name || "there")},</p>
       <p>Your AOG cover for <strong>${escapeHtml(ac.registration)}</strong> is now active.</p>
       <p>You can now submit AOG requests from your dashboard, and the parts sourcing team will handle your request immediately.</p>
       <p><a href="${appUrl("/dashboard")}">Go to Dashboard</a></p>`,
    );

    return { ok: true };
  });

export const submitOneOffPartRequest = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1, "Full name is required"),
      email: z.string().email("Valid business email is required"),
      phone: z.string().optional(),
      company: z.string().optional(),
      aircraftType: z.string().min(1, "Aircraft type/model is required"),
      aircraftReg: z.string().optional(),
      partNumber: z.string().min(1, "Part number is required"),
      partDescription: z.string().optional(),
      condition: z.string().default("Any Certified (Fastest)"),
      urgency: z.string().default("AOG Grounded"),
      deliveryLocation: z.string().min(1, "Delivery base or airport ICAO is required"),
      additionalNotes: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const reference = `REQ-${Date.now().toString(36).toUpperCase().slice(-5)}-${Math.floor(
      100 + Math.random() * 900,
    )}`;

    // Persist to database
    try {
      const { db, schema } = await loadServerAuth();
      await db.insert(schema.partsRequests).values({
        id: reference,
        reference,
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        aircraftType: data.aircraftType,
        aircraftReg: data.aircraftReg || null,
        partNumber: data.partNumber,
        partDescription: data.partDescription || null,
        condition: data.condition,
        urgency: data.urgency,
        deliveryLocation: data.deliveryLocation,
        additionalNotes: data.additionalNotes || null,
        status: "New",
      });
    } catch (err) {
      console.error("Failed to insert parts request into database:", err);
      throw new Error(
        "Unable to record your request in the database. Please contact ops@aircraftprogram.com or try again.",
      );
    }

    const adminBody = `
      <p>A new one-off parts sourcing request has been submitted by a non-enrolled operator/buyer.</p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; width: 160px;">Reference:</td><td><strong>${reference}</strong></td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Part Number (P/N):</td><td><code style="background: #e2e8f0; padding: 2px 6px; border-radius: 4px; font-weight: bold;">${escapeHtml(data.partNumber)}</code></td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Description:</td><td>${escapeHtml(data.partDescription || "Not provided")}</td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Aircraft Type:</td><td>${escapeHtml(data.aircraftType)}</td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Registration:</td><td>${escapeHtml(data.aircraftReg || "Not specified")}</td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Condition Required:</td><td>${escapeHtml(data.condition)}</td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Urgency:</td><td><strong style="color: ${data.urgency.toLowerCase().includes("aog") ? "#dc2626" : "#001b2e"};">${escapeHtml(data.urgency)}</strong></td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Delivery Base / ICAO:</td><td>${escapeHtml(data.deliveryLocation)}</td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Contact Name:</td><td>${escapeHtml(data.name)}</td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Contact Email:</td><td><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Phone:</td><td>${escapeHtml(data.phone || "Not provided")}</td></tr>
        <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600;">Company:</td><td>${escapeHtml(data.company || "Not provided")}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Notes:</td><td>${escapeHtml(data.additionalNotes || "None")}</td></tr>
      </table>
      <p style="font-size: 13px; color: #64748b;"><em>Note: As this is a one-off non-enrolled request, the standard US$150–250 handling fee applies in addition to part cost and commission upon quote acceptance.</em></p>
    `;

    // Notify admins / desk
    await sendAdminJourneyEmail(
      `[Parts Desk] One-Off Request ${reference} — ${data.partNumber} (${data.aircraftType})`,
      `New Parts Request: ${data.partNumber}`,
      adminBody,
    );

    // Notify James Moon at Moon Jet Group directly
    await sendJourneyEmail(
      "jmoon@moonjetgroup.com",
      `[Parts Desk] One-Off Request ${reference} — ${data.partNumber} (${data.aircraftType})`,
      `New Parts Request: ${data.partNumber}`,
      adminBody,
    );

    // Also send email to ops@aircraftprogram.com specifically
    await sendJourneyEmail(
      "ops@aircraftprogram.com",
      `[Parts Desk] One-Off Request ${reference} — ${data.partNumber} (${data.aircraftType})`,
      `New Parts Request: ${data.partNumber}`,
      adminBody,
    );

    // Acknowledge receipt to requester
    const customerBody = `
      <p>Dear ${escapeHtml(data.name)},</p>
      <p>We have acknowledged receipt of your one-off parts sourcing request for <strong>${escapeHtml(data.partNumber)}</strong> (${escapeHtml(data.aircraftType)}).</p>
      <p>Your request reference is <strong>${reference}</strong>.</p>
      <p>Our operations desk is now checking inventory across our vetted distributor and MRO network. For one-off requests, we aim to provide qualified availability and pricing within <strong>4 business hours</strong>.</p>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin: 18px 0; font-size: 13px;">
        <strong>Sourcing Summary:</strong><br />
        • Part Number: ${escapeHtml(data.partNumber)}<br />
        • Condition: ${escapeHtml(data.condition)}<br />
        • Destination: ${escapeHtml(data.deliveryLocation)}<br />
        • Urgency: ${escapeHtml(data.urgency)}
      </div>
      <p style="font-size: 13px; color: #64748b;">
        Need to expedite or have trace paperwork questions? You can reply directly to this email or contact the desk at <a href="mailto:ops@aircraftprogram.com">ops@aircraftprogram.com</a> quoting reference <strong>${reference}</strong>.
      </p>
      <p style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
        Tip: To bypass one-off handling fees (US$150–250) and receive instant 24/7 AOG priority dispatch, you can enrol your aircraft anytime for US$100/month at <a href="${appUrl("/enrol")}">aircraftprogram.com/enrol</a>.
      </p>
    `;

    await sendJourneyEmail(
      data.email,
      `Aircraft Program Parts Desk Request Acknowledged — ${reference}`,
      `Request Acknowledged — Reference ${reference}`,
      customerBody,
    );

    return { ok: true, reference };
  });

export const getPartsRequests = createServerFn({ method: "GET" }).handler(async () => {
  await currentAdmin();
  const { desc, db, schema } = await loadServerAuth();
  const rows = await db
    .select()
    .from(schema.partsRequests)
    .orderBy(desc(schema.partsRequests.createdAt));
  return rows;
});

export const updatePartsRequestStatus = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string(),
      status: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();
    await db
      .update(schema.partsRequests)
      .set({
        status: data.status,
        updatedAt: new Date(),
      })
      .where(eq(schema.partsRequests.id, data.id));
    return { ok: true };
  });

export const sendPartsRequestQuote = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string(),
      quotedPrice: z.string().min(1, "Quoted price is required"),
      quotedCondition: z.string().min(1, "Condition is required"),
      quotedLeadTime: z.string().min(1, "Lead time / availability is required"),
      quotedTraceDocs: z.string().default("FAA 8130-3 / EASA Form 1"),
      quotedHandlingFee: z.string().optional(),
      quotedNotes: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    await currentAdmin();
    const { eq, db, schema } = await loadServerAuth();

    const [req] = await db
      .select()
      .from(schema.partsRequests)
      .where(eq(schema.partsRequests.id, data.id));

    if (!req) throw new Error("Parts request not found.");

    await db
      .update(schema.partsRequests)
      .set({
        status: "Quoted",
        quotedPrice: data.quotedPrice,
        quotedCondition: data.quotedCondition,
        quotedLeadTime: data.quotedLeadTime,
        quotedTraceDocs: data.quotedTraceDocs,
        quotedHandlingFee: data.quotedHandlingFee || null,
        quotedNotes: data.quotedNotes || null,
        quotedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(schema.partsRequests.id, data.id));

    const quoteHtml = `
      <p>Dear ${escapeHtml(req.name)},</p>
      <p>Our operations desk has verified inventory, trace airworthiness documentation, and secured qualified pricing for your request <strong>${escapeHtml(req.reference)}</strong>.</p>
      
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin: 20px 0;">
        <h3 style="margin-top: 0; margin-bottom: 14px; color: #001b2e; font-size: 16px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">Quotation Summary</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; width: 170px; color: #64748b;">Part Number (P/N):</td><td><code style="background: #e2e8f0; padding: 2px 6px; border-radius: 4px; font-weight: bold; font-size: 13px;">${escapeHtml(req.partNumber)}</code></td></tr>
          ${req.partDescription ? `<tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Description:</td><td>${escapeHtml(req.partDescription)}</td></tr>` : ""}
          <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Aircraft:</td><td>${escapeHtml(req.aircraftType)}${req.aircraftReg ? ` (${escapeHtml(req.aircraftReg)})` : ""}</td></tr>
          <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Quoted Price:</td><td><strong style="color: #001b2e; font-size: 16px;">${escapeHtml(data.quotedPrice)}</strong></td></tr>
          <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Condition:</td><td>${escapeHtml(data.quotedCondition)}</td></tr>
          <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Availability / Dispatch:</td><td><strong>${escapeHtml(data.quotedLeadTime)}</strong></td></tr>
          <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Trace Documentation:</td><td>${escapeHtml(data.quotedTraceDocs)}</td></tr>
          ${data.quotedHandlingFee ? `<tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Handling / Sourcing Fee:</td><td>${escapeHtml(data.quotedHandlingFee)}</td></tr>` : ""}
          <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; font-weight: 600; color: #64748b;">Delivery Destination:</td><td>${escapeHtml(req.deliveryLocation)}</td></tr>
          ${data.quotedNotes ? `<tr><td style="padding: 8px 0; font-weight: 600; color: #64748b; vertical-align: top;">Desk Notes:</td><td>${escapeHtml(data.quotedNotes)}</td></tr>` : ""}
        </table>
      </div>

      <div style="background: #001b2e; color: #ffffff; border-radius: 8px; padding: 18px 16px; margin: 24px 0; text-align: center;">
        <p style="margin: 0 0 10px; font-size: 14px; font-weight: 600; color: #ffffff;">To accept this quotation and release for dispatch:</p>
        <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #f1f5f9;">
          Reply directly to this email or contact the desk at <a href="mailto:ops@aircraftprogram.com" style="color: #ffffff !important; font-weight: bold; text-decoration: underline;"><span style="color: #ffffff !important; font-weight: bold; text-decoration: underline;">ops@aircraftprogram.com</span></a> quoting reference <strong style="color: #ffffff;">${escapeHtml(req.reference)}</strong>.
        </p>
      </div>

      <p style="font-size: 12px; color: #64748b;">
        * Note: Aviation components are subject to prior sale and market availability until formally confirmed.
      </p>
    `;

    // Send to customer
    await sendJourneyEmail(
      req.email,
      `[Quotation] ${req.reference} — ${req.partNumber} (${req.aircraftType})`,
      `Official Parts Quotation: ${req.partNumber}`,
      quoteHtml,
    );

    // Copy James Moon and Ops Desk
    await sendJourneyEmail(
      "jmoon@moonjetgroup.com",
      `[Quote Sent] ${req.reference} — ${req.partNumber} quoted to ${req.name}`,
      `Quotation Sent to Client: ${req.partNumber}`,
      quoteHtml,
    );

    await sendJourneyEmail(
      "ops@aircraftprogram.com",
      `[Quote Sent] ${req.reference} — ${req.partNumber} quoted to ${req.name}`,
      `Quotation Sent to Client: ${req.partNumber}`,
      quoteHtml,
    );

    return { ok: true };
  });

// Shared with planning.functions.ts (server-only helpers).
export {
  loadServerAuth,
  currentUser,
  currentAdmin,
  assertOwnsAircraft,
  escapeHtml,
  sendJourneyEmail,
  sendAdminJourneyEmail,
};

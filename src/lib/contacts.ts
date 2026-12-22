// Builds the admin contacts list from every place someone gives us their details.
// Contacts are worked out from the original records rather than copied, so every
// past and future submission appears without a separate save step.

export const CONTACT_TYPES = [
  "Customer",
  "AOG request",
  "Part request",
  "Website enquiry",
  "Supplier",
  "Flight crew",
] as const;
export type ContactType = (typeof CONTACT_TYPES)[number];

export const ENQUIRY_SUBJECTS = {
  enrolment: "New enrolment enquiry",
  supplier: "Supplier network application",
  amo: "AMO partnership",
  media: "Media & press",
  other: "General question",
} as const;

export type ContactSource = {
  type: ContactType;
  name: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  at: Date;
  summary: string;
  detail?: string | null;
};

export type ContactActivity = {
  type: ContactType;
  at: string;
  summary: string;
  detail: string;
};

export type ContactRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  types: ContactType[];
  lastActivity: string;
  activity: ContactActivity[];
};

/** One person per email address, or per phone number when there is no email. */
function contactKey(s: ContactSource): string | null {
  const email = s.email?.trim().toLowerCase();
  if (email) return `email:${email}`;
  const digits = s.phone?.replace(/\D/g, "");
  if (digits) return `phone:${digits}`;
  return null;
}

/**
 * Merge sources into contacts, newest activity first. Earlier sources win when
 * details differ, so pass the most trusted (account profiles) first. Later ones
 * only fill gaps, which stops a public form overwriting a customer's details.
 */
export function buildContacts(sources: ContactSource[]): ContactRecord[] {
  const contacts = new Map<string, ContactRecord>();
  for (const s of sources) {
    const id = contactKey(s);
    if (!id) continue;
    const at = s.at.toISOString();
    let c = contacts.get(id);
    if (!c) {
      c = {
        id,
        name: "",
        email: "",
        phone: "",
        company: "",
        types: [],
        lastActivity: at,
        activity: [],
      };
      contacts.set(id, c);
    }
    c.name ||= s.name.trim();
    c.email ||= s.email?.trim() ?? "";
    c.phone ||= s.phone?.trim() ?? "";
    c.company ||= s.company?.trim() ?? "";
    if (!c.types.includes(s.type)) c.types.push(s.type);
    if (at > c.lastActivity) c.lastActivity = at;
    c.activity.push({ type: s.type, at, summary: s.summary, detail: s.detail?.trim() ?? "" });
  }
  const list = [...contacts.values()];
  for (const c of list) c.activity.sort((a, b) => b.at.localeCompare(a.at));
  return list.sort((a, b) => b.lastActivity.localeCompare(a.lastActivity));
}

function csvCell(value: string): string {
  // Submitted text can start with a character a spreadsheet treats as a formula.
  // Plain phone numbers such as +44 7402 465194 are left as they are.
  const safe = /^[=+\-@\t\r]/.test(value) && !/^\+[\d\s()-]+$/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function contactsToCsv(contacts: ContactRecord[]): string {
  const rows = contacts.map((c) => [
    c.name,
    c.company,
    c.email,
    c.phone,
    c.types.join("; "),
    c.lastActivity.slice(0, 10),
  ]);
  return [["Name", "Company", "Email", "Phone", "Type", "Last activity"], ...rows]
    .map((r) => r.map(csvCell).join(","))
    .join("\r\n");
}

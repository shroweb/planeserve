import { Fragment, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { LoadingRows, PageHeader } from "@/components/app/ui";
import { ensureAdminSession } from "@/lib/app.functions";
import { getAdminContacts } from "@/lib/contacts.functions";
import { CONTACT_TYPES, contactsToCsv, type ContactRecord, type ContactType } from "@/lib/contacts";

export const Route = createFileRoute("/admin/contacts")({
  beforeLoad: async () => {
    try {
      await ensureAdminSession();
    } catch {
      throw redirect({ to: "/admin/login" });
    }
  },
  component: AdminContacts,
});

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function downloadCsv(contacts: ContactRecord[]) {
  // The BOM makes Excel read accented names correctly.
  const blob = new Blob(["\uFEFF", contactsToCsv(contacts)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `contacts-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function AdminContacts() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<ContactType | "All">("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const {
    data: contacts = [],
    isLoading,
    isError,
  } = useQuery({ queryKey: ["admin-contacts"], queryFn: () => getAdminContacts() });

  const needle = search.trim().toLowerCase();
  const shown = contacts.filter(
    (c) =>
      (type === "All" || c.types.includes(type)) &&
      (!needle ||
        [c.name, c.company, c.email, c.phone].join(" ").toLowerCase().includes(needle) ||
        c.activity.some((a) => a.summary.toLowerCase().includes(needle))),
  );

  return (
    <AppShell variant="admin">
      <PageHeader
        className="mb-6"
        eyebrow="Accounts"
        title="Contacts"
        subtitle="Everyone who has sent a request, enquiry or application. New submissions are added automatically."
        actions={
          <button
            type="button"
            disabled={shown.length === 0}
            onClick={() => downloadCsv(shown)}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="search"
          aria-label="Search contacts"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, company, email, phone or part number"
          className="h-10 w-full max-w-md rounded-md border border-border bg-card px-3 text-sm outline-none focus:border-accent"
        />
        <div className="flex flex-wrap gap-2">
          {(["All", ...CONTACT_TYPES] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                type === t
                  ? "bg-[#001b2e] text-white"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <LoadingRows />
      ) : isError ? (
        <p role="alert" className="py-12 text-center text-sm text-destructive">
          Contacts could not be loaded. Please refresh the page.
        </p>
      ) : shown.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          {contacts.length === 0 ? "No contacts yet." : "No contacts match your search."}
        </div>
      ) : (
        <>
          <p className="mb-2 text-xs text-muted-foreground">
            {shown.length} contact{shown.length === 1 ? "" : "s"}
          </p>
          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-[10px] uppercase tracking-widest text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-3 py-3 font-semibold">Email</th>
                  <th className="px-3 py-3 font-semibold">Phone</th>
                  <th className="px-3 py-3 font-semibold">Type</th>
                  <th className="px-3 py-3 font-semibold">Last activity</th>
                  <th className="px-3 py-3">
                    <span className="sr-only">History</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {shown.map((c) => {
                  const open = openId === c.id;
                  return (
                    <Fragment key={c.id}>
                      <tr className="hover:bg-muted/30">
                        <td className="px-5 py-3">
                          <div className="font-medium">{c.name || c.company || "—"}</div>
                          {c.name && c.company && (
                            <div className="text-xs text-muted-foreground">{c.company}</div>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          {c.email ? (
                            <a href={`mailto:${c.email}`} className="hover:underline">
                              {c.email}
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3">
                          {c.phone ? (
                            <a href={`tel:${c.phone}`} className="hover:underline">
                              {c.phone}
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex flex-wrap gap-1">
                            {c.types.map((t) => (
                              <span
                                key={t}
                                className="whitespace-nowrap rounded border border-border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-3 text-xs text-muted-foreground">
                          {formatDate(c.lastActivity)}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            type="button"
                            aria-expanded={open}
                            aria-label={`History for ${c.name || c.company || c.email || c.phone}`}
                            onClick={() => setOpenId(open ? null : c.id)}
                            className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-muted-foreground hover:text-foreground"
                          >
                            History ({c.activity.length})
                            {open ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </td>
                      </tr>
                      {open && (
                        <tr className="bg-muted/20">
                          <td colSpan={6} className="px-5 py-4">
                            <ul className="space-y-3">
                              {c.activity.map((a, i) => (
                                <li key={i} className="text-xs">
                                  <span className="text-muted-foreground">
                                    {formatDate(a.at)} · {a.type}
                                  </span>
                                  <div className="mt-0.5 font-medium">{a.summary}</div>
                                  {a.detail && (
                                    <p className="mt-0.5 max-w-3xl whitespace-pre-wrap text-muted-foreground">
                                      {a.detail}
                                    </p>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </AppShell>
  );
}

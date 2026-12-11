import { useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AppShell } from "@/components/app/AppShell";
import { LoadingRows, PageHeader } from "@/components/app/ui";
import { ensureAdminSession } from "@/lib/app.functions";
import {
  deleteWebsitePart,
  getWebsitePartsAdmin,
  saveWebsitePart,
  type WebsitePartRecord,
} from "@/lib/planning.functions";
import { PART_CONDITIONS, conditionLabel, partSlug } from "@/lib/website-parts";

export const Route = createFileRoute("/admin/website-parts")({
  beforeLoad: async () => {
    try {
      await ensureAdminSession();
    } catch {
      throw redirect({ to: "/login" });
    }
  },
  component: AdminWebsitePartsPage,
});

type Draft = Omit<WebsitePartRecord, "id"> & { id?: string };

const blank: Draft = {
  partNumber: "",
  description: "",
  aircraftTypes: "",
  condition: "SV",
  certStatus: "",
  quantity: 1,
  location: "",
  published: false,
};

const inputCls =
  "h-9 w-full rounded-sm border border-border bg-background px-3 text-sm outline-none focus:border-primary";

const CSV_COLUMNS = [
  "partNumber",
  "description",
  "aircraftTypes",
  "condition",
  "certStatus",
  "quantity",
  "location",
  "published",
] as const;

/** Minimal CSV parser: handles quoted fields, commas and doubled quotes inside quotes. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((f) => f.trim())) rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f.trim())) rows.push(row);
  return rows;
}

function csvToDrafts(text: string): Draft[] {
  const rows = parseCsv(text);
  if (rows.length === 0) return [];
  const header = rows[0].map((h) =>
    h
      .trim()
      .toLowerCase()
      .replace(/[^a-z]/g, ""),
  );
  const index = (name: string) => header.indexOf(name.toLowerCase());
  const hasHeader = index("partnumber") >= 0;
  const body = hasHeader ? rows.slice(1) : rows;
  return body
    .map((cells) => {
      const get = (col: (typeof CSV_COLUMNS)[number], pos: number) =>
        (hasHeader ? cells[index(col)] : cells[pos])?.trim() ?? "";
      const qty = parseInt(get("quantity", 5), 10);
      const pub = get("published", 7).toLowerCase();
      return {
        partNumber: get("partNumber", 0),
        description: get("description", 1),
        aircraftTypes: get("aircraftTypes", 2),
        condition: get("condition", 3).toUpperCase() || "SV",
        certStatus: get("certStatus", 4),
        quantity: Number.isFinite(qty) && qty >= 0 ? qty : 1,
        location: get("location", 6),
        published: ["yes", "y", "true", "1"].includes(pub),
      };
    })
    .filter((d) => d.partNumber);
}

function AdminWebsitePartsPage() {
  const qc = useQueryClient();
  const { data: parts = [], isLoading } = useQuery({
    queryKey: ["website-parts-admin"],
    queryFn: () => getWebsitePartsAdmin(),
  });
  const [draft, setDraft] = useState<Draft | null>(null);
  const [q, setQ] = useState("");
  const [importing, setImporting] = useState(false);
  const refresh = () => qc.invalidateQueries({ queryKey: ["website-parts-admin"] });

  const save = useMutation({
    mutationFn: (d: Draft) => saveWebsitePart({ data: d }),
    onSuccess: () => {
      toast.success("Part saved.");
      setDraft(null);
      refresh();
    },
    onError: () => toast.error("Could not save part."),
  });
  const togglePublish = useMutation({
    mutationFn: (p: WebsitePartRecord) =>
      saveWebsitePart({ data: { ...p, published: !p.published } }),
    onSuccess: refresh,
    onError: () => toast.error("Could not update part."),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteWebsitePart({ data: { id } }),
    onSuccess: refresh,
  });

  async function importCsv(file: File) {
    setImporting(true);
    try {
      const drafts = csvToDrafts(await file.text());
      if (drafts.length === 0) {
        toast.error("No parts found in that file.");
        return;
      }
      // Rows whose part number already exists update that part instead of duplicating it.
      const existing = new Map(parts.map((p) => [partSlug(p.partNumber), p.id]));
      let saved = 0;
      for (const d of drafts) {
        try {
          await saveWebsitePart({ data: { ...d, id: existing.get(partSlug(d.partNumber)) } });
          saved++;
        } catch {
          // keep going; report the count at the end
        }
      }
      toast.success(`Imported ${saved} of ${drafts.length} parts.`);
      refresh();
    } finally {
      setImporting(false);
    }
  }

  const needle = q.trim().toLowerCase();
  const shown = parts.filter(
    (p) =>
      !needle ||
      [p.partNumber, p.description, p.aircraftTypes, p.location]
        .join(" ")
        .toLowerCase()
        .includes(needle),
  );
  const publishedCount = parts.filter((p) => p.published).length;
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setDraft((d) =>
      d ? { ...d, [k]: k === "quantity" ? Number(e.target.value) || 0 : e.target.value } : d,
    );

  return (
    <AppShell variant="admin">
      <PageHeader
        eyebrow="Tools"
        title="Website parts"
        subtitle={
          <>
            Parts shown on the public{" "}
            <Link to="/parts-list" className="underline">
              parts list
            </Link>
            . Each published part gets its own page that search engines can find. Location stays
            internal. {publishedCount} of {parts.length} published.
          </>
        }
        actions={
          <>
            <label className="cursor-pointer rounded-md border border-border px-4 py-2.5 text-sm font-semibold">
              {importing ? "Importing…" : "Import CSV"}
              <input
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                disabled={importing}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (file) void importCsv(file);
                }}
              />
            </label>
            <button
              onClick={() => setDraft(blank)}
              className="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Add part
            </button>
          </>
        }
      />

      <p className="mt-3 text-xs text-muted-foreground">
        CSV columns: {CSV_COLUMNS.join(", ")}. Condition uses codes such as NE, OH, SV. Published is
        yes or no. A row with an existing part number updates that part.
      </p>

      {draft && (
        <form
          className="mt-6 grid gap-2 rounded-md border border-border bg-card p-4 sm:grid-cols-4"
          onSubmit={(e) => {
            e.preventDefault();
            save.mutate(draft);
          }}
        >
          <input
            required
            autoFocus
            placeholder="Part number, e.g. 066-01127-0101"
            className={inputCls}
            value={draft.partNumber}
            onChange={set("partNumber")}
          />
          <input
            placeholder="Description, e.g. Starter generator"
            className={`${inputCls} sm:col-span-2`}
            value={draft.description}
            onChange={set("description")}
          />
          <input
            placeholder="Aircraft types, e.g. Citation XLS, Citation CJ3"
            className={inputCls}
            value={draft.aircraftTypes}
            onChange={set("aircraftTypes")}
          />
          <select className={inputCls} value={draft.condition} onChange={set("condition")}>
            {Object.entries(PART_CONDITIONS).map(([code, name]) => (
              <option key={code} value={code}>
                {name} ({code})
              </option>
            ))}
          </select>
          <input
            placeholder="Certificate, e.g. FAA 8130-3 / EASA Form 1"
            className={inputCls}
            value={draft.certStatus}
            onChange={set("certStatus")}
          />
          <input
            type="number"
            min={0}
            placeholder="Quantity"
            className={inputCls}
            value={draft.quantity}
            onChange={set("quantity")}
          />
          <input
            placeholder="Location (internal only)"
            className={inputCls}
            value={draft.location}
            onChange={set("location")}
          />
          <label className="flex items-center gap-2 text-sm sm:col-span-3">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => setDraft((d) => (d ? { ...d, published: e.target.checked } : d))}
            />
            Show on the public parts list
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="h-9 flex-1 rounded-sm border border-border text-xs"
            >
              Cancel
            </button>
            <button
              disabled={save.isPending}
              className="h-9 flex-1 rounded-sm bg-primary text-xs font-semibold text-primary-foreground disabled:opacity-60"
            >
              Save
            </button>
          </div>
        </form>
      )}

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search part number, description, aircraft…"
        className={`${inputCls} mt-6 max-w-sm`}
      />

      <div className="mt-3 overflow-x-auto rounded-md border border-border bg-card">
        {isLoading ? (
          <LoadingRows rows={4} className="p-5" />
        ) : shown.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            No parts yet. Add one or import a CSV.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">Part number</th>
                <th className="px-4 py-2.5">Description</th>
                <th className="px-4 py-2.5">Aircraft</th>
                <th className="px-4 py-2.5">Condition</th>
                <th className="px-4 py-2.5">Certificate</th>
                <th className="px-4 py-2.5 text-right">Qty</th>
                <th className="px-4 py-2.5">Location</th>
                <th className="px-4 py-2.5">Public</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {shown.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-2.5 font-mono text-xs font-semibold">
                    {p.published ? (
                      <Link
                        to="/parts-list/$pn"
                        params={{ pn: partSlug(p.partNumber) }}
                        className="hover:underline"
                        target="_blank"
                      >
                        {p.partNumber}
                      </Link>
                    ) : (
                      p.partNumber
                    )}
                  </td>
                  <td className="px-4 py-2.5">{p.description}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{p.aircraftTypes}</td>
                  <td className="px-4 py-2.5">{conditionLabel(p.condition)}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{p.certStatus}</td>
                  <td className="px-4 py-2.5 text-right">{p.quantity}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{p.location}</td>
                  <td className="px-4 py-2.5">
                    <button
                      onClick={() => togglePublish.mutate(p)}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        p.published
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {p.published ? "Published" : "Hidden"}
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-right text-xs">
                    <button onClick={() => setDraft({ ...p })} className="mr-3 hover:underline">
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        window.confirm(`Delete ${p.partNumber}?`) && remove.mutate(p.id)
                      }
                      className="text-destructive hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AppShell>
  );
}

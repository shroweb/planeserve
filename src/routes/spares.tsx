// Spare component records and their history (plan item 14).
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app/AppShell";
import { StatusPill, LoadingRows, PageHeader } from "@/components/app/ui";
import { ensureSession } from "@/lib/app.functions";
import {
  addSpareEvent,
  deleteSpare,
  getSpares,
  saveSpare,
  SPARE_STATUSES,
  type SpareRecord,
} from "@/lib/planning.functions";
import { fmtDate } from "@/lib/forecast";

export const Route = createFileRoute("/spares")({
  beforeLoad: async () => {
    const user = await ensureSession().catch(() => {
      throw redirect({ to: "/login" });
    });
    if (user?.isSupplier) throw redirect({ to: "/supplier" });
  },
  component: SparesPage,
});

type Status = (typeof SPARE_STATUSES)[number];
const inputCls =
  "h-9 w-full rounded-sm border border-border bg-background px-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary";
const toneFor = (s: string) =>
  s === "Serviceable"
    ? "green"
    : s === "Unserviceable"
      ? "red"
      : s === "In repair"
        ? "gold"
        : "neutral";

type Draft = {
  id?: string;
  partNumber: string;
  serialNumber: string;
  description: string;
  aircraftType: string;
  location: string;
  status: Status;
  traceDocs: string;
  notes: string;
};
const blank: Draft = {
  partNumber: "",
  serialNumber: "",
  description: "",
  aircraftType: "",
  location: "",
  status: "Serviceable",
  traceDocs: "",
  notes: "",
};

function SparesPage() {
  const qc = useQueryClient();
  const { data: spares = [], isLoading } = useQuery({
    queryKey: ["spares"],
    queryFn: () => getSpares(),
  });
  const [draft, setDraft] = useState<Draft | null>(null);
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["spares"] });
    qc.invalidateQueries({ queryKey: ["pre-positioning"] });
  };

  const save = useMutation({
    mutationFn: (d: Draft) => saveSpare({ data: d }),
    onSuccess: () => {
      toast.success("Component saved.");
      setDraft(null);
      refresh();
    },
    onError: () => toast.error("Could not save component."),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteSpare({ data: { id } }),
    onSuccess: refresh,
  });

  const needle = q.trim().toLowerCase();
  const shown = spares.filter(
    (s) =>
      !needle ||
      [s.partNumber, s.serialNumber, s.description, s.location, s.aircraftType]
        .join(" ")
        .toLowerCase()
        .includes(needle),
  );
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setDraft((d) => (d ? { ...d, [k]: e.target.value } : d));

  return (
    <AppShell>
      <PageHeader
        eyebrow="Operations"
        title="Spare components"
        subtitle={
          <>
            Your spares, where they are, their status and history. Used by{" "}
            <Link to="/pre-positioning" className="underline">
              Pre-positioning
            </Link>
            .
          </>
        }
        actions={
          <>
            <button
              onClick={() => setDraft(blank)}
              className="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Add component
            </button>
          </>
        }
      />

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
            placeholder="Part number"
            className={inputCls}
            value={draft.partNumber}
            onChange={set("partNumber")}
          />
          <input
            placeholder="Serial number"
            className={inputCls}
            value={draft.serialNumber}
            onChange={set("serialNumber")}
          />
          <input
            placeholder="Description"
            className={`${inputCls} sm:col-span-2`}
            value={draft.description}
            onChange={set("description")}
          />
          <input
            placeholder="Aircraft type(s)"
            className={inputCls}
            value={draft.aircraftType}
            onChange={set("aircraftType")}
          />
          <input
            placeholder="Location, e.g. EGKB hangar 3"
            className={inputCls}
            value={draft.location}
            onChange={set("location")}
          />
          <select className={inputCls} value={draft.status} onChange={set("status")}>
            {SPARE_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input
            placeholder="Certificate, e.g. EASA Form 1"
            className={inputCls}
            value={draft.traceDocs}
            onChange={set("traceDocs")}
          />
          <input
            placeholder="Notes"
            className={`${inputCls} sm:col-span-3`}
            value={draft.notes}
            onChange={set("notes")}
          />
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
        placeholder="Search part, serial, location…"
        className={`${inputCls} mt-6 max-w-sm`}
      />

      <div className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
        {isLoading && <LoadingRows rows={4} className="p-5" />}
        {!isLoading && shown.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">
            No components recorded.
          </div>
        )}
        {shown.map((s) => (
          <SpareRow
            key={s.id}
            spare={s}
            open={openId === s.id}
            onToggle={() => setOpenId(openId === s.id ? null : s.id)}
            onEdit={() => setDraft({ ...s, status: s.status as Status })}
            onDelete={() => window.confirm(`Delete ${s.partNumber}?`) && remove.mutate(s.id)}
            onEvent={refresh}
          />
        ))}
      </div>
    </AppShell>
  );
}

function SpareRow({
  spare,
  open,
  onToggle,
  onEdit,
  onDelete,
  onEvent,
}: {
  spare: SpareRecord;
  open: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onEvent: () => void;
}) {
  const [event, setEvent] = useState("");
  const add = useMutation({
    mutationFn: () => addSpareEvent({ data: { componentId: spare.id, event } }),
    onSuccess: () => {
      setEvent("");
      onEvent();
    },
  });
  return (
    <div className="px-4 py-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <button onClick={onToggle} className="min-w-0 flex-1 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-semibold">{spare.partNumber}</span>
            {spare.serialNumber && (
              <span className="font-mono text-xs text-muted-foreground">
                S/N {spare.serialNumber}
              </span>
            )}
            <StatusPill tone={toneFor(spare.status)}>{spare.status}</StatusPill>
          </div>
          <div className="mt-0.5 text-xs text-muted-foreground">
            {[
              spare.description,
              spare.aircraftType,
              spare.location || "No location",
              spare.traceDocs,
            ]
              .filter(Boolean)
              .join(" · ")}
          </div>
        </button>
        <div className="flex shrink-0 gap-2 text-xs">
          <button
            onClick={onToggle}
            className="rounded-sm border border-border px-2.5 py-1 hover:bg-muted"
          >
            History ({spare.events.length})
          </button>
          <button
            onClick={onEdit}
            className="rounded-sm border border-border px-2.5 py-1 hover:bg-muted"
          >
            Edit
          </button>
          <button onClick={onDelete} className="text-muted-foreground hover:text-destructive">
            Delete
          </button>
        </div>
      </div>
      {open && (
        <div className="mt-3 rounded-sm bg-muted/30 p-3">
          {spare.notes && <p className="mb-2 text-xs">{spare.notes}</p>}
          <ul className="space-y-1 text-xs">
            {spare.events.map((e) => (
              <li key={e.id} className="flex gap-3">
                <span className="w-24 shrink-0 text-muted-foreground">{fmtDate(e.occurredAt)}</span>
                <span>
                  {e.event}
                  {e.note && <span className="text-muted-foreground"> · {e.note}</span>}
                </span>
              </li>
            ))}
          </ul>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (event.trim()) add.mutate();
            }}
          >
            <input
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              placeholder="Add history, e.g. Sent for overhaul to …"
              className="h-8 flex-1 rounded-sm border border-border bg-background px-2 text-xs"
            />
            <button className="h-8 rounded-sm border border-border px-3 text-xs hover:bg-muted">
              Add
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

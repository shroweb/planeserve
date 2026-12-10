// Aircraft planning tab: utilisation history (item 5), upcoming maintenance
// requirements (item 4), forecasting (item 7), calendar (item 3) and
// "source parts" from a requirement (item 8).
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StatusPill } from "@/components/app/ui";
import type { AircraftRecord } from "@/lib/app.functions";
import {
  addUtilisation,
  deleteMaintenanceItem,
  deleteUtilisation,
  getAircraftPlanning,
  saveMaintenanceItem,
  setMaintenanceItemStatus,
  UTILISATION_COMPONENTS,
  type MaintenanceItemRecord,
} from "@/lib/planning.functions";
import { dueTone, fmtDate, forecastDue, latestReading, usageRate } from "@/lib/forecast";

const inputCls =
  "h-9 w-full rounded-sm border border-border bg-background px-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary";
type Component = (typeof UTILISATION_COMPONENTS)[number];
const today = () => new Date().toISOString().slice(0, 10);
const num = (v: string) => (v.trim() === "" ? null : Number(v));

export function PlanningTab({ aircraft }: { aircraft: AircraftRecord }) {
  const qc = useQueryClient();
  const key = ["aircraft-planning", aircraft.id];
  const { data, isLoading } = useQuery({
    queryKey: key,
    queryFn: () => getAircraftPlanning({ data: { aircraftId: aircraft.id } }),
  });
  const refresh = () => {
    qc.invalidateQueries({ queryKey: key });
    qc.invalidateQueries({ queryKey: ["fleet-planning"] });
  };

  const components = useMemo(() => {
    const base: Component[] = ["Airframe", "Engine 1"];
    if ((aircraft.numberOfEngines ?? 1) > 1) base.push("Engine 2");
    if (aircraft.apuMakeModel) base.push("APU");
    for (const r of data?.utilisation ?? [])
      if (!base.includes(r.component as Component)) base.push(r.component as Component);
    return base;
  }, [aircraft, data]);

  if (isLoading || !data) return <div className="text-sm text-muted-foreground">Loading…</div>;

  const readings = data.utilisation;
  const open = data.items.filter((i) => i.status !== "Done");
  const done = data.items.filter((i) => i.status === "Done");
  const withForecast = open
    .map((item) => ({ item, f: forecastDue(item, readings) }))
    .sort((a, b) => (+(a.f.date ?? Infinity) || Infinity) - (+(b.f.date ?? Infinity) || Infinity));

  return (
    <div className="space-y-8">
      <p className="rounded-sm border border-border bg-muted/30 px-3 py-2 text-xs leading-5 text-muted-foreground">
        Planning aid only. Your approved maintenance programme and records stay the authority;
        requirements and hours here are entered and confirmed by you or your maintenance
        organisation.
      </p>

      <UtilisationSection
        aircraftId={aircraft.id}
        components={components}
        readings={readings}
        onChange={refresh}
      />

      <section>
        <SectionHead title="Upcoming maintenance" count={open.length} />
        <MaintenanceForm aircraftId={aircraft.id} components={components} onSaved={refresh} />
        <div className="mt-4 divide-y divide-border rounded-sm border border-border">
          {withForecast.length === 0 && (
            <div className="px-4 py-6 text-center text-sm text-muted-foreground">
              No upcoming requirements entered yet.
            </div>
          )}
          {withForecast.map(({ item, f }) => (
            <MaintenanceRow
              key={item.id}
              aircraft={aircraft}
              item={item}
              forecast={f}
              components={components}
              onChange={refresh}
            />
          ))}
        </div>
        {done.length > 0 && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-xs font-medium text-muted-foreground">
              {done.length} completed
            </summary>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {done.map((d) => (
                <li key={d.id}>
                  {d.title} · done {fmtDate(d.completedAt)}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <PlanningCalendar
        entries={withForecast
          .filter((x) => x.f.date)
          .map((x) => ({
            id: x.item.id,
            title: x.item.title,
            date: x.f.date!,
            estimated: x.f.basis !== "date",
          }))}
      />
    </div>
  );
}

function SectionHead({ title, count }: { title: string; count?: number }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </h3>
      {count != null && <StatusPill>{count}</StatusPill>}
    </div>
  );
}

function UtilisationSection({
  aircraftId,
  components,
  readings,
  onChange,
}: {
  aircraftId: string;
  components: Component[];
  readings: { id: string; component: string; recordedOn: string; hours: number; cycles: number | null; note: string }[];
  onChange: () => void;
}) {
  const [form, setForm] = useState({
    component: components[0] as Component,
    recordedOn: today(),
    hours: "",
    cycles: "",
    note: "",
  });
  const add = useMutation({
    mutationFn: () =>
      addUtilisation({
        data: {
          aircraftId,
          component: form.component,
          recordedOn: form.recordedOn,
          hours: Number(form.hours),
          cycles: num(form.cycles),
          note: form.note,
        },
      }),
    onSuccess: () => {
      toast.success("Reading saved.");
      setForm((f) => ({ ...f, hours: "", cycles: "", note: "" }));
      onChange();
    },
    onError: () => toast.error("Could not save reading."),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteUtilisation({ data: { id } }),
    onSuccess: onChange,
  });

  return (
    <section>
      <SectionHead title="Utilisation" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {components.map((c) => {
          const last = latestReading(readings, c);
          const rate = usageRate(readings, c);
          return (
            <div key={c} className="rounded-sm border border-border bg-background p-3">
              <div className="text-xs font-medium text-muted-foreground">{c}</div>
              <div className="mt-1 text-lg font-semibold">
                {last ? `${last.hours.toLocaleString("en-GB")} h` : "—"}
              </div>
              <div className="text-xs text-muted-foreground">
                {last?.cycles != null ? `${last.cycles.toLocaleString("en-GB")} cycles · ` : ""}
                {last ? fmtDate(last.recordedOn) : "No readings"}
              </div>
              {rate && (
                <div className="mt-1 text-xs text-muted-foreground">
                  ≈ {(rate.hoursPerDay * 30).toFixed(1)} h / month
                </div>
              )}
            </div>
          );
        })}
      </div>

      <form
        className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_1fr_1fr_2fr_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          if (form.hours === "") return;
          add.mutate();
        }}
      >
        <select
          className={inputCls}
          value={form.component}
          onChange={(e) => setForm({ ...form, component: e.target.value as Component })}
        >
          {components.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          type="date"
          className={inputCls}
          value={form.recordedOn}
          onChange={(e) => setForm({ ...form, recordedOn: e.target.value })}
        />
        <input
          type="number"
          step="0.1"
          min="0"
          required
          placeholder="Total hours"
          className={inputCls}
          value={form.hours}
          onChange={(e) => setForm({ ...form, hours: e.target.value })}
        />
        <input
          type="number"
          min="0"
          placeholder="Total cycles"
          className={inputCls}
          value={form.cycles}
          onChange={(e) => setForm({ ...form, cycles: e.target.value })}
        />
        <input
          placeholder="Note (optional)"
          className={inputCls}
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        />
        <button
          disabled={add.isPending}
          className="h-9 rounded-sm bg-primary px-3 text-xs font-semibold text-primary-foreground disabled:opacity-60"
        >
          Add reading
        </button>
      </form>

      {readings.length > 0 && (
        <details className="mt-3">
          <summary className="cursor-pointer text-xs font-medium text-muted-foreground">
            History ({readings.length} readings)
          </summary>
          <table className="mt-2 w-full text-xs">
            <thead>
              <tr className="text-left text-muted-foreground">
                <th className="py-1 font-medium">Date</th>
                <th className="py-1 font-medium">Component</th>
                <th className="py-1 font-medium">Hours</th>
                <th className="py-1 font-medium">Cycles</th>
                <th className="py-1 font-medium">Note</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {[...readings].reverse().map((r) => (
                <tr key={r.id} className="border-t border-border">
                  <td className="py-1.5">{fmtDate(r.recordedOn)}</td>
                  <td>{r.component}</td>
                  <td>{r.hours.toLocaleString("en-GB")}</td>
                  <td>{r.cycles ?? "—"}</td>
                  <td className="text-muted-foreground">{r.note}</td>
                  <td className="text-right">
                    <button
                      type="button"
                      onClick={() => remove.mutate(r.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </section>
  );
}

type MxForm = {
  title: string;
  component: Component;
  ataChapter: string;
  partNumber: string;
  dueDate: string;
  dueHours: string;
  dueCycles: string;
  notes: string;
};

const emptyMx = (component: Component): MxForm => ({
  title: "",
  component,
  ataChapter: "",
  partNumber: "",
  dueDate: "",
  dueHours: "",
  dueCycles: "",
  notes: "",
});

function MaintenanceForm({
  aircraftId,
  components,
  initial,
  onSaved,
  onCancel,
}: {
  aircraftId: string;
  components: Component[];
  initial?: MaintenanceItemRecord;
  onSaved: () => void;
  onCancel?: () => void;
}) {
  const [open, setOpen] = useState(!!initial);
  const [f, setF] = useState<MxForm>(
    initial
      ? {
          title: initial.title,
          component: initial.component as Component,
          ataChapter: initial.ataChapter,
          partNumber: initial.partNumber,
          dueDate: initial.dueDate?.slice(0, 10) ?? "",
          dueHours: initial.dueHours?.toString() ?? "",
          dueCycles: initial.dueCycles?.toString() ?? "",
          notes: initial.notes,
        }
      : emptyMx(components[0]),
  );
  const save = useMutation({
    mutationFn: () =>
      saveMaintenanceItem({
        data: {
          id: initial?.id,
          aircraftId,
          title: f.title,
          component: f.component,
          ataChapter: f.ataChapter,
          partNumber: f.partNumber,
          dueDate: f.dueDate || null,
          dueHours: num(f.dueHours),
          dueCycles: num(f.dueCycles),
          notes: f.notes,
        },
      }),
    onSuccess: () => {
      toast.success(initial ? "Requirement updated." : "Requirement added.");
      if (!initial) {
        setF(emptyMx(components[0]));
        setOpen(false);
      }
      onSaved();
      onCancel?.();
    },
    onError: () => toast.error("Could not save requirement."),
  });

  if (!open)
    return (
      <button
        onClick={() => setOpen(true)}
        className="rounded-sm border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
      >
        + Add requirement
      </button>
    );

  const set = (k: keyof MxForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });

  return (
    <form
      className="grid gap-2 rounded-sm border border-border bg-muted/20 p-3 sm:grid-cols-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!f.dueDate && !f.dueHours && !f.dueCycles) {
          toast.error("Enter a due date, due hours or due cycles.");
          return;
        }
        save.mutate();
      }}
    >
      <input
        required
        placeholder="Requirement, e.g. 600 h inspection"
        className={`${inputCls} sm:col-span-2`}
        value={f.title}
        onChange={set("title")}
      />
      <select className={inputCls} value={f.component} onChange={set("component")}>
        {components.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input placeholder="ATA chapter" className={inputCls} value={f.ataChapter} onChange={set("ataChapter")} />
      <label className="text-xs text-muted-foreground">
        Due date
        <input type="date" className={inputCls} value={f.dueDate} onChange={set("dueDate")} />
      </label>
      <label className="text-xs text-muted-foreground">
        Due at hours
        <input type="number" step="0.1" min="0" className={inputCls} value={f.dueHours} onChange={set("dueHours")} />
      </label>
      <label className="text-xs text-muted-foreground">
        Due at cycles
        <input type="number" min="0" className={inputCls} value={f.dueCycles} onChange={set("dueCycles")} />
      </label>
      <label className="text-xs text-muted-foreground">
        Part number (if parts needed)
        <input className={inputCls} value={f.partNumber} onChange={set("partNumber")} />
      </label>
      <input
        placeholder="Notes"
        className={`${inputCls} sm:col-span-3`}
        value={f.notes}
        onChange={set("notes")}
      />
      <div className="flex gap-2">
        <button
          disabled={save.isPending}
          className="h-9 flex-1 rounded-sm bg-primary px-3 text-xs font-semibold text-primary-foreground disabled:opacity-60"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => (onCancel ? onCancel() : setOpen(false))}
          className="h-9 rounded-sm border border-border px-3 text-xs"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function MaintenanceRow({
  aircraft,
  item,
  forecast,
  components,
  onChange,
}: {
  aircraft: AircraftRecord;
  item: MaintenanceItemRecord;
  forecast: ReturnType<typeof forecastDue>;
  components: Component[];
  onChange: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const status = useMutation({
    mutationFn: () => setMaintenanceItemStatus({ data: { id: item.id, done: true } }),
    onSuccess: () => {
      toast.success("Marked as done.");
      onChange();
    },
  });
  const remove = useMutation({
    mutationFn: () => deleteMaintenanceItem({ data: { id: item.id } }),
    onSuccess: onChange,
  });
  const overLimit =
    (forecast.hoursLeft != null && forecast.hoursLeft < 0) ||
    (forecast.cyclesLeft != null && forecast.cyclesLeft < 0);
  const tone = dueTone(forecast.date, overLimit);

  if (editing)
    return (
      <div className="p-3">
        <MaintenanceForm
          aircraftId={aircraft.id}
          components={components}
          initial={item}
          onSaved={onChange}
          onCancel={() => setEditing(false)}
        />
      </div>
    );

  const limits = [
    item.dueDate && `by ${fmtDate(item.dueDate)}`,
    item.dueHours != null && `at ${item.dueHours.toLocaleString("en-GB")} h`,
    item.dueCycles != null && `at ${item.dueCycles.toLocaleString("en-GB")} cycles`,
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium">{item.title}</span>
          <StatusPill tone={tone}>
            {overLimit || (forecast.date && +forecast.date < Date.now())
              ? "Overdue"
              : forecast.date
                ? `${forecast.basis === "date" ? "Due" : "Est."} ${fmtDate(forecast.date)}`
                : "Needs hours entered"}
          </StatusPill>
        </div>
        <div className="mt-0.5 text-xs text-muted-foreground">
          {item.component}
          {item.ataChapter && ` · ATA ${item.ataChapter}`} · due {limits.join(" or ")}
          {forecast.hoursLeft != null && ` · ${forecast.hoursLeft.toFixed(1)} h left`}
          {forecast.cyclesLeft != null && ` · ${forecast.cyclesLeft} cycles left`}
          {item.partNumber && ` · PN ${item.partNumber}`}
        </div>
        {item.notes && <div className="mt-0.5 text-xs text-muted-foreground">{item.notes}</div>}
      </div>
      <div className="flex shrink-0 flex-wrap gap-1.5 text-xs">
        {item.sourcingRequestId ? (
          <Link
            to="/aog/$id"
            params={{ id: item.sourcingRequestId }}
            className="rounded-sm border border-border px-2.5 py-1 font-medium hover:bg-muted"
          >
            View sourcing
          </Link>
        ) : (
          <Link
            to="/submit-aog"
            search={{
              aircraftId: aircraft.id,
              maintenanceItemId: item.id,
              partNumber: item.partNumber || undefined,
              description: `Planned maintenance: ${item.title}${
                forecast.date ? ` (due ${fmtDate(forecast.date)})` : ""
              }`,
            }}
            className="rounded-sm bg-primary px-2.5 py-1 font-semibold text-primary-foreground"
          >
            Source parts
          </Link>
        )}
        <button
          onClick={() => status.mutate()}
          className="rounded-sm border border-border px-2.5 py-1 hover:bg-muted"
        >
          Done
        </button>
        <button
          onClick={() => setEditing(true)}
          className="rounded-sm border border-border px-2.5 py-1 hover:bg-muted"
        >
          Edit
        </button>
        <button
          onClick={() => {
            if (window.confirm(`Delete "${item.title}"?`)) remove.mutate();
          }}
          className="px-1.5 py-1 text-muted-foreground hover:text-destructive"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function PlanningCalendar({
  entries,
}: {
  entries: { id: string; title: string; date: Date; estimated: boolean }[];
}) {
  const [offset, setOffset] = useState(0);
  const now = new Date();
  const month = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const startPad = (month.getDay() + 6) % 7; // Monday first
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((startPad + daysInMonth) / 7) * 7 }, (_, i) => {
    const day = i - startPad + 1;
    return day >= 1 && day <= daysInMonth ? day : null;
  });
  const byDay = new Map<number, typeof entries>();
  for (const e of entries) {
    if (e.date.getFullYear() === month.getFullYear() && e.date.getMonth() === month.getMonth()) {
      const d = e.date.getDate();
      byDay.set(d, [...(byDay.get(d) ?? []), e]);
    }
  }
  const isToday = (d: number) => offset === 0 && d === now.getDate();

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Maintenance calendar
        </h3>
        <div className="flex items-center gap-2 text-sm">
          <button onClick={() => setOffset(offset - 1)} className="rounded-sm p-1 hover:bg-muted" aria-label="Previous month">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="w-32 text-center font-medium">
            {month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
          </span>
          <button onClick={() => setOffset(offset + 1)} className="rounded-sm p-1 hover:bg-muted" aria-label="Next month">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 overflow-hidden rounded-sm border border-border text-xs">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} className="border-b border-border bg-muted/30 px-2 py-1.5 font-medium text-muted-foreground">
            {d}
          </div>
        ))}
        {cells.map((d, i) => (
          <div
            key={i}
            className={`min-h-20 border-b border-r border-border p-1.5 [&:nth-child(7n)]:border-r-0 ${
              d ? "" : "bg-muted/20"
            }`}
          >
            {d && (
              <>
                <div className={isToday(d) ? "font-bold text-primary" : "text-muted-foreground"}>{d}</div>
                {(byDay.get(d) ?? []).map((e) => (
                  <div
                    key={e.id}
                    title={e.estimated ? "Estimated from utilisation" : "Due date"}
                    className={`mt-1 truncate rounded-sm px-1 py-0.5 ${
                      e.estimated ? "border border-dashed border-accent/50 bg-accent/5" : "bg-accent/15"
                    }`}
                  >
                    {e.title}
                  </div>
                ))}
              </>
            )}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Solid: fixed due date. Dashed: estimated from the hours or cycles you have entered.
      </p>
    </section>
  );
}

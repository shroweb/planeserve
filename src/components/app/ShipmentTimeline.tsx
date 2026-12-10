// Shipment and customs timeline for a case (plan item 19). The desk adds
// steps; the customer sees the same timeline read-only.
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  addShipmentEvent,
  deleteShipmentEvent,
  getShipmentEvents,
  SHIPMENT_STAGES,
} from "@/lib/planning.functions";

type Stage = (typeof SHIPMENT_STAGES)[number];
const nowLocal = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

export function ShipmentTimeline({
  requestId,
  editable = false,
  hideWhenEmpty = false,
}: {
  requestId: string;
  editable?: boolean;
  hideWhenEmpty?: boolean;
}) {
  const qc = useQueryClient();
  const key = ["shipment-events", requestId];
  const { data: events = [] } = useQuery({
    queryKey: key,
    queryFn: () => getShipmentEvents({ data: { requestId } }),
  });
  const [form, setForm] = useState({
    stage: SHIPMENT_STAGES[0] as Stage,
    location: "",
    note: "",
    occurredAt: nowLocal(),
  });
  const add = useMutation({
    mutationFn: () =>
      addShipmentEvent({
        data: { requestId, ...form, occurredAt: new Date(form.occurredAt).toISOString() },
      }),
    onSuccess: () => {
      toast.success("Shipment step added. The customer has been notified.");
      setForm({ ...form, location: "", note: "", occurredAt: nowLocal() });
      qc.invalidateQueries({ queryKey: key });
    },
    onError: () => toast.error("Could not add step."),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteShipmentEvent({ data: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  if (hideWhenEmpty && events.length === 0) return null;
  const problem = (s: string) => s === "Held at customs" || s === "Delay / exception";

  return (
    <div>
      {events.length === 0 ? (
        <p className="text-xs text-muted-foreground">No shipment steps recorded yet.</p>
      ) : (
        <ol className="space-y-3 border-l border-border pl-5">
          {events.map((e, i) => (
            <li key={e.id} className="relative">
              <span
                className={`absolute -left-[1.4rem] top-1 h-2.5 w-2.5 rounded-full border-2 border-card ${
                  problem(e.stage)
                    ? "bg-destructive"
                    : i === events.length - 1
                      ? "bg-accent"
                      : "bg-muted-foreground/50"
                }`}
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className={`text-sm font-medium ${problem(e.stage) ? "text-destructive" : ""}`}>
                    {e.stage}
                    {e.location && <span className="font-normal text-muted-foreground"> · {e.location}</span>}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {new Date(e.occurredAt).toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  {e.note && <div className="text-xs text-muted-foreground">{e.note}</div>}
                </div>
                {editable && (
                  <button
                    onClick={() => remove.mutate(e.id)}
                    className="text-[11px] text-muted-foreground hover:text-destructive"
                  >
                    Remove
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {editable && (
        <form
          className="mt-4 grid gap-2 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            add.mutate();
          }}
        >
          <select
            value={form.stage}
            onChange={(e) => setForm({ ...form, stage: e.target.value as Stage })}
            className="h-9 rounded-sm border border-border bg-background px-2 text-sm"
          >
            {SHIPMENT_STAGES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input
            type="datetime-local"
            value={form.occurredAt}
            onChange={(e) => setForm({ ...form, occurredAt: e.target.value })}
            className="h-9 rounded-sm border border-border bg-background px-2 text-sm"
          />
          <input
            placeholder="Location, e.g. LHR customs"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="h-9 rounded-sm border border-border bg-background px-2 text-sm"
          />
          <input
            placeholder="Note for the customer"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            className="h-9 rounded-sm border border-border bg-background px-2 text-sm"
          />
          <button
            disabled={add.isPending}
            className="h-9 rounded-sm bg-accent px-4 text-sm font-semibold text-accent-foreground disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
          >
            Add shipment step
          </button>
        </form>
      )}
    </div>
  );
}

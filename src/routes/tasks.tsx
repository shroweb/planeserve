// Team tasks with owners, deadlines and next actions (plan item 11).
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app/AppShell";
import { StatusPill, PageLoading, PageHeader } from "@/components/app/ui";
import { ensureSession } from "@/lib/app.functions";
import {
  deleteTask,
  getTasks,
  saveTask,
  TASK_STATUSES,
  type TaskRecord,
} from "@/lib/planning.functions";
import { fmtDate } from "@/lib/forecast";

export const Route = createFileRoute("/tasks")({
  beforeLoad: async () => {
    const user = await ensureSession().catch(() => {
      throw redirect({ to: "/login" });
    });
    if (user?.isSupplier) throw redirect({ to: "/supplier" });
  },
  component: TasksPage,
});

type Status = (typeof TASK_STATUSES)[number];
const inputCls =
  "h-9 w-full rounded-sm border border-border bg-background px-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary";

type Draft = {
  id?: string;
  title: string;
  assignee: string;
  nextAction: string;
  dueDate: string;
  status: Status;
  aircraftId: string;
  requestId: string;
};
const blank = (assignee = ""): Draft => ({
  title: "",
  assignee,
  nextAction: "",
  dueDate: "",
  status: "To do",
  aircraftId: "",
  requestId: "",
});

function TasksPage() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["tasks"], queryFn: () => getTasks() });
  const [draft, setDraft] = useState<Draft | null>(null);
  const [who, setWho] = useState("Everyone");
  const [showDone, setShowDone] = useState(false);

  const save = useMutation({
    mutationFn: (d: Draft) =>
      saveTask({
        data: {
          ...d,
          dueDate: d.dueDate || null,
          aircraftId: d.aircraftId || null,
          requestId: d.requestId || null,
        },
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      setDraft(null);
    },
    onError: () => toast.error("Could not save task."),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteTask({ data: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });

  if (!data)
    return (
      <AppShell>
        <PageLoading />
      </AppShell>
    );

  const reg = (id: string | null) => data.aircraft.find((a) => a.id === id)?.registration;
  const filtered = data.tasks.filter(
    (t) => (who === "Everyone" || t.assignee === who) && (showDone || t.status !== "Done"),
  );
  const sorted = [...filtered].sort(
    (a, b) =>
      Number(a.status === "Done") - Number(b.status === "Done") ||
      (a.dueDate ? +new Date(a.dueDate) : Infinity) - (b.dueDate ? +new Date(b.dueDate) : Infinity),
  );
  const overdue = data.tasks.filter(
    (t) => t.status !== "Done" && t.dueDate && new Date(t.dueDate) < new Date(),
  ).length;

  const toDraft = (t: TaskRecord): Draft => ({
    id: t.id,
    title: t.title,
    assignee: t.assignee,
    nextAction: t.nextAction,
    dueDate: t.dueDate?.slice(0, 10) ?? "",
    status: t.status as Status,
    aircraftId: t.aircraftId ?? "",
    requestId: t.requestId ?? "",
  });

  return (
    <AppShell>
      <PageHeader
        eyebrow="Operations"
        title="Team tasks"
        subtitle={
          <>
            Who is doing what, by when, and the next step.
            {overdue > 0 && (
              <span className="ml-1 font-medium text-destructive">{overdue} overdue.</span>
            )}
          </>
        }
        actions={
          <>
            <button
              onClick={() => setDraft(blank(data.me))}
              className="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              New task
            </button>
          </>
        }
      />

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        {["Everyone", ...data.people].map((p) => (
          <button
            key={p}
            onClick={() => setWho(p)}
            className={`rounded-sm border px-3 py-1.5 font-medium ${
              who === p ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
            }`}
          >
            {p}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-1.5 text-muted-foreground">
          <input
            type="checkbox"
            checked={showDone}
            onChange={(e) => setShowDone(e.target.checked)}
          />
          Show done
        </label>
      </div>

      {draft && (
        <form
          className="mt-4 grid gap-2 rounded-md border border-border bg-card p-4 sm:grid-cols-4"
          onSubmit={(e) => {
            e.preventDefault();
            save.mutate(draft);
          }}
        >
          <input
            required
            autoFocus
            placeholder="Task"
            className={`${inputCls} sm:col-span-2`}
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
          <select
            className={inputCls}
            value={draft.assignee}
            onChange={(e) => setDraft({ ...draft, assignee: e.target.value })}
          >
            <option value="">Unassigned</option>
            {data.people.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <input
            type="date"
            className={inputCls}
            value={draft.dueDate}
            onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
          />
          <input
            placeholder="Next action"
            className={`${inputCls} sm:col-span-2`}
            value={draft.nextAction}
            onChange={(e) => setDraft({ ...draft, nextAction: e.target.value })}
          />
          <select
            className={inputCls}
            value={draft.aircraftId}
            onChange={(e) => setDraft({ ...draft, aircraftId: e.target.value })}
          >
            <option value="">No aircraft</option>
            {data.aircraft.map((a) => (
              <option key={a.id} value={a.id}>
                {a.registration}
              </option>
            ))}
          </select>
          <select
            className={inputCls}
            value={draft.requestId}
            onChange={(e) => setDraft({ ...draft, requestId: e.target.value })}
          >
            <option value="">No case</option>
            {data.cases.map((c) => (
              <option key={c.id} value={c.id}>
                {c.registration} · {c.affectedSystem}
              </option>
            ))}
          </select>
          <select
            className={inputCls}
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value as Status })}
          >
            {TASK_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <div className="flex gap-2 sm:col-span-3 sm:justify-end">
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="h-9 rounded-sm border border-border px-4 text-xs"
            >
              Cancel
            </button>
            <button
              disabled={save.isPending}
              className="h-9 rounded-sm bg-primary px-4 text-xs font-semibold text-primary-foreground disabled:opacity-60"
            >
              Save task
            </button>
          </div>
        </form>
      )}

      <div className="mt-4 divide-y divide-border rounded-md border border-border bg-card">
        {sorted.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">No tasks.</div>
        )}
        {sorted.map((t) => {
          const late = t.status !== "Done" && t.dueDate && new Date(t.dueDate) < new Date();
          return (
            <div key={t.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
              <input
                type="checkbox"
                aria-label="Done"
                checked={t.status === "Done"}
                onChange={(e) =>
                  save.mutate({ ...toDraft(t), status: e.target.checked ? "Done" : "To do" })
                }
                className="h-4 w-4 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm font-medium ${t.status === "Done" ? "line-through text-muted-foreground" : ""}`}
                >
                  {t.title}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  {t.nextAction && <>Next: {t.nextAction} · </>}
                  {t.assignee || "Unassigned"}
                  {reg(t.aircraftId) && ` · ${reg(t.aircraftId)}`}
                  {t.requestId && (
                    <>
                      {" · "}
                      <Link to="/aog/$id" params={{ id: t.requestId }} className="underline">
                        case
                      </Link>
                    </>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-xs">
                {t.status === "In progress" && <StatusPill tone="blue">In progress</StatusPill>}
                {t.dueDate && (
                  <StatusPill tone={late ? "red" : "neutral"}>
                    {late ? "Overdue · " : "Due "}
                    {fmtDate(t.dueDate)}
                  </StatusPill>
                )}
                <button
                  onClick={() => setDraft(toDraft(t))}
                  className="rounded-sm border border-border px-2.5 py-1 hover:bg-muted"
                >
                  Edit
                </button>
                <button
                  onClick={() => window.confirm("Delete this task?") && remove.mutate(t.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}

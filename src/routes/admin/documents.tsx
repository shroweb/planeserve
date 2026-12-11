// Admin document review queue (plan items 9 and 10).
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app/AppShell";
import { StatusPill, LoadingRows, PageHeader } from "@/components/app/ui";
import { ensureAdminSession } from "@/lib/app.functions";
import {
  DOCUMENT_REVIEW_STAGES,
  getDocumentReviewQueue,
  setDocumentReview,
} from "@/lib/planning.functions";
import { fmtDate } from "@/lib/forecast";

export const Route = createFileRoute("/admin/documents")({
  beforeLoad: async () => {
    try {
      await ensureAdminSession();
    } catch {
      throw redirect({ to: "/login" });
    }
  },
  component: AdminDocuments,
});

type Stage = (typeof DOCUMENT_REVIEW_STAGES)[number];
const FILTERS = ["Needs review", "Customer action needed", "Expiring", "All"] as const;

function AdminDocuments() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Needs review");
  const { data: docs = [], isLoading } = useQuery({
    queryKey: ["admin-documents"],
    queryFn: () => getDocumentReviewQueue(),
  });
  const save = useMutation({
    mutationFn: (input: { id: string; reviewStatus: Stage; reviewNote: string }) =>
      setDocumentReview({ data: input }),
    onSuccess: () => {
      toast.success("Review updated.");
      qc.invalidateQueries({ queryKey: ["admin-documents"] });
    },
    onError: () => toast.error("Could not update review."),
  });

  const daysLeft = (d: string | null) =>
    d ? Math.ceil((new Date(d).getTime() - Date.now()) / 86400000) : null;
  const shown = docs.filter((d) => {
    if (filter === "Needs review")
      return d.reviewStatus === "Received" || d.reviewStatus === "Being checked";
    if (filter === "Customer action needed") return d.reviewStatus === "Customer action needed";
    if (filter === "Expiring") {
      const n = daysLeft(d.expiresAt);
      return n != null && n <= 60;
    }
    return true;
  });
  const count = (f: (typeof FILTERS)[number]) =>
    docs.filter((d) =>
      f === "Needs review"
        ? d.reviewStatus === "Received" || d.reviewStatus === "Being checked"
        : f === "Customer action needed"
          ? d.reviewStatus === "Customer action needed"
          : f === "Expiring"
            ? (daysLeft(d.expiresAt) ?? 999) <= 60
            : true,
    ).length;

  return (
    <AppShell variant="admin">
      <PageHeader
        eyebrow="Ops desk"
        title="Document review"
        subtitle='Check customer aircraft documents and track expiry dates. Setting "Customer action needed" notifies the customer with your note.'
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-sm border px-3 py-1.5 text-xs font-medium ${
              filter === f ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
            }`}
          >
            {f} ({count(f)})
          </button>
        ))}
      </div>

      <div className="mt-4 divide-y divide-border rounded-md border border-border bg-card">
        {isLoading && <LoadingRows rows={4} className="p-5" />}
        {!isLoading && shown.length === 0 && (
          <div className="p-6 text-center text-sm text-muted-foreground">Nothing here.</div>
        )}
        {shown.map((d) => (
          <DocRow key={d.id} doc={d} daysLeft={daysLeft(d.expiresAt)} onSave={save.mutate} />
        ))}
      </div>
    </AppShell>
  );
}

function DocRow({
  doc,
  daysLeft,
  onSave,
}: {
  doc: Awaited<ReturnType<typeof getDocumentReviewQueue>>[number];
  daysLeft: number | null;
  onSave: (input: { id: string; reviewStatus: Stage; reviewNote: string }) => void;
}) {
  const [stage, setStage] = useState<Stage>(doc.reviewStatus as Stage);
  const [note, setNote] = useState(doc.reviewNote);
  const changed = stage !== doc.reviewStatus || note !== doc.reviewNote;
  return (
    <div className="grid gap-3 p-4 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-semibold">{doc.registration}</span>
          <span className="text-sm">{doc.documentType}</span>
          {daysLeft != null && daysLeft <= 60 && (
            <StatusPill tone={daysLeft <= 14 ? "red" : "gold"}>
              {daysLeft < 0 ? "Expired" : `Expires in ${daysLeft} d`}
            </StatusPill>
          )}
        </div>
        <div className="mt-0.5 truncate text-xs text-muted-foreground">
          {doc.storageKey ? (
            <a
              href={`/api/files/${doc.storageKey}`}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              {doc.fileName}
            </a>
          ) : (
            doc.fileName
          )}{" "}
          · uploaded {fmtDate(doc.createdAt)}
          {doc.expiresAt && ` · expires ${fmtDate(doc.expiresAt)}`}
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-[180px_1fr]">
        <select
          value={stage}
          onChange={(e) => setStage(e.target.value as Stage)}
          className="h-9 rounded-sm border border-border bg-background px-2 text-sm"
        >
          {DOCUMENT_REVIEW_STAGES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note to customer (optional)"
          className="h-9 rounded-sm border border-border bg-background px-2 text-sm"
        />
      </div>
      <button
        disabled={!changed}
        onClick={() => onSave({ id: doc.id, reviewStatus: stage, reviewNote: note })}
        className="h-9 rounded-sm bg-primary px-4 text-xs font-semibold text-primary-foreground disabled:opacity-40"
      >
        Save
      </button>
    </div>
  );
}

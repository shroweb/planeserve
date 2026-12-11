import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app/AppShell";
import {
  StatCard,
  StatusPill,
  BarMeter,
  statusTone,
  DashboardHero,
  HeroMetric,
  Panel,
  PageLoading,
} from "@/components/app/ui";
import { ensureSession, getDashboardData, type AogRecord } from "@/lib/app.functions";
import {
  AogIcon,
  ArrowRightIcon,
  AircraftIcon,
  CoverIcon,
  FleetIcon,
  GaugeIcon,
  LiveIcon,
} from "@/components/app/PlaneServeIcons";
import {
  Bar,
  BarChart,
  Cell,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const Route = createFileRoute("/dashboard")({
  beforeLoad: async () => {
    const user = await ensureSession().catch(() => {
      throw redirect({ to: "/login" });
    });
    if (user?.isAdmin) {
      throw redirect({ to: "/admin" });
    } else if (user?.isSupplier) {
      throw redirect({ to: "/supplier" });
    }
  },
  component: Dashboard,
});

const ACTIVE = (s: string) => !["Resolved", "Cancelled"].includes(s);

function Dashboard() {
  const { data, error, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["dashboard"],
    queryFn: () => getDashboardData(),
  });

  if (!data && isLoading)
    return (
      <AppShell>
        <PageLoading />
      </AppShell>
    );

  if (!data) {
    return (
      <AppShell>
        <div className="max-w-xl rounded-lg border border-border bg-card p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Dashboard unavailable
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            We couldn't load your dashboard.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            This usually means the live database or server environment needs attention. Try again
            now, or sign in again if your session has expired.
          </p>
          {error && (
            <p className="mt-3 rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs text-destructive">
              {error instanceof Error ? error.message : "Dashboard request failed."}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent/90 disabled:opacity-60"
              disabled={isFetching}
            >
              {isFetching ? "Trying again..." : "Try again"}
            </button>
            <Link
              to="/login"
              className="rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
            >
              Sign in again
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const { user, aircraft, requests, eventsByRequest, medianFirstResponseMins } = data;
  const activeCases = requests.filter((r) => ACTIVE(r.status));
  const verified = aircraft.filter((a) => a.verificationStatus === "Verified");
  const pending = aircraft.filter((a) => a.verificationStatus === "Pending");
  const grounded = activeCases.filter((r) => r.urgency === "Aircraft grounded");

  // Pick the case to feature: a grounded one first, else highest priority active.
  const featured =
    grounded[0] ?? [...activeCases].sort((a, b) => b.priorityScore - a.priorityScore)[0] ?? null;

  const coverLabel =
    aircraft.length === 0
      ? "None"
      : verified.length > 0 && pending.length === 0
        ? "Active"
        : verified.length > 0
          ? "Partial"
          : "Pending";

  const now = new Date();
  const greeting =
    now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening";
  const dateLine = now
    .toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "short",
    })
    .toUpperCase();
  const timeLine = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

  return (
    <AppShell>
      <DashboardHero
        eyebrow={
          <>
            <span>
              {dateLine} · {timeLine}
            </span>
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[9px] tracking-[0.2em] text-white/70">
              Owner / operator
            </span>
          </>
        }
        title={`${greeting}, ${user?.name?.split(" ")[0] ?? "there"}.`}
        subtitle={
          grounded.length > 0
            ? "The desk is working your grounded aircraft right now."
            : activeCases.length > 0
              ? "Your open cases are moving. Here's where everything stands."
              : "All quiet. Your fleet is covered around the clock."
        }
        actions={
          <Link
            to={aircraft.length > 0 ? "/submit-aog" : "/enrol"}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[oklch(0.17_0.045_245)] shadow-sm transition hover:bg-white/90"
          >
            {aircraft.length > 0 ? "Submit AOG" : "Enrol aircraft"}
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        }
      >
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <HeroMetric
            label="Grounded"
            value={String(grounded.length)}
            tone={grounded.length > 0 ? "alert" : "ok"}
          />
          <HeroMetric label="Open cases" value={String(activeCases.length)} />
          <HeroMetric label="Aircraft" value={String(aircraft.length)} />
          <HeroMetric
            label="Cover"
            value={coverLabel}
            tone={coverLabel === "Active" ? "ok" : undefined}
          />
        </div>
      </DashboardHero>

      {/* Grounded / action alert */}
      {grounded.length > 0 && (
        <div className="mt-6 rounded-xl border border-destructive/25 bg-gradient-to-r from-destructive/[0.08] to-destructive/[0.02] px-4 py-4 shadow-sm sm:px-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-destructive text-white">
              <AogIcon className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-destructive">
                {grounded.length === 1
                  ? `${grounded[0].registration} is grounded at ${grounded[0].location || "—"} — ${grounded[0].affectedSystem}`
                  : `${grounded.length} aircraft AOG — highest priority: ${grounded[0].registration} at ${grounded[0].location || "—"}`}
              </div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Case {grounded[0].id.slice(-8).toUpperCase()} · priority {grounded[0].priorityScore}{" "}
                · the desk is handling sourcing
                {grounded.length > 1 ? ` · ${grounded.length - 1} more active` : ""}.
              </div>
            </div>
            <Link
              to="/aog/$id"
              params={{ id: grounded[0].id }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-destructive px-4 py-2 text-sm font-semibold text-white hover:bg-destructive/90"
            >
              Open case <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          {grounded.length > 1 && (
            <div className="mt-4 grid gap-2 border-t border-destructive/15 pt-3 sm:grid-cols-2">
              {grounded.slice(0, 4).map((r) => (
                <Link
                  key={r.id}
                  to="/aog/$id"
                  params={{ id: r.id }}
                  className="flex items-center justify-between gap-3 rounded-sm border border-destructive/15 bg-white/70 px-3 py-2 text-xs hover:bg-white"
                >
                  <span className="min-w-0 truncate font-semibold text-destructive">
                    {r.registration} · {r.location || "Location TBC"}
                  </span>
                  <span className="shrink-0 text-muted-foreground">Priority {r.priorityScore}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active cases" value={String(activeCases.length)} icon={LiveIcon} />
        <StatCard
          label="Aircraft enrolled"
          value={String(aircraft.length)}
          icon={FleetIcon}
          hint={`${verified.length} verified`}
        />
        <StatCard
          label="Median first response"
          value={medianFirstResponseMins != null ? `${medianFirstResponseMins} min` : "—"}
          tone="blue"
          icon={GaugeIcon}
        />
        <StatCard
          label="Cover"
          value={coverLabel}
          tone={coverLabel === "Active" ? "green" : coverLabel === "Pending" ? "gold" : "default"}
          icon={CoverIcon}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Active AOG live timeline */}
        <Panel
          title="Active AOG · Live"
          action={featured && <StatusPill tone="gold">Updating</StatusPill>}
        >
          <div className="p-5">
            {featured ? (
              <CaseTimeline request={featured} events={eventsByRequest[featured.id] ?? []} />
            ) : (
              <div className="rounded-md border border-dashed border-border bg-muted/20 p-8 text-center">
                <AircraftIcon className="mx-auto h-8 w-8 text-muted-foreground" strokeWidth={1.5} />
                <div className="mt-3 text-sm font-semibold">No active AOG cases</div>
                <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
                  When an aircraft is grounded or dispatch is affected, submit a request and the
                  desk starts sourcing immediately.
                </p>
                {aircraft.length > 0 && (
                  <Link
                    to="/submit-aog"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground underline"
                  >
                    Submit AOG request <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </Panel>

        <Panel
          title="Fleet status"
          action={
            <Link
              to="/aircraft"
              className="text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              {aircraft.length} enrolled →
            </Link>
          }
        >
          <div className="divide-y divide-border">
            {aircraft.map((a) => {
              const ac = activeCases.find((r) => r.aircraftId === a.id);
              const op = ac
                ? ac.urgency === "Aircraft grounded"
                  ? { tone: "red" as const, label: "Grounded" }
                  : { tone: "blue" as const, label: "Sourcing" }
                : { tone: "green" as const, label: "Operational" };
              return (
                <div
                  key={a.id}
                  className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-muted/30"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.24_0.05_245)] to-[oklch(0.15_0.04_245)] text-[oklch(0.88_0.02_245)] shadow-sm">
                    <AircraftIcon className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-semibold">{a.registration}</span>
                      <StatusPill tone={statusTone(a.verificationStatus)}>
                        {a.verificationStatus}
                      </StatusPill>
                    </div>
                    <div className="mt-0.5 truncate text-xs text-muted-foreground">
                      {a.makeModel} · {a.baseAirport || "—"}
                    </div>
                  </div>
                  <StatusPill tone={op.tone}>{op.label}</StatusPill>
                </div>
              );
            })}
            {aircraft.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-muted-foreground">
                No aircraft enrolled.{" "}
                <Link to="/enrol" className="text-foreground underline">
                  Enrol one
                </Link>
                .
              </div>
            )}
          </div>
        </Panel>
      </div>

      {requests.length > 0 && (
        <CaseActivity requests={requests} eventsByRequest={eventsByRequest} />
      )}
    </AppShell>
  );
}

function CaseActivity({
  requests,
  eventsByRequest,
}: {
  requests: AogRecord[];
  eventsByRequest: Record<string, { status: string; note: string; at: string }[]>;
}) {
  // Last six calendar months, oldest first.
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return {
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleDateString("en-GB", { month: "short" }),
      cases: 0,
    };
  });
  for (const r of requests) {
    const d = new Date(r.createdAt);
    const m = months.find((x) => x.key === `${d.getFullYear()}-${d.getMonth()}`);
    if (m) m.cases += 1;
  }

  // Time to resolve: submitted → first "Resolved" status event.
  const hours: number[] = [];
  for (const r of requests) {
    const done = (eventsByRequest[r.id] ?? []).find((e) => e.status === "Resolved");
    if (done) hours.push((new Date(done.at).getTime() - new Date(r.createdAt).getTime()) / 3600000);
  }
  hours.sort((a, b) => a - b);
  const median = hours.length ? hours[Math.floor(hours.length / 2)] : null;
  const medianLabel =
    median == null
      ? "—"
      : median < 48
        ? `${Math.round(median)} h`
        : `${Math.round(median / 24)} days`;

  const bySystem = new Map<string, number>();
  for (const r of requests) {
    const k = r.affectedSystem || "Other";
    bySystem.set(k, (bySystem.get(k) ?? 0) + 1);
  }
  const topSystems = [...bySystem.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxSystem = topSystems[0]?.[1] ?? 1;

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Panel
        title="AOG cases · last 6 months"
        action={
          <span className="text-xs text-muted-foreground">
            Median time to resolve{" "}
            <span className="font-semibold text-foreground">{medianLabel}</span>
          </span>
        }
      >
        <div className="h-56 px-2 py-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={months} margin={{ top: 4, right: 12, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="caseBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.42 0.09 240)" />
                  <stop offset="100%" stopColor="oklch(0.17 0.045 245)" />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--border)" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                cursor={{ fill: "var(--muted)" }}
                formatter={(v: number) => [v, "Cases"]}
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 10,
                  border: "none",
                  background: "oklch(0.17 0.045 245)",
                  color: "white",
                  boxShadow: "0 12px 30px -12px oklch(0.17 0.045 245 / 0.5)",
                }}
                itemStyle={{ color: "white" }}
                labelStyle={{ color: "oklch(0.88 0.02 245 / 0.7)" }}
              />
              <Bar dataKey="cases" fill="url(#caseBar)" radius={[6, 6, 0, 0]} maxBarSize={36}>
                {months.map((m, i) => (
                  <Cell key={m.key} fillOpacity={i === months.length - 1 ? 1 : 0.78} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Most requested systems">
        <ul className="space-y-3 p-5">
          {topSystems.map(([system, count]) => (
            <li key={system}>
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate">{system}</span>
                <span className="shrink-0 font-semibold">{count}</span>
              </div>
              <BarMeter
                value={Math.round((count / maxSystem) * 100)}
                tone="blue"
                className="mt-1.5"
              />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function CaseTimeline({
  request,
  events,
}: {
  request: AogRecord;
  events: { status: string; note: string; at: string }[];
}) {
  const fmt = (iso: string) =>
    new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

  // Build the timeline: submission + recorded status events.
  const rows = [
    { status: "Submitted", note: "AOG request received", at: request.createdAt },
    ...events.filter((e) => e.status !== "Submitted"),
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-base font-semibold">
            {request.id.slice(-8).toUpperCase()}
          </span>
          <StatusPill tone={request.urgency === "Aircraft grounded" ? "red" : "gold"}>
            {request.status}
          </StatusPill>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          Priority
          <span className="font-semibold text-foreground">{request.priorityScore}</span>
        </div>
      </div>
      <div className="mt-1 text-sm">
        {request.affectedSystem} · {request.registration}
      </div>
      <div className="mt-0.5 text-xs text-muted-foreground">
        {request.location || "—"} · {request.aircraftType || ""}
      </div>
      <BarMeter
        value={request.priorityScore}
        tone={request.priorityScore >= 80 ? "red" : "gold"}
        className="mt-3"
      />

      <ol className="mt-5 space-y-4 border-l border-border pl-5">
        {rows.map((e, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[1.4rem] top-1 h-2.5 w-2.5 rounded-full border-2 border-card bg-accent" />
            <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {fmt(e.at)}
            </div>
            <div className="text-sm font-medium">{e.status}</div>
            {e.note && <div className="text-xs text-muted-foreground">{e.note}</div>}
          </li>
        ))}
        {request.status !== "Resolved" && (
          <li className="relative">
            <span className="absolute -left-[1.4rem] top-1 h-2.5 w-2.5 rounded-full border-2 border-card bg-muted-foreground/40" />
            <div className="text-sm font-medium text-muted-foreground">Next: dispatch & AWB</div>
            <div className="text-xs text-muted-foreground/80">Pending case progress</div>
          </li>
        )}
      </ol>

      <Link
        to="/aog/$id"
        params={{ id: request.id }}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground underline"
      >
        Open full case <ArrowRightIcon className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

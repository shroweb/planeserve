// Turnaround and bottleneck reporting (plan item 13) and supplier
// performance with coverage (plan item 18). Desk only.
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell } from "@/components/app/AppShell";
import { StatCard, StatusPill, PageLoading, PageHeader } from "@/components/app/ui";
import { ensureAdminSession } from "@/lib/app.functions";
import { getAdminReports } from "@/lib/planning.functions";

export const Route = createFileRoute("/admin/reports")({
  beforeLoad: async () => {
    try {
      await ensureAdminSession();
    } catch {
      throw redirect({ to: "/login" });
    }
  },
  component: AdminReports,
});

function fmtMins(m: number | null | undefined) {
  if (m == null) return "—";
  if (m < 60) return `${Math.round(m)} min`;
  if (m < 48 * 60) return `${(m / 60).toFixed(1)} h`;
  return `${(m / 1440).toFixed(1)} days`;
}

const axisTick = { fontSize: 11, fill: "var(--muted-foreground)" };

function AdminReports() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-reports"],
    queryFn: () => getAdminReports(),
  });
  if (isLoading || !data)
    return (
      <AppShell variant="admin">
        <PageLoading />
      </AppShell>
    );

  const monthly = data.monthly.map((m) => ({
    ...m,
    label: new Date(`${m.month}-01`).toLocaleDateString("en-GB", {
      month: "short",
      year: "2-digit",
    }),
    resolveHours: m.medianResolveHours != null ? Math.round(m.medianResolveHours) : null,
  }));
  const worst = data.stages[0];

  return (
    <AppShell variant="admin">
      <PageHeader
        eyebrow="Ops desk"
        title="Reports"
        subtitle="Turnaround, bottlenecks and supplier performance, from case status history and RFQs."
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Cases" value={String(data.totals.cases)} />
        <StatCard label="Open now" value={String(data.totals.open)} tone="gold" />
        <StatCard
          label="Median time to resolve"
          value={fmtMins(
            data.totals.medianResolveHours != null ? data.totals.medianResolveHours * 60 : null,
          )}
          tone="blue"
        />
        <StatCard
          label="Slowest stage"
          value={worst ? worst.status : "—"}
          hint={worst ? `median ${fmtMins(worst.medianMins)}` : undefined}
          tone="red"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Cases opened per month">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={axisTick} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={axisTick} />
                <Tooltip cursor={{ fill: "var(--muted)" }} contentStyle={{ fontSize: 12 }} />
                <Bar
                  dataKey="opened"
                  name="Cases"
                  fill="var(--accent)"
                  radius={[3, 3, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Median hours to resolve, by month opened">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={axisTick} />
                <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                <Tooltip cursor={{ fill: "var(--muted)" }} contentStyle={{ fontSize: 12 }} />
                <Bar
                  dataKey="resolveHours"
                  name="Hours"
                  fill="var(--chart-2, var(--accent))"
                  radius={[3, 3, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Time spent at each stage (median)">
          <table className="w-full text-sm">
            <tbody>
              {data.stages.map((s) => (
                <tr key={s.status} className="border-b border-border last:border-0">
                  <td className="py-2">{s.status}</td>
                  <td className="py-2 text-right text-xs text-muted-foreground">{s.cases} cases</td>
                  <td className="py-2 text-right font-semibold">{fmtMins(s.medianMins)}</td>
                </tr>
              ))}
              {data.stages.length === 0 && (
                <tr>
                  <td className="py-4 text-center text-muted-foreground">No status history yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </Panel>
        <Panel title="Open cases waiting longest in their current stage">
          <table className="w-full text-sm">
            <tbody>
              {data.stuck.map((c) => (
                <tr key={c.id} className="border-b border-border last:border-0">
                  <td className="py-2 font-mono">{c.registration}</td>
                  <td className="py-2">
                    <StatusPill>{c.status}</StatusPill>
                  </td>
                  <td className="py-2 text-right font-semibold">{fmtMins(c.mins)}</td>
                </tr>
              ))}
              {data.stuck.length === 0 && (
                <tr>
                  <td className="py-4 text-center text-muted-foreground">No open cases.</td>
                </tr>
              )}
            </tbody>
          </table>
        </Panel>
      </div>

      <Panel title="Supplier performance and coverage" className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[10px] uppercase tracking-widest text-muted-foreground">
                <th className="py-2 font-semibold">Supplier</th>
                <th className="py-2 font-semibold">Country / coverage</th>
                <th className="py-2 text-right font-semibold">RFQs</th>
                <th className="py-2 text-right font-semibold">Reply rate</th>
                <th className="py-2 text-right font-semibold">Median reply</th>
                <th className="py-2 text-right font-semibold">Quotes</th>
                <th className="py-2 text-right font-semibold">Won</th>
              </tr>
            </thead>
            <tbody>
              {data.supplierPerformance.map((s) => (
                <tr key={s.id} className="border-b border-border last:border-0">
                  <td className="py-2">
                    <div className="font-medium">{s.name}</div>
                    {s.aircraftTypes && (
                      <div className="max-w-64 truncate text-xs text-muted-foreground">
                        {s.aircraftTypes}
                      </div>
                    )}
                  </td>
                  <td className="py-2 text-xs text-muted-foreground">
                    {[s.country, s.coverage].filter(Boolean).join(" · ") || "—"}
                  </td>
                  <td className="py-2 text-right">{s.rfqsSent}</td>
                  <td className="py-2 text-right">
                    {s.rfqsSent ? `${Math.round((s.replied / s.rfqsSent) * 100)}%` : "—"}
                  </td>
                  <td className="py-2 text-right">{fmtMins(s.medianReplyMins)}</td>
                  <td className="py-2 text-right">{s.quotes}</td>
                  <td className="py-2 text-right font-semibold">{s.quotesWon}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </AppShell>
  );
}

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-lg border border-border bg-card ${className}`}>
      <div className="border-b border-border px-5 py-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

// Pre-positioning planner (plan item 15): where your AOG cases happen and which
// systems fail there, against where your serviceable spares are held. It
// suggests where to look; the decision stays with your team.
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app/AppShell";
import { StatCard, StatusPill, LoadingRows, PageHeader } from "@/components/app/ui";
import { ensureSession } from "@/lib/app.functions";
import { getPrePositioning } from "@/lib/planning.functions";

export const Route = createFileRoute("/pre-positioning")({
  beforeLoad: async () => {
    const user = await ensureSession().catch(() => {
      throw redirect({ to: "/login" });
    });
    if (user?.isSupplier) {
      throw redirect({ to: "/supplier" });
    }
  },
  component: PrePositioningPage,
});

function PrePositioningPage() {
  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["pre-positioning"],
    queryFn: () => getPrePositioning(),
  });

  const gaps = rows.filter((r) => r.cases > 0 && r.serviceableSpares === 0);
  const totalCases = rows.reduce((n, r) => n + r.cases, 0);
  const totalSpares = rows.reduce((n, r) => n + r.serviceableSpares, 0);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Operations"
        title="Pre-positioning"
        subtitle="Where your aircraft have gone AOG, which systems failed there, and which serviceable spares you hold nearby. Use it to decide where holding a spare would cut downtime."
        actions={
          <>
            <Link
              to="/spares"
              className="rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted"
            >
              Manage spares
            </Link>
          </>
        }
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="AOG cases on record" value={String(totalCases)} />
        <StatCard label="Serviceable spares held" value={String(totalSpares)} tone="green" />
        <StatCard
          label="Locations with cases but no spares"
          value={String(gaps.length)}
          tone={gaps.length ? "red" : "default"}
        />
      </div>

      {isLoading && (
        <LoadingRows rows={4} className="mt-6 rounded-xl border border-border/60 bg-card p-5" />
      )}
      {!isLoading && rows.length === 0 && (
        <div className="mt-6 rounded-md border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
          No cases or spares yet. This fills in as AOG cases are logged and spares are added.
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {rows.map((r) => {
          const gap = r.cases > 0 && r.serviceableSpares === 0;
          return (
            <div key={r.location} className="rounded-lg border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold">{r.location}</div>
                <div className="flex gap-1.5">
                  {r.based.length > 0 && (
                    <StatusPill tone="navy">Base: {r.based.join(", ")}</StatusPill>
                  )}
                  {gap && <StatusPill tone="red">No spares held</StatusPill>}
                </div>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {r.cases} AOG case{r.cases === 1 ? "" : "s"}
                {r.grounded > 0 && ` · ${r.grounded} grounded`} · {r.serviceableSpares} serviceable
                spare{r.serviceableSpares === 1 ? "" : "s"}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Systems failed here
                  </div>
                  <ul className="mt-1.5 space-y-1 text-sm">
                    {r.topSystems.length === 0 && (
                      <li className="text-xs text-muted-foreground">None</li>
                    )}
                    {r.topSystems.map((s) => (
                      <li key={s.system} className="flex justify-between gap-2">
                        <span className="truncate">{s.system}</span>
                        <span className="shrink-0 font-semibold">{s.count}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Spares held here
                  </div>
                  <ul className="mt-1.5 space-y-1 text-sm">
                    {r.spares.length === 0 && (
                      <li className="text-xs text-muted-foreground">None</li>
                    )}
                    {r.spares.slice(0, 6).map((s, i) => (
                      <li key={i} className="flex justify-between gap-2">
                        <span className="truncate">
                          <span className="font-mono text-xs">{s.partNumber}</span> {s.description}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">{s.status}</span>
                      </li>
                    ))}
                    {r.spares.length > 6 && (
                      <li className="text-xs text-muted-foreground">+{r.spares.length - 6} more</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}

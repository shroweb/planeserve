// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyIcon = React.ComponentType<any>;

// Shared dashboard UI primitives matching the operations-console design.
// (No custom fonts — uses the app's existing type scale + semantic tokens.)

type Tone = "gold" | "green" | "red" | "blue" | "neutral" | "navy";

// Flat, squared status tags — deliberately not the rounded-pastel-pill look.
// Tint is kept low; the leading marker is a small square, not a dot.
const TONES: Record<Tone, string> = {
  gold: "bg-accent/12 text-[oklch(0.4_0.09_72)]",
  green: "bg-success/10 text-[oklch(0.42_0.13_160)]",
  red: "bg-destructive/10 text-destructive",
  blue: "bg-blue-500/10 text-blue-700",
  neutral: "bg-foreground/[0.06] text-muted-foreground",
  navy: "bg-primary/10 text-primary",
};

export function StatusPill({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

// Single source of truth: maps any domain status/risk/urgency word to a tone,
// so the same label is the same colour on every screen.
export function statusTone(value: string): Tone {
  const v = value.toLowerCase();
  if (/(breach|cancel|high|unavailable|failed|past due|declined|grounded|overdue)/.test(v))
    return "red";
  if (/(verified|resolved|arrived|approved|operational|low risk|\blow\b|paid|won)/.test(v))
    return "green";
  if (/(sourcing|options|confirmed|transit|order placed|placed|quoted|responded)/.test(v))
    return "blue";
  if (/(pending|acknowledged|submitted|medium|awaiting|review|dispatch|sent|new)/.test(v))
    return "gold";
  return "neutral";
}

// Horizontal progress/score bar with optional value label.
export function BarMeter({
  value,
  max = 100,
  tone = "gold",
  className = "",
}: {
  value: number;
  max?: number;
  tone?: Tone;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const fill =
    tone === "green"
      ? "bg-success"
      : tone === "red"
        ? "bg-destructive"
        : tone === "blue"
          ? "bg-blue-500"
          : "bg-accent";
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-muted ${className}`}>
      <div className={`h-full rounded-full ${fill}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

// Metric card: uppercase label + optional icon, large value, optional accent.
export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "default",
  hint,
}: {
  label: string;
  value: string;
  icon?: AnyIcon;
  tone?: "default" | "gold" | "green" | "red" | "blue";
  hint?: string;
}) {
  const t = {
    default: {
      value: "text-foreground",
      bar: "from-primary/70 to-primary/0",
      tile: "bg-primary/[0.06] text-primary",
    },
    gold: {
      value: "text-[oklch(0.5_0.11_75)]",
      bar: "from-[oklch(0.75_0.12_80)] to-transparent",
      tile: "bg-[oklch(0.75_0.12_80/0.14)] text-[oklch(0.5_0.11_75)]",
    },
    green: {
      value: "text-success",
      bar: "from-success/80 to-transparent",
      tile: "bg-success/10 text-success",
    },
    red: {
      value: "text-destructive",
      bar: "from-destructive/80 to-transparent",
      tile: "bg-destructive/10 text-destructive",
    },
    blue: {
      value: "text-[oklch(0.45_0.12_240)]",
      bar: "from-[oklch(0.6_0.12_235)] to-transparent",
      tile: "bg-[oklch(0.6_0.12_235/0.12)] text-[oklch(0.45_0.12_240)]",
    },
  }[tone];
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border/80 bg-card p-5 shadow-[0_1px_2px_oklch(0.17_0.045_245/0.04),0_8px_24px_-12px_oklch(0.17_0.045_245/0.12)] transition-shadow hover:shadow-[0_1px_2px_oklch(0.17_0.045_245/0.06),0_14px_32px_-14px_oklch(0.17_0.045_245/0.22)]">
      <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${t.bar}`} />
      <div className="flex items-start justify-between gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </div>
        {Icon && (
          <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${t.tile}`}>
            <Icon className="h-4 w-4" strokeWidth={1.8} />
          </div>
        )}
      </div>
      <div
        className={`mt-3 text-[2rem] font-semibold leading-none tracking-tight tabular-nums ${t.value}`}
      >
        {value}
      </div>
      {hint && <div className="mt-2 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}

// Branded navy header band used at the top of dashboards.
export function DashboardHero({
  eyebrow,
  title,
  subtitle,
  actions,
  children,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[oklch(0.17_0.045_245)] text-white shadow-[0_20px_50px_-24px_oklch(0.17_0.045_245/0.7)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse at 80% 0%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 80% 0%, black 20%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[oklch(0.6_0.12_235)] opacity-25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div className="relative px-6 py-7 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="min-w-0">
            {eyebrow && (
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[oklch(0.88_0.02_245/0.7)]">
                {eyebrow}
              </div>
            )}
            <h1 className="mt-2 text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-3xl">
              {title}
            </h1>
            {subtitle && <p className="mt-1.5 text-sm text-white/60">{subtitle}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}

// Small metric shown inside the hero band.
export function HeroMetric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "alert" | "ok";
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-sm">
      <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
        {label}
      </div>
      <div
        className={`mt-1.5 text-2xl font-semibold tabular-nums tracking-tight ${
          tone === "alert"
            ? "text-[oklch(0.8_0.14_75)]"
            : tone === "ok"
              ? "text-[oklch(0.8_0.13_162)]"
              : "text-white"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

// Card panel with a consistent branded header.
export function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border/80 bg-card shadow-[0_1px_2px_oklch(0.17_0.045_245/0.04),0_8px_24px_-12px_oklch(0.17_0.045_245/0.12)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-gradient-to-b from-muted/40 to-transparent px-5 py-3.5">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.6_0.12_235)]" />
          {title}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
}

// Small uppercase chip shown beside a page title (e.g. ADMIN / OPERATOR).
export function RoleChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
      {children}
    </span>
  );
}

// Standard page header for app screens: small eyebrow, title, optional
// subtitle and right-aligned actions. Keeps every page the same size and rhythm.
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  className = "",
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        {eyebrow && (
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.6_0.12_235)]" />
            {eyebrow}
          </div>
        )}
        <h1
          className={`${eyebrow ? "mt-1.5" : ""} text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-[1.75rem]`}
        >
          {title}
        </h1>
        {subtitle && (
          <div className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{subtitle}</div>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

// Shimmering placeholder rows shown while a list or panel is loading.
export function LoadingRows({ rows = 4, className = "" }: { rows?: number; className?: string }) {
  return (
    <div className={`space-y-3 ${className}`} role="status" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="h-8 w-8 shrink-0 animate-pulse rounded-lg bg-muted" />
          <div className="flex-1 space-y-2">
            <div
              className="h-3 animate-pulse rounded bg-muted"
              style={{ width: `${70 - ((i * 13) % 30)}%` }}
            />
            <div
              className="h-2.5 animate-pulse rounded bg-muted/70"
              style={{ width: `${45 - ((i * 7) % 20)}%` }}
            />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
}

// Full-page skeleton: header, stat tiles and a panel, used while page data loads.
export function PageLoading() {
  return (
    <div role="status" aria-label="Loading page">
      <div className="h-3 w-28 animate-pulse rounded bg-muted" />
      <div className="mt-3 h-7 w-64 max-w-full animate-pulse rounded bg-muted" />
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl border border-border/60 bg-card" />
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-border/60 bg-card p-5">
        <LoadingRows rows={5} />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

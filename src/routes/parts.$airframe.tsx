import { createFileRoute, Link, notFound, redirect, useParams } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PartRequestForm } from "@/components/site/PartRequestForm";
import { AIRFRAME_DATABASE } from "@/lib/airframes";
import { AogProofStrip } from "@/components/site/AogProofStrip";
import { PublicLayout } from "@/components/site/PublicLayout";
import {
  Check,
  ShieldCheck,
  Clock,
  FileCheck2,
  Plane,
  Building2,
  Wrench,
  Cpu,
  Layers,
  ChevronRight,
} from "lucide-react";

const SEO: Record<string, { title: string; h1: string }> = {
  challenger: {
    title: "Challenger 350 & 604 AOG Parts Support",
    h1: "Challenger AOG Support & Parts Sourcing",
  },
  citation: {
    title: "Citation AOG Support & Parts Sourcing",
    h1: "Citation AOG Support & Parts Sourcing",
  },
  gulfstream: {
    title: "Gulfstream AOG Support & Parts Sourcing",
    h1: "Gulfstream AOG Support & Parts Sourcing",
  },
  phenom: { title: "Phenom 300 AOG Parts & Support", h1: "Phenom AOG Support & Parts Sourcing" },
  hawker: {
    title: "Hawker AOG Parts Sourcing & Support",
    h1: "Hawker AOG Support & Parts Sourcing",
  },
  "king-air": {
    title: "King Air AOG Parts & Support",
    h1: "King Air AOG Support & Parts Sourcing",
  },
  falcon: {
    title: "Falcon 2000 & 7X AOG Parts Support",
    h1: "Falcon AOG Support & Parts Sourcing",
  },
  learjet: {
    title: "Learjet AOG Parts Sourcing & Support",
    h1: "Learjet AOG Support & Parts Sourcing",
  },
  helicopter: {
    title: "Helicopter AOG Support & Parts",
    h1: "Helicopter AOG Support & Parts Sourcing",
  },
};

const REDIRECTS: Record<string, string> = { bombardier: "challenger", embraer: "phenom" };

export const Route = createFileRoute("/parts/$airframe")({
  beforeLoad: ({ params }) => {
    const target = REDIRECTS[params.airframe.toLowerCase()];
    if (target) {
      throw redirect({ to: "/parts/$airframe", params: { airframe: target }, statusCode: 301 });
    }
  },
  loader: ({ params }) => {
    if (!AIRFRAME_DATABASE[params.airframe.toLowerCase()]) throw notFound();
  },
  head: ({ params }) => {
    const key = params.airframe.toLowerCase();
    const seo = SEO[key];
    return pageHead({
      title: `${seo?.title ?? "Business Jet Parts Sourcing"} | Aircraft Program`,
      description: AIRFRAME_DATABASE[key]?.description ?? "Business jet parts sourcing desk.",
      path: `/parts/${key}`,
    });
  },
  component: AirframePartsPage,
});

function AirframePartsPage() {
  const { airframe } = useParams({ from: "/parts/$airframe" });
  const airframeKey = airframe.toLowerCase();
  const info = AIRFRAME_DATABASE[airframeKey] ?? AIRFRAME_DATABASE.challenger;

  return (
    <PublicLayout aogBar>
      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="brand-dark relative overflow-hidden bg-[#001b2e] text-white py-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Link to="/parts-sourcing" className="hover:underline">
              Parts Sourcing Desk
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/40" />
            <span className="text-white/80">{info.name}</span>
          </div>

          <div className="mt-6 max-w-3xl">
            <div className="inline-block rounded-md bg-accent/20 px-3 py-1 text-xs font-semibold text-accent uppercase tracking-wider mb-4">
              {info.category}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              {SEO[airframeKey]?.h1 ?? `${info.name} Parts Sourcing & AOG Desk`}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/75 md:text-lg">
              {info.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4 text-xs font-medium text-white/70">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-accent" /> Dual Release 8130-3 / EASA Form 1
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent" /> 4-Hour Quote SLA
              </span>
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-accent" /> Direct to Base or Hangar
              </span>
            </div>
          </div>
          <AogProofStrip className="mt-10" wide />
        </div>
      </section>

      {/* ── Fleet Coverage & ATA Breakdown ──────────────────────────────── */}
      <section className="py-16 bg-slate-50 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Supported {info.name} Models</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We maintain active parts lists, rotable exchange pools, and vendor relationships
                across these airframes.
              </p>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {info.popularModels.map((model) => (
                  <div
                    key={model}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3.5 text-sm font-medium text-foreground shadow-sm"
                  >
                    <Plane className="h-4 w-4 text-accent shrink-0" />
                    <span>{model}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-accent/20 bg-accent/5 p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-accent">
                  Supplier Network Advantage
                </h4>
                <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                  {info.supplierHighlights}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground">Common ATA Chapter Rotables</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Typical high-demand components routinely vetted and supplied through our desk.
              </p>
              <div className="mt-6 space-y-4">
                {info.ataBreakdown.map((ata) => (
                  <div
                    key={ata.chapter}
                    className="rounded-xl border border-border bg-card p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-accent">
                        {ata.chapter}
                      </span>
                      <span className="text-sm font-semibold text-foreground">{ata.title}</span>
                    </div>
                    <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2 text-xs text-muted-foreground">
                      {ata.commonParts.map((part) => (
                        <li key={part} className="flex items-center gap-1.5">
                          <Check className="h-3 w-3 text-accent shrink-0" />
                          <span>{part}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartRequestForm
        label={info.name}
        eyebrow={`${info.name} Sourcing Desk`}
        heading={`Request a ${info.name} Component`}
        intro="Submit your required part number below. We cross-reference supplier inventory and provide pricing within 4 hours."
        models={info.popularModels}
        submitLabel={`Request ${info.name} Part`}
      />

      {/* ── Cross-Links to Other Airframes ──────────────────────────────── */}
      <section className="py-16 bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Explore Other Fleet Sourcing Desks
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {Object.entries(AIRFRAME_DATABASE).map(([key, data]) => (
              <Link
                key={key}
                to="/parts/$airframe"
                params={{ airframe: key }}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  key === airframeKey
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-card text-foreground hover:border-accent/40"
                }`}
              >
                {data.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

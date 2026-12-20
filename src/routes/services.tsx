import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL, breadcrumbLd, jsonLd, pageHead } from "@/lib/seo";
import jetEngineDetail from "@/assets/jet-engine-detail-sunset.jpeg";
import supplierNetworkImage from "@/assets/WhatsApp Image 2026-06-03 at 17.09.58 (3).jpeg";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Eyebrow } from "@/components/site/Section";
import {
  ArrowRightIcon,
  SlaIcon,
  SearchIcon,
  CoverIcon,
  ClearedIcon,
  InventoryIcon,
  DispatchIcon,
  DocumentIcon,
} from "@/components/app/PlaneServeIcons";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead({
      title: "AOG Services & Parts Procurement | Aircraft Program",
      description:
        "AOG services for enrolled business aircraft: 24/7 AOG desk, AOG parts procurement, supplier outreach, trace verification and dispatch coordination.",
      path: "/services",
    }),
  component: ServicesPage,
});

const SERVICES_LD = [
  {
    name: "24/7 AOG desk",
    description:
      "Round-the-clock desk that takes AOG requests by phone, WhatsApp, email or web form and starts supplier outreach within minutes.",
    path: "/aog",
  },
  {
    name: "AOG parts procurement",
    description:
      "Sourcing, comparing and buying urgent aircraft parts as the operator's disclosed agent, with the supplier, price and fee shown before approval.",
    path: "/parts-sourcing",
  },
  {
    name: "Trace and release certificate verification",
    description:
      "EASA Form 1, FAA 8130-3 and UK CAA Form 1 checks and trace review on every part option before it is presented.",
    path: "/services",
  },
  {
    name: "AOG dispatch and logistics coordination",
    description:
      "Courier, next-flight-out and on-board courier planning, including dangerous goods and customs, to get the part to the grounded aircraft.",
    path: "/aog-support",
  },
  {
    name: "Parts Passport",
    description:
      "A permanent record of every sourced part's paperwork, trace, supplier and shipping details for audits and resale.",
    path: "/parts-passport",
  },
];

function ServicesPage() {
  return (
    <PublicLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          ...SERVICES_LD.map((svc) => ({
            "@context": "https://schema.org",
            "@type": "Service",
            name: svc.name,
            description: svc.description,
            serviceType: "Aircraft on ground (AOG) support",
            url: `${SITE_URL}${svc.path}`,
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: "Worldwide",
            audience: {
              "@type": "BusinessAudience",
              audienceType: "Business aircraft owners, operators, flight departments and MROs",
            },
          })),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ])}
      />
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Eyebrow>What's Included</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
            Everything included in the <span className="text-accent">Aircraft Program.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            One per-aircraft enrolment covers the full AOG parts desk. We source parts, verify
            paperwork, and coordinate freight — all for enrolled aircraft, with no per-case fees.
          </p>
        </div>
      </section>

      {/* ── Readiness service ─────────────────────────────────────────────── */}
      <section className="bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Eyebrow>Before The AOG</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
                Pre-AOG Readiness & <br />
                <span className="text-accent ">Aircraft Records.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-muted-foreground">
                Before your aircraft goes technical, Aircraft Program captures the aircraft record —
                registration, engine serials, base ICAO, AMO contacts, and insurer details — so the
                desk can move immediately when the call comes in.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <InventoryIcon className="h-5 w-5 text-accent" />
                    <div className="font-semibold text-sm uppercase tracking-wider">
                      Profile Storage
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Engine serials, part number history, and maintenance contacts held on file
                    permanently.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <CoverIcon className="h-5 w-5 text-accent" />
                    <div className="font-semibold text-sm uppercase tracking-wider">
                      Tier 2 Verification
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We verify your support contacts and AMO lines in advance, ensuring a clear path
                    for authorization.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border p-1 rounded-sm shadow-sm overflow-hidden">
              <div className="brand-dark bg-[#001b2e] p-8 text-white">
                <div className="text-[10px] font-bold text-accent uppercase tracking-widest mb-4">
                  Readiness Audit
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-accent" />
                  </div>
                  <div className="flex justify-between text-xs text-white/60">
                    <span>Aircraft Record Complete</span>
                    <span className="text-accent font-bold">85% Complete</span>
                  </div>
                </div>
                <div className="mt-8 space-y-4">
                  {[
                    "Engines Verified",
                    "Base ICAO Recorded",
                    "AMO Linked",
                    "Insurance Verified",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-xs text-white/80">
                      <ClearedIcon className="h-3.5 w-3.5 text-accent" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Image strip ──────────────────────────────────────────────────── */}
      <div className="relative h-[280px] overflow-hidden">
        <img
          fetchPriority="high"
          decoding="async"
          src={jetEngineDetail}
          alt="Business jet engine detail at sunset"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#001b2e]/40" />
      </div>

      {/* ── AOG desk service ──────────────────────────────────────────────── */}
      <section className="bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Eyebrow>When Parts Are Needed</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
              The AOG Support Desk & <br />
              <span className="text-accent ">Global Supplier Network.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              When an aircraft goes AOG, the desk activates. We move straight into sourcing across a
              global, vetted network of suppliers, specialized in older business platforms.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border overflow-hidden rounded-sm">
            {[
              {
                t: "24/7 Intake",
                Icon: SlaIcon,
                d: "Submit requests any time. Our desk acknowledges and starts sourcing immediately.",
              },
              {
                t: "Global Sourcing",
                Icon: SearchIcon,
                d: "RFQs go out to vetted suppliers matched to your aircraft and location.",
              },
              {
                t: "Trace Verification",
                Icon: DocumentIcon,
                d: "Paperwork, 8130-3, and trace history verified before options land in your dashboard.",
              },
              {
                t: "Dispatch Logistics",
                Icon: DispatchIcon,
                d: "We coordinate with freight carriers to ensure the part moves on the fastest route.",
              },
            ].map((s) => {
              const ServiceIcon = s.Icon;
              return (
                <div
                  key={s.t}
                  className="bg-background p-8 group hover:bg-muted/30 transition-colors"
                >
                  <ServiceIcon className="h-7 w-7 text-accent mb-6" strokeWidth={1.5} />
                  <h3 className="font-semibold text-base mb-3 tracking-tight">{s.t}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Supplier network image band ──────────────────────────────────── */}
      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto grid max-w-7xl gap-0 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <div className="relative min-h-[320px] overflow-hidden rounded-sm border border-white/10">
            <img
              loading="lazy"
              decoding="async"
              src={supplierNetworkImage}
              alt="Business jet on the ramp during support preparation"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001b2e]/75 via-transparent to-transparent" />
          </div>
          <div className="flex flex-col justify-center border border-white/10 border-t-0 bg-white/5 p-8 lg:border-l-0 lg:border-t lg:p-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent/80">
              Supplier outreach
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              Matched to the aircraft, the part, and the location.
            </h3>
            <p className="mt-5 text-sm leading-7 text-white/60">
              Aircraft Program does not send blind RFQs. The desk uses the enrolled aircraft record,
              ATA system, urgency, base airport, and paperwork requirement to approach suppliers
              most likely to respond with a usable option.
            </p>
          </div>
        </div>
      </section>

      {/* ── Cover Model: Program ───────────────────────────────────────── */}
      <section className="bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Parts sourcing", "Unlimited"],
                  ["Request intake", "24/7"],
                  ["Supplier quotes", "Verified"],
                  ["Freight tracking", "Included"],
                  ["Owner/operator updates", "Live"],
                  ["Profile storage", "Permanent"],
                  ["AOG requests", "Included"],
                  ["Option pricing", "Clear"],
                ].map(([label, value]) => (
                  <div key={label} className="p-4 border border-border bg-card rounded-sm">
                    <div className="text-[10px] text-muted-foreground uppercase font-bold mb-1">
                      {label}
                    </div>
                    <div className="text-sm font-semibold text-accent">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <Eyebrow>The Program Model</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
                Retained support, not <br />
                <span className="text-accent ">transactional billing.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-muted-foreground">
                Aircraft Program is a support program for aircraft owners and operators. You enrol
                your aircraft once, and the desk is yours. No per-case fees and no additional costs
                for 24/7 support. Part options are priced clearly before approval, including the
                fixed Aircraft Program sourcing fee.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Unlimited AOG requests per aircraft",
                  "Aircraft profile retained while cover remains active",
                  "Cancel at the end of any billing period",
                  "Add or remove aircraft as your fleet changes",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm">
                    <ClearedIcon className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── AOG Process Workflow ─────────────────────────────────────────── */}
      <section className="bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Eyebrow>How It Works</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              From grounded to moving — how it works.
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-px -translate-x-1/2 bg-border lg:block" />
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  phase: "Enrolment",
                  title: "Aircraft profile captured — before anything goes wrong.",
                  desc: "You complete a five-minute enrolment. Engine serials, part number history, AMO contacts, insurance, and base context are all stored on file. This is the preparation work that makes everything else faster.",
                  side: "left",
                },
                {
                  step: "02",
                  phase: "AOG Event",
                  title: "No intake form. No starting from scratch.",
                  desc: "When your aircraft goes technical, you contact the desk. Because your profile is already on file, we skip the discovery phase entirely. No questions about serial numbers. No back-and-forth on configuration.",
                  side: "right",
                },
                {
                  step: "03",
                  phase: "Parts Sourcing & Procurement",
                  title: "RFQs out to vetted suppliers within minutes.",
                  desc: "We issue requests for quotation across our global supplier network — matched to your aircraft type, part requirement, and location. Suppliers are pre-vetted for capability and documentation standards.",
                  side: "left",
                },
                {
                  step: "04",
                  phase: "Verification",
                  title: "Every option verified before it reaches you.",
                  desc: "We check 8130-3 and EASA Form 1 on every part option. Trace history gaps, shelf-life issues, and documentation anomalies are flagged before the option is presented for approval.",
                  side: "right",
                },
                {
                  step: "05",
                  phase: "Dispatch Coordination",
                  title: "One approval. We handle the rest.",
                  desc: "You select an option. We coordinate with the freight carrier to move the part on the fastest available route to your base and notify your AMO. The desk stays active until the aircraft is released.",
                  side: "left",
                },
              ].map(({ step, phase, title, desc, side }) => (
                <div
                  key={step}
                  className={`relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${side === "right" ? "lg:direction-rtl" : ""}`}
                >
                  <div className={`${side === "right" ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-accent text-white text-xs font-bold">
                        {step}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                        {phase}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{desc}</p>
                  </div>
                  <div className={`hidden lg:block ${side === "right" ? "lg:order-1" : ""}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Coverage Details ──────────────────────────────────────────────── */}
      <section className="bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Eyebrow>Coverage Details</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              What's included — and what isn't.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              We believe in full transparency. No hidden exclusions, no surprises at the worst
              moment.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-border bg-background p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Included
                </span>
              </div>
              <ul className="space-y-4">
                {[
                  "Unlimited AOG support requests per enrolled aircraft",
                  "Global parts sourcing across vetted supplier network",
                  "8130-3 and EASA Form 1 verification on all options",
                  "24/7 desk availability — no out-of-hours cut-off",
                  "Aircraft profile and context stored permanently",
                  "AMO and freight coordination",
                  "Owner/operator updates throughout each case",
                  "Clear part option pricing before approval",
                  "Trace documentation review and gap flagging",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <ClearedIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm border border-border bg-background p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-2 w-2 rounded-full bg-muted-foreground" />
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Not covered
                </span>
              </div>
              <ul className="space-y-4">
                {[
                  "Guarantee of part availability — we guarantee the search, not the stock",
                  "Parts cost itself — presented for approval before order placement",
                  "Freight cost — quoted as part of the sourcing option where required",
                  "Aircraft maintenance labour or AMO fees",
                  "OEM-only warranty repairs (handled by OEM network)",
                  "Non-airworthy parts or unapproved configurations",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-border" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-sm border border-border bg-muted/30 p-4 text-xs leading-6 text-muted-foreground">
                <strong className="text-foreground">On availability:</strong> For older platforms,
                parts availability depends on the supplier market — that's outside our control. What
                we control is the speed and breadth of the outreach, and the quality of what we
                present back to you.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Enrol your aircraft.
          </h2>
          <p className="mt-6 mx-auto max-w-xl text-base text-white/60">
            Enrol your aircraft and complete the profile — Aircraft Program is then ready before you
            need it.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/enrol"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-white hover:bg-white/90 text-[#001b2e] px-8 py-4 text-sm font-semibold transition-colors shadow-sm"
            >
              Enrol Aircraft <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              to="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-8 py-4 text-sm font-semibold text-white hover:bg-white/5"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

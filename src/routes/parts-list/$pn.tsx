import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AogProofStrip } from "@/components/site/AogProofStrip";
import { PartRequestForm } from "@/components/site/PartRequestForm";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Eyebrow } from "@/components/site/Section";
import { getPublishedPart } from "@/lib/planning.functions";
import { SITE_URL, breadcrumbLd, jsonLd, pageHead, partProductLd } from "@/lib/seo";
import { conditionLabel, matchAirframes, partSlug } from "@/lib/website-parts";

function partTitle(partNumber: string, description: string) {
  const base = `${partNumber} ${description}`.trim();
  const full = `${base} | In Stock, AOG Quote`;
  if (full.length <= 60) return full;
  const short = `${partNumber} In Stock | AOG Parts Quote`;
  return short.length <= 60 ? short : partNumber;
}

export const Route = createFileRoute("/parts-list/$pn")({
  loader: async ({ params }) => {
    const res = await getPublishedPart({ data: { slug: params.pn } });
    if (!res) throw notFound();
    return res;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return pageHead({
        title: "Part not found",
        description: "",
        path: `/parts-list/${params.pn}`,
        noindex: true,
      });
    const { part } = loaderData;
    const inStock = part.quantity > 0;
    const bits = [
      part.description || "Aircraft part",
      part.aircraftTypes && `for ${part.aircraftTypes}`,
    ]
      .filter(Boolean)
      .join(" ");
    return pageHead({
      title: partTitle(part.partNumber, part.description),
      description: `${part.partNumber} ${bits}. ${inStock ? "In stock" : "Available on request"}${
        part.condition ? `, ${conditionLabel(part.condition).toLowerCase()}` : ""
      }${part.certStatus ? ` with ${part.certStatus}` : ""}. 24/7 AOG desk, quote and dispatch.`,
      path: `/parts-list/${partSlug(part.partNumber)}`,
    });
  },
  component: PartPage,
});

function PartPage() {
  const { part, related } = Route.useLoaderData();
  const slug = partSlug(part.partNumber);
  const inStock = part.quantity > 0;
  const airframes = matchAirframes(part.aircraftTypes);
  const facts: [string, string][] = [
    ["Part number", part.partNumber],
    ["Description", part.description || "Ask the desk"],
    ["Aircraft", part.aircraftTypes || "Ask the desk to confirm effectivity"],
    ["Condition", part.condition ? conditionLabel(part.condition) : "Ask the desk"],
    ["Release certificate", part.certStatus || "Confirmed with the quote"],
    ["Availability", inStock ? `In stock (${part.quantity})` : "Not in stock now, can be sourced"],
  ];

  return (
    <PublicLayout aogBar>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Parts list", path: "/parts-list" },
            { name: part.partNumber, path: `/parts-list/${slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            url: `${SITE_URL}/parts-list/${slug}`,
            name: `${part.partNumber} ${part.description}`.trim(),
            dateModified: part.updatedAt ?? undefined,
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntity: { "@id": `${SITE_URL}/parts-list/${slug}#product` },
          },
          partProductLd({
            partNumber: part.partNumber,
            description: part.description,
            path: `/parts-list/${slug}`,
            aircraftTypes: part.aircraftTypes,
            condition: part.condition ? conditionLabel(part.condition) : undefined,
            conditionCode: part.condition,
            certStatus: part.certStatus,
            inStock,
          }),
        ])}
      />

      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Link to="/parts-list" className="hover:underline">
              Parts list
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white/80">{part.partNumber}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                inStock ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-white/70"
              }`}
            >
              {inStock ? "In stock" : "Available on request"}
            </span>
            {part.certStatus && (
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                {part.certStatus}
              </span>
            )}
          </div>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
            <span className="font-mono">{part.partNumber}</span>
            {part.description && <span className="text-accent"> {part.description}</span>}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
            {part.aircraftTypes ? `Used on ${part.aircraftTypes}. ` : ""}
            Request a quote and the 24/7 AOG desk will confirm condition, paperwork and the fastest
            delivery to your aircraft before you approve anything.
          </p>
          <AogProofStrip className="mt-10" wide />
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Part details</h2>
            <dl className="mt-6 divide-y divide-border rounded-sm border border-border">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 px-4 py-3 text-sm">
                  <dt className="font-semibold text-foreground">{k}</dt>
                  <dd className="text-foreground/80">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              Stock changes quickly. The desk confirms availability, condition and certificate with
              every quote.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Before you order</h2>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-foreground/80">
              <li>
                Check the full part number, including dash number, against your illustrated parts
                catalogue.
              </li>
              <li>
                Confirm which certificate your engineer needs. See{" "}
                <Link
                  to="/blog/easa-form-1-vs-faa-8130-3"
                  className="font-semibold text-accent hover:underline"
                >
                  EASA Form 1 vs FAA 8130-3
                </Link>
                .
              </li>
              <li>
                For rotables, ask about exchange and core return terms. Read{" "}
                <Link
                  to="/blog/aircraft-parts-exchange-vs-purchase"
                  className="font-semibold text-accent hover:underline"
                >
                  exchange vs purchase vs loan
                </Link>
                .
              </li>
              <li>
                Need it today? The desk plans next flight out, on-board courier or charter. See{" "}
                <Link
                  to="/blog/aog-logistics"
                  className="font-semibold text-accent hover:underline"
                >
                  AOG logistics
                </Link>
                .
              </li>
            </ul>
            {airframes.length > 0 && (
              <p className="mt-6 text-sm text-muted-foreground">
                More for this aircraft:{" "}
                {airframes.map((a, i) => (
                  <span key={a.key}>
                    {i > 0 && ", "}
                    <Link
                      to="/parts/$airframe"
                      params={{ airframe: a.key }}
                      className="font-semibold text-accent hover:underline"
                    >
                      {a.label} AOG parts
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>
      </section>

      <PartRequestForm
        label="AOG"
        eyebrow="Request a quote"
        heading={`Get a quote for ${part.partNumber}`}
        intro="Add the aircraft, delivery airport and how urgent it is. The desk comes back with options for your approval."
        submitLabel="Request quote"
        defaultPartNumber={part.partNumber}
        defaultPartDescription={part.description}
      />

      {related.length > 0 && (
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <Eyebrow>Related parts</Eyebrow>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to="/parts-list/$pn"
                  params={{ pn: partSlug(p.partNumber) }}
                  className="group rounded-sm border border-border bg-background p-5 hover:border-accent/40"
                >
                  <div className="font-mono text-sm font-semibold group-hover:text-accent">
                    {p.partNumber}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {p.description}
                    {p.aircraftTypes && ` · ${p.aircraftTypes}`}
                  </div>
                </Link>
              ))}
            </div>
            <Link
              to="/parts-list"
              className="mt-8 inline-block text-sm font-semibold text-accent hover:underline"
            >
              See the full parts list
            </Link>
          </div>
        </section>
      )}
    </PublicLayout>
  );
}

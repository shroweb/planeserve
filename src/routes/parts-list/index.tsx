import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "@/components/app/PlaneServeIcons";
import { AogProofStrip } from "@/components/site/AogProofStrip";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Eyebrow } from "@/components/site/Section";
import { AIRFRAME_DATABASE } from "@/lib/airframes";
import { getPublishedParts } from "@/lib/planning.functions";
import { SITE_URL, breadcrumbLd, jsonLd, pageHead } from "@/lib/seo";
import { conditionLabel, partSlug } from "@/lib/website-parts";

export const Route = createFileRoute("/parts-list/")({
  loader: () => getPublishedParts(),
  head: () =>
    pageHead({
      title: "Aircraft Parts in Stock: AOG Parts List",
      description:
        "Business jet and turboprop parts available through the Aircraft Program AOG desk, with condition and release certificate. Request an AOG parts quote 24/7.",
      path: "/parts-list",
    }),
  component: PartsListPage,
});

const AIRFRAME_KEYS = Object.keys(AIRFRAME_DATABASE);

function PartsListPage() {
  const parts = Route.useLoaderData();
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const shown = parts.filter(
    (p) =>
      !needle ||
      [p.partNumber, p.description, p.aircraftTypes].join(" ").toLowerCase().includes(needle),
  );

  return (
    <PublicLayout aogBar>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Parts list", path: "/parts-list" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Aircraft parts available through Aircraft Program",
            itemListElement: parts.slice(0, 100).map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${p.partNumber} ${p.description}`.trim(),
              url: `${SITE_URL}/parts-list/${partSlug(p.partNumber)}`,
            })),
          },
        ])}
      />

      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <Eyebrow>Parts List · 24/7 AOG Desk</Eyebrow>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
            Aircraft parts <span className="text-accent">we can supply.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
            Parts in stock now, with condition and release certificate shown, and the components we
            source most often for each aircraft. Not listed? The desk sources from a wider supplier
            network, so{" "}
            <Link to="/aog-request" className="font-semibold text-white underline">
              send an AOG request
            </Link>{" "}
            anyway.
          </p>
          <AogProofStrip className="mt-10" wide />
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <label htmlFor="parts-search" className="text-sm font-semibold">
            Search by part number, description or aircraft
          </label>
          <input
            id="parts-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. 066-01127-0101 or starter generator"
            className="mt-2 h-11 w-full max-w-md rounded-sm border border-border bg-background px-4 text-sm outline-none focus:border-accent"
          />

          {parts.length === 0 ? (
            <div className="mt-8 rounded-sm border border-dashed border-border p-10 text-center">
              <p className="font-semibold">Our live stock list is being updated.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                The desk can still source the part. Send the part number and we will come back with
                options, or browse the components we source by aircraft below.
              </p>
              <Link
                to="/aog-request"
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#001b2e] px-6 py-3 text-sm font-semibold text-white"
              >
                Submit an AOG request <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto rounded-sm border border-border">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Part number</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Aircraft</th>
                    <th className="px-4 py-3">Condition</th>
                    <th className="px-4 py-3">Certificate</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {shown.map((p) => (
                    <tr key={p.id} className="hover:bg-muted/30">
                      <td className="px-4 py-3 font-mono text-xs font-semibold">
                        <Link
                          to="/parts-list/$pn"
                          params={{ pn: partSlug(p.partNumber) }}
                          className="text-accent hover:underline"
                        >
                          {p.partNumber}
                        </Link>
                      </td>
                      <td className="px-4 py-3">{p.description}</td>
                      <td className="px-4 py-3 text-muted-foreground">{p.aircraftTypes}</td>
                      <td className="px-4 py-3">{conditionLabel(p.condition)}</td>
                      <td className="px-4 py-3 text-muted-foreground">{p.certStatus}</td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          to="/parts-list/$pn"
                          params={{ pn: partSlug(p.partNumber) }}
                          className="whitespace-nowrap text-xs font-semibold text-accent hover:underline"
                        >
                          Get a quote
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {shown.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                        No match in the list.{" "}
                        <Link to="/aog-request" className="font-semibold text-accent">
                          Ask the desk to source it
                        </Link>
                        .
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-16">
            <h2 className="text-2xl font-bold tracking-tight">Components we source by aircraft</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              The parts behind most AOG requests on each type. Send the part number and the desk
              will find serviceable stock with the right paperwork.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {AIRFRAME_KEYS.map((key) => {
                const a = AIRFRAME_DATABASE[key];
                const components = [
                  ...new Set(a.ataBreakdown.flatMap((ata) => ata.commonParts)),
                ].slice(0, 8);
                return (
                  <div key={key} className="rounded-sm border border-border bg-card p-5">
                    <Link
                      to="/parts/$airframe"
                      params={{ airframe: key }}
                      className="font-semibold text-foreground hover:text-accent"
                    >
                      {a.name} parts
                    </Link>
                    <div className="mt-0.5 text-xs text-muted-foreground">{a.category}</div>
                    <ul className="mt-3 space-y-1 text-sm text-foreground/80">
                      {components.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                    <Link
                      to="/parts/$airframe"
                      params={{ airframe: key }}
                      className="mt-4 inline-block text-xs font-semibold text-accent hover:underline"
                    >
                      Request {a.name} parts
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Looking by aircraft? See{" "}
            <Link to="/aog" className="font-semibold text-accent hover:underline">
              AOG support by type
            </Link>
            , or read{" "}
            <Link
              to="/blog/aog-part-number-search"
              className="font-semibold text-accent hover:underline"
            >
              how to read an AOG part number listing
            </Link>
            .
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { AogProofStrip } from "@/components/site/AogProofStrip";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Eyebrow } from "@/components/site/Section";
import { AIRPORTS } from "@/lib/airports";
import { breadcrumbLd, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/aog-support/")({
  head: () =>
    pageHead({
      title: "AOG Support by Airport: Emergency Aircraft Parts",
      description:
        "AOG support at the airports where business aircraft are most often grounded: how parts get there, customs, and a 24/7 AOG desk to source and deliver.",
      path: "/aog-support",
    }),
  component: AogSupportIndex,
});

const REGIONS = ["UK", "Europe", "Middle East", "North America"] as const;

function AogSupportIndex() {
  return (
    <PublicLayout aogBar>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "AOG service", path: "/aog" },
            { name: "AOG support by airport", path: "/aog-support" },
          ]),
        )}
      />
      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Eyebrow>AOG Support · By Airport</Eyebrow>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
            AOG support <span className="text-accent">wherever you are grounded.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
            How urgent parts reach the busiest business aviation airports, what customs applies, and
            how the 24/7 AOG desk plans the last mile. Not listed? The desk covers any airport.
          </p>
          <AogProofStrip className="mt-10" />
        </div>
      </section>
      <section className="bg-background">
        <div className="mx-auto max-w-5xl space-y-12 px-6 py-16">
          {REGIONS.map((region) => {
            const list = AIRPORTS.filter((a) => a.region === region);
            if (list.length === 0) return null;
            return (
              <div key={region}>
                <h2 className="text-2xl font-bold tracking-tight">{region}</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {list.map((a) => (
                    <Link
                      key={a.slug}
                      to="/aog-support/$airport"
                      params={{ airport: a.slug }}
                      className="group rounded-sm border border-border bg-card p-5 hover:border-accent/40"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {a.icao} · {a.iata}
                      </div>
                      <div className="mt-1 font-semibold group-hover:text-accent">
                        {a.short} AOG support
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {a.city}, {a.country}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="text-sm text-muted-foreground">
            Grounded somewhere else?{" "}
            <Link to="/aog-request" className="font-semibold text-accent hover:underline">
              Submit an AOG request
            </Link>{" "}
            with the airport code and the desk will plan the route.
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}

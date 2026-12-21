import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRightIcon } from "@/components/app/PlaneServeIcons";
import { AogProofStrip } from "@/components/site/AogProofStrip";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Eyebrow } from "@/components/site/Section";
import { AIRPORTS, getAirport } from "@/lib/airports";
import { SITE_URL, breadcrumbLd, faqLd, jsonLd, pageHead } from "@/lib/seo";

const AIRFRAME_LABELS: Record<string, string> = {
  citation: "Citation",
  "king-air": "King Air",
  challenger: "Challenger",
  learjet: "Learjet",
  falcon: "Falcon",
  gulfstream: "Gulfstream",
  phenom: "Phenom",
  hawker: "Hawker",
  helicopter: "Helicopter",
};

export const Route = createFileRoute("/aog-support/$airport")({
  loader: ({ params }) => {
    if (!getAirport(params.airport)) throw notFound();
  },
  head: ({ params }) => {
    const a = getAirport(params.airport);
    if (!a)
      return pageHead({
        title: "Airport not found",
        description: "",
        path: `/aog-support/${params.airport}`,
        noindex: true,
      });
    const long = `${a.short} AOG Support (${a.icao}): Emergency Parts`;
    return pageHead({
      title: long.length <= 60 ? long : `${a.short} AOG Support (${a.icao})`,
      description: `Emergency aircraft parts and AOG support at ${a.name} (${a.icao}/${a.iata}): how parts get there, customs, and a 24/7 AOG desk to source and deliver.`,
      path: `/aog-support/${a.slug}`,
    });
  },
  component: AirportPage,
});

function AirportPage() {
  const { airport: slug } = Route.useParams();
  const a = getAirport(slug)!;
  // Every airport in the same region, topped up from other regions so each page links on.
  const sameRegion = AIRPORTS.filter((x) => x.region === a.region && x.slug !== a.slug);
  const others = AIRPORTS.filter((x) => x.region !== a.region);
  const nearby = [...sameRegion, ...others.slice(0, Math.max(0, 4 - sameRegion.length))];

  return (
    <PublicLayout aogBar>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `AOG support at ${a.name}`,
            serviceType: "Aircraft on ground parts procurement and delivery",
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: {
              "@type": "Airport",
              name: a.name,
              iataCode: a.iata,
              icaoCode: a.icao,
              address: {
                "@type": "PostalAddress",
                addressLocality: a.city,
                addressCountry: a.country,
              },
            },
            url: `${SITE_URL}/aog-support/${a.slug}`,
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "AOG support by airport", path: "/aog-support" },
            { name: a.short, path: `/aog-support/${a.slug}` },
          ]),
          faqLd(a.faqs),
        ])}
      />

      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Link to="/aog-support" className="hover:underline">
              AOG support by airport
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white/80">
              {a.icao} · {a.iata}
            </span>
          </nav>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
            AOG support at <span className="text-accent">{a.short}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">{a.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/aog-request"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-white px-8 py-4 text-sm font-semibold text-[#001b2e] hover:bg-white/90"
            >
              Submit an AOG request <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <AogProofStrip className="mt-10" />
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">How parts reach {a.short}</h2>
            <p className="mt-5 text-sm leading-7 text-foreground/80">{a.cargoRoute}</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-foreground/80">
              {a.localNotes.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground">
              Compare the options in{" "}
              <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
                AOG logistics: OBC, NFO and charter
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Customs and paperwork</h2>
            <p className="mt-5 text-sm leading-7 text-foreground/80">{a.customs}</p>
            <p className="mt-4 text-sm leading-7 text-foreground/80">
              Every part is checked for the release certificate your engineer needs (EASA Form 1,
              FAA 8130-3 or UK CAA Form 1) before it leaves the supplier. More in{" "}
              <Link
                to="/blog/aog-customs-clearance-for-aircraft-parts"
                className="font-semibold text-accent hover:underline"
              >
                AOG customs clearance
              </Link>
              .
            </p>
            <h3 className="mt-8 text-sm font-semibold">Common aircraft at {a.short}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {a.airframes.map((k) => (
                <Link
                  key={k}
                  to="/parts/$airframe"
                  params={{ airframe: k }}
                  className="rounded-full border border-border px-4 py-1.5 text-sm font-semibold hover:border-accent/50"
                >
                  {AIRFRAME_LABELS[k] ?? k} AOG
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight">{a.short} AOG questions</h2>
          <dl className="mt-8 space-y-8">
            {a.faqs.map((f) => (
              <div key={f.q}>
                <dt className="text-base font-semibold text-foreground">{f.q}</dt>
                <dd className="mt-2 text-sm leading-7 text-foreground/80">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-muted-foreground">
            Send the part number, aircraft and <span className="font-mono">{a.icao}</span> as the
            delivery point. Read{" "}
            <Link
              to="/blog/how-to-submit-an-aog-request"
              className="font-semibold text-accent hover:underline"
            >
              how to submit an AOG request
            </Link>{" "}
            or see what is{" "}
            <Link to="/parts-list" className="font-semibold text-accent hover:underline">
              in stock now
            </Link>
            .
          </p>
        </div>
      </section>

      {nearby.length > 0 && (
        <section className="bg-background">
          <div className="mx-auto max-w-5xl px-6 py-14">
            <h2 className="text-lg font-bold tracking-tight">
              {sameRegion.length > 0
                ? `More AOG support in ${a.region}`
                : "More AOG support locations"}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {nearby.map((x) => (
                <Link
                  key={x.slug}
                  to="/aog-support/$airport"
                  params={{ airport: x.slug }}
                  className="rounded-full border border-border px-4 py-1.5 text-sm font-semibold hover:border-accent/50"
                >
                  {x.short} ({x.icao})
                </Link>
              ))}
              <Link
                to="/aog-support"
                className="rounded-full px-4 py-1.5 text-sm font-semibold text-accent hover:underline"
              >
                All airports
              </Link>
            </div>
          </div>
        </section>
      )}
    </PublicLayout>
  );
}

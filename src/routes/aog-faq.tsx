import { createFileRoute, Link } from "@tanstack/react-router";
import { AogProofStrip } from "@/components/site/AogProofStrip";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Eyebrow } from "@/components/site/Section";
import { AOG_FAQ_GROUPS, AOG_FAQ_ITEMS } from "@/lib/aog-faq";
import { SITE_URL, breadcrumbLd, faqLd, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/aog-faq")({
  head: () =>
    pageHead({
      title: "AOG FAQ: Aircraft On Ground Parts Questions Answered",
      description:
        "Straight answers on AOG parts: what to do when grounded, who to call at 3 am, delivery times, paperwork, dangerous goods, customs and what AOG support costs.",
      path: "/aog-faq",
    }),
  component: AogFaqPage,
});

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AogFaqPage() {
  return (
    <PublicLayout aogBar>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          { ...faqLd(AOG_FAQ_ITEMS), "@id": `${SITE_URL}/aog-faq#faq`, url: `${SITE_URL}/aog-faq` },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "AOG service", path: "/aog" },
            { name: "AOG FAQ", path: "/aog-faq" },
          ]),
        ])}
      />

      <section className="brand-dark bg-[#001b2e] text-white">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Eyebrow>AOG FAQ · 24/7 AOG Desk</Eyebrow>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
            AOG questions, <span className="text-accent">answered straight.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
            What to do when an aircraft is grounded, how fast parts can move, what paperwork to
            expect and what it costs. Written by the Aircraft Program AOG desk, which sources parts
            for business jets, turboprops and helicopters around the clock.
          </p>
          <AogProofStrip className="mt-10" />
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <nav aria-label="Topics" className="flex flex-wrap gap-2">
            {AOG_FAQ_GROUPS.map((g) => (
              <a
                key={g.title}
                href={`#${slugify(g.title)}`}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-accent/40 hover:text-accent"
              >
                {g.title}
              </a>
            ))}
          </nav>

          <div className="mt-12 space-y-14">
            {AOG_FAQ_GROUPS.map((g) => (
              <div key={g.title} id={slugify(g.title)} className="scroll-mt-24">
                <h2 className="text-2xl font-bold tracking-tight">{g.title}</h2>
                <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
                  {g.items.map((item) => (
                    <div key={item.q} id={slugify(item.q)} className="scroll-mt-24 p-5 md:p-6">
                      <h3 className="text-base font-semibold">{item.q}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.a}</p>
                      {item.link && (
                        <a
                          href={item.link.to}
                          className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
                        >
                          {item.link.label} →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-lg border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl font-bold tracking-tight">Aircraft on the ground right now?</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Send the part number, registration and airport. The desk answers within minutes and
              nothing is ordered until you approve an option.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/aog-request"
                className="inline-flex items-center justify-center rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                Submit an AOG request
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center justify-center rounded-sm border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted/60"
              >
                Read the AOG guides
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

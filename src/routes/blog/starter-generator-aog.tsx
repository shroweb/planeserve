import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("starter-generator-aog")!;

const FAQS = [
  {
    q: "Can I fly with a failed starter generator?",
    a: "That depends on the aircraft, its MEL and your operator's procedures. On many twins, dispatch relief for one generator is limited or has conditions. Your maintenance organisation and the MEL decide, not the parts supplier.",
  },
  {
    q: "Is an exchange starter generator cheaper than buying one?",
    a: "Usually the upfront price is lower, but you return your failed unit as a core. If the core is beyond economical repair or late, extra charges can apply, so check the exchange terms before you approve.",
  },
  {
    q: "What does the AOG desk need to source a starter generator?",
    a: "The part number from the unit or the illustrated parts catalogue, the aircraft type and serial, the engine model, the delivery airport, and whether you want exchange, overhauled outright or new.",
  },
];

export const Route = createFileRoute("/blog/starter-generator-aog")({
  head: () =>
    pageHead({
      title: "Starter Generator AOG: Sourcing Guide | Aircraft Program",
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: Article,
});

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
      <p>{children}</p>
    </div>
  );
}

function Article() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="ATA 24 · Electrical Power"
      title="Starter Generator AOG:"
      accent="Exchange, Overhaul or Buy Outright"
      intro={
        <>
          Starter generators start the engine and then supply DC power, so a failure stops the
          aircraft from starting or dispatching. They are{" "}
          <strong className="font-semibold text-white">
            one of the most common rotables behind a turboprop or light jet AOG
          </strong>
          .
        </>
      }
      readTime="5 min read"
      audience="Maintenance controllers, DOMs & flight departments"
    >
      <Section title="Why they fail">
        <p>
          Starter generators work hard on every start and run continuously in flight. Typical causes
          of removal include worn brushes, bearing wear, overheating after repeated start attempts,
          and failures of the generator control unit that look like a generator fault.
        </p>
        <p>
          Troubleshoot before you order. If the fault is in the control unit or wiring, a new
          starter generator will not fix it.
        </p>
      </Section>

      <Section title="Get the part number right">
        <p>
          Starter generators are specific to the engine and aircraft installation. Similar-looking
          units may differ by dash number, mounting, cooling or output rating. Order against the
          part number on the data plate or in the illustrated parts catalogue, and tell the desk the
          engine model. Each{" "}
          <Link to="/aog" className="font-semibold text-accent hover:underline">
            airframe page
          </Link>{" "}
          lists the engine platforms we cover.
        </p>
      </Section>

      <Section title="Exchange, overhauled or new">
        <Bullet>
          <strong className="font-semibold text-foreground">Exchange:</strong> often the fastest
          route. You receive a serviceable unit and return your failed one as a core.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Overhauled outright:</strong> you keep
          the unit and pay no core charge, usually at a higher upfront price.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">New:</strong> sometimes the only option
          for newer types, and lead times vary.
        </Bullet>
        <p>
          Read{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs outright purchase
          </Link>{" "}
          for how core charges and return deadlines work.
        </p>
      </Section>

      <Section title="Paperwork to expect">
        <p>
          A serviceable or overhauled unit should come with a release certificate your maintenance
          organisation accepts, such as an FAA 8130-3, an EASA Form 1, a UK CAA Form 1, or a dual
          release. See{" "}
          <Link
            to="/blog/easa-form-1-vs-faa-8130-3"
            className="font-semibold text-accent hover:underline"
          >
            release certificates explained
          </Link>
          .
        </p>
      </Section>

      <Section title="Send it to the desk">
        <p>
          Send the part number, aircraft and engine details, and delivery airport through the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request form
          </Link>
          . You get options with supplier, condition, paperwork, lead time and price before anything
          is ordered.
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

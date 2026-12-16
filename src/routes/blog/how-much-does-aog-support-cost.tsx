import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("how-much-does-aog-support-cost")!;

const FAQS = [
  {
    q: "How much does retained AOG support cost with Aircraft Program?",
    a: "US$100 a month or US$1,000 a year per enrolled aircraft. There is no per-request or per-case fee for enrolled aircraft.",
  },
  {
    q: "Can I use the desk without enrolling?",
    a: "Yes. One-off requests carry a handling fee of US$150 to US$250 per request, plus the part cost and sourcing commission.",
  },
  {
    q: "Is the part price included in the fee?",
    a: "No. The program fee pays for the desk. The part, freight, any exchange or core charges, and duties are paid per event, and every option shows them with our fixed sourcing fee before you approve.",
  },
  {
    q: "When is retained cover worth it?",
    a: "If an aircraft has even one AOG event a year, the one-off handling fee plus the time spent gathering aircraft details on the night usually outweighs the cost of cover. The bigger saving is time: the desk already holds the aircraft profile and can go to suppliers straight away.",
  },
];

export const Route = createFileRoute("/blog/how-much-does-aog-support-cost")({
  head: () =>
    pageHead({
      title: "How Much Does AOG Support Cost? | Aircraft Program",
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
      eyebrow="Pricing · AOG Support"
      title="How Much Does AOG Support Cost?"
      accent="Retained Cover vs One-Off Requests"
      intro={
        <>
          AOG support pricing is often hard to find. Here is exactly what Aircraft Program charges,
          what sits on top of it, and{" "}
          <strong className="font-semibold text-white">
            how to compare it with the cost of a day on the ground
          </strong>
          .
        </>
      }
      readTime="5 min read"
      audience="Owners, operators & flight departments"
    >
      <Section title="The short answer">
        <Bullet>
          <strong className="font-semibold text-foreground">Retained cover:</strong> US$100 a month
          or US$1,000 a year per aircraft, with no per-request fee.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">One-off request:</strong> a handling fee
          of US$150 to US$250 per request, plus the part cost and sourcing commission.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">In both cases:</strong> the part,
          freight, any exchange or core charges, and import duties are paid per event.
        </Bullet>
        <p>
          Full details are on the{" "}
          <Link to="/pricing" className="font-semibold text-accent hover:underline">
            pricing page
          </Link>
          .
        </p>
      </Section>

      <Section title="What the program fee pays for">
        <p>
          The monthly or annual fee pays for a desk that already knows your aircraft. Serial
          numbers, engine details, registry, and your maintenance and insurance contacts are on file
          before anything goes wrong, so the first hour of an AOG event is spent with suppliers, not
          on forms.
        </p>
        <p>
          It also covers unlimited AOG requests for that aircraft, round-the-clock access to the
          desk, and a{" "}
          <Link
            to="/blog/digital-parts-passport-resale-value"
            className="font-semibold text-accent hover:underline"
          >
            Parts Passport
          </Link>{" "}
          record for every part sourced.
        </p>
      </Section>

      <Section title="What you pay per event">
        <p>
          Every option we send shows the supplier route, release paperwork, lead time, price and our
          fixed sourcing fee before you approve. The fee does not change with the option you choose,
          so there is no reason for us to push one supplier over another.
        </p>
        <p>The per-event costs are usually:</p>
        <Bullet>The part itself: new, overhauled, serviceable or exchange.</Bullet>
        <Bullet>
          Exchange and core charges if you take an exchange unit. See{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs outright purchase
          </Link>
          .
        </Bullet>
        <Bullet>
          Freight: courier, next flight out or charter, depending on urgency. See{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics
          </Link>
          .
        </Bullet>
        <Bullet>
          Import duties, taxes and brokerage where the part crosses a border. See{" "}
          <Link
            to="/blog/aog-customs-clearance-for-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            AOG customs clearance
          </Link>
          .
        </Bullet>
      </Section>

      <Section title="Retained or one-off?">
        <p>
          A one-off request suits an aircraft that rarely goes AOG, or an operator trying the desk
          for the first time. Retained cover suits aircraft that fly regularly away from base, where
          the time saved on the first call matters most.
        </p>
        <p>
          To weigh it up, set the annual fee against what a day on the ground costs you in
          replacement lift, crew and lost trips. Our guide to the{" "}
          <Link to="/blog/cost-of-aog" className="font-semibold text-accent hover:underline">
            cost of AOG
          </Link>{" "}
          walks through those numbers.
        </p>
        <p>
          You can{" "}
          <Link to="/enrol" className="font-semibold text-accent hover:underline">
            enrol an aircraft
          </Link>{" "}
          in a few minutes, or send a one-off request through the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG desk
          </Link>
          .
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aircraft-parts-exchange-vs-purchase")!;

export const Route = createFileRoute("/blog/aircraft-parts-exchange-vs-purchase")({
  head: () =>
    pageHead({
      title: "Aircraft Parts Exchange, Outright Purchase or Loan?",
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: ExchangeVsPurchase,
});

function ExchangeVsPurchase() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="Commercial · Spares Decisions"
      title="Aircraft Parts Exchange vs Purchase vs Loan:"
      accent="Choosing Under Pressure"
      intro={
        <>
          When a rotable fails, the first quote often arrives with a choice of structures.{" "}
          <strong className="font-semibold text-white">Aircraft parts exchange</strong>, outright
          purchase and loan have different cash and risk profiles, and the wrong one can add an
          unexpected invoice later.
        </>
      }
      readTime="5 min read"
      audience="Directors of maintenance & flight department finance"
    >
      <Section title="The three structures">
        <Bullet
          title="Outright purchase."
          body="You buy the part and own it. This has the highest upfront cost, but there is no core to return and no clock running."
        />
        <Bullet
          title="Standard exchange."
          body="You pay an exchange fee and send back your removed unit (the core) within an agreed period. The supplier then repairs or overhauls it."
        />
        <Bullet
          title="Loan."
          body="You use a unit while your own part is being repaired, usually for a daily or fixed fee, then return it."
        />
      </Section>

      <Section title="Where core terms bite">
        <p>Most surprises come from the core, not the headline price. Ask about:</p>
        <Bullet body="The return deadline and any late-return charges." />
        <Bullet body="What happens if the core is found beyond economic repair, and how that is charged." />
        <Bullet body="Whether the core needs paperwork, tags or logbook entries to be accepted." />
        <Bullet body="Who pays for freight in each direction." />
      </Section>

      <Section title="How to choose">
        <p>
          Purchase can make sense when the part is inexpensive relative to downtime, or the old unit
          is not worth repairing. Exchange often suits a rotable where the core still has value.
          Loan can bridge the gap when your own unit is being repaired and the aircraft needs to fly
          sooner.
        </p>
        <p>
          Whichever you choose, compare total cost, including freight and the cost of the aircraft
          staying grounded, using the model in our{" "}
          <Link to="/blog/cost-of-aog" className="font-semibold text-accent hover:underline">
            cost of AOG guide
          </Link>
          .
        </p>
      </Section>

      <Section title="How we handle it">
        <p>
          As your disclosed agent, we set out the structure, fees and core terms before you approve
          and manage the core return afterwards. See how it works on the{" "}
          <Link to="/parts-sourcing" className="font-semibold text-accent hover:underline">
            parts sourcing desk
          </Link>
          .
        </p>
      </Section>
    </ArticleLayout>
  );
}

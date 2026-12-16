import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aircraft-windshield-aog")!;

const FAQS = [
  {
    q: "Is a cracked windshield always an AOG?",
    a: "Not always. Whether the aircraft can fly depends on which ply is damaged, the size and location of the damage, and the limits in the aircraft's maintenance manual. Your maintenance organisation makes that call.",
  },
  {
    q: "Why do windshields take so long to source?",
    a: "They are specific to the aircraft type and position, expensive to hold in stock, and large and fragile to ship. New units can have long lead times, so overhauled or serviceable units are often the faster option.",
  },
  {
    q: "What does the desk need to source a windshield?",
    a: "The part number, the position (left, right or centre), the aircraft type and serial, any heater or modification details, the delivery airport, and how the aircraft will be positioned for fitting.",
  },
];

export const Route = createFileRoute("/blog/aircraft-windshield-aog")({
  head: () =>
    pageHead({
      title: "Aircraft Windshield AOG: Sourcing Guide | Aircraft Program",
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
      eyebrow="ATA 56 · Windows"
      title="Aircraft Windshield AOG:"
      accent="Cracks, Delamination and Sourcing"
      intro={
        <>
          A windshield problem can ground an aircraft at short notice, and the replacement is{" "}
          <strong className="font-semibold text-white">
            large, fragile and rarely held close to where you are
          </strong>
          . Planning the sourcing and the shipping together saves days.
        </>
      }
      readTime="5 min read"
      audience="Maintenance controllers, DOMs & flight departments"
    >
      <Section title="What grounds a windshield">
        <Bullet>Cracks from bird strikes, hail or stone damage.</Bullet>
        <Bullet>Delamination or bubbling between the plies.</Bullet>
        <Bullet>Failed heating elements, needed for anti-ice and demisting.</Bullet>
        <Bullet>Arcing or overheating at the heater connections.</Bullet>
        <p>
          Some damage is within limits, or can be deferred under the MEL. Your maintenance
          organisation should assess it against the aircraft&apos;s maintenance manual before you
          commit to a replacement. See{" "}
          <Link
            to="/blog/mel-deferral-and-aog"
            className="font-semibold text-accent hover:underline"
          >
            MEL deferral and AOG
          </Link>
          .
        </p>
      </Section>

      <Section title="Why lead times are long">
        <p>
          Windshields are specific to the aircraft type and position, and costly to hold in stock.
          New units can take a long time to build, so serviceable and overhauled units are often the
          fastest route back into service. Repair of your own unit may be possible for some faults,
          but it takes time.
        </p>
      </Section>

      <Section title="Shipping a large, fragile part">
        <p>
          Windshields usually travel in dedicated crates and may be too large for some next flight
          out or courier options. Agree the route and packaging when you approve the part, and make
          sure the fitting team, sealant and any special tooling are ready when it lands. See{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics
          </Link>{" "}
          and our{" "}
          <Link
            to="/blog/aviation-sealants-guide"
            className="font-semibold text-accent hover:underline"
          >
            aviation sealants guide
          </Link>
          .
        </p>
      </Section>

      <Section title="Send it to the desk">
        <p>
          Send the part number, position, aircraft details and delivery airport through the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request form
          </Link>
          . You get options with supplier, condition, release paperwork, lead time, crate size and
          price before anything is ordered.
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

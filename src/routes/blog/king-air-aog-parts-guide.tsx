import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("king-air-aog-parts-guide")!;

export const Route = createFileRoute("/blog/king-air-aog-parts-guide")({
  head: () =>
    pageHead({
      title: "King Air AOG Parts Guide: Fast-Tracking Turboprop Components",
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
      eyebrow="Fleet Guide \u00b7 Turboprop"
      title="King Air AOG Parts Guide:"
      accent="Fast-Tracking Critical Turboprop Components"
      intro={
        <>
          The King Air is widely used for charter, air ambulance and utility flying, often from
          airfields with limited support. That makes an early, well-documented{" "}
          <strong className="font-semibold text-white">King Air AOG</strong> request more valuable.
        </>
      }
      readTime="5 min read"
      audience="King Air operators, charter fleets & air ambulance services"
    >
      <Section title="Who operates it">
        <p>
          King Air aircraft range from the C90 to the 360 and are operated by owners, charter
          companies and special-mission operators. Parts demand varies with the variant and how the
          aircraft is flown.
        </p>
        <Bullet>King Air C90 / E90</Bullet>
        <Bullet>King Air B200 / 250 / 260</Bullet>
        <Bullet>King Air 300 / 350 / 350i</Bullet>
        <Bullet>King Air 360</Bullet>
      </Section>
      <Section title="Systems that often drive AOG requests">
        <p>
          These are components operators commonly ask about. Your own fault history and maintenance
          manual decide what applies to your aircraft.
        </p>
        <Bullet>
          Engine accessories such as starter-generators, fuel control units and bleed air valves.
        </Bullet>
        <Bullet>Landing gear components, including actuators and position switches.</Bullet>
        <Bullet>Ice and rain protection, including pneumatic de-ice boots and controllers.</Bullet>
        <Bullet>Brakes and electrical power components.</Bullet>
      </Section>
      <Section title="Sourcing tips">
        <Bullet>
          Quote the part number from the illustrated parts catalogue, with the aircraft serial
          number and any service bulletin status.
        </Bullet>
        <Bullet>
          Ask whether an exchange is available and agree the core terms up front. See{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs purchase vs loan
          </Link>
          .
        </Bullet>
        <Bullet>
          Confirm release paperwork suits your registry before ordering. See{" "}
          <Link
            to="/blog/easa-form-1-vs-faa-8130-3"
            className="font-semibold text-accent hover:underline"
          >
            EASA Form 1 vs FAA 8130-3
          </Link>
          .
        </Bullet>
      </Section>
      <Section title="Next step">
        <p>
          See the{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "king-air" }}
            className="font-semibold text-accent hover:underline"
          >
            King Air AOG parts page
          </Link>{" "}
          for typical component areas and a request form, or send an{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request
          </Link>{" "}
          directly. Operators who{" "}
          <Link to="/enrol" className="font-semibold text-accent hover:underline">
            enrol in advance
          </Link>{" "}
          have the aircraft profile on file before they need it.
        </p>
      </Section>
    </ArticleLayout>
  );
}

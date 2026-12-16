import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("falcon-aog-parts-guide")!;

export const Route = createFileRoute("/blog/falcon-aog-parts-guide")({
  head: () =>
    pageHead({
      title: "Falcon AOG Parts Guide: Sourcing for 900, 2000 and 7X",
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
      eyebrow="Fleet Guide \u00b7 Falcon"
      title="Falcon AOG Parts Guide:"
      accent="Sourcing for Falcon 900, 2000 and 7X"
      intro={
        <>
          Falcon operators often fly between Europe and North America, so a{" "}
          <strong className="font-semibold text-white">Falcon AOG</strong> can involve parts,
          paperwork and customs on two continents.
        </>
      }
      readTime="5 min read"
      audience="Falcon flight departments & management companies"
    >
      <Section title="Who operates it">
        <p>
          Falcons are operated by corporate flight departments and management companies with
          cross-border schedules. The origin of a part and its release documents affect how easily
          it can be fitted and shipped.
        </p>
        <Bullet>Falcon 900B / 900EX / 900LX</Bullet>
        <Bullet>Falcon 2000 / 2000EX / 2000LX</Bullet>
        <Bullet>Falcon 7X / 8X</Bullet>
        <Bullet>Falcon 50 / 50EX</Bullet>
      </Section>
      <Section title="Systems that often drive AOG requests">
        <p>
          These are components operators commonly ask about. Your own fault history and maintenance
          manual decide what applies to your aircraft.
        </p>
        <Bullet>Avionics and cockpit display components.</Bullet>
        <Bullet>Hydraulic pumps, accumulators and valves.</Bullet>
        <Bullet>Thrust reverser actuators and sensors.</Bullet>
        <Bullet>Environmental and electrical components.</Bullet>
      </Section>
      <Section title="Sourcing tips">
        <Bullet>
          Confirm which release certificates your aircraft's regulator accepts before ordering. See{" "}
          <Link
            to="/blog/easa-form-1-vs-faa-8130-3"
            className="font-semibold text-accent hover:underline"
          >
            EASA Form 1 vs FAA 8130-3
          </Link>
          .
        </Bullet>
        <Bullet>
          Plan customs paperwork at the quote stage. See{" "}
          <Link
            to="/blog/aog-customs-clearance-for-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            AOG customs clearance
          </Link>
          .
        </Bullet>
        <Bullet>
          Ask for the supplier's name before you approve. See{" "}
          <Link
            to="/blog/aog-desk-vs-parts-broker"
            className="font-semibold text-accent hover:underline"
          >
            AOG desk vs parts broker
          </Link>
          .
        </Bullet>
      </Section>
      <Section title="Next step">
        <p>
          See the{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "falcon" }}
            className="font-semibold text-accent hover:underline"
          >
            Falcon AOG parts page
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

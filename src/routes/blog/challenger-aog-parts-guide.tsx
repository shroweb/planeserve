import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("challenger-aog-parts-guide")!;

export const Route = createFileRoute("/blog/challenger-aog-parts-guide")({
  head: () =>
    pageHead({
      title: "Challenger AOG Parts Guide: Super-Midsize Procurement",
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
      eyebrow="Fleet Guide \u00b7 Challenger"
      title="Challenger AOG Parts Guide:"
      accent="Overcoming Supply Bottlenecks"
      intro={
        <>
          Challenger aircraft often fly demanding schedules, so a{" "}
          <strong className="font-semibold text-white">Challenger AOG</strong> costs more per day of
          downtime. A clear sourcing plan helps limit that.
        </>
      }
      readTime="5 min read"
      audience="Challenger operators & corporate flight departments"
    >
      <Section title="Who operates it">
        <p>
          Challengers and Globals serve corporate flight departments and charter operators on longer
          sectors, where an off-base grounding can be hard to resolve quickly.
        </p>
        <Bullet>Challenger 300 / 350 / 3500</Bullet>
        <Bullet>Challenger 604 / 605 / 650</Bullet>
        <Bullet>Global Express / XRS</Bullet>
        <Bullet>Global 5000 / 6000 / 7500</Bullet>
      </Section>
      <Section title="Systems that often drive AOG requests">
        <p>
          These are components operators commonly ask about. Your own fault history and maintenance
          manual decide what applies to your aircraft.
        </p>
        <Bullet>Hydraulic power components such as pumps and valves.</Bullet>
        <Bullet>Landing gear and brake assemblies.</Bullet>
        <Bullet>Electrical power, including generators and control units.</Bullet>
        <Bullet>Flight-control and avionics components.</Bullet>
      </Section>
      <Section title="Sourcing tips">
        <Bullet>
          Decide early between exchange and repair-and-return, and agree core terms. See{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs purchase vs loan
          </Link>
          .
        </Bullet>
        <Bullet>
          For older components, ask for the full history. See{" "}
          <Link
            to="/blog/aircraft-parts-traceability"
            className="font-semibold text-accent hover:underline"
          >
            aircraft parts traceability
          </Link>
          .
        </Bullet>
        <Bullet>
          Check whether PMA options are acceptable to your lessor or registry. See{" "}
          <Link
            to="/blog/pma-vs-oem-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            PMA vs OEM
          </Link>
          .
        </Bullet>
      </Section>
      <Section title="Next step">
        <p>
          See the{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "challenger" }}
            className="font-semibold text-accent hover:underline"
          >
            Challenger AOG parts page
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

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("citation-aog-parts-guide")!;

export const Route = createFileRoute("/blog/citation-aog-parts-guide")({
  head: () =>
    pageHead({
      title: "Citation AOG Parts Guide: Avionics, Brakes & Actuators",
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
      eyebrow="Fleet Guide \u00b7 Citation"
      title="Citation AOG Parts Guide:"
      accent="Avionics, Actuators and Brakes"
      intro={
        <>
          The Citation family covers a wide range of aircraft from light jets to large-cabin models.
          A <strong className="font-semibold text-white">Citation AOG</strong> is easier to resolve
          when the model, serial number and part number are clear from the first call.
        </>
      }
      readTime="5 min read"
      audience="Citation operators, charter companies & management firms"
    >
      <Section title="Who operates it">
        <p>
          Citations are operated by owner-flyers, flight departments and charter fleets in many
          countries. Parts availability can differ sharply between a current model and an older one.
        </p>
        <Bullet>Citation CJ2 / CJ3 / CJ4</Bullet>
        <Bullet>Citation XLS / XLS+</Bullet>
        <Bullet>Citation Latitude</Bullet>
        <Bullet>Citation Sovereign / Longitude</Bullet>
      </Section>
      <Section title="Systems that often drive AOG requests">
        <p>
          These are components operators commonly ask about. Your own fault history and maintenance
          manual decide what applies to your aircraft.
        </p>
        <Bullet>Flight displays, controllers and other avionics line-replaceable units.</Bullet>
        <Bullet>Brake assemblies and landing gear components.</Bullet>
        <Bullet>Flap and flight-control actuators.</Bullet>
        <Bullet>Environmental and windshield heat components.</Bullet>
      </Section>
      <Section title="Sourcing tips">
        <Bullet>
          Identify the exact model and avionics configuration. Two aircraft of the same model can
          differ.
        </Bullet>
        <Bullet>
          If the manufacturer is on backorder, ask about certified independent stock and rotable
          pools, and compare them on documentation.
        </Bullet>
        <Bullet>
          Compare delivery routes and timing using{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics
          </Link>
          .
        </Bullet>
      </Section>
      <Section title="Next step">
        <p>
          See the{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "citation" }}
            className="font-semibold text-accent hover:underline"
          >
            Citation AOG parts page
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

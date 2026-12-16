import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("helicopter-aog-parts-support")!;

export const Route = createFileRoute("/blog/helicopter-aog-parts-support")({
  head: () =>
    pageHead({
      title: "Helicopter AOG Support: Sourcing Critical Spares",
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
      eyebrow="Fleet Guide \u00b7 Rotary"
      title="Helicopter AOG Support:"
      accent="Sourcing Critical Gearbox, Rotor and Engine Spares"
      intro={
        <>
          Rotary-wing AOG has its own character: many components are life-limited, and the aircraft
          types and parts supply chains are different. This guide covers a{" "}
          <strong className="font-semibold text-white">helicopter AOG</strong> from the parts side.
        </>
      }
      readTime="5 min read"
      audience="Corporate, VIP & utility helicopter operators"
    >
      <Section title="Who operates it">
        <p>
          Corporate and VIP helicopters are operated by owners, management companies and charter
          operators. Maintenance is performed by approved maintenance organisations, while Aircraft
          Program supports with parts procurement and documentation.
        </p>
        <Bullet>Leonardo AW109 / AW139</Bullet>
        <Bullet>Airbus H125 / H130 / H145</Bullet>
        <Bullet>Bell 407 / 429</Bullet>
        <Bullet>Sikorsky S-76</Bullet>
      </Section>
      <Section title="Systems that often drive AOG requests">
        <p>
          These are components operators commonly ask about. Your own fault history and maintenance
          manual decide what applies to your aircraft.
        </p>
        <Bullet>
          Rotor and drive-system components such as pitch links, couplings and gearbox parts.
        </Bullet>
        <Bullet>Electrical power, including starter-generators and inverters.</Bullet>
        <Bullet>Engine fuel and control components.</Bullet>
        <Bullet>Avionics and sensors.</Bullet>
      </Section>
      <Section title="Sourcing tips">
        <Bullet>
          Check life limits and component history before you accept a part. See{" "}
          <Link
            to="/blog/aircraft-parts-traceability"
            className="font-semibold text-accent hover:underline"
          >
            aircraft parts traceability
          </Link>
          .
        </Bullet>
        <Bullet>
          Quote part numbers against the illustrated parts catalogue and your aircraft
          configuration.
        </Bullet>
        <Bullet>
          Agree exchange and core terms in advance. See{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs purchase vs loan
          </Link>
          .
        </Bullet>
      </Section>
      <Section title="Next step">
        <p>
          See the{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "helicopter" }}
            className="font-semibold text-accent hover:underline"
          >
            Helicopter AOG parts page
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

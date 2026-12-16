import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aircraft-battery-aog-sourcing")!;

export const Route = createFileRoute("/blog/aircraft-battery-aog-sourcing")({
  head: () =>
    pageHead({
      title: "Aircraft Battery AOG: Sourcing and Shipping Guide",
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
      eyebrow="Consumables \u00b7 Emergency Sourcing"
      title="Aircraft Battery AOG:"
      accent="Sourcing and Shipping Under Pressure"
      intro={
        <>
          A flat or failed battery can ground an aircraft as surely as a failed actuator. The extra
          complication is that{" "}
          <strong className="font-semibold text-white">
            aircraft batteries are regulated goods
          </strong>
          , which affects how quickly a replacement can move.
        </>
      }
      readTime="5 min read"
      audience="Line maintenance, flight crews & flight departments"
    >
      <Section title="Why batteries ground aircraft">
        <p>
          Batteries are used for engine starts, standby power and emergency systems, so a weak or
          failed unit is a dispatch issue. Cold weather lowers capacity, which is why battery faults
          often appear on the first start of the day.
        </p>
        <p>
          Because replacement is routine, the real delay is usually availability of the right type
          and the transport rules, not the repair.
        </p>
      </Section>
      <Section title="Know your battery type">
        <Bullet>
          <strong className="font-semibold text-foreground">Lead-acid:</strong> common on many
          piston and light turbine aircraft.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Nickel-cadmium (NiCd):</strong> used on
          many business jets and turboprops.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Lithium-ion:</strong> increasingly
          fitted to newer types and as standby units.
        </Bullet>
        <p>
          Always order against the part number in the aircraft's illustrated parts catalogue.
          Physically similar batteries may not be approved for your aircraft.
        </p>
      </Section>
      <Section title="Shipping is the hard part">
        <p>
          Batteries are dangerous goods in air transport. Carriers must accept them, and packaging,
          labelling and documentation have to follow the applicable regulations for that battery
          chemistry.
        </p>
        <p>
          That can limit which airlines, routes and couriers are usable, and can rule out next
          flight out on some services. Plan transport at the time you source the battery, not
          afterwards.
        </p>
      </Section>
      <Section title="Practical steps">
        <Bullet>
          Confirm the exact part number and any approved alternatives with your maintenance
          organisation.
        </Bullet>
        <Bullet>
          Ask the supplier what documentation the battery will ship with, including release
          paperwork for new or overhauled units.
        </Bullet>
        <Bullet>
          Check the carrier and route accept the shipment before committing to a delivery time.
        </Bullet>
        <p>
          See{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics
          </Link>{" "}
          for how courier, next flight out and charter compare, and submit a request through the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG desk
          </Link>{" "}
          if you need a battery sourced.
        </p>
      </Section>
    </ArticleLayout>
  );
}

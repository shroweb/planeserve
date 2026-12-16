import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("rotable-vs-expendable-aircraft-parts")!;

export const Route = createFileRoute("/blog/rotable-vs-expendable-aircraft-parts")({
  head: () =>
    pageHead({
      title: "Rotable vs Expendable Aircraft Parts: Sourcing Guide",
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: RotableVsExpendable,
});

function RotableVsExpendable() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="Parts Taxonomy · Procurement Guide"
      title="Rotable vs Expendable Aircraft Parts:"
      accent="How Each Category Is Sourced"
      intro={
        <>
          The difference between{" "}
          <strong className="font-semibold text-white">
            rotable and expendable aircraft parts
          </strong>{" "}
          decides how a part is priced, how long it takes to find and what paperwork it needs. Here
          is how the four common categories differ.
        </>
      }
      readTime="5 min read"
      audience="Procurement, storekeepers & maintenance planners"
    >
      <Section title="The four categories">
        <p>
          Definitions vary between operators, manufacturers and airlines, so treat the list below as
          a working guide and check the terms used in your own maintenance programme.
        </p>
        <Bullet
          title="Rotables."
          body="Serialised, high-value components that are removed, overhauled or repaired and returned to service many times, such as actuators, pumps and starter-generators."
        />
        <Bullet
          title="Repairables."
          body="Parts that can be repaired while it remains economic to do so, such as seats or composite fairings. The decision to repair or replace is a cost judgement."
        />
        <Bullet
          title="Expendables."
          body="Parts replaced rather than repaired when they are removed, such as filters, bearings and bushings."
        />
        <Bullet
          title="Consumables."
          body="Materials used up in the maintenance process: sealants, fluids, tapes, safety wire and similar."
        />
      </Section>

      <Section title="Why the category changes sourcing">
        <Bullet
          title="Rotables"
          body="are often available on exchange or loan, carry core return terms and need full release documentation and history. Our guide to exchange, purchase and loan explains the structures."
        />
        <Bullet
          title="Expendables and consumables"
          body="are usually bought outright and stocked in quantity, but may still need a certificate of conformity and shelf-life information."
        />
        <Bullet
          title="Lead time"
          body="is the practical difference. A missing rotable is an obvious AOG, while a missing consumable can ground an aircraft just as effectively."
        />
      </Section>

      <Section title="Small items cause big delays">
        <p>
          AOG events are not limited to expensive components. A missing seal, fastener, fluid or
          sealant can stop a job part-way through, and the shop may not stock the specific
          specification required. Keeping a short list of the consumables your aircraft type depends
          on is inexpensive insurance.
        </p>
        <p>
          For the paperwork side of both categories, see{" "}
          <Link
            to="/blog/aircraft-parts-traceability"
            className="font-semibold text-accent hover:underline"
          >
            aircraft parts traceability
          </Link>
          . If you need something sourced now, use the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request form
          </Link>
          .
        </p>
      </Section>
    </ArticleLayout>
  );
}

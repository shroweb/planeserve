import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("pma-vs-oem-aircraft-parts")!;

export const Route = createFileRoute("/blog/pma-vs-oem-aircraft-parts")({
  head: () =>
    pageHead({
      title: "PMA vs OEM Aircraft Parts: What Operators Should Know",
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: PmaVsOem,
});

function PmaVsOem() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="Approvals · Owner Guide"
      title="PMA vs OEM Aircraft Parts:"
      accent="What Operators Should Know"
      intro={
        <>
          <strong className="font-semibold text-white">PMA vs OEM aircraft parts</strong> is a
          common question when a quote comes back with two options. Both can be legitimate. What
          matters is approval, your aircraft's requirements and who needs to accept the part.
        </>
      }
      readTime="5 min read"
      audience="Owners, CAMOs & lease managers"
    >
      <Section title="What PMA means">
        <p>
          A Parts Manufacturer Approval (PMA) is an FAA approval that allows a company other than
          the original manufacturer to produce a replacement part for installation on a certificated
          product. A part with PMA approval is eligible for installation on the aircraft models it
          is approved for.
        </p>
        <p>OEM parts come from the aircraft or component manufacturer, or its licensed sources.</p>
      </Section>

      <Section title="Why operators consider PMA">
        <Bullet body="Price and availability can differ from the OEM option, particularly for older aircraft." />
        <Bullet body="Supply can be quicker when the OEM part is on backorder." />
        <Bullet body="Some PMA parts come with their own improvements or warranty terms." />
      </Section>

      <Section title="When to check before buying">
        <Bullet
          title="Registry and regulator."
          body="Acceptance of PMA parts on aircraft registered outside the US is not automatic. Confirm with your CAMO."
        />
        <Bullet
          title="Lease and finance terms."
          body="Lessors and lenders may restrict non-OEM parts or require approval for them."
        />
        <Bullet
          title="Warranty and engine programmes."
          body="Some engine or component programmes require specific parts to keep coverage."
        />
        <Bullet
          title="Resale."
          body="Buyers and their inspectors may look closely at part provenance, so keep the documents."
        />
      </Section>

      <Section title="Paperwork is the same discipline">
        <p>
          Whichever you choose, the part must arrive with the correct release documentation. Read{" "}
          <Link
            to="/blog/easa-form-1-vs-faa-8130-3"
            className="font-semibold text-accent hover:underline"
          >
            EASA Form 1 vs FAA 8130-3
          </Link>{" "}
          for what to check. Our desk can quote both options and confirm acceptance with your
          maintenance organisation before anything is ordered. Start with an{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request
          </Link>
          .
        </p>
      </Section>
    </ArticleLayout>
  );
}

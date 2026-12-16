import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aircraft-parts-traceability")!;

export const Route = createFileRoute("/blog/aircraft-parts-traceability")({
  head: () =>
    pageHead({
      title: "Aircraft Parts Traceability: Back-to-Birth & NIS Explained",
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: PartsTraceability,
});

function PartsTraceability() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="Quality & Safety · Traceability"
      title="Aircraft Parts Traceability:"
      accent="Why Back-to-Birth Trace and NIS Matter"
      intro={
        <>
          <strong className="font-semibold text-white">Aircraft parts traceability</strong> is the
          documented chain that proves where a part came from and what has happened to it. It is
          what lets an engineer fit a component with confidence.
        </>
      }
      readTime="6 min read"
      audience="Quality managers, CAMOs & technical directors"
    >
      <Section title="What traceability means">
        <p>
          A traceable part has records linking it to its manufacturer and recording its life since:
          who made or overhauled it, when, under which approval, and what has happened to it in
          service. Without that chain, a physically correct part may not be fit to install.
        </p>
      </Section>

      <Section title="Back-to-birth trace">
        <p>
          Back-to-birth (BtB) trace is the full history of a part from manufacture. It is expected
          for life-limited parts, where cycles or hours must be proven, and many operators ask for
          it on other critical components too.
        </p>
        <Bullet body="Gaps in the history are a common reason a part is rejected." />
        <Bullet body="Records should match the part and serial number physically on the component." />
        <Bullet body="Life-limit data must be consistent across the paperwork." />
      </Section>

      <Section title="Non-incident statements">
        <p>
          A non-incident statement (NIS) declares that a used part has not been involved in an
          accident or serious incident and has not been exposed to events such as fire or immersion.
          It is typically requested alongside the release certificate for pre-owned components. See{" "}
          <Link
            to="/blog/easa-form-1-vs-faa-8130-3"
            className="font-semibold text-accent hover:underline"
          >
            EASA Form 1 vs FAA 8130-3
          </Link>{" "}
          for the release documents themselves.
        </p>
      </Section>

      <Section title="Suspected unapproved parts">
        <p>
          Suspected unapproved parts (SUPs) are components whose origin or documentation cannot be
          confirmed. They enter the market in many ways, including altered or incomplete paperwork.
          The risk is greatest when speed is prioritised over verification, which is why a clear
          documentation check before dispatch is worth the time.
        </p>
      </Section>

      <Section title="Keeping the record">
        <p>
          Trace documents are only useful if they can be found later. Aircraft Program files the
          release and trace records for every part sourced to your aircraft's{" "}
          <Link to="/parts-passport" className="font-semibold text-accent hover:underline">
            Parts Passport
          </Link>
          , so they are ready for audits and pre-purchase inspections.
        </p>
      </Section>
    </ArticleLayout>
  );
}

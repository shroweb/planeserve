import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aviation-speed-tape")!;

export const Route = createFileRoute("/blog/aviation-speed-tape")({
  head: () =>
    pageHead({
      title: "Aviation Speed Tape: Uses, Limits and Approved Repairs",
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: SpeedTape,
});

function SpeedTape() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="Consumables · Maintenance Explainer"
      title="Aviation Speed Tape:"
      accent="What It Is and When It Is Used"
      intro={
        <>
          Seeing tape on an aircraft surface alarms many passengers. In many cases it is{" "}
          <strong className="font-semibold text-white">speed tape</strong> applied as a controlled,
          temporary repair. Here is what it is and what keeps it legitimate.
        </>
      }
      readTime="4 min read"
      audience="Pilots, owners & maintenance apprentices"
    >
      <Section title="What speed tape is">
        <p>
          Speed tape is an aluminium-foil tape with a pressure-sensitive adhesive. It is designed
          for aviation use, where it must stay attached through airflow, temperature changes and
          exposure to fluids. It is not the same product as ordinary duct tape.
        </p>
      </Section>

      <Section title="When it is used">
        <p>
          Maintenance teams use speed tape for temporary repairs, such as covering minor damage to a
          panel or fairing, or sealing a surface until a permanent repair can be made.
        </p>
        <Bullet body="It must be used within the limits set by the manufacturer's approved maintenance data." />
        <Bullet body="Where it is applied matters. Not every surface or area allows a temporary tape repair." />
        <Bullet body="Use is typically recorded, with a permanent repair planned at the next suitable opportunity." />
      </Section>

      <Section title="What it is not">
        <p>
          Speed tape is not a structural repair and not a substitute for correct maintenance. Tape
          visible on an aircraft is not automatically unsafe, but only an approved process makes it
          acceptable. The aircraft's engineers decide that, not the tape.
        </p>
      </Section>

      <Section title="Why it still matters for AOG">
        <p>
          Approved tapes and similar consumables are exactly the kind of low-cost item that can hold
          up a return to service if the right type is not on hand. This is covered in{" "}
          <Link
            to="/blog/rotable-vs-expendable-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            rotable vs expendable aircraft parts
          </Link>{" "}
          and in our{" "}
          <Link
            to="/blog/private-jet-aog-prevention"
            className="font-semibold text-accent hover:underline"
          >
            fly-away kit checklist
          </Link>
          .
        </p>
      </Section>
    </ArticleLayout>
  );
}

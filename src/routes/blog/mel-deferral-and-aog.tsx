import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("mel-deferral-and-aog")!;

export const Route = createFileRoute("/blog/mel-deferral-and-aog")({
  head: () =>
    pageHead({
      title: "MEL Deferral and AOG: What Can Fly With a Defect",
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
      eyebrow="Operations \u00b7 Dispatch Guide"
      title="MEL Deferral and AOG:"
      accent="What Can Fly With a Defect"
      intro={
        <>
          A <strong className="font-semibold text-white">minimum equipment list (MEL)</strong> lets
          an aircraft dispatch with certain items inoperative under set conditions. Knowing what it
          allows, and where it stops, helps you decide early whether a fault means a repair or an
          AOG.
        </>
      }
      readTime="5 min read"
      audience="Chief pilots, dispatchers & flight departments"
    >
      <Section title="What the MEL is">
        <p>
          The MEL is an operator's approved list of equipment that may be inoperative for a flight,
          based on the manufacturer's master list and accepted by the authority. It states the
          conditions, the operational and maintenance procedures to follow, and the time allowed to
          rectify each item.
        </p>
        <p>
          Always work from your own approved MEL. A generic list or a colleague's memory is not an
          authority to dispatch.
        </p>
      </Section>
      <Section title="Repair interval categories">
        <p>
          Items are given a rectification category. In the common structure used by many
          authorities:
        </p>
        <Bullet>
          <strong className="font-semibold text-foreground">Category A:</strong> the interval is
          specified in the MEL remarks for that item.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Category B:</strong> typically 3
          consecutive calendar days.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Category C:</strong> typically 10
          consecutive calendar days.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Category D:</strong> typically 120
          consecutive calendar days.
        </Bullet>
        <p>
          The day of discovery is normally excluded from the count. Check your MEL for the exact
          wording and any extension rules.
        </p>
      </Section>
      <Section title="Where deferral stops">
        <p>
          Some faults cannot be deferred at all, and others can be deferred only with conditions the
          crew cannot meet at that airport. A part that is not on the MEL, or a defect that affects
          an item the MEL requires to be working, grounds the aircraft until it is fixed.
        </p>
        <p>
          That is the point at which a deferral question becomes an AOG question: what is the part,
          where is it, and how fast can it arrive?
        </p>
      </Section>
      <Section title="Do not let a deferral hide the lead time">
        <p>
          A deferred item still has a clock. If the part is hard to find, start sourcing when you
          defer rather than when the interval is nearly up. Our{" "}
          <Link
            to="/blog/aog-response-checklist"
            className="font-semibold text-accent hover:underline"
          >
            AOG response checklist
          </Link>{" "}
          covers fault logging and triage, and the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request form
          </Link>{" "}
          gets the desk working on a part while the aircraft keeps flying.
        </p>
      </Section>
    </ArticleLayout>
  );
}

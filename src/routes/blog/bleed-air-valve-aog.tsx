import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("bleed-air-valve-aog")!;

const FAQS = [
  {
    q: "Can I dispatch with a failed bleed air valve?",
    a: "Some bleed valves can be deferred under the MEL, often locked in a set position with operating limits. Whether that applies depends on the aircraft, the valve and your operator's MEL, so check with your maintenance organisation first.",
  },
  {
    q: "Why is the modification status important?",
    a: "Bleed valves and controllers are often updated by service bulletin. A unit with a different modification standard may not be interchangeable with the rest of the system, even if the base part number looks the same.",
  },
  {
    q: "What does the desk need to source a bleed valve?",
    a: "The full part number including dash number, any modification or service bulletin status, the aircraft type and serial, engine model, delivery airport, and whether you will take an exchange unit.",
  },
];

export const Route = createFileRoute("/blog/bleed-air-valve-aog")({
  head: () =>
    pageHead({
      title: "Bleed Air Valve AOG: Sourcing Guide | Aircraft Program",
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
      eyebrow="ATA 36 · Pneumatics"
      title="Bleed Air Valve AOG:"
      accent="Sourcing Valves and Controllers Fast"
      intro={
        <>
          Bleed air feeds pressurisation, air conditioning and anti-ice. When a shut-off,
          pressure-regulating or check valve fails, the aircraft may be limited or grounded, and{" "}
          <strong className="font-semibold text-white">
            the right valve is not always on the shelf nearby
          </strong>
          .
        </>
      }
      readTime="5 min read"
      audience="Maintenance controllers, DOMs & flight departments"
    >
      <Section title="Common faults">
        <p>
          Bleed valves run hot and cycle constantly. Faults tend to show up as bleed leak or
          overheat warnings, valves that will not open or close, or pressure that will not regulate.
          Sensors, controllers and ducting can produce the same warnings, so confirm the valve is
          the cause before ordering.
        </p>
      </Section>

      <Section title="Check MEL relief first">
        <p>
          Some bleed valve failures can be deferred under the MEL with the valve secured and
          operating limits applied, for example on altitude or icing conditions. That can buy time
          to source the right unit at a sensible price. Our guide to{" "}
          <Link
            to="/blog/mel-deferral-and-aog"
            className="font-semibold text-accent hover:underline"
          >
            MEL deferral and AOG
          </Link>{" "}
          explains how this works.
        </p>
      </Section>

      <Section title="Part number and modification status">
        <Bullet>Quote the full part number, including the dash number.</Bullet>
        <Bullet>
          Note any service bulletin or modification status. Bleed components are often updated and
          not every standard is interchangeable.
        </Bullet>
        <Bullet>Give the engine model, as bleed valves are often engine specific.</Bullet>
        <p>
          The engine platforms we cover are listed on each{" "}
          <Link to="/aog" className="font-semibold text-accent hover:underline">
            airframe page
          </Link>
          .
        </p>
      </Section>

      <Section title="Exchange is often the quickest route">
        <p>
          Many bleed valves are rotables held in exchange pools. An exchange unit can usually move
          faster than a repair of your own valve, with your unit returned as a core. Check the core
          return deadline and what happens if the core is beyond economical repair. See{" "}
          <Link
            to="/blog/rotable-vs-expendable-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            rotable vs expendable parts
          </Link>
          .
        </p>
      </Section>

      <Section title="Send it to the desk">
        <p>
          Send the part number, modification status, aircraft and engine details and delivery
          airport through the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request form
          </Link>
          . Every option shows the supplier, condition, release paperwork, lead time and price
          before you approve.
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

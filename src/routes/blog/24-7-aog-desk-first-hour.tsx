import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { AOG_EMAIL, AOG_HOTLINE, AOG_HOTLINE_TEL } from "@/components/site/AogProofStrip";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("24-7-aog-desk-first-hour")!;

const FAQS = [
  {
    q: "What is a 24/7 AOG desk?",
    a: "A 24/7 AOG desk is a team that takes urgent aircraft-on-ground requests at any hour, finds the part, checks its paperwork and arranges delivery. It is staffed around the clock rather than relying on an out-of-hours voicemail.",
  },
  {
    q: "Should I call the AOG hotline or send a request?",
    a: "Do both if you can. A call gets a person on the case immediately; a written request with the part number, aircraft details and delivery airport gives the desk something it can send to suppliers without retyping.",
  },
  {
    q: "Does an AOG desk repair the aircraft?",
    a: "Not usually. The desk sources and moves the part. The repair and the return to service are carried out by an approved maintenance organisation, such as a Part 145 or equivalent organisation, which the desk works alongside.",
  },
  {
    q: "How are AOG parts delivered the same day?",
    a: "Most same-day AOG transport uses the next flight out (NFO) from near the supplier, an on-board courier (OBC) who carries the part as baggage, or an emergency air cargo charter when distance and cost justify it.",
  },
];

export const Route = createFileRoute("/blog/24-7-aog-desk-first-hour")({
  head: () =>
    pageHead({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: AogDeskFirstHourPost,
});

function AogDeskFirstHourPost() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="24/7 AOG Desk · Behind the Scenes"
      title="24/7 AOG desk:"
      accent="what happens in the first hour"
      intro={
        <>
          Calling an <strong className="font-semibold text-white">AOG support hotline</strong> at 2
          a.m. should not feel like leaving a message and hoping. This is what a 24/7 AOG desk
          actually does in the first hour after you raise a request, and what you can do to speed it
          up.
        </>
      }
      readTime="6 min read"
      audience="Owners, operators & flight departments"
    >
      <Section title="Minutes 0 to 10: intake and triage">
        <p>
          The first job is to understand the problem well enough to act. The desk confirms the
          aircraft, where it is, what has failed and when it needs to fly. For an enrolled aircraft
          most of that is already on file, so the conversation starts with the fault rather than
          with who you are.
        </p>
        <Bullet
          title="Part identified?"
          body="If the engineer has a part number, the desk checks it against the aircraft and looks for alternates. If not, it works with the maintenance organisation to pin it down."
        />
        <Bullet
          title="Paperwork rules."
          body="The desk confirms which release certificate the installer will accept and whether PMA parts are allowed, so suppliers are only asked for parts that can actually be fitted."
        />
        <Bullet
          title="Deadline."
          body="A departure time changes the plan. A part needed for a morning slot may justify an on-board courier; one needed in three days may not."
        />
        <p>
          You can cut this stage down by sending a complete request. Our guide on{" "}
          <Link
            to="/blog/how-to-submit-an-aog-request"
            className="font-semibold text-accent hover:underline"
          >
            how to submit an AOG request
          </Link>{" "}
          includes a template.
        </p>
      </Section>

      <Section title="Minutes 10 to 30: RFQs to suppliers">
        <p>
          Once the part is clear, the desk sends an urgent RFQ to suppliers likely to hold it:
          distributors, repair stations, exchange pools and, where it makes sense, the manufacturer.
          Each is asked the same things: condition, certificate, price, exchange or outright terms,
          where the part physically sits and when it can leave.
        </p>
        <p>
          That last point matters. A part listed as in stock on another continent can lose to a more
          expensive one two hours away. We explain how to judge those listings in{" "}
          <Link
            to="/blog/aog-part-number-search"
            className="font-semibold text-accent hover:underline"
          >
            reading an AOG part number listing
          </Link>
          .
        </p>
      </Section>

      <Section title="Minutes 30 to 60: checking and comparing offers">
        <p>
          Offers come back at different speeds and in different formats. The desk puts them side by
          side and checks the paperwork on each one: release certificate, trace and any non-incident
          statement. An offer that looks cheapest can carry a core charge or a condition that your
          engineer will not accept.
        </p>
        <p>
          You then get options to approve, with the supplier named and the price shown. Nothing is
          ordered without your approval. That is the difference between a disclosed agent and a
          broker, covered in{" "}
          <Link
            to="/blog/aog-desk-vs-parts-broker"
            className="font-semibold text-accent hover:underline"
          >
            AOG desk vs parts broker
          </Link>
          .
        </p>
      </Section>

      <Section title="In parallel: planning the delivery">
        <p>
          A good desk plans logistics while the quotes are still coming in, not after you approve.
          The main options for same-day AOG transport are:
        </p>
        <Bullet
          title="Next flight out (NFO)."
          body="The part goes as priority cargo on the next scheduled flight. Usually the best balance of speed and cost between major airports."
        />
        <Bullet
          title="On-board courier (OBC)."
          body="A courier carries the part as checked or cabin baggage and hands it over in person. Useful when cargo cut-offs or transfers would add hours."
        />
        <Bullet
          title="Emergency air cargo charter."
          body="A dedicated aircraft or van for remote airfields or very large parts, when the cost of waiting outweighs the cost of the charter."
        />
        <p>
          Customs, dangerous goods and ramp access can all add delay, so they are planned at the
          same time. See{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics: OBC, NFO and charter
          </Link>{" "}
          and{" "}
          <Link
            to="/blog/aog-customs-clearance-for-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            AOG customs clearance
          </Link>
          .
        </p>
      </Section>

      <Section title="Where the maintenance organisation fits in">
        <p>
          The desk sources and moves the part; it does not sign the aircraft back into service. That
          is done by an approved maintenance organisation (Part 145 or equivalent), whether that is
          your home base, a line station at the airport or a mobile team sent out to the aircraft.
          The desk keeps that organisation informed so the engineer is ready when the part lands.
        </p>
        <p>
          If the defect might be deferrable, check before you commit to an expensive dispatch. Our
          guide to{" "}
          <Link
            to="/blog/mel-deferral-and-aog"
            className="font-semibold text-accent hover:underline"
          >
            MEL deferral and AOG
          </Link>{" "}
          explains when an aircraft can fly with a defect.
        </p>
      </Section>

      <Section title="How to reach the Aircraft Program desk">
        <p>
          Call or WhatsApp the 24/7 AOG hotline on{" "}
          <a href={`tel:${AOG_HOTLINE_TEL}`} className="font-semibold text-accent hover:underline">
            {AOG_HOTLINE}
          </a>
          , email{" "}
          <a href={`mailto:${AOG_EMAIL}`} className="font-semibold text-accent hover:underline">
            {AOG_EMAIL}
          </a>
          , or{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            submit an AOG request online
          </Link>
          . More on how the service works is on the{" "}
          <Link to="/aog" className="font-semibold text-accent hover:underline">
            AOG service page
          </Link>
          .
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

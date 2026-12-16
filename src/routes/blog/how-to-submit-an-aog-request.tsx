import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("how-to-submit-an-aog-request")!;

const FAQS = [
  {
    q: "What do I need to submit an AOG request?",
    a: "The part number (or a clear fault description), the aircraft type, registration and serial number, the release certificate your maintenance organisation will accept, and the airport where the part needs to go. Contact details for whoever can approve the purchase help the desk move without waiting.",
  },
  {
    q: "Can I submit an AOG request without a part number?",
    a: "Yes. Describe the fault, the system affected and any maintenance manual or IPC reference your engineer has. The desk can work with your maintenance organisation to confirm the part number before suppliers are asked to quote.",
  },
  {
    q: "What is the difference between an AOG request and a normal RFQ?",
    a: "An AOG request is an urgent RFQ for an aircraft that cannot fly. It is handled first, suppliers are asked for same-day availability and dispatch times, and logistics are planned alongside the quote rather than after it.",
  },
  {
    q: "How quickly will I get an AOG parts quote?",
    a: "It depends on the part and the market. A complete request lets the desk send RFQs straight away; missing details such as the accepted release certificate or delivery airport are the most common reason a quote takes longer.",
  },
];

export const Route = createFileRoute("/blog/how-to-submit-an-aog-request")({
  head: () =>
    pageHead({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: SubmitAogRequestPost,
});

function SubmitAogRequestPost() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="AOG Requests · Practical Guide"
      title="How to submit an AOG request"
      accent="that gets quoted fast"
      intro={
        <>
          The fastest <strong className="font-semibold text-white">AOG parts quote</strong> usually
          comes from the most complete request. Here is exactly what to send the desk, in what
          order, and the gaps that slow an urgent RFQ down.
        </>
      }
      readTime="6 min read"
      audience="Directors of maintenance, flight crews & operations"
    >
      <Section title="Why the first message matters">
        <p>
          When you submit an AOG request, the desk turns it into an urgent RFQ for suppliers. Every
          question a supplier has to ask back costs time: which dash number, which release
          certificate, where is the aircraft, who approves the spend. A request that answers those
          up front can go out to suppliers in one pass.
        </p>
        <p>
          If you are still working out what has failed, start with our{" "}
          <Link
            to="/blog/aog-response-checklist"
            className="font-semibold text-accent hover:underline"
          >
            AOG response checklist
          </Link>{" "}
          and come back to this once the engineer has a diagnosis.
        </p>
      </Section>

      <Section title="1. The part number, exactly as written">
        <p>
          Give the full part number including any dash number or suffix, copied from the data plate
          or the illustrated parts catalogue (IPC). A missing suffix can mean a different
          modification standard and a part your engineer cannot fit.
        </p>
        <Bullet
          title="Alternates."
          body="If the IPC lists interchangeable or superseding part numbers, include them. They widen the search and are often the difference between one option and five."
        />
        <Bullet
          title="Quantity and kits."
          body="Say how many you need and whether seals, gaskets or fasteners must be replaced at the same time. Discovering a missing O-ring after the main unit arrives is a common second delay."
        />
        <Bullet
          title="No part number yet?"
          body="Describe the fault, the system and any manual reference. The desk can confirm the part with your maintenance organisation before asking suppliers to quote."
        />
      </Section>

      <Section title="2. The aircraft and where it is">
        <p>
          Suppliers need the aircraft type, registration and serial number to confirm effectivity.
          The desk needs the airport code (ICAO or IATA), the maintenance organisation on site and a
          contact who can meet the part. That is what drives the logistics plan, so include it in
          the first message rather than after the quote.
        </p>
      </Section>

      <Section title="3. The paperwork your engineer will accept">
        <p>
          State which release certificate the installing organisation needs: EASA Form 1, FAA
          8130-3, UK CAA Form 1, or a dual release. A part with the wrong certificate can be refused
          at the hangar door. Our guide to{" "}
          <Link
            to="/blog/easa-form-1-vs-faa-8130-3"
            className="font-semibold text-accent hover:underline"
          >
            EASA Form 1 vs FAA 8130-3
          </Link>{" "}
          explains the differences, and{" "}
          <Link
            to="/blog/aircraft-parts-traceability"
            className="font-semibold text-accent hover:underline"
          >
            aircraft parts traceability
          </Link>{" "}
          covers back-to-birth trace and non-incident statements.
        </p>
        <p>
          Also say whether PMA parts are acceptable. Some operators, lessors and maintenance
          programmes do not allow them, and it is better to rule them in or out before suppliers
          quote. See{" "}
          <Link
            to="/blog/pma-vs-oem-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            PMA vs OEM aircraft parts
          </Link>
          .
        </p>
      </Section>

      <Section title="4. Condition and commercial preferences">
        <Bullet
          title="Condition."
          body="New, overhauled, serviceable or repaired. Saying 'any serviceable condition' opens up more stock; saying 'new or overhauled only' saves the desk from quoting options you will refuse."
        />
        <Bullet
          title="Exchange, purchase or loan."
          body="For rotables, an exchange is often fastest and cheapest, but it comes with a core return. Read exchange vs purchase vs loan before you choose."
        />
        <Bullet
          title="Approval limit."
          body="Tell the desk who can approve the purchase and up to what value. A quote that sits waiting for sign-off at 2 a.m. is the same as no quote."
        />
        <p>
          More detail is in{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs purchase vs loan
          </Link>
          .
        </p>
      </Section>

      <Section title="A copy-and-paste AOG request template">
        <div className="rounded-sm border border-border bg-card p-5 font-mono text-sm leading-7 text-foreground/90">
          AOG: [aircraft type] [registration], S/N [serial]
          <br />
          Location: [ICAO/IATA], [maintenance organisation], contact [name, phone]
          <br />
          Part: [P/N incl. dash], qty [n], alternates [P/Ns], description [text]
          <br />
          Certificate required: [EASA Form 1 / FAA 8130-3 / UK CAA Form 1 / dual]
          <br />
          PMA acceptable: [yes/no] · Condition: [NE/OH/SV/any]
          <br />
          Exchange, purchase or loan: [preference]
          <br />
          Approver: [name], limit [value]
        </div>
        <p>
          You can paste this into the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG request form
          </Link>
          , email it to the desk, or send it by WhatsApp. Enrolled aircraft already have the
          aircraft and approval lines on file, which is the point of{" "}
          <Link
            to="/blog/retained-aog-procurement"
            className="font-semibold text-accent hover:underline"
          >
            retained AOG procurement
          </Link>
          .
        </p>
      </Section>

      <Section title="What happens after you submit">
        <p>
          The desk checks the request, sends RFQs to suppliers, verifies the paperwork on each offer
          and sends you options to approve. We walk through that in{" "}
          <Link
            to="/blog/24-7-aog-desk-first-hour"
            className="font-semibold text-accent hover:underline"
          >
            what a 24/7 AOG desk does in the first hour
          </Link>
          . If you are comparing listings yourself, read{" "}
          <Link
            to="/blog/aog-part-number-search"
            className="font-semibold text-accent hover:underline"
          >
            how to read an AOG part number listing
          </Link>{" "}
          first.
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

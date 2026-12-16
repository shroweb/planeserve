import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aog-part-number-search")!;

const FAQS = [
  {
    q: "Does 'in stock' mean a part can ship today?",
    a: "Not always. Listings are often refreshed in batches, the part may be held at a different warehouse, or it may be reserved for another customer. Always ask where the part physically is, whether the paperwork is with it, and the real cut-off time for dispatch.",
  },
  {
    q: "What do the condition codes NE, OH, SV and AR mean?",
    a: "NE is new, NS is new surplus, OH is overhauled, SV is serviceable, RP is repaired and IN is inspected. AR means as removed: the part has not been tested or certified and cannot be fitted without further work.",
  },
  {
    q: "What should an FAA 8130-3 or EASA Form 1 for a part number show?",
    a: "The certificate should match the exact part number and serial number on the part, state its condition or the work done, and be issued by an approved organisation. A certificate for a different dash number or serial is a red flag.",
  },
  {
    q: "Are PMA parts acceptable in an AOG?",
    a: "Sometimes. PMA parts are FAA-approved replacements, but some operators, lessors, maintenance programmes and non-US authorities restrict them. Confirm acceptability with your maintenance organisation before you buy.",
  },
];

export const Route = createFileRoute("/blog/aog-part-number-search")({
  head: () =>
    pageHead({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: PartNumberSearchPost,
});

function PartNumberSearchPost() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="Parts & Inventory · Buyer's Guide"
      title="AOG part number searches:"
      accent="in stock, exchange and ships today"
      intro={
        <>
          Search a part number with{" "}
          <strong className="font-semibold text-white">AOG, in stock or ships today</strong> and you
          will find plenty of listings. Fewer of them can actually be fitted to your aircraft by
          tonight. This is how to read a listing like a parts buyer.
        </>
      }
      readTime="7 min read"
      audience="Directors of maintenance & parts buyers"
    >
      <Section title="Start with the exact part number">
        <p>
          A search for a part number without its dash number or suffix returns a mix of modification
          standards. Some will fit your aircraft and some will not. Before you compare prices,
          confirm the full number from the data plate or the illustrated parts catalogue, and note
          any alternate or superseding numbers the catalogue allows.
        </p>
        <p>
          Alternates are where AOG options often hide. A superseded part may be listed under its
          newer number, and an interchangeable part may be sitting in stock while the original is on
          backorder. Your maintenance organisation decides what is interchangeable, so check with
          them before you buy an alternate.
        </p>
      </Section>

      <Section title="What 'in stock' really tells you">
        <p>
          Marketplace listings are useful, but they are not live inventory. A part shown as in stock
          may have sold yesterday, may be on hold for another buyer, or may be in a different
          warehouse from the one on the listing. Before you rely on it, ask:
        </p>
        <Bullet body="Where exactly is the part today, and is the release certificate with it?" />
        <Bullet body="Is it reserved for anyone else?" />
        <Bullet body="What is the real dispatch cut-off, in the supplier's local time?" />
        <Bullet body="Can you send photos of the part, the data plate and the certificate?" />
      </Section>

      <Section title="'Ships today' depends on the clock and the paperwork">
        <p>
          'Ships today' usually means 'can be handed to a courier today if you order before the
          cut-off'. It does not mean it will reach you today. The time it takes to get from the
          supplier's door to your aircraft depends on the route, the next flight out, customs and
          whether the part counts as dangerous goods. Batteries, oxygen equipment and some chemicals
          carry extra rules.
        </p>
        <p>
          A part a few hours away by road can beat one that ships today from another continent. Our
          guides to{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics
          </Link>{" "}
          and{" "}
          <Link
            to="/blog/aircraft-battery-aog-sourcing"
            className="font-semibold text-accent hover:underline"
          >
            aircraft battery AOG sourcing
          </Link>{" "}
          cover the timing in more detail.
        </p>
      </Section>

      <Section title="Condition codes at a glance">
        <Bullet title="NE (new)." body="Factory new, with a manufacturer's release." />
        <Bullet
          title="NS (new surplus)."
          body="New and unused, but from surplus stock rather than the factory line."
        />
        <Bullet
          title="OH (overhauled)."
          body="Fully overhauled to the manufacturer's standard, usually with a fresh release and warranty."
        />
        <Bullet
          title="SV (serviceable)."
          body="Tested and certified as airworthy, but not overhauled."
        />
        <Bullet
          title="RP (repaired) and IN (inspected)."
          body="Specific repair or inspection work done and certified. Check what the work covered."
        />
        <Bullet
          title="AR (as removed)."
          body="Taken off an aircraft and not tested or certified. It cannot be fitted without further work, so it is rarely the answer in an AOG."
        />
      </Section>

      <Section title="Exchange listings and the core return">
        <p>
          For rotable parts, an exchange is often the fastest option: you get a serviceable unit now
          and send your failed unit back as the core. The listed price is rarely the whole cost.
          Check the core return deadline, what happens if your core is beyond economic repair, and
          who pays for freight back to the supplier. Our{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs purchase vs loan
          </Link>{" "}
          guide goes through the terms that cause surprise invoices, and{" "}
          <Link
            to="/blog/rotable-vs-expendable-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            rotable vs expendable parts
          </Link>{" "}
          explains which parts are usually exchanged.
        </p>
      </Section>

      <Section title="Check the certificate against the part">
        <p>
          A listing that mentions an FAA 8130-3 or EASA Form 1 is a good start, not the end of the
          check. Ask for a copy of the certificate before you approve and make sure:
        </p>
        <Bullet body="The part number and serial number on the certificate match the part exactly." />
        <Bullet body="The condition or work described matches the listing." />
        <Bullet body="The certificate is one your installing organisation accepts: EASA Form 1, FAA 8130-3, UK CAA Form 1 or a dual release." />
        <Bullet body="Trace and any non-incident statement are available if your programme requires them." />
        <p>
          More in{" "}
          <Link
            to="/blog/easa-form-1-vs-faa-8130-3"
            className="font-semibold text-accent hover:underline"
          >
            EASA Form 1 vs FAA 8130-3
          </Link>{" "}
          and{" "}
          <Link
            to="/blog/aircraft-parts-traceability"
            className="font-semibold text-accent hover:underline"
          >
            aircraft parts traceability
          </Link>
          .
        </p>
      </Section>

      <Section title="PMA parts in an AOG">
        <p>
          A PMA part can be quicker or cheaper to find than the OEM equivalent, and it is approved
          by the FAA. Whether you can use it depends on your operator, lessor, maintenance programme
          and authority. Rule PMA in or out before you start comparing listings so you are not
          chasing parts you cannot fit. See{" "}
          <Link
            to="/blog/pma-vs-oem-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            PMA vs OEM aircraft parts
          </Link>
          .
        </p>
      </Section>

      <Section title="Let the desk do the checking">
        <p>
          Working through listings at night is slow. When you{" "}
          <Link
            to="/blog/how-to-submit-an-aog-request"
            className="font-semibold text-accent hover:underline"
          >
            submit an AOG request
          </Link>{" "}
          with the part number, the Aircraft Program desk asks suppliers these questions for you and
          sends back options with the paperwork checked. Here is{" "}
          <Link
            to="/blog/24-7-aog-desk-first-hour"
            className="font-semibold text-accent hover:underline"
          >
            what the desk does in the first hour
          </Link>
          . For type-specific parts, see our pages for{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "citation" }}
            className="font-semibold text-accent hover:underline"
          >
            Citation
          </Link>
          ,{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "challenger" }}
            className="font-semibold text-accent hover:underline"
          >
            Challenger
          </Link>{" "}
          and{" "}
          <Link
            to="/parts/$airframe"
            params={{ airframe: "king-air" }}
            className="font-semibold text-accent hover:underline"
          >
            King Air
          </Link>{" "}
          aircraft.
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { ArticleFaq } from "@/components/site/ArticleFaq";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("dangerous-goods-aog-shipping")!;

const FAQS = [
  {
    q: "Which aircraft parts are dangerous goods?",
    a: "Common examples are lithium and nickel-cadmium batteries, oxygen cylinders and chemical oxygen generators, fire extinguisher bottles and their cartridges, self-inflating escape slides and life rafts, and many sealants, paints and solvents.",
  },
  {
    q: "Can an on-board courier carry a dangerous goods part?",
    a: "Usually not. Most dangerous goods cannot travel as passenger baggage, so an on-board courier is rarely an option. They normally move as declared air cargo instead.",
  },
  {
    q: "What is cargo aircraft only (CAO)?",
    a: "Some dangerous goods are allowed on freighters but not on passenger aircraft. A CAO part cannot go next flight out on a passenger service, which can add hours or days to an AOG.",
  },
  {
    q: "Who can prepare a dangerous goods shipment?",
    a: "The shipper must be trained in the dangerous goods rules, package and label the part correctly and sign a Shipper's Declaration for Dangerous Goods. The airline checks the shipment before accepting it.",
  },
];

export const Route = createFileRoute("/blog/dangerous-goods-aog-shipping")({
  head: () =>
    pageHead({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: DangerousGoodsPost,
});

function DangerousGoodsPost() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="AOG Logistics · Hazmat"
      title="Dangerous goods AOG shipping:"
      accent="batteries, oxygen and bottles"
      intro={
        <>
          Some of the parts that ground aircraft most often are{" "}
          <strong className="font-semibold text-white">dangerous goods</strong> in the air. They
          cannot always go next flight out or with an on-board courier, so a hazmat AOG needs its
          own plan from the first minute.
        </>
      }
      readTime="6 min read"
      audience="Directors of maintenance, logistics & flight departments"
    >
      <Section title="Why dangerous goods change an AOG plan">
        <p>
          Air transport of dangerous goods follows the ICAO Technical Instructions, which airlines
          apply through the IATA Dangerous Goods Regulations. A regulated part must be classified,
          packed, marked and labelled correctly, declared by a trained shipper and checked by the
          airline before it is accepted.
        </p>
        <p>
          Each step takes time, and some routes or airlines will not carry certain items at all. The
          usual AOG shortcuts, covered in{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics: OBC, NFO and charter
          </Link>
          , may not be available.
        </p>
      </Section>

      <Section title="Aircraft parts that are often dangerous goods">
        <Bullet
          title="Lithium batteries."
          body="Shipped as UN3480 on their own or UN3481 when packed with or in equipment. Strict state-of-charge, packaging and quantity limits apply, and many are cargo aircraft only."
        />
        <Bullet
          title="Nickel-cadmium and lead-acid batteries."
          body="Wet batteries are usually Class 8 corrosives (for example UN2795 for alkali-filled cells). Our aircraft battery AOG guide covers sourcing."
        />
        <Bullet
          title="Oxygen cylinders and generators."
          body="Compressed oxygen (UN1072) is a gas with an oxidiser risk. Chemical oxygen generators (UN3356) are forbidden on passenger aircraft."
        />
        <Bullet
          title="Fire extinguisher bottles and cartridges."
          body="Pressurised bottles (UN1044) are Class 2 gases. The explosive cartridges that fire them fall under Class 1 and are tightly restricted."
        />
        <Bullet
          title="Escape slides and life rafts."
          body="Self-inflating life-saving appliances (UN2990) carry gas cylinders and sometimes cartridges."
        />
        <Bullet
          title="Sealants, paints, solvents and adhesives."
          body="Many are Class 3 flammable liquids. A missing sealant kit can hold up a repair as surely as a rotable. See our aviation sealants guide."
        />
        <p>
          More on batteries in{" "}
          <Link
            to="/blog/aircraft-battery-aog-sourcing"
            className="font-semibold text-accent hover:underline"
          >
            aircraft battery AOG sourcing
          </Link>{" "}
          and on sealants in the{" "}
          <Link
            to="/blog/aviation-sealants-guide"
            className="font-semibold text-accent hover:underline"
          >
            aviation sealants guide
          </Link>
          .
        </p>
      </Section>

      <Section title="What changes compared with a normal AOG part">
        <Bullet
          title="No hand-carry, in most cases."
          body="An on-board courier can rarely take dangerous goods as baggage, so the fastest option for small parts is often off the table."
        />
        <Bullet
          title="Fewer flights."
          body="Cargo aircraft only items cannot go on a passenger service. The next suitable freighter may be hours or days away, or route through a hub."
        />
        <Bullet
          title="Earlier cut-offs."
          body="Dangerous goods acceptance checks usually need the shipment at the cargo terminal earlier than general cargo."
        />
        <Bullet
          title="Paperwork first."
          body="A Shipper's Declaration for Dangerous Goods, correct UN number and packing instruction must be ready before the part moves. One error means a rejection at the terminal."
        />
        <Bullet
          title="Customs still applies."
          body="Dangerous goods clear customs like any other part, so the import paperwork is prepared at the same time. See AOG customs clearance."
        />
        <p>
          Customs planning is covered in{" "}
          <Link
            to="/blog/aog-customs-clearance-for-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            AOG customs clearance for aircraft parts
          </Link>
          .
        </p>
      </Section>

      <Section title="How to plan a hazmat AOG">
        <Bullet body="Tell the desk straight away if the part is, or might be, dangerous goods. It changes which suppliers and routes are worth chasing." />
        <Bullet body="Prefer stock close to the aircraft. A road leg from a nearby supplier can beat a long wait for a freighter." />
        <Bullet body="Check whether a ground route or a dedicated charter is quicker than the next cargo aircraft." />
        <Bullet body="Confirm the supplier has trained staff and proper packaging, or that a dangerous goods specialist forwarder will collect." />
        <Bullet body="For aircraft that fly to remote places, keep high-risk dangerous goods spares (such as batteries) in a fly-away kit or pre-positioned stock." />
        <p>
          Our guide to{" "}
          <Link
            to="/blog/private-jet-aog-prevention"
            className="font-semibold text-accent hover:underline"
          >
            private jet AOG prevention
          </Link>{" "}
          covers fly-away kits. When you are ready,{" "}
          <Link
            to="/blog/how-to-submit-an-aog-request"
            className="font-semibold text-accent hover:underline"
          >
            submit an AOG request
          </Link>{" "}
          and say the part is hazmat in the first line.
        </p>
      </Section>

      <ArticleFaq items={FAQS} />
    </ArticleLayout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aog-customs-clearance-for-aircraft-parts")!;

export const Route = createFileRoute("/blog/aog-customs-clearance-for-aircraft-parts")({
  head: () =>
    pageHead({
      title: "AOG Customs Clearance for Aircraft Parts: A Planning Guide",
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
      eyebrow="Logistics \u00b7 Customs"
      title="AOG Customs Clearance:"
      accent="A Planning Guide for Aircraft Parts"
      intro={
        <>
          A part can be located and on a flight in hours and still wait at the border. Planning{" "}
          <strong className="font-semibold text-white">AOG customs clearance</strong> alongside
          sourcing protects the time you worked to save.
        </>
      }
      readTime="5 min read"
      audience="Maintenance controllers & logistics coordinators"
    >
      <Section title="Why customs causes delay">
        <p>
          Customs checks look at what a shipment is, what it is worth and who is receiving it.
          Incomplete or inconsistent paperwork, a vague description or an unexpected value can lead
          to a hold, while the aircraft waits.
        </p>
        <p>
          Rules differ by country and change over time, so treat this guide as a checklist of
          questions, and work with a forwarder experienced in aviation shipments.
        </p>
      </Section>
      <Section title="Paperwork to prepare">
        <Bullet>
          An accurate commercial invoice with the part description, quantity and value.
        </Bullet>
        <Bullet>
          The importer and consignee details, and the aircraft registration where relevant.
        </Bullet>
        <Bullet>The correct tariff or commodity classification for the item.</Bullet>
        <Bullet>Release certificates and other documents travelling with the part.</Bullet>
        <p>
          Make sure descriptions on the invoice, airway bill and release certificate agree with one
          another.
        </p>
      </Section>
      <Section title="Exchanges, loans and returned cores">
        <p>
          A part supplied on exchange or loan usually means goods moving in both directions. Ask
          your forwarder how temporary import or export, repair-and-return and returned cores should
          be declared, and keep the return documents ready.
        </p>
        <p>
          A badly handled return can create duties or delays that arrive as a supplementary invoice.
          See{" "}
          <Link
            to="/blog/aircraft-parts-exchange-vs-purchase"
            className="font-semibold text-accent hover:underline"
          >
            exchange vs purchase vs loan
          </Link>
          .
        </p>
      </Section>
      <Section title="Build it into the plan">
        <p>
          Raise customs at the quote stage and confirm who is responsible for clearance at each end.
          See{" "}
          <Link to="/blog/aog-logistics" className="font-semibold text-accent hover:underline">
            AOG logistics
          </Link>{" "}
          for how routes and carriers compare, and use the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG desk
          </Link>{" "}
          when you need sourcing and logistics coordinated together.
        </p>
      </Section>
    </ArticleLayout>
  );
}

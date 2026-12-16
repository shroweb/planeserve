import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("digital-parts-passport-resale-value")!;

export const Route = createFileRoute("/blog/digital-parts-passport-resale-value")({
  head: () =>
    pageHead({
      title: "Digital Parts Passport: Protect Aircraft Resale Value",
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
      eyebrow="Asset Management \u00b7 Records"
      title="The Digital Parts Passport:"
      accent="How Living Parts Records Protect Resale Value"
      intro={
        <>
          A buyer's inspectors will look at the records as closely as the aircraft. A{" "}
          <strong className="font-semibold text-white">digital parts passport</strong> keeps release
          certificates and trace documents together so gaps are found early, by you.
        </>
      }
      readTime="5 min read"
      audience="Owners, asset managers & brokers"
    >
      <Section title="Paper records go missing">
        <p>
          Parts are fitted over many years, often by different organisations. Over time, release
          certificates are filed in the wrong place, copied badly or never passed on. Gaps are
          discovered at the worst moment: a pre-purchase inspection or a lease return.
        </p>
        <p>
          A missing document does not mean a part is unsafe, but it can mean time, cost and
          difficult conversations with the buyer.
        </p>
      </Section>
      <Section title="What a good parts record holds">
        <Bullet>The part number and serial number, and the aircraft it was fitted to.</Bullet>
        <Bullet>The release certificate, such as FAA 8130-3, EASA Form 1 or UK CAA Form 1.</Bullet>
        <Bullet>Trace documents where applicable, including non-incident statements.</Bullet>
        <Bullet>The request, approval and dispatch details.</Bullet>
        <p>
          See{" "}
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
          </Link>{" "}
          for what each document proves.
        </p>
      </Section>
      <Section title="How the Parts Passport fits in">
        <p>
          When Aircraft Program closes out a part sourced for your aircraft, its documents are added
          to your aircraft's{" "}
          <Link to="/parts-passport" className="font-semibold text-accent hover:underline">
            Parts Passport
          </Link>
          . They stay on file and can be shared with a buyer's inspectors, a CAMO or an auditor when
          needed.
        </p>
        <p>
          It does not replace the aircraft's official technical records. It makes parts documents
          easy to find and keeps them tied to the case that sourced them.
        </p>
      </Section>
      <Section title="Start early">
        <p>
          The records are strongest when they begin at the first part, not the last.{" "}
          <Link to="/enrol" className="font-semibold text-accent hover:underline">
            Enrol your aircraft
          </Link>{" "}
          so every part sourced through the desk is filed from the start.
        </p>
      </Section>
    </ArticleLayout>
  );
}

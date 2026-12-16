import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleLayout, ArticleSection as Section } from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("aviation-sealants-guide")!;

export const Route = createFileRoute("/blog/aviation-sealants-guide")({
  head: () =>
    pageHead({
      title: "Aviation Sealants Guide: Classes, Cure Times & Shelf Life",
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
      eyebrow="Consumables \u00b7 Materials Guide"
      title="Aviation Sealants Guide:"
      accent="Classes, Work Life, Cure Time and Shelf Life"
      intro={
        <>
          An <strong className="font-semibold text-white">aviation sealant</strong> is easy to
          overlook until a leak is found and the right one is not on the shelf. This guide explains
          how sealants are specified and why availability matters.
        </>
      }
      readTime="5 min read"
      audience="Structures technicians, storekeepers & procurement"
    >
      <Section title="What sealants do">
        <p>
          Aircraft sealants close joints and fasteners against fuel, air, water and corrosion. They
          are used in fuel tanks, in pressurised areas and between mating surfaces. Many are
          two-part products based on chemistries such as polysulfide or polythioether.
        </p>
      </Section>
      <Section title="Reading the specification">
        <p>
          A sealant is usually identified by a specification and a class and application-life code.
          Always use the product called out in the maintenance manual, not a lookalike.
        </p>
        <Bullet>
          <strong className="font-semibold text-foreground">Class:</strong> broadly describes how
          the sealant is applied. For example, brush-on, fillet or faying-surface use.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Work life:</strong> how long the mixed
          product can be applied. A code such as B-2 indicates a longer working time than B-1/2.
        </Bullet>
        <Bullet>
          <strong className="font-semibold text-foreground">Cure time:</strong> how long before the
          joint can be handled or returned to service.
        </Bullet>
      </Section>
      <Section title="Shelf life and storage">
        <p>
          Sealants have a limited shelf life and storage conditions matter, with many products
          stored cold. An out-of-date or poorly stored sealant is not acceptable even if it looks
          usable.
        </p>
        <p>
          Ask for the batch date, shelf-life information and certificate of conformity when buying.
        </p>
      </Section>
      <Section title="When it becomes an AOG">
        <p>
          A leak repair can be stopped by a missing sealant, the right class or a product past its
          shelf life. Keeping the commonly used products in stock helps, as does sourcing early. See{" "}
          <Link
            to="/blog/rotable-vs-expendable-aircraft-parts"
            className="font-semibold text-accent hover:underline"
          >
            rotable vs expendable aircraft parts
          </Link>{" "}
          and{" "}
          <Link
            to="/blog/private-jet-aog-prevention"
            className="font-semibold text-accent hover:underline"
          >
            private jet AOG prevention
          </Link>
          . For temporary aerodynamic repairs, see{" "}
          <Link
            to="/blog/aviation-speed-tape"
            className="font-semibold text-accent hover:underline"
          >
            aviation speed tape
          </Link>
          , or send a request to the{" "}
          <Link to="/aog-request" className="font-semibold text-accent hover:underline">
            AOG desk
          </Link>
          .
        </p>
      </Section>
    </ArticleLayout>
  );
}

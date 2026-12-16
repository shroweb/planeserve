import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArticleBullet as Bullet,
  ArticleLayout,
  ArticleSection as Section,
} from "@/components/site/ArticleLayout";
import { getPost } from "@/lib/blog-posts";
import { pageHead } from "@/lib/seo";

const post = getPost("private-jet-aog-prevention")!;

export const Route = createFileRoute("/blog/private-jet-aog-prevention")({
  head: () =>
    pageHead({
      title: "Private Jet AOG Prevention: Fly-Away Kit & Route Planning",
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: post.published,
      modified: post.modified,
    }),
  component: AogPrevention,
});

function AogPrevention() {
  return (
    <ArticleLayout
      slug={post.slug}
      eyebrow="Operations · Risk Mitigation"
      title="Private Jet AOG Prevention:"
      accent="Fly-Away Kit and Route Planning"
      intro={
        <>
          You cannot prevent every fault, but good preparation reduces how often a small problem
          becomes an AOG at a remote airfield. This is a practical{" "}
          <strong className="font-semibold text-white">private jet AOG prevention</strong> checklist
          for trips away from base.
        </>
      }
      readTime="5 min read"
      audience="Charter operators, dispatchers & flight departments"
    >
      <Section title="Before the trip">
        <Bullet
          title="Review open items."
          body="Check deferred defects and upcoming inspections against the trip length and destinations."
        />
        <Bullet
          title="Identify support on the route."
          body="Know which approved maintenance organisations and handlers can support your aircraft type at each stop, and how to reach them out of hours."
        />
        <Bullet
          title="Check paperwork."
          body="Landing permits, handling arrangements and customs requirements all affect how quickly a part or engineer can reach the aircraft."
        />
      </Section>

      <Section title="A sensible fly-away kit">
        <p>
          What you carry depends on aircraft type and approved data, and must respect weight,
          balance and dangerous goods rules. Operators commonly consider:
        </p>
        <Bullet body="Consumables the aircraft often uses: o-rings, safety wire, lamps and fuses." />
        <Bullet body="Approved tapes, lubricants and fluids in permitted quantities." />
        <Bullet body="Tooling and fittings your engineers may not find locally." />
        <Bullet body="The maintenance manual references and part numbers for likely failures." />
        <p>
          Ask your maintenance organisation to sign off the list so the kit stays relevant and in
          date.
        </p>
      </Section>

      <Section title="Have the response ready">
        <p>
          When something does go wrong, the first hour is spent collecting information. Having the
          aircraft's details, approval limits and contacts already on file removes most of it. Keep
          our{" "}
          <Link
            to="/blog/aog-response-checklist"
            className="font-semibold text-accent hover:underline"
          >
            AOG response checklist
          </Link>{" "}
          in the cockpit, and consider{" "}
          <Link to="/enrol" className="font-semibold text-accent hover:underline">
            enrolling your aircraft
          </Link>{" "}
          so the desk can start straight away.
        </p>
      </Section>
    </ArticleLayout>
  );
}

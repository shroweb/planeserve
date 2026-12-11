import { ArticleSection } from "@/components/site/ArticleLayout";
import { faqLd, jsonLd } from "@/lib/seo";

/** Visible FAQ block for a blog article, with matching FAQPage JSON-LD. */
export function ArticleFaq({
  items,
  title = "Frequently asked questions",
}: {
  items: { q: string; a: string }[];
  title?: string;
}) {
  return (
    <ArticleSection title={title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(items))} />
      <dl className="space-y-6">
        {items.map((f) => (
          <div key={f.q}>
            <dt className="font-semibold text-foreground">{f.q}</dt>
            <dd className="mt-1">{f.a}</dd>
          </div>
        ))}
      </dl>
    </ArticleSection>
  );
}

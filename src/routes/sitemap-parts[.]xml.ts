import { createFileRoute } from "@tanstack/react-router";
import { getPublishedParts } from "@/lib/planning.functions";
import { SITE_URL } from "@/lib/seo";
import { partSlug } from "@/lib/website-parts";

// Live sitemap of published part number pages. The static sitemap.xml is built
// without database access, so parts are listed here instead.
export const Route = createFileRoute("/sitemap-parts.xml")({
  server: {
    handlers: {
      GET: async () => {
        const parts = await getPublishedParts();
        const urls = [
          `  <url>\n    <loc>${SITE_URL}/parts-list</loc>\n  </url>`,
          ...parts.map(
            (p) =>
              `  <url>\n    <loc>${SITE_URL}/parts-list/${partSlug(p.partNumber)}</loc>${
                p.updatedAt ? `\n    <lastmod>${p.updatedAt.slice(0, 10)}</lastmod>` : ""
              }\n  </url>`,
          ),
        ];
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
          {
            headers: {
              "content-type": "application/xml; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      },
    },
  },
});

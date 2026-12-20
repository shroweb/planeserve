import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { AIRPORTS } from "../src/lib/airports";
import { BLOG_POSTS } from "../src/lib/blog-posts";
import { SITE_URL } from "../src/lib/seo";

// Public, indexable routes only. Utility and authenticated routes stay out.
const staticPaths = [
  "/",
  "/aog",
  "/aog-request",
  "/services",
  "/how-it-works",
  "/pricing",
  "/parts-sourcing",
  "/parts-passport",
  "/about",
  "/contact",
  "/suppliers/apply",
  "/blog",
  "/aog-support",
  "/aog-faq",
  "/subscriber-agreement",
  "/supplier-terms",
  "/privacy",
];
const airframes = [
  "king-air",
  "citation",
  "challenger",
  "learjet",
  "falcon",
  "gulfstream",
  "phenom",
  "hawker",
  "helicopter",
];
const paths = [
  ...staticPaths,
  ...airframes.map((name) => `/parts/${name}`),
  ...AIRPORTS.map((airport) => `/aog-support/${airport.slug}`),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
];
// Part number pages come from the database and are listed live at /sitemap-parts.xml.

function git(args: string[]) {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

const dirtyFiles = new Set([
  ...git(["diff", "--name-only", "HEAD"]).split("\n"),
  ...git(["ls-files", "--others", "--exclude-standard"]).split("\n"),
]);
const sharedFiles = [
  "src/routes/__root.tsx",
  "src/lib/seo.ts",
  ...readdirSync("src/components/site").map((file) => `src/components/site/${file}`),
];
function lastModified(files: string[]) {
  // An uncommitted content change is dated today; clean builds use commit dates.
  if (files.some((file) => dirtyFiles.has(file))) return new Date().toISOString().slice(0, 10);
  const date = git(["log", "-1", "--format=%cs", "--", ...files]);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;
}

const entries = paths.map((path) => {
  const route = path.startsWith("/parts/")
    ? "src/routes/parts.$airframe.tsx"
    : path.startsWith("/aog-support/")
      ? "src/routes/aog-support/$airport.tsx"
      : `src/routes/${
          path === "/"
            ? "index"
            : ["blog", "aog-support"].includes(path.slice(1))
              ? `${path.slice(1)}/index`
              : path.slice(1)
        }.tsx`;
  if (!existsSync(route)) throw new Error(`Missing sitemap route: ${route}`);
  const files = [route, ...sharedFiles];
  if (path.startsWith("/blog")) files.push("src/lib/blog-posts.ts");
  if (path.startsWith("/aog-support")) files.push("src/lib/airports.ts");
  const modified = lastModified(files);
  return `  <url>\n    <loc>${SITE_URL}${path}</loc>${modified ? `\n    <lastmod>${modified}</lastmod>` : ""}\n  </url>`;
});
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`,
);
console.log(`Generated sitemap with ${paths.length} public URLs.`);

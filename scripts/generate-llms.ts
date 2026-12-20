// Builds public/llms.txt: a plain-text guide to the site for AI assistants
// (see https://llmstxt.org). Runs before every build so new blog posts,
// airports and FAQ answers are picked up automatically.
import { writeFileSync } from "node:fs";
import { AOG_FAQ_GROUPS } from "../src/lib/aog-faq";
import { AIRFRAME_DATABASE } from "../src/lib/airframes";
import { AIRPORTS } from "../src/lib/airports";
import { BLOG_POSTS } from "../src/lib/blog-posts";
import { SITE_URL } from "../src/lib/seo";

const url = (path: string) => `${SITE_URL}${path}`;
const link = (title: string, path: string, note?: string) =>
  `- [${title}](${url(path)})${note ? `: ${note}` : ""}`;

const lines: string[] = [
  "# Aircraft Program",
  "",
  "> Aircraft Program is a 24/7 AOG (aircraft on ground) desk and retained AOG parts procurement service for business jets, turboprops and helicopters. It sources urgent aircraft parts worldwide, checks the release paperwork (EASA Form 1, FAA 8130-3, UK CAA Form 1) and arranges delivery to the grounded aircraft.",
  "",
  "## Key facts",
  "",
  "- 24/7 AOG hotline and WhatsApp: +44 7402 465 194",
  "- AOG email (active AOG only): aog@aircraftprogram.com",
  `- AOG request form: ${url("/aog-request")}`,
  "- Response: answered within minutes, 24 hours a day, 365 days a year",
  "- Coverage: worldwide, with regular delivery planning across the UK, Europe, the Middle East and North America",
  "- Aircraft: Cessna Citation, Beechcraft King Air, Bombardier Challenger and Global, Learjet, Dassault Falcon, Gulfstream, Embraer Phenom and Legacy, Hawker, and helicopters (AW109, AW139, H125, H145 and others); specialists in older platforms",
  "- Model: acts as the operator's disclosed agent, not a parts broker or MRO; supplier, price and a fixed sourcing fee are shown before the operator approves",
  "- Pricing: retained cover US$100 a month or US$1,000 a year per aircraft with no per-request fee; one-off requests US$150 to US$250 handling fee",
  "- Parts Passport: every sourced part's certificate, trace and shipping record kept on file",
  "- Founded by aviation entrepreneur James Moon; part of Moon Jet Group",
  "",
  "## Services",
  "",
  link("AOG service", "/aog", "24/7 AOG desk, parts procurement and retained AOG cover"),
  link("Submit an AOG request", "/aog-request", "part number, registration and airport"),
  link("Services", "/services", "what the desk does, from sourcing to dispatch"),
  link("How it works", "/how-it-works"),
  link("Pricing", "/pricing"),
  link("Parts sourcing desk", "/parts-sourcing"),
  link("Parts Passport", "/parts-passport"),
  link("Parts in stock", "/parts-list", "published part numbers with condition and paperwork"),
  link("AOG FAQ", "/aog-faq", "answers to common AOG questions"),
  link("About", "/about"),
  link("Contact", "/contact"),
  "",
  "## AOG parts by aircraft type",
  "",
  ...Object.entries(AIRFRAME_DATABASE).map(([key, a]) =>
    link(`${a.name} AOG parts`, `/parts/${key}`, a.popularModels.join("; ")),
  ),
  "",
  "## AOG support by airport",
  "",
  ...AIRPORTS.map((a) =>
    link(
      `${a.short} (${a.icao}/${a.iata}) AOG support`,
      `/aog-support/${a.slug}`,
      `${a.city}, ${a.country}`,
    ),
  ),
  "",
  "## AOG guides",
  "",
  ...BLOG_POSTS.map((p) => link(p.cardTitle, `/blog/${p.slug}`, p.description)),
  "",
  "## Common questions",
  "",
  ...AOG_FAQ_GROUPS.flatMap((g) => g.items.map((i) => `### ${i.q}\n\n${i.a}\n`)),
  "## Optional",
  "",
  link("Sitemap", "/sitemap.xml"),
  link("Parts sitemap", "/sitemap-parts.xml"),
  link("Subscriber agreement", "/subscriber-agreement"),
  link("Privacy", "/privacy"),
  "",
];

writeFileSync("public/llms.txt", lines.join("\n"));
console.log(`llms.txt written (${lines.length} lines)`);

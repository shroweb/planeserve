// Shared helpers for the public website parts list and part number pages.

/** URL slug for a part number: "066-01127-0101" → "066-01127-0101", "MS 28775/228" → "ms-28775-228". */
export function partSlug(partNumber: string) {
  return partNumber
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const PART_CONDITIONS: Record<string, string> = {
  NE: "New",
  NS: "New surplus",
  OH: "Overhauled",
  SV: "Serviceable",
  RP: "Repaired",
  IN: "Inspected",
  AR: "As removed",
};

/** "OH" → "Overhauled (OH)"; free text is shown as typed. */
export function conditionLabel(condition: string) {
  const code = condition.trim().toUpperCase();
  return PART_CONDITIONS[code] ? `${PART_CONDITIONS[code]} (${code})` : condition.trim();
}

/** Airframe landing pages (/parts/$airframe) and the words that point to them. */
const AIRFRAME_KEYWORDS: [string, string, string[]][] = [
  [
    "citation",
    "Citation",
    [
      "citation",
      "cessna",
      "cj1",
      "cj2",
      "cj3",
      "cj4",
      "mustang",
      "latitude",
      "longitude",
      "sovereign",
      "xls",
    ],
  ],
  ["king-air", "King Air", ["king air", "kingair", "beechcraft", "b200", "b350", "c90"]],
  [
    "challenger",
    "Challenger",
    ["challenger", "global", "bombardier", "cl-300", "cl-350", "cl-604", "cl-605"],
  ],
  ["learjet", "Learjet", ["learjet", "lear"]],
  ["falcon", "Falcon", ["falcon", "dassault"]],
  ["gulfstream", "Gulfstream", ["gulfstream", "g450", "g550", "g650", "giv", "gv", "g280"]],
  ["phenom", "Phenom", ["phenom", "embraer", "legacy", "praetor"]],
  ["hawker", "Hawker", ["hawker", "beechjet"]],
  [
    "helicopter",
    "Helicopter",
    ["helicopter", "aw109", "aw139", "h125", "h145", "bell", "sikorsky", "s-76", "ec135"],
  ],
];

/** Airframe pages that match a free-text aircraft types field. */
export function matchAirframes(aircraftTypes: string) {
  const text = aircraftTypes.toLowerCase();
  return AIRFRAME_KEYWORDS.filter(([, , words]) => words.some((w) => text.includes(w))).map(
    ([key, label]) => ({ key, label }),
  );
}

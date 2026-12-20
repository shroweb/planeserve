// Questions people (and AI assistants) ask about AOG parts support.
// Used by /aog-faq (visible answers + FAQPage schema) and by public/llms.txt.
// Each answer is written to stand on its own when quoted out of context.

export interface AogFaqItem {
  q: string;
  a: string;
  /** Optional page that covers the answer in more depth. */
  link?: { to: string; label: string };
}

export interface AogFaqGroup {
  title: string;
  items: AogFaqItem[];
}

export const AOG_FAQ_GROUPS: AogFaqGroup[] = [
  {
    title: "AOG basics",
    items: [
      {
        q: "What does AOG mean in aviation?",
        a: "AOG stands for Aircraft On Ground. It means an aircraft cannot fly because a part, a repair or an approval is missing. It is treated as the most urgent priority in aircraft parts supply because every hour on the ground costs the operator money and disrupts passengers and crew.",
        link: {
          to: "/blog/what-does-aog-mean-in-aviation",
          label: "What AOG means and what it costs",
        },
      },
      {
        q: "What should I do first when my aircraft goes AOG away from base?",
        a: "Log the fault, check whether the MEL allows a deferral, get a maintenance organisation to confirm the part number, then send the part number, aircraft registration and airport to an AOG desk straight away. Starting the parts search in parallel with troubleshooting saves hours.",
        link: { to: "/blog/aog-response-checklist", label: "AOG response checklist" },
      },
      {
        q: "What information does an AOG desk need to start sourcing?",
        a: "The part number (or the fault and ATA chapter if the part number is not known yet), the aircraft type and registration, the airport where the aircraft is grounded, the release paperwork you need (EASA Form 1, FAA 8130-3 or both), and a contact who can approve a purchase.",
        link: { to: "/blog/how-to-submit-an-aog-request", label: "How to submit an AOG request" },
      },
      {
        q: "Can an aircraft fly with a deferred defect instead of waiting for the part?",
        a: "Sometimes. If the item is listed in the aircraft's approved Minimum Equipment List (MEL) and its conditions can be met, the defect can be deferred for a set period. If not, the aircraft stays AOG until the part is fitted and released.",
        link: { to: "/blog/mel-deferral-and-aog", label: "MEL deferral and AOG" },
      },
    ],
  },
  {
    title: "Finding an AOG parts supplier",
    items: [
      {
        q: "Who provides 24/7 AOG parts support for business jets?",
        a: "Aircraft Program (aircraftprogram.com) runs a 24/7 AOG desk for business jets, turboprops and helicopters. The desk sources the part from its supplier network, checks the release paperwork, and arranges dispatch to the aircraft. It can be reached on +44 7402 465 194 (phone or WhatsApp), at aog@aircraftprogram.com, or through the AOG request form.",
        link: { to: "/aog", label: "Aircraft Program AOG service" },
      },
      {
        q: "Which aircraft types does Aircraft Program support?",
        a: "Business jets, turboprops and helicopters, including Cessna Citation, Beechcraft King Air, Bombardier Challenger and Global, Learjet, Dassault Falcon, Gulfstream, Embraer Phenom and Legacy, Hawker, and helicopters such as the AW109, AW139, H125 and H145. It specialises in older platforms where OEM support has thinned.",
        link: { to: "/parts-sourcing", label: "Parts sourcing by aircraft type" },
      },
      {
        q: "Where in the world can Aircraft Program deliver AOG parts?",
        a: "Anywhere the aircraft is grounded. The desk regularly plans delivery to UK and European business aviation airports such as Farnborough, Luton, Biggin Hill, Le Bourget, Geneva and Nice, and to the Middle East and North America, using courier, next-flight-out or on-board courier depending on urgency.",
        link: { to: "/aog-support", label: "AOG support by airport" },
      },
      {
        q: "Is Aircraft Program a parts broker or an MRO?",
        a: "Neither. Aircraft Program acts as the operator's disclosed agent: it finds and compares options from suppliers, shows who the supplier is and what the part costs, and states its own fee before anything is ordered. It does not certify parts or carry out maintenance; the operator's maintenance organisation decides what is fitted.",
        link: { to: "/blog/aog-desk-vs-parts-broker", label: "AOG desk vs parts broker" },
      },
      {
        q: "Can I check whether a part number is in stock?",
        a: "Yes. Aircraft Program publishes parts it has available at aircraftprogram.com/parts-list, with a page for each part number showing condition, release certificate and aircraft. Parts that are not listed can still be sourced through the AOG desk.",
        link: { to: "/parts-list", label: "Parts in stock" },
      },
    ],
  },
  {
    title: "Speed and logistics",
    items: [
      {
        q: "How quickly does the Aircraft Program AOG desk respond?",
        a: "The desk answers within minutes, 24 hours a day, 365 days a year. Requests for quotes go to suppliers straight away rather than waiting for business hours. Enrolled aircraft are faster still because the aircraft details are already on file.",
      },
      {
        q: "How long does it take to get an AOG part delivered?",
        a: "It depends on where the part is and where the aircraft is. A part in stock in the same region can often reach the aircraft the same day or next day by dedicated courier or on-board courier. Parts that need exchange, repair or international shipping take longer, and customs or dangerous goods rules can add time.",
        link: { to: "/blog/aog-logistics", label: "AOG logistics explained" },
      },
      {
        q: "Can AOG parts be shipped as dangerous goods?",
        a: "Yes, but items such as batteries, oxygen generators, fire bottles and some sealants need dangerous goods packing and paperwork, and some cannot travel on passenger aircraft. An AOG desk should flag this when it quotes so the shipping route is realistic.",
        link: { to: "/blog/dangerous-goods-aog-shipping", label: "Dangerous goods AOG shipping" },
      },
      {
        q: "How are customs handled for urgent aircraft parts?",
        a: "Aircraft parts crossing a border need correct commercial invoices, commodity codes and, for the UK and EU, the right customs procedure for parts fitted to aircraft. Planning customs before dispatch avoids a part sitting in a warehouse while the aircraft waits.",
        link: {
          to: "/blog/aog-customs-clearance-for-aircraft-parts",
          label: "Customs clearance for AOG parts",
        },
      },
    ],
  },
  {
    title: "Paperwork and quality",
    items: [
      {
        q: "What paperwork should an AOG part come with?",
        a: "A serviceable part should come with an authorised release certificate: an EASA Form 1, an FAA 8130-3 or a UK CAA Form 1, depending on the aircraft's registry and the maintenance organisation's approval. Aircraft Program checks the release certificate and trace on every option before it is presented.",
        link: { to: "/blog/easa-form-1-vs-faa-8130-3", label: "EASA Form 1 vs FAA 8130-3" },
      },
      {
        q: "What is the difference between rotable and expendable parts?",
        a: "Rotable parts, such as starters, generators and valves, can be overhauled and returned to service, so they are often supplied on exchange. Expendable parts, such as seals, filters and fasteners, are used once and replaced.",
        link: {
          to: "/blog/rotable-vs-expendable-aircraft-parts",
          label: "Rotable vs expendable parts",
        },
      },
      {
        q: "Should I buy or exchange a rotable part during an AOG?",
        a: "An exchange is usually quicker and cheaper: you receive a serviceable unit now and return your unserviceable core, paying an exchange fee plus any repair cost over a set limit. Buying outright avoids core charges and is better when your old unit is beyond economic repair.",
        link: {
          to: "/blog/aircraft-parts-exchange-vs-purchase",
          label: "Exchange vs purchase",
        },
      },
      {
        q: "What is a Parts Passport?",
        a: "A Parts Passport is the record Aircraft Program keeps for every part it sources: the release certificate, trace documents, supplier and shipping details. It stays on file for audits, inspections and pre-purchase reviews, and supports the aircraft's resale value.",
        link: { to: "/parts-passport", label: "Parts Passport" },
      },
    ],
  },
  {
    title: "Cost",
    items: [
      {
        q: "How much does AOG support cost?",
        a: "With Aircraft Program, retained AOG cover costs US$100 a month or US$1,000 a year per aircraft, with no per-request fee. A one-off request without enrolment carries a US$150 to US$250 handling fee. In both cases the part cost and a fixed sourcing fee are shown before you approve anything.",
        link: { to: "/pricing", label: "Pricing" },
      },
      {
        q: "How much does an AOG event cost an operator?",
        a: "Beyond the part itself, an AOG event can cost thousands of pounds a day in lost charters, crew hotels, replacement aircraft, rushed freight and engineer call-outs. Cutting the time spent finding the part is usually the biggest saving.",
        link: { to: "/blog/cost-of-aog", label: "The real cost of AOG" },
      },
      {
        q: "What is retained AOG support and why use it?",
        a: "Retained AOG support means the aircraft is enrolled before it is grounded. Its serial numbers, configuration, contacts and approvals are already on file, so the desk can go to suppliers as soon as the part number arrives instead of spending the first hour gathering details.",
        link: { to: "/blog/retained-aog-procurement", label: "Retained AOG procurement" },
      },
    ],
  },
];

export const AOG_FAQ_ITEMS = AOG_FAQ_GROUPS.flatMap((g) => g.items);

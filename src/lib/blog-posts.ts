export interface BlogPost {
  slug: string;
  title: string;
  /** Short headline used on cards and in related links. */
  cardTitle: string;
  description: string;
  published: string;
  modified?: string;
  displayDate: string;
  icon: "wrench" | "checklist" | "clock" | "cost" | "docs" | "truck" | "scale";
}

export const BLOG_POSTS = [
  {
    slug: "what-does-aog-mean-in-aviation",
    title: "What Does AOG Mean in Aviation? Definition & True Downtime Costs",
    cardTitle: "What Does AOG Mean in Aviation?",
    description:
      "Learn what AOG (Aircraft On Ground) means in aviation. Explore immediate operational costs, common causes, emergency MRO logistics, and compliance risks.",
    published: "2026-10-19",
    modified: "2026-10-30",
    displayDate: "19 October 2026",
    icon: "wrench",
  },
  {
    slug: "aog-response-checklist",
    title: "Aircraft AOG Response Checklist — What to Do When Grounded Off-Base",
    cardTitle: "AOG Response Checklist",
    description:
      "A step-by-step AOG response checklist for flight crews: cockpit fault logging, MEL deferral, AMO triage, parts sourcing, expedited logistics, and customs clearance.",
    published: "2026-10-19",
    modified: "2026-10-30",
    displayDate: "19 October 2026",
    icon: "checklist",
  },
  {
    slug: "retained-aog-procurement",
    title: "AOG Request: Why Retained Procurement Beats 2:00 AM Scrambling",
    cardTitle: "Retained AOG Procurement vs 2:00 AM Scrambling",
    description:
      "See how pre-enrolled aircraft information, pre-authorization, and a 24/7 AOG desk can help operators manage urgent aircraft parts procurement.",
    published: "2026-10-27",
    displayDate: "27 October 2026",
    icon: "clock",
  },
  {
    slug: "cost-of-aog",
    title: "Cost of AOG: What an Hour on the Ground Really Costs a Business Jet",
    cardTitle: "The True Cost of an AOG Hour",
    description:
      "Break down the cost of AOG for a business jet: direct parts and freight, replacement flights, crew expenses and the indirect costs that never reach the invoice.",
    published: "2026-10-30",
    displayDate: "30 October 2026",
    icon: "cost",
  },
  {
    slug: "easa-form-1-vs-faa-8130-3",
    title: "EASA Form 1 vs FAA 8130-3 vs UK CAA Form 1: Release Certificates Explained",
    cardTitle: "EASA Form 1 vs FAA 8130-3 vs UK CAA Form 1",
    description:
      "What EASA Form 1, FAA 8130-3 and UK CAA Form 1 each certify, what a dual release means, and the paperwork red flags that turn a located part into a second AOG delay.",
    published: "2026-10-30",
    displayDate: "30 October 2026",
    icon: "docs",
  },
  {
    slug: "aog-logistics",
    title: "AOG Logistics: Onboard Courier, Next Flight Out and Charter Dispatch",
    cardTitle: "AOG Logistics: OBC, NFO and Charter",
    description:
      "How AOG parts actually move: next flight out, onboard courier and dedicated charter compared, plus customs, dangerous goods and ramp-access planning.",
    published: "2026-10-30",
    displayDate: "30 October 2026",
    icon: "truck",
  },
  {
    slug: "aog-desk-vs-parts-broker",
    title: "AOG Desk vs Parts Broker: The Disclosed Agency Model Explained",
    cardTitle: "AOG Desk vs Traditional Parts Broker",
    description:
      "An AOG desk acting as your disclosed agent differs from a traditional parts broker. See how each is paid, what you can see, and the questions worth asking.",
    published: "2026-10-30",
    displayDate: "30 October 2026",
    icon: "scale",
  },
  {
    slug: "rotable-vs-expendable-aircraft-parts",
    title: "Rotable vs Expendable Aircraft Parts: How Each Category Is Sourced",
    cardTitle: "Rotable vs Expendable Aircraft Parts",
    description:
      "Rotable, repairable, expendable and consumable aircraft parts differ in price, lead time and paperwork. Learn how each category is sourced and why small items ground jets.",
    published: "2026-11-09",
    displayDate: "9 November 2026",
    icon: "wrench",
  },
  {
    slug: "aircraft-parts-traceability",
    title: "Aircraft Parts Traceability: Why Back-to-Birth Trace and NIS Matter",
    cardTitle: "Aircraft Parts Traceability",
    description:
      "What aircraft parts traceability means, how back-to-birth trace and non-incident statements work, and how to avoid suspected unapproved parts.",
    published: "2026-11-09",
    displayDate: "9 November 2026",
    icon: "docs",
  },
  {
    slug: "aircraft-parts-exchange-vs-purchase",
    title: "Aircraft Parts Exchange vs Outright Purchase vs Loan: Choosing Under Pressure",
    cardTitle: "Exchange vs Purchase vs Loan",
    description:
      "Compare aircraft parts exchange, outright purchase and loan structures, plus the core return terms that cause surprise invoices after an AOG.",
    published: "2026-11-09",
    displayDate: "9 November 2026",
    icon: "scale",
  },
  {
    slug: "pma-vs-oem-aircraft-parts",
    title: "PMA vs OEM Aircraft Parts: What Operators Should Know",
    cardTitle: "PMA vs OEM Aircraft Parts",
    description:
      "What an FAA PMA part is, why operators consider it, and what to check on registry, lease, warranty and resale before choosing PMA over OEM.",
    published: "2026-11-09",
    displayDate: "9 November 2026",
    icon: "checklist",
  },
  {
    slug: "private-jet-aog-prevention",
    title: "Private Jet AOG Prevention: Fly-Away Kit and Route Planning",
    cardTitle: "Private Jet AOG Prevention",
    description:
      "A practical checklist for reducing remote-airfield AOG risk: pre-trip review, route support, a sensible fly-away kit and a ready response plan.",
    published: "2026-11-09",
    displayDate: "9 November 2026",
    icon: "truck",
  },
  {
    slug: "aviation-speed-tape",
    title: "Aviation Speed Tape: What It Is and When It Is Used",
    cardTitle: "Aviation Speed Tape Explained",
    description:
      "What aviation speed tape is, when engineers use it as a temporary repair, why it is not duct tape, and why the right consumables matter for AOG.",
    published: "2026-11-09",
    displayDate: "9 November 2026",
    icon: "cost",
  },
  {
    slug: "mel-deferral-and-aog",
    title: "MEL Deferral and AOG: What Can Fly With a Defect and What Cannot",
    cardTitle: "MEL Deferral and AOG",
    description:
      "How a minimum equipment list works, what the repair interval categories mean, and when a defect that cannot be deferred turns into an AOG.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "checklist",
  },
  {
    slug: "aircraft-battery-aog-sourcing",
    title: "Aircraft Battery AOG: Emergency Sourcing and Shipping Guide",
    cardTitle: "Aircraft Battery AOG Sourcing",
    description:
      "Why aircraft batteries cause AOG events, how lead-acid, nickel-cadmium and lithium-ion types differ, and how dangerous goods rules shape emergency delivery.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "truck",
  },
  {
    slug: "king-air-aog-parts-guide",
    title: "King Air AOG Parts Guide: Fast-Tracking Critical Turboprop Components",
    cardTitle: "King Air AOG Parts Guide",
    description:
      "A practical guide to sourcing King Air AOG parts: engine accessories, landing gear, de-ice and electrical components, plus core exchange and documentation tips.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "wrench",
  },
  {
    slug: "citation-aog-parts-guide",
    title: "Citation AOG Parts Guide: Avionics, Actuators and Brakes",
    cardTitle: "Citation AOG Parts Guide",
    description:
      "How to approach a Citation AOG: common component areas, how to handle backorders with independent stock and rotable pools, and what documentation to ask for.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "wrench",
  },
  {
    slug: "challenger-aog-parts-guide",
    title: "Challenger AOG Parts Guide: Overcoming Supply Bottlenecks",
    cardTitle: "Challenger AOG Parts Guide",
    description:
      "A guide to Challenger AOG parts procurement: APU, avionics and engine accessories, exchange versus repair-and-return, and traceability on older components.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "wrench",
  },
  {
    slug: "falcon-aog-parts-guide",
    title: "Falcon AOG Parts Guide: Sourcing for Falcon 900, 2000 and 7X",
    cardTitle: "Falcon AOG Parts Guide",
    description:
      "Sourcing Falcon AOG parts: avionics, hydraulic and thrust reverser components, cross-border documentation and customs considerations.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "wrench",
  },
  {
    slug: "helicopter-aog-parts-support",
    title: "Helicopter AOG Support: Sourcing Critical Gearbox, Rotor and Engine Spares",
    cardTitle: "Helicopter AOG Support",
    description:
      "How helicopter AOG differs from fixed-wing, which components commonly drive requests, and how to source rotor, gearbox and engine spares for corporate and VIP aircraft.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "wrench",
  },
  {
    slug: "digital-parts-passport-resale-value",
    title: "The Digital Parts Passport: How Living Parts Records Protect Resale Value",
    cardTitle: "Digital Parts Passport and Resale Value",
    description:
      "Why missing release paperwork can slow a pre-purchase inspection, and how a digital parts record keeps documents together for audits and sale.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "docs",
  },
  {
    slug: "aog-customs-clearance-for-aircraft-parts",
    title: "AOG Customs Clearance for Aircraft Parts: A Planning Guide",
    cardTitle: "AOG Customs Clearance for Aircraft Parts",
    description:
      "How to plan customs for urgent aircraft parts: paperwork, descriptions and values, returned cores, and why clearance can delay an AOG more than the flight.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "truck",
  },
  {
    slug: "aviation-sealants-guide",
    title: "Aviation Sealants Guide: Classes, Work Life, Cure Time and Shelf Life",
    cardTitle: "Aviation Sealants Guide",
    description:
      "How aircraft sealants are classified, what work life and cure time mean, why shelf life matters, and how a missing sealant can hold up an aircraft.",
    published: "2026-11-13",
    displayDate: "13 November 2026",
    icon: "wrench",
  },
  {
    slug: "how-to-submit-an-aog-request",
    title: "How to Submit an AOG Request That Gets Quoted Fast",
    cardTitle: "How to Submit an AOG Request",
    description:
      "What to send when you submit an AOG request: part number, aircraft details, paperwork needs and delivery point, so suppliers can return an AOG parts quote fast.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "checklist",
  },
  {
    slug: "24-7-aog-desk-first-hour",
    title: "24/7 AOG Desk: What Happens in the First Hour",
    cardTitle: "24/7 AOG Desk: The First Hour",
    description:
      "What a 24/7 AOG desk does after your call: triage, supplier RFQs, paperwork checks, quote comparison and dispatch by next flight out, courier or charter.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "clock",
  },
  {
    slug: "aog-part-number-search",
    title: "AOG Part Number Searches: In Stock, Exchange, Ships Today",
    cardTitle: "Reading an AOG Part Number Listing",
    description:
      "How to read a part number listing in an AOG: in stock, exchange and ships today claims, condition codes, alternate part numbers and 8130-3 or Form 1 checks.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "docs",
  },
  {
    slug: "dangerous-goods-aog-shipping",
    title: "Dangerous Goods AOG Shipping: Batteries, Oxygen, Bottles",
    cardTitle: "Dangerous Goods (Hazmat) AOG Shipping",
    description:
      "Which aircraft parts count as dangerous goods, why they cannot always go next flight out or by on-board courier, and how to plan hazmat AOG shipping.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "truck",
  },
  {
    slug: "how-much-does-aog-support-cost",
    title: "How Much Does AOG Support Cost? Retained vs One-Off",
    cardTitle: "How Much Does AOG Support Cost?",
    description:
      "What AOG support costs: retained cover at US$100 a month or US$1,000 a year per aircraft, one-off request fees, and the part, freight and paperwork costs on top.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "cost",
  },
  {
    slug: "starter-generator-aog",
    title: "Starter Generator AOG: Exchange, Overhaul or Buy Outright",
    cardTitle: "Starter Generator AOG",
    description:
      "A failed starter generator grounds the aircraft. How to source a replacement fast: exchange vs outright, core charges, paperwork and what to send the desk.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "wrench",
  },
  {
    slug: "bleed-air-valve-aog",
    title: "Bleed Air Valve AOG: Sourcing Valves and Controllers Fast",
    cardTitle: "Bleed Air Valve AOG",
    description:
      "Bleed air valve and controller failures: MEL relief, why part number and modification status matter, exchange options and how to get a valve moving fast.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "wrench",
  },
  {
    slug: "aircraft-windshield-aog",
    title: "Aircraft Windshield AOG: Cracks, Delamination and Sourcing",
    cardTitle: "Aircraft Windshield AOG",
    description:
      "Cracked, delaminated or heater-failed windshields: what to check, why lead times are long, how to ship a large fragile part and what the desk needs from you.",
    published: "2026-12-11",
    displayDate: "11 December 2026",
    icon: "truck",
  },
] as const satisfies readonly BlogPost[];

export function getPost(slug: string): BlogPost | undefined {
  return (BLOG_POSTS as readonly BlogPost[]).find((p) => p.slug === slug);
}

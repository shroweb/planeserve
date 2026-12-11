// AOG support pages by airport (/aog-support/$airport). Each entry is written by
// hand so every page carries real local detail, not a swapped place name.
// Drive times are typical road times and vary with traffic.

export interface AirportPage {
  slug: string;
  name: string;
  /** Short name for titles and links. */
  short: string;
  icao: string;
  iata: string;
  city: string;
  country: string;
  region: "UK" | "Europe" | "Middle East" | "North America";
  intro: string;
  /** Where urgent parts usually arrive by air before the last leg. */
  cargoRoute: string;
  customs: string;
  /** Aircraft families commonly seen; keys of /parts/$airframe. */
  airframes: string[];
  localNotes: string[];
  faqs: { q: string; a: string }[];
}

const UK_CUSTOMS =
  "Parts from the EU or the US need a UK import declaration. A correct commercial invoice, part description and value, and a plan for any returned exchange core keep clearance quick.";
const EU_FROM_UK_US =
  "Parts from inside the EU move without customs. Parts from the UK, US or elsewhere need an EU import declaration, so the paperwork is prepared before the part leaves the supplier.";
const SWISS_CUSTOMS =
  "Switzerland is outside the EU customs union, so parts from the EU, UK and US all need a Swiss import declaration. Plan the paperwork before dispatch to avoid a hold on arrival.";
const US_CUSTOMS =
  "Parts from inside the US clear no customs. Parts from Europe or elsewhere need a US Customs and Border Protection entry, so a broker and paperwork are arranged before dispatch.";

export const AIRPORTS: AirportPage[] = [
  {
    slug: "london-heathrow-egll",
    name: "London Heathrow Airport",
    short: "Heathrow",
    icao: "EGLL",
    iata: "LHR",
    city: "London",
    country: "United Kingdom",
    region: "UK",
    intro:
      "Heathrow is the UK's largest airport and its main air cargo gateway. Few business jets are based there, but most urgent parts coming into the south of England arrive through it, and aircraft grounded on a Heathrow visit need parts fast.",
    cargoRoute:
      "Parts arrive directly at Heathrow on the next flight out from the US, Europe, the Middle East and Asia, then clear customs at the cargo terminals on the airport.",
    customs: UK_CUSTOMS,
    airframes: ["gulfstream", "challenger", "falcon"],
    localNotes: [
      "Heathrow is the usual entry point for AOG parts going on to Farnborough, Oxford, Luton and Biggin Hill.",
      "Cargo terminals have their own cut-offs and acceptance times; the desk books against them.",
      "Airside delivery to a visiting aircraft needs the handling agent arranged in advance.",
    ],
    faqs: [
      {
        q: "How long does an AOG part take to clear at Heathrow?",
        a: "It can be quick when the paperwork is ready before the flight lands. Missing invoices, vague descriptions or unplanned exchange cores are the usual causes of delay.",
      },
      {
        q: "Can a part be collected from Heathrow cargo and driven to another airport?",
        a: "Yes. Most London-area AOG deliveries work this way: the part lands at Heathrow and a courier takes it to the aircraft.",
      },
    ],
  },
  {
    slug: "manchester-egcc",
    name: "Manchester Airport",
    short: "Manchester",
    icao: "EGCC",
    iata: "MAN",
    city: "Manchester",
    country: "United Kingdom",
    region: "UK",
    intro:
      "Manchester is the largest airport in the north of England, with business aviation handling and direct long-haul flights. It is the natural AOG gateway for aircraft in the north of England.",
    cargoRoute:
      "Many parts can fly straight into Manchester on scheduled services. Others come through Heathrow and finish by road, typically three to four hours.",
    customs: UK_CUSTOMS,
    airframes: ["citation", "challenger", "phenom", "king-air"],
    localNotes: [
      "Direct flights from the US east coast and the Middle East can bring parts straight to Manchester.",
      "For parts already in the UK, a same-day van is often quicker than flying.",
      "Confirm the business aviation handler so the courier can deliver airside.",
    ],
    faqs: [
      {
        q: "Is it faster to fly an AOG part into Manchester or Heathrow?",
        a: "It depends on where the part starts. The desk compares a direct flight to Manchester with a Heathrow arrival and road transfer, and picks the faster.",
      },
      {
        q: "Can you support aircraft at smaller airports in the north of England?",
        a: "Yes. Manchester is often the gateway, with a courier taking the part on to the aircraft wherever it is.",
      },
    ],
  },
  {
    slug: "farnborough-eglf",
    name: "Farnborough Airport",
    short: "Farnborough",
    icao: "EGLF",
    iata: "FAB",
    city: "Farnborough, Hampshire",
    country: "United Kingdom",
    region: "UK",
    intro:
      "Farnborough is a business-aviation-only airport south-west of London, home to many large-cabin jets. When one is grounded here, the part usually needs to come through Heathrow and finish the trip by road.",
    cargoRoute:
      "Most urgent parts land at London Heathrow on the next flight out, then go by courier to Farnborough, typically under an hour by road.",
    customs: UK_CUSTOMS,
    airframes: ["gulfstream", "challenger", "falcon", "citation"],
    localNotes: [
      "Heathrow is the main entry point for parts flown in from the US and continental Europe.",
      "For parts already in the UK, a same-day van from the supplier is often faster than any flight.",
      "Arrange airside delivery details with the handling agent before the courier sets off.",
    ],
    faqs: [
      {
        q: "How fast can a part reach Farnborough from the US?",
        a: "Often overnight. A part on an evening flight from the US east coast can land at Heathrow the next morning and reach Farnborough by road within about an hour, subject to customs.",
      },
      {
        q: "Can a part be delivered to the aircraft at Farnborough?",
        a: "Yes. The desk coordinates with the handling agent and your maintenance organisation so the courier can hand the part over airside.",
      },
    ],
  },
  {
    slug: "luton-eggw",
    name: "London Luton Airport",
    short: "Luton",
    icao: "EGGW",
    iata: "LTN",
    city: "Luton, Bedfordshire",
    country: "United Kingdom",
    region: "UK",
    intro:
      "Luton combines airline traffic with one of the UK's busiest business aviation communities. Its location north of London puts both Stansted and Heathrow within reach for urgent parts.",
    cargoRoute:
      "Parts typically arrive at London Heathrow or London Stansted on the next flight out, then travel by road to Luton, usually around an hour from either.",
    customs: UK_CUSTOMS,
    airframes: ["challenger", "gulfstream", "citation", "phenom"],
    localNotes: [
      "Stansted can be the quicker gateway for European freight; Heathrow has more US flights.",
      "Airline schedules from Luton itself can carry hand-carried parts from Europe.",
      "Confirm the FBO and handling agent so the courier knows exactly where to go.",
    ],
    faqs: [
      {
        q: "Is it better to fly an AOG part into Heathrow or Stansted for Luton?",
        a: "It depends on where the part is. The desk compares flight times, cargo cut-offs and road time for both and picks whichever gets the part to the aircraft first.",
      },
      {
        q: "Can an on-board courier fly straight into Luton?",
        a: "Often, yes. Luton has scheduled flights from many European cities, so a courier can carry a small part as baggage and hand it over at the airport.",
      },
    ],
  },
  {
    slug: "biggin-hill-egkb",
    name: "London Biggin Hill Airport",
    short: "Biggin Hill",
    icao: "EGKB",
    iata: "BQH",
    city: "Bromley, south-east London",
    country: "United Kingdom",
    region: "UK",
    intro:
      "Biggin Hill is a business aviation airport in south-east London with a large maintenance community on site. Urgent parts usually come in through Heathrow or Gatwick.",
    cargoRoute:
      "Parts typically land at London Gatwick or Heathrow, then travel by road. Gatwick is usually the shorter drive.",
    customs: UK_CUSTOMS,
    airframes: ["citation", "challenger", "phenom", "falcon"],
    localNotes: [
      "Several maintenance organisations are based on the airfield, so the fitting engineer is often already on site.",
      "London traffic can stretch road times; the desk plans couriers around it.",
      "Check opening hours for out-of-hours deliveries before the part is dispatched.",
    ],
    faqs: [
      {
        q: "Which airport do AOG parts for Biggin Hill fly into?",
        a: "Usually Gatwick or Heathrow, depending on where the part starts. From there a courier drives it to Biggin Hill.",
      },
      {
        q: "Can you deliver out of hours at Biggin Hill?",
        a: "The desk confirms the airport's operating hours and the handling arrangements before dispatch, so the part is not left waiting at the gate.",
      },
    ],
  },
  {
    slug: "oxford-egtk",
    name: "London Oxford Airport",
    short: "Oxford",
    icao: "EGTK",
    iata: "OXF",
    city: "Kidlington, Oxfordshire",
    country: "United Kingdom",
    region: "UK",
    intro:
      "Oxford is a business aviation and training airport north of Oxford. With no scheduled cargo flights, every urgent part finishes its journey by road.",
    cargoRoute:
      "Parts typically arrive at London Heathrow on the next flight out, then go by road to Oxford, usually around an hour.",
    customs: UK_CUSTOMS,
    airframes: ["citation", "king-air", "phenom", "challenger"],
    localNotes: [
      "Heathrow is the usual gateway; Birmingham can work for some European routes.",
      "For UK-sourced parts, a direct van from the supplier is often the fastest option.",
      "Give the courier the hangar or FBO name in advance.",
    ],
    faqs: [
      {
        q: "How do AOG parts get to Oxford Airport?",
        a: "By road from the nearest major airport, usually Heathrow. The desk books the courier to meet the inbound flight.",
      },
      {
        q: "Can you source turboprop parts for Oxford-based aircraft?",
        a: "Yes. The desk sources for business jets, turboprops and helicopters, including King Air and other types common at Oxford.",
      },
    ],
  },
  {
    slug: "paris-le-bourget-lfpb",
    name: "Paris–Le Bourget Airport",
    short: "Paris Le Bourget",
    icao: "LFPB",
    iata: "LBG",
    city: "Paris",
    country: "France",
    region: "Europe",
    intro:
      "Le Bourget is Europe's busiest business aviation airport, just north of Paris. Paris Charles de Gaulle, a major cargo hub, is a short drive away.",
    cargoRoute:
      "Urgent parts usually land at Paris Charles de Gaulle on the next flight out and reach Le Bourget by road, typically in well under an hour.",
    customs: EU_FROM_UK_US,
    airframes: ["falcon", "gulfstream", "challenger", "citation"],
    localNotes: [
      "Charles de Gaulle has frequent flights from the US, the Middle East and across Europe.",
      "Parts from the UK now need EU customs paperwork; allow for it in the plan.",
      "Dassault Falcon support is strong in the Paris area.",
    ],
    faqs: [
      {
        q: "Do parts from the UK need customs clearance for Le Bourget?",
        a: "Yes. Since Brexit, parts from the UK need an EU import declaration. The desk prepares the paperwork before dispatch so the part does not sit at the airport.",
      },
      {
        q: "How quickly can a part reach Le Bourget from elsewhere in Europe?",
        a: "Often the same day. Parts from inside the EU clear no customs, and an on-board courier or the next flight out to Charles de Gaulle can cover most of Europe within hours.",
      },
    ],
  },
  {
    slug: "geneva-lsgg",
    name: "Geneva Airport",
    short: "Geneva",
    icao: "LSGG",
    iata: "GVA",
    city: "Geneva",
    country: "Switzerland",
    region: "Europe",
    intro:
      "Geneva is one of Europe's busiest business aviation airports, especially in the winter ski season. Switzerland's customs rules are the main thing to plan for.",
    cargoRoute:
      "Many parts can fly straight into Geneva on scheduled services; others come via Zurich or a nearby French airport and finish by road.",
    customs: SWISS_CUSTOMS,
    airframes: ["gulfstream", "falcon", "challenger", "citation"],
    localNotes: [
      "Winter weekends are peak traffic; plan deliveries around slot and ramp pressure.",
      "Swiss customs applies to EU-sourced parts too, unlike most of Europe.",
      "Confirm with the handling agent where and when the part can be handed over.",
    ],
    faqs: [
      {
        q: "Do EU parts need customs for Geneva?",
        a: "Yes. Switzerland is outside the EU customs union, so parts from France, Germany or anywhere else in the EU need a Swiss import declaration.",
      },
      {
        q: "Is ski season a problem for AOG at Geneva?",
        a: "It can be. Winter weekends are busy, so the desk plans the delivery time and handling in advance to avoid the part waiting on the ramp.",
      },
    ],
  },
  {
    slug: "nice-lfmn",
    name: "Nice Côte d'Azur Airport",
    short: "Nice",
    icao: "LFMN",
    iata: "NCE",
    city: "Nice",
    country: "France",
    region: "Europe",
    intro:
      "Nice is the main business aviation gateway for the Côte d'Azur and Monaco, with a strong summer peak. A grounded aircraft in July or August needs a fast plan.",
    cargoRoute:
      "Parts usually arrive on scheduled flights into Nice from Paris and other European hubs, or by on-board courier for the fastest option.",
    customs: EU_FROM_UK_US,
    airframes: ["gulfstream", "falcon", "challenger", "citation", "helicopter"],
    localNotes: [
      "Summer is peak season; ramp space and handling slots are under pressure.",
      "Helicopter traffic to Monaco is heavy, so helicopter AOG requests are common here.",
      "On-board couriers on direct flights from London and Paris are often the quickest route.",
    ],
    faqs: [
      {
        q: "What is the fastest way to get an AOG part to Nice?",
        a: "Often an on-board courier on a direct scheduled flight, which avoids cargo cut-offs. The desk compares this with the next flight out as cargo.",
      },
      {
        q: "Do you support helicopters at Nice?",
        a: "Yes. The desk sources helicopter parts as well as business jet and turboprop parts.",
      },
    ],
  },
  {
    slug: "zurich-lszh",
    name: "Zurich Airport",
    short: "Zurich",
    icao: "LSZH",
    iata: "ZRH",
    city: "Zurich",
    country: "Switzerland",
    region: "Europe",
    intro:
      "Zurich is Switzerland's largest airport and a major cargo hub, so many parts can fly straight in. Swiss customs is the step to plan for.",
    cargoRoute:
      "Parts often arrive directly at Zurich as air cargo on the next flight out, with good connections from the US, the UK and across Europe.",
    customs: SWISS_CUSTOMS,
    airframes: ["gulfstream", "falcon", "challenger", "citation"],
    localNotes: [
      "Direct cargo into Zurich avoids a road leg for most parts.",
      "Parts from the EU still need Swiss customs paperwork.",
      "Zurich can also serve as the gateway for aircraft grounded elsewhere in Switzerland.",
    ],
    faqs: [
      {
        q: "Can AOG parts fly directly into Zurich?",
        a: "Usually, yes. Zurich has frequent cargo and passenger flights from major parts hubs, so the part can often land at the same airport as the aircraft.",
      },
      {
        q: "How long does Swiss customs take for an AOG part?",
        a: "It can be quick when the paperwork is right. The desk prepares the invoice, description and value before dispatch to avoid delays.",
      },
    ],
  },
  {
    slug: "dubai-al-maktoum-omdw",
    name: "Dubai Al Maktoum International Airport (Dubai World Central)",
    short: "Dubai Al Maktoum",
    icao: "OMDW",
    iata: "DWC",
    city: "Dubai South",
    country: "United Arab Emirates",
    region: "Middle East",
    intro:
      "Al Maktoum International, also called Dubai World Central, is Dubai's main business aviation airport and a large cargo airport. Parts can come in on cargo flights or through Dubai International.",
    cargoRoute:
      "Parts arrive either directly at Al Maktoum as cargo or at Dubai International (DXB), roughly 45 minutes to an hour away by road.",
    customs:
      "Parts imported into the UAE need customs clearance. A correct commercial invoice and part description, arranged before dispatch, keep the part moving.",
    airframes: ["gulfstream", "challenger", "falcon", "citation"],
    localNotes: [
      "Dubai is a major hub, so connections from Europe, Asia and the US are frequent.",
      "Summer heat can affect some consumables and batteries; ask about storage and transport.",
      "Weekends follow the UAE calendar; confirm customs and handling hours.",
    ],
    faqs: [
      {
        q: "Which Dubai airport should an AOG part fly into?",
        a: "It depends on the flights available. The desk compares cargo into Al Maktoum directly with Dubai International plus a road transfer.",
      },
      {
        q: "Can you get parts to Dubai from Europe overnight?",
        a: "Often, yes. Overnight flights from European hubs land in Dubai the next morning, subject to customs clearance.",
      },
    ],
  },
  {
    slug: "teterboro-kteb",
    name: "Teterboro Airport",
    short: "Teterboro",
    icao: "KTEB",
    iata: "TEB",
    city: "Teterboro, New Jersey",
    country: "United States",
    region: "North America",
    intro:
      "Teterboro is the main business aviation airport for New York City, a few miles from Manhattan. Newark and JFK give it some of the best cargo connections in the world.",
    cargoRoute:
      "Domestic parts often arrive by overnight courier or the next flight out into Newark or JFK, then by road. Newark is usually the shorter drive.",
    customs: US_CUSTOMS,
    airframes: ["gulfstream", "challenger", "falcon", "citation", "phenom"],
    localNotes: [
      "Most US parts can reach Teterboro the same day or overnight.",
      "Manhattan and New Jersey traffic can add time to the road leg.",
      "FAA 8130-3 is the usual release certificate for US-sourced parts; check if your operator needs a dual release.",
    ],
    faqs: [
      {
        q: "How fast can a part reach Teterboro?",
        a: "Often the same day for parts in the US, by next flight out into Newark or JFK and a short road transfer.",
      },
      {
        q: "Do I need an EASA Form 1 for a European-registered aircraft at Teterboro?",
        a: "Possibly. A European-registered aircraft usually needs a part with a release its authority accepts, such as a dual-release 8130-3. Confirm with your maintenance organisation.",
      },
    ],
  },
  {
    slug: "van-nuys-kvny",
    name: "Van Nuys Airport",
    short: "Van Nuys",
    icao: "KVNY",
    iata: "VNY",
    city: "Los Angeles, California",
    country: "United States",
    region: "North America",
    intro:
      "Van Nuys, in the San Fernando Valley, is one of the busiest general aviation airports in the world and the main business aviation airport for Los Angeles.",
    cargoRoute:
      "Parts usually arrive at Los Angeles International (LAX) by next flight out or overnight courier, then go by road, typically under an hour outside rush hour.",
    customs: US_CUSTOMS,
    airframes: ["gulfstream", "challenger", "citation", "falcon", "phenom"],
    localNotes: [
      "LAX has strong connections across the US and the Pacific.",
      "Los Angeles traffic can double road times at peak hours; the desk plans around it.",
      "Burbank is a nearby alternative gateway for some domestic flights.",
    ],
    faqs: [
      {
        q: "Which airport do AOG parts for Van Nuys come through?",
        a: "Usually LAX, sometimes Burbank for domestic flights. A courier then drives the part to Van Nuys.",
      },
      {
        q: "Can you deliver to the aircraft at Van Nuys?",
        a: "Yes. The desk coordinates with the FBO and your maintenance organisation so the part is handed over where it is needed.",
      },
    ],
  },
];

export function getAirport(slug: string) {
  return AIRPORTS.find((a) => a.slug === slug.toLowerCase());
}

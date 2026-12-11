// Airframe data shown on /parts/$airframe and the public parts list.

export interface AirframeData {
  title: string;
  name: string;
  category: string;
  description: string;
  popularModels: string[];
  ataBreakdown: { chapter: string; title: string; commonParts: string[] }[];
  supplierHighlights: string;
}

export const AIRFRAME_DATABASE: Record<string, AirframeData> = {
  challenger: {
    title: "Bombardier Challenger & Global Aircraft Parts Sourcing",
    name: "Challenger",
    category: "Super-Midsize & Ultra Long-Range Jets",
    description:
      "Rapid rotable procurement and AOG dispatch for Bombardier Challenger 300, 350, 604, 605, 650, and Global Express / 5000 / 6000 / 7500. Full FAA 8130-3 and EASA Form 1 trace.",
    popularModels: [
      "Challenger 300 / 350 / 3500",
      "Challenger 604 / 605 / 650",
      "Global Express / XRS",
      "Global 5000 / 6000 / 7500",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 29",
        title: "Hydraulic Power",
        commonParts: [
          "Engine-driven hydraulic pumps",
          "Electric motor pumps (ACMP)",
          "Hydraulic accumulators",
          "PTU valves",
        ],
      },
      {
        chapter: "ATA 32",
        title: "Landing Gear & Brakes",
        commonParts: [
          "Carbon brake heat packs",
          "Main & nose gear actuators",
          "Anti-skid control valves",
          "Wheel assemblies",
        ],
      },
      {
        chapter: "ATA 24",
        title: "Electrical Power",
        commonParts: [
          "Integrated Drive Generators (IDG)",
          "Generator Control Units (GCU)",
          "Transformer Rectifier Units (TRU)",
        ],
      },
      {
        chapter: "ATA 27",
        title: "Flight Controls",
        commonParts: [
          "Power Flight Control Units (PFCU)",
          "Flap actuator gearboxes",
          "Elevator feel computers",
          "Horizontal stab actuators",
        ],
      },
    ],
    supplierHighlights:
      "Direct lines into Bombardier Authorized Service Facilities and surplus teardown inventory in Europe, North America, and UAE.",
  },
  citation: {
    title: "Cessna Citation Aircraft Parts Sourcing & Rotable Desk",
    name: "Cessna Citation",
    category: "Light, Midsize & Super-Midsize Jets",
    description:
      "Specialized parts sourcing and AOG response across the entire Cessna Citation family: Mustang, CJ1/2/3/4, Citation XLS/XLS+, Sovereign, Latitude, and Longitude.",
    popularModels: [
      "Citation Mustang (510)",
      "Citation CJ1+ / CJ2+ / CJ3+ / CJ4",
      "Citation Excel / XLS / XLS+ (560XL)",
      "Citation Sovereign / Sovereign+ (680)",
      "Citation Latitude (680A) & Longitude (700)",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 24",
        title: "Electrical Power",
        commonParts: [
          "Starter-generators (Safran / APC)",
          "Emergency power supplies",
          "GCUs and main battery contactors",
        ],
      },
      {
        chapter: "ATA 32",
        title: "Landing Gear & Brakes",
        commonParts: [
          "Brake assemblies & wear pins",
          "Gear selector valves",
          "Nosewheel steering actuators",
        ],
      },
      {
        chapter: "ATA 34",
        title: "Navigation & Avionics",
        commonParts: [
          "Garmin G1000/G3000 LRUs",
          "Collins Pro Line 21 displays",
          "AHRS units & ADC sensors",
        ],
      },
      {
        chapter: "ATA 21",
        title: "Air Conditioning & Pressurization",
        commonParts: [
          "Air cycle machines (ACM)",
          "Outflow valves",
          "Bleed air temperature control valves",
        ],
      },
    ],
    supplierHighlights:
      "Deep rotable stock agreements with Textron Aviation distributors, MRO parts pools, and certified 145 overhaul stations.",
  },
  gulfstream: {
    title: "Gulfstream Aircraft Parts Sourcing & AOG Desk",
    name: "Gulfstream",
    category: "Large-Cabin & Ultra Long-Range Business Jets",
    description:
      "Global procurement network for Gulfstream G200, G280, GIV/G450, GV/G550, and G650/G650ER. Certified avionics, rotable exchange, and line replaceable units.",
    popularModels: [
      "Gulfstream G200 / G280",
      "Gulfstream GIV / GIV-SP / G450",
      "Gulfstream GV / G550",
      "Gulfstream G650 / G650ER",
      "Gulfstream G500 / G600",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 49",
        title: "Airborne Auxiliary Power (APU)",
        commonParts: [
          "Honeywell 36-150 / RE220 line components",
          "APU fuel control units",
          "Starter motors and igniter plugs",
        ],
      },
      {
        chapter: "ATA 27",
        title: "Flight Controls",
        commonParts: [
          "Elevator & aileron hydraulic boosters",
          "Flap drive motors",
          "Rudder trim actuators",
        ],
      },
      {
        chapter: "ATA 29",
        title: "Hydraulics",
        commonParts: [
          "Engine driven pumps (Abex/Eaton)",
          "Auxiliary DC hydraulic pump",
          "PTU and accumulator bottles",
        ],
      },
      {
        chapter: "ATA 34",
        title: "Avionics & Cockpit",
        commonParts: [
          "PlaneView / Honeywell Primus Epic LRUs",
          "Display units (DU-885/DU-1310)",
          "EGPWS computers",
        ],
      },
    ],
    supplierHighlights:
      "Access to private flight department consignments, Part 145 rotable loan programs, and teardown packages globally.",
  },
  phenom: {
    title: "Embraer Phenom, Legacy & Praetor Parts Sourcing",
    name: "Phenom",
    category: "Entry-Level, Midsize & Super-Midsize Jets",
    description:
      "Parts logistics and urgent AOG components for Embraer Phenom 100/300, Legacy 450/500/600/650, and Praetor 500/600. Dual-release documentation guaranteed.",
    popularModels: [
      "Phenom 100 / 100EV",
      "Phenom 300 / 300E",
      "Legacy 450 / 500",
      "Legacy 600 / 650",
      "Praetor 500 / 600",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 32",
        title: "Brakes & Steering",
        commonParts: [
          "Brake-by-wire control units (BCU)",
          "Carbon brake assemblies",
          "Landing gear proximity sensors",
        ],
      },
      {
        chapter: "ATA 24",
        title: "Electrical & Generation",
        commonParts: [
          "Brushless starter-generators",
          "Secondary power distribution boxes (SPDB)",
          "Inverters",
        ],
      },
      {
        chapter: "ATA 73",
        title: "Engine Fuel & Control",
        commonParts: [
          "Pratt & Whitney PW535 / PW617 accessories",
          "Honeywell HTF7500E FADEC computers",
          "Fuel metering valves",
        ],
      },
    ],
    supplierHighlights:
      "Pre-vetted European and US distributor pipelines with rapid dispatch into major business aviation hubs.",
  },
  hawker: {
    title: "Hawker & Beechcraft Jet Parts Sourcing",
    name: "Hawker",
    category: "Midsize Business Jets",
    description:
      "Hard-to-source rotable components, structural assemblies, and engine accessories for Hawker 750, 800XP, 850XP and 900XP, plus Premier I/IA.",
    popularModels: [
      "Hawker 800XP / 850XP / 900XP",
      "Hawker 750 / 1000",
      "Beechjet 400A / Hawker 400XP",
      "Premier I / IA",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 71-80",
        title: "Powerplant & Accessories",
        commonParts: [
          "TFE731 rotable accessories",
          "Fuel control units",
          "Starter-generators & bleed valves",
        ],
      },
      {
        chapter: "ATA 27",
        title: "Flight Controls",
        commonParts: [
          "Flap drive flex shafts and gearboxes",
          "Aileron trim actuators",
          "Rudder bias struts",
        ],
      },
      {
        chapter: "ATA 30",
        title: "Ice & Rain Protection",
        commonParts: [
          "TKS fluid metering pumps",
          "Windshield heat controllers",
          "Wing and tail anti-ice components",
        ],
      },
    ],
    supplierHighlights:
      "Extensive rotable core exchange network and FAA/EASA certified teardown stock for legacy and in-production airframes.",
  },
  "king-air": {
    title: "Beechcraft King Air Parts Sourcing & AOG Support",
    name: "King Air",
    category: "Twin Turboprops",
    description:
      "AOG parts support for Beechcraft King Air 200, 250, 260, 300, 350 and 360 operators, including PT6A accessories, landing gear and de-ice components with full release documentation.",
    popularModels: [
      "King Air C90 / E90",
      "King Air B200 / 250 / 260",
      "King Air 300 / 350 / 350i",
      "King Air 360",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 71-80",
        title: "PT6A Powerplant Accessories",
        commonParts: ["Starter-generators", "Fuel control units (FCUs)", "Bleed air valves"],
      },
      {
        chapter: "ATA 32",
        title: "Landing Gear",
        commonParts: ["Gear actuators", "Brake assemblies", "Gear position switches"],
      },
      {
        chapter: "ATA 30",
        title: "Ice & Rain Protection",
        commonParts: [
          "Pneumatic de-ice boots",
          "De-ice controllers",
          "Propeller de-ice components",
        ],
      },
    ],
    supplierHighlights:
      "Sourcing across Textron distributors, independent rotable pools and certified overhaul stations, with core exchange logistics managed for you.",
  },
  falcon: {
    title: "Dassault Falcon Parts Sourcing & AOG Support",
    name: "Falcon",
    category: "Large-Cabin Tri-Jets & Twin Jets",
    description:
      "AOG parts support for Dassault Falcon 900, 2000 and 7X/8X operators: avionics LRUs, hydraulics and thrust reverser components with FAA 8130-3 and EASA Form 1 documentation.",
    popularModels: [
      "Falcon 900B / 900EX / 900LX",
      "Falcon 2000 / 2000EX / 2000LX",
      "Falcon 7X / 8X",
      "Falcon 50 / 50EX",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 34",
        title: "Avionics (EASy Cockpit)",
        commonParts: ["Display units", "Flight management components", "Radio and navigation LRUs"],
      },
      {
        chapter: "ATA 29",
        title: "Hydraulics",
        commonParts: ["Engine-driven pumps", "Accumulators", "Selector valves"],
      },
      {
        chapter: "ATA 78",
        title: "Thrust Reversers",
        commonParts: ["Reverser actuators", "Position sensors", "Control valves"],
      },
    ],
    supplierHighlights:
      "European and North American supplier network, with customs documentation handled for cross-border dispatch of French-manufactured parts.",
  },
  learjet: {
    title: "Learjet Parts Sourcing & AOG Support",
    name: "Learjet",
    category: "Light & Midsize Business Jets",
    description:
      "AOG parts support for Learjet 35, 45, 60 and 75 operators, including legacy components affected by obsolescence, with traceable documentation.",
    popularModels: [
      "Learjet 31A / 35A / 36A",
      "Learjet 40 / 45 / 45XR",
      "Learjet 55 / 60 / 60XR",
      "Learjet 70 / 75",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 32",
        title: "Landing Gear & Brakes",
        commonParts: ["Brake assemblies", "Anti-skid components", "Gear actuators"],
      },
      {
        chapter: "ATA 24",
        title: "Electrical Power",
        commonParts: ["Starter-generators", "Generator control units", "Batteries"],
      },
      {
        chapter: "ATA 21",
        title: "Environmental Systems",
        commonParts: ["Air cycle machines", "Bleed air valves", "Pressurization controllers"],
      },
    ],
    supplierHighlights:
      "Access to certified teardown stock and overhaul stations for out-of-production Learjet components, with trace documents verified before dispatch.",
  },
  helicopter: {
    title: "Helicopter AOG Support & Parts Sourcing",
    name: "Helicopter",
    category: "Corporate, VIP & Utility Rotorcraft",
    description:
      "AOG parts procurement for corporate and VIP helicopters, including Leonardo AW109 and AW139, Airbus H125 and H145 and Bell 429: gearbox, rotor and turboshaft accessories.",
    popularModels: [
      "Leonardo AW109 / AW139",
      "Airbus H125 / H130 / H145",
      "Bell 407 / 429",
      "Sikorsky S-76",
    ],
    ataBreakdown: [
      {
        chapter: "ATA 62-65",
        title: "Rotors & Drive Systems",
        commonParts: [
          "Main and tail rotor pitch links",
          "Tail rotor gearbox components",
          "Drive shaft couplings",
        ],
      },
      {
        chapter: "ATA 24",
        title: "Electrical Power",
        commonParts: ["Starter-generators", "Inverters", "Batteries"],
      },
      {
        chapter: "ATA 73",
        title: "Engine Fuel & Control",
        commonParts: ["Fuel control units", "FADEC components", "Fuel pumps"],
      },
    ],
    supplierHighlights:
      "A procurement partner for operators and MROs: we source, verify and deliver the part while your approved maintenance organisation fits it.",
  },
};

/**
 * Engine platforms by airframe family. Shown on each /parts/$airframe page so
 * operators searching by engine type land on the right desk. Variants differ by
 * serial number and modification status, so the page tells readers to confirm
 * against their own records.
 */
export const AIRFRAME_ENGINES: Record<string, { models: string; engine: string }[]> = {
  challenger: [
    { models: "Challenger 300 / 350 / 3500", engine: "Honeywell HTF7000 series" },
    { models: "Challenger 604 / 605 / 650", engine: "GE CF34-3 series" },
    { models: "Global Express / XRS / 5000 / 6000", engine: "Rolls-Royce BR710" },
    { models: "Global 7500", engine: "GE Passport" },
  ],
  citation: [
    { models: "Citation Mustang", engine: "Pratt & Whitney Canada PW615F" },
    { models: "Citation CJ1+ / CJ2+ / CJ3+ / CJ4", engine: "Williams International FJ44 series" },
    { models: "Citation Excel / XLS / XLS+", engine: "Pratt & Whitney Canada PW545 series" },
    { models: "Citation Sovereign / Latitude", engine: "Pratt & Whitney Canada PW306 series" },
    { models: "Citation Longitude", engine: "Honeywell HTF7700L" },
  ],
  gulfstream: [
    { models: "Gulfstream G200", engine: "Pratt & Whitney Canada PW306A" },
    { models: "Gulfstream G280", engine: "Honeywell HTF7250G" },
    { models: "Gulfstream GIV / GIV-SP / G450", engine: "Rolls-Royce Tay 611-8 series" },
    { models: "Gulfstream GV / G550", engine: "Rolls-Royce BR710" },
    { models: "Gulfstream G650 / G650ER", engine: "Rolls-Royce BR725" },
    { models: "Gulfstream G500 / G600", engine: "Pratt & Whitney Canada PW800 series" },
  ],
  phenom: [
    { models: "Phenom 100 / 100EV", engine: "Pratt & Whitney Canada PW617F series" },
    { models: "Phenom 300 / 300E", engine: "Pratt & Whitney Canada PW535E series" },
    { models: "Legacy 450 / 500, Praetor 500 / 600", engine: "Honeywell HTF7500E" },
    { models: "Legacy 600 / 650", engine: "Rolls-Royce AE3007A series" },
  ],
  hawker: [
    { models: "Hawker 750 / 800XP / 850XP / 900XP", engine: "Honeywell TFE731 series" },
    { models: "Hawker 1000", engine: "Pratt & Whitney Canada PW305" },
    { models: "Beechjet 400A / Hawker 400XP", engine: "Pratt & Whitney Canada JT15D-5" },
    { models: "Premier I / IA", engine: "Williams International FJ44-2A" },
  ],
  "king-air": [
    { models: "King Air C90 to King Air 360", engine: "Pratt & Whitney Canada PT6A series" },
  ],
  falcon: [
    { models: "Falcon 50 / 50EX, 900 series", engine: "Honeywell TFE731 series" },
    { models: "Falcon 2000", engine: "CFE738" },
    { models: "Falcon 2000EX / LX", engine: "Pratt & Whitney Canada PW308C" },
    { models: "Falcon 7X", engine: "Pratt & Whitney Canada PW307A" },
    { models: "Falcon 8X", engine: "Pratt & Whitney Canada PW307D" },
  ],
  learjet: [
    {
      models: "Learjet 31A / 35A / 36A / 40 / 45 / 55 / 70 / 75",
      engine: "Honeywell TFE731 series",
    },
    { models: "Learjet 60 / 60XR", engine: "Pratt & Whitney Canada PW305A" },
  ],
  helicopter: [
    { models: "Airbus H125 / H130 / H145", engine: "Safran Arriel 2 series" },
    { models: "Leonardo AW139", engine: "Pratt & Whitney Canada PT6C-67C" },
    { models: "Leonardo AW109", engine: "Pratt & Whitney Canada PW206 / PW207 series" },
    { models: "Bell 407", engine: "Rolls-Royce 250-C47 series" },
    { models: "Bell 429", engine: "Pratt & Whitney Canada PW207D series" },
    {
      models: "Sikorsky S-76",
      engine: "Safran Arriel 2S or Pratt & Whitney Canada PT6B, by variant",
    },
  ],
};

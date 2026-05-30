import type {
  PlantType,
  ServicePhase,
  DataTableData,
  ClientType,
  ProcessStage,
} from "./types";

export const plantTypes: PlantType[] = [
  {
    id: "bitumen",
    name: "Bitumen Product Plants",
    tagline: "A1 — Conventional Bitumen Manufacturing",
    description:
      "Full range of conventional bitumen products — Emulsion, PMB, CRMB, Decanter and Blown Bitumen — from concept to commercial production.",
    points: [
      "Bitumen Emulsion",
      "PMB — Polymer Modified Bitumen",
      "CRMB — Crumb Rubber Modified Bitumen",
      "Bitumen Decanter",
      "Blown / Oxidised Bitumen",
    ],
  },
  {
    id: "bio-bitumen",
    name: "Pyrolysis-Based Bio-Bitumen Plant",
    tagline: "A2 — CSIR-CRRI (KrishiBind) Compliant",
    description:
      "Agro-waste → pyrolysis → bio-oil blended 15–30% with VG-30 to CSIR-CRRI (KrishiBind) specification. NHAI/MoRTH compliant.",
    points: [
      "Agro-waste feedstock (rice straw, groundnut shells, cotton stalk, bagasse)",
      "Pyrolysis at 450–550°C; bio-oil yield 20–25%",
      "Bio-oil blended 15–30% with VG-30 per CSIR-CRRI spec",
      "NHAI/MoRTH compliant — equal or better road performance",
      "Eligible for 25% capital subsidy under MNRE Waste-to-Wealth Mission",
    ],
  },
  {
    id: "plastic-to-fuel",
    name: "Pyrolysis-Based Plastic-to-Fuel Plant",
    tagline: "A3 — Waste Plastic → Usable Fuel/Oil",
    description:
      "Waste plastic converted via pyrolysis to usable fuel/oil — aligned with India's plastic-waste (EPR) and waste-to-energy push.",
    points: [
      "Waste plastic (EPR-compliant) as feedstock",
      "Pyrolysis conversion to usable fuel/oil",
      "Aligned with India's waste-to-energy national mandate",
      "EPR compliance and carbon-credit eligible",
      "Can be combined with bio-bitumen plant for dual-grade output",
    ],
  },
  {
    id: "tyre-to-oil",
    name: "Pyrolysis-Based RPO — Waste Tyre / Rubber-to-Oil Plant",
    tagline: "A4 — End-of-Life Tyres → RPO + Carbon Black + Steel",
    description:
      "End-of-life tyres and rubber converted via pyrolysis to Recovered Pyrolysis Oil (RPO), carbon black and steel.",
    points: [
      "End-of-life tyre and rubber feedstock",
      "Recovered Pyrolysis Oil (RPO) as primary output",
      "Carbon black and steel wire as valuable co-products",
      "Addresses India's waste tyre disposal challenge",
      "Multiple revenue streams from a single feedstock",
    ],
  },
];

export const servicePhases: ServicePhase[] = [
  {
    n: 1,
    title: "Project Preparation",
    detail:
      "Feasibility, DPR, financial modelling (ROI/IRR/break-even/5-yr cash flow), Bank DPR + CMA, loan facilitation, subsidy identification",
  },
  {
    n: 2,
    title: "Land & Civil",
    detail:
      "Site selection, location scoring (biomass+logistics+power+subsidy), layout design, civil supervision, soil testing",
  },
  {
    n: 3,
    title: "Regulatory & Compliance",
    detail:
      "Factory/Fire/PESO, PCB CTE/CTO, EIA, GST/Udyam/Trade, NHAI/MoRTH empanelment, BIS/NABL, 25+ licence types",
  },
  {
    n: 4,
    title: "Machinery & Plant Setup",
    detail:
      "Verified OEM vendor network, best-price negotiation, installation, commissioning, trial runs, quality lab",
  },
  {
    n: 5,
    title: "Technology & Production",
    detail:
      "4-stage bio-bitumen process; product mix Emulsion/CRMB/PMB/VG-30/Bio-Modified VG-30",
  },
  {
    n: 6,
    title: "HR & Training",
    detail:
      "Recruitment, operator training (pyrolysis, blending, QC), safety & environmental compliance training",
  },
  {
    n: 7,
    title: "Market & Sales Support",
    detail:
      "Buyer network (2,758 contractors + 994 traders + 360 importers), NHAI/PWD tender tracking, 6-month hand-holding",
  },
];

export const capacities: DataTableData = {
  headers: ["Capacity", "Investment (approx.)", "Best for"],
  rows: [
    { cells: ["5 MT/Day", "Rs 1.5 Crore", "Trial / Entry-level"] },
    { cells: ["10 MT/Day", "Rs 3.0 Crore", "Small MSME / Individual"] },
    { cells: ["15 MT/Day", "Rs 4.5 Crore", "MSME Scale"] },
    { cells: ["20 MT/Day", "Rs 8.0 Crore", "Medium Scale"] },
    { cells: ["25 MT/Day", "Rs 10.0 Crore", "Medium-Large Scale"] },
    { cells: ["30–50 MT/Day", "Rs 12–16 Crore", "Commercial / Industrial"] },
    { cells: ["75 / 100 MT/Day", "Custom project", "Large industrial"] },
  ],
  note: "Indicative only — exact cost depends on location, land, biomass availability and process stages.",
};

export const clientTypes: ClientType[] = [
  {
    type: "New Investor (no prior experience)",
    detail: "A-to-Z setup",
    investment: "Rs 2–6 Cr",
  },
  {
    type: "Existing Bitumen Company",
    detail: "Add bio-bitumen line",
    investment: "Rs 80 L–2 Cr add-on",
  },
  {
    type: "Existing Pyrolysis Operator",
    detail: "Convert bio-oil to bio-bitumen",
    investment: "Rs 40–80 L",
  },
  {
    type: "Existing Biomass Pellet Manufacturer",
    detail: "Add pyrolysis + blending",
    investment: "Rs 1–2 Cr",
  },
  {
    type: "Agro-Processor / Farmer Cooperative / CSIR Licensee",
    detail: "Lowest raw-material cost, highest margins",
    investment: "Rs 1.5–4 Cr",
  },
];

export const process: ProcessStage[] = [
  {
    n: 1,
    title: "Raw Material Procurement & Pelletization",
    detail:
      "Agro-waste (rice straw, groundnut shells, cotton stalk, bagasse) sourced within 50–100 km",
  },
  {
    n: 2,
    title: "Pyrolysis & Bio-Oil Extraction",
    detail: "Biomass heated 450–550°C; bio-oil yield 20–25%",
  },
  {
    n: 3,
    title: "Bio-Oil Refining & Blending",
    detail:
      "Oxidation at 230–250°C; blend 15–30% with VG-30 per CSIR-CRRI specification",
  },
  {
    n: 4,
    title: "Testing, Certification & Marketing",
    detail:
      "Penetration/softening/ductility/rutting tests; NHAI/MoRTH certification; supply to contractors/PWD/NHAI",
  },
];

export const documents: string[] = [
  "Bank/Loan: DPR, CMA data, 5-yr financial projections, break-even, ROI/IRR, bank-format DPR",
  "Government/Subsidy: MNRE application, state industrial policy registration, GeM support, carbon-credit documentation",
  "Regulatory: EIA, PCB consent package, Factory License, PESO License",
  "Investor: 14-slide presentation, Project Information Memorandum, shareholder agreement template",
  "Engineering: Site layout & GA drawings, PFD, civil foundation plan, electrical SLD, machinery layout, P&ID, fire safety, tank-farm (PESO), BOQ",
];

export const fees: DataTableData = {
  headers: ["Service", "Fee range"],
  rows: [
    {
      cells: [
        "Detailed Project Report (DPR)",
        "Rs 2–5 Lakh (capacity-based)",
      ],
    },
    {
      cells: [
        "Plant Setup Consulting",
        "Rs 8–25 Lakh (capacity + scope)",
      ],
    },
    {
      cells: ["Monthly Retainer (post-setup)", "Rs 1–2 Lakh / month"],
    },
    {
      cells: ["Bank DPR + Financial Model", "Rs 1–2 Lakh"],
    },
  ],
};

export const financing: DataTableData = {
  headers: ["Scheme", "Interest", "Max Loan", "Collateral"],
  rows: [
    {
      cells: ["CGTMSE (collateral-free)", "~12%", "Rs 5 Cr", "None"],
    },
    {
      cells: ["SBI MSME Term Loan", "~11.5%", "Rs 10 Cr", "Plant & Machinery"],
    },
    {
      cells: ["Bank of Baroda MSME", "~11%", "Rs 25 Cr", "Property/Fixed Assets"],
    },
    {
      cells: ["SIDBI Direct Lending", "~10.5%", "Rs 15 Cr", "Plant & Machinery"],
    },
    {
      cells: ["State Subsidy + Loan", "~9%", "Rs 20 Cr", "Land + Building"],
    },
  ],
};

export const impact: string[] = [
  "Reduces stubble burning — ~2.5 MT crop residue used per MT of bio-bitumen",
  "Carbon credits — ~0.35 t CO₂ saved per MT (≈ Rs 2,500+/MT additional revenue)",
  "Cuts import dependency — saves ~Rs 38,000+ per MT in bitumen imports",
  "Creates 30–50+ rural jobs per plant; direct farmer income for agro-waste",
];

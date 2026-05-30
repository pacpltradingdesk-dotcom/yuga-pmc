import type { FundraisingItem } from "./types";

export const fundraising: FundraisingItem[] = [
  {
    category: "Equity Funding",
    items: [
      {
        name: "Seed Funding",
        detail: "Early capital; founder/angel structuring",
      },
      {
        name: "Series A / B / C Rounds",
        detail:
          "Scaling capital from angels/VCs/PE; cap-table & dilution planning",
      },
      {
        name: "Strategic / JV Investment",
        detail: "Corporate and joint-venture funding",
      },
    ],
  },
  {
    category: "IPO & Public Listing",
    items: [
      {
        name: "SME IPO & Main-Board IPO Readiness",
        detail:
          "Done before — Omnipotent Industries, BSE IPO 2020, fully subscribed",
      },
      {
        name: "Pre-IPO Structuring",
        detail:
          "Merchant-banker & registrar coordination, DRHP support, post-listing compliance",
      },
    ],
  },
  {
    category: "Debt & Government Funding",
    items: [
      {
        name: "Bank Term Loans",
        detail: "Working-capital & project finance (see loan table in PMC section)",
      },
      {
        name: "Government Subsidy & Grants",
        detail:
          "25% capital subsidy (MNRE Waste-to-Wealth), state policy, MSME/Udyam, GeM",
      },
      {
        name: "Carbon Credit & EPR Monetisation",
        detail: "Additional revenue stream from carbon credits and EPR compliance",
      },
    ],
  },
];

export const valuation: string[] = [
  "Business / equity valuation — DCF, comparable-company, asset-based methods",
  "Pre-money & post-money valuation, cap-table and dilution modelling for each round",
];

export const financialPrep: string[] = [
  "5-year financial models — P&L, Balance Sheet, Cash Flow, ROI, IRR, break-even, sensitivity",
  "DPR + CMA data (bank format)",
  "Pitch deck (14-slide)",
  "Project Information Memorandum (PIM)",
  "Investor data room",
  "Term sheet & Shareholder Agreement (SHA) templates; cap table",
  "Due-diligence preparation (financial, legal and technical)",
];

export const marketResearch: string[] = [
  "Automated daily market intelligence (PACPL Market Report)",
  "Nifty/BankNifty analysis",
  "FII/DII flows",
  "Sector performance and watchlists",
];

export const sebiDisclaimer: string =
  "Compliance: paid trading advice/signals in India require SEBI (Research Analyst / Investment Adviser) registration. Until registered, these are presented as research & tools, not advisory.";

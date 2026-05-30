import type { Product } from "./types";

export const products: Product[] = [
  {
    id: "dashboard",
    name: "AI-Powered Bitumen Sales Dashboard (PPS Anantam)",
    summary:
      "Enterprise bitumen trading & intelligence platform combining live market data, AI, CRM and logistics in one interface.",
    features: [
      "Home command center",
      "Pricing intelligence — landing-cost calculator, 24-month AI price forecast, SOS pricing, instant PDF quotes",
      "Sales & CRM with AI negotiation assistant (3-tier offers), smart comms hub, VIP scoring",
      "Market intelligence — 10-signal composite, Brent/WTI/USD-INR/VG30, 14-source news + AI sentiment, IOCL/HPCL tracking",
      "Documents (PO/SO/Payment, FY auto-numbering), Logistics (vessel tracking, port congestion, Iraq–India tracker)",
      "Reports & Analytics (P&L, receivable aging, NHAI budget pipeline, risk scoring), Compliance (GST, e-invoice, govt APIs)",
    ],
    scale:
      "80+ pages · 60+ analytics engines · 25 API integrations · 24,000+ contacts · 28 states · 5 AI providers · 405 automated tests",
  },
  {
    id: "crm",
    name: "PPS Bitumen CRM",
    url: "https://crm.ppsanatams.online",
    summary:
      "WhatsApp-integrated CRM built for bitumen: two-way chat, AI lead scoring, Kanban pipeline, bulk campaigns, follow-ups, price board, English/Hindi AI assistant; tested to 4,000+ contacts.",
    features: [
      "WhatsApp two-way integration — reply from the CRM, full searchable chat history, templates",
      "AI lead intelligence — auto HOT/WARM/COLD scoring, auto-tags (city/product/budget/urgency)",
      "Contact management (4,000+ tested), Kanban pipeline (6 stages), bulk WhatsApp campaigns with analytics",
      "Follow-up management, smart Excel import, live price board, real-time alerts (SSE)",
      "Team & role management (Admin/Salesperson), AI assistant (English/Hindi natural-language queries), full audit trail",
    ],
  },
  {
    id: "excel",
    name: "Master Excel Maker AI",
    summary:
      "Turns messy Excel/CSV into clean, deduplicated, AI-scored (0–100) contact lists; natural-language filtering (English/Hindi); 11-sheet professional output; batch processing.",
    features: [
      "Smart file reading (.xlsx/.xls/.csv) with automatic column mapping",
      "Intelligent cleaning — phone standardisation (E.164), city/state correction, 3-pass dedup",
      "Natural-language filtering (English/Hindi); AI lead scoring 0–100; AI customer profiling",
      "11-sheet professional Excel output (by state/city, high-value, CRM-ready); batch folder processing",
    ],
  },
  {
    id: "whatsapp",
    name: "WhatsApp Bulk Messaging Dashboard",
    url: "https://whatsapp.ppsanatams.cloud",
    summary:
      "Multi-account bulk messaging to thousands of groups with media, anti-ban protection, resume/dedup, AI categorisation; tested 1,000+ groups.",
    features: [
      "Multi-account management; group folder system; bulk send text/images/PDF/video to thousands of groups",
      "Anti-ban protection (delays + cooldowns); real-time progress; stop/resume; send history + dedup",
      "AI group categorisation; health monitoring; tested 1,000+ groups (784 sent in ~1h20m)",
    ],
  },
  {
    id: "dialsync",
    name: "DialSync — AI Sales Call Analytics",
    summary:
      "Auto-captures agent calls, AI transcripts & insight extraction (objections, outcome), agent health monitoring and live manager dashboard.",
    features: [
      "Android agent app auto-captures call logs & recordings (battery-saver resilient)",
      "AI pipeline (n8n + Gemini) — transcripts, objections, questions, outcome, summary",
      "Web dashboard — all agents/calls, agent health alerts, performance trends; OTA app updates; device blocklist",
    ],
  },
  {
    id: "market-report",
    name: "PACPL Market Report",
    summary:
      "Automated daily Nifty/BankNifty pre-market (8:45 AM) and closing (4:00 PM) PDF + image reports delivered to WhatsApp groups; NSE-holiday aware, self-monitoring.",
    features: [
      "Automated daily Nifty/BankNifty pre-market (8:45 AM) & closing (4:00 PM) PDF + image reports to WhatsApp",
      "Global indices, FII/DII flow, key levels, gainers/losers, sector performance",
      "NSE-holiday aware; self-monitoring",
    ],
  },
];

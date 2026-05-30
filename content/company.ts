import type { ContactInfo, Stat, ProcessStage } from "./types";

export const contact: ContactInfo = {
  legalName: "PPS Anantams Corporation Private Limited",
  brand: "YUGA",
  founder: "Prince Pratap Shah",
  phones: ["+91 7795242424", "+91 94482 81224", "+91 7506941655"],
  emails: [
    "sales@princeshah.com",
    "sales.ppsanantams@gmail.com",
    "princepshah@gmail.com",
  ],
  web: "www.princeshah.com",
  linkedin: "linkedin.com/in/prince-shah-b781921b/",
  regdOffice:
    "04, Signet Plaza Tower-B, 3rd Floor, Kunal Cross Road, Gotri, Vadodara 390021, Gujarat",
  mumbaiOffice:
    "1/13 Damji Nenshi Estate, Station Road, Bhandup (West), Mumbai 400078",
  cin: "U46632GJ2019PTC110676",
  gst: "24AAHCV1611L2ZD",
  din: "06680837",
  crmUrl: "https://crm.ppsanatams.online",
  whatsappUrl: "https://whatsapp.ppsanatams.cloud",
};

export const stats: Stat[] = [
  { value: "25+ Years", label: "in bitumen industry" },
  { value: "9 Plants", label: "commissioned" },
  { value: "BSE-Listed", label: "founder, Omnipotent IPO 2020" },
  { value: "150,000", label: "contact database" },
  { value: "18 States", label: "covered" },
];

export const keyFacts: string[] = [
  "25+ years in the bitumen industry (since 2001)",
  "9 bitumen plants commissioned across India",
  "17 years as MCA-registered Company Director (DIN 06680837)",
  "Founder — Omnipotent Industries Limited (BSE-Listed, IPO 2020)",
  "150,000-contact pan-India industry database (verified) · 18 states covered",
  "Pride of India Icon 2021 — Best Fast-Growing Business",
];

export const founderBio: string =
  "Founder & Managing Director, PPS Anantams Corporation Pvt Ltd. A 25-year bitumen-industry veteran and 17+ year company director. Founder of Omnipotent Industries Limited — India's BSE-listed bitumen company (IPO 2020) — which operated 3 bitumen plants, 11 joint ventures, and reached 1.2 Lakh MT annual trading in FY2020-21. Having personally taken a company through a successful BSE IPO, he brings rare first-hand listing and fundraising experience.";

export const careerJourney: ProcessStage[] = [
  {
    n: 1,
    title: "2001–06",
    detail: "Southern Asphalt, Mangalore — Production Manager → General Manager",
  },
  {
    n: 2,
    title: "2006–12",
    detail: "Tiki Tar Industries (Baroda) — GM, South India Regional Head",
  },
  {
    n: 3,
    title: "2013–14",
    detail:
      "Krush Tar Industries — CEO; 1st fully automatic Emulsion plant in Karnataka (90-day commissioning)",
  },
  {
    n: 4,
    title: "2016",
    detail: "Omnipotent — Panvel Decanter Plant (1st in Panvel, Maharashtra)",
  },
  {
    n: 5,
    title: "2018–19",
    detail:
      "Omnipotent — Kandla, Gujarat Plant (2018) · Karjan, Vadodara Plant (2019)",
  },
  {
    n: 6,
    title: "2024",
    detail:
      "PPS Anantams operational; CSIR-CRRI bio-bitumen consulting launched",
  },
  {
    n: 7,
    title: "2025–26",
    detail:
      "Teknobit, Mathura UP (Decanter+Emulsion, 2025) · Teknobit, Hubli Karnataka (PMB plant, 2026)",
  },
];

export const education: string[] = [
  "MBA — Marketing & Finance",
  "B.Com",
  "Diploma in Safety & Fire Management",
  "Diploma in Computer Hardware Engineering",
];

export const recognition: string =
  "Pride of India Icon 2021 — Best Fast-Growing Business; Chamber of Commerce & industry association leadership roles";

export const partnerships: string[] = [
  "Getka Energy Trading LLC (USA) — VG-30 supply up to 2.4 Lakh MT/year (contract 2024)",
  "UK Bitumen Supply Contract — 1.2 Lakh MT (2023, via PS Enterprises)",
  "Petromina / Bepco / Hyundai Korea — 20,000 MT bulk purchase (2020)",
];

export const states: string[] = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Gujarat",
  "Haryana",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

export const firsts: string[] = [
  "#1 India bulk bitumen purchase (2012)",
  "1st fully automatic Emulsion plant in Karnataka (2013)",
  "1st Decanter plant in Panvel, Maharashtra (2016)",
  "BSE IPO — Omnipotent Industries (2020)",
  "1.2 Lakh MT UK bitumen supply contract (2023)",
];

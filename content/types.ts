export interface Stat { label: string; value: string; }
export interface ContactInfo {
  legalName: string; brand: string; founder: string;
  phones: string[]; emails: string[]; web: string; linkedin: string;
  regdOffice: string; mumbaiOffice: string;
  cin: string; gst: string; din: string;
  crmUrl: string; whatsappUrl: string;
}
export interface PlantType { id: string; name: string; tagline: string; description: string; points: string[]; }
export interface ServicePhase { n: number; title: string; detail: string; }
export interface TableRow { cells: string[]; }
export interface DataTableData { caption?: string; headers: string[]; rows: TableRow[]; note?: string; }
export interface ClientType { type: string; detail: string; investment: string; }
export interface ProcessStage { n: number; title: string; detail: string; }
export interface Product { id: string; name: string; url?: string; summary: string; features: string[]; scale?: string; }
export interface FundraisingItem { category: string; items: { name: string; detail: string }[]; }
export interface CaseStudy { id: string; title: string; location: string; bullets: string[]; }
export interface FaqItem { q: string; a: string; }
export interface NavChild { label: string; href: string; }
export interface NavVertical { label: string; href: string; children?: NavChild[]; }

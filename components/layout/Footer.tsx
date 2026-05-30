import Link from "next/link";
import { contact } from "@/content/company";
import { navVerticals } from "@/content/nav";

/* ─── helpers ───────────────────────────────────────────────────────────── */
function FooterHeading({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent">
      {children}
    </h3>
  );
}

function FooterLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}): React.ReactElement {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-sm text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:text-accent"
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className="block text-sm text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:text-accent"
    >
      {children}
    </Link>
  );
}

/* ─── Link columns derived from navVerticals ────────────────────────────── */
// Services: PMC (with children) + Technology + Capital
// Company:  About + Projects + Opportunity + Contact
const serviceVerticalIds = new Set(["pmc", "technology", "capital"]);
const companyVerticalIds = new Set(["about", "projects", "opportunity", "contact"]);

function idOf(href: string): string {
  return href.replace(/^\//, "").split("/")[0] ?? "";
}

const serviceVerticals = navVerticals.filter((v) => serviceVerticalIds.has(idOf(v.href)));
const companyVerticals = navVerticals.filter((v) => companyVerticalIds.has(idOf(v.href)));

/* ─── Footer ────────────────────────────────────────────────────────────── */
export function Footer(): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* ── Column A: Brand block ── */}
          <div className="flex flex-col gap-4">
            <p
              className="font-display text-3xl font-bold tracking-widest text-text"
              style={{ fontFamily: "var(--font-display)" }}
            >
              YUGA
            </p>
            <p className="text-sm font-semibold text-muted tracking-wide">
              Vision · Strategy · Execution
            </p>
            <p className="text-xs text-muted leading-relaxed">
              A brand of PPS Anantams Corporation Pvt Ltd
            </p>
            <div className="mt-2 flex flex-col gap-1">
              <a
                href={`https://${contact.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors focus-visible:outline-none focus-visible:text-accent"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452H16.89v-5.569c0-1.328-.024-3.037-1.85-3.037-1.851 0-2.135 1.445-2.135 2.939v5.667H9.351V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a1.98 1.98 0 1 1 0-3.96 1.98 1.98 0 0 1 0 3.96zM7.119 20.452H3.553V9h3.566v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* ── Column B: Services ── */}
          <div>
            <FooterHeading>Services</FooterHeading>
            <ul className="flex flex-col gap-2">
              {serviceVerticals.map((v) => (
                <li key={v.href}>
                  <FooterLink href={v.href}>{v.label}</FooterLink>
                  {v.children?.map((child) => (
                    <div key={child.href} className="pl-3 mt-1">
                      <FooterLink href={child.href}>{child.label}</FooterLink>
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column C: Company ── */}
          <div>
            <FooterHeading>Company</FooterHeading>
            <ul className="flex flex-col gap-2">
              {companyVerticals.map((v) => (
                <li key={v.href}>
                  <FooterLink href={v.href}>{v.label}</FooterLink>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <FooterHeading>Software Access</FooterHeading>
              <ul className="flex flex-col gap-2">
                <li>
                  <FooterLink href={contact.crmUrl} external>
                    CRM Portal
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href={contact.whatsappUrl} external>
                    WhatsApp Sales
                  </FooterLink>
                </li>
              </ul>
            </div>
          </div>

          {/* ── Column D: Contact ── */}
          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className="flex flex-col gap-2">
              {contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="text-sm text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:text-accent"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-col gap-2">
              {contact.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:text-accent break-all"
                  >
                    {email}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3">
              <div>
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">
                  Registered Office
                </p>
                <p className="text-xs text-muted leading-relaxed">{contact.regdOffice}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">
                  Mumbai Office
                </p>
                <p className="text-xs text-muted leading-relaxed">{contact.mumbaiOffice}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            CIN: {contact.cin} &middot; GST: {contact.gst} &middot; DIN: {contact.din}
          </p>
          <p className="text-xs text-muted">
            &copy; {year} PPS Anantams Corporation Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

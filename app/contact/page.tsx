import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Reveal } from "@/components/ui/Reveal";
import { LeadForm } from "@/components/shared/LeadForm";
import { contact } from "@/content/company";

export const metadata: Metadata = {
  title: "Contact YUGA — Free Bitumen & Bio-Bitumen Plant Consultation | PPS Anantams",
  description:
    "Get a free consultation with YUGA's bio-bitumen and bitumen plant PMC team. Reach Prince Pratap Shah directly — respond within 24 hours. Offices in Vadodara and Mumbai.",
};

export default function ContactPage(): React.ReactElement {
  return (
    <>
      {/* Hero band */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Contact"
            title="Get a free consultation"
            intro="Tell us about your project — we'll respond within 24 hours."
            accent="amber"
            className="max-w-2xl"
            animate
          />
        </div>
      </section>

      {/* Two-column layout */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

            {/* LEFT — Lead form */}
            <Reveal delay={0}>
              <div>
                <LeadForm defaultInterest="PMC / Plant Setup" />
              </div>
            </Reveal>

            {/* RIGHT — Contact details */}
            <Reveal delay={0.12}>
              <div className="flex flex-col gap-6">

                {/* Founder + brand */}
                <SurfaceCard className="p-6 flex flex-col gap-1">
                  <p
                    className="font-display text-xl font-bold text-text leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {contact.founder}
                  </p>
                  <p className="text-sm text-accent font-semibold">
                    {contact.brand} — {contact.legalName}
                  </p>
                </SurfaceCard>

                {/* Phone + Email */}
                <SurfaceCard className="p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                      Phone
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {contact.phones.map((phone) => (
                        <li key={phone}>
                          <a
                            href={`tel:${phone.replace(/\s/g, "")}`}
                            className="text-sm text-text hover:text-accent transition-colors"
                          >
                            {phone}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                      Email
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {contact.emails.map((email) => (
                        <li key={email}>
                          <a
                            href={`mailto:${email}`}
                            className="text-sm text-text hover:text-accent transition-colors break-all"
                          >
                            {email}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                      Web &amp; LinkedIn
                    </p>
                    <a
                      href={`https://${contact.web}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-text hover:text-accent transition-colors"
                    >
                      {contact.web}
                    </a>
                    <a
                      href={`https://${contact.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-text hover:text-accent transition-colors break-all"
                    >
                      {contact.linkedin}
                    </a>
                  </div>
                </SurfaceCard>

                {/* Offices */}
                <SurfaceCard className="p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                      Registered Office
                    </p>
                    <p className="text-sm text-text leading-relaxed">
                      {contact.regdOffice}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                      Mumbai Operations Office
                    </p>
                    <p className="text-sm text-text leading-relaxed">
                      {contact.mumbaiOffice}
                    </p>
                  </div>
                </SurfaceCard>

                {/* Software access */}
                <SurfaceCard className="p-6 flex flex-col gap-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                    Software Access
                  </p>
                  <a
                    href={contact.crmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text hover:text-accent transition-colors"
                  >
                    CRM Portal — {contact.crmUrl}
                  </a>
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text hover:text-accent transition-colors"
                  >
                    WhatsApp Connect — {contact.whatsappUrl}
                  </a>
                </SurfaceCard>

                {/* Legal identifiers */}
                <p className="text-xs text-muted/60 leading-relaxed px-1">
                  CIN {contact.cin} · GST {contact.gst} · DIN {contact.din}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Reassurance */}
          <p className="mt-12 text-xs text-muted/50 text-center max-w-xl mx-auto leading-relaxed">
            All enquiries are treated in strict confidence. We do not share your details with third parties.
          </p>
        </div>
      </section>
    </>
  );
}

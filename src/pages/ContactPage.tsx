import { MessageCircle, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { contactInfo } from '../data/site';

export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak With Kaizen About Your Property Requirements"
        description="Whether you need ongoing management, document assistance, approvals, development support, or a trusted local team, we are ready to help."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Enquiry Form"
              title="Tell Us What Your Property Needs"
              description="Share a few details and our team will come back with the right next step, whether that is a consultation, site discussion, or documentation review."
            />
            <div className="mt-10">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-8">
              <div className="premium-card p-8">
                <h3 className="text-2xl font-semibold text-navy">Company Information</h3>
                <div className="mt-8 space-y-6 text-muted">
                  <p className="flex items-start gap-4">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <span>
                      {contactInfo.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </p>
                  <p className="flex items-start gap-4">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <span>
                      {contactInfo.phones.map((phone) => (
                        <span key={phone} className="block">
                          {phone}
                        </span>
                      ))}
                    </span>
                  </p>
                  <p className="flex items-center gap-4">
                    <Mail className="h-5 w-5 shrink-0 text-primary" />
                    {contactInfo.email}
                  </p>
                </div>
              </div>

              <div className="premium-card overflow-hidden">
                <div className="flex h-[340px] items-center justify-center bg-soft-bg p-8 text-center">
                  <div>
                    <p className="eyebrow">Map Placeholder</p>
                    <h3 className="mt-4 text-3xl font-semibold text-navy">Google Maps Embed Area</h3>
                    <p className="mt-4 max-w-sm text-base leading-7 text-muted">
                      Replace this block with your office map embed or service-area
                      map when live location details are finalized.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border border-[#15803D] bg-[#16A34A] px-8 py-6 text-white shadow-premium transition hover:-translate-y-1"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
                    WhatsApp
                  </p>
                  <p className="mt-2 text-2xl font-semibold">Chat With Our Team Instantly</p>
                </div>
                <MessageCircle className="h-10 w-10" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

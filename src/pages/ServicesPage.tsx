import { Check } from 'lucide-react';
import { ButtonLink } from '../components/ButtonLink';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { serviceDetails } from '../data/site';

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Premium Property Services Designed Around Real Ownership Needs"
        description="From day-to-day protection to approvals, documentation, surveys, and site development, Kaizen handles the responsibilities that keep property assets moving safely forward."
        image="https://images.unsplash.com/photo-1430285561322-7808604715df?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="py-24">
        <div className="container-shell space-y-10">
          {serviceDetails.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={index * 0.03}>
                <article className="overflow-hidden border border-border bg-white shadow-premium">
                  <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                    <div
                      className={`min-h-[340px] bg-cover bg-center lg:min-h-[520px] ${
                        index % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                      style={{ backgroundImage: `url(${service.image})` }}
                    />
                    <div className="p-8 sm:p-10 lg:p-14">
                      <div className="flex h-14 w-14 items-center justify-center border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="mt-6 text-3xl font-bold text-navy sm:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                        {service.description}
                      </p>
                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {service.benefits.map((benefit) => (
                          <div
                            key={benefit}
                            className="flex items-start gap-3 border border-border bg-soft-bg px-4 py-4"
                          >
                            <Check className="mt-0.5 h-5 w-5 text-success" />
                            <span className="text-sm font-medium text-navy">{benefit}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-8">
                        <ButtonLink to="/contact" label="Request Consultation" />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

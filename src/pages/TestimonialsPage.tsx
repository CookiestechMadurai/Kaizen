import { PlayCircle, ShieldCheck, Star, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TestimonialCard } from '../components/TestimonialCard';
import { testimonials } from '../data/site';

export function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Long-Term Trust Built Through Consistent Property Stewardship"
        description="The strongest endorsement of Kaizen is the confidence clients feel when their property is being managed without friction or uncertainty."
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Client Reviews"
            title="What Our Clients Say"
            description="Owners, investors, and industrial operators rely on Kaizen because premium service is measured by reliability, not promises."
            align="center"
          />
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-bg py-24">
        <div className="container-shell grid gap-8 lg:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Trust Indicators',
              copy: 'Repeat assignments, long-distance property owners, and referral-based growth reflect the confidence clients place in our operating model.',
            },
            {
              icon: Users,
              title: 'Success Stories',
              copy: 'From absentee-owner villas to industrial expansion support, our assignments are defined by calm coordination and measurable progress.',
            },
            {
              icon: Star,
              title: 'Service Experience',
              copy: 'Clients value prompt updates, visible accountability, and the reassurance that their asset is being handled with discipline.',
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="premium-card h-full p-8">
                  <Icon className="h-10 w-10 text-primary" />
                  <h3 className="mt-6 text-2xl font-semibold text-navy">{item.title}</h3>
                  <p className="mt-4 leading-8 text-muted">{item.copy}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Video Testimonials"
            title="Space Reserved For Visual Client Stories"
            description="When you are ready, these panels can be replaced with embedded client videos, property walkthrough snippets, or founder-led case study narratives."
            align="center"
          />
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <Reveal key={item} delay={item * 0.05}>
                <div className="premium-card overflow-hidden">
                  <div
                    className="flex h-80 items-center justify-center bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url(https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80)',
                    }}
                  >
                    <div className="border border-white/50 bg-white/90 p-5 text-primary shadow-xl">
                      <PlayCircle className="h-10 w-10" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-semibold text-navy">
                      Client Story Placeholder {item}
                    </h3>
                    <p className="mt-4 leading-7 text-muted">
                      Ideal for a polished review video focused on ownership peace
                      of mind, development outcomes, or NRI property confidence.
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

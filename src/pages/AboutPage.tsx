import { CounterCard } from '../components/CounterCard';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { companyTimeline, stats } from '../data/site';

const values = [
  'Trust',
  'Transparency',
  'Accountability',
  'Professionalism',
  'Customer Focus',
  'Growth',
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kaizen"
        title="A Trusted Property Partner Built On Discipline And Care"
        description="Kaizen was shaped to bring dependable property support to owners who value clarity, execution, and responsible stewardship."
        image="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="py-24">
        <div className="container-shell grid gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Company Story"
              title="Built For Owners Who Expect More Than Basic Service"
              description="Kaizen operates at the intersection of field execution and executive-level communication. We understand that property ownership involves more than isolated tasks: it requires someone who can protect value, organize moving parts, and represent the owner's interest with maturity."
            />
            <p className="section-copy mt-6">
              From premium homes to commercial assets and industrial sites, our
              role is to reduce uncertainty and deliver confidence through
              structure, responsiveness, and consistent follow-through.
            </p>
          </Reveal>
          <Reveal>
            <div
              className="premium-card h-[540px] overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80)',
              }}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-soft-bg py-24">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="premium-card h-full p-10">
              <p className="eyebrow">Mission</p>
              <h2 className="mt-4 text-3xl font-bold text-navy">Protecting property with clarity, care, and execution.</h2>
              <p className="mt-6 text-base leading-8 text-muted">
                Our mission is to help owners manage, maintain, document, and
                develop property assets through one dependable operating partner.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="premium-card h-full p-10">
              <p className="eyebrow">Vision</p>
              <h2 className="mt-4 text-3xl font-bold text-navy">To become the most trusted name in premium property stewardship.</h2>
              <p className="mt-6 text-base leading-8 text-muted">
                We aim to raise expectations around property support by combining
                local presence, process discipline, and a polished client
                experience.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Core Values"
            title="The Standards Behind Every Engagement"
            description="Our values are not decorative statements. They shape how we communicate, prioritize, and execute."
            align="center"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value} delay={index * 0.05}>
                <div className="premium-card p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                    Value {index + 1}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-navy">{value}</h3>
                  <p className="mt-4 leading-7 text-muted">
                    A premium service culture that keeps client confidence and asset
                    protection at the center of every decision.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-24 text-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Journey"
            title="The Kaizen Timeline"
            description="The company has evolved steadily, expanding its service depth while preserving a disciplined client experience."
          />
          <div className="mt-16 space-y-8">
            {companyTimeline.map((item, index) => (
              <Reveal key={item.year} delay={index * 0.06}>
                <div className="grid gap-6 border border-white/10 bg-white/5 p-8 lg:grid-cols-[180px_1fr]">
                  <p className="text-3xl font-bold text-light-blue">{item.year}</p>
                  <div>
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-3 max-w-3xl leading-8 text-white/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Company Metrics"
            title="Measured Through Execution"
            description="The numbers below reflect the operating confidence and repeat trust that Kaizen has built over time."
            align="center"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <CounterCard key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

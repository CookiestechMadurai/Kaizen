import { CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/ButtonLink';
import { CounterCard } from '../components/CounterCard';
import { HeroSlider } from '../components/HeroSlider';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { TestimonialCard } from '../components/TestimonialCard';
import {
  homeProjects,
  serviceSummaries,
  stats,
  testimonials,
  whyChooseKaizen,
} from '../data/site';

const workflow = [
  'Consultation',
  'Property Assessment',
  'Documentation Review',
  'Execution',
  'Ongoing Support',
];

export function HomePage() {
  return (
    <>
      <HeroSlider />

      <section className="bg-soft-bg py-24">
        <div className="container-shell grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <CounterCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">About Kaizen</p>
            <h2 className="section-title mt-4">Your Trusted Property Partner</h2>
            <p className="section-copy mt-6">
              Kaizen brings field execution, administrative precision, and client
              communication into one premium property support model. We protect
              assets, manage ongoing responsibilities, and coordinate the paperwork
              and approvals that keep properties secure, compliant, and valuable.
            </p>
            <p className="section-copy mt-4">
              Whether the need is daily oversight, a one-time documentation task,
              development readiness, or industrial support, our role is to make
              ownership simpler and decision-making clearer.
            </p>
            <div className="mt-8">
              <ButtonLink to="/about" label="Discover Kaizen" variant="ghost" />
            </div>
          </Reveal>
          <Reveal>
            <div
              className="premium-card h-[540px] overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80)',
              }}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-24 text-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why Kaizen"
            title="A Premium Standard For Complex Property Matters"
            description="We combine responsive ground support with disciplined coordination, helping owners and investors feel protected at every stage."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {whyChooseKaizen.map((item, index) => (
              <Reveal key={item} delay={index * 0.06}>
                <div className="glass-panel p-8 transition duration-300 hover:-translate-y-2">
                  <CheckCircle2 className="h-10 w-10 text-light-blue" />
                  <h3 className="mt-6 text-2xl font-semibold">{item}</h3>
                  <p className="mt-4 leading-7 text-white/70">
                    Carefully managed workflows, clear communication, and an
                    owner-first mindset built for valuable property assets.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Services"
            title="Integrated Property Services Under One Roof"
            description="Each assignment is handled with a practical on-ground lens and a polished client-facing process."
          />
          <div className="mt-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {serviceSummaries.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-bg py-24">
        <div className="container-shell grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div
              className="premium-card h-[520px] overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80)',
              }}
            />
          </Reveal>
          <Reveal>
            <p className="eyebrow">NRI Property Management</p>
            <h2 className="section-title mt-4">
              Own Property in India While Living Abroad
            </h2>
            <p className="section-copy mt-6">
              Kaizen supports NRI owners who need trustworthy local management
              without daily involvement. We act as your property interface on the
              ground, with consistent reporting and action-led support.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Property Monitoring',
                'Security Checks',
                'Tenant Management',
                'Tax Payments',
                'Maintenance Support',
                'Documentation Assistance',
              ].map((item) => (
                <div
                  key={item}
                  className="border border-border bg-white px-5 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-navy"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink to="/contact" label="Speak With Our Team" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How We Work"
            title="A Clear, Disciplined Workflow"
            description="Our approach is structured so clients always know what is happening, what comes next, and who is accountable."
            align="center"
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-5">
            {workflow.map((step, index) => (
              <Reveal key={step} delay={index * 0.07}>
                <div className="relative premium-card h-full p-8">
                  <div className="flex h-12 w-12 items-center justify-center border border-primary bg-primary text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-navy">{step}</h3>
                  <p className="mt-4 leading-7 text-muted">
                    Premium coordination designed to reduce friction, improve
                    visibility, and deliver dependable action.
                  </p>
                  {index < workflow.length - 1 ? (
                    <ChevronRight className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-primary lg:block" />
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-bg py-24">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Selected Work Across Property Categories"
              description="Representative assignments that reflect Kaizen's breadth across premium residential, commercial, industrial, and land-focused work."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary"
            >
              View All Projects
            </Link>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {homeProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Client Voice"
              title="Trusted By Owners, Investors, and Developers"
              description="Confidence grows when clients receive consistent execution, calm communication, and accountable follow-through."
            />
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary"
            >
              Read More
            </Link>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {testimonials.slice(0, 2).map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-shell">
          <Reveal>
            <div className="overflow-hidden border border-navy bg-navy px-8 py-14 text-white shadow-premium sm:px-12 lg:px-16 lg:py-20">
              <p className="eyebrow text-white/65">Consultation</p>
              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
                Ready To Simplify Property Ownership?
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
                Let us take care of the details, field coordination, and property
                responsibilities that demand time, experience, and local presence.
              </p>
              <div className="mt-8">
                <ButtonLink to="/contact" label="Get Consultation" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

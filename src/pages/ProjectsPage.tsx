import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PageHero } from '../components/PageHero';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { allProjects } from '../data/site';

const categories = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'Property Management',
  'Land Development',
];

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? allProjects
      : allProjects.filter((project) => project.category === activeCategory);

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="A Portfolio Reflecting Range, Control, And On-Ground Execution"
        description="Our work spans premium residences, commercial properties, industrial facilities, and development-ready land assignments."
        image="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Property Assignments"
            description="Use the category filters to explore how Kaizen supports different asset classes and ownership priorities."
            align="center"
          />

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`border px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition ${
                  activeCategory === category
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-white text-navy hover:border-primary hover:text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <div className="mt-16 grid gap-8 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard key={`${activeCategory}-${project.title}`} project={project} />
              ))}
            </div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

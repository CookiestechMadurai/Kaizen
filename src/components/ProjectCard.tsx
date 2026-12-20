import { motion } from 'framer-motion';
import { ProjectEntry } from '../data/site';

type ProjectCardProps = {
  project: ProjectEntry;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.45 }}
      className="group premium-card overflow-hidden"
    >
      <div className="overflow-hidden">
        <div
          className="h-72 bg-cover bg-center transition duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${project.image})` }}
        />
      </div>
      <div className="p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {project.category}
        </p>
        <h3 className="mt-4 text-2xl font-semibold text-navy">{project.title}</h3>
        <p className="mt-4 text-base leading-7 text-muted">{project.description}</p>
      </div>
    </motion.article>
  );
}

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ServiceSummary } from '../data/site';

type ServiceCardProps = {
  service: ServiceSummary;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="premium-card group overflow-hidden"
    >
      <div
        className="h-56 bg-cover bg-center transition duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${service.image})` }}
      />
      <div className="p-8">
        <div className="flex h-14 w-14 items-center justify-center border border-primary/20 bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold text-navy">{service.title}</h3>
        <p className="mt-4 text-base leading-7 text-muted">{service.description}</p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary"
        >
          Learn More
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  );
}

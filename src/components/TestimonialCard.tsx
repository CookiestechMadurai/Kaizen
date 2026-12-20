import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TestimonialEntry } from '../data/site';

type TestimonialCardProps = {
  testimonial: TestimonialEntry;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
      className="premium-card h-full p-8"
    >
      <Quote className="h-10 w-10 text-primary/25" />
      <p className="mt-6 text-lg leading-8 text-navy">{testimonial.quote}</p>
      <div className="mt-8 border-t border-border pt-6">
        <p className="text-lg font-semibold text-navy">{testimonial.name}</p>
        <p className="mt-1 text-sm uppercase tracking-[0.18em] text-muted">
          {testimonial.role}
        </p>
      </div>
    </motion.article>
  );
}

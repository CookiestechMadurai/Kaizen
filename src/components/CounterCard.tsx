import { useEffect, useMemo, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

type CounterCardProps = {
  value: number;
  suffix?: string;
  label: string;
};

export function CounterCard({ value, suffix = '+', label }: CounterCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 1200;
    const stepTime = 16;
    const increment = Math.max(1, Math.ceil(value / (duration / stepTime)));

    const timer = window.setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        window.clearInterval(timer);
        return;
      }
      setCount(start);
    }, stepTime);

    return () => window.clearInterval(timer);
  }, [inView, value]);

  const displayValue = useMemo(() => `${count}${suffix}`, [count, suffix]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="premium-card p-8"
    >
      <p className="text-4xl font-bold text-navy">{displayValue}</p>
      <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted">{label}</p>
    </motion.div>
  );
}

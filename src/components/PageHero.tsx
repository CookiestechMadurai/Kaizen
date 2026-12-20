import { motion } from 'framer-motion';

type PageHeroProps = {
  title: string;
  description: string;
  image: string;
  eyebrow: string;
};

export function PageHero({ title, description, image, eyebrow }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-navy/70" />
      <div className="container-shell relative z-10 py-28 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="eyebrow text-white/80">{eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/75">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

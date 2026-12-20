import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { ButtonLink } from './ButtonLink';
import { useHeroSlider } from '../hooks/useHeroSlider';
import { contactInfo, heroSlides } from '../data/site';

export function HeroSlider() {
  const { activeIndex, setActiveIndex } = useHeroSlider(heroSlides.length);
  const slide = heroSlides[activeIndex];

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-8 lg:pt-36">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        >
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
            initial={{ scale: 1 }}
            animate={{ scale: 1.08 }}
            transition={{ duration: 5.5, ease: 'linear' }}
          />
          <div className="absolute inset-0 bg-navy/65" />
          <div className="absolute inset-0 bg-hero-grid bg-grid opacity-20" />
        </motion.div>
      </AnimatePresence>

      <div className="container-shell relative z-10 my-auto py-8">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="eyebrow text-white/80"
          >
            Premium Property Management, Approvals and Development
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.92] text-white sm:text-6xl lg:text-8xl"
          >
            One Stop Solution For All Your Property Needs
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl"
          >
            Property Management, Documentation, Approvals, Land Development and
            Industrial Support, All Under One Roof.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <ButtonLink to="/contact" label="Get Free Consultation" />
            <a
              href={contactInfo.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button-premium border-[#15803D] bg-[#16A34A] text-white hover:border-[#166534] hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <ButtonLink
              to="/services"
              label="Explore Services"
              variant="secondary"
            />
          </motion.div>
        </div>
      </div>

      <div className="container-shell relative z-10 mt-8 flex items-end justify-center">
        <button
          type="button"
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
          aria-label="Scroll down"
          className="flex flex-col items-center gap-3 text-white"
        >
          <span className="text-xs uppercase tracking-[0.35em] text-white/60">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="border border-white/20 bg-white/5 p-2 text-white"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </button>

        <div className="absolute bottom-2 right-4 hidden gap-3 sm:right-6 lg:right-8 lg:flex">
          {heroSlides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${item.title}`}
              className={`h-1.5 transition-all ${
                activeIndex === index ? 'w-14 bg-white' : 'w-8 bg-white/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

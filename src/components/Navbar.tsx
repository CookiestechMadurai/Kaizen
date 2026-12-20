import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo-dhqis2hY.jpeg';
import { contactInfo } from '../data/site';
import { useScrolled } from '../hooks/useScrolled';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="hidden border-b border-border bg-white text-muted lg:block">
          <div className="container-shell flex items-center justify-between py-3 text-[11px] font-semibold uppercase tracking-[0.22em]">
            <p>Premium Property Management, Approvals and Development</p>
            <div className="flex items-center gap-8">
              <span>Chennai, Tamil Nadu</span>
              <span>{contactInfo.headerPhone}</span>
            </div>
          </div>
        </div>

        <div className="border-b border-border bg-white/95 backdrop-blur-xl">
          <div className="container-shell py-0">
          <div
            className={`flex items-center justify-between px-5 transition-all duration-500 lg:px-0 ${
              scrolled ? 'py-3' : 'py-4'
            }`}
          >
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logo}
                alt="Kaizen Property Services"
                className="h-12 w-12 object-contain"
              />
              <div>
                <p className="font-display text-2xl font-semibold tracking-[0.08em] text-navy">
                  Kaizen
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-muted">
                  Property Services
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-semibold uppercase tracking-[0.18em] transition ${
                      isActive
                        ? 'text-primary'
                        : 'text-navy/70 hover:text-navy'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <Link
                to="/client-login"
                className="button-premium whitespace-nowrap border-border bg-white px-4 py-2.5 text-xs tracking-[0.16em] text-navy hover:border-primary hover:text-primary"
              >
                Client Login
              </Link>
              <Link
                to="/contact"
                className="button-premium whitespace-nowrap border-primary bg-primary px-4 py-2.5 text-xs tracking-[0.16em] text-white hover:border-navy hover:bg-navy"
              >
                Get Consultation
              </Link>
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((current) => !current)}
              className="border border-border p-3 text-navy lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-40 w-[88vw] max-w-sm border-l border-white/10 bg-navy p-8 text-white shadow-2xl lg:hidden"
          >
            <div className="mt-24 flex flex-col gap-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="text-xl font-semibold uppercase tracking-[0.18em] text-white/80 transition hover:text-white"
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/client-login"
                  onClick={() => setOpen(false)}
                  className="button-premium w-fit border-white/25 bg-white/10 text-white"
                >
                  Client Login
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="button-premium w-fit border-primary bg-primary text-white"
                >
                  Get Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

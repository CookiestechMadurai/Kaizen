import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-dhqis2hY.jpeg';
import { contactInfo, footerServices } from '../data/site';

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Kaizen Property Services"
                className="h-12 w-12 bg-white object-contain p-0.5"
              />
              <div>
                <p className="text-xl font-bold">Kaizen</p>
                <p className="text-xs uppercase tracking-[0.28em] text-white/55">
                  Premium Property Services
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-base leading-8 text-white/65">
              Trusted support for management, approvals, documentation, land
              development, and asset protection across residential, commercial,
              and industrial properties.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
              Quick Links
            </p>
            <div className="mt-6 space-y-4">
              {['/', '/about', '/services', '/projects', '/testimonials', '/contact'].map(
                (path, index) => (
                  <Link
                    key={path}
                    to={path}
                    className="block text-white/70 transition hover:text-white"
                  >
                    {['Home', 'About', 'Services', 'Projects', 'Testimonials', 'Contact'][index]}
                  </Link>
                ),
              )}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
              Services
            </p>
            <div className="mt-6 space-y-4">
              {footerServices.map((service) => (
                <p key={service} className="text-white/70">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
              Contact
            </p>
            <div className="mt-6 space-y-5 text-white/70">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0" />
                <span>
                  {contactInfo.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0" />
                <span>
                  {contactInfo.phones.map((phone) => (
                    <span key={phone} className="block">
                      {phone}
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0" />
                {contactInfo.email}
              </p>
              <div className="flex gap-4 pt-2">
                {[Facebook, Instagram, Linkedin].map((Icon, index) => (
                  <a
                    key={index}
                    href="/"
                    className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-white/35 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  to="/admin"
                  className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-white/50 transition hover:text-white"
                >
                  Admin Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-white/10 pt-6 text-sm text-white/45">
          Copyright (c) 2026 Kaizen. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

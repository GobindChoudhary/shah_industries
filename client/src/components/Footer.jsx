import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, MapPin, MessageSquare } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const productLinks = [
    { name: 'Marine Plywood', path: '/products' },
    { name: 'Premium Veneers', path: '/products' },
    { name: 'Luxury Laminates', path: '/products' },
    { name: 'HDMR Pro Boards', path: '/products' },
    { name: 'PVC Foam Boards', path: '/products' },
    { name: 'MDF Core Sheets', path: '/products' },
  ];

  const appLinks = [
    { name: 'Modular Kitchens', path: '/applications' },
    { name: 'Master Bedrooms', path: '/applications' },
    { name: 'Executive Offices', path: '/applications' },
    { name: 'Hotels & Restaurants', path: '/applications' },
    { name: 'TV Unit Backdrop Panels', path: '/applications' },
  ];

  return (
    <footer className="bg-dark border-t border-white/5 pt-20 pb-10 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 mb-20">

          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="font-mono text-lg font-bold tracking-[0.2em] text-white uppercase">
                SHAH <span className="text-white/50">INDUSTRIES</span>
              </span>
              <span className="text-[8px] uppercase tracking-[0.4em] text-white/30 font-mono mt-1">
                Kashmir &bull; Craftsmen of Quality
              </span>
            </Link>
            <p className="text-[13px] text-white/35 leading-[1.8] font-light">
              Pioneers of luxury interior infrastructure in the Kashmir region. We curate premium plywood, laminates, MDF, veneers, and decorative finishes for modern spaces that demand craftsmanship.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/911941234567"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono font-semibold text-[10px] uppercase tracking-wider flex items-center gap-2 transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Product Col */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-white/50 mb-7">Our Materials</h3>
            <ul className="space-y-3.5">
              {productLinks.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} className="text-[13px] text-white/35 hover:text-white transition-colors font-light">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications Col */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-white/50 mb-7">Applications</h3>
            <ul className="space-y-3.5">
              {appLinks.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} className="text-[13px] text-white/35 hover:text-white transition-colors font-light">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-white/50 mb-7">HQ Showroom</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                <span className="text-[13px] text-white/35 leading-relaxed font-light">
                  Shah Industries Building, NH44 Bypass Road, Srinagar, J&K, 190001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-3.5 h-3.5 text-white/30 shrink-0" />
                <a href="tel:+911942445566" className="text-[13px] text-white/35 hover:text-white transition-colors font-light">
                  +91 194 244 5566
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-3.5 h-3.5 text-white/30 shrink-0" />
                <a href="mailto:info@shahindustries.in" className="text-[13px] text-white/35 hover:text-white transition-colors font-light">
                  info@shahindustries.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-3.5 h-3.5 text-white/30 shrink-0 mt-1" />
                <span className="text-[11px] text-white/25 font-mono leading-relaxed">
                  Mon - Sat: 10:00 AM - 7:00 PM <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="divider mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/20 font-mono">
            &copy; {currentYear} Shah Industries. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-[11px] text-white/20 font-mono">
            <Link to="/about" className="hover:text-white/50 transition-colors">Privacy</Link>
            <Link to="/contact" className="hover:text-white/50 transition-colors">Terms</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

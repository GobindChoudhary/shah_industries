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
    { name: 'MDF Core Sheets', path: '/products' }
  ];

  const appLinks = [
    { name: 'Modular Kitchens', path: '/applications' },
    { name: 'Master Bedrooms', path: '/applications' },
    { name: 'Executive Offices', path: '/applications' },
    { name: 'Hotels & Restaurants', path: '/applications' },
    { name: 'TV Unit Backdrop Panels', path: '/applications' }
  ];

  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-widest text-white uppercase">
                Shah <span className="text-accent">Industries</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-semibold mt-1">
                Kashmir • Craftsmen of Quality
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              Pioneers of luxury interior infrastructure in the Kashmir region. We curate premium plywood, laminates, MDF, veneers, and decorative finishes for modern spaces that demand craftsmanship.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://wa.me/911941234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="py-2.5 px-5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4 fill-black" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Product Col */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-6">Our Materials</h3>
            <ul className="space-y-3">
              {productLinks.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications Col */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-6">Applications</h3>
            <ul className="space-y-3">
              {appLinks.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-6">HQ Showroom</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/60 leading-relaxed">
                  Shah Industries Building, NH44 Bypass Road, Srinagar, Jammu & Kashmir, 190001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:+911942445566" className="text-sm text-white/60 hover:text-accent transition-colors">
                  +91 194 244 5566
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:info@shahindustries.in" className="text-sm text-white/60 hover:text-accent transition-colors">
                  info@shahindustries.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-accent shrink-0 mt-1" />
                <span className="text-xs text-white/50 font-mono">
                  Mon - Sat: 10:00 AM - 7:00 PM <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {currentYear} Shah Industries. All rights reserved. Built for Architects, Designers & Builders.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/40">
            <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/admin" className="hover:text-white transition-colors">Admin Portal</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

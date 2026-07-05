import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home, Building2, Hotel, Utensils, Monitor, DoorOpen } from 'lucide-react';

const applications = [
  {
    icon: <Home className="w-5 h-5" />,
    title: 'Modular Kitchens',
    desc: 'Moisture-resistant HDMR carcasses with premium laminate shutters. Built to withstand Kashmir\'s humidity while delivering world-class aesthetics.',
    materials: ['HDMR Boards', 'High-Gloss Laminates', 'Marine Plywood'],
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: <DoorOpen className="w-5 h-5" />,
    title: 'Master Bedrooms',
    desc: 'Luxury headboard panels and walk-in wardrobes using natural veneers and super-matte laminates for a warm, inviting atmosphere.',
    materials: ['Natural Veneers', 'Matte Laminates', 'MDF Panels'],
    img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: <Monitor className="w-5 h-5" />,
    title: 'TV & Living Room Units',
    desc: 'Statement wall panels and media consoles featuring Statuario marble laminates and textured walnut veneers for contemporary living spaces.',
    materials: ['Marble Laminates', 'Walnut Veneers', 'Calibrated Plywood'],
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    title: 'Executive Offices',
    desc: 'Boardroom tables, partition screens, and executive desks built with CNC-routed MDF and premium teak veneers for professional environments.',
    materials: ['Teak Veneers', 'MDF Boards', 'PVC Boards'],
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: <Hotel className="w-5 h-5" />,
    title: 'Hotels & Hospitality',
    desc: 'Full-scale lobby cladding, room paneling, and restaurant furniture solutions designed for high-traffic commercial environments.',
    materials: ['Marine Plywood', 'HDMR', 'High-Gloss Laminates'],
    img: 'https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: <Utensils className="w-5 h-5" />,
    title: 'Restaurants & Cafés',
    desc: 'Anti-stain, heat-resistant table surfaces and decorative wall installations using our commercial-grade laminates and veneers.',
    materials: ['Anti-Stain Laminates', 'PVC Foam Boards', 'Veneers'],
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Applications() {
  return (
    <div className="min-h-screen bg-dark font-sans pb-24">

      {/* Hero Header */}
      <section className="relative py-20 px-4 text-center space-y-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />
        <div className="relative z-10">
          <span className="text-white/40 uppercase tracking-[0.25em] font-mono text-[10px] font-medium block">
            Design Inspiration
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mt-3">
            Application Showcase
          </h1>
          <p className="text-[14px] text-white/40 max-w-xl mx-auto font-light leading-relaxed mt-4">
            Discover how Shah Industries materials transform spaces across residential, commercial, and hospitality projects.
          </p>
        </div>
      </section>

      {/* Applications Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {applications.map((app, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group card-glass rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={app.img}
                  alt={app.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/60">
                    {app.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{app.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <p className="text-[13px] text-white/35 leading-relaxed font-light">
                  {app.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {app.materials.map((mat, midx) => (
                    <span key={midx} className="text-[9px] bg-white/5 border border-white/5 text-white/50 font-mono px-2.5 py-1 rounded-full tracking-wider uppercase">
                      {mat}
                    </span>
                  ))}
                </div>
                <Link
                  to="/products"
                  className="text-[11px] font-mono font-medium uppercase tracking-[0.1em] text-white/40 hover:text-white transition-colors flex items-center gap-1.5 pt-2"
                >
                  Browse Materials <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 text-center space-y-6">
        <div className="divider mb-12" />
        <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
          Have a specific application in mind?
        </h2>
        <p className="text-[13px] text-white/35 max-w-md mx-auto font-light leading-relaxed">
          Our material consultants can recommend the perfect product combination for your project requirements.
        </p>
        <Link
          to="/contact"
          className="inline-block py-3 px-8 rounded-full bg-white text-dark font-mono font-semibold text-[11px] uppercase tracking-[0.15em] transition-all hover:bg-white/90"
        >
          Request Consultation
        </Link>
      </section>
    </div>
  );
}

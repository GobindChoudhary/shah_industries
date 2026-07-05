import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const applications = [
  {
    title: 'Modular Kitchens',
    tagline: 'High-moisture resistance for boiling environments.',
    desc: 'Modular kitchens demand materials that withstand water spills, high dry heat, and heavy utensil impact. We recommend our Titan Shield Marine Plywood and HDMR Pro Boards paired with zero-fingerprint Matte Laminates.',
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    materials: ['Marine Plywood', 'HDMR', 'PVC Boards', 'Laminates']
  },
  {
    title: 'Luxury Bedrooms',
    tagline: 'Rich natural textures for peaceful sanctuaries.',
    desc: 'Create elegant headboard backdrops, bedside tables, and vanity counters using natural Kashmiri Teak or Crown Walnut Veneers. The warm wooden texture creates a cozy, luxury aesthetic.',
    img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    materials: ['Veneers', 'Plywood', 'Laminates']
  },
  {
    title: 'Living Room TV Units',
    tagline: 'Bold, striking marble and wood grain combinations.',
    desc: 'Elevate your main lounge space with large-format TV unit panels using Bianco Statuario marble laminates and dark walnut textures. High strength MDF allows routing fine LED channels behind panels.',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    materials: ['Laminates', 'Veneers', 'MDF']
  },
  {
    title: 'Full-Height Wardrobes',
    tagline: 'Completely flat shutters with zero warping.',
    desc: 'For wardrobes taller than 8 feet, calibrated plywood or high-density HDMR boards are essential to prevent bowing. Finished with Super-Matte charcoal HPL, they feel ultra-premium.',
    img: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80',
    materials: ['HDMR', 'Plywood', 'Laminates']
  },
  {
    title: 'Corporate Offices',
    tagline: 'Acoustic routing and premium boardroom tables.',
    desc: 'Boardroom conference tables finished with crown walnut veneers communicate executive success. Exterior grade MDF boards are perfect for CNC-routing office partition screens.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    materials: ['Veneers', 'MDF', 'Plywood']
  },
  {
    title: 'Premium Hotels & Lobbies',
    tagline: 'Fire-retardant, high-traffic surface resilience.',
    desc: 'Hotel lobbies require wear-resistant cladding. Our fire-retardant high pressure laminates (HPL) and solid veneers offer durable luxury that matches international hospitality ratings.',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    materials: ['Laminates', 'Veneers', 'MDF']
  },
  {
    title: 'Fine Dining Restaurants',
    tagline: 'Stain-free surfaces for hygienic table setups.',
    desc: 'Restaurant tabletops encounter frequent hot pans, acids, wine, and cleaning reagents. Our zero-porosity laminates are anti-bacterial and completely stain-proof.',
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    materials: ['Laminates', 'HDMR']
  },
  {
    title: 'Waterproof Wet Zones',
    tagline: '100% polymer foam boards for damp walls.',
    desc: 'Bathroom vanities, wet kitchen bottoms, and Kashmir basement partitions require complete immunity to humidity. Our Lead-Free PVC Foam boards never swell, rot, or harbor mold.',
    img: 'https://images.unsplash.com/photo-1541123437800-1bb1317babca?auto=format&fit=crop&w=800&q=80',
    materials: ['PVC Boards', 'HDMR']
  }
];

export default function Applications() {
  return (
    <div className="min-h-screen bg-cream font-sans pb-24">
      
      {/* Intro Hero */}
      <section className="bg-dark text-white py-16 px-4 text-center space-y-3">
        <span className="text-accent uppercase tracking-[0.2em] font-semibold text-xs block">
          Designed for Architects & Designers
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
          Spaces & Applications
        </h1>
        <p className="text-sm text-white/60 max-w-xl mx-auto font-light leading-relaxed">
          Discover how our product suite integrates into modern high-traffic commercial spaces and luxury residential layouts.
        </p>
      </section>

      {/* Applications Grid list */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-16">
        {applications.map((app, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div 
              key={idx}
              className={`flex flex-col lg:flex-row items-center gap-12 border-b border-dark/5 pb-16 last:border-0 last:pb-0 ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Image side */}
              <div className="w-full lg:w-1/2 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-dark/5">
                <img 
                  src={app.img} 
                  alt={app.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Detail side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="space-y-3">
                  <span className="text-primary text-[10px] font-mono font-bold uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
                    {app.tagline}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-dark">
                    {app.title}
                  </h2>
                  <p className="text-sm sm:text-base text-dark/70 leading-relaxed font-light">
                    {app.desc}
                  </p>
                </div>

                {/* Recommended Materials Chips */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-dark/40 font-bold block">
                    Recommended Materials:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {app.materials.map((mat, mIdx) => (
                      <Link
                        key={mIdx}
                        to={`/products?category=${encodeURIComponent(mat === 'Marine Plywood' ? 'Plywood' : mat)}`}
                        className="py-1.5 px-3 rounded-lg bg-white border border-dark/5 hover:border-primary text-xs font-semibold text-dark/80 hover:text-primary transition-all flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-accent" /> {mat} <ArrowRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

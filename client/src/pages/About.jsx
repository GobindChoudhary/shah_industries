import React from 'react';
import { ShieldCheck, Trees, HeartHandshake, Compass, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-cream font-sans pb-24">
      
      {/* Hero Intro */}
      <section className="bg-dark text-white py-16 px-4 text-center space-y-3">
        <span className="text-accent uppercase tracking-[0.2em] font-semibold text-xs block">
          Pioneering Premium Infrastructure
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
          Our Legacy & Values
        </h1>
        <p className="text-sm text-white/60 max-w-xl mx-auto font-light leading-relaxed">
          Discover how Shah Industries evolved from a local timber processor into Kashmir's leading provider of luxury interior decorative materials.
        </p>
      </section>

      {/* Main Grid: Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-20">
        
        {/* Story details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.2em] font-bold block">
              Established in Kashmir
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-dark leading-tight">
              A commitment to regional excellence, sustainable timber, and engineering.
            </h2>
            <p className="text-sm sm:text-base text-dark/70 leading-relaxed font-light">
              Founded in Srinagar, Shah Industries started with a simple vision: to supply the local market with calibrated timber products that wouldn't split under Kashmir's harsh, freezing winters and damp monsoon seasons.
            </p>
            <p className="text-sm sm:text-base text-dark/70 leading-relaxed font-light">
              By combining high-temperature vacuum press machines with advanced phenolic resin binders, we cracked the code to manufacturing warp-free plywood and high-density fiberboards (HDMR). Today, our Srinagar showroom serves as the region's focal hub for design inspiration.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-dark/5">
            <img 
              src="https://images.unsplash.com/photo-1541123437800-1bb1317babca?auto=format&fit=crop&w=800&q=80" 
              alt="Timber stack craftsmanship" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Pillars Card Grid */}
        <div className="space-y-12">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dark">Our Operating Principles</h3>
            <p className="text-xs text-dark/50 leading-relaxed">
              We hold ourselves to strict quality checklists to remain a preferred brand among top-tier architectural firms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quality */}
            <div className="bg-white p-8 rounded-2xl border border-dark/5 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-dark">Calibrated Quality</h4>
              <p className="text-xs text-dark/60 leading-relaxed">
                Zero tolerance for thickness variations. Every sheet is run through advanced diamond-calibration sanders to ensure a perfectly flat surface for laminates.
              </p>
            </div>

            {/* Sustainability */}
            <div className="bg-white p-8 rounded-2xl border border-dark/5 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Trees className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-dark">Eco-Certified Timber</h4>
              <p className="text-xs text-dark/60 leading-relaxed">
                We harvest raw timber strictly from certified agro-forest reserves. Our panels emit zero toxic formaldehyde gas, achieving standard E1 eco-ratings.
              </p>
            </div>

            {/* Integrity */}
            <div className="bg-white p-8 rounded-2xl border border-dark/5 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-dark">Customer Collaboration</h4>
              <p className="text-xs text-dark/60 leading-relaxed">
                We don't just sell wood; we supply architectural solutions. We help builders calculate load ratings and assist homeowners in choosing color pallets.
              </p>
            </div>
          </div>
        </div>

        {/* Quality Certifications Stats */}
        <div className="bg-dark text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-around gap-8">
          <div className="text-center space-y-2">
            <span className="text-accent font-mono text-[10px] uppercase font-bold tracking-widest block">Standard Certification</span>
            <div className="font-serif text-2xl sm:text-3xl font-bold">IS:710 Marine Grade</div>
            <p className="text-[11px] text-white/50">100% Boiling-water-proof checked</p>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="text-center space-y-2">
            <span className="text-accent font-mono text-[10px] uppercase font-bold tracking-widest block">Eco Standard</span>
            <div className="font-serif text-2xl sm:text-3xl font-bold">E1 Eco Grade</div>
            <p className="text-[11px] text-white/50">Low volatile emissions index</p>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="text-center space-y-2">
            <span className="text-accent font-mono text-[10px] uppercase font-bold tracking-widest block">Structural Strength</span>
            <div className="font-serif text-2xl sm:text-3xl font-bold">850+ kg/m³ Density</div>
            <p className="text-[11px] text-white/50">High-pressure compression technology</p>
          </div>
        </div>

      </div>

    </div>
  );
}

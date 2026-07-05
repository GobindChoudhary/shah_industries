import React from 'react';
import { ShieldCheck, Trees, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-dark font-sans pb-24">

      {/* Hero Intro */}
      <section className="relative py-20 px-4 text-center space-y-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />
        <div className="relative z-10">
          <span className="text-white/40 uppercase tracking-[0.25em] font-mono text-[10px] font-medium block">
            Pioneering Premium Infrastructure
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mt-3">
            Our Legacy & Values
          </h1>
          <p className="text-[14px] text-white/40 max-w-xl mx-auto font-light leading-relaxed mt-4">
            Discover how Shah Industries evolved from a local timber processor into Kashmir's leading provider of luxury interior decorative materials.
          </p>
        </div>
      </section>

      {/* Main Story Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-white/40 font-mono text-[10px] uppercase tracking-[0.25em] font-medium block">
              Established in Kashmir
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-[2.5rem] font-medium text-white leading-[1.2]">
              A commitment to regional excellence, sustainable timber, and engineering.
            </h2>
            <p className="text-[14px] text-white/40 leading-[1.8] font-light">
              Founded in Srinagar, Shah Industries started with a simple vision: to supply the local market with calibrated timber products that wouldn't split under Kashmir's harsh, freezing winters and damp monsoon seasons.
            </p>
            <p className="text-[14px] text-white/40 leading-[1.8] font-light">
              By combining high-temperature vacuum press machines with advanced phenolic resin binders, we cracked the code to manufacturing warp-free plywood and high-density fiberboards (HDMR). Today, our Srinagar showroom serves as the region's focal hub for design inspiration.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5">
            <img
              src="https://images.unsplash.com/photo-1541123437800-1bb1317babca?auto=format&fit=crop&w=800&q=80"
              alt="Timber stack craftsmanship"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent" />
          </div>
        </div>

        {/* Pillars Card Grid */}
        <div className="space-y-12">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">Our Operating Principles</h3>
            <p className="text-[13px] text-white/30 leading-relaxed font-light">
              We hold ourselves to strict quality checklists to remain a preferred brand among top-tier architectural firms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <ShieldCheck className="w-5 h-5" />, title: 'Calibrated Quality', desc: 'Zero tolerance for thickness variations. Every sheet is run through advanced diamond-calibration sanders to ensure a perfectly flat surface for laminates.' },
              { icon: <Trees className="w-5 h-5" />, title: 'Eco-Certified Timber', desc: 'We harvest raw timber strictly from certified agro-forest reserves. Our panels emit zero toxic formaldehyde gas, achieving standard E1 eco-ratings.' },
              { icon: <HeartHandshake className="w-5 h-5" />, title: 'Customer Collaboration', desc: "We don't just sell wood; we supply architectural solutions. We help builders calculate load ratings and assist homeowners in choosing color pallets." }
            ].map((item, idx) => (
              <div key={idx} className="card-glass p-8 rounded-2xl space-y-5 group">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/60">
                  {item.icon}
                </div>
                <h4 className="font-display text-lg font-semibold text-white">{item.title}</h4>
                <p className="text-[13px] text-white/35 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Stats */}
        <div className="card-glass rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-around gap-8">
          {[
            { label: 'Standard Certification', value: 'IS:710 Marine Grade', sub: '100% Boiling-water-proof checked' },
            { label: 'Eco Standard', value: 'E1 Eco Grade', sub: 'Low volatile emissions index' },
            { label: 'Structural Strength', value: '850+ kg/m³ Density', sub: 'High-pressure compression technology' }
          ].map((stat, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <div className="w-px h-12 bg-white/5 hidden md:block" />}
              <div className="text-center space-y-2">
                <span className="text-white/40 font-mono text-[10px] uppercase font-medium tracking-[0.2em] block">{stat.label}</span>
                <div className="font-display text-2xl sm:text-3xl font-medium text-white">{stat.value}</div>
                <p className="text-[11px] text-white/25 font-mono">{stat.sub}</p>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

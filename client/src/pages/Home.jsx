import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, ShieldCheck, Gem, Compass, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import DynamicFrameLayout from '../components/ui/DynamicFrameLayout';

const categories = [
  { name: 'Plywood', desc: 'Boiling-water-proof calibrated plywood sheets.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' },
  { name: 'Laminates', desc: 'Premium HPL textures, marble designs, and gloss finishes.', img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80' },
  { name: 'Veneers', desc: 'Exquisite natural wood slices from hand-selected logs.', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80' },
  { name: 'HDMR', desc: 'High-density moisture-resistant boards for kitchens.', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80' },
  { name: 'MDF', desc: 'Homogeneous medium density fiberboard for CNC carving.', img: 'https://images.unsplash.com/photo-1507908708918-778587c9e563?auto=format&fit=crop&w=600&q=80' },
  { name: 'PVC Boards', desc: '100% waterproof lead-free solid foam core sheets.', img: 'https://images.unsplash.com/photo-1541123437800-1bb1317babca?auto=format&fit=crop&w=600&q=80' },
  { name: 'WPC Boards', desc: 'Wood-plastic composite for outdoor cladding.', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=600&q=80' },
  { name: 'Fire Retardant', desc: 'Class 1 fire-rated panels for compliance.', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80' },
  { name: 'Pre-laminated', desc: 'Ready-to-install melamine laminated boards.', img: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=600&q=80' },
];

const testimonials = [
  {
    quote: "Shah Industries materials have redefined our architectural designs. Their natural veneers and Statuario laminates bring an international standard of luxury that our clients absolutely adore.",
    author: "Ar. Yasmin Dar",
    role: "Principal Architect, Dar & Associates",
  },
  {
    quote: "As builders in Kashmir, weather resistance is crucial. Shah's Marine Plywood and HDMR boards survive the freezing, damp winters without a single millimeter of swelling or warping. Pure trust.",
    author: "Tariq Shah",
    role: "Managing Director, Peak Construction",
  },
  {
    quote: "The AR Room Visualizer is a game-changer. I could show my client exactly how their kitchen cabinet would look with Walnut vs Carbon Ash laminate in real-time. Saved weeks of sampling!",
    author: "Zahra Bhat",
    role: "Interior Designer, Studio Kashmir",
  },
];

const brands = ["CenturyPly", "Greenlam", "Merino Laminates", "Royale Touche", "Fundermax", "Shah Premium"];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-dark font-sans -mt-16">

      {/* ============================================
          1. CINEMATIC HERO
          ============================================ */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85')" }}
        />

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 hero-overlay-top" />
        <div className="absolute inset-0 hero-overlay-bottom" />

        {/* Hero Content — lower-left */}
        <div className="relative w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 z-10">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
            {/* Left — Main Content */}
            <div className="max-w-2xl space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                className="space-y-5"
              >
                <h1 className="font-display text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.1] text-white">
                  The Complete Suite for
                  <br />
                  Premium Interior Craftsmanship
                </h1>
              </motion.div>
            </div>

            {/* Right — Brand partners & CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="shrink-0 flex flex-col items-start lg:items-end gap-5 pb-2"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white">
                  Backed by
                </span>
                <div className="flex flex-col items-start lg:items-end gap-y-0.5">
                  {brands.map((brand, idx) => (
                    <span key={idx} className="text-[11px] font-mono text-white tracking-wide">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/products"
                  className="py-3.5 px-7 rounded-full bg-white text-dark text-[11px] font-mono font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2 hover:bg-white/90 transition-all"
                >
                  Explore Products <span className="text-base leading-none">→</span>
                </Link>

                <Link
                  to="/about"
                  className="py-3.5 px-7 rounded-full bg-white/5 border border-white/15 text-white/80 text-[11px] font-mono font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
                >
                  Learn More <span className="text-base leading-none">→</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom edge */}
        <div className="absolute bottom-0 inset-x-0 divider" />
      </section>

      {/* ============================================
          2. BRAND IDENTITY / ABOUT
          ============================================ */}
      <section className="py-28 sm:py-36">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <span className="text-white/40 font-mono text-[10px] uppercase tracking-[0.25em] font-medium block">
              Our Legacy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[3.2rem] font-medium text-white leading-[1.15] tracking-wide">
              Crafting trust, wood, and interior perfection in Kashmir since decades.
            </h2>
            <div className="space-y-4">
              <p className="text-[14px] text-white/45 leading-[1.8] font-light">
                At Shah Industries, we believe that luxury lies in the details. Every raw board, laminate pattern, and veneer cut we produce undergoes strict quality controls to ensure it withstands the test of time, weather, and usage.
              </p>
              <p className="text-[14px] text-white/45 leading-[1.8] font-light">
                Architects and interior designers choose Shah Industries because we represent structural integrity paired with unmatched luxury finishes. From commercial hotel projects to high-end villas, our materials bring design visions to life.
              </p>
            </div>
            <div className="pt-2">
              <Link
                to="/about"
                className="text-[11px] font-mono font-medium uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors flex items-center gap-2"
              >
                Read Our Full Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Premium Interior Panel"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 bg-white/5 backdrop-blur-lg px-6 py-4 rounded-xl flex items-center gap-4 border border-white/5">
              <span className="font-display text-4xl font-bold text-white">15+</span>
              <span className="text-[9px] uppercase font-mono tracking-[0.15em] text-white/50 font-medium leading-tight">
                Years of <br /> Engineering Trust
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider max-w-[1400px] mx-auto" />

      {/* ============================================
          3. WHY CHOOSE US
          ============================================ */}
      <section className="py-28 sm:py-36">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-white/40 uppercase tracking-[0.25em] font-mono text-[10px] font-medium block">
              Architectural Standards
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-medium tracking-wide text-white">
              Engineered for Designers &amp; Builders
            </h2>
            <p className="text-[14px] text-white/40 leading-relaxed font-light max-w-xl mx-auto">
              We stand apart because we customize and verify every batch for performance, moisture management, and thickness stability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Award className="w-5 h-5" />, title: 'IS:710 Marine Grade', desc: 'Boiling-water-proof standards designed to withstand direct contact with water.' },
              { icon: <ShieldCheck className="w-5 h-5" />, title: 'Termite & Borer Proof', desc: 'Vacuum chemical treatments that permanently keep insects and rot away.' },
              { icon: <Gem className="w-5 h-5" />, title: 'Unmatched Finishes', desc: 'Highly textured stone, premium dark walnuts, and soft velvet laminates.' },
              { icon: <Compass className="w-5 h-5" />, title: 'Custom Calibrated', desc: 'Zero variance in thickness, ensuring perfectly flat sheets for laminate pasting.' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="card-glass p-8 rounded-2xl space-y-5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/60 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-[13px] text-white/35 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider max-w-[1400px] mx-auto" />

      {/* ============================================
          4. FEATURED CATEGORIES
          ============================================ */}
      <section className="py-28 sm:py-36">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div className="space-y-3">
              <span className="text-white/40 font-mono text-[10px] uppercase tracking-[0.25em] font-medium block">
                Material Suite
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-medium text-white tracking-wide">
                Featured Product Lines
              </h2>
            </div>
            <Link
              to="/products"
              className="text-[11px] font-mono font-medium uppercase tracking-[0.12em] text-white/50 hover:text-white transition-colors flex items-center gap-2 self-start sm:self-auto"
            >
              Browse All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <DynamicFrameLayout
            frames={categories.map((cat, idx) => ({
              id: idx,
              title: cat.name,
              subtitle: cat.desc,
              img: cat.img,
              link: `/products?category=${cat.name}`,
            }))}
            className="w-full"
            hoverSize={4.5}
            gapSize={4}
          />
        </div>
      </section>

      {/* ============================================
          5. TRUSTED BRANDS STRIP
          ============================================ */}
      <section className="py-14 border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-white/25 font-medium shrink-0">
              Trusted Partners
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              {brands.map((brand, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-[12px] font-mono text-white/30 tracking-wider uppercase hover:text-white/60 transition-colors cursor-default">
                    {brand}
                  </span>
                  {idx < brands.length - 1 && (
                    <span className="text-white/10 text-[12px]">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          6. TESTIMONIALS
          ============================================ */}
      <section className="py-28 sm:py-36">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-glass rounded-3xl p-8 sm:p-14 md:p-20 relative overflow-hidden">

            <Quote className="absolute top-10 right-10 w-32 h-32 text-white/[0.02] pointer-events-none" />

            <div className="relative z-10 space-y-10">
              <span className="text-white/40 font-mono text-[10px] uppercase tracking-[0.25em] font-medium block">
                Client Testimonials
              </span>

              <blockquote className="font-display text-xl sm:text-2xl md:text-[1.75rem] italic leading-[1.5] text-white/80 font-light">
                &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
              </blockquote>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-white/5">
                <div>
                  <cite className="not-italic font-semibold text-white text-sm block">
                    {testimonials[activeTestimonial].author}
                  </cite>
                  <span className="text-[11px] text-white/35 font-mono">
                    {testimonials[activeTestimonial].role}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 mr-4">
                    {testimonials.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveTestimonial(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          activeTestimonial === idx ? 'bg-white w-6' : 'bg-white/15 hover:bg-white/25'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={prevTestimonial}
                    className="p-2.5 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all"
                    title="Previous testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2.5 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all"
                    title="Next testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          7. CONTACT CTA
          ============================================ */}
      <section className="relative py-28 sm:py-36 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/95 to-dark/80" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <span className="text-white/40 font-mono text-[10px] uppercase tracking-[0.25em] font-medium block">
            Start Your Project
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[3.2rem] font-medium tracking-wide text-white leading-[1.15]">
            Ready to design your dream project?
          </h2>
          <p className="text-[14px] text-white/40 max-w-xl mx-auto leading-relaxed font-light">
            We collaborate with builders, interior architects, and residential clients to deliver outstanding structural material suites. Contact our Srinagar showroom to request physical catalogs.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="py-3.5 px-8 rounded-full bg-white text-dark font-mono font-semibold text-[11px] uppercase tracking-[0.15em] transition-all hover:bg-white/90"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

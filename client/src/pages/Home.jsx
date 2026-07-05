import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers, ArrowRight, Award, ShieldCheck, Gem, Compass, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import InteractiveVisualizer from '../components/InteractiveVisualizer';

const categories = [
  { name: 'Plywood', desc: 'Boiling-water-proof calibrated plywood sheets.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' },
  { name: 'Laminates', desc: 'Premium HPL textures, marble designs, and gloss finishes.', img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80' },
  { name: 'Veneers', desc: 'Exquisite natural wood slices from hand-selected logs.', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80' },
  { name: 'HDMR', desc: 'High-density moisture-resistant boards for kitchens.', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80' },
  { name: 'MDF', desc: 'Homogeneous medium density fiberboard for CNC carving.', img: 'https://images.unsplash.com/photo-1507908708918-778587c9e563?auto=format&fit=crop&w=600&q=80' },
  { name: 'PVC Boards', desc: '100% waterproof lead-free solid foam core sheets.', img: 'https://images.unsplash.com/photo-1541123437800-1bb1317babca?auto=format&fit=crop&w=600&q=80' }
];

const testimonials = [
  {
    quote: "Shah Industries materials have redefined our architectural designs. Their natural veneers and Statuario laminates bring an international standard of luxury that our clients absolutely adore.",
    author: "Ar. Yasmin Dar",
    role: "Principal Architect, Dar & Associates"
  },
  {
    quote: "As builders in Kashmir, weather resistance is crucial. Shah's Marine Plywood and HDMR boards survive the freezing, damp winters without a single millimeter of swelling or warping. Pure trust.",
    author: "Tariq Shah",
    role: "Managing Director, Peak Construction"
  },
  {
    quote: "The AR Room Visualizer is a game-changer. I could show my client exactly how their kitchen cabinet would look with Walnut vs Carbon Ash laminate in real-time. Saved weeks of sampling!",
    author: "Zahra Bhat",
    role: "Interior Designer, Studio Kashmir"
  }
];

const brands = ["CenturyPly", "Greenlam", "Merino Laminates", "Royale Touche", "Fundermax", "Shah Premium"];

export default function Home() {
  const [showAR, setShowAR] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-cream font-sans">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-dark">
        {/* Parallax Hero Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-45 pointer-events-none scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80')" }}
        />

        {/* Diagonal Soft Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-white space-y-8 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 max-w-3xl"
          >
            <span className="text-accent uppercase tracking-[0.3em] font-semibold text-xs sm:text-sm block">
              KASHMIR'S FINEST INTERIOR MATERIALS
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-wide">
              Premium Interior <br />
              <span className="text-accent">Materials</span> for Modern Spaces
            </h1>
            <p className="text-base sm:text-xl text-white/80 leading-relaxed font-light">
              Transform homes, offices, hotels, and commercial interiors using premium plywood, laminates, MDF, HDMR, PVC boards, and decorative finishes. Built for durability, crafted for aesthetics.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Link
              to="/products"
              className="py-4 px-8 rounded-full bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-accent/20 transition-all shadow-lg btn-premium text-center"
            >
              Explore Products <ArrowRight className="w-4 h-4" />
            </Link>
            
            <button
              onClick={() => setShowAR(true)}
              className="py-4 px-8 rounded-full bg-transparent hover:bg-white/10 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white transition-all text-center"
            >
              <Layers className="w-4 h-4 text-accent" /> View In My Room
            </button>
          </motion.div>
        </div>

        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none grid grid-cols-4 h-full w-full opacity-5">
          <div className="border-r border-white h-full" />
          <div className="border-r border-white h-full" />
          <div className="border-r border-white h-full" />
          <div className="h-full" />
        </div>
      </section>

      {/* 2. Brand Identity / About Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="text-primary font-mono text-xs uppercase tracking-[0.2em] font-bold block">
            OUR LEGACY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark leading-tight">
            Crafting trust, wood, and interior perfection in Kashmir since decades.
          </h2>
          <p className="text-sm sm:text-base text-dark/70 leading-relaxed font-light">
            At Shah Industries, we believe that luxury lies in the details. Every raw board, laminate pattern, and veneer cut we produce undergoes strict quality controls to ensure it withstands the test of time, weather, and usage. 
          </p>
          <p className="text-sm sm:text-base text-dark/70 leading-relaxed font-light">
            Architects and interior designers choose Shah Industries because we represent structural integrity paired with unmatched luxury finishes. From commercial hotel projects to high-end villas, our materials bring design visions to life.
          </p>
          <div className="pt-4">
            <Link 
              to="/about" 
              className="text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors flex items-center gap-2"
            >
              Read Our Full Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Feature Collage */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" 
            alt="Premium Interior Panel" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
          
          {/* Stats Badge */}
          <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur px-6 py-4 rounded-xl shadow-lg border border-dark/5 flex items-center gap-4">
            <span className="font-serif text-4xl font-bold text-primary">15+</span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-dark/60 font-semibold leading-tight">
              Years of <br /> Engineering Trust
            </span>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="bg-dark text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-accent uppercase tracking-widest font-mono text-xs font-bold block">
              Architectural Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
              Engineered for Designers & Builders
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed font-light">
              We stand apart because we customize and verify every batch for performance, moisture management, and thickness stability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Award className="w-6 h-6 text-accent" />, title: 'IS:710 Marine Grade', desc: 'Boiling-water-proof standards designed to withstand direct contact with water.' },
              { icon: <ShieldCheck className="w-6 h-6 text-accent" />, title: 'Termite & Borer Proof', desc: 'Vacuum chemical treatments that permanently keep insects and rot away.' },
              { icon: <Gem className="w-6 h-6 text-accent" />, title: 'Unmatched Finishes', desc: 'Highly textured stone, premium dark walnuts, and soft velvet laminates.' },
              { icon: <Compass className="w-6 h-6 text-accent" />, title: 'Custom Calibrated', desc: 'Zero variance in thickness, ensuring perfectly flat sheets for laminate pasting.' }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Categories */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.2em] font-bold block">
              MATERIAL SUITE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark tracking-wide">
              Featured Product Lines
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            Browse All Categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              to={`/products?category=${cat.name}`}
              className="group bg-white rounded-2xl overflow-hidden border border-dark/5 shadow-md hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/10 transition-colors duration-300" />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl font-bold text-dark group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-dark/60 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Featured Brands Segment */}
      <section className="bg-cream border-y border-dark/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-[10px] uppercase font-mono tracking-widest text-dark/40 font-bold">
              Trusted Partners & Brands We Associate With
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            {brands.map((brand, idx) => (
              <span key={idx} className="font-serif text-lg md:text-xl font-bold tracking-widest text-dark uppercase select-none">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Slider */}
      <section className="py-24 bg-cream max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-16 border border-dark/5 shadow-xl relative overflow-hidden">
          
          {/* Quote Icon Backdrop */}
          <Quote className="absolute top-10 right-10 w-24 h-24 text-primary/5 -z-0 pointer-events-none" />

          <div className="relative z-10 space-y-8 text-center sm:text-left">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.2em] font-bold block">
              CLIENT TESTIMONIALS
            </span>

            <blockquote className="font-serif text-lg sm:text-xl md:text-2xl italic leading-relaxed text-dark font-medium">
              "{testimonials[activeTestimonial].quote}"
            </blockquote>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-dark/5 pt-6">
              <div>
                <cite className="not-italic font-bold text-dark text-sm sm:text-base block">
                  {testimonials[activeTestimonial].author}
                </cite>
                <span className="text-xs text-dark/50">
                  {testimonials[activeTestimonial].role}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full border border-dark/15 text-dark hover:bg-primary hover:text-white hover:border-primary transition-all"
                  title="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full border border-dark/15 text-dark hover:bg-primary hover:text-white hover:border-primary transition-all"
                  title="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80')" }} />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-accent">
            Ready to design your dream project?
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed font-light">
            We collaborate with builders, interior architects, and residential clients to deliver outstanding structural material suites. Contact our Srinagar showroom to request physical catalogs.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Link
              to="/contact"
              className="py-3 px-8 rounded-full bg-accent hover:bg-accent/95 text-black font-bold text-xs uppercase tracking-widest transition-all shadow-md"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      {/* AR visualizer modal overlay */}
      {showAR && (
        <InteractiveVisualizer onClose={() => setShowAR(false)} />
      )}

    </div>
  );
}

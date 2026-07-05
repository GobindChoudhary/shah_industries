import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryItems = [
  { id: 1, category: 'Kitchens', title: 'Oak & Matte Charcoal Kitchen', url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80' },
  { id: 2, category: 'Living Rooms', title: 'Golden Teak Lounge Paneling', url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80' },
  { id: 3, category: 'Bedrooms', title: 'Crown Walnut Headboard Backdrop', url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80' },
  { id: 4, category: 'Offices', title: 'Executive Boardroom Conference Table', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80' },
  { id: 5, category: 'Wardrobes', title: 'Carbon Ash Walk-In Closet', url: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=1200&q=80' },
  { id: 6, category: 'Living Rooms', title: 'Statuario Marble TV Accent Panel', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80' },
  { id: 7, category: 'Hotels', title: 'Luxury Hotel Reception Lobby Cladding', url: 'https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&w=1200&q=80' },
  { id: 8, category: 'Restaurants', title: 'Anti-stain Oak Dining Table Arrays', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80' }
];

const filters = ['All', 'Kitchens', 'Bedrooms', 'Living Rooms', 'Wardrobes', 'Offices', 'Hotels', 'Restaurants'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="min-h-screen bg-dark font-sans pb-24">

      {/* Page Title */}
      <section className="relative py-20 px-4 text-center space-y-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />
        <div className="relative z-10">
          <span className="text-white/40 uppercase tracking-[0.25em] font-mono text-[10px] font-medium block">
            Architectural Inspiration
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mt-3">
            Premium Design Gallery
          </h1>
          <p className="text-[14px] text-white/40 max-w-xl mx-auto font-light leading-relaxed mt-4">
            Explore photorealistic visual designs utilizing Shah Industries materials across luxury flats, corporate boardrooms, and commercial venues.
          </p>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-white/5 scrollbar-none">
          <div className="flex shrink-0 gap-1.5">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`py-2 px-4 rounded-full text-[11px] font-mono font-medium uppercase tracking-[0.1em] transition-all ${
                  activeFilter === filter
                    ? 'bg-white text-dark'
                    : 'text-white/40 hover:text-white hover:bg-white/5 border border-white/5'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative card-glass rounded-xl overflow-hidden cursor-pointer aspect-square"
            >
              <img
                src={item.url}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-white/60 font-medium mb-1">
                  {item.category}
                </span>
                <h3 className="font-display text-base sm:text-lg font-medium leading-tight truncate">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] text-white/50 mt-2 font-mono">
                  <ZoomIn className="w-4 h-4" /> Inspect Space
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-dark/95 flex flex-col items-center justify-center p-4">
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white transition-all"
            title="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="w-full max-w-5xl flex flex-col items-center gap-4">
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/5">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center space-y-1 mt-2 text-white">
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-white/50 font-medium">
                {lightboxImage.category}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-medium tracking-wide">
                {lightboxImage.title}
              </h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

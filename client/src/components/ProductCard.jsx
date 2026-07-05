import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProductCard({ product }) {
  const previewImage = product.images?.texture || product.images?.board || "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="group card-glass rounded-2xl overflow-hidden flex flex-col font-sans h-full">

      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <img
          src={previewImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent" />

        {/* Category Tag */}
        <span className="absolute top-4 left-4 bg-white/5 backdrop-blur-sm text-white/80 font-mono text-[9px] uppercase tracking-[0.15em] font-medium px-3 py-1.5 rounded-full border border-white/5">
          {product.category}
        </span>

        {/* View Details Hover Overlay */}
        <div className="absolute inset-0 bg-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link
            to={`/products/${product._id}`}
            className="p-3.5 rounded-full bg-white/10 border border-white/10 text-white hover:bg-white/20 transition-all transform scale-75 group-hover:scale-100 duration-300"
          >
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-[0.15em] text-white/25 font-medium">
            SKU: {product.sku}
          </span>

          <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-white/80 transition-colors">
            {product.name}
          </h3>

          <p className="text-[12px] text-white/35 leading-relaxed line-clamp-2 font-light">
            {product.description}
          </p>

          {/* Applications list */}
          {product.applications && product.applications.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {product.applications.slice(0, 3).map((app, idx) => (
                <span key={idx} className="text-[9px] bg-white/5 border border-white/5 text-white/50 font-mono px-2 py-1 rounded">
                  {app}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between">
          <Link
            to={`/products/${product._id}`}
            className="text-[11px] font-mono font-medium uppercase tracking-[0.1em] text-white/50 hover:text-white transition-colors flex items-center gap-1"
          >
            Details <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

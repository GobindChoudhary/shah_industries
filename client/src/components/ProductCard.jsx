import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowUpRight } from 'lucide-react';

export default function ProductCard({ product }) {
  // Use board or texture image as main preview card, falling back to stock image
  const previewImage = product.images?.texture || product.images?.board || "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-dark/5 shadow-md hover:shadow-xl transition-all duration-500 flex flex-col font-sans h-full">
      
      {/* Image Container with Custom Reveal Effect */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
        {/* Hover Zoom Image */}
        <img
          src={previewImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Category Tag */}
        <span className="absolute top-4 left-4 bg-primary/95 text-white font-mono text-[9px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full border border-accent/20">
          {product.category}
        </span>

        {/* View Details Hover Card Overlay */}
        <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link
            to={`/products/${product._id}`}
            className="p-3.5 rounded-full bg-white text-primary hover:bg-accent hover:text-white transition-all transform scale-75 group-hover:scale-100 duration-300 shadow-lg"
          >
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono tracking-widest text-dark/40 font-semibold">
              SKU: {product.sku}
            </span>
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-bold text-dark group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-dark/70 leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* Applications list */}
          {product.applications && product.applications.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {product.applications.slice(0, 3).map((app, idx) => (
                <span key={idx} className="text-[9px] bg-cream text-dark/70 font-semibold px-2 py-1 rounded">
                  {app}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="border-t border-dark/5 pt-4 mt-6 flex items-center justify-between gap-3">
          <Link
            to={`/products/${product._id}`}
            className="text-xs font-bold uppercase tracking-wider text-dark/80 hover:text-primary transition-colors flex items-center gap-1"
          >
            Material Details <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          
          <Link
            to={`/products/${product._id}?openAR=true`}
            className="text-[10px] font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors flex items-center gap-1 bg-primary/5 px-2.5 py-1.5 rounded-full"
          >
            <Layers className="w-3 h-3" /> Visualizer
          </Link>
        </div>

      </div>

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const categories = ['All', 'Plywood', 'MDF', 'HDMR', 'PVC Boards', 'Laminates', 'Veneers'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(categoryParam);

  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = '/api/products';
        const params = [];
        if (activeCategory !== 'All') {
          params.push(`category=${encodeURIComponent(activeCategory)}`);
        }
        if (searchQuery) {
          params.push(`search=${encodeURIComponent(searchQuery)}`);
        }
        if (params.length > 0) {
          url += `?${params.join('&')}`;
        }

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Failed to fetch product catalog');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [activeCategory, searchQuery]);

  const handleCategorySelect = (category) => {
    setSearchParams(category === 'All' ? {} : { category });
  };

  return (
    <div className="min-h-screen bg-dark font-sans pb-24">

      {/* Page Title & Intro */}
      <section className="relative py-20 px-4 text-center space-y-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />
        <div className="relative z-10">
          <span className="text-white/40 uppercase tracking-[0.25em] font-mono text-[10px] font-medium block">
            Shah Industries Material Suite
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mt-3">
            Our Premium Materials
          </h1>
          <p className="text-[14px] text-white/40 max-w-xl mx-auto font-light leading-relaxed mt-4">
            Browse through our vetted collection of high-density boards, waterproof plywood, luxury natural veneers, and high-gloss laminates.
          </p>
        </div>
      </section>

      {/* Main Filter & Products Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">

        {/* Search & Category Filter bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-white/5 border border-white/5 p-4 rounded-2xl mb-10">

          {/* Categories Toggles */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            <div className="flex shrink-0 gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`py-2 px-4 rounded-full text-[11px] font-mono font-medium uppercase tracking-[0.1em] transition-all ${
                    activeCategory === cat
                      ? 'bg-white text-dark'
                      : 'text-white/50 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <input
              type="text"
              placeholder="Search materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-[12px] font-mono pl-10 pr-4 py-3 rounded-full border border-white/10 focus:outline-none focus:border-white/30 transition-colors bg-white/[0.03] text-white placeholder:text-white/25 tracking-wider"
            />
            <Search className="w-4 h-4 text-white/25 absolute left-4 top-1/2 transform -translate-y-1/2" />
          </div>

        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-8 h-8 text-white/40 animate-spin" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-mono text-white/30">Retrieving Catalog...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto space-y-4">
            <h3 className="font-display text-2xl font-medium text-white">No Materials Found</h3>
            <p className="text-[13px] text-white/35 leading-relaxed font-light">
              We couldn't find any products fitting the search criteria. Try changing filters or browse our whole library.
            </p>
            <button
              onClick={() => { setSearchQuery(''); handleCategorySelect('All'); }}
              className="py-2.5 px-6 rounded-full bg-white text-dark font-mono font-semibold text-[11px] uppercase tracking-[0.1em] transition-all hover:bg-white/90"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

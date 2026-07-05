import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const categories = ['All', 'Plywood', 'MDF', 'HDMR', 'PVC Boards', 'Laminates', 'Veneers'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(categoryParam);

  // Sync state with URL search param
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
    <div className="min-h-screen bg-cream font-sans pb-24">
      
      {/* Page Title & Intro */}
      <section className="bg-dark text-white py-16 px-4 text-center space-y-3">
        <span className="text-accent uppercase tracking-[0.2em] font-semibold text-xs block">
          Shah Industries Material Suite
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
          Our Premium Materials
        </h1>
        <p className="text-sm text-white/60 max-w-xl mx-auto font-light leading-relaxed">
          Browse through our vetted collection of high-density boards, waterproof plywood, luxury natural veneers, and high-gloss laminates.
        </p>
      </section>

      {/* Main Filter & Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Search & Category Filter bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-white p-4 rounded-2xl border border-dark/5 shadow-md mb-10">
          
          {/* Categories Toggles */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            <div className="flex shrink-0 gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`py-2 px-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-cream text-dark/70 hover:bg-dark/5'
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
              className="w-full text-xs pl-10 pr-4 py-3 rounded-full border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40 font-semibold uppercase tracking-wider"
            />
            <Search className="w-4 h-4 text-dark/40 absolute left-4 top-1/2 transform -translate-y-1/2" />
          </div>

        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-10 h-10 text-primary animate-spin" />
            <span className="text-xs uppercase tracking-widest font-bold text-dark/50">Retrieving Catalog...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto space-y-4">
            <h3 className="font-serif text-2xl font-bold text-dark">No Materials Found</h3>
            <p className="text-sm text-dark/60 leading-relaxed">
              We couldn't find any products fitting the search criteria. Try changing filters or browse our whole library.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); handleCategorySelect('All'); }} 
              className="py-2.5 px-6 rounded-full bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { Layers, CheckCircle2, ChevronRight, ListCollapse, ArrowLeft, RefreshCw, Box } from 'lucide-react';
import InteractiveVisualizer from '../components/InteractiveVisualizer';
import LeadForm from '../components/LeadForm';

export default function ProductDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const openARQuery = searchParams.get('openAR') === 'true';

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('board'); // board, texture, livingRoom, bedroom, kitchen, wardrobe, office
  const [selectedThickness, setSelectedThickness] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [showARModal, setShowARModal] = useState(false);

  useEffect(() => {
    if (openARQuery) {
      setShowARModal(true);
    }
  }, [openARQuery]);

  useEffect(() => {
    const fetchProductDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        const data = await response.json();
        setProduct(data);
        
        // Default size/thickness selections
        if (data.thickness && data.thickness.length > 0) setSelectedThickness(data.thickness[0]);
        if (data.sizes && data.sizes.length > 0) setSelectedSize(data.sizes[0]);

        // Fetch related products (same category, different id)
        const relResponse = await fetch(`/api/products?category=${encodeURIComponent(data.category)}`);
        if (relResponse.ok) {
          const relData = await relResponse.json();
          setRelatedProducts(relData.filter(p => p._id !== id).slice(0, 4));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
    // Scroll to top on page load
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center font-sans gap-3">
        <RefreshCw className="w-10 h-10 text-primary animate-spin" />
        <span className="text-xs uppercase tracking-widest font-bold text-dark/50">Loading Material Specs...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center font-sans text-center px-4 gap-4">
        <h2 className="font-serif text-3xl font-bold text-dark">Material Not Found</h2>
        <p className="text-sm text-dark/60 max-w-sm">
          The requested product may have been modified or deleted. Return to catalog.
        </p>
        <Link to="/products" className="py-2.5 px-6 rounded-full bg-primary text-white font-bold text-xs uppercase tracking-wider">
          Back to Products
        </Link>
      </div>
    );
  }

  // Gallery Tab configuration
  const galleryTabs = [
    { id: 'board', name: 'Raw Board', img: product.images?.board },
    { id: 'texture', name: 'Texture Detail', img: product.images?.texture },
    { id: 'livingRoom', name: 'Living Room View', img: product.images?.livingRoom },
    { id: 'bedroom', name: 'Bedroom View', img: product.images?.bedroom },
    { id: 'kitchen', name: 'Kitchen View', img: product.images?.kitchen },
    { id: 'wardrobe', name: 'Wardrobe View', img: product.images?.wardrobe },
    { id: 'office', name: 'Office View', img: product.images?.office }
  ].filter(tab => tab.img); // Only show if image exists

  const activeImage = galleryTabs.find(t => t.id === activeTab)?.img || product.images?.board;

  return (
    <div className="min-h-screen bg-cream font-sans pb-24">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link to="/products" className="text-xs font-bold uppercase tracking-wider text-dark/60 hover:text-primary transition-colors flex items-center gap-1.5 self-start">
          <ArrowLeft className="w-4 h-4" /> Back to Material Catalog
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Visual Showcase (Gallery Tabs) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-dark/5 bg-white">
            <img 
              src={activeImage} 
              alt={`${product.name} - ${activeTab}`} 
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            
            {/* View In My Room Watermark CTA */}
            <button
              onClick={() => setShowARModal(true)}
              className="absolute bottom-6 right-6 py-2.5 px-5 rounded-full bg-primary/90 backdrop-blur-md hover:bg-primary text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-accent/20 transition-all shadow-lg"
            >
              <Layers className="w-4 h-4 text-accent animate-pulse" /> View In My Room
            </button>
          </div>

          {/* Gallery View Selector Tabs */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">
              Toggle Application Views:
            </span>
            <div className="flex flex-wrap gap-2">
              {galleryTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-3.5 rounded-lg text-xs font-semibold tracking-wider transition-all border ${
                    activeTab === tab.id
                      ? 'bg-dark text-white border-dark shadow-sm'
                      : 'bg-white hover:bg-dark/5 text-dark/70 border-dark/5'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Specification details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="bg-primary/5 text-primary text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-primary/10">
              {product.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-dark leading-tight mt-2">
              {product.name}
            </h1>
            <p className="text-xs font-semibold text-dark/40 uppercase tracking-widest font-mono">
              Product SKU: {product.sku}
            </p>
            <p className="text-sm text-dark/70 leading-relaxed font-light pt-2">
              {product.description}
            </p>
          </div>

          {/* Custom Selectors: Sizes & Thicknesses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-dark/5 py-6">
            {/* Thickness */}
            {product.thickness && product.thickness.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">
                  Available Thicknesses:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.thickness.map(t => (
                    <button
                      key={t}
                      onClick={() => setSelectedThickness(t)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${
                        selectedThickness === t
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-white hover:bg-dark/5 text-dark/70 border-dark/10'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">
                  Available Sizes:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${
                        selectedSize === s
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-white hover:bg-dark/5 text-dark/70 border-dark/10'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* View In My Room Full CTA */}
          <button
            onClick={() => setShowARModal(true)}
            className="w-full py-4 px-6 rounded-xl bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-accent/20 transition-all shadow-md btn-premium"
          >
            <Layers className="w-5 h-5 text-accent animate-pulse" /> Launch AR Room Visualizer
          </button>
        </div>

      </div>

      {/* Material Specifications & Highlights Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-dark/5 pt-16">
        
        {/* Technical Specs List */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold text-dark">Technical Specifications</h3>
            <div className="bg-white rounded-2xl border border-dark/5 overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value], idx) => (
                    <tr key={idx} className="border-b border-dark/5 last:border-0 hover:bg-cream/40 transition-colors">
                      <td className="p-4 text-xs font-bold uppercase tracking-wider text-dark/60 bg-cream/20 w-1/3 border-r border-dark/5">{key}</td>
                      <td className="p-4 text-xs font-semibold text-dark/80">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Features & Advantages list */}
        <div className="space-y-8">
          {/* Key Features */}
          {product.features && product.features.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-dark">Key Material Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-dark/70 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Core Advantages */}
          {product.advantages && product.advantages.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-dark">Design Advantages</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-dark/70 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5 animate-pulse" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

      </div>

      {/* Related Products Showcase */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 border-t border-dark/5 pt-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-dark tracking-wide mb-10 text-center">
            Related Materials in {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {relatedProducts.map((rel) => (
              <div key={rel._id} className="bg-white rounded-xl overflow-hidden border border-dark/5 p-4 flex flex-col justify-between hover:shadow-lg transition-all h-full">
                <div>
                  <img src={rel.images?.texture || rel.images?.board} alt={rel.name} className="w-full h-32 object-cover rounded-lg mb-4" />
                  <h4 className="font-serif font-bold text-dark text-base truncate">{rel.name}</h4>
                  <span className="text-[10px] text-dark/50 uppercase font-mono">SKU: {rel.sku}</span>
                </div>
                <Link to={`/products/${rel._id}`} className="mt-4 py-2 text-center text-xs font-bold uppercase tracking-wider bg-cream hover:bg-primary hover:text-white rounded-lg transition-all">
                  Inspect Material
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Catalog Request Lead Intake Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 border-t border-dark/5 pt-16">
        <div className="text-center space-y-2 mb-10">
          <h2 className="font-serif text-3xl font-bold text-dark">Request Material Samples</h2>
          <p className="text-sm text-dark/60 max-w-md mx-auto leading-relaxed">
            Fill out the form below to receive physical samples, architect catalogs, and volume price estimates directly from Shah Industries.
          </p>
        </div>
        <LeadForm productInquiryId={product.sku} productInquiryName={product.name} />
      </section>

      {/* AR Modal Visualizer */}
      {showARModal && (
        <InteractiveVisualizer 
          onClose={() => setShowARModal(false)} 
          initialTexture={product.category === 'Laminates' || product.category === 'Veneers' ? { id: product.sku, name: product.name, url: product.images?.texture || product.images?.board } : null}
        />
      )}

    </div>
  );
}

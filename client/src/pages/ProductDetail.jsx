import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { Layers, CheckCircle2, ArrowLeft, RefreshCw } from 'lucide-react';
import InteractiveVisualizer from '../components/InteractiveVisualizer';
import LeadForm from '../components/LeadForm';

export default function ProductDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const openARQuery = searchParams.get('openAR') === 'true';

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('board');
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

        if (data.thickness && data.thickness.length > 0) setSelectedThickness(data.thickness[0]);
        if (data.sizes && data.sizes.length > 0) setSelectedSize(data.sizes[0]);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center font-sans gap-3">
        <RefreshCw className="w-8 h-8 text-white/40 animate-spin" />
        <span className="text-[11px] uppercase tracking-[0.2em] font-mono text-white/30">Loading Material Specs...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center font-sans text-center px-4 gap-4">
        <h2 className="font-display text-3xl font-medium text-white">Material Not Found</h2>
        <p className="text-[13px] text-white/40 max-w-sm font-light">
          The requested product may have been modified or deleted. Return to catalog.
        </p>
        <Link to="/products" className="py-2.5 px-6 rounded-full bg-white text-dark font-mono font-semibold text-[11px] uppercase tracking-[0.1em] hover:bg-white/90 transition-all">
          Back to Products
        </Link>
      </div>
    );
  }

  const galleryTabs = [
    { id: 'board', name: 'Raw Board', img: product.images?.board },
    { id: 'texture', name: 'Texture Detail', img: product.images?.texture },
    { id: 'livingRoom', name: 'Living Room', img: product.images?.livingRoom },
    { id: 'bedroom', name: 'Bedroom', img: product.images?.bedroom },
    { id: 'kitchen', name: 'Kitchen', img: product.images?.kitchen },
    { id: 'wardrobe', name: 'Wardrobe', img: product.images?.wardrobe },
    { id: 'office', name: 'Office', img: product.images?.office }
  ].filter(tab => tab.img);

  const activeImage = galleryTabs.find(t => t.id === activeTab)?.img || product.images?.board;

  return (
    <div className="min-h-screen bg-dark font-sans pb-24">
      {/* Back Button */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link to="/products" className="text-[11px] font-mono font-medium uppercase tracking-[0.12em] text-white/40 hover:text-white transition-colors flex items-center gap-1.5">
          <ArrowLeft className="w-4 h-4" /> Back to Material Catalog
        </Link>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-12">

        {/* Left Column: Visual Showcase */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 bg-dark">
            <img
              src={activeImage}
              alt={`${product.name} - ${activeTab}`}
              className="w-full h-full object-cover transition-opacity duration-500"
            />

            <button
              onClick={() => setShowARModal(true)}
              className="absolute bottom-6 right-6 py-2.5 px-5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/80 text-[11px] font-mono font-semibold uppercase tracking-[0.1em] flex items-center gap-2 hover:bg-white/20 transition-all"
            >
              <Layers className="w-4 h-4" /> View In My Room
            </button>
          </div>

          {/* Gallery View Selector Tabs */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.15em] text-white/25 font-medium block">
              Toggle Application Views:
            </span>
            <div className="flex flex-wrap gap-2">
              {galleryTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-3.5 rounded-lg text-[11px] font-mono font-medium tracking-[0.08em] transition-all border ${
                    activeTab === tab.id
                      ? 'bg-white text-dark border-white'
                      : 'bg-white/5 text-white/50 hover:text-white border-white/5'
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
            <span className="bg-white/5 text-white/60 text-[10px] font-mono font-medium uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-white/5">
              {product.category}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-white leading-tight mt-3">
              {product.name}
            </h1>
            <p className="text-[10px] font-mono text-white/25 uppercase tracking-[0.15em]">
              Product SKU: {product.sku}
            </p>
            <p className="text-[14px] text-white/40 leading-[1.8] font-light pt-2">
              {product.description}
            </p>
          </div>

          {/* Custom Selectors: Sizes & Thicknesses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-white/5 py-6">
            {product.thickness && product.thickness.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-[0.15em] text-white/25 font-medium block">
                  Thicknesses:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.thickness.map(t => (
                    <button
                      key={t}
                      onClick={() => setSelectedThickness(t)}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-mono font-medium transition-all border ${
                        selectedThickness === t
                          ? 'bg-white text-dark border-white'
                          : 'bg-white/5 text-white/50 border-white/5 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-[0.15em] text-white/25 font-medium block">
                  Sizes:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-mono font-medium transition-all border ${
                        selectedSize === s
                          ? 'bg-white text-dark border-white'
                          : 'bg-white/5 text-white/50 border-white/5 hover:text-white'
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
            className="w-full py-4 px-6 rounded-xl bg-white text-dark font-mono font-semibold text-[11px] uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all hover:bg-white/90"
          >
            <Layers className="w-5 h-5" /> Launch AR Room Visualizer
          </button>
        </div>
      </div>

      {/* Material Specifications & Highlights */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/5 pt-16">

        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-medium text-white">Technical Specifications</h3>
            <div className="card-glass rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value], idx) => (
                    <tr key={idx} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                      <td className="p-4 text-[11px] font-mono font-medium uppercase tracking-[0.1em] text-white/30 w-1/3 border-r border-white/5">{key}</td>
                      <td className="p-4 text-[12px] font-medium text-white/60">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="space-y-8">
          {product.features && product.features.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-medium text-white">Key Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[12px] text-white/45 font-light">
                    <CheckCircle2 className="w-4 h-4 text-white/40 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.advantages && product.advantages.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-medium text-white">Design Advantages</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[12px] text-white/45 font-light">
                    <CheckCircle2 className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-24 border-t border-white/5 pt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-white tracking-wide mb-10 text-center">
            Related Materials in {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <div key={rel._id} className="card-glass rounded-xl overflow-hidden p-4 flex flex-col justify-between h-full">
                <div>
                  <img src={rel.images?.texture || rel.images?.board} alt={rel.name} className="w-full h-32 object-cover rounded-lg mb-4" />
                  <h4 className="font-display font-semibold text-white text-base truncate">{rel.name}</h4>
                  <span className="text-[10px] text-white/25 uppercase font-mono">SKU: {rel.sku}</span>
                </div>
                <Link to={`/products/${rel._id}`} className="mt-4 py-2 text-center text-[11px] font-mono font-medium uppercase tracking-[0.1em] bg-white/5 border border-white/5 hover:bg-white/20 rounded-lg transition-all text-white/60">
                  Inspect Material
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Lead Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 border-t border-white/5 pt-16">
        <div className="text-center space-y-2 mb-10">
          <h2 className="font-display text-3xl font-medium text-white">Request Material Samples</h2>
          <p className="text-[13px] text-white/35 max-w-md mx-auto leading-relaxed font-light">
            Fill out the form below to receive physical samples, architect catalogs, and volume price estimates.
          </p>
        </div>
        <LeadForm productInquiryId={product._id} productInquiryName={product.name} />
      </section>

      {/* AR Modal */}
      {showARModal && (
        <InteractiveVisualizer
          onClose={() => setShowARModal(false)}
          initialTexture={product.category === 'Laminates' || product.category === 'Veneers' ? { id: product.sku, name: product.name, url: product.images?.texture || product.images?.board } : null}
        />
      )}
    </div>
  );
}

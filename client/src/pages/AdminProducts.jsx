import React, { useState, useEffect } from 'react';
import { RefreshCw, Plus, Edit, Trash2, X, AlertCircle } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Form modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Form input state
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'Plywood',
    description: '',
    thickness: '',
    sizes: '',
    features: '',
    advantages: '',
    applications: '',
    imageBoard: '',
    imageTexture: '',
    imageLivingRoom: '',
    imageBedroom: '',
    imageKitchen: '',
    imageWardrobe: '',
    imageOffice: '',
    specifications: '', // String format: Key: Value\nKey2: Value2
    isFeatured: false
  });

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to load material catalog');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error fetching products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      sku: '',
      category: 'Plywood',
      description: '',
      thickness: '6mm, 12mm, 18mm',
      sizes: '8x4 ft, 7x3 ft',
      features: 'Preservative vacuum treated, Core gap free',
      advantages: 'Warp-free surface, Superior screw holding',
      applications: 'Modular kitchen, Wardrobe carcass',
      imageBoard: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      imageTexture: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
      imageLivingRoom: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
      imageBedroom: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80',
      imageKitchen: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
      imageWardrobe: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=600&q=80',
      imageOffice: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
      specifications: 'Grade Standard: IS 710\nGlue Resin: Phenol Formaldehyde',
      isFeatured: false
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    
    // Convert specs Map/Object back to Key: Value string
    let specStr = '';
    if (product.specifications) {
      const specs = product.specifications instanceof Map 
        ? Object.fromEntries(product.specifications) 
        : product.specifications;
      specStr = Object.entries(specs).map(([k, v]) => `${k}: ${v}`).join('\n');
    }

    setFormData({
      name: product.name || '',
      sku: product.sku || '',
      category: product.category || 'Plywood',
      description: product.description || '',
      thickness: product.thickness ? product.thickness.join(', ') : '',
      sizes: product.sizes ? product.sizes.join(', ') : '',
      features: product.features ? product.features.join(', ') : '',
      advantages: product.advantages ? product.advantages.join(', ') : '',
      applications: product.applications ? product.applications.join(', ') : '',
      imageBoard: product.images?.board || '',
      imageTexture: product.images?.texture || '',
      imageLivingRoom: product.images?.livingRoom || '',
      imageBedroom: product.images?.bedroom || '',
      imageKitchen: product.images?.kitchen || '',
      imageWardrobe: product.images?.wardrobe || '',
      imageOffice: product.images?.office || '',
      specifications: specStr,
      isFeatured: !!product.isFeatured
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('⚠️ Are you absolutely sure you want to delete this material? This action is permanent.')) return;
    
    const token = localStorage.getItem('shah_admin_token');
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error('Failed to delete material');
      alert('Product deleted successfully!');
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert('Delete failed: ' + err.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('shah_admin_token');

    // Structure raw text inputs back into arrays and objects
    const cleanArray = (str) => str ? str.split(',').map(item => item.trim()).filter(Boolean) : [];
    
    // Parse specs string Key: Value into object
    const specObj = {};
    if (formData.specifications) {
      formData.specifications.split('\n').forEach(line => {
        const parts = line.split(':');
        if (parts.length >= 2) {
          specObj[parts[0].trim()] = parts.slice(1).join(':').trim();
        }
      });
    }

    const payload = {
      name: formData.name,
      sku: formData.sku,
      category: formData.category,
      description: formData.description,
      thickness: cleanArray(formData.thickness),
      sizes: cleanArray(formData.sizes),
      features: cleanArray(formData.features),
      advantages: cleanArray(formData.advantages),
      applications: cleanArray(formData.applications),
      images: {
        board: formData.imageBoard,
        texture: formData.imageTexture,
        livingRoom: formData.imageLivingRoom,
        bedroom: formData.imageBedroom,
        kitchen: formData.imageKitchen,
        wardrobe: formData.imageWardrobe,
        office: formData.imageOffice
      },
      specifications: specObj,
      isFeatured: formData.isFeatured
    };

    try {
      const url = editingProduct ? `/api/products/${editingProduct._id}` : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Submission failed');
      }

      alert(editingProduct ? 'Material updated successfully!' : 'Material added successfully!');
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert('Error saving material: ' + err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8 font-sans">
        
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-dark">Manage Products</h1>
            <p className="text-xs text-dark/50 font-medium uppercase tracking-wider mt-1">
              Add, update, or remove materials from public catalog
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={openAddModal}
              className="py-2.5 px-5 rounded-lg bg-primary hover:bg-primary/95 text-white transition-all text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add New Material
            </button>
            <button
              onClick={fetchProducts}
              className="py-2.5 px-5 rounded-lg bg-white border border-dark/15 hover:border-primary text-dark hover:text-primary transition-all text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh list
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
            {error}
          </div>
        )}

        {/* Product Grid Table */}
        {loading && products.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-3xl border border-dark/5 shadow-md">
            <RefreshCw className="w-10 h-10 text-primary animate-spin" />
            <span className="text-xs uppercase tracking-widest font-bold text-dark/50">Reading Materials Catalog...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-dark/5 shadow-md max-w-xl mx-auto space-y-4">
            <h3 className="font-serif text-2xl font-bold text-dark">No Products in Database</h3>
            <p className="text-sm text-dark/60 leading-relaxed max-w-sm mx-auto">
              Please click "Add New Material" to input your first product or seed the catalog database.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-dark/5 shadow-md overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cream/40 border-b border-dark/5 text-[10px] uppercase font-mono tracking-widest text-dark/60 font-bold">
                    <th className="p-4">Material Preview</th>
                    <th className="p-4">SKU / Code</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Featured</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark/5">
                  {products.map((p) => (
                    <tr key={p._id} className="text-xs hover:bg-cream/20 transition-colors">
                      <td className="p-4">
                        <img 
                          src={p.images?.texture || p.images?.board} 
                          alt={p.name} 
                          className="w-12 h-12 object-cover rounded-lg border border-dark/5" 
                        />
                      </td>
                      <td className="p-4 font-mono font-medium text-dark/60 uppercase">{p.sku}</td>
                      <td className="p-4 font-bold text-dark">{p.name}</td>
                      <td className="p-4">
                        <span className="bg-primary/5 text-primary text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded">
                          {p.category}
                        </span>
                      </td>
                      <td className="p-4">
                        {p.isFeatured ? (
                          <span className="text-green-600 font-semibold">★ Featured</span>
                        ) : (
                          <span className="text-dark/30">-</span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => openEditModal(p)}
                            className="p-2 rounded bg-cream hover:bg-primary hover:text-white transition-all text-dark"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(p._id)}
                            className="p-2 rounded bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* CRUD Product Modal Popup */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl bg-white rounded-3xl overflow-hidden border border-dark/5 shadow-2xl p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-dark/5 pb-4">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark">
                  {editingProduct ? 'Modify Material' : 'Add New Material'}
                </h3>
                <p className="text-[10px] font-mono text-dark/40 uppercase tracking-widest mt-0.5">
                  Specify physical properties and image URLs
                </p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-cream text-dark/50 hover:text-dark transition-all border border-dark/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Material Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Royal Oak Veneer"
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  />
                </div>
                
                {/* SKU */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">SKU Code *</label>
                  <input
                    type="text"
                    name="sku"
                    required
                    value={formData.sku}
                    onChange={handleInputChange}
                    placeholder="e.g. SH-PLY-WN01"
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Segment Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  >
                    <option value="Plywood">Plywood</option>
                    <option value="MDF">MDF</option>
                    <option value="HDMR">HDMR</option>
                    <option value="PVC Boards">PVC Boards</option>
                    <option value="Laminates">Laminates</option>
                    <option value="Veneers">Veneers</option>
                  </select>
                </div>

                {/* Featured */}
                <div className="flex items-center h-full pt-6 pl-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="isFeatured"
                      checked={formData.isFeatured}
                      onChange={handleInputChange}
                      className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary"
                    />
                    <span className="font-semibold text-dark/80">Feature on Home Page</span>
                  </label>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Material Description *</label>
                <textarea
                  name="description"
                  required
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Provide rich structural details, glue treatments, and styling applications..."
                  className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Thickness */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Thickness list (comma-separated)</label>
                  <input
                    type="text"
                    name="thickness"
                    value={formData.thickness}
                    onChange={handleInputChange}
                    placeholder="e.g. 6mm, 12mm, 18mm"
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  />
                </div>
                
                {/* Sizes */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Sizes list (comma-separated)</label>
                  <input
                    type="text"
                    name="sizes"
                    value={formData.sizes}
                    onChange={handleInputChange}
                    placeholder="e.g. 8x4 ft, 7x3 ft"
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  />
                </div>

                {/* Applications */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Applications (comma-separated)</label>
                  <input
                    type="text"
                    name="applications"
                    value={formData.applications}
                    onChange={handleInputChange}
                    placeholder="e.g. Kitchen, Wardrobe"
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Features */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Key Features (comma-separated)</label>
                  <input
                    type="text"
                    name="features"
                    value={formData.features}
                    onChange={handleInputChange}
                    placeholder="e.g. Triple pressed, Termite immune"
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  />
                </div>
                
                {/* Advantages */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">Advantages (comma-separated)</label>
                  <input
                    type="text"
                    name="advantages"
                    value={formData.advantages}
                    onChange={handleInputChange}
                    placeholder="e.g. Warping free, Zero core gaps"
                    className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                  />
                </div>
              </div>

              {/* Technical Specifications map */}
              <div>
                <label className="text-[10px] uppercase font-mono tracking-widest font-bold block mb-1">
                  Technical Specifications (Key: Value - One per line)
                </label>
                <textarea
                  name="specifications"
                  rows="3"
                  value={formData.specifications}
                  onChange={handleInputChange}
                  placeholder="e.g.&#10;Grade standard: IS:710&#10;Moisture Content: 8-12%&#10;Density: 820 kg/m³"
                  className="w-full text-xs px-4.5 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40 font-mono"
                />
              </div>

              {/* Images configuration inputs */}
              <div className="space-y-4 border-t border-dark/5 pt-4">
                <h4 className="text-[10px] uppercase font-mono tracking-widest font-bold text-accent">Material Showcase Images</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-semibold text-dark/70 block mb-1">Board Image URL *</label>
                    <input
                      type="url"
                      name="imageBoard"
                      required
                      value={formData.imageBoard}
                      onChange={handleInputChange}
                      className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-dark/70 block mb-1">Texture Detail URL *</label>
                    <input
                      type="url"
                      name="imageTexture"
                      required
                      value={formData.imageTexture}
                      onChange={handleInputChange}
                      className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="text-[9px] font-semibold text-dark/60 block mb-1">Living Room URL</label>
                    <input
                      type="url"
                      name="imageLivingRoom"
                      value={formData.imageLivingRoom}
                      onChange={handleInputChange}
                      className="w-full text-xs px-2.5 py-2 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-semibold text-dark/60 block mb-1">Bedroom URL</label>
                    <input
                      type="url"
                      name="imageBedroom"
                      value={formData.imageBedroom}
                      onChange={handleInputChange}
                      className="w-full text-xs px-2.5 py-2 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-semibold text-dark/60 block mb-1">Kitchen URL</label>
                    <input
                      type="url"
                      name="imageKitchen"
                      value={formData.imageKitchen}
                      onChange={handleInputChange}
                      className="w-full text-xs px-2.5 py-2 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-semibold text-dark/60 block mb-1">Wardrobe URL</label>
                    <input
                      type="url"
                      name="imageWardrobe"
                      value={formData.imageWardrobe}
                      onChange={handleInputChange}
                      className="w-full text-xs px-2.5 py-2 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-semibold text-dark/60 block mb-1">Office URL</label>
                    <input
                      type="url"
                      name="imageOffice"
                      value={formData.imageOffice}
                      onChange={handleInputChange}
                      className="w-full text-xs px-2.5 py-2 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-dark/5 pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-2.5 px-6 rounded-lg bg-cream hover:bg-dark/5 text-dark font-semibold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 px-6 rounded-lg bg-primary hover:bg-primary/95 text-white font-bold uppercase tracking-widest shadow-md"
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </AdminLayout>
  );
}

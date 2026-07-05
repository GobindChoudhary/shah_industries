import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  sku: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
    // Standardizing on strings like 'Plywood', 'MDF', 'HDMR', 'PVC Boards', 'Laminates', 'Veneers' for seamless JSON fallback
  },
  description: {
    type: String,
    required: true
  },
  thickness: {
    type: [String],
    default: []
  },
  sizes: {
    type: [String],
    default: []
  },
  features: {
    type: [String],
    default: []
  },
  advantages: {
    type: [String],
    default: []
  },
  applications: {
    type: [String],
    default: []
  },
  // The user requested: 1 Board, 1 Texture, 1 Living Room, 1 Bedroom, 1 Kitchen, 1 Wardrobe, 1 Office Interior
  images: {
    board: { type: String, required: true },
    texture: { type: String, required: true },
    livingRoom: { type: String },
    bedroom: { type: String },
    kitchen: { type: String },
    wardrobe: { type: String },
    office: { type: String }
  },
  specifications: {
    type: Map,
    of: String,
    default: {}
  },
  isFeatured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
export default Product;

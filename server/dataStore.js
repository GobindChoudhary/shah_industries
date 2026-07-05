import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import Product from './models/Product.js';
import User from './models/User.js';
import Lead from './models/Lead.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

// Ensure data directory exists for JSON fallback
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Initialize files if they don't exist
const initJSONFile = (filePath, defaultData = []) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
};

initJSONFile(PRODUCTS_FILE);
initJSONFile(LEADS_FILE);
initJSONFile(USERS_FILE);

let isMongoConnected = false;

export const connectDB = async (mongoUri) => {
  if (!mongoUri) {
    console.log('⚠️ No MONGODB_URI provided. Running in Local JSON File Database mode.');
    isMongoConnected = false;
    return false;
  }

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB Database successfully.');
    isMongoConnected = true;
    return true;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('⚠️ Falling back to Local JSON File Database.');
    isMongoConnected = false;
    return false;
  }
};

export const getDBStatus = () => ({
  connected: isMongoConnected,
  type: isMongoConnected ? 'MongoDB' : 'Local JSON Files'
});

// Helper for JSON Read/Write
const readJSON = (filePath) => {
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return [];
  }
};

const writeJSON = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
  }
};

// --- USER OPERATIONS ---
export const findUserByUsername = async (username) => {
  if (isMongoConnected) {
    return await User.findOne({ username });
  } else {
    const users = readJSON(USERS_FILE);
    return users.find(u => u.username.toLowerCase() === username.toLowerCase());
  }
};

export const createUser = async (username, password) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  if (isMongoConnected) {
    const user = new User({ username, password: hashedPassword });
    return await user.save();
  } else {
    const users = readJSON(USERS_FILE);
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      throw new Error('User already exists');
    }
    const newUser = {
      _id: new mongoose.Types.ObjectId().toString(),
      username,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    users.push(newUser);
    writeJSON(USERS_FILE, users);
    return newUser;
  }
};

export const comparePasswords = async (candidatePassword, hashedPassword) => {
  return await bcrypt.compare(candidatePassword, hashedPassword);
};

// --- PRODUCT OPERATIONS ---
export const getProducts = async (filters = {}) => {
  if (isMongoConnected) {
    let query = {};
    if (filters.category) query.category = new RegExp(`^${filters.category}$`, 'i');
    if (filters.featured !== undefined) query.isFeatured = filters.featured;
    if (filters.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } }
      ];
    }
    return await Product.find(query);
  } else {
    let list = readJSON(PRODUCTS_FILE);
    if (filters.category) {
      list = list.filter(p => p.category.toLowerCase() === filters.category.toLowerCase());
    }
    if (filters.featured !== undefined) {
      list = list.filter(p => p.isFeatured === filters.featured);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search)
      );
    }
    return list;
  }
};

export const getProductById = async (id) => {
  if (isMongoConnected) {
    return await Product.findById(id);
  } else {
    const list = readJSON(PRODUCTS_FILE);
    return list.find(p => p._id.toString() === id.toString()) || null;
  }
};

export const createProduct = async (productData) => {
  if (isMongoConnected) {
    const p = new Product(productData);
    return await p.save();
  } else {
    const list = readJSON(PRODUCTS_FILE);
    const newProduct = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    list.push(newProduct);
    writeJSON(PRODUCTS_FILE, list);
    return newProduct;
  }
};

export const updateProduct = async (id, productData) => {
  if (isMongoConnected) {
    return await Product.findByIdAndUpdate(id, productData, { new: true });
  } else {
    const list = readJSON(PRODUCTS_FILE);
    const idx = list.findIndex(p => p._id.toString() === id.toString());
    if (idx === -1) return null;
    const updated = {
      ...list[idx],
      ...productData,
      updatedAt: new Date().toISOString()
    };
    list[idx] = updated;
    writeJSON(PRODUCTS_FILE, list);
    return updated;
  }
};

export const deleteProduct = async (id) => {
  if (isMongoConnected) {
    return await Product.findByIdAndDelete(id);
  } else {
    const list = readJSON(PRODUCTS_FILE);
    const idx = list.findIndex(p => p._id.toString() === id.toString());
    if (idx === -1) return null;
    const deleted = list.splice(idx, 1)[0];
    writeJSON(PRODUCTS_FILE, list);
    return deleted;
  }
};

// --- LEAD OPERATIONS ---
export const getLeads = async () => {
  if (isMongoConnected) {
    return await Lead.find().sort({ createdAt: -1 });
  } else {
    const list = readJSON(LEADS_FILE);
    // Sort descending by date
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};

export const createLead = async (leadData) => {
  if (isMongoConnected) {
    const l = new Lead(leadData);
    return await l.save();
  } else {
    const list = readJSON(LEADS_FILE);
    const newLead = {
      _id: new mongoose.Types.ObjectId().toString(),
      status: 'New',
      ...leadData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    list.push(newLead);
    writeJSON(LEADS_FILE, list);
    return newLead;
  }
};

export const updateLeadStatus = async (id, status) => {
  if (isMongoConnected) {
    return await Lead.findByIdAndUpdate(id, { status }, { new: true });
  } else {
    const list = readJSON(LEADS_FILE);
    const idx = list.findIndex(l => l._id.toString() === id.toString());
    if (idx === -1) return null;
    list[idx].status = status;
    list[idx].updatedAt = new Date().toISOString();
    writeJSON(LEADS_FILE, list);
    return list[idx];
  }
};

// --- ANALYTICS ---
export const getAnalyticsStats = async () => {
  const products = await getProducts();
  let leads = [];
  if (isMongoConnected) {
    leads = await Lead.find();
  } else {
    leads = readJSON(LEADS_FILE);
  }

  // Calculate stats
  const totalProducts = products.length;
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'New').length;
  const inContactLeads = leads.filter(l => l.status === 'In Contact').length;
  const closedLeads = leads.filter(l => l.status === 'Closed').length;

  // Category breakdown
  const categoryBreakdown = {};
  products.forEach(p => {
    categoryBreakdown[p.category] = (categoryBreakdown[p.category] || 0) + 1;
  });

  // User type breakdown
  const leadSourceBreakdown = {};
  leads.forEach(l => {
    const type = l.userType || 'Other';
    leadSourceBreakdown[type] = (leadSourceBreakdown[type] || 0) + 1;
  });

  return {
    totalProducts,
    totalLeads,
    newLeads,
    inContactLeads,
    closedLeads,
    categoryBreakdown,
    leadSourceBreakdown,
    dbType: isMongoConnected ? 'MongoDB' : 'JSON Files'
  };
};

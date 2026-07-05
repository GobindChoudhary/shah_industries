import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import jwt from 'jsonwebtoken';
import { fileURLToPath } from 'url';
import fs from 'fs';
import {
  connectDB,
  findUserByUsername,
  createUser,
  comparePasswords,
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getLeads,
  createLead,
  updateLeadStatus,
  getAnalyticsStats,
  getDBStatus
} from './dataStore.js';
import { verifyAdmin } from './middleware/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error('❌ JWT_SECRET is not set. Set it in server/.env');
  process.exit(1);
}

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Helper paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Automatic Admin Seeding on startup
const seedAdmin = async () => {
  try {
    const adminUser = await findUserByUsername('admin');
    if (!adminUser) {
      console.log('🗝️ Admin account not found. Creating default admin...');
      await createUser('admin', 'admin123');
      console.log('🗝️ Default admin created: Username "admin" / Password "admin123"');
    }
  } catch (error) {
    console.error('Error seeding admin user:', error);
  }
};

// Root status
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    db: getDBStatus()
  });
});

// AUTHENTICATION
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const user = await findUserByUsername(username);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await comparePasswords(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      user: {
        id: user._id,
        username: user.username
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error during login', error: err.message });
  }
});

app.get('/api/auth/verify', verifyAdmin, (req, res) => {
  res.json({ valid: true, user: req.admin });
});

// PRODUCTS API
app.get('/api/products', async (req, res) => {
  try {
    const { category, featured, search } = req.query;
    const filters = {};
    if (category) filters.category = category;
    if (featured) filters.featured = featured === 'true';
    if (search) filters.search = search;

    const list = await getProducts(filters);
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch product detail', error: err.message });
  }
});

app.post('/api/products', verifyAdmin, async (req, res) => {
  try {
    const newProduct = await createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create product', error: err.message });
  }
});

app.put('/api/products/:id', verifyAdmin, async (req, res) => {
  try {
    const updated = await updateProduct(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product', error: err.message });
  }
});

app.delete('/api/products/:id', verifyAdmin, async (req, res) => {
  try {
    const deleted = await deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: err.message });
  }
});

// LEADS API
app.get('/api/leads', verifyAdmin, async (req, res) => {
  try {
    const leads = await getLeads();
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch leads', error: err.message });
  }
});

app.post('/api/leads', async (req, res) => {
  try {
    const lead = await createLead(req.body);
    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit inquiry', error: err.message });
  }
});

app.put('/api/leads/:id', verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await updateLeadStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update lead status', error: err.message });
  }
});

// ANALYTICS API
app.get('/api/analytics', verifyAdmin, async (req, res) => {
  try {
    const stats = await getAnalyticsStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch analytics', error: err.message });
  }
});

// Serve frontend static assets in production
const clientBuildPath = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

// Start Server
const MONGODB_URI = process.env.MONGODB_URI;
connectDB(MONGODB_URI).then(() => {
  seedAdmin();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port http://localhost:${PORT}`);
  });
});

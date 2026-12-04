import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { connectDB } from '../config/db.js';

const MOCK_PRODUCTS = [
  { name: 'Fresh Tomato', slug: 'fresh-tomato', category: 'Vegetables', mandiItem: 'Tomato', basePricePaise: 2000, mrpPaise: 4000, unit: '1kg', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80' },
  { name: 'Potato', slug: 'potato', category: 'Vegetables', mandiItem: 'Potato', basePricePaise: 1500, mrpPaise: 3000, unit: '1kg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=300&q=80' },
  { name: 'Onion', slug: 'onion', category: 'Vegetables', mandiItem: 'Onion', basePricePaise: 2500, mrpPaise: 4500, unit: '1kg', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=300&q=80' },
  { name: 'Apple (Shimla)', slug: 'apple-shimla', category: 'Fruits', mandiItem: 'Apple', basePricePaise: 8000, mrpPaise: 12000, unit: '1kg', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?auto=format&fit=crop&w=300&q=80' },
  { name: 'Banana', slug: 'banana', category: 'Fruits', mandiItem: 'Banana', basePricePaise: 4000, mrpPaise: 6000, unit: '1 dozen', image: 'https://images.unsplash.com/photo-1571501679680-de32f1e7aad4?auto=format&fit=crop&w=300&q=80' },
  { name: 'Amul Milk', slug: 'amul-milk', category: 'Dairy', mandiItem: 'Milk', basePricePaise: 5600, mrpPaise: 5800, unit: '500ml', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=300&q=80' }
];

async function seed() {
  try {
    await connectDB();
    console.log('[seed] Clearing existing products...');
    await Product.deleteMany({});

    console.log('[seed] Inserting mock products...');
    const markupPct = Number(process.env.RETAIL_MARKUP_PCT) || 35;
    
    const docs = MOCK_PRODUCTS.map(p => ({
      ...p,
      retailPricePaise: Math.round(p.basePricePaise * (1 + markupPct / 100)),
      stock: 100,
      isActive: true,
      isFeatured: true
    }));

    await Product.insertMany(docs);
    console.log(`[seed] Successfully inserted ${docs.length} products.`);
  } catch (err) {
    console.error('[seed] Error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('[seed] Disconnected from DB.');
    process.exit(0);
  }
}

seed();
import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// GET /api/products (with search, filter, pagination)
router.get('/', async (req, res, next) => {
  try {
    const { category, search, limit = 20, page = 1 } = req.query;
    const query = { isActive: true };
    
    if (category) query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };

    const products = await Product.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    res.json({ 
      success: true, 
      data: products, 
      total, 
      page: Number(page), 
      pages: Math.ceil(total / limit) 
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:slug (Single product detail)
router.get('/:slug', async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

export default router;
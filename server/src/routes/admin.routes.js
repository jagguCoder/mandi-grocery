import express from 'express';
import Product from '../models/Product.js';
import MandiPrice from '../models/MandiPrice.js';

const router = express.Router();

// GET /api/admin/stats (Dashboard counters)
router.get('/stats', async (req, res, next) => {
  try {
    const productCount = await Product.countDocuments();
    const mandiCount = await MandiPrice.countDocuments();
    
    res.json({
      success: true,
      data: {
        totalProducts: productCount,
        totalMandiRecords: mandiCount,
        serverTime: new Date().toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
import express from 'express';
import MandiPrice from '../models/MandiPrice.js';
import { fetchAndUpsertMandiPrices } from '../services/agmarknet.js';

const router = express.Router();

// GET /api/mandi (List latest mandi prices)
router.get('/', async (req, res, next) => {
  try {
    const { commodity, state, district } = req.query;
    const query = {};
    if (commodity) query.commodity = commodity;
    if (state) query.state = state;
    if (district) query.district = district;

    const prices = await MandiPrice.find(query)
      .sort({ fetchedAt: -1 })
      .limit(50);

    res.json({ success: true, data: prices });
  } catch (err) {
    next(err);
  }
});

// POST /api/mandi/refresh (Admin action to manually sync)
router.post('/refresh', async (req, res, next) => {
  try {
    const result = await fetchAndUpsertMandiPrices();
    res.json({ success: true, data: result, message: 'Mandi prices updated' });
  } catch (err) {
    next(err);
  }
});

export default router;
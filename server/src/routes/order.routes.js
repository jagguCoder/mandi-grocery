import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { items, totalAmount, paymentMethod, deliveryAddress } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, error: 'Cart is empty' });
    }
    const newOrder = new Order({ items, totalAmount, paymentMethod, deliveryAddress });
    await newOrder.save();
    res.status(201).json({ success: true, message: 'Order placed', orderId: newOrder._id });
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
});

export default router;

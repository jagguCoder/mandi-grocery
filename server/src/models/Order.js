import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
      },
    ],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['upi', 'cod'], default: 'upi' },
    status: { 
      type: String, 
      enum: ['pending', 'packed', 'out-for-delivery', 'delivered'], 
      default: 'pending' 
    },
    deliveryAddress: {
      label: { type: String, default: 'Home' },
      addressLine: { type: String, required: true },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: 'text' },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: String,
    category: { type: String, required: true, index: true },
    image: { type: String, default: '/placeholder.svg' },
    unit: { type: String, default: '500g' },
    mandiItem: { type: String, required: true, index: true },
    mandiState: { type: String, default: process.env.DEFAULT_STATE },
    mandiDistrict: { type: String, default: process.env.DEFAULT_DISTRICT },
    basePricePaise: { type: Number, required: true },
    retailPricePaise: { type: Number, required: true },
    mrpPaise: { type: Number },
    stock: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true, index: true },
    isFeatured: { type: Boolean, default: false },
    tags: [String],
  },
  { timestamps: true }
);

productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ name: 'text', tags: 'text' });

productSchema.virtual('discountPct').get(function () {
  if (!this.mrpPaise || !this.retailPricePaise) return 0;
  return Math.max(0, Math.round(((this.mrpPaise - this.retailPricePaise) / this.mrpPaise) * 100));
});

export default mongoose.model('Product', productSchema);
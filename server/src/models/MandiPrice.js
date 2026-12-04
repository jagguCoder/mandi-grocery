import mongoose from 'mongoose';

const mandiPriceSchema = new mongoose.Schema(
  {
    state: { type: String, required: true, index: true },
    district: { type: String, required: true, index: true },
    market: { type: String, required: true },
    commodity: { type: String, required: true, index: true },
    variety: String,
    grade: String,
    arrivalDate: { type: String, required: true, index: true },
    minPricePaise: Number,
    maxPricePaise: Number,
    modalPricePaise: { type: Number, required: true },
    unit: { type: String, default: 'quintal' },
    fetchedAt: { type: Date, default: Date.now, index: true },
    source: { type: String, default: 'agmarknet' },
  },
  { timestamps: true }
);

mandiPriceSchema.index(
  { commodity: 1, state: 1, district: 1, arrivalDate: 1 },
  { unique: true }
);

mandiPriceSchema.index({ commodity: 1, fetchedAt: -1 });

export default mongoose.model('MandiPrice', mandiPriceSchema);
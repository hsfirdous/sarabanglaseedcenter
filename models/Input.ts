import mongoose from 'mongoose';

const InputSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['Fertilizer', 'Seed', 'Pesticide'], required: true },
  price: { type: Number, required: true },
  unit: { type: String, default: 'kg' },
  stock: { type: Number, required: true },
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bulkPricing: [
    {
      minQuantity: { type: Number },
      discountPercent: { type: Number },
    },
  ],
  image: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Input || mongoose.model('Input', InputSchema);

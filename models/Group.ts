import mongoose from 'mongoose';

const GroupSchema = new mongoose.Schema({
  productType: { type: String, required: true },
  goalQuantity: { type: Number, required: true },
  currentQuantity: { type: Number, default: 0 },
  unit: { type: String, default: 'kg' },
  status: { type: String, enum: ['COLLECTING', 'READY', 'SOLD'], default: 'COLLECTING' },
  members: [
    {
      farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      quantity: { type: Number },
    },
  ],
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Group || mongoose.model('Group', GroupSchema);

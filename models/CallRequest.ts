import mongoose from 'mongoose';

const CallRequestSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  phone: { type: String, required: true },
  type: { type: String, enum: ['SELL_VIA_CALL', 'CALLBACK_REQUEST'], required: true },
  status: { type: String, enum: ['PENDING', 'ASSIGNED', 'COMPLETED'], default: 'PENDING' },
  assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.CallRequest || mongoose.model('CallRequest', CallRequestSchema);

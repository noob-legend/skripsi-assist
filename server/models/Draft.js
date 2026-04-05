// server/models/Draft.js
import mongoose from 'mongoose';

const DraftSchema = new mongoose.Schema({
  // Untuk MVP, tidak perlu user dulu (tanpa auth)
  sessionId: {
    type: String,
    required: true,
  },
  keyword: {
    type: String,
    required: true,
  },
  topic: {
    type: String,
  },
  additionalInfo: {
    type: String,
  },
  content: {
    bab1: { type: String },
    bab2: { type: String },
    bab3: { type: String },
  },
  articles: {
    type: Array,
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Draft', DraftSchema);
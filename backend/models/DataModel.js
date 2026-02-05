import mongoose from 'mongoose';

const dataSchema = new mongoose.Schema({
  end_year: Number,
  intensity: Number,
  sector: String,
  topic: String,
  insight: String,
  swot: String,
  region: String,
  startYear: Number,
  pestle: String,
  source: String,
  url: String,
  impact: String,
  added: String,
  published: String,
  country: String,
  relevance: Number,
  likelihood: Number,
  city: String
}, { timestamps: true });

export default mongoose.model('Data', dataSchema);

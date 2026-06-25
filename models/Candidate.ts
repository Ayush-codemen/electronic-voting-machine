import mongoose, { Schema, Document } from 'mongoose';

export interface ICandidate extends Document {
  name: string;
  partyId: string;
  electionId: string;
  symbol: string;
  manifesto: string;
  education: string;
  criminalCases: number;
  assets: number;
  age: number;
  experience: number;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

const candidateSchema = new Schema<ICandidate>(
  {
    name: { type: String, required: true, trim: true },
    partyId: { type: String, required: true },
    electionId: { type: String, required: true },
    symbol: { type: String, required: true },
    manifesto: { type: String, required: true },
    education: { type: String, required: true },
    criminalCases: { type: Number, default: 0, min: 0 },
    assets: { type: Number, default: 0, min: 0 },
    age: { type: Number, required: true, min: 18 },
    experience: { type: Number, default: 0, min: 0 },
    image: { type: String },
  },
  { timestamps: true }
);

candidateSchema.index({ partyId: 1 });
candidateSchema.index({ electionId: 1 });

const Candidate = mongoose.models.Candidate || mongoose.model<ICandidate>('Candidate', candidateSchema);

export default Candidate;

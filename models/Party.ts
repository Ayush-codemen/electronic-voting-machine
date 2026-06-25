import mongoose, { Schema, Document } from 'mongoose';

export interface IParty extends Document {
  name: string;
  symbol: string;
  symbolImage?: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

const partySchema = new Schema<IParty>(
  {
    name: { type: String, required: true, trim: true, unique: true },
    symbol: { type: String, required: true, trim: true },
    symbolImage: { type: String },
    color: { type: String, required: true, match: /^#[0-9A-Fa-f]{6}$/ },
  },
  { timestamps: true }
);

partySchema.index({ name: 1 });

const Party = mongoose.models.Party || mongoose.model<IParty>('Party', partySchema);

export default Party;

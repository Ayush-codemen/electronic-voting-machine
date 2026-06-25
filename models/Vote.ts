import mongoose, { Schema, Document } from 'mongoose';

export interface IVote extends Document {
  voterIdHash: string;
  candidateId: string;
  electionId: string;
  receiptId: string;
  timestamp: Date;
  createdAt: Date;
}

const voteSchema = new Schema<IVote>(
  {
    voterIdHash: { type: String, required: true },
    candidateId: { type: String, required: true },
    electionId: { type: String, required: true },
    receiptId: { type: String, required: true, unique: true, sparse: true },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Compound index to ensure one vote per voter per election
voteSchema.index({ voterIdHash: 1, electionId: 1 }, { unique: true });
voteSchema.index({ electionId: 1 });
voteSchema.index({ candidateId: 1 });
voteSchema.index({ receiptId: 1 });

const Vote = mongoose.models.Vote || mongoose.model<IVote>('Vote', voteSchema);

export default Vote;

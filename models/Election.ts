import mongoose, { Schema, Document } from 'mongoose';

export interface IElection extends Document {
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  status: 'draft' | 'upcoming' | 'active' | 'ended';
  totalVotes: number;
  invalidVotes: number;
  createdAt: Date;
  updatedAt: Date;
}

const electionSchema = new Schema<IElection>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: { 
      type: String, 
      enum: ['draft', 'upcoming', 'active', 'ended'],
      default: 'draft'
    },
    totalVotes: { type: Number, default: 0, min: 0 },
    invalidVotes: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

// Validate endTime is after startTime
electionSchema.pre('save', function (next) {
  if (this.endTime <= this.startTime) {
    next(new Error('End time must be after start time'));
  }
  next();
});

electionSchema.index({ status: 1 });
electionSchema.index({ startTime: 1 });

const Election = mongoose.models.Election || mongoose.model<IElection>('Election', electionSchema);

export default Election;

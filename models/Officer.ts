import mongoose, { Schema, Document } from 'mongoose';

export interface IOfficer extends Document {
  name: string;
  email: string;
  password: string;
  electionId: string;
  status: 'active' | 'inactive';
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const officerSchema = new Schema<IOfficer>(
  {
    name: { type: String, required: true, trim: true },
    email: { 
      type: String, 
      required: true, 
      unique: true,
      lowercase: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    },
    password: { type: String, required: true },
    electionId: { type: String, required: true },
    status: { 
      type: String, 
      enum: ['active', 'inactive'],
      default: 'active'
    },
    lastLogin: { type: Date },
  },
  { timestamps: true }
);

officerSchema.index({ email: 1 });
officerSchema.index({ electionId: 1 });

const Officer = mongoose.models.Officer || mongoose.model<IOfficer>('Officer', officerSchema);

export default Officer;

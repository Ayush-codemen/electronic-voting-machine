import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  fathersName: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  aadhaarNumber: string;
  voterId: string;
  phone: string;
  email: string;
  address: string;
  profilePhoto?: string;
  password: string;
  status: 'pending' | 'approved' | 'rejected' | 'voted';
  lastVotedElectionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    fathersName: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    aadhaarNumber: { 
      type: String, 
      required: true, 
      unique: true, 
      sparse: true,
      match: /^[0-9]{12}$/
    },
    voterId: { 
      type: String, 
      required: true, 
      unique: true, 
      sparse: true 
    },
    phone: { 
      type: String, 
      required: true,
      match: /^[0-9]{10}$/
    },
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      sparse: true,
      lowercase: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    },
    address: { type: String, required: true },
    profilePhoto: { type: String },
    password: { type: String, required: true },
    status: { 
      type: String, 
      enum: ['pending', 'approved', 'rejected', 'voted'],
      default: 'pending'
    },
    lastVotedElectionId: { type: String },
  },
  { timestamps: true }
);

// Indexes for performance
userSchema.index({ aadhaarNumber: 1 });
userSchema.index({ voterId: 1 });
userSchema.index({ email: 1 });
userSchema.index({ status: 1 });

const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;

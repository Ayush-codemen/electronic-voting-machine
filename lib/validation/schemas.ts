import { z } from 'zod';

// Auth Schemas
export const adminLoginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const officerLoginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const voterLoginSchema = z.object({
  voterId: z.string().min(1, 'Voter ID is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const voterRegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  fathersName: z.string().min(2, "Father's name must be at least 2 characters"),
  dateOfBirth: z.string().refine((date) => !isNaN(Date.parse(date)), 'Invalid date'),
  gender: z.enum(['male', 'female', 'other']),
  aadhaarNumber: z.string().regex(/^[0-9]{12}$/, 'Aadhaar must be 12 digits'),
  voterId: z.string().min(1, 'Voter ID is required'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Phone must be 10 digits'),
  email: z.string().email('Invalid email'),
  address: z.string().min(5, 'Address is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Election Schemas
export const createElectionSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  startTime: z.string().refine((date) => !isNaN(Date.parse(date)), 'Invalid start time'),
  endTime: z.string().refine((date) => !isNaN(Date.parse(date)), 'Invalid end time'),
});

// Party Schemas
export const createPartySchema = z.object({
  name: z.string().min(2, 'Party name must be at least 2 characters'),
  symbol: z.string().min(1, 'Symbol is required'),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color code'),
});

// Candidate Schemas
export const createCandidateSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  partyId: z.string().min(1, 'Party is required'),
  electionId: z.string().min(1, 'Election is required'),
  symbol: z.string().min(1, 'Symbol is required'),
  manifesto: z.string().min(10, 'Manifesto must be at least 10 characters'),
  education: z.string().min(1, 'Education is required'),
  criminalCases: z.number().min(0, 'Criminal cases cannot be negative'),
  assets: z.number().min(0, 'Assets cannot be negative'),
  age: z.number().min(18, 'Age must be at least 18'),
  experience: z.number().min(0, 'Experience cannot be negative'),
});

// Vote Schema
export const castVoteSchema = z.object({
  candidateId: z.string().min(1, 'Candidate is required'),
  electionId: z.string().min(1, 'Election is required'),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
export type OfficerLoginInput = z.infer<typeof officerLoginSchema>;
export type VoterLoginInput = z.infer<typeof voterLoginSchema>;
export type VoterRegisterInput = z.infer<typeof voterRegisterSchema>;
export type CreateElectionInput = z.infer<typeof createElectionSchema>;
export type CreatePartyInput = z.infer<typeof createPartySchema>;
export type CreateCandidateInput = z.infer<typeof createCandidateSchema>;
export type CastVoteInput = z.infer<typeof castVoteSchema>;

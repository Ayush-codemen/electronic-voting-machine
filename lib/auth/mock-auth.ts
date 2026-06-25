/**
 * Mock Authentication for Development
 * This file provides mock authentication when MongoDB is not available
 * Remove or disable this in production
 */

import { hashPassword } from './password';

export interface MockUser {
  id: string;
  email: string;
  name: string;
  password: string;
  role: 'admin' | 'officer' | 'voter';
}

// Mock users - use these credentials to test during development
const mockUsers: MockUser[] = [
  {
    id: 'admin-001',
    email: 'admin@example.com',
    name: 'Admin User',
    password: 'admin123', // Will be hashed
    role: 'admin',
  },
  {
    id: 'officer-001',
    email: 'officer@example.com',
    name: 'Officer User',
    password: 'officer123',
    role: 'officer',
  },
  {
    id: 'voter-001',
    email: 'voter@example.com',
    name: 'Voter User',
    password: 'voter123',
    role: 'voter',
  },
];

// Initialize with hashed passwords (simple hash for demo - use bcrypt in production)
const hashedMockUsers: MockUser[] = mockUsers.map((user) => ({
  ...user,
  password: user.password, // For mock, we'll do simple comparison
}));

export function getMockUser(email: string): MockUser | undefined {
  return hashedMockUsers.find((u) => u.email === email);
}

export function compareMockPassword(inputPassword: string, storedPassword: string): boolean {
  // For development/mock only - simple string comparison
  // In production, always use bcrypt or similar
  return inputPassword === storedPassword;
}

export function getAllMockUsers(): MockUser[] {
  return hashedMockUsers;
}

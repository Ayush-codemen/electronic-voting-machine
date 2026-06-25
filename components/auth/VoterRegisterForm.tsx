'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';

interface VoterRegisterData {
  name: string;
  fathersName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  aadhaarNumber: string;
  voterId: string;
  phone: string;
  email: string;
  address: string;
  password: string;
  confirmPassword: string;
}

export default function VoterRegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<VoterRegisterData>();

  const password = watch('password');

  const onSubmit = async (data: VoterRegisterData) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/voter-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          fathersName: data.fathersName,
          dateOfBirth: data.dateOfBirth,
          gender: data.gender,
          aadhaarNumber: data.aadhaarNumber,
          voterId: data.voterId,
          phone: data.phone,
          email: data.email,
          address: data.address,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Registration failed');
      }

      toast.success('Registration successful! Please wait for admin approval.');
      router.push('/voter-login');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="bg-card dark:bg-card rounded-xl shadow-2xl p-8 border border-border/50">
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">🗳️</div>
          <h1 className="text-3xl font-bold text-foreground">Voter Registration</h1>
          <p className="text-muted-foreground mt-2">Create your account to participate in elections</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                {...register('name', { required: 'Name is required' })}
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.name && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.name.message}</p>}
            </div>

            {/* Father's Name */}
            <div>
              <label htmlFor="fathersName" className="block text-sm font-semibold text-foreground mb-2">
                Father&apos;s Name *
              </label>
              <input
                type="text"
                id="fathersName"
                {...register('fathersName', { required: "Father's name is required" })}
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.fathersName && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.fathersName.message}</p>}
            </div>

            {/* Date of Birth */}
            <div>
              <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-foreground mb-2">
                Date of Birth *
              </label>
              <input
                type="date"
                id="dateOfBirth"
                {...register('dateOfBirth', { required: 'Date of birth is required' })}
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.dateOfBirth && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.dateOfBirth.message}</p>}
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-sm font-semibold text-foreground mb-2">
                Gender *
              </label>
              <select
                id="gender"
                {...register('gender', { required: 'Gender is required' })}
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground transition"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.gender.message}</p>}
            </div>

            {/* Aadhaar Number */}
            <div>
              <label htmlFor="aadhaarNumber" className="block text-sm font-semibold text-foreground mb-2">
                Aadhaar Number *
              </label>
              <input
                type="text"
                id="aadhaarNumber"
                {...register('aadhaarNumber', { required: 'Aadhaar is required', pattern: { value: /^[0-9]{12}$/, message: 'Must be 12 digits' } })}
                placeholder="12-digit Aadhaar"
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.aadhaarNumber && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.aadhaarNumber.message}</p>}
            </div>

            {/* Voter ID */}
            <div>
              <label htmlFor="voterId" className="block text-sm font-semibold text-foreground mb-2">
                Voter ID *
              </label>
              <input
                type="text"
                id="voterId"
                {...register('voterId', { required: 'Voter ID is required' })}
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.voterId && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.voterId.message}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                {...register('phone', { required: 'Phone is required', pattern: { value: /^[0-9]{10}$/, message: 'Must be 10 digits' } })}
                placeholder="10-digit phone"
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.phone && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.phone.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.email && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.email.message}</p>}
            </div>
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-semibold text-foreground mb-2">
              Address *
            </label>
            <textarea
              id="address"
              {...register('address', { required: 'Address is required' })}
              rows={3}
              className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition resize-none"
            />
            {errors.address && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.address.message}</p>}
          </div>

          {/* Password */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-foreground mb-2">
                Password *
              </label>
              <input
                type="password"
                id="password"
                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
                autoComplete="new-password"
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {errors.password && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-foreground mb-2">
                Confirm Password *
              </label>
              <input
                type="password"
                id="confirmPassword"
                {...register('confirmPassword', { required: 'Confirm password is required' })}
                autoComplete="new-password"
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary bg-card text-foreground placeholder-muted-foreground transition"
              />
              {password && watch('confirmPassword') && password !== watch('confirmPassword') && (
                <p className="text-red-600 dark:text-red-400 text-sm mt-1">Passwords do not match</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-lg font-semibold bg-purple-600 hover:bg-purple-700 text-white transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            Already have an account?{' '}
            <Link href="/voter-login" className="font-semibold text-secondary hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

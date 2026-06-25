'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface LoginFormProps {
  type: 'admin' | 'officer' | 'voter';
  onSubmit: (email: string, password: string) => Promise<void>;
}

export default function LoginForm({ type, onSubmit }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const isVoterLogin = type === 'voter';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;

      await onSubmit(email, password);

      toast.success('Login successful!');
      const dashboardUrl = type === 'admin' ? '/admin/dashboard' : type === 'officer' ? '/officer/dashboard' : '/voter/dashboard';
      router.push(dashboardUrl);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6">
      <div className="bg-card dark:bg-card rounded-xl shadow-2xl p-8 border border-border/50">
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">
            {type === 'admin' ? '👨‍💼' : type === 'officer' ? '👮' : '🗳️'}
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            {type === 'admin' ? 'Admin' : type === 'officer' ? 'Officer' : 'Voter'} Portal
          </h1>
          <p className="text-muted-foreground mt-2">Sign in to your account</p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
              {isVoterLogin ? 'Voter ID' : 'Email Address'}
            </label>
            <input
              type={isVoterLogin ? 'text' : 'email'}
              id="email"
              name="email"
              required
              placeholder={isVoterLogin ? 'Enter your voter ID' : 'Enter your email'}
              className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary bg-card text-foreground placeholder-muted-foreground transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-foreground mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary bg-card text-foreground placeholder-muted-foreground transition"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition transform hover:scale-105 ${
              type === 'admin'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : type === 'officer'
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-purple-600 hover:bg-purple-700 text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {isVoterLogin && (
          <div className="mt-6 text-center">
            <p className="text-muted-foreground text-sm">
              Don&apos;t have an account?{' '}
              <Link href="/voter/register" className="font-semibold text-purple-600 dark:text-purple-400 hover:underline">
                Register here
              </Link>
            </p>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-center text-xs text-muted-foreground mb-4 uppercase tracking-wide font-semibold">
            Or login as another role
          </p>
          <div className="grid grid-cols-3 gap-2">
            {type !== 'admin' && (
              <Link
                href="/admin-login"
                className="px-3 py-2.5 text-center text-xs font-semibold bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg text-blue-700 dark:text-blue-300 transition"
              >
                Admin
              </Link>
            )}
            {type !== 'officer' && (
              <Link
                href="/officer-login"
                className="px-3 py-2.5 text-center text-xs font-semibold bg-green-50 dark:bg-green-950 hover:bg-green-100 dark:hover:bg-green-900 rounded-lg text-green-700 dark:text-green-300 transition"
              >
                Officer
              </Link>
            )}
            {type !== 'voter' && (
              <Link
                href="/voter-login"
                className="px-3 py-2.5 text-center text-xs font-semibold bg-purple-50 dark:bg-purple-950 hover:bg-purple-100 dark:hover:bg-purple-900 rounded-lg text-purple-700 dark:text-purple-300 transition"
              >
                Voter
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

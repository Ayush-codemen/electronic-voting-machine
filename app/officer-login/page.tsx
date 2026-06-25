'use client';

import LoginForm from '@/components/auth/LoginForm';

async function handleOfficerLogin(email: string, password: string) {
  try {
    const response = await fetch('/api/auth/officer-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Server error: Invalid response format');
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    // Store tokens in localStorage
    if (data.data?.token) {
      localStorage.setItem('auth_token', data.data.token);
      localStorage.setItem('refresh_token', data.data.refreshToken);
    }

    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Login failed. Please try again.');
  }
}

export default function OfficerLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-emerald-400 to-teal-600 dark:from-slate-950 dark:via-green-900 dark:to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 -left-40 w-80 h-80 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 -right-40 w-80 h-80 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      
      <div className="w-full relative z-10">
        <LoginForm
          type="officer"
          onSubmit={handleOfficerLogin}
        />
      </div>
    </div>
  );
}

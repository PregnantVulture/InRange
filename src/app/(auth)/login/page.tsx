'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password: password.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      router.push('/dashboard');
    } catch (err) {
      setError('Something went wrong. Please check your connection and try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#E2D9C8] dark:bg-[#090D16] text-[#090D16] dark:text-white px-4 py-12 transition-colors duration-300">
      {/* Top Right Theme Toggle */}
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <div className="max-w-md w-full space-y-8 bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-xl border border-[#d6cbb6] dark:border-[#1F2937]">
        <div>
          <div className="w-12 h-12 bg-[#090D16] dark:bg-[#60A5FA] rounded-2xl flex items-center justify-center text-white dark:text-gray-900 font-extrabold text-2xl mx-auto mb-4 shadow-sm">
            I
          </div>
          <h1 className="text-2xl font-extrabold text-center text-gray-900 dark:text-white tracking-tight">
            Welcome Back to InRange
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
            Log in to continue your metabolic health journey.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-300 p-3.5 rounded-xl text-xs font-bold border border-red-200 dark:border-red-800">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-4 py-3 text-gray-900 dark:text-white font-medium bg-[#fcfaf5] dark:bg-zinc-900 border border-[#d6cbb6] dark:border-zinc-700 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full px-4 py-3 pr-12 text-gray-900 dark:text-white font-medium bg-[#fcfaf5] dark:bg-zinc-900 border border-[#d6cbb6] dark:border-zinc-700 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-3.5 flex items-center text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white cursor-pointer text-xs font-semibold"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 font-bold rounded-xl shadow-md hover:opacity-90 transition disabled:opacity-50 text-sm cursor-pointer"
          >
            {loading ? 'Logging in...' : 'Log in to InRange'}
          </button>

          <p className="text-center text-xs text-gray-600 dark:text-gray-400">
            Don't have an account?{' '}
            <Link href="/signup" className="text-blue-600 dark:text-[#60A5FA] hover:underline font-bold">
              Sign up free
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

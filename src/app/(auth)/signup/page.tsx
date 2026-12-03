'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (e.target.name === 'email') {
      val = val.trim().toLowerCase();
    }
    setFormData({ ...formData, [e.target.name]: val });
  };

  const hasMinLength = formData.password.trim().length >= 8;
  const hasUpper = /[A-Z]/.test(formData.password);
  const hasLower = /[a-z]/.test(formData.password);
  const hasNumber = /[0-9]/.test(formData.password);
  const isPasswordValid = hasMinLength && hasUpper && hasLower && hasNumber;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPassword = formData.password.trim();
    const cleanConfirm = formData.confirmPassword.trim();

    if (!isPasswordValid) {
      setError('Password must be at least 8 characters with uppercase, lowercase, and a number.');
      return;
    }

    if (cleanPassword !== cleanConfirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim().toLowerCase(),
          password: cleanPassword,
          phone: formData.phone ? formData.phone.trim() : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Signup failed');
        setLoading(false);
        return;
      }

      router.push('/onboarding');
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
            Create Your InRange Account
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
            Start proactive diabetes and metabolic management today.
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-300 p-3.5 rounded-xl text-xs font-bold border border-red-200 dark:border-red-800">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={formData.email}
                onChange={handleChange}
                className="block w-full px-4 py-3 text-gray-900 dark:text-white font-medium bg-[#fcfaf5] dark:bg-zinc-900 border border-[#d6cbb6] dark:border-zinc-700 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                Phone Number <span className="text-gray-400">(Optional)</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="block w-full px-4 py-3 text-gray-900 dark:text-white font-medium bg-[#fcfaf5] dark:bg-zinc-900 border border-[#d6cbb6] dark:border-zinc-700 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="+91 98765 43210"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 pr-12 text-gray-900 dark:text-white font-medium bg-[#fcfaf5] dark:bg-zinc-900 border border-[#d6cbb6] dark:border-zinc-700 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Min 8 chars, 1 upper, 1 number"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-3.5 flex items-center text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white cursor-pointer text-xs font-semibold"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <p className={`mt-1 text-xs font-medium ${hasMinLength && hasUpper && hasNumber ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}>
                {hasMinLength && hasUpper && hasNumber ? 'Password criteria met' : 'Min 8 characters, including 1 uppercase letter and 1 number.'}
              </p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 pr-12 text-gray-900 dark:text-white font-medium bg-[#fcfaf5] dark:bg-zinc-900 border border-[#d6cbb6] dark:border-zinc-700 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 px-3.5 flex items-center text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white cursor-pointer text-xs font-semibold"
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 font-bold rounded-xl shadow-md hover:opacity-90 transition disabled:opacity-50 text-sm cursor-pointer"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>

          <p className="text-center text-xs text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 dark:text-[#60A5FA] hover:underline font-bold">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

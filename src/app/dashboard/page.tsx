'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

interface User {
  id: number;
  email: string;
  phone: string | null;
}

interface Profile {
  full_name: string | null;
  diabetes_type: string | null;
}

interface GlucoseLog {
  id: number;
  value_mg_dl: number;
  reading_type: string;
  logged_at: string;
}

interface GlucoseStats {
  total_readings: number;
  avg_glucose: number;
  max_glucose: number;
  min_glucose: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [glucoseLogs, setGlucoseLogs] = useState<GlucoseLog[]>([]);
  const [glucoseStats, setGlucoseStats] = useState<GlucoseStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
    fetchGlucoseData();
  }, []);

  const fetchUserData = async () => {
    try {
      const [userRes, profileRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/profile'),
      ]);

      if (!userRes.ok) {
        router.push('/login');
        return;
      }

      const userData = await userRes.json();
      setUser(userData.user);

      if (profileRes.ok) {
        const profileData = await profileRes.json();
        setProfile(profileData.profile);
      }
    } catch (err) {
      console.error('Error fetching user data:', err);
    }
  };

  const fetchGlucoseData = async () => {
    try {
      const response = await fetch('/api/glucose?limit=7');
      if (response.ok) {
        const data = await response.json();
        setGlucoseLogs(data.logs);
        setGlucoseStats(data.stats);
      }
    } catch (err) {
      console.error('Error fetching glucose data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getGlucoseStatus = (value: number) => {
    if (value < 70) return { label: 'Low', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    if (value <= 140) return { label: 'Normal', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (value <= 180) return { label: 'Elevated', color: 'text-orange-700 bg-orange-50 border-orange-200' };
    return { label: 'High', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-900 font-semibold text-lg">Loading your health overview...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#090D16] text-gray-900 dark:text-white transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-[#111827] shadow-sm border-b border-gray-100 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-extrabold text-blue-600 dark:text-[#60A5FA] tracking-tight">InRange</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 hidden sm:inline">
              {user?.email}
            </span>
            <ThemeToggle />
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl transition"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Greeting Banner */}
        <div className="mb-10 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
          <h2 className="text-3xl font-bold mb-2">
            {getGreeting()}, {profile?.full_name || 'Friend'}
          </h2>
          <p className="text-blue-100 text-lg">
            {profile?.diabetes_type ? `Managing ${profile.diabetes_type.toUpperCase()}` : 'Staying on top of your metabolic health today.'}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Link
            href="/log/glucose"
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition group"
          >
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
              +
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">Log Glucose</h3>
            <p className="text-sm text-gray-600">Record your blood sugar readings</p>
          </Link>

          <Link
            href="/log/meal"
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition group"
          >
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-emerald-600 group-hover:text-white transition">
              +
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">Log Meal</h3>
            <p className="text-sm text-gray-600">Track Indian meals & carbs</p>
          </Link>

          <Link
            href="/medications"
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition group"
          >
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-indigo-600 group-hover:text-white transition">
              +
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">Medications</h3>
            <p className="text-sm text-gray-600">Manage medicines & reminders</p>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Total Readings</p>
            <p className="text-3xl font-extrabold text-gray-900">
              {glucoseStats?.total_readings || 0}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Average Glucose</p>
            <p className="text-3xl font-extrabold text-gray-900">
              {glucoseStats?.avg_glucose?.toFixed(0) || '--'} <span className="text-sm font-normal text-gray-500">mg/dL</span>
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Highest Reading</p>
            <p className="text-3xl font-extrabold text-gray-900">
              {glucoseStats?.max_glucose?.toFixed(0) || '--'} <span className="text-sm font-normal text-gray-500">mg/dL</span>
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Lowest Reading</p>
            <p className="text-3xl font-extrabold text-gray-900">
              {glucoseStats?.min_glucose?.toFixed(0) || '--'} <span className="text-sm font-normal text-gray-500">mg/dL</span>
            </p>
          </div>
        </div>

        {/* Recent Glucose Readings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-lg">Recent Glucose Readings</h3>
            <Link href="/log/glucose" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
              + Add New Reading
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {glucoseLogs.length === 0 ? (
              <div className="px-6 py-12 text-center text-gray-500">
                <p className="font-medium mb-2">No glucose readings recorded yet.</p>
                <Link href="/log/glucose" className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition shadow-sm">
                  Log your first reading
                </Link>
              </div>
            ) : (
              glucoseLogs.map((log) => {
                const status = getGlucoseStatus(log.value_mg_dl);
                return (
                  <div key={log.id} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50/50 transition">
                    <div>
                      <p className="text-xl font-extrabold text-gray-900">
                        {log.value_mg_dl} <span className="text-sm font-normal text-gray-500">mg/dL</span>
                      </p>
                      <p className="text-xs font-medium text-gray-500 mt-0.5">
                        {log.reading_type} • {new Date(log.logged_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${status.color}`}>
                      {status.label}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LogGlucosePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    value_mg_dl: '',
    reading_type: 'Morning Fasting (Empty Stomach)',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/glucose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          value_mg_dl: parseFloat(formData.value_mg_dl),
          reading_type: formData.reading_type,
          notes: formData.notes || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to log glucose');
        return;
      }

      setSuccess(true);
      setFormData({
        value_mg_dl: '',
        reading_type: 'Morning Fasting (Empty Stomach)',
        notes: '',
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Log Glucose</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {success && (
          <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-md text-sm font-medium">
            Glucose reading logged successfully.
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 mb-6">
            Record your blood glucose reading. Normal fasting range is 70-100 mg/dL.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Glucose Value <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  name="value_mg_dl"
                  value={formData.value_mg_dl}
                  onChange={handleChange}
                  required
                  step="1"
                  min="20"
                  max="600"
                  className="flex-1 px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 120"
                />
                <span className="text-gray-700 font-medium">mg/dL</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reading Type
              </label>
              <select
                name="reading_type"
                value={formData.reading_type}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-white text-gray-900 font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Morning Fasting (Empty Stomach)" className="text-gray-900">Morning Fasting (Empty Stomach)</option>
                <option value="Before Meal" className="text-gray-900">Before Meal</option>
                <option value="After Meal (2 Hours Post)" className="text-gray-900">After Meal (2 Hours Post)</option>
                <option value="Bedtime" className="text-gray-900">Bedtime</option>
                <option value="Random Check" className="text-gray-900">Random Check</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes <span className="text-gray-500">(optional)</span>
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Any context? e.g., 'Before breakfast'"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !formData.value_mg_dl}
              className="w-full py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : 'Save Reading'}
            </button>
          </form>
        </div>

        {/* Quick Reference */}
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Reference</h3>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Low (Hypoglycemia):</span>
              <span className="text-yellow-600 font-medium">&lt; 70 mg/dL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Normal Fasting:</span>
              <span className="text-green-600 font-medium">70-100 mg/dL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Post-meal Target:</span>
              <span className="text-green-600 font-medium">&lt; 140 mg/dL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Elevated:</span>
              <span className="text-orange-600 font-medium">140-180 mg/dL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">High:</span>
              <span className="text-red-600 font-medium">&gt; 180 mg/dL</span>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-3 text-xs text-gray-500">
            Tip: Discuss a testing schedule with your doctor to manage test strip usage and finger fatigue.
          </div>
        </div>
      </main>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AIScanMealPage() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSimulatedScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setResult({
        foodName: 'Aloo Paratha with Butter',
        estimatedCarbs: 38,
        calories: 320,
        protein: 6,
        confidence: '94%',
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/log/meal" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            &larr; Back to Meal Options
          </Link>
          <h1 className="text-xl font-bold text-gray-900">AI Smart Food Scan</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="text-sm font-bold text-blue-900 mb-1">Omniroute AI Integration Ready</h3>
            <p className="text-xs text-blue-700">
              Configured with AI endpoint. Ready to connect your Omniroute API URL and Key for instant food photo and nutrition label analysis.
            </p>
          </div>

          <h2 className="text-lg font-bold text-gray-900 mb-2">Upload Meal Photo or Package Nutrition Label</h2>
          <p className="text-sm text-gray-600 mb-6">
            Take 2-3 photos from different angles or snap a packaged food nutrition label to automatically estimate carbs, calories, and sugar.
          </p>

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 mb-6">
            <div className="text-4xl mb-3">📸</div>
            <p className="text-sm font-semibold text-gray-800 mb-1">Drag and drop your meal photos here</p>
            <p className="text-xs text-gray-500 mb-4">Supports JPG, PNG, WebP</p>
            <button
              onClick={handleSimulatedScan}
              disabled={scanning}
              className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {scanning ? 'Analyzing with AI...' : 'Simulate AI Scan'}
            </button>
          </div>

          {result && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <h3 className="font-bold text-emerald-900 text-lg mb-2">AI Analysis Result</h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-emerald-800">
                <div>
                  <p><span className="font-semibold">Detected Food:</span> {result.foodName}</p>
                  <p><span className="font-semibold">Confidence:</span> {result.confidence}</p>
                </div>
                <div>
                  <p><span className="font-semibold">Estimated Carbs:</span> {result.estimatedCarbs}g</p>
                  <p><span className="font-semibold">Calories:</span> {result.calories} kcal</p>
                </div>
              </div>
              <button
                onClick={() => alert('Meal saved successfully via AI scan!')}
                className="mt-4 w-full py-2 bg-emerald-600 text-white font-semibold text-sm rounded-lg hover:bg-emerald-700 transition"
              >
                Log This Meal
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

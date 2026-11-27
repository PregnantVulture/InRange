'use client';

import Link from 'next/link';

export default function MealChoicePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Choose Logging Method</h1>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-4 py-16 flex flex-col justify-center">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">How would you like to log your meal?</h2>
          <p className="text-gray-600 text-lg">Select manual entry or instant AI photo scanning.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto w-full">
          {/* Manual Entry Card */}
          <Link
            href="/log/meal/manual"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                ✍️
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Manual Entry</h3>
              <p className="text-gray-600 leading-relaxed">
                Traditional form-based logging. Select your meal type, choose from common Indian foods, or type your custom ingredients and carbs.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-gray-100 flex items-center text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
              Start Manual Entry &rarr;
            </div>
          </Link>

          {/* AI Scan Card */}
          <Link
            href="/log/meal/ai-scan"
            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:border-emerald-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                🤖
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">AI Smart Scan</h3>
              <p className="text-gray-600 leading-relaxed">
                Powered by advanced image AI. Snap photos of your plate or packaged nutrition labels to instantly estimate calories, macros, and sugar content.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-gray-100 flex items-center text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform">
              Try AI Scan &rarr;
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}

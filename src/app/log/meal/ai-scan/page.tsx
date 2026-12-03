'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

interface AIAnalysisResult {
  meal_title: string;
  foods: string[];
  estimated_carbs_g: number;
  calories: number;
  protein_g: number;
  fiber_g: number;
  glycemic_load: string;
  notes: string;
}

export default function AIScanMealPage() {
  const router = useRouter();
  const [images, setImages] = useState<{ file: File; preview: string }[]>([]);
  const [scanning, setScanning] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [mealType, setMealType] = useState('Lunch');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files).map(file => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages(prev => [...prev, ...newFiles]);
  };

  const removeImage = (index: number) => {
    setImages(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  };

  useEffect(() => {
    return () => {
      images.forEach(img => URL.revokeObjectURL(img.preview));
    };
  }, [images]);

  const handleStartAnalysis = async () => {
    if (images.length === 0) {
      alert('Please attach or take at least one photo first.');
      return;
    }

    setScanning(true);
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append('image', images[0].file);
      formData.append('meal_type', mealType);

      const res = await fetch('/api/meals/ai-scan', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI analysis failed');
      }

      setAnalysisResult(data.analysis);
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Failed to analyze meal image');
    } finally {
      setScanning(false);
    }
  };

  const handleSaveMeal = async () => {
    if (!analysisResult) return;
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('image', images[0].file);
      formData.append('meal_type', mealType);
      formData.append('save', 'true');

      const res = await fetch('/api/meals/ai-scan', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Failed to save meal log');

      setSaveSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 1200);
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Failed to save');
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E2D9C8] dark:bg-[#090D16] text-[#090D16] dark:text-white font-sans transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#d6cbb6] dark:border-[#1F2937] bg-[#E2D9C8]/90 dark:bg-[#090D16]/90 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/log/meal" className="text-[#090D16]/80 dark:text-gray-300 hover:text-black dark:hover:text-white text-sm font-semibold">
            &larr; Back to Meal Options
          </Link>
          <h1 className="text-lg font-extrabold tracking-tight">AI Smart Food Scan</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {!analysisResult ? (
          <div className="bg-white dark:bg-[#111827] rounded-3xl shadow-xl border border-[#d6cbb6] dark:border-[#1F2937] p-6 md:p-8 mb-6">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mb-2">Snap Your Meal or Thali</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
              Take a photo using your mobile camera or upload a picture. Our AI instantly estimates carbs, calories, and glycemic load for South Asian dishes.
            </p>

            {/* Meal Type Selection */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">Select Meal Time</label>
              <div className="grid grid-cols-4 gap-2">
                {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setMealType(type)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all ${
                      mealType === type
                        ? 'bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 shadow-md'
                        : 'bg-[#fcfaf5] dark:bg-zinc-800 text-gray-700 dark:text-gray-300 border border-[#d6cbb6] dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Hidden Inputs */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFilesSelected}
              accept="image/*"
              className="hidden"
            />
            <input
              type="file"
              ref={cameraInputRef}
              onChange={handleFilesSelected}
              accept="image/*"
              capture="environment"
              className="hidden"
            />

            {/* Camera / Upload Box */}
            <div className="border-2 border-dashed border-[#d6cbb6] dark:border-zinc-700 rounded-2xl p-8 text-center bg-[#fcfaf5] dark:bg-zinc-900 mb-6">
              <div className="text-4xl mb-3">📸</div>
              <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">Take or Upload Food Photo</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">Works directly on mobile camera or device storage</p>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="px-6 py-3 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 font-semibold text-sm rounded-xl hover:opacity-90 transition shadow-md"
                >
                  Take Photo with Camera
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-3 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white font-semibold text-sm rounded-xl border border-[#d6cbb6] dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-700 transition shadow-xs"
                >
                  Choose File
                </button>
              </div>
            </div>

            {/* Attached Photos Grid */}
            {images.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Attached Photo ({images.length})</h3>
                <div className="grid grid-cols-3 gap-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative group rounded-2xl overflow-hidden border border-[#d6cbb6] dark:border-zinc-700 aspect-square bg-gray-100 dark:bg-zinc-800 shadow-sm">
                      <img src={img.preview} alt="Meal preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow hover:bg-red-700 transition"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleStartAnalysis}
              disabled={scanning || images.length === 0}
              className="w-full py-4 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 font-bold text-base rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-xl"
            >
              {scanning ? 'Analyzing Meal with AI...' : 'Lets Count Your Calories & Carbs'}
            </button>
          </div>
        ) : (
          /* Analysis Results Card */
          <div className="bg-white dark:bg-[#111827] rounded-3xl shadow-2xl border border-[#d6cbb6] dark:border-[#1F2937] p-6 md:p-8 mb-6 animate-fadeIn">
            <div className="flex justify-between items-center pb-4 mb-6 border-b border-gray-200 dark:border-zinc-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
                  {mealType} Analysis Complete
                </span>
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mt-2">{analysisResult.meal_title}</h2>
              </div>
              {images.length > 0 && (
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-700 shadow-sm flex-shrink-0">
                  <img src={images[0].preview} alt="Scanned meal" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Key Nutrients Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 p-4 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 text-center shadow-xs">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Net Carbs</span>
                <div className="text-2xl font-extrabold text-indigo-600 dark:text-[#60A5FA] mt-1">{analysisResult.estimated_carbs_g}g</div>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 p-4 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 text-center shadow-xs">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Calories</span>
                <div className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">{analysisResult.calories}</div>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 p-4 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 text-center shadow-xs">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Protein</span>
                <div className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">{analysisResult.protein_g}g</div>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 p-4 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 text-center shadow-xs">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Fiber</span>
                <div className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">{analysisResult.fiber_g}g</div>
              </div>
            </div>

            {/* Glycemic Load & Foods */}
            <div className="bg-[#fcfaf5] dark:bg-zinc-900 rounded-2xl p-5 border border-[#d6cbb6] dark:border-zinc-800 mb-6 shadow-xs">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Glycemic Impact</span>
                <span className="text-xs font-bold px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-800">
                  {analysisResult.glycemic_load}
                </span>
              </div>
              <div className="mb-3">
                <p className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Detected Food Items:</p>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.foods.map((food, i) => (
                    <span key={i} className="px-3 py-1 bg-white dark:bg-zinc-800 border border-[#d6cbb6] dark:border-zinc-700 rounded-xl text-xs font-semibold text-gray-800 dark:text-gray-200 shadow-xs">
                      • {food}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 italic mt-3 pt-3 border-t border-gray-200 dark:border-zinc-800">
                💡 {analysisResult.notes}
              </p>
            </div>

            {saveSuccess ? (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 rounded-2xl font-bold text-center border border-emerald-200 dark:border-emerald-800">
                ✓ Meal Logged Successfully! Redirecting to Dashboard...
              </div>
            ) : (
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setAnalysisResult(null)}
                  className="flex-1 py-3.5 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white font-bold text-sm rounded-xl border border-[#d6cbb6] dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-700 transition shadow-sm"
                >
                  Retake Photo 🔄
                </button>
                <button
                  type="button"
                  onClick={handleSaveMeal}
                  disabled={saving}
                  className="flex-1 py-3.5 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 font-bold text-sm rounded-xl hover:opacity-90 transition shadow-md"
                >
                  {saving ? 'Saving...' : 'Save to Meal Log ✓'}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

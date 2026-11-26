'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ManualMealPage() {
  const [formData, setFormData] = useState({
    meal_type: 'breakfast',
    description: '',
    estimated_carbs_g: '',
    foodInput: '',
  });
  const [foods, setFoods] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addFood = () => {
    if (formData.foodInput.trim()) {
      setFoods([...foods, formData.foodInput.trim()]);
      setFormData({ ...formData, foodInput: '' });
    }
  };

  const removeFood = (index: number) => {
    setFoods(foods.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/meals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meal_type: formData.meal_type,
          description: formData.description || null,
          estimated_carbs_g: formData.estimated_carbs_g ? parseFloat(formData.estimated_carbs_g) : null,
          foods: foods.length > 0 ? foods : null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to log meal');
        return;
      }

      setSuccess(true);
      setFormData({
        meal_type: 'breakfast',
        description: '',
        estimated_carbs_g: '',
        foodInput: '',
      });
      setFoods([]);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Common Indian foods with approximate carbs
  const commonFoods = [
    { name: 'Roti (1)', carbs: 15 },
    { name: 'Rice (1 cup)', carbs: 45 },
    { name: 'Dal (1 bowl)', carbs: 20 },
    { name: 'Paratha (1)', carbs: 25 },
    { name: 'Idli (2)', carbs: 30 },
    { name: 'Dosa (1)', carbs: 25 },
    { name: 'Bread slice (1)', carbs: 15 },
    { name: 'Banana (1)', carbs: 27 },
    { name: 'Apple (1)', carbs: 25 },
    { name: 'Milk (1 cup)', carbs: 12 },
  ];

  const addQuickFood = (name: string, carbs: number) => {
    setFoods([...foods, name]);
    const currentCarbs = parseFloat(formData.estimated_carbs_g) || 0;
    setFormData({
      ...formData,
      estimated_carbs_g: (currentCarbs + carbs).toString(),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/log/meal" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            &larr; Back to Meal Options
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Manual Meal Entry</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {success && (
          <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-md text-sm font-medium">
            Meal logged successfully.
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 mb-6">
            Track what you eat to understand how food affects your glucose levels.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Meal Type <span className="text-red-500">*</span>
              </label>
              <select
                name="meal_type"
                value={formData.meal_type}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-white text-gray-900 font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="breakfast" className="text-gray-900">Breakfast</option>
                <option value="lunch" className="text-gray-900">Lunch</option>
                <option value="dinner" className="text-gray-900">Dinner</option>
                <option value="snack" className="text-gray-900">Snack</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quick Add (Common Indian Foods)
              </label>
              <div className="flex flex-wrap gap-2">
                {commonFoods.map((food) => (
                  <button
                    key={food.name}
                    type="button"
                    onClick={() => addQuickFood(food.name, food.carbs)}
                    className="px-3 py-1 text-sm font-semibold text-gray-800 bg-blue-50 hover:bg-blue-100 border border-blue-200/60 rounded-full transition"
                  >
                    {food.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Foods
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  name="foodInput"
                  value={formData.foodInput}
                  onChange={handleChange}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFood())}
                  className="flex-1 px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Add a food item"
                />
                <button
                  type="button"
                  onClick={addFood}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition"
                >
                  Add
                </button>
              </div>
              {foods.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {foods.map((food, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                    >
                      {food}
                      <button
                        type="button"
                        onClick={() => removeFood(index)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-gray-400">(optional)</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 2 rotis with sabzi and dal"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estimated Carbs <span className="text-gray-400">(optional)</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  name="estimated_carbs_g"
                  value={formData.estimated_carbs_g}
                  onChange={handleChange}
                  step="1"
                  min="0"
                  className="flex-1 px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Total carbs"
                />
                <span className="text-gray-600">grams</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Tip: Quick-add foods auto-calculate carbs
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : 'Save Meal'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

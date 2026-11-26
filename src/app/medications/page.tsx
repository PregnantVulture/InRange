'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Medication {
  id: number;
  name: string;
  dosage: string | null;
  frequency: string | null;
  times: string | null;
  notes: string | null;
  active: number;
}

export default function MedicationsPage() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [takenMeds, setTakenMeds] = useState<Record<number, boolean>>({});
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    times: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Comprehensive Indian Diabetes Medications List (Generics & Brands)
  const indianMedications = [
    { category: 'Metformin', items: ['Metformin (Glycomet, Glucophage, Obimet, Cetapin, Gluconorm, Okamet, Glyciphage)'] },
    { category: 'Glimepiride', items: ['Glimepiride (Amaryl, Glimestar, Glimy, Zoryl, Azulix)'] },
    { category: 'Gliclazide', items: ['Gliclazide (Diamicron, Glizid, Reclide, Glycinorm)'] },
    { category: 'Glipizide', items: ['Glipizide (Glynase, Minidiab, Glide)'] },
    { category: 'Glibenclamide', items: ['Glibenclamide / Glyburide (Daonil, Euglucon)'] },
    { category: 'Sitagliptin', items: ['Sitagliptin (Januvia, Istavel, Zita, Sitaglyn)'] },
    { category: 'Vildagliptin', items: ['Vildagliptin (Galvus, Jalra, Zomelis, Vysov)'] },
    { category: 'Teneligliptin', items: ['Teneligliptin (Tenepure, Tendia, Dynaglipt, Ziten)'] },
    { category: 'Linagliptin', items: ['Linagliptin (Trajenta, Ondero, Linaglyn)'] },
    { category: 'Saxagliptin', items: ['Saxagliptin (Onglyza, Riax)'] },
    { category: 'Evogliptin', items: ['Evogliptin (Valera, Evoglim)'] },
    { category: 'Dapagliflozin', items: ['Dapagliflozin (Forxiga, Udapa, Oxra, Dapaglyn, Gledepa)'] },
    { category: 'Empagliflozin', items: ['Empagliflozin (Jardiance, Gibtulio, Empaglyn)'] },
    { category: 'Canagliflozin', items: ['Canagliflozin (Invokana, Sulisent)'] },
    { category: 'Remogliflozin', items: ['Remogliflozin (Remo, Remozen)'] },
    { category: 'Pioglitazone', items: ['Pioglitazone (Pioz, Pioglit, Path, Glitaris)'] },
    { category: 'Lobeglitazone', items: ['Lobeglitazone (Lobg)'] },
    { category: 'Voglibose', items: ['Voglibose (Volibo, Vogliboz, Prandial, Vogli)'] },
    { category: 'Acarbose', items: ['Acarbose (Glucobay, Rebose, Acarb)'] },
    { category: 'Miglitol', items: ['Miglitol (Migtor, Mignar)'] },
    { category: 'Repaglinide', items: ['Repaglinide (Eurepa, Novonorm, Rapilin)'] },
    { category: 'Nateglinide', items: ['Nateglinide (Glinate, Starlix)'] },
    { category: 'Saroglitazar', items: ['Saroglitazar (Lipaglyn)'] },
    { category: 'Imeglimin', items: ['Imeglimin (Imeglyn, Twymeeg)'] },
    { category: 'Semaglutide (Oral)', items: ['Semaglutide Oral (Rybelsus, Obeda, Semalix)'] },
    { category: 'Bromocriptine', items: ['Bromocriptine (Diabetrol, Parlodel)'] },
    { category: 'Hydroxychloroquine', items: ['Hydroxychloroquine (Oxychloroquine, HCQS)'] },
    { category: 'Popular Combinations', items: [
      'Glycomet-GP', 'Gemer', 'Glimestar-M', 'Amaryl M', 'Glizid-M',
      'Janumet', 'Istamet', 'Galvus Met', 'Jalra-M', 'Zomelis Met',
      'Tenepure-M', 'Xigduo XR', 'Jardiance Met', 'Oxramet', 'Udapa-M',
      'Glyxambi', 'Qtern', 'Istavel-D', 'Remo-Zen', 'Riomet Trio',
      'Glycomet Trio', 'Glimestar-PM', 'Triglimisave'
    ]}
  ];

  useEffect(() => {
    fetchMedications();
  }, []);

  const fetchMedications = async () => {
    try {
      const response = await fetch('/api/medications');
      if (response.ok) {
        const data = await response.json();
        setMedications(data.medications);
      }
    } catch (err) {
      console.error('Error fetching medications:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const times = formData.times
        ? formData.times.split(',').map(t => t.trim())
        : null;

      const response = await fetch('/api/medications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          dosage: formData.dosage || null,
          frequency: formData.frequency || null,
          times: times,
          notes: formData.notes || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to add medication');
        return;
      }

      setFormData({
        name: '',
        dosage: '',
        frequency: '',
        times: '',
        notes: '',
      });
      setShowAddForm(false);
      fetchMedications();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkTaken = async (medicationId: number) => {
    try {
      await fetch(`/api/medications/${medicationId}/log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scheduled_time: new Date().toISOString() }),
      });
      setTakenMeds(prev => ({ ...prev, [medicationId]: true }));
    } catch (err) {
      console.error('Error marking medication as taken:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-900 font-medium">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-700 hover:text-gray-900 text-sm font-semibold">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Medications</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Add Medication Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-800 font-semibold hover:border-blue-500 hover:text-blue-600 transition bg-white"
          >
            + Add New Medication
          </button>
        </div>

        {/* Add Medication Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Add Medication</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm font-semibold">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">
                  Medication Name <span className="text-red-500">*</span>
                </label>
                <select
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-white text-gray-900 font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="" className="text-gray-500">Select or search Indian medication / brand</option>
                  {indianMedications.map((group) => (
                    <optgroup key={group.category} label={group.category} className="font-bold text-gray-900">
                      {group.items.map((item) => (
                        <option key={item} value={item} className="text-gray-900 font-medium">
                          {item}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-1">
                    Dosage
                  </label>
                  <input
                    type="text"
                    name="dosage"
                    value={formData.dosage}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 500mg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-1">
                    Frequency
                  </label>
                  <select
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" className="text-gray-500">Select frequency</option>
                    <option value="once_daily" className="text-gray-900">Once daily</option>
                    <option value="twice_daily" className="text-gray-900">Twice daily</option>
                    <option value="three_times_daily" className="text-gray-900">Three times daily</option>
                    <option value="before_meals" className="text-gray-900">Before meals</option>
                    <option value="after_meals" className="text-gray-900">After meals</option>
                    <option value="as_needed" className="text-gray-900">As needed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">
                  Reminder Times <span className="text-gray-500">(comma-separated)</span>
                </label>
                <input
                  type="text"
                  name="times"
                  value={formData.times}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 08:00, 20:00"
                />
                <p className="text-xs text-gray-600 mt-1">
                  Use 24-hour format. Example: 08:00, 14:00, 20:00
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">
                  Notes <span className="text-gray-500">(optional)</span>
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-3 py-2 bg-white text-gray-900 font-semibold placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Any special instructions..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2 border border-gray-300 text-gray-800 font-semibold rounded-md hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !formData.name}
                  className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {submitting ? 'Adding...' : 'Add Medication'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Medications List */}
        {medications.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-800 font-semibold mb-2">No medications added yet.</p>
            <p className="text-sm text-gray-600">
              Click the button above to add your first medication.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {medications.map((med) => {
              const isTaken = takenMeds[med.id];
              return (
                <div key={med.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{med.name}</h3>
                      {med.dosage && (
                        <p className="text-gray-800 font-semibold mt-1">Dosage: {med.dosage}</p>
                      )}
                      <div className="flex gap-4 mt-2 text-sm text-gray-700 font-medium">
                        {med.frequency && (
                          <span>Frequency: {med.frequency.replace('_', ' ')}</span>
                        )}
                        {med.times && (
                          <span>Times: {JSON.parse(med.times).join(', ')}</span>
                        )}
                      </div>
                      {med.notes && (
                        <p className="text-sm text-gray-600 mt-2">{med.notes}</p>
                      )}
                    </div>
                    {isTaken ? (
                      <span className="px-4 py-2 bg-green-50 text-green-700 font-semibold text-sm rounded-md border border-green-200">
                        Done for the day - Reminding tomorrow
                      </span>
                    ) : (
                      <button
                        onClick={() => handleMarkTaken(med.id)}
                        className="px-4 py-2 bg-green-600 text-white font-semibold text-sm rounded-md hover:bg-green-700 transition shadow-sm"
                      >
                        Mark as Taken
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

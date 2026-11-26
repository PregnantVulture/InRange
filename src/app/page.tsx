import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">InRange</h1>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium transition"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-medium shadow-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="inline-block mb-4 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold tracking-wide uppercase">
          Smart Diabetes Management
        </div>
        <h2 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Take Control of Your<br />Diabetes Journey
        </h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Track your blood glucose, monitor meals, manage medications — all in one place.
          Designed for Indians, built for results.
        </p>
        <Link
          href="/signup"
          className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
        >
          Start Your Journey — Free
        </Link>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-24 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Everything You Need
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h4 className="text-xl font-bold text-gray-900 mb-3">Glucose Tracking</h4>
              <p className="text-gray-600 leading-relaxed">
                Log your readings, see trends, and understand your patterns effortlessly.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h4 className="text-xl font-bold text-gray-900 mb-3">Meal Logging</h4>
              <p className="text-gray-600 leading-relaxed">
                Track what you eat with our Indian food database. Know your carbs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h4 className="text-xl font-bold text-gray-900 mb-3">Medication Reminders</h4>
              <p className="text-gray-600 leading-relaxed">
                Never miss a dose. Get timely reminders for all your medicines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-blue-50/40">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-16">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-blue-100/60">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-md shadow-blue-600/20">
                1
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Create Your Profile</h4>
              <p className="text-gray-600 leading-relaxed">Quick setup with basic health information and diabetes type.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-blue-100/60">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-md shadow-blue-600/20">
                2
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Track Daily</h4>
              <p className="text-gray-600 leading-relaxed">Log glucose readings, meals, and medications in seconds.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-blue-100/60">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-md shadow-blue-600/20">
                3
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">See Progress</h4>
              <p className="text-gray-600 leading-relaxed">View clear trends and understand what works best for your body.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>InRange. Take control of your health.</p>
        </div>
      </footer>
    </div>
  );
}

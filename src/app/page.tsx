import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
                I
              </div>
              <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">InRange</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
              <Link href="#platform" className="hover:text-blue-600 transition-colors">Platform</Link>
              <Link href="#cgm" className="hover:text-blue-600 transition-colors">CGM & Vitals</Link>
              <Link href="#family" className="hover:text-blue-600 transition-colors">Family Care</Link>
              <Link href="#clinicians" className="hover:text-blue-600 transition-colors">Clinicians</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-gray-700 hover:text-gray-900 font-semibold text-sm transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 transform hover:scale-[1.02] font-semibold text-sm shadow-md shadow-blue-600/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white pt-20 pb-24 text-center border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold tracking-wider uppercase border border-blue-100/80 shadow-xs">
            Diabetic and Metabolic Health Management
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Take Control of Your Diabetes Journey
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed font-normal">
            Track blood glucose, monitor Indian meals with carb awareness, and manage medications — all in one place. Built for real life, designed for results.
          </p>
          <div className="mb-4">
            <Link
              href="/signup"
              className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 shadow-xl shadow-blue-600/25"
            >
              Start Your Journey — Free &rarr;
            </Link>
          </div>
          <p className="text-xs text-gray-500 font-medium mb-16">
            No credit card required • Designed for families & care partners
          </p>

          {/* Hero Interactive Widget Card Preview */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-200/90 p-6 md:p-8 text-left transition-all duration-300 hover:shadow-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 mb-6 border-b border-gray-100 gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center font-bold text-base">
                  R
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-base">Rajesh Sharma <span className="text-xs font-normal text-gray-500 ml-2">Type 2 (6 Yrs)</span></h4>
                  <p className="text-xs text-gray-500">Continuous Log • Sensor Active (11d remaining)</p>
                </div>
              </div>
              <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Time-in-Range (Today): 88% <span className="font-normal text-emerald-600">Target &gt; 70%</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1: Fasting Reading */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-200">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Fasting Reading</span>
                    <span className="text-xs font-bold px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">In Range</span>
                  </div>
                  <div className="text-3xl font-extrabold text-gray-900 mb-1">
                    104 <span className="text-sm font-normal text-gray-500">mg/dL</span>
                  </div>
                  <p className="text-xs text-gray-500">Continuous Log • 92 mg/dL baseline</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-gray-500">Target: 70–130 mg/dL</span>
                  <span className="text-blue-600 font-bold">&rarr; Steady</span>
                </div>
              </div>

              {/* Card 2: Logged Lunch */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-200">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Logged Lunch (1:30 PM)</span>
                    <span className="text-xs font-bold px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200">In Range</span>
                  </div>
                  <h5 className="font-bold text-gray-900 text-sm mb-1 truncate">2 Phulkas + Moong Dal ...</h5>
                  <p className="text-xs text-gray-500">42g net carbs • 14g fiber</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-gray-500">Glycemic impact</span>
                  <span className="text-emerald-700 font-bold">In Range (+18 mg/dL post)</span>
                </div>
              </div>

              {/* Card 3: Next Medication */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-200">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Next Medication</span>
                    <span className="text-xs font-bold text-indigo-700">8:30 PM</span>
                  </div>
                  <h5 className="font-bold text-gray-900 text-base mb-1">Metformin 500mg</h5>
                  <p className="text-xs text-gray-500">After dinner • 1 Tablet</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-emerald-700 font-bold flex items-center gap-1">✓ Dose Confirmed</span>
                  <span className="text-blue-600 font-semibold cursor-pointer hover:underline">Reschedule</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="platform" className="bg-white py-24 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">Comprehensive Platform</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
              Everything You Need
            </h3>
            <p className="text-gray-600 text-base">
              Thoughtfully designed tools tailored to South Asian dietary habits and family care rhythms.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-lg mb-6 shadow-xs">
                  01
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Glucose Tracking</h4>
                <p className="text-gray-600 leading-relaxed text-sm mb-6">
                  Log readings effortlessly, track fasting vs post-meal, and understand your patterns with clinical clarity.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-200/80 text-xs space-y-2 shadow-xs">
                <div className="flex justify-between font-semibold text-gray-700">
                  <span>Pre-meal vs 2h Post-meal Target</span>
                  <span className="text-emerald-700">70–130 mg/dL</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>In-target range</span>
                  <span className="font-bold text-gray-900">94% compliance</span>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-lg mb-6 shadow-xs">
                  02
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Indian Meal Logging</h4>
                <p className="text-gray-600 leading-relaxed text-sm mb-6">
                  Track rotis, rice, dal, and regional foods with instant carb estimation and intelligent glycemic load insights.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-200/80 text-xs space-y-2 shadow-xs">
                <p className="font-bold text-gray-800 mb-1">Standard Thali Breakdown</p>
                <div className="flex justify-between text-gray-600">
                  <span>• 2 Whole Wheat Roti</span>
                  <span className="font-semibold">30g carbs</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>• 1 Katori Moong Dal</span>
                  <span className="font-semibold">14g carbs</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>• Cucumber & Tomato Salad</span>
                  <span className="font-semibold">4g carbs</span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex justify-between font-bold text-gray-900">
                  <span>Estimated Glycemic Load</span>
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">In Range (11 GL)</span>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-lg mb-6 shadow-xs">
                  03
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Medication Reminders</h4>
                <p className="text-gray-600 leading-relaxed text-sm mb-6">
                  Never miss a dose. Timely reminders for Indian generic and brand medicines with voice &amp; WhatsApp alerts for elders.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-200/80 text-xs space-y-2 shadow-xs">
                <p className="font-bold text-gray-800 mb-1">Daily Schedule Protocol</p>
                <div className="grid grid-cols-3 gap-2 text-center py-1">
                  <div className="bg-white p-2 rounded-xl border border-gray-200 shadow-xs">
                    <p className="text-[10px] text-gray-500">Morning</p>
                    <p className="font-bold text-gray-900">8:00 AM</p>
                    <span className="text-emerald-600 font-bold">✓</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-gray-200 shadow-xs">
                    <p className="text-[10px] text-gray-500">Afternoon</p>
                    <p className="font-bold text-gray-900">1:30 PM</p>
                    <span className="text-emerald-600 font-bold">✓</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-blue-200 bg-blue-50/50 shadow-xs">
                    <p className="text-[10px] text-blue-600 font-bold">Night</p>
                    <p className="font-bold text-gray-900">9:00 PM</p>
                    <span className="text-blue-600 font-bold">🔔</span>
                  </div>
                </div>
                <div className="pt-1 flex justify-between text-[11px] text-gray-500">
                  <span>IVR Voice Call Alert</span>
                  <span className="text-emerald-700 font-bold">Configured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">Clear & Actionable</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
              Simple Steps to Better Metabolic Health
            </h3>
            <p className="text-gray-600 text-base">
              Start logging in under two minutes. No medical jargon, just effortless daily guidance.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300 relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-sm">
                    1
                  </div>
                  <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">01 / Setup</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Create Your Profile</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Quick setup with basic health information, HbA1c history, diabetes type, and preferred regional foods.
                </p>
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl border border-gray-200 text-xs font-semibold text-gray-700 flex items-center gap-2 shadow-xs">
                <span>Supports Hindi, Tamil, Telugu &amp; English</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300 relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-sm">
                    2
                  </div>
                  <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">02 / Daily Log</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Track Daily</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Log finger-prick or CGM values, snapped plate pictures, and medicines in seconds with instant guidance.
                </p>
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl border border-gray-200 text-xs font-semibold text-gray-700 flex items-center gap-2 shadow-xs">
                <span>Snap food photos for instant carb estimation</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300 relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-sm">
                    3
                  </div>
                  <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">03 / Insights</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">See Progress</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  View clear trends, reduce glycemic spikes, and share auto-compiled PDF reports directly with your physician.
                </p>
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl border border-gray-200 text-xs font-semibold text-gray-700 flex items-center gap-2 shadow-xs">
                <span>1-Click WhatsApp doctor summary export</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Family Care Feature Block */}
      <section id="family" className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-200/80 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-blue-100 shadow-xs">
                Built For Families Across Cities
              </span>
              <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-4">
                Peace of mind for adult children checking in on aging parents in India.
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                Whether you are working in Bengaluru, London, or the Bay Area, stay seamlessly connected to your parents&apos; daily vitals. Features high-contrast senior typography, large buttons, and instant WhatsApp alerts if readings exceed safe thresholds.
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Elder-Accessible 18px+ typography
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Up to 4 family members sync free
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold">✓</span> Hypo/Hyperglycemic SOS notification
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold">✓</span> ABHA &amp; HIPAA clinical compliance
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Remote Family Watch</span>
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
              </div>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Mummy&apos;s Glucose</p>
                    <p className="text-xs text-emerald-700 font-medium">✓ Post-Breakfast: 138 mg/dL</p>
                  </div>
                  <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full border border-emerald-200">In Range</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Papa&apos;s Glucose</p>
                    <p className="text-xs text-blue-700 font-medium">✓ Fasting: 104 mg/dL</p>
                  </div>
                  <span className="text-xs bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded-full border border-blue-200">In Range</span>
                </div>
              </div>
              <div className="mt-4 pt-3 text-center">
                <span className="inline-block w-full py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md hover:bg-blue-700 transition cursor-pointer">
                  Invite Family Caregiver &rarr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6 bg-white p-12 md:p-16 rounded-3xl border border-gray-200 shadow-sm">
          <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Ready to take control of your metabolic health?
          </h3>
          <p className="text-gray-700 text-lg mb-10 max-w-xl mx-auto font-medium leading-relaxed">
            Join thousands of Indian families proactively tracking glucose, balanced diets, and medication adherence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/signup"
              className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 shadow-xl shadow-blue-600/25"
            >
              Get Started for Free &rarr;
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-white text-gray-800 text-lg font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 transition shadow-sm"
            >
              For Doctors &amp; Clinics
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p className="font-medium"><strong className="text-gray-900">InRange.</strong> Take control of your health. © 2024 InRange Health Inc. All rights reserved.</p>
          <div className="flex gap-6 text-xs font-semibold text-gray-600">
            <Link href="#" className="hover:text-gray-900 transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-900 transition">Terms of Service</Link>
            <Link href="#" className="hover:text-gray-900 transition">HIPAA &amp; Clinical Compliance</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#E2D9C8] dark:bg-[#090D16] text-[#090D16] dark:text-white font-sans selection:bg-[#60A5FA] selection:text-white transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#d6cbb6] dark:border-[#1F2937] bg-[#E2D9C8]/90 dark:bg-[#090D16]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#090D16] dark:bg-[#60A5FA] rounded-xl flex items-center justify-center text-white dark:text-gray-900 font-extrabold text-xl shadow-sm">
                I
              </div>
              <h1 className="text-xl font-extrabold text-[#090D16] dark:text-white tracking-tight">InRange</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#090D16]/80 dark:text-gray-300">
              <Link href="#platform" className="hover:text-[#090D16] dark:hover:text-[#60A5FA] transition-colors">Platform</Link>
              <Link href="#cgm" className="hover:text-[#090D16] dark:hover:text-[#60A5FA] transition-colors">CGM & Vitals</Link>
              <Link href="#family" className="hover:text-[#090D16] dark:hover:text-[#60A5FA] transition-colors">Family Care</Link>
              <Link href="#clinicians" className="hover:text-[#090D16] dark:hover:text-[#60A5FA] transition-colors">Clinicians</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-[#090D16] dark:text-gray-300 hover:text-black dark:hover:text-white font-semibold text-sm transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 rounded-xl hover:opacity-90 transition-all duration-200 transform hover:scale-[1.02] font-semibold text-sm shadow-md"
            >
              Get Started
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#E2D9C8] dark:bg-[#090D16] pt-20 pb-24 text-center border-b border-[#d6cbb6] dark:border-[#1F2937]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#d6cbb6] dark:bg-[#111827] text-[#090D16] dark:text-[#60A5FA] rounded-full text-xs font-bold tracking-wider uppercase border border-[#c4b9a2] dark:border-[#1F2937] shadow-xs">
            Diabetic and Metabolic Health Management
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-[#090D16] dark:text-white mb-6 tracking-tight leading-tight">
            Take Control of Your Diabetes Journey
          </h2>
          <p className="text-base md:text-lg text-[#090D16]/80 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed font-normal">
            Track blood glucose, monitor Indian meals with carb awareness, and manage medications — all in one place. Built for real life, designed for results.
          </p>
          <div className="mb-4">
            <Link
              href="/signup"
              className="inline-block px-8 py-4 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 text-lg font-semibold rounded-xl hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-xl"
            >
              Start Your Journey — Free &rarr;
            </Link>
          </div>
          <p className="text-xs text-[#090D16]/60 dark:text-gray-400 font-medium mb-16">
            No credit card required • Designed for families & care partners
          </p>

          {/* Hero Interactive Widget Card Preview */}
          <div className="max-w-4xl mx-auto bg-white dark:bg-[#111827] rounded-3xl shadow-xl border border-[#d6cbb6] dark:border-[#1F2937] p-6 md:p-8 text-left transition-all duration-300 hover:shadow-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 mb-6 border-b border-gray-200 dark:border-zinc-800 gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E2D9C8] dark:bg-zinc-800 text-[#090D16] dark:text-[#60A5FA] rounded-full flex items-center justify-center font-bold text-base">
                  R
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-base">Rajesh Sharma <span className="text-xs font-normal text-gray-500 dark:text-gray-400 ml-2">Type 2 (6 Yrs)</span></h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Continuous Log • Sensor Active (11d remaining)</p>
                </div>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Time-in-Range (Today): 88% <span className="font-normal text-emerald-600 dark:text-emerald-400">Target &gt; 70%</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1: Fasting Reading */}
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 rounded-2xl p-5 border border-[#d6cbb6] dark:border-[#1F2937] shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fasting Reading</span>
                    <span className="text-xs font-bold px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-full border border-emerald-200 dark:border-emerald-800">In Range</span>
                  </div>
                  <div className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
                    104 <span className="text-sm font-normal text-gray-500 dark:text-gray-400">mg/dL</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Continuous Log • 92 mg/dL baseline</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-zinc-800 flex justify-between items-center text-xs">
                  <span className="text-gray-500 dark:text-gray-400">Target: 70–130 mg/dL</span>
                  <span className="text-[#090D16] dark:text-[#60A5FA] font-bold">&rarr; Steady</span>
                </div>
              </div>

              {/* Card 2: Logged Lunch */}
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 rounded-2xl p-5 border border-[#d6cbb6] dark:border-[#1F2937] shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Logged Lunch (1:30 PM)</span>
                    <span className="text-xs font-bold px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-800">In Range</span>
                  </div>
                  <h5 className="font-bold text-gray-900 dark:text-white text-sm mb-1 truncate">2 Phulkas + Moong Dal ...</h5>
                  <p className="text-xs text-gray-500 dark:text-gray-400">42g net carbs • 14g fiber</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-zinc-800 flex justify-between items-center text-xs">
                  <span className="text-gray-500 dark:text-gray-400">Glycemic impact</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">In Range (+18 mg/dL post)</span>
                </div>
              </div>

              {/* Card 3: Next Medication */}
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 rounded-2xl p-5 border border-[#d6cbb6] dark:border-[#1F2937] shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Next Medication</span>
                    <span className="text-xs font-bold text-[#090D16] dark:text-[#60A5FA]">8:30 PM</span>
                  </div>
                  <h5 className="font-bold text-gray-900 dark:text-white text-base mb-1">Metformin 500mg</h5>
                  <p className="text-xs text-gray-500 dark:text-gray-400">After dinner • 1 Tablet</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-zinc-800 flex justify-between items-center text-xs">
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">✓ Dose Confirmed</span>
                  <span className="text-[#090D16] dark:text-[#60A5FA] font-semibold cursor-pointer hover:underline">Reschedule</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="platform" className="bg-[#E2D9C8] dark:bg-[#090D16] py-24 border-b border-[#d6cbb6] dark:border-[#1F2937]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#090D16] dark:text-[#60A5FA] mb-2 block">Comprehensive Platform</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#090D16] dark:text-white tracking-tight mb-3">
              Everything You Need
            </h3>
            <p className="text-[#090D16]/80 dark:text-gray-300 text-base">
              Thoughtfully designed tools tailored to South Asian dietary habits and family care rhythms.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-sm border border-[#d6cbb6] dark:border-[#1F2937] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#E2D9C8] dark:bg-zinc-800 text-[#090D16] dark:text-[#60A5FA] rounded-2xl flex items-center justify-center font-bold text-lg mb-6 shadow-xs">
                  01
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Glucose Tracking</h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm mb-6">
                  Log readings effortlessly, track fasting vs post-meal, and understand your patterns with clinical clarity.
                </p>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 rounded-2xl p-4 border border-[#d6cbb6] dark:border-zinc-800 text-xs space-y-2 shadow-xs">
                <div className="flex justify-between font-semibold text-gray-700 dark:text-gray-300">
                  <span>Pre-meal vs 2h Post-meal Target</span>
                  <span className="text-emerald-700 dark:text-emerald-400">70–130 mg/dL</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-zinc-800 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <div className="flex justify-between text-gray-500 dark:text-gray-400">
                  <span>In-target range</span>
                  <span className="font-bold text-gray-900 dark:text-white">94% compliance</span>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-sm border border-[#d6cbb6] dark:border-[#1F2937] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#E2D9C8] dark:bg-zinc-800 text-[#090D16] dark:text-[#60A5FA] rounded-2xl flex items-center justify-center font-bold text-lg mb-6 shadow-xs">
                  02
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Indian Meal Logging</h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm mb-6">
                  Track rotis, rice, dal, and regional foods with instant carb estimation and intelligent glycemic load insights.
                </p>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 rounded-2xl p-4 border border-[#d6cbb6] dark:border-zinc-800 text-xs space-y-2 shadow-xs">
                <p className="font-bold text-gray-800 dark:text-gray-200 mb-1">Standard Thali Breakdown</p>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>• 2 Whole Wheat Roti</span>
                  <span className="font-semibold">30g carbs</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>• 1 Katori Moong Dal</span>
                  <span className="font-semibold">14g carbs</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>• Cucumber & Tomato Salad</span>
                  <span className="font-semibold">4g carbs</span>
                </div>
                <div className="pt-2 border-t border-[#d6cbb6] dark:border-zinc-800 flex justify-between font-bold text-gray-900 dark:text-white">
                  <span>Estimated Glycemic Load</span>
                  <span className="text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">In Range (11 GL)</span>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-sm border border-[#d6cbb6] dark:border-[#1F2937] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#E2D9C8] dark:bg-zinc-800 text-[#090D16] dark:text-[#60A5FA] rounded-2xl flex items-center justify-center font-bold text-lg mb-6 shadow-xs">
                  03
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Medication Reminders</h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm mb-6">
                  Never miss a dose. Timely reminders for Indian generic and brand medicines with voice &amp; WhatsApp alerts for elders.
                </p>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 rounded-2xl p-4 border border-[#d6cbb6] dark:border-zinc-800 text-xs space-y-2 shadow-xs">
                <p className="font-bold text-gray-800 dark:text-gray-200 mb-1">Daily Schedule Protocol</p>
                <div className="grid grid-cols-3 gap-2 text-center py-1">
                  <div className="bg-white dark:bg-zinc-800 p-2 rounded-xl border border-[#d6cbb6] dark:border-zinc-700 shadow-xs">
                    <p className="text-[10px] text-gray-500 dark:text-gray-400">Morning</p>
                    <p className="font-bold text-gray-900 dark:text-white">8:00 AM</p>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                  </div>
                  <div className="bg-white dark:bg-zinc-800 p-2 rounded border border-[#d6cbb6] dark:border-zinc-700 shadow-xs">
                    <p className="text-[10px] text-gray-500 dark:text-gray-400">Afternoon</p>
                    <p className="font-bold text-gray-900 dark:text-white">1:30 PM</p>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                  </div>
                  <div className="bg-white dark:bg-zinc-800 p-2 rounded-xl border border-[#090D16] dark:border-[#60A5FA] bg-[#090D16]/5 dark:bg-[#60A5FA]/10 shadow-xs">
                    <p className="text-[10px] text-[#090D16] dark:text-[#60A5FA] font-bold">Night</p>
                    <p className="font-bold text-gray-900 dark:text-white">9:00 PM</p>
                    <span className="text-[#090D16] dark:text-[#60A5FA] font-bold">🔔</span>
                  </div>
                </div>
                <div className="pt-1 flex justify-between text-[11px] text-gray-500 dark:text-gray-400">
                  <span>IVR Voice Call Alert</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">Configured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-[#E2D9C8] dark:bg-[#090D16] border-b border-[#d6cbb6] dark:border-[#1F2937]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#090D16] dark:text-[#60A5FA] mb-2 block">Clear & Actionable</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#090D16] dark:text-white tracking-tight mb-3">
              Simple Steps to Better Metabolic Health
            </h3>
            <p className="text-[#090D16]/80 dark:text-gray-300 text-base">
              Start logging in under two minutes. No medical jargon, just effortless daily guidance.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-sm border border-[#d6cbb6] dark:border-[#1F2937] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-sm">
                    1
                  </div>
                  <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">01 / Setup</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Create Your Profile</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  Quick setup with basic health information, HbA1c history, diabetes type, and preferred regional foods.
                </p>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 px-4 py-3 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 shadow-xs">
                <span>Supports Hindi, Tamil, Telugu &amp; English</span>
              </div>
            </div>

            <div className="bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-sm border border-[#d6cbb6] dark:border-[#1F2937] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-sm">
                    2
                  </div>
                  <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">02 / Daily Log</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Track Daily</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  Log finger-prick or CGM values, snapped plate pictures, and medicines in seconds with instant guidance.
                </p>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 px-4 py-3 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 shadow-xs">
                <span>Snap food photos for instant carb estimation</span>
              </div>
            </div>

            <div className="bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-sm border border-[#d6cbb6] dark:border-[#1F2937] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-sm">
                    3
                  </div>
                  <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">03 / Insights</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">See Progress</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  View clear trends, reduce glycemic spikes, and share auto-compiled PDF reports directly with your physician.
                </p>
              </div>
              <div className="bg-[#fcfaf5] dark:bg-zinc-900 px-4 py-3 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 shadow-xs">
                <span>1-Click WhatsApp doctor summary export</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Family Care Feature Block */}
      <section id="family" className="py-24 bg-[#E2D9C8] dark:bg-[#090D16] border-b border-[#d6cbb6] dark:border-[#1F2937]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#111827] rounded-3xl p-8 md:p-12 shadow-sm border border-[#d6cbb6] dark:border-[#1F2937] grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-[#d6cbb6] dark:bg-zinc-800 text-[#090D16] dark:text-[#60A5FA] rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-[#c4b9a2] dark:border-zinc-700 shadow-xs">
                Built For Families Across Cities
              </span>
              <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
                Peace of mind for adult children checking in on aging parents in India.
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-6">
                Whether you are working in Bengaluru, London, or the Bay Area, stay seamlessly connected to your parents&apos; daily vitals. Features high-contrast senior typography, large buttons, and instant WhatsApp alerts if readings exceed safe thresholds.
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-gray-700 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <span className="text-[#090D16] dark:text-[#60A5FA] font-bold">✓</span> Elder-Accessible 18px+ typography
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#090D16] dark:text-[#60A5FA] font-bold">✓</span> Up to 4 family members sync free
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#090D16] dark:text-[#60A5FA] font-bold">✓</span> Hypo/Hyperglycemic SOS notification
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#090D16] dark:text-[#60A5FA] font-bold">✓</span> ABHA &amp; HIPAA clinical compliance
                </div>
              </div>
            </div>

            <div className="bg-[#fcfaf5] dark:bg-zinc-900 p-6 rounded-2xl border border-[#d6cbb6] dark:border-zinc-800 shadow-md">
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-200 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Remote Family Watch</span>
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
              </div>
              <div className="space-y-3">
                <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-[#d6cbb6] dark:border-zinc-700 shadow-xs flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-sm">Mummy&apos;s Glucose</p>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">✓ Post-Breakfast: 138 mg/dL</p>
                  </div>
                  <span className="text-xs bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">In Range</span>
                </div>
                <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-[#d6cbb6] dark:border-zinc-700 shadow-xs flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-sm">Papa&apos;s Glucose</p>
                    <p className="text-xs text-[#090D16] dark:text-[#60A5FA] font-medium">✓ Fasting: 104 mg/dL</p>
                  </div>
                  <span className="text-xs bg-[#090D16]/10 dark:bg-[#60A5FA]/10 text-[#090D16] dark:text-[#60A5FA] font-bold px-2.5 py-1 rounded-full border border-[#090D16]/20 dark:border-[#60A5FA]/20">In Range</span>
                </div>
              </div>
              <div className="mt-4 pt-3 text-center">
                <span className="inline-block w-full py-3 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 font-bold text-xs rounded-xl shadow-md hover:opacity-90 transition cursor-pointer">
                  Invite Family Caregiver &rarr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#E2D9C8] dark:bg-[#090D16] text-center">
        <div className="max-w-4xl mx-auto px-6 bg-white dark:bg-[#111827] p-12 md:p-16 rounded-3xl border border-[#d6cbb6] dark:border-[#1F2937] shadow-sm">
          <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            Ready to take control of your metabolic health?
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-lg mb-10 max-w-xl mx-auto font-medium leading-relaxed">
            Join thousands of Indian families proactively tracking glucose, balanced diets, and medication adherence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/signup"
              className="px-8 py-4 bg-[#090D16] dark:bg-[#60A5FA] text-white dark:text-gray-900 text-lg font-semibold rounded-xl hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-xl"
            >
              Get Started for Free &rarr;
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white text-lg font-semibold rounded-xl border border-[#d6cbb6] dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-700 transition shadow-sm"
            >
              For Doctors &amp; Clinics
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#d6cbb6] dark:border-[#1F2937] py-10 bg-[#E2D9C8] dark:bg-[#090D16]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 dark:text-gray-400 text-sm">
          <p className="font-medium"><strong className="text-gray-900 dark:text-white">InRange.</strong> Take control of your health. © 2024 InRange Health Inc. All rights reserved.</p>
          <div className="flex gap-6 text-xs font-semibold text-[#090D16] dark:text-gray-300">
            <Link href="#" className="hover:opacity-80 transition">Privacy Policy</Link>
            <Link href="#" className="hover:opacity-80 transition">Terms of Service</Link>
            <Link href="#" className="hover:opacity-80 transition">HIPAA &amp; Clinical Compliance</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

# InRange - Project Progress & Architecture Ledger

**Last Updated:** 2026-12-03
**Project Name:** InRange (formerly Dia-Beat)
**Vision:** A portfolio/startup-grade Metabolic Health & Diabetes Management web application tailored specifically for Indian families and dietary habits.

---

## 1. What We Have Built So Far

### Tech Stack & Architecture
- **Frontend:** Next.js (App Router), React, Tailwind CSS (light bluish theme, clean card layouts, responsive design, zero emojis).
- **Backend API:** Next.js Serverless / API Routes (`/api/...`).
- **Database:** SQLite (`in-range.db`) via `better-sqlite3` for fast, zero-config local development and testing.
- **Authentication:** JWT-based secure auth with HttpOnly cookies (`auth-token`), bcrypt password hashing, input sanitization, and mobile-friendly lowercase/trim normalization.
- **Validation:** Zod schemas for all user inputs and API requests.

### Completed Features & Pages
1. **Landing Page (`/`):**
   - Clean, high-end SaaS presentation tailored for Indian families and caregivers.
   - Hero section with live interactive preview card widget (showing sample patient vitals like Rajesh Sharma).
   - Features section, How It Works step-by-step, Family Care section, and CTA/Footer.
2. **Authentication Flow (`/login`, `/signup`):**
   - Secure signup with real-time password requirement validation (8+ characters, uppercase, lowercase, number).
   - Password show/hide toggle (eye icon) optimized for mobile touch targets.
   - Secure login with error handling.
3. **Onboarding Wizard (`/onboarding`):**
   - 3-step frictionless profile setup capturing name, age, gender, weight, height, diabetes type, and years since diagnosis.
4. **Patient Dashboard (`/dashboard`):**
   - Personalized greeting banner based on time of day.
   - Quick action tiles for logging glucose, meals, and medications.
   - Health summary stats (Total readings, Average glucose, Highest, Lowest).
   - Recent glucose readings feed with in-range status indicators.
5. **Glucose Tracking (`/log/glucose`):**
   - Simplified reading types (Morning Fasting, Before Meal, After Meal, Bedtime, Random) designed for ease of use by elders.
   - Quick reference ranges and empathetic strip-saving tips.
6. **Indian Meal Logging Hub & Manual Entry (`/log/meal`, `/log/meal/manual`):**
   - Intermediate choice page allowing users to select between **Manual Entry** and **AI Smart Scan**.
   - Manual entry featuring a quick-add Indian food database (rotis, rice, dal, paratha, idli, dosa) with automatic carb estimation.
7. **AI Smart Food Scan (`/log/meal/ai-scan`):**
   - Device camera integration (`navigator.mediaDevices.getUserMedia`) with live viewfinder stream and snapshot capture.
   - Local device storage file picker (multiple image upload support).
   - Image thumbnail preview grid with remove buttons.
   - Configured with Omniroute AI endpoints (`OMNIROUTE_API_URL`, `OMNIROUTE_API_KEY`) in `.env`.
8. **Medications & Reminders (`/medications`):**
   - Comprehensive dropdown of Indian generic diabetes molecules (Metformin, Glimepiride, Gliclazide, Dapagliflozin, Empagliflozin, Sitagliptin, etc.) and popular brand names (Glycomet, Amaryl, Forxiga, Jardiance, Galvus, etc.).
   - Interactive "Mark as Taken" button that updates instantly into a reassuring badge ("Done for the day - Reminding tomorrow").

---

## 2. Future Roadmap & Ideas

- **AI Scan Integration:** Hook up the captured meal photos to the Omniroute AI API endpoint to automatically analyze plate photos and nutrition labels for calories, macros, and sugar content.
- **Family Remote Watch:** Allow adult children in other cities (or countries) to securely monitor their parents' logged glucose and medication adherence with WhatsApp / push alerts.
- **Doctor PDF Report Export:** One-click generation of clean 3-month summary reports tailored for Indian doctor consultations.
- **Comorbidity Tracking:** Expand profile setup to account for thyroid, hypertension, and weight loss goals.
- **Native Mobile App Conversion:** Wrap the Next.js PWA using Capacitor or React Native for app store distribution and Bluetooth CGM sensor integration.

---

## 3. Current Known Issues & Limitations

1. **Local SQLite Storage (Development Only):**
   - Currently uses a local SQLite file (`in-range.db`). Data is stored locally on the developer's machine and is ephemeral on serverless cloud hosts like Vercel. **Needs migration to PostgreSQL (Supabase / Neon)** before public deployment.
2. **Mobile Testing Network Binding:**
   - Requires running the dev server with `-H 0.0.0.0` so mobile phones on the same local Wi-Fi can access the app via local IP addresses.
3. **AI Scan Mock State:**
   - The AI Scan feature currently handles image attachment, camera capture, and previews, but the actual LLM call to Omniroute for calorie/carb estimation is structured as a placeholder waiting for backend prompt integration.
4. **Prerendering Cookie Notice:**
   - Next.js build produces a prerendering warning/digest for `/api/auth/me` because `cookies()` is evaluated during server-rendered requests, though runtime behavior is fully correct.

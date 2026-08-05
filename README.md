# AI-Powered Agriculture Crop Advisory Assistant

A production-ready, full-stack web application designed for smallholder and mid-size farmers to deliver personalized, explainable agronomic guidance using Google's Gemini 2.5 Flash model, Supabase PostgreSQL, Node.js + Express, and React + Tailwind CSS.

---

## 🌟 Key Features

1. **Crop Selection Advisory**: Recommends top suitable crops with yield estimates, water requirements, risk factors, and land-grounded rationale.
2. **Soil & Fertilizer Advisory**: N-P-K recommendation, compound dosage, crop-stage application schedule, and organic + chemical recommendations.
3. **Pest & Disease Detection**: Multimodal leaf/crop image analysis powered by Gemini 2.5 Flash, returning diagnostic severity, organic treatments, chemical options, and prevention tips.
4. **Irrigation & Weather Advisory**: 7-day weather-driven irrigation schedule with proactive weather alert warnings (frost, heavy rain, drought).
5. **Market Price Advisory**: Mandi price estimates, trend direction (rising/falling/stable), and sell vs. hold strategic recommendations.
6. **Farm Management & History**: Create, edit, and manage multiple farms with advisory history tracking and in-app alerts.
7. **Multi-Language UI**: Supports English, Hindi (हिंदी), and Telugu (తెలుగు).

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, React Router v6, `react-hook-form`, Zod.
- **Backend**: Node.js, Express REST API, `@google/genai` SDK, Zod, `express-rate-limit`, `multer`.
- **Database & Auth**: Supabase PostgreSQL with Row Level Security (RLS) policies and Auth.
- **AI SDK**: `@google/genai` (Gemini 2.5 Flash) with server-side structured `responseSchema` enforcement.

---

## 📁 Repository Structure

```
agri-advisory-assistant/
├── client/             # React + Vite frontend application
├── server/             # Express.js REST API server & Gemini SDK integration
├── shared/             # Shared Zod validation schemas
├── supabase/           # PostgreSQL migration SQL files & RLS policies
├── DECISIONS.md        # Architectural decisions document
└── README.md           # Project documentation
```

---

## ⚡ Quick Start Instructions

### 1. Prerequisites
- Node.js >= 18.0.0
- npm or yarn

### 2. Environment Setup
1. Copy `.env.example` to `.env` in both `client/` and `server/` directories:
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```
2. Add your `GEMINI_API_KEY` to `server/.env`.
3. (Optional) Add your `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to connect live Supabase cloud instances.

### 3. Backend Setup
```bash
cd server
npm install
npm run dev
```
The server will run on `http://localhost:5000`.

### 4. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The frontend application will run on `http://localhost:5173`.

---

## 🗄️ Database Setup (Supabase)

Execute the SQL migration scripts located in `supabase/migrations/` in your Supabase SQL Editor:
1. `0001_init_schema.sql` - Creates core database tables, enums, triggers, and indices.
2. `0002_rls_policies.sql` - Enables and configures Row Level Security (RLS) policies.

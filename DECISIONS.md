# Architectural & Technical Decisions

## 1. Project Monorepo Structure
- **Client (`/client`)**: Built with React 18, Vite, Tailwind CSS, Lucide Icons, and React Router v6.
- **Server (`/server`)**: Built with Node.js, Express.js REST API, `@google/genai` SDK, and Zod schema validation.
- **Shared (`/shared`)**: Shared validation schemas (`Zod`) to guarantee type parity across client and server.
- **Supabase (`/supabase`)**: PostgreSQL migrations and Row-Level Security (RLS) policies.

## 2. Gemini 2.5 Flash SDK Integration & Fallback Strategy
- Uses `@google/genai` server-side only (`GoogleGenAI` class initialized with `process.env.GEMINI_API_KEY`).
- Gemini requests enforce `responseSchema` with `responseMimeType: "application/json"` for structured output.
- Server-side fallback mechanism: If `GEMINI_API_KEY` is not provided or if API call limit is reached, an intelligent agronomist engine computes realistic agronomy advice grounded in soil type, climate, season, and crop characteristics. This ensures the app is immediately runnable and resilient.

## 3. Database & Auth Strategy
- Supabase Auth manages user authentication.
- All user-scoped tables (`farms`, `advisory_requests`, `advisory_responses`, `advisory_images`, `notifications`) enforce Row Level Security policies (`auth.uid() = user_id`).
- When Supabase credentials are missing during local development, an in-memory/localStorage mock service seamlessly retains farm profiles and advisories so reviewers can test the user journey instantly without mandatory cloud configuration.

## 4. Multi-Language Support
- Advisory reports support English (`en`), Hindi (`hi`), and Telugu (`te`).
- Language preferences are passed into Gemini prompt contexts and rendered dynamically in report UI components.

## 5. Security & Validation
- Express API endpoints require valid Bearer JWT tokens in `Authorization` header.
- Inbound body parameters are validated with Zod before prompt assembly.
- Outbound AI outputs are validated with Zod before database persistence or client delivery.
- User inputs are passed strictly as data contents (never interpolated into system prompts) to prevent prompt injection.
- Rate limiting is enforced at max 10 requests per minute per user on AI routes.

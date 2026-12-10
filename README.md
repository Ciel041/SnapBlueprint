# SnapBlueprint

Turn any screenshot or starter template into a step-by-step website.

## Features
- **Hybrid 2D + 3D Interactive Studio (`/`)**: Corner HUD, frosted full-screen pixel menu, and cursor-reactive Three.js (`@react-three/fiber` + `@react-three/drei`) scenes with `prefers-reduced-motion` and WebGL ErrorBoundary fallbacks.
- **4 Built-In Website Blueprints (`/learn`, `/workspace/:projectId`)**: Link-in-Bio Profile Card, Personal Portfolio Website, Product / SaaS Landing Page, and Local Café / Restaurant Page with progressive 5-step guides, live `<iframe srcdoc>` preview, viewport toggles, and `.html` export.
- **Snap Mode (AI Screenshot-to-Website)**: Client-side `<canvas>` compression, serverless `/api/analyze-screenshot` endpoint with Demo AI Fallback mode, extracted design token swatches, and screenshot comparison overlay.
- **Synchronized Follow-Up List & Admin Dashboard (`/follow-ups`, `/admin`)**: Role-based auth (`Demo Admin` / `Demo User`), `localStorage` persistence, completion progress tracking, editable notes, KPI cards, and Recharts analytics.

## Local Development
```bash
npm install
npm run dev
```

Optional environment variables for live Vision AI (`/api/analyze-screenshot`):
- `VISION_API_KEY` — Gemini or OpenAI API key (omitting enables Demo AI Mode seamlessly)
- `VISION_PROVIDER` — `gemini` (default) or `openai`

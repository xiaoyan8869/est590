# CLAUDE.md — EST 590 Study Companion

This file provides context for AI assistants working on this codebase.

## Project Overview

This is a single-page React/TypeScript study companion for the **EST 590 Research Methods** course taught by Dr. Yan Xiao. It was originally generated and exported from **Google AI Studio**. The app features:

- A module browser with static course content organized by research methods topics
- Per-module self-assessment quizzes with scoring and explanations
- A floating AI chatbot ("Dr. Bot") powered by the Google Gemini API

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 (functional components, hooks) |
| Language | TypeScript 5 |
| Build tool | Vite |
| Styling | Tailwind CSS v3 via PostCSS |
| Icons | lucide-react |
| AI backend | Google Gemini API (`gemini-2.5-flash`) |
| Routing | None — navigation via React `useState` |
| State management | React `useState` only |
| Testing | None |

## Repository Structure

```
est590/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Header.tsx     # Sticky nav bar (desktop + mobile hamburger)
│   │   ├── ModuleCard.tsx # Clickable card for each course module
│   │   ├── QuizCard.tsx   # Self-contained quiz with scoring & explanations
│   │   └── StudyBot.tsx   # Floating Gemini-powered chat widget
│   ├── data/
│   │   └── courseData.ts  # All static course content & quiz data (~23 KB)
│   ├── services/
│   │   └── gemini.ts      # Gemini API integration (incomplete — see below)
│   ├── views/
│   │   ├── Home.tsx        # Module grid dashboard
│   │   └── ModuleDetail.tsx# Full module page with topics + quiz
│   ├── App.tsx             # Root component & view state management
│   ├── index.css           # Global CSS (Tailwind directives only)
│   └── main.tsx            # Application entry point
├── index.html              # SPA shell
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

## Development Workflow

### Prerequisites
- Node.js (LTS recommended)
- A Google Gemini API key

### Environment Setup
Create a `.env.local` file in the project root:
```
GEMINI_API_KEY=your_key_here
```

Vite exposes this as both `process.env.API_KEY` and `process.env.GEMINI_API_KEY` in the client bundle (configured in `vite.config.ts`).

### Available Scripts
```bash
npm install      # Install dependencies
npm run dev      # Development server on http://localhost:3000
npm run build    # Production bundle (output to dist/)
npm run preview  # Preview production build locally
```

There are no lint, type-check, or test scripts. There is no `.gitignore` — `node_modules/`, `dist/`, and `.env.local` should be excluded.

## Key Conventions

### Navigation
There is **no router library**. Navigation is managed entirely in `App.tsx` via two state variables:
- `currentView`: `'home'` | `'module-detail'`
- `selectedModuleId`: `string | null`

To add new top-level views, add a new string literal to `currentView` and a conditional render in `App.tsx:36-45`.

### Data Model
All course content lives in `src/data/courseData.ts`. The TypeScript interfaces are:

```typescript
interface SubTopic {
  title: string;
  content: string[];   // Array of bullet-point strings; supports **bold** via inline parsing
}

interface QuizQuestion {
  id: number;
  scenario?: string;   // Optional mini-case preamble
  question: string;
  options: string[];
  correctAnswer: number; // Zero-based index into options[]
  explanation: string;
}

interface Module {
  id: string;          // kebab-case, used as lookup key
  title: string;
  description: string;
  icon: string;        // lucide-react icon name (e.g., "BookOpen")
  image: string;       // Unsplash URL for hero image
  topics: SubTopic[];
  quiz: QuizQuestion[];
}
```

To add a new module, append a new `Module` object to the `courseData` array in `courseData.ts`. The `icon` field must match a valid export name from `lucide-react`.

### Icon Resolution
`ModuleCard.tsx` resolves icon names dynamically at runtime:
```typescript
// Icons are loaded by string name from lucide-react
const IconComponent = (LucideIcons as any)[module.icon];
```
Always use the PascalCase export name (e.g., `"BookOpen"`, `"FlaskConical"`).

### Styling
- All styling uses **Tailwind CSS utility classes** — no separate CSS files beyond `index.css`.
- `index.css` contains only Tailwind directives (`@tailwind base/components/utilities`).
- Do not add custom CSS unless Tailwind utilities are genuinely insufficient.
- The primary brand color is **indigo-600** (`#4f46e5`). Use the indigo scale for interactive elements.
- Background base: `bg-slate-50`; card surfaces: `bg-white`; text base: `text-slate-900`.

### Inline Markdown Parsing
`ModuleDetail.tsx` parses `**bold**` markers in `SubTopic.content` strings manually using a regex split. Do not use a Markdown library — keep the implementation minimal.

### Gemini Service (Known Issues)
`src/services/gemini.ts` is **incomplete**. The file contains:
- A `courseContext` string built from `courseData`
- A `SYSTEM_INSTRUCTION` prompt string
- The body of an async function that calls `ai.models.generateContent()`

However, it is **missing**:
1. The `ai` SDK client initialization (e.g., `new GoogleGenAI(...)`)
2. The exported function declaration wrapping the try/catch block

`StudyBot.tsx` also has a gap at line 40 where the resolved `responseText` variable is used but never assigned from a service call. Before the chatbot can function, both files need to be connected.

When fixing this, the pattern should be:
```typescript
// gemini.ts — add at top after imports
import { GoogleGenAI } from '@google/genai';
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function sendMessage(message: string, history: ...): Promise<string> {
  // existing try/catch body
}
```

## Known Issues & Gaps

| Issue | Location | Impact |
|-------|----------|--------|
| `gemini.ts` missing function export and `ai` client init | `src/services/gemini.ts` | Chatbot non-functional |
| `StudyBot.tsx` missing service call — `responseText` undefined | `src/components/StudyBot.tsx:40` | Runtime error when sending messages |
| `@vitejs/plugin-react` and `vite` missing from `package.json` | `package.json` | May fail on clean installs |
| No `.gitignore` | repo root | `node_modules/`, `dist/`, `.env.local` are untracked |
| No linting config (ESLint) | repo root | No automated code quality checks |
| No test framework | — | No unit or integration tests |
| External Unsplash image URLs | `courseData.ts` | Dependent on third-party availability |

## Architecture Decisions

- **No router**: The app has only two views (Home, ModuleDetail), so `useState` navigation is sufficient. If views grow, consider `react-router-dom`.
- **Static data**: All course content is hardcoded in `courseData.ts`. There is no backend or CMS. This is intentional for simplicity.
- **Client-side AI**: The Gemini API key is exposed to the browser bundle via Vite's `define` config. This is acceptable for a course tool but not for production applications.
- **No global state**: All state is local to components. `App.tsx` holds the only cross-component state (view and selected module).

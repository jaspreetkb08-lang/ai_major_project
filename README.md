# CommuniSelect — AI-Based Communication Tool Selector

**Tagline:** *The right AI tool for every conversation.*  
**Case Study:** 13 — AI-Based Business Communication Tool Selector

CommuniSelect is a full-stack React, TypeScript, Express, and Google Gemini application that evaluates communication requirements (Communication Type, Audience, Purpose, Confidentiality Level, Required Output Format, and Additional Instructions) and recommends the most suitable AI platforms with transparent reasoning, limitations, privacy guardrails, workflows, and tailored prompts.

---

## Project Folder Structure

```text
aimajor/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
│       ├── components/
│       │   ├── PrivacyNoticeBanner.tsx
│       │   ├── ToolBadge.tsx
│       │   └── WorkflowDiagram.tsx
│       ├── data/
│       │   ├── aiToolsData.ts
│       │   ├── formOptions.ts
│       │   ├── promptScenariosData.ts
│       │   └── testCasesData.ts
│       ├── hooks/
│       │   └── useAnalysisContext.tsx
│       ├── layouts/
│       │   └── AppLayout.tsx
│       ├── pages/
│       │   ├── AboutPage.tsx
│       │   ├── AnalysisResultsPage.tsx
│       │   ├── DashboardPage.tsx
│       │   ├── NewAnalysisPage.tsx
│       │   ├── PromptStudioPage.tsx
│       │   ├── SavedReportsPage.tsx
│       │   ├── TestCasesPage.tsx
│       │   └── ToolComparisonPage.tsx
│       ├── services/
│       │   └── api.ts
│       ├── types/
│       │   └── index.ts
│       ├── utils/
│       │   └── storage.ts
│       ├── App.tsx
│       ├── index.css
│       └── main.tsx
├── server/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── config/
│       │   └── env.ts
│       ├── controllers/
│       │   └── analysisController.ts
│       ├── data/
│       │   └── aiTools.ts
│       ├── middleware/
│       │   └── validateRequest.ts
│       ├── routes/
│       │   └── apiRoutes.ts
│       ├── services/
│       │   └── geminiService.ts
│       ├── app.ts
│       └── server.ts
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Prerequisites

- **Node.js** 18+ (tested with Node 24.x and npm 11.x)
- **Google Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

---

## Installation & Configuration

1. **Install all dependencies** (root, server, and client):
   ```bash
   npm run install:all
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` in the workspace root (or inside `server/.env`):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your Gemini API key:
   ```env
   PORT=5001
   CLIENT_ORIGIN=http://localhost:5173
   GEMINI_API_KEY=your_actual_gemini_api_key
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
   > **Security Note:** Never commit `.env` to Git or place `GEMINI_API_KEY` in frontend code. All Gemini requests run through the Express backend (`/api/analyze` and `/api/prompt-studio`).

---

## Running the Application Locally

Start both the Express backend (`http://localhost:5001`) and the Vite React frontend (`http://localhost:5173`) concurrently:

```bash
npm run dev
```

Or run them in separate terminals:

```bash
# Terminal 1 — Backend
npm --prefix server run dev

# Terminal 2 — Frontend
npm --prefix client run dev
```

Open `http://localhost:5173` in your browser.

---

## Production Build Check

```bash
npm run build
```

---

## Key Features Implemented

- **Dashboard (`/`)**: Live counts computed strictly from stored LocalStorage history and saved reports (zero fabricated stats), quick links, and workflow overview.
- **New Communication Analysis (`/analyze`)**: 6-field requirement specification with nested `Other` / `Other (Custom)` conditional dropdowns and inputs, mandatory `Purpose of Communication` validation, confidentiality explanations, and one-click loading of the 5 test scenarios.
- **Analysis Results (`/results`)**: Immediate transition with loading state, Gemini-powered structured recommendation dashboard, estimated task suitability scores, strengths/limitations/privacy cards, step-by-step workflow, copyable suggested prompt, Save Report, Download Markdown Report, Copy Recommendation, Compare Tools, and Retry support on errors.
- **AI Tool Comparison (`/compare`)**: Interactive qualitative matrix for ChatGPT, Google Gemini, Claude, Microsoft Copilot, Grammarly, Canva AI, Notion AI, and Perplexity with search, filters, and side-by-side comparison.
- **Prompt Engineering Studio (`/prompt-studio`)**: Compares Basic, Contextual, and 6-element Advanced prompts with sample outputs and live Gemini generation.
- **Saved Reports (`/reports`)**: Browser `LocalStorage` persistence with search, filters, open, download, delete, and explicit browser-storage privacy notice.
- **Test Cases & Validation (`/test-cases`)**: Five benchmark scenarios with load-into-form, live run, actual output capture, and human-in-the-loop validation status/notes.
- **About Project (`/about`)**: Case Study 13 overview, outcomes, deliverables, and visual 9-step workflow diagram.

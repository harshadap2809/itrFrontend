# AI Legal Assistant — Frontend

React + Vite + Tailwind CSS + React Router, matching the mockups in
the project report.

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## How real data flows through the app

There's no mock data anymore — `DocumentsContext` is the single source of
truth, and every page reads from it:

- **Upload** a PDF or TXT file → its real text is extracted in the browser
  (`pdf.js` for PDFs, direct read for TXT) → real regex-based detection
  finds Aadhaar/PAN/email/mobile patterns and checks for a signature,
  dates, penalty/termination/confidentiality clauses → a **risk score is
  computed from what was actually found**, not randomized.
- **DOCX and images** (JPG/PNG) are accepted and listed, but marked
  "Needs backend" — parsing/OCR those for real requires the FastAPI +
  Tesseract service from the project report, which isn't wired up yet.
  We show that honestly instead of faking results.
- **Chatbot** picks a real analyzed document and answers using its real
  extracted text — risk/clause/PII questions use the real computed data,
  and open-ended questions run a real extractive sentence search over the
  document (no LLM, so it's not conversational, but every answer is
  grounded in the document's actual words).
- **Settings** toggles genuinely change behavior: turning off
  "Auto-analyze after upload" makes new uploads wait in a Ready state
  until you click Analyze Now; the Theme switch (Light/Dark/System)
  re-skins the whole authenticated app immediately; Notifications
  toggles the unread dot on the topbar bell.
- **Profile** is editable and persists to `localStorage` — the name you
  set shows up in the Dashboard greeting and the topbar avatar.
- **Dashboard** stats (total documents, analyzed count, average risk
  score) are computed live from whatever's actually in `DocumentsContext`
  — empty state shows until you upload something.
- Document **metadata** (name, size, risk score, detected clause flags)
  persists to `localStorage`, so it survives a refresh. The full
  extracted text is kept in memory only, to avoid bloating storage.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  context/
    DocumentsContext.jsx  # real document store (upload, extract, analyze)
    SettingsContext.jsx    # persisted prefs that actually change behavior
    ProfileContext.jsx      # persisted, editable user profile
  utils/
    extractText.js         # real text extraction (pdf.js / plain text)
    analyzeText.js          # real regex PII detection + risk scoring
    simpleQA.js              # real extractive search for the chatbot
    format.js                 # file size / relative time helpers
  components/
    ScaleEmblem.jsx     # reusable glowing scale-of-justice mark
    ComingSoon.jsx       # placeholder for not-yet-built routes
    Sidebar.jsx           # left nav, used on every authenticated page
    Topbar.jsx             # search + notifications + user menu
    AppShell.jsx           # wraps Sidebar + Topbar + page content
  pages/
    Splash.jsx           # ✅ built
    Login.jsx            # ✅ built
    Dashboard.jsx        # ✅ built — reads real data, no mocks
    Upload.jsx            # ✅ built — real extraction + analysis
    Analysis.jsx           # ✅ built — live list of all documents
    AnalysisResult.jsx      # ✅ built — real progress + real result view
    Chatbot.jsx               # ✅ built — real extractive Q&A
    Profile.jsx                # ✅ built — editable, persisted
    Settings.jsx                 # ✅ built — toggles that actually work
    Summary.jsx                    # ✅ built — real aggregate report, downloadable
  App.jsx                 # route table
  main.jsx                # entry point, router + context providers
  index.css               # Tailwind + shared animations/tokens + dark mode
```

## Design tokens (tailwind.config.js)

| Token | Hex | Use |
|---|---|---|
| `bg-0` / `bg-1` / `bg-2` | `#060818` / `#0B0F2B` / `#141A3D` | background layers |
| `brand-blue` | `#4F7CFF` | primary accent |
| `brand-cyan` | `#5CE1FF` | secondary accent / glow |
| `brand-violet` | `#9B5CFF` | tertiary accent |
| `text-hi` / `text-lo` | `#F5F7FF` / `#8A93B8` | heading / body text |
| `risk-low/medium/high` | green / amber / red | risk badges |

## Build order

## Status: frontend complete

Every page in the plan is built and wired to one real, shared data layer —
nothing left as a placeholder:

1. Splash ✅
2. Login ✅
3. Dashboard ✅
4. Upload ✅ (real extraction + analysis)
5. Analysis list ✅
6. Analysis Result ✅ (real progress + real result, downloadable report)
7. AI Chatbot ✅ (real extractive Q&A over document text)
8. Profile ✅ (editable, persisted)
9. Settings ✅ (theme/notifications/auto-analysis actually work)
10. Summary Report ✅ (real aggregate stats, downloadable, mobile table→list)
11. Mobile responsive pass ✅ (sidebar drawer, stacking grids, wrapping rows)

## What's next (not in this frontend)

- Connect the real FastAPI + Gemini backend from the project report for
  true AI narrative summaries, DOCX parsing, and image OCR — the frontend
  already has clearly marked seams for this (`extractText.js`'s
  "unsupported" branch, the chatbot's summarization fallback message).
- Real authentication (Login currently just navigates through).
- A proper multi-language UI (Settings stores the preference already).


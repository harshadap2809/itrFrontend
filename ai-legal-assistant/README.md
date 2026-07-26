# AI Legal Assistant — Frontend

React + Vite + Tailwind CSS + React Router, matching the mockups in
the project report.

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    ScaleEmblem.jsx     # reusable glowing scale-of-justice mark
    ComingSoon.jsx       # placeholder for not-yet-built routes
    Sidebar.jsx           # left nav, used on every authenticated page
    Topbar.jsx             # search + notifications + user menu
    AppShell.jsx           # wraps Sidebar + Topbar + page content
  pages/
    Splash.jsx           # ✅ built
    Login.jsx            # ✅ built
    Dashboard.jsx        # ✅ built
    Upload.jsx
    Analysis.jsx
    AnalysisResult.jsx
    Chatbot.jsx
    Profile.jsx
    Settings.jsx
  App.jsx                 # route table
  main.jsx                # entry point, router provider
  index.css               # Tailwind + shared animations/tokens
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

1. Splash ✅
2. Login ✅
3. Dashboard ✅
4. Upload
5. Analysis Progress
6. Analysis Result
7. AI Chatbot
8. Profile
9. Settings
10. Mobile responsive pass

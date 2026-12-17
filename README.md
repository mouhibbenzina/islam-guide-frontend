# Islam Guide — Frontend

React web client for **Islam Guide / نور الحق**, a trilingual (English, Arabic, French) Islamic reference and community platform. It brings together reference content, a public Q&A space, visitor testimonies and an AI assistant.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![React Router](https://img.shields.io/badge/React%20Router-6-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

**Live:** https://islam-guide.vercel.app

---

## Sections

| Route | Section |
|---|---|
| `/` | Home |
| `/articles` | Articles |
| `/quran` | Quran verses |
| `/hadiths` | Hadiths |
| `/myths` | Misconceptions and answers |
| `/pillars` | Five pillars |
| `/prophets` | Prophets |
| `/scholars` | Scholars and scientists |
| `/events` | Historical timeline |
| `/contributions` | Contributions to civilisation |
| `/population` | Demographics and charts |
| `/community` | Questions and answers |
| `/testimonies` | Visitor testimonies |
| `/chat` | Sheikh AI chat |

The language switcher (EN / ع / FR) is provided by `LangContext` and persists the selected language across pages.

---

## Features

- 14 content sections backed by the API.
- Multilingual interface with a single language context.
- AI chat with streaming-style message list, suggested questions and per-session history.
- Community questions with AI and visitor answers, plus likes.
- Testimony feed with likes.
- Recharts visualisations for demographic data.
- Responsive layout with a custom Arabic-inspired visual identity.

---

## Getting started

### Prerequisites

- Node.js 18+
- A running [Islam Guide API](https://github.com/mouhibbenzina/islam-guide)

### Install

```bash
git clone https://github.com/mouhibbenzina/islam-guide-frontend.git
cd islam-guide-frontend
npm install
cp .env.example .env
npm start          # http://localhost:3000
```

`.env`:

| Variable | Description | Default |
|---|---|---|
| `REACT_APP_API_URL` | API base URL, including `/api` | — |

Create React App reads the variable at **build time**; restart the dev server after changing it.

### Build

```bash
npm run build      # static output in build/
```

Deploy to Vercel with `REACT_APP_API_URL` set to the deployed API. The included `vercel.json` rewrites all routes to `index.html` for React Router.

---

## Project structure

```text
src/
├── App.jsx            # Navbar, routes, footer
├── LangContext.jsx    # EN / AR / FR translations
├── pages/             # 14 pages (Home, Chat, Community, ...)
├── App.css            # Theme and layout
├── fonts/Hafs_20.woff2
└── index.js
public/
└── data/
    ├── quran.json     # 6,236 verses (Uthmanic text + EN/FR translations)
    └── hadiths.json   # 3,582 hadiths (Arabic + EN/FR translations)
```

---

## Content sources & attribution

Quran and hadith content is bundled locally in `public/data/` so the `/quran` and `/hadiths` pages work without the backend API.

- **Quran text and translations** — [QuranEnc.com](https://quranenc.com) (part of IslamHouse.com).
  - Arabic: Uthmanic Hafs text from the `Hafs_20` package.
  - English: `english_saheeh` (Noor International Center).
  - French: `french_montada` (Noor International Center).
  - Sura names come from the QuranEnc `sowar_names` endpoint.
- **Hadiths** — [HadeethEnc.com](https://hadeethenc.com) (part of IslamHouse.com), CSV downloads for Arabic, English and French.
- Attribution is displayed in the footer and on both content pages. See the [QuranEnc terms](https://quranenc.com/en/home#terms) before redistributing the data.

To refresh the data, re-download the CSV/XML packages from the links above and regenerate the JSON files.

---

## Notes

- Most sections come from the API; the frontend needs `REACT_APP_API_URL` to be reachable for those.
- `/quran` and `/hadiths` use the bundled JSON files and do not require the API.
- AI answers are generated automatically and should be verified with qualified scholars.

# Islam Guide — Frontend

React web client for **Islam Guide / نور الحق**, a trilingual (English, Arabic, French) Islamic reference and community platform. It brings together reference content, a public Q&A space, visitor testimonies and an AI assistant.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![React Router](https://img.shields.io/badge/React%20Router-6-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

**Live:** https://islam-noor-app.vercel.app (also: https://islam-guide-frontend.vercel.app)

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
├── App.jsx            # Navbar (language selector), routes, footer
├── LangContext.jsx    # UI labels + 77 content languages
├── data/languages.json# Language metadata generated from the source APIs
├── pages/             # 14 pages (Home, Chat, Community, ...)
├── App.css            # Theme and layout
├── fonts/Hafs_20.woff2
└── index.js
public/data/
├── quran-ar.json      # 6,236 verses, shared Uthmanic text
├── hadiths-ar.json    # 3,582 hadiths, shared Arabic text
├── sura-names.json    # Sura names per locale
├── languages.json     # Selector metadata
├── quran/<code>.json  # One translation file per language (58)
└── hadiths/<code>.json# One translation file per language (72)
```

---

## Content sources & attribution

Quran and hadith content is bundled locally in `public/data/` so the `/quran` and `/hadiths` pages work without the backend API. Data is split into a shared Arabic file plus one translation file per language, loaded on demand.

- **Quran text and translations** — [QuranEnc.com](https://quranenc.com) (part of IslamHouse.com): translations for **58 languages** (one translation per language), Uthmanic Hafs text from the `Hafs_20` package, and sura names from the `sowar_names` endpoint.
  - English: Rowwad Translation Center V1.0.22 (`english_rwwad`); English Noor International Center V1.1.2 is also available on QuranEnc.
  - French: Rachid Maach V1.0.3 (`french_rashid`).
  - Translation text and footnotes are kept exactly as published, without alteration.
- **Hadiths** — [HadeethEnc.com](https://hadeethenc.com) (part of IslamHouse.com): translated hadiths for **72 languages**, with the published text preserved.
- The language selector lists all 77 codes. The interface itself is translated in EN / AR / FR; for other languages the UI falls back to English while the content is shown in the selected language.
- Attribution follows the source's wording and is shown **with each item**: `Source: QuranEnc.com – <Translation name>, V<version>` beside every verse and `Source: HadeethEnc.com` with every hadith. It is repeated in the footer and here in the docs. See the [QuranEnc terms](https://quranenc.com/en/home#terms) before redistributing the data.

### Tafsir As-Sa'di (link only)

[Tafsir As-Sa'di V1.0.0](https://quranenc.com/en/browse/arabic_saadi) is published on QuranEnc pages only. It is not part of the API and has no download file (the `arabic_saadi` API key returns 404), so the app currently keeps only the link to its page, which the content provider confirmed is acceptable.

If a local copy is prepared from the pages in the future, it must follow these conditions:

- keep the text complete and exactly as published,
- credit **Shaykh Abdur-Rahman ibn Nasir As-Sa'di**, with version **V1.0.0** and a link to the page,
- check the page for a newer version before each release.

To refresh the data, re-download the CSV packages from the links above and regenerate the JSON files.

---

## Notes

- Most sections come from the API; the frontend needs `REACT_APP_API_URL` to be reachable for those.
- `/quran` and `/hadiths` use the bundled JSON files and do not require the API.
- AI answers are generated automatically and should be verified with qualified scholars.

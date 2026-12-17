import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LangProvider, useLang } from './LangContext';
import './App.css';
import Home from './pages/Home';
import Articles from './pages/Articles';
import Myths from './pages/Myths';
import Contributions from './pages/Contributions';
import Pillars from './pages/Pillars';
import Prophets from './pages/Prophets';
import Hadiths from './pages/Hadiths';
import Events from './pages/Events';
import QuranVerses from './pages/QuranVerses';
import Scholars from './pages/Scholars';
import Population from './pages/Population';
import Community from './pages/Community';
import Testimonies from './pages/Testimonies';
import Chat from './pages/Chat';

function Navbar() {
  const { t, lang, setLang, languages, langName, uiLang } = useLang();
  const location = useLocation();
  const active = p => location.pathname === p ? { color: 'var(--gold)' } : {};
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="navbar-logo">🌙</div>
        <span className="navbar-title">نور الحق</span>
      </Link>
      <div className="navbar-links">
        <Link to="/" style={active('/')}>{t.home}</Link>
        <Link to="/articles" style={active('/articles')}>{t.articles}</Link>
        <Link to="/quran" style={active('/quran')}>{t.quran}</Link>
        <Link to="/hadiths" style={active('/hadiths')}>{t.hadiths}</Link>
        <Link to="/myths" style={active('/myths')}>{t.myths}</Link>
        <Link to="/pillars" style={active('/pillars')}>{t.pillars}</Link>
        <Link to="/prophets" style={active('/prophets')}>{t.prophets}</Link>
        <Link to="/scholars" style={active('/scholars')}>{t.scholars}</Link>
        <Link to="/events" style={active('/events')}>{t.events}</Link>
        <Link to="/contributions" style={active('/contributions')}>{t.contributions}</Link>
        <Link to="/population" style={active('/population')}>📈</Link>
        <Link to="/community" style={active('/community')}>💬</Link>
        <Link to="/testimonies" style={active('/testimonies')}>🌟</Link>
        <Link to="/chat" style={active('/chat')}>{t.chat}</Link>
      </div>
      <div className="lang-switcher">
        <select value={lang} onChange={e => setLang(e.target.value)} className="lang-select"
                title={uiLang !== lang ? `Interface: ${uiLang.toUpperCase()}` : undefined}
                aria-label="Content language">
          <optgroup label={t.langInterface || 'Interface'}>
            {['en','ar','fr'].map(c => <option key={c} value={c}>{langName(c)} ({c})</option>)}
          </optgroup>
          <optgroup label={t.langContent || 'Content only'}>
            {languages.filter(l => !['en','ar','fr'].includes(l.code)).map(l => (
              <option key={l.code} value={l.code}>{langName(l.code)} ({l.code})</option>
            ))}
          </optgroup>
        </select>
        {uiLang !== lang && <span className="lang-note">{uiLang.toUpperCase()}</span>}
      </div>
    </nav>
  );
}

function AppInner() {
  const { t, lang } = useLang();
  const credits = {
    en: 'Quran: QuranEnc · Hadiths: HadeethEnc — content by IslamHouse.com',
    ar: 'القرآن: QuranEnc · الأحاديث: HadeethEnc — المحتوى من IslamHouse.com',
    fr: 'Coran : QuranEnc · Hadiths : HadeethEnc — contenu de IslamHouse.com',
  };
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/quran" element={<QuranVerses />} />
        <Route path="/hadiths" element={<Hadiths />} />
        <Route path="/myths" element={<Myths />} />
        <Route path="/pillars" element={<Pillars />} />
        <Route path="/prophets" element={<Prophets />} />
        <Route path="/scholars" element={<Scholars />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contributions" element={<Contributions />} />
        <Route path="/population" element={<Population />} />
        <Route path="/community" element={<Community />} />
        <Route path="/testimonies" element={<Testimonies />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
      <footer className="footer">
        <div className="footer-arabic">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>
        <p>{t.footerText}</p>
        <p style={{marginTop:'0.5rem',color:'var(--gold-dark)'}}>{t.footerSub}</p>
        <p className="credit-line">
          {credits[lang]} · <a href="https://islamiccontent.org" target="_blank" rel="noreferrer">islamiccontent.org</a>
        </p>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </LangProvider>
  );
}

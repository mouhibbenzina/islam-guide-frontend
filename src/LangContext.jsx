import React, { createContext, useContext, useState } from 'react';
import languages from './data/languages.json';
const LangContext = createContext();

const RTL_LANGS = new Set(['ar','ur','fa','ps','ug','prs','ku','he','yi','dv','sd']);
const UI_LANGS = new Set(['en','ar','fr']);

export const translations = {
  en: {
    home:'Home', articles:'Articles', myths:'Misconceptions', contributions:'Civilization',
    pillars:'Pillars', prophets:'Prophets', hadiths:'Hadiths', events:'History',
    quran:'Quran Verses', scholars:'Scholars', population:'Growth Stats',
    community:'Community', testimonies:'Testimonies', chat:'Ask AI 🤖',
    heroBadge:'🌙 The World\'s Most Complete Islamic Platform',
    heroTitle:'Islam: A Complete Way of Life for All Humanity',
    heroSubtitle:'Explore authentic Islamic teachings through Quran verses, Hadiths, history, AI guidance, and community dialogue. Built to share the truth with the world.',
    heroBtn1:'🤖 Ask Sheikh AI', heroBtn2:'Explore Islam →',
    footerText:'نور الحق — Presenting the true light of Islam with knowledge and compassion.',
    footerSub:'Built with ❤️ to share the truth of Islam with all 8 billion humans.',
    langInterface:'Interface language', langContent:'Content languages',
  },
  ar: {
    home:'الرئيسية', articles:'المقالات', myths:'المفاهيم الخاطئة', contributions:'الحضارة',
    pillars:'الأركان', prophets:'الأنبياء', hadiths:'الأحاديث', events:'التاريخ',
    quran:'آيات قرآنية', scholars:'العلماء', population:'إحصائيات النمو',
    community:'المجتمع', testimonies:'الشهادات', chat:'اسأل الذكاء الاصطناعي 🤖',
    heroBadge:'🌙 أشمل منصة إسلامية في العالم',
    heroTitle:'الإسلام: منهج حياة متكامل لكل البشرية',
    heroSubtitle:'استكشف التعاليم الإسلامية الأصيلة من خلال آيات القرآن والأحاديث والتاريخ وإرشادات الذكاء الاصطناعي والحوار المجتمعي.',
    heroBtn1:'🤖 اسأل الشيخ الذكي', heroBtn2:'استكشف الإسلام ←',
    footerText:'نور الحق — تقديم النور الحقيقي للإسلام بالعلم والرحمة.',
    footerSub:'بُني بـ ❤️ لمشاركة حقيقة الإسلام مع كل البشر الثمانية مليارات.',
    langInterface:'لغة الواجهة', langContent:'لغات المحتوى',
  },
  fr: {
    home:'Accueil', articles:'Articles', myths:'Idées Reçues', contributions:'Civilisation',
    pillars:'Piliers', prophets:'Prophètes', hadiths:'Hadiths', events:'Histoire',
    quran:'Versets Coraniques', scholars:'Érudits', population:'Stats de Croissance',
    community:'Communauté', testimonies:'Témoignages', chat:'Demander à l\'IA 🤖',
    heroBadge:'🌙 La Plateforme Islamique la Plus Complète au Monde',
    heroTitle:'L\'Islam: Un Mode de Vie Complet pour Toute l\'Humanité',
    heroSubtitle:'Explorez les enseignements islamiques authentiques à travers les versets coraniques, les hadiths, l\'histoire, l\'IA et le dialogue communautaire.',
    heroBtn1:'🤖 Demander à Sheikh IA', heroBtn2:'Explorer l\'Islam →',
    footerText:'نور الحق — Présenter la vraie lumière de l\'Islam avec connaissance et compassion.',
    footerSub:'Construit avec ❤️ pour partager la vérité de l\'Islam avec les 8 milliards d\'humains.',
    langInterface:'Langue de l’interface', langContent:'Langues du contenu',
  }
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem('islamGuideLang') || 'en');
  const setLang = next => {
    setLangState(next);
    localStorage.setItem('islamGuideLang', next);
  };
  const uiLang = UI_LANGS.has(lang) ? lang : 'en';
  const t = translations[uiLang];
  const isRTL = RTL_LANGS.has(lang);
  const meta = languages.find(l => l.code === lang);
  const value = {
    lang, setLang, t, isRTL, uiLang, languages,
    hasQuran: code => Boolean(languages.find(l => l.code === code)?.quran),
    hasHadiths: code => Boolean(languages.find(l => l.code === code)?.hadiths),
    langName: code => {
      const m = languages.find(l => l.code === code);
      return m ? m.name.charAt(0).toUpperCase() + m.name.slice(1) : code.toUpperCase();
    },
    meta,
  };
  return (
    <LangContext.Provider value={value}>
      <div dir={isRTL ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LangContext.Provider>
  );
}
export function useLang() { return useContext(LangContext); }

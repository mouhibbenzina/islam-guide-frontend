import React, { useEffect, useMemo, useState } from 'react';
import { useLang } from '../LangContext';

const PAGE_SIZE = 20;
const BASE = `${process.env.PUBLIC_URL || ''}/data`;

function loadJson(url, setter, onFail) {
  fetch(url)
    .then(r => { if (!r.ok) throw new Error('load failed'); return r.json(); })
    .then(setter)
    .catch(onFail);
}

export default function QuranVerses() {
  const { lang, uiLang, hasQuran, langName } = useLang();
  const contentLang = hasQuran(lang) ? lang : 'en';
  const [arabic, setArabic] = useState(null);
  const [translations, setTranslations] = useState(null);
  const [suraNames, setSuraNames] = useState({});
  const [failed, setFailed] = useState(false);
  const [sura, setSura] = useState('all');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => { loadJson(`${BASE}/quran-ar.json`, setArabic, () => setFailed(true)); }, []);
  useEffect(() => { loadJson(`${BASE}/sura-names.json`, setSuraNames, () => {}); }, []);
  useEffect(() => {
    setTranslations(null);
    loadJson(`${BASE}/quran/${contentLang}.json`, setTranslations, () => setFailed(true));
  }, [contentLang]);
  useEffect(() => { setLimit(PAGE_SIZE); }, [sura, query, contentLang]);

  const ui = {
    en: { title: 'Verses from the Quran', sub: 'The Word of God — Uthmanic text with authentic translations', all: 'All suras', search: 'Search by word or reference…', more: 'Load more', showing: 'verses', noResults: 'No verses found.', loading: 'Loading the Quran…', error: 'Unable to load the Quran text.', credit: 'Quran text and translations:', interface: 'Interface', content: 'Content', fallback: 'Translation not available in this language — shown in English' },
    fr: { title: 'Versets du Coran', sub: 'Parole de Dieu — texte othmanien et traductions authentiques', all: 'Toutes les sourates', search: 'Rechercher un mot ou une référence…', more: 'Afficher plus', showing: 'versets', noResults: 'Aucun verset trouvé.', loading: 'Chargement du Coran…', error: 'Impossible de charger le texte coranique.', credit: 'Texte et traductions du Coran :', interface: 'Interface', content: 'Contenu', fallback: 'Traduction indisponible dans cette langue — affichage en anglais' },
    ar: { title: 'آيات من القرآن الكريم', sub: 'كلام الله — النص العثماني مع ترجمات موثوقة', all: 'كل السور', search: 'ابحث بكلمة أو برقم الآية…', more: 'عرض المزيد', showing: 'آية', noResults: 'لم يتم العثور على آيات.', loading: 'جارٍ تحميل القرآن…', error: 'تعذّر تحميل النص القرآني.', credit: 'نص القرآن وترجماته:', interface: 'الواجهة', content: 'المحتوى', fallback: 'الترجمة غير متوفرة بهذه اللغة — تُعرض بالإنجليزية' },
  }[uiLang];

  const names = suraNames[lang] || suraNames[contentLang] || suraNames.en || {};
  const verses = useMemo(() => {
    if (!arabic) return [];
    const q = query.trim().toLowerCase();
    return arabic.filter(v => {
      if (sura !== 'all' && String(v.sura) !== sura) return false;
      if (!q) return true;
      const text = lang === 'ar' ? '' : (translations?.[String(v.id)] || '');
      return v.ref.includes(q) || text.toLowerCase().includes(q);
    });
  }, [arabic, translations, sura, query, lang]);

  return (
    <div className="page-wrapper">
      <section className="section">
        <h2 className="section-title">{ui.title}</h2>
        <p className="section-subtitle">{ui.sub}</p>

        {(uiLang !== lang || !hasQuran(lang)) && (
          <p className="content-note">{ui.interface}: {uiLang.toUpperCase()} · {ui.content}: {langName(contentLang)}</p>
        )}
        {!hasQuran(lang) && lang !== 'ar' && <p className="content-note">{ui.fallback}</p>}
        {(!arabic || (!translations && lang !== 'ar')) && !failed && <p className="section-subtitle">{ui.loading}</p>}
        {failed && <p className="section-subtitle">{ui.error}</p>}

        {arabic && (translations || lang === 'ar') && (
          <>
            <div className="quran-toolbar">
              <select value={sura} onChange={e => setSura(e.target.value)} className="input-field" aria-label={ui.all}>
                <option value="all">{ui.all}</option>
                {Object.entries(names)
                  .sort((a, b) => Number(a[0]) - Number(b[0]))
                  .map(([num, name]) => <option key={num} value={num}>{name}</option>)}
              </select>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder={ui.search} className="input-field" aria-label={ui.search} />
              <span className="result-count">{verses.length} {ui.showing}</span>
            </div>

            <div className="cards-grid">
              {verses.slice(0, limit).map(v => {
                const text = lang === 'ar' ? '' : (translations?.[String(v.id)] || '');
                return (
                  <div className="verse-card" key={v.id}>
                    <div className="verse-arabic">{v.arabic}</div>
                    {text && <div className="verse-text">{text}</div>}
                    <div className="verse-ref">{names[v.sura] ? `${names[v.sura]} — ${v.ref}` : v.ref}</div>
                  </div>
                );
              })}
            </div>

            {verses.length === 0 && <p className="section-subtitle">{ui.noResults}</p>}
            {verses.length > limit && (
              <button className="btn-secondary load-more" onClick={() => setLimit(l => l + PAGE_SIZE)}>{ui.more}</button>
            )}
          </>
        )}

        <p className="credit-line">
          {ui.credit} <a href="https://quranenc.com" target="_blank" rel="noreferrer">QuranEnc.com</a>
          {' · '}<a href="https://islamhouse.com" target="_blank" rel="noreferrer">IslamHouse.com</a>
        </p>
      </section>
    </div>
  );
}

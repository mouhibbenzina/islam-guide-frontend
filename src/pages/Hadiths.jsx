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

export default function Hadiths() {
  const { lang, uiLang, hasHadiths, langName } = useLang();
  const contentLang = hasHadiths(lang) ? lang : 'en';
  const [arabic, setArabic] = useState(null);
  const [translations, setTranslations] = useState(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => { loadJson(`${BASE}/hadiths-ar.json`, setArabic, () => setFailed(true)); }, []);
  useEffect(() => {
    setTranslations(null);
    loadJson(`${BASE}/hadiths/${contentLang}.json`, setTranslations, () => setFailed(true));
  }, [contentLang]);
  useEffect(() => { setLimit(PAGE_SIZE); }, [query, contentLang]);

  const ui = {
    en: { title: 'Prophetic Hadiths', sub: 'Words of Prophet Muhammad ﷺ — from the Encyclopedia of Translated Prophetic Hadiths', search: 'Search a hadith…', more: 'Load more', showing: 'hadiths', noResults: 'No hadith found.', loading: 'Loading the hadiths…', error: 'Unable to load the hadiths.', credit: 'Translated hadiths:', interface: 'Interface', content: 'Content', fallback: 'Hadith translations are not available in this language — shown in English', view: 'View on HadeethEnc' },
    fr: { title: 'Hadiths Prophétiques', sub: 'Paroles du Prophète Muhammad ﷺ — Encyclopédie des Hadiths Prophétiques Traduits', search: 'Rechercher un hadith…', more: 'Afficher plus', showing: 'hadiths', noResults: 'Aucun hadith trouvé.', loading: 'Chargement des hadiths…', error: 'Impossible de charger les hadiths.', credit: 'Hadiths traduits :', interface: 'Interface', content: 'Contenu', fallback: 'Les traductions ne sont pas disponibles dans cette langue — affichage en anglais', view: 'Voir sur HadeethEnc' },
    ar: { title: 'الأحاديث النبوية الشريفة', sub: 'أقوال النبي محمد ﷺ — موسوعة الأحاديث النبوية المترجمة', search: 'ابحث في الأحاديث…', more: 'عرض المزيد', showing: 'حديث', noResults: 'لم يتم العثور على أحاديث.', loading: 'جارٍ تحميل الأحاديث…', error: 'تعذّر تحميل الأحاديث.', credit: 'الأحاديث المترجمة:', interface: 'الواجهة', content: 'المحتوى', fallback: 'الترجمات غير متوفرة بهذه اللغة — تُعرض بالإنجليزية', view: 'عرض في موسوعة الأحاديث' },
  }[uiLang];

  const hadiths = useMemo(() => {
    if (!arabic) return [];
    const q = query.trim().toLowerCase();
    return arabic.filter(h => {
      const tr = translations?.[String(h.id)];
      if (lang !== 'ar' && !tr?.text) return false;
      if (!q) return true;
      const text = lang === 'ar' ? h.arabic : tr.text;
      return text.toLowerCase().includes(q) || (tr?.source || '').toLowerCase().includes(q);
    });
  }, [arabic, translations, query, lang]);

  return (
    <div className="page-wrapper">
      <section className="section">
        <h2 className="section-title">{ui.title}</h2>
        <p className="section-subtitle">{ui.sub}</p>

        {(uiLang !== lang || !hasHadiths(lang)) && (
          <p className="content-note">{ui.interface}: {uiLang.toUpperCase()} · {ui.content}: {langName(contentLang)}</p>
        )}
        {!hasHadiths(lang) && lang !== 'ar' && <p className="content-note">{ui.fallback}</p>}
        {(!arabic || (!translations && lang !== 'ar')) && !failed && <p className="section-subtitle">{ui.loading}</p>}
        {failed && <p className="section-subtitle">{ui.error}</p>}

        {arabic && (translations || lang === 'ar') && (
          <>
            <div className="quran-toolbar">
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder={ui.search} className="input-field" aria-label={ui.search} />
              <span className="result-count">{hadiths.length} {ui.showing}</span>
            </div>

            <div className="hadith-list">
              {hadiths.slice(0, limit).map(h => {
                const tr = translations?.[String(h.id)] || {};
                return (
                  <div className="hadith-card" key={h.id}>
                    <div className="hadith-arabic">{h.arabic}</div>
                    {lang !== 'ar' && tr.text && <div className="hadith-text">{tr.text}</div>}
                    <div className="hadith-meta">
                      {tr.source && <span className="hadith-source">{tr.source}</span>}
                      {tr.grade && <span className="hadith-narrator">{tr.grade}</span>}
                    </div>
                    <div className="item-source">Source: HadeethEnc.com</div>
                    {h.link && <a className="hadith-link" href={h.link} target="_blank" rel="noreferrer">{ui.view} ↗</a>}
                  </div>
                );
              })}
            </div>

            {hadiths.length === 0 && <p className="section-subtitle">{ui.noResults}</p>}
            {hadiths.length > limit && (
              <button className="btn-secondary load-more" onClick={() => setLimit(l => l + PAGE_SIZE)}>{ui.more}</button>
            )}
          </>
        )}

        <p className="credit-line">
          {ui.credit} <a href="https://hadeethenc.com" target="_blank" rel="noreferrer">HadeethEnc.com</a>
          {' · '}<a href="https://islamhouse.com" target="_blank" rel="noreferrer">IslamHouse.com</a>
        </p>
      </section>
    </div>
  );
}

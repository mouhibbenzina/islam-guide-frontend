import React, { useEffect, useMemo, useState } from 'react';
import { useLang } from '../LangContext';

const PAGE_SIZE = 20;
const DATA_URL = `${process.env.PUBLIC_URL || ''}/data/hadiths.json`;

export default function Hadiths() {
  const { lang } = useLang();
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    let alive = true;
    fetch(DATA_URL)
      .then(r => { if (!r.ok) throw new Error('load failed'); return r.json(); })
      .then(d => { if (alive) setData(d); })
      .catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, []);

  useEffect(() => { setLimit(PAGE_SIZE); }, [query, lang]);

  const ui = {
    en: { title: 'Prophetic Hadiths', sub: 'Words of Prophet Muhammad ﷺ — from the Encyclopedia of Translated Prophetic Hadiths', search: 'Search a hadith…', more: 'Load more', showing: 'hadiths', noResults: 'No hadith found.', loading: 'Loading the hadiths…', error: 'Unable to load the hadiths.', credit: 'Translated hadiths:', source: 'Source:', view: 'View on HadeethEnc' },
    fr: { title: 'Hadiths Prophétiques', sub: 'Paroles du Prophète Muhammad ﷺ — Encyclopédie des Hadiths Prophétiques Traduits', search: 'Rechercher un hadith…', more: 'Afficher plus', showing: 'hadiths', noResults: 'Aucun hadith trouvé.', loading: 'Chargement des hadiths…', error: 'Impossible de charger les hadiths.', credit: 'Hadiths traduits :', source: 'Source :', view: 'Voir sur HadeethEnc' },
    ar: { title: 'الأحاديث النبوية الشريفة', sub: 'أقوال النبي محمد ﷺ — موسوعة الأحاديث النبوية المترجمة', search: 'ابحث في الأحاديث…', more: 'عرض المزيد', showing: 'حديث', noResults: 'لم يتم العثور على أحاديث.', loading: 'جارٍ تحميل الأحاديث…', error: 'تعذّر تحميل الأحاديث.', credit: 'الأحاديث المترجمة:', source: 'المصدر:', view: 'عرض في موسوعة الأحاديث' },
  }[lang];

  const hadiths = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.hadiths.filter(h => {
      if (lang !== 'ar' && !h[lang]) return false;
      if (!q) return true;
      const text = lang === 'ar' ? h.arabic : h[lang];
      return text.toLowerCase().includes(q) || (h.source || '').toLowerCase().includes(q);
    });
  }, [data, query, lang]);

  return (
    <div className="page-wrapper">
      <section className="section">
        <h2 className="section-title">{ui.title}</h2>
        <p className="section-subtitle">{ui.sub}</p>

        {!data && !failed && <p className="section-subtitle">{ui.loading}</p>}
        {failed && <p className="section-subtitle">{ui.error}</p>}

        {data && (
          <>
            <div className="quran-toolbar">
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder={ui.search} className="input-field" aria-label={ui.search} />
              <span className="result-count">{hadiths.length} {ui.showing}</span>
            </div>

            <div className="hadith-list">
              {hadiths.slice(0, limit).map(h => (
                <div className="hadith-card" key={h.id}>
                  <div className="hadith-arabic">{h.arabic}</div>
                  {lang !== 'ar' && <div className="hadith-text">{h[lang]}</div>}
                  <div className="hadith-meta">
                    {h.source && <span className="hadith-source">{h.source}</span>}
                    {h.grade && <span className="hadith-narrator">{h.grade}</span>}
                  </div>
                  {h.link && (
                    <a className="hadith-link" href={h.link} target="_blank" rel="noreferrer">{ui.view} ↗</a>
                  )}
                </div>
              ))}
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

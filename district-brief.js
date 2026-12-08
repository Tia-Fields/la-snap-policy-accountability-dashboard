(() => {
  'use strict';

  const ledgerUrl = 'https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/blob/main/SOURCES.md';
  const ageReportUrl = 'https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Age.pdf';
  const number = new Intl.NumberFormat('en-US');
  const percent = new Intl.NumberFormat('en-US', {maximumFractionDigits: 1});
  let dialog;
  let assets;
  let generation = 0;

  function tag(name, value, className) {
    const el = document.createElement(name);
    if (value !== undefined) el.textContent = value;
    if (className) el.className = className;
    return el;
  }

  function link(label, url) {
    const a = tag('a', label);
    a.href = url;
    return a;
  }

  function sourceLine(parent, label, url) {
    const line = tag('p');
    line.append(link(label, url));
    parent.append(line);
  }

  async function getJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to load ' + url);
    return res.json();
  }

  function getAssets() {
    if (!assets) {
      assets = Promise.all([
        getJson('data/district-parishes.json'), getJson('data/parish-child-participation.geojson')
      ]).then(([crosswalk, collection]) => ({
        crosswalk,
        parishes: new Map(collection.features.map(({properties: p}) => [String(p.geoid), p]))
      })).catch(error => { assets = null; throw error; });
    }
    return assets;
  }

  function createDialog() {
    const style = document.createElement('style');
    style.textContent = `
      #districtBriefDialog{color:#162e25;background:white;border:1px solid #cbd9d4;border-radius:14px;padding:0;width:min(49rem,94vw);max-height:90vh;max-height:90dvh;overflow:auto;margin:auto;font:15px/1.45 Inter,Arial,sans-serif}
      #districtBriefDialog::backdrop{background:rgb(13 31 24 / 65%)}
      #districtBriefDialog .db-actions{position:sticky;top:0;display:flex;justify-content:flex-end;gap:.5rem;padding:.65rem 1rem;background:white;border-bottom:1px solid #d8e2dd;z-index:1}
      #districtBriefDialog button{padding:.45rem .85rem;background:#005236;color:white;font:inherit;font-weight:700;border-radius:6px}
      #districtBriefDialog .db-close{background:#f0f5f2;color:#005236}
      #districtBriefDialog article{padding:1.25rem 1.75rem 1.5rem}
      #districtBriefDialog header{display:flex;align-items:center;gap:1rem;border-bottom:2px solid #005236;padding-bottom:.8rem}
      #districtBriefDialog header img{width:78px;max-height:48px;object-fit:contain}
      #districtBriefDialog h2{font-size:1.55rem;line-height:1.2;color:#003d31;font-weight:800;margin:0}
      #districtBriefDialog h3{font-size:1.05rem;font-weight:750;color:#005236;margin:1.1rem 0 .25rem}
      #districtBriefDialog p{margin:.3rem 0}
      #districtBriefDialog dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem;margin:.6rem 0 1rem}
      #districtBriefDialog dl div{padding:.65rem;border:1px solid #cbd9d4;border-radius:6px}
      #districtBriefDialog dt{font-size:.8rem;color:#425951}
      #districtBriefDialog dd{font-size:1.2rem;font-weight:800;color:#005236;margin:0}
      #districtBriefDialog .db-table-wrap{overflow-x:auto}
      #districtBriefDialog table{width:100%;border-collapse:collapse;font-size:.88rem;font-variant-numeric:tabular-nums}
      #districtBriefDialog th,#districtBriefDialog td{text-align:right;padding:.35rem;border-bottom:1px solid #d5e0da}
      #districtBriefDialog th:first-child,#districtBriefDialog td:first-child{text-align:left}
      #districtBriefDialog thead th{font-weight:700;color:#005236;background:#f0f6f3}
      #districtBriefDialog tbody th{font-weight:600}
      #districtBriefDialog .db-foot{font-size:.78rem;color:#40564e;margin-top:1rem}
      #districtBriefDialog a{color:#005236;text-decoration:underline;text-underline-offset:.15em}
      @media(max-width:500px){#districtBriefDialog article{padding:.9rem}#districtBriefDialog dl{gap:.25rem}#districtBriefDialog dl div{padding:.35rem}#districtBriefDialog dd{font-size:.95rem}#districtBriefDialog table{font-size:.77rem}#districtBriefDialog header img{width:56px}}
      @media print{
        body.district-brief-open{display:block!important;background:white!important;margin:0!important;min-height:0!important;height:auto!important;overflow:visible!important}
        body.district-brief-open > :not(#districtBriefDialog){display:none!important}
        #districtBriefDialog[open]{position:static!important;display:block!important;inset:auto!important;margin:0!important;width:100%!important;max-width:none!important;max-height:none!important;height:auto!important;overflow:visible!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important;contain:none!important;font:10pt/1.25 Inter,Arial,sans-serif}
        #districtBriefDialog::backdrop{display:none!important;background:white!important}
        #districtBriefDialog .db-actions,#districtBriefDialog .db-retry{display:none!important}
        #districtBriefDialog article{padding:0}
        #districtBriefDialog dl{margin:.3rem 0 .5rem}
        #districtBriefDialog h3{margin:.65rem 0 .2rem}
        #districtBriefDialog table{font-size:9pt}
        #districtBriefDialog th,#districtBriefDialog td{padding:.19rem .35rem}
        #districtBriefDialog .db-table-wrap{overflow:visible}
        #districtBriefDialog .db-foot{font-size:8pt;margin-top:.6rem}
        #districtBriefDialog tr,#districtBriefDialog header{break-inside:avoid}
      }`;
    document.head.append(style);
    const el = tag('dialog');
    el.id = 'districtBriefDialog';
    el.setAttribute('aria-labelledby', 'districtBriefTitle');
    const actions = tag('div', undefined, 'db-actions');
    const print = tag('button', 'Print or save PDF');
    print.type = 'button';
    print.addEventListener('click', () => window.print());
    const close = tag('button', 'Close', 'db-close');
    close.type = 'button';
    close.addEventListener('click', () => el.close());
    actions.append(print, close);
    el.append(actions, tag('article'));
    el.addEventListener('close', () => { document.body.classList.remove('district-brief-open'); });
    document.body.append(el);
    return el;
  }

  function fillParishTable(section, parishes) {
    const wrapper = tag('div', undefined, 'db-table-wrap');
    const table = tag('table');
    table.setAttribute('aria-label', 'Whole parish SNAP participation of children under 18');
    const headings = table.createTHead().insertRow();
    for (const label of ['Parish', 'July 2025', 'June 2026', 'Change in children', 'Change (%)']) {
      const th = tag('th', label); th.scope = 'col'; headings.append(th);
    }
    const body = table.createTBody();
    for (const p of parishes) {
      const row = body.insertRow();
      const th = tag('th', p.parish); th.scope = 'row'; row.append(th);
      const july = p.children_2025_07, june = p.children_2026_06;
      const delta = june - july;
      const pct = july ? (100 * delta / july) : null;
      for (const value of [number.format(july), number.format(june), number.format(delta), pct === null ? 'Unavailable' : percent.format(pct) + '%']) {
        row.insertCell().textContent = value;
      }
    }
    wrapper.append(table);
    section.append(wrapper);
  }

  window.showSnapDistrictBrief = async function (record) {
    if (!dialog) dialog = createDialog();
    const panel = dialog.querySelector('article');
    const generationAtOpen = ++generation;
    const heading = tag('h2', record.chamber + ' District ' + record.district);
    heading.id = 'districtBriefTitle';
    const logo = document.createElement('img');
    logo.src = 'IIL-Logo-Secondary-FullColor-SM.png';
    logo.alt = 'Invest in Louisiana';
    const header = tag('header');
    const title = tag('div');
    title.append(heading, tag('p', 'Louisiana SNAP district brief'));
    header.append(logo, title);
    const stats = tag('dl');
    for (const [label, value] of [['SNAP recipients, all ages',number.format(record.members)], ['SNAP cases',number.format(record.cases)], ['Monthly benefits', '$' + number.format(record.total)]]) {
      const item = tag('div'); item.append(tag('dt',label),tag('dd',value)); stats.append(item);
    }
    const parishes = tag('section');
    parishes.setAttribute('aria-live', 'polite');
    const contextTitle = tag('h3','Child SNAP participation in overlapping parishes');
    const status = tag('p', 'Loading parish counts…');
    parishes.append(contextTitle, status);
    const sources = tag('footer', undefined, 'db-foot');
    sources.append(tag('p','Tia Fields, Safety Net Policy Analyst • Invest in Louisiana'));
    const revision = tag('p');
    const time = tag('time', 'December 8, 2026 at 8:03 a.m. CST');
    time.dateTime = '2026-12-08T08:03:34-06:00';
    revision.append('Brief updated ', time, '. ');
    revision.append(link('Statewide child counts through October 2026', './#children'));
    sources.append(revision);
    sourceLine(sources, 'LDH district report, February 2, 2026 • Source notes', ledgerUrl + '#ldh-tina-bi-geocoded-snap-cases-by-legislative-district');
    panel.replaceChildren(header,tag('h3','District participation in December 2025'),stats,parishes,sources);
    document.body.classList.add('district-brief-open');
    if (!dialog.open) dialog.showModal();
    const print = dialog.querySelector('.db-actions button');
    print.disabled = true;
    try {
      const {crosswalk, parishes: byId} = await getAssets();
      if (generation !== generationAtOpen) return;
      const records = crosswalk.districts[record.chamber][String(record.district)].map(id => byId.get(id));
      if (records.some(p => !p || !Number.isFinite(p.children_2025_07) || !Number.isFinite(p.children_2026_06))) throw new Error('Incomplete parish data');
      records.sort((a,b) => a.parish.localeCompare(b.parish));
      status.textContent = 'Each row counts children under 18 receiving SNAP across the whole parish. The district figures above include participants of all ages.';
      fillParishTable(parishes, records);
      const ageSource = tag('p');
      ageSource.append(link('LDH parish counts by age, July 2025 through June 2026', ageReportUrl),
        ' · ', link('Download report', 'data/ldh-snap-recipients-by-age-sfy2026.pdf'));
      sources.append(ageSource);
      sourceLine(sources, 'Louisiana Legislature • District and parish boundaries for December 2025', crosswalk.sources[record.chamber].report + '#page=' + record.district);
    } catch {
      if (generation !== generationAtOpen) return;
      status.textContent = 'Parish figures could not be loaded. The district figures above are available to print.';
      const retry = tag('button', 'Retry parish data', 'db-retry');
      retry.type = 'button';
      retry.addEventListener('click', () => window.showSnapDistrictBrief(record));
      parishes.append(retry);
    } finally {
      if (generation === generationAtOpen) print.disabled = false;
    }
  };
})();

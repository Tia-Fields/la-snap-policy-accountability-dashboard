(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const integer = new Intl.NumberFormat('en-US');
  const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const monthLabel = month => monthFormat.format(new Date(month + '-01T12:00:00Z'));
  const key = month => month.replace('-', '_');
  const children = (p, month) => p['children_' + key(month)];
  const publicReport = 'data/ldh-snap-recipients-by-age-sfy2026.pdf';
  const percentFormat = value => Math.abs(value).toFixed(1) + '%';
  const signed = (value, formatter) => (value < 0 ? '−' : value > 0 ? '+' : '') + formatter(Math.abs(value));
  const create = (tag, text) => {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const option = (value, label) => {
    const el = create('option', label);
    el.value = value;
    return el;
  };
  const percentBins = [
    [0, 'Increase', '#ffb369'], [0, 'No change', '#ffffff'],
    [10, 'Decline below 10%', '#d9e9e6'], [20, 'Decline of 10% to under 20%', '#90ccba'],
    [30, 'Decline of 20% to under 30%', '#3da594'], [Infinity, 'Decline of 30% or more', '#005236']
  ];
  const countBins = [
    [0, 'Increase', '#ffb369'], [0, 'No change', '#ffffff'],
    [100, '1 to 99 fewer', '#d9e9e6'], [500, '100 to 499 fewer', '#90ccba'],
    [2000, '500 to 1,999 fewer', '#3da594'], [Infinity, 'Decline of 2,000 or more', '#005236']
  ];

  async function init() {
    const response = await fetch('data/parish-child-participation.geojson');
    if (!response.ok) throw new Error('Parish data unavailable');
    const geo = await response.json();
    const profiles = geo.features.map(f => f.properties).sort((a, b) => a.parish.localeCompare(b.parish));
    const byId = new Map(profiles.map(p => [p.geoid, p]));
    const months = Object.keys(profiles[0]).filter(k => /^children_\d{4}_\d{2}$/.test(k))
      .map(k => k.slice(9).replace('_', '-')).sort();
    const baseline = months[0];
    const period = $('parish-month'), metric = $('parish-metric'), selector = $('parish-select');
    months.slice(1).forEach(m => period.add(option(m, monthLabel(m))));
    profiles.forEach(p => selector.add(option(p.geoid, p.parish)));
    const params = new URLSearchParams(location.search);
    period.value = months.slice(1).includes(params.get('month')) ? params.get('month') : months[months.length - 1];
    selector.value = byId.has(params.get('parish')) ? params.get('parish') : '22033';
    metric.value = params.get('measure') === 'count' ? 'count' : 'percent';
    $('parish-interactive').hidden = false;
    $('parish-loading').hidden = true;

    function change(p) { return children(p, period.value) - children(p, baseline); }
    function pct(p) { return 100 * change(p) / children(p, baseline); }
    const measure = p => metric.value === 'count' ? change(p) : pct(p);
    const bins = () => metric.value === 'count' ? countBins : percentBins;
    function fillColor(p) {
      const v = measure(p), scale = bins();
      if (v >= 0) return scale[v === 0 ? 1 : 0][2];
      return scale.slice(2).find(bin => -v < bin[0])[2];
    }

    let redrawMap;
    function selectParish(geoid) {
      selector.value = geoid;
      renderProfile();
      if (redrawMap) redrawMap();
    }
    function renderProfile() {
      const p = byId.get(selector.value), difference = change(p);
      $('parish-name').textContent = p.parish + ' Parish';
      const movement = difference === 0 ? 'No change' :
        integer.format(Math.abs(difference)) + (difference < 0 ? ' fewer' : ' more') + ' (' + percentFormat(pct(p)) + ')';
      $('parish-stats').replaceChildren(
        create('strong', movement + '. '),
        document.createTextNode(integer.format(children(p, baseline)) + ' children in ' + monthLabel(baseline) +
          ' and ' + integer.format(children(p, period.value)) + ' in ' + monthLabel(period.value) + '.')
      );
      const peak = Math.max(1, ...months.map(m => children(p, m)));
      $('parish-trend').replaceChildren(...months.map(m => {
        const bar = create('span');
        bar.style.height = (100 * children(p, m) / peak) + '%';
        if (m === period.value) bar.className = 'active';
        return bar;
      }));
      $('parish-trend-dates').replaceChildren(create('span', monthLabel(baseline)), create('span', monthLabel(months[months.length - 1])));
      $('parish-month-caption').textContent = 'Monthly child SNAP counts in ' + p.parish + ' Parish';
      $('parish-history').replaceChildren(...months.map(m => {
        const tr = create('tr'), th = create('th', monthLabel(m)), td = create('td'), page = p['page_' + key(m)];
        th.scope = 'row';
        const link = create('a', String(page));
        link.href = publicReport + '#page=' + page;
        link.setAttribute('aria-label', monthLabel(m) + ', LDH source page ' + page);
        td.append(link); tr.append(th, create('td', integer.format(children(p, m))), td);
        return tr;
      }));
      const link = new URL(location.href);
      link.searchParams.set('parish', p.geoid);
      link.searchParams.set('month', period.value);
      link.searchParams.set('measure', metric.value);
      link.hash = 'parish-explorer';
      $('parish-share').href = link.href;
    }
    function renderRankings() {
      const filter = $('parish-search').value.trim().toLowerCase();
      const ranked = profiles.filter(p => p.parish.toLowerCase().includes(filter))
        .sort((a, b) => measure(a) - measure(b) || a.parish.localeCompare(b.parish));
      $('parish-end-header').textContent = monthLabel(period.value);
      $('parish-table-caption').textContent = 'Largest declines first, ranked by ' +
        (metric.value === 'percent' ? 'percentage change.' : 'change in number of children.');
      const rows = ranked.map(p => {
        const tr = create('tr'), th = create('th'), button = create('button', p.parish);
        th.scope = 'row'; button.type = 'button';
        button.addEventListener('click', () => { selectParish(p.geoid); selector.focus(); });
        th.append(button);
        tr.append(th, create('td', integer.format(children(p, baseline))), create('td', integer.format(children(p, period.value))),
          create('td', signed(change(p), v => integer.format(v))), create('td', signed(pct(p), percentFormat)));
        return tr;
      });
      if (!rows.length) {
        const tr = create('tr'), td = create('td', 'No matching parish.');
        td.colSpan = 5; tr.append(td); rows.push(tr);
      }
      $('parish-ranking-body').replaceChildren(...rows);
    }
    function render() {
      renderProfile();
      renderRankings();
      $('parish-map-summary').textContent = monthLabel(baseline) + ' to ' + monthLabel(period.value) + '. ' +
        (metric.value === 'percent' ? 'Percentage change from each parish’s July count.' : 'Difference between the two monthly counts.');
      $('parish-legend').replaceChildren(...bins().map(bin => {
        const swatch = create('i'), label = create('span');
        swatch.style.backgroundColor = bin[2]; label.append(swatch, document.createTextNode(bin[1])); return label;
      }));
      if (redrawMap) redrawMap();
    }
    selector.addEventListener('change', () => selectParish(selector.value));
    [period, metric].forEach(el => el.addEventListener('change', render));
    $('parish-search').addEventListener('input', renderRankings);
    render();

    if (window.L) {
      const map = L.map('parish-map', { scrollWheelZoom: false, zoomSnap: 0.1, maxZoom: 9, attributionControl: false });
      const style = feature => {
        const p = feature.properties;
        return { fillColor: fillColor(p), fillOpacity: 1, color: p.geoid === selector.value ? '#bb4f07' : '#45675d',
          weight: p.geoid === selector.value ? 3 : 0.65 };
      };
      const layer = L.geoJSON(geo, { style, onEachFeature: (feature, path) => {
        const p = feature.properties;
        path.bindTooltip(() => {
          const text = create('span');
          text.textContent = p.parish + ' Parish · ' + signed(change(p), v => integer.format(v)) + ' children (' + signed(pct(p), percentFormat) + ')';
          return text;
        }, { sticky: true });
        path.on('click', () => selectParish(p.geoid));
      }}).addTo(map);
      map.fitBounds(layer.getBounds(), { padding: [8, 8] });
      redrawMap = () => {
        layer.setStyle(style);
        layer.eachLayer(path => { if (path.feature.properties.geoid === selector.value) path.bringToFront(); });
      };
      redrawMap();
      return;
    }
    // Draw the same approved polygons when the external map library is unavailable.
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.style.cssText = 'width:100%;height:100%';
    const paths = [];
    let xmin = Infinity, ymin = Infinity, xmax = -Infinity, ymax = -Infinity;
    for (const feature of geo.features) {
      const shape = feature.geometry, p = feature.properties;
      const polygons = shape.type === 'MultiPolygon' ? shape.coordinates : [shape.coordinates];
      const path = document.createElementNS(ns, 'path');
      const rings = polygons.flat().map(ring => ring.map(([lon, lat], i) => {
        const x = lon * Math.cos(31 * Math.PI / 180), y = -lat;
        xmin = Math.min(xmin, x); xmax = Math.max(xmax, x); ymin = Math.min(ymin, y); ymax = Math.max(ymax, y);
        return (i ? 'L' : 'M') + x.toFixed(5) + ',' + y.toFixed(5);
      }).join('') + 'Z');
      path.setAttribute('d', rings.join(''));
      path.setAttribute('vector-effect', 'non-scaling-stroke');
      path.setAttribute('fill-rule', 'evenodd');
      const title = document.createElementNS(ns, 'title'); title.textContent = p.parish + ' Parish'; path.append(title);
      path.addEventListener('click', () => selectParish(p.geoid));
      svg.append(path); paths.push([path, p]);
    }
    svg.setAttribute('viewBox', [xmin - .05, ymin - .05, xmax - xmin + .1, ymax - ymin + .1].join(' '));
    $('parish-map').append(svg);
    redrawMap = () => paths.forEach(([path, p]) => {
      const selected = p.geoid === selector.value;
      path.setAttribute('fill', fillColor(p));
      path.setAttribute('stroke', selected ? '#bb4f07' : '#45675d');
      path.setAttribute('stroke-width', selected ? '3' : '.65');
      if (selected) svg.append(path);
    });
    redrawMap();
  }
  init().catch(() => {
    $('parish-loading').hidden = false;
    $('parish-loading').textContent = 'The parish map could not load. Use the monthly CSV or the LDH report below for the verified counts.';
  });
})();

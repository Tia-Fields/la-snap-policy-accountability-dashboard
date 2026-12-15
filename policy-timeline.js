(() => {
  'use strict';
  const level = document.getElementById('story-level');
  const category = document.getElementById('story-category');
  const milestone = document.getElementById('story-event');
  const back = document.getElementById('story-back');
  const next = document.getElementById('story-next');
  const detail = document.getElementById('story-detail');
  const status = document.getElementById('story-status');
  let matches = [];

  function show(index) {
    milestone.selectedIndex = index;
    milestone.disabled = !matches.length;
    back.disabled = index <= 0;
    next.disabled = index >= matches.length - 1;
    detail.hidden = !matches.length;
    if (!matches.length) {
      status.textContent = 'No matching milestones. Change a filter or choose All.';
      return;
    }

    const entry = matches[index];
    status.textContent = `Milestone ${index + 1} of ${matches.length} · ${entry.display_date} · ${entry.title}`;
    document.getElementById('story-meta').textContent =
      [entry.display_date, entry.level, entry.category].join(' · ');
    detail.querySelector('h4').textContent = entry.title;
    document.getElementById('story-summary').textContent = entry.summary;
    document.getElementById('story-impact').textContent = entry.verifiable_impact;
    const citation = entry.source_citation;
    const source = document.getElementById('story-source');
    if (citation.url.startsWith('https://')) {
      const link = document.createElement('a');
      link.href = citation.url;
      link.textContent = `${citation.organization} · ${citation.title}`;
      source.replaceChildren(link);
    } else {
      source.textContent = 'Primary source pending verification.';
    }
  }

  async function load() {
    const response = await fetch('data/hr1-timeline.json');
    if (!response.ok) throw new Error('Timeline unavailable');
    const entries = await response.json();
    // ISO dates sort chronologically, with undated TODO_VERIFY records last.
    entries.sort((a, b) => a.date.localeCompare(b.date));
    for (const [control, key] of [[level, 'level'], [category, 'category']]) {
      for (const value of new Set(entries.map(entry => entry[key]))) {
        control.add(new Option(value));
      }
      control.addEventListener('change', filter);
    }

    function filter() {
      matches = entries.filter(entry =>
        (!level.value || entry.level === level.value) &&
        (!category.value || entry.category === category.value));
      milestone.replaceChildren(...matches.map(entry =>
        new Option(`${entry.display_date} · ${entry.title}`, entry.id)));
      show(matches.length ? 0 : -1);
    }

    milestone.addEventListener('change', () => show(milestone.selectedIndex));
    back.addEventListener('click', () => show(milestone.selectedIndex - 1));
    next.addEventListener('click', () => show(milestone.selectedIndex + 1));
    filter();
    document.getElementById('story-browser').hidden = false;
    document.getElementById('story-fallback').hidden = true;
  }

  if (location.protocol !== 'file:') {
    load().catch(() => {
      document.getElementById('story-fallback').prepend('Interactive timeline unavailable. ');
    });
  }
})();

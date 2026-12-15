"""Check this dated dashboard and its archives offline with standard Python 3."""
import csv
import json
import re
from collections import Counter
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


def read(name):
    return (ROOT / name).read_text(encoding="utf8")


def facts(name):
    return json.loads(read(name))


def rows(name):
    with (ROOT / "data" / name).open(encoding="utf8", newline="") as handle:
        return list(csv.DictReader(handle))


class Dashboard(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.ids = []
        self.targets = []
        self.paths = []
        self.sections = []
        self.depth = 0
        self.dots = []
        self.labels = []
        self.controls = []
        self.tables = []
        self.in_table = False
        self.cell = None
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.append(a['id'])
        if tag == 'section':
            if self.depth == 0:
                self.sections.append(a.get('id'))
            self.depth += 1
        if tag in ('input', 'select'):
            self.controls.append(a['id'])
        if tag == 'label':
            self.labels.append(a['for'])
        if tag == 'circle' and 'data-point' not in a:
            self.dots.append((float(a['cx']), float(a['cy'])))
        if tag == 'table':
            self.in_table = True
            self.tables.append([])
        if self.in_table and tag == 'tr':
            self.tables[-1].append([])
        if self.in_table and tag in ('th', 'td'):
            self.cell = []
        for name in ['aria-labelledby', 'aria-describedby', 'aria-controls', 'for']:
            self.targets.extend(a.get(name, '').split())
        for name in ['href', 'src']:
            if name in a:
                link = urlsplit(a[name])
                if link.scheme or link.netloc:
                    assert link.scheme == 'https' and tag not in ('script', 'img'), a[name]
                elif link.path:
                    self.paths.append(link.path)
                elif link.fragment:
                    self.targets.append(link.fragment)

    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)

    def handle_endtag(self, tag):
        if tag == "section":
            self.depth -= 1
        if tag in ('th', 'td') and self.cell is not None:
            self.tables[-1][-1].append(''.join(self.cell).strip())
            self.cell = None
        if tag == 'table':
            self.in_table = False


def check_policy_timeline():
    entries = facts('data/hr1-timeline.json')
    ledger = read('SOURCES.md')
    by_id = {entry['id']: entry for entry in entries}
    assert len(by_id) == len(entries)
    for entry in entries:
        for field in ('id', 'date', 'display_date', 'title', 'summary', 'verifiable_impact'):
            assert entry[field].strip(), (entry['id'], field)
        assert entry['level'] in ('Federal', 'Louisiana', 'Both')
        assert entry['category'] in ('Legislation', 'Fiscal Impact', 'Administrative / Error Rate', 'Eligibility')
        citation = entry['source_citation']
        assert all(citation[k].strip() for k in ('organization', 'title', 'url'))
        if entry['date'] == 'TODO_VERIFY':
            assert 'TODO_VERIFY' in entry['summary'] and citation['url'] == 'TODO_VERIFY'
            continue
        day = date.fromisoformat(entry['date'])
        assert entry['display_date'] == f'{day:%B} {day.day}, {day.year}'
        assert citation['url'].startswith('https://') and citation['url'] in ledger

    rates = next(row for row in facts('data/payment-accuracy.json')['rows']
                 if row['federal_fiscal_year'] == 2025)
    for code in ('per', 'caper'):
        value = rates[f'louisiana_{code}_pct']
        assert f'{value:.2f}%' in by_id[code]['summary']
    assert by_id['administration']['date'] == '2026-10-01'
    assert '75%' in by_id['administration']['title']
    assert by_id['benefit-share']['date'] == '2027-10-01'
    assert f"{rates['louisiana_per_pct']:.2f}%" in by_id['benefit-share']['verifiable_impact']
    print('Checked', len(entries), 'policy milestones against the ledger and FY2025 rates.')


def main():
    check_policy_timeline()
    source = read('index.html')
    doc = Dashboard(source)
    # Keep the full byline in the opening view, independent of the footer.
    opening = source.split('id="overview"', 1)[1].split('<h1', 1)[0]
    byline = re.search(r'<p class="byline">(.*?)</p>', opening, re.S)
    assert byline, 'Restore the visible author credit above the headline.'
    credit = ' '.join(re.sub(r'<[^>]*>', '', byline.group(1)).split())
    assert credit.startswith('By Tia Fields, Safety Net Policy Analyst at Invest in Louisiana ')
    contributions = ['Development and coding', 'Research', 'Policy analysis', 'Spatial analysis']
    assert credit.endswith(' · '.join(contributions))
    for field in contributions:
        assert '<span>' + field + '</span>' in byline.group(1)
        assert field.lower() in ' '.join(read('CITATION.cff').lower().split())
    assert '<meta name="author" content="Tia Fields">' in source
    assert 'given-names: Tia' in read('CITATION.cff') and 'family-names: Fields' in read('CITATION.cff')
    assert doc.sections == ['overview', 'policy', 'children', 'drivers', 'error-rate',
                            'legislative-intelligence', 'usda-monthly', 'school-nutrition', 'methodology']
    assert doc.depth == 0 and len(set(doc.ids)) == len(doc.ids)
    assert not set(doc.targets).difference(doc.ids)
    assert sorted(doc.labels) == sorted(doc.controls)
    assert len(doc.tables) == 11 and all(len({len(row) for row in table}) == 1 for table in doc.tables)
    for name in doc.paths:
        assert (ROOT / name).is_file(), name
    assert '@@' not in source and source.count('February 1, 2028') == 1
    public = source + read('dashboard.js') + read('dashboard.css') + read('cep-exposure.js') + read('fiscal-simulator.js')
    assert not re.search(r'parish|legislative district|district-brief|HOUSE_GEO|SENATE_GEO|leaflet|arcgis|districts\.json', public, re.I)
    redirect = read('parish-arcgis.html')
    assert 'url=./index.html#children' in redirect and '<script' not in redirect
    print('Checked nine sections,', len(doc.tables), 'tables,', len(doc.ids), 'unique IDs,',
          len(doc.paths), 'local paths and the legacy redirect.')

    participants = rows('child-participation-monthly.csv')
    state = rows('statewide-snap-sfy2027.csv')
    assert len(participants) == 16 and len(state) == 4
    assert participants[5]['month'] == '2025-12' and participants[5]['total_recipients'] == '756072'
    for i, item in enumerate(participants):
        n = [int(item[key]) for key in ['children_under_18', 'adults', 'total_recipients']]
        assert n[0] + n[1] == n[2]
        assert doc.tables[1][i+1][1:4] == [f'{v:,}' for v in n]
        x, y = doc.dots[i]
        assert x == 34 + i*29 and abs(y - (46+(365000-n[0])*0.00153)) < 0.006
    for i, item in enumerate(state):
        assert item['recipients'] == participants[i+12]['total_recipients']
        assert doc.tables[2][i+1][1:] == [f"{int(item['households']):,}",
            f"{int(item['households_with_earned_income']):,}", f"${float(item['benefits_usd']):,.0f}"]
    for _, start, end, delta, pct in doc.tables[0][1:]:
        a, b, c = (int(v.replace(',', '')) for v in [start, end, delta])
        assert a-b == c and pct == f'{100*c/a:.1f}%'
    assert round(82959/184696*100, 1) == 44.9
    closures = rows('closure-events-monthly.csv')
    assert len(closures) == 12
    for row in closures:
        assert sum(int(row[k]) for k in list(row)[2:-1]) == int(row['total'])
    a, b = [sum(int(row[k]) for row in closures) for k in ('procedural', 'total')]
    assert (a, b) == (242560, 322048) and round(a*100/b, 1) == 75.3
    assert round((a-22448)*100/(b-27643), 1) == 74.8
    print('Checked all monthly participation points, household rows, comparisons and closure counts.')

    snap = facts('data/current-snapshot.json')
    federal = snap['usda_published_snapshot']['records']
    for i, key in enumerate(['persons', 'households', 'benefits_usd']):
        values = [r[key] for r in federal]
        text = doc.tables[8][i+1][1:]
        assert [int(v.replace('$','').replace(',','')) for v in text[:3]] == values
        a,b,c = values
        assert text[3:] == [f'Up {(c-b)*100/b:.1f}%', f'Down {(a-c)*100/a:.1f}%']
    assert snap['study_option']['report_requested_by'] == '2028-02-01'
    watch = facts('data/congressional-watch.json')
    assert snap['congressional_watch']['status'] == watch['status']
    assert watch['latest_vote']['roll_call'] == 307 and watch['latest_vote']['date'] == '2026-12-14'
    assert watch['verification']['senate_passage'].startswith('Pending')
    assert watch['verification']['enactment'].startswith('Pending')
    assert 'Interim step' in source and 'Final Senate passage and enactment pending verification' in source
    for key in ['senate','senate_cloture_log','house_passage_vote','senate_received_text','enacted_law']:
        assert watch['sources'][key] in source
    for row in facts('data/payment-accuracy.json')['rows'][1:]:
        assert round(row['louisiana_overpayment_pct'] + row['louisiana_underpayment_pct'],2) == row['louisiana_per_pct']
    assert round(1840.754476*.10 + 42.3,1) == 226.4
    bands = facts('data/cep-isp-bands.json')['bands']
    assert [sum(r[k] for r in bands) for k in ['eligible','adopting']] == [1275,1205]
    assert sum(r['adopting'] for r in bands[:3]) == 486
    print('Checked USDA changes, federal vote sources, study deadline, cost baseline and school totals.')

    archived = facts('archive/legislative-districts-2025-12.geojson')
    for chamber, count in [('House',105), ('Senate',39)]:
        subset = [r['properties'] for r in archived['features'] if r['properties']['chamber'] == chamber]
        assert len(subset) == len({r['district'] for r in subset}) == count
        assert sum(r['members'] for r in subset) == 710588
    assert 756072 - archived['recipients_per_chamber'] == archived['unreconciled_difference'] == 45484
    local = rows('parish-participation-monthly.csv')
    assert len(local) == 780 and len(Counter(r['month'] for r in local)) == 12
    for row in participants[:12]:
        subset = [r for r in local if r['month'] == row['month']]
        assert len(subset) == 65
        assert sum(int(r['children_under_18']) for r in subset) == int(row['children_under_18'])
    print('Checked both district archives and twelve statewide monthly reconciliations.')

if __name__ == '__main__':
    main()

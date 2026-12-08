# Louisiana SNAP Child Impact Dashboard

An interactive policy research dashboard following children's SNAP participation and program accuracy in Louisiana during implementation of H.R. 1.

**Policy Analysis & Research: Tia Fields, Safety Net Policy Analyst, Invest in Louisiana**

[Live dashboard](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/) · [Source and calculation ledger](SOURCES.md)

## Narrative and reporting periods

Children lead the page: original monthly participation, poverty context, and the latest published child comparison. Payment accuracy is the second major focus, followed by closure records, district data, policy options, and an illustrated timeline before methodology.

July 2025 remains the baseline. H.R. 1 was enacted July 4, 2025, and its provisions have different implementation dates. Timing alone does not establish causation. The latest review of parish participation was **December 7, 2026**. Reporting periods vary by source.

| Series | Reporting period |
| :--- | :--- |
| Original LDH child, adult, recipient and case series | Through June 2026 |
| LDH statewide benefit issuance | Through September 2026, the first quarter of state FY2027 |
| Published CBPP child comparison | October 2026 against July 2025 |
| USDA all age monthly snapshot | August 2026, initial and subject to revision |
| Census poverty context | 2025 ACS one year estimates |
| LDH closures | Effective August 2025 through July 2026 |
| Legislative districts | December 2025 benefit month |
| Latest USDA certified PER and CAPER | Federal FY2025 |

## Children and poverty context

All twelve monthly child observations were checked against the supplied original LDH recipients by age report. Children are recipients under 18. Statewide, regional and parish counts reconcile; statewide totals agree with the separate total recipient report.

| Finding | Value |
| :--- | ---: |
| July 2025 children | 363,165 |
| June 2026 children | 281,101 |
| Net decline from July to June | 82,064, or 22.6% |
| Children's share of the total decline | 48.2% |
| Children as a share of the July caseload | 45.1% |
| Parishes with fewer children in June than July | 64 of 64 |
| May to June child change | 1,032 more, or 0.4% |

The monthly chart shows the November decline, December rebound, and modest June increase. These are differences between monthly counts, not counts of unique children who exited or returned.

[Statewide monthly counts](data/child-participation-monthly.csv).

### Parish map and printable district briefs

The [parish explorer](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/#parish-explorer) displays the 64 parishes across twelve benefit months. Choose an endpoint to compare with July 2025, switch between number and percentage change, and select a parish for its monthly counts and exact LDH source pages. The [companion ArcGIS map](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/parish-arcgis.html) shares the same reviewed geographic data. The application help link leads to the state directory with current provider listings.

The district explorer provides a printable brief for each House and Senate district. December 2025 district figures cover all ages. Each overlapping parish has a separate row for its whole parish child count.

[Parish monthly counts](data/parish-participation-monthly.csv) · [GIS data](data/parish-child-participation.geojson) · [Archived LDH age report](data/ldh-snap-recipients-by-age-sfy2026.pdf) · [Parish methods and boundaries](SOURCES.md#parish-participation-review-of-december-7-2026)

The 2025 ACS estimates **259,925 Louisiana children below poverty**, out of 1,033,089 children for whom poverty status is determined. The calculated rate is **25.2%**, compared with **14.8%** nationally. The estimates were released October 29, 2026; counts reconcile across original Census tables B17020 and B17001.

This replaces the former fixed denominator SNAP chart. An expandable note cross references the LDH all age benchmark below 125 percent of poverty, **1,079,536**, against the 2025 ACS estimate at that threshold, **1,019,410**. LDH's poverty estimate year is unspecified. The difference is not a measured poverty change. Annual poverty populations and monthly SNAP counts do not identify the same people, so no takeup percentage or causal correlation is calculated.

[Poverty counts, definitions and original sources](data/child-poverty-context.json).

## Latest published child comparison

CBPP reports **82,959 fewer Louisiana children receiving SNAP in October 2026 than in July 2025**, a **23% decline**. It reports 184,696 fewer participants overall, also a 23% decline. Children accounted for 45% of the decrease. CBPP published these figures on November 24, 2026 and reports percentages rounded to whole numbers. [CBPP tracker, Louisiana row](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-republican-megabill).

The two child comparisons use July 2025 as their baseline. The June 2026 comparison uses the original LDH monthly counts. The October 2026 comparison uses the change published by CBPP.

The supporting USDA snapshot records **616,299 people**, **309,488 households** and **$119,414,859 in benefits** in August 2026. All three July figures are numerically unchanged in the November release. USDA labels July preliminary and August initial. [Release records and source links](data/current-snapshot.json).

## Louisiana benefit issuance

LDH reported $115,072,304 issued in July 2026, $116,670,847 in August and $121,397,294 in September. The three months total **$353,140,445**, or **$88,613,895 less** than July through September 2025, a **20.1% decline**. LDH excludes reinstated and reissued benefits. The December review used the indexed statewide table on page 1 of the agency report. [LDH monthly issuance by state fiscal year](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Ben_FY.pdf#page=1).

At that quarterly pace, a 10% state share of one year's benefits would be approximately **$141.3 million**. The scenario assumes four quarters with the same issuance. [Calculation and source limits](SOURCES.md#review-of-december-5-2026).

## Payment accuracy and FY2028

The general benefit cost share start is **October 1, 2027, the beginning of federal fiscal year 2028**, subject to statutory exceptions. States may elect FY2025 or FY2026 PER for that first year. Louisiana's FY2025 rate supports a 10 percent benefit share scenario, not a final FY2028 assessment.

| Louisiana measure | FY2024 | FY2025 |
| :--- | ---: | ---: |
| Overpayment component | 5.14% | 6.84% |
| Underpayment component | 1.48% | 1.30% |
| Payment error rate, PER | 6.62% | 8.14% |
| Case and procedural error rate, CAPER | 28.10% | 30.51% |

PER measures erroneous benefit dollars in participating cases. Overpayments and underpayments are added. It is not a fraud rate or a percentage of households with an error.

CAPER reviews denials, terminations, suspensions, and required procedures. A notice error can count even when the eligibility decision was correct. It is not the share of closures coded procedural or the percentage of eligible households wrongly denied.

FY2025 covers October 2024 through September 2025. The closure series provides two months of FY2025 and ten months of FY2026, with no complete matched annual observations. The dashboard keeps these measures separate and does not calculate a correlation coefficient or repeat annual rates across months.

FY2026 certified rates are the next checkpoint, normally due June 30, 2027 under federal rules, subject to the late state data exception. Future analysis should align closure effective months to federal fiscal years, use weighted annual shares, examine reinstatements, and track children's continued participation.

[Annual accuracy inputs and monitoring definitions](data/payment-accuracy.json).

## Supporting data and source limits

Closure records retain **322,048 events**, including **242,560 procedural events, or 75.3%**. Events cover all ages and are not unique households or child counts. Detailed coding uncertainty, matching monthly category totals, and the sensitivity check remain in SOURCES.md. The three requested caution and review panels are removed from the presentation flow.

The standalone redetermination section is removed. Earlier observations remain in repository history and source documentation where relevant.

The district explorer preserves all 105 House and 39 Senate districts, existing map geometry, search, sorting, filters, ranking and selection. December 2025 figures are total cases, participants and benefits. District child counts are not published in that dataset and are not estimated.

The December review recovered LDH benefit issuance through September from the indexed statewide report. The last verified LDH age table covers June, and the last verified closure report covers closures effective in July. Current source coverage and access limits are documented in [SOURCES.md](SOURCES.md#review-of-december-5-2026).

Published agency explanations use public linked statements. Private advocate correspondence is not a public source.

## Implementation and deployment

This is the existing static HTML application, with analytical inputs and geography embedded in index.html. The files in data/ provide downloadable inputs and source records, not an automatic feed. There is no current Airtable pipeline, backend, package manifest, custom deployment workflow, or repository agent instruction file in the inspected tree. The repository description's Airtable reference does not describe the implementation.

The page preserves the brand palette, Inter typography, Invest in Louisiana logo, attribution, navigation style, cards and district explorer. Chart.js, Leaflet, Tailwind CSS and fonts use the existing external providers. The requested changes replace the endpoint child chart with the complete monthly trend and introduce the Census comparison and child comparison wheels.

For a local preview:

    git clone https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard.git
    cd la-snap-policy-accountability-dashboard
    python3 -m http.server 8000

Open http://localhost:8000. Internet access is needed for the existing external libraries.

Publish through the existing main branch of **Tia-Fields/la-snap-policy-accountability-dashboard**. Managed GitHub Pages deploys the root of main. Verify the successful Pages run and actual live files after pushing; a branch update alone does not prove publication.

## Attribution and use

See [LICENSE](LICENSE) and [CITATION.cff](CITATION.cff). Reporting periods should accompany quoted findings. Original source links, calculations and limits are in [SOURCES.md](SOURCES.md).

**Tia Fields**
Safety Net Policy Analyst
Invest in Louisiana
Tia@investlouisiana.org

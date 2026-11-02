Louisiana SNAP Child Impact Dashboard

An interactive accountability tool tracking the decline in child SNAP participation in Louisiana following H.R.1, with statewide participation data, procedural closure analysis, district-level participation data, and federal payment error rate context.

Live dashboard: https://tia-fields.github.io/la-snap-policy-accountability-dashboard/

Policy Analysis & Research: Tia Fields, Safety Net Policy Analyst, Invest in Louisiana

What This Is

This dashboard documents a significant decline in Louisiana SNAP participation among children following the enactment of H.R.1 in July 2025.

Between July 2025 and June 2026, 82,064 Louisiana children were no longer receiving SNAP, a 22.6 percent decline in child participation. Children represented 45.1 percent of Louisiana's SNAP participants at the July 2025 baseline but accounted for 48.2 percent of the statewide decline.

The dashboard pairs that headline with the administrative machinery behind SNAP case closures: procedural closures, eligibility-related closures, and the federal payment error rate that determines Louisiana's exposure to the new federal cost-sharing framework.

The dashboard does not claim that H.R.1 alone caused the observed decline. It documents the timing and scale of the change and presents administrative closure and payment-error data that provide important context for understanding the policy environment.

It is a static HTML application with analytical inputs embedded in index.html and no backend or live data pipeline. Chart.js, Leaflet, Tailwind CSS, and Inter are loaded from external providers. The repository description's reference to an Airtable pipeline does not describe the current implementation.

Review of November 2, 2026

July 2025 remains the fixed baseline. H.R. 1 was enacted July 4, 2025; its provisions have different implementation dates. The content review date does not advance an observation cutoff.

New Published Data

The latest data section now appears before the historical LDH analysis, with two distinct published snapshots:

September 2026: CBPP's public tracker directly reports 67,391 fewer Louisiana children and 154,090 fewer total participants since July 2025. CBPP publishes each decline as 19 percent and children's share of the decline as 44 percent. Those are attributed secondary calculations, with the published whole percentage precision retained. They are not reconstructed September recipient counts or new original LDH chart observations. The tracker was updated October 23 using state data as of October 22.

July 2026: Original USDA tables report 613,661 Louisiana recipients, 309,714 households, and $115,648,323 in benefits. Relative to June in those same federal tables, recipients fell by 12,914, or 2.1 percent; households fell by 6,989, or 2.2 percent; benefits fell by $2,741,989, or 2.3 percent. The federal July 2025 to July 2026 recipient decline is 186,385, or 23.3 percent. The tables are dated October 9 and label the newest observations as preliminary or initial, subject to revision.

The federal recipient series differs from LDH's published series. For example, USDA reports 800,046 recipients in July 2025 versus LDH's 805,633. The dashboard does not splice those sources or use federal totals to estimate children. Exact inputs and source labels are preserved in data/current-snapshot.json and SOURCES.md.

Original LDH Series

Original LDH participation and renewal observations remain through June 2026. Closure observations remain through July 2026 effective dates, from reports dated July 2025 through June 2026. District data remain the December 2025 benefit month. USDA's latest listed certified payment error rate is FY2025.

The newer LDH statistics index returned HTTP 403 with Cloudflare error code 1010 in the renewed check. This automated access restriction prevented retrieval of the original newer tables; it does not establish that reports are unpublished. Original LDH reports for July 2026 onward are still needed before extending the monthly charts, and October publication availability remains undetermined. November 2 is the review date, not an observation month.

The original total recipient and case series, June earned income household figures, closure categories, and USDA rates were independently rechecked. Child, renewal, and benefit observations retain their earlier source provenance where a current original report could not be retrieved. SOURCES.md records those distinctions and the reports still needed.

The update adds an illustrated timeline before Methodology, explicit comparison labels, a more precise closure caveat, direct source links, accessible chart descriptions, and a fallback that keeps district controls available if Chart.js fails to load. Existing colors, typography, logo, attribution, district observations, map geometry, navigation styling, and chart types are preserved.

Historical LDH Findings Through June 2026
Metric	Value	Meaning
Net change in child participation	82,064 fewer	Decline from 363,165 children in July 2025 to 281,101 in June 2026
Child participation decline	22.6%	Decline in child participation over the same period
Children's share of total losses	48.2%	Children represented 45.1% of the baseline caseload
Total participants lost	170,227	Statewide decline in SNAP participation over the analyzed period
Procedural closure events	242,560	Recorded events in procedural categories, not unique households or people across months
Procedural share of closures	75.3%	Share of reported closures classified as procedural
Income-based closures	16,017	Closures classified under income-related eligibility reasons
FY2025 payment error rate	8.14%	Louisiana's federally certified FY2025 SNAP payment error rate
FY2024 payment error rate	6.62%	Louisiana's federally certified FY2024 rate
FRAC reference exposure	$226.4M	Illustrative benefit share plus additional administrative costs; components have different statutory start years

Note: The statewide participant figures and closure totals are based on different reporting periods and should not be interpreted as a single matched cohort.

What the Dashboard Shows
Child Impact

The Child Impact section compares child SNAP participation at the July 2025 baseline with the June 2026 level.

The dashboard reports:

363,165 children receiving SNAP in July 2025
281,101 children receiving SNAP in June 2026
82,064 fewer children
22.6 percent decline

Both participation endpoints are published agency figures. The loss and percentage decline are calculations from those endpoints; the baseline is not back-calculated from the percentage decline.

Children represented approximately 45.1 percent of all SNAP participants at the July 2025 baseline and accounted for 48.2 percent of the total statewide participant decline through June 2026.

The dashboard also presents economic context, including SNAP participation relative to a fixed 125-percent-of-poverty population benchmark and average monthly benefits per recipient.

What Closure Records Show

The closure section separates procedural closures from eligibility-related closures.

For the analyzed reporting period, the dashboard identifies:

322,048 reported closures
242,560 procedural closures
16,017 income-based closures
55,412 other eligibility closures
7,963 client-request closures
96 sanction closures

Procedural closures account for 75.3 percent of the reported closure total.

The closure data should be interpreted carefully. A procedural closure indicates that a case closed under a procedural category; it does not establish that the household remained eligible at the moment of closure. The data therefore document the type of administrative closure rather than proving the eligibility status of every household that closed.

District Data

The district section provides SNAP participation data for all 144 Louisiana legislative seats:

105 House districts
39 Senate districts

The district dataset is a December 2025 snapshot and reports total SNAP participants, cases, and benefits by legislative district.

The state does not publish SNAP child participation at the legislative-district level. The dashboard therefore reports total participation only and does not fabricate district-level child counts.

Cost-Shift Pressure

The dashboard tracks Louisiana's federally certified SNAP payment error rate over time.

Louisiana's certified rate increased from:

6.62 percent in FY2024
to 8.14 percent in FY2025

The FY2025 rate falls in the band associated with a 10 percent state share. For FY2028, states may elect FY2025 or FY2026. The FY2025 scenario does not settle Louisiana's final FY2028 assessment.

The dashboard estimates potential state exposure using specified benefit-issuance and administrative-cost assumptions. These are scenario estimates, not forecasts of an exact future state payment.

The FRAC reference estimate is approximately $226.4 million, consisting of:

approximately $184.1 million in benefit cost exposure
approximately $42.3 million in administrative cost exposure

The administrative component is additional exposure, not the total state administrative share. Federal administrative reimbursement fell to 25 percent on October 1, 2026. The general benefit sharing start under enacted law is October 1, 2027, subject to statutory exceptions.

The dashboard also provides sensitivity calculations using more recent issuance levels.

Important Data-Quality Note on Closure Reports

The closure analysis aggregates monthly LDH SNAP closure reports.

The November 2025 and January 2026 reports concern closures effective December 2025 and February 2026, respectively. They have identical major category totals but different detailed reason codes. The discrepancy remains unresolved. Excluding the February effective month solely as a sensitivity check:

the closure total falls from 322,048 to 294,405
the procedural total becomes 220,112 and the share changes from 75.3 percent to approximately 74.8 percent

This does not materially change the conclusion that procedural closures constitute the large majority of reported closures, but it does affect the absolute closure count.

The dashboard retains the published rows. This sensitivity check does not establish that either report is a duplicate.

A Note on Causation

The dashboard documents an observed decline in SNAP participation following the enactment of H.R.1. It does not claim that the timing alone proves causation.

The analysis does not use:

a comparison state
a counterfactual model
a synthetic control
a formal causal identification strategy
a household-level causal analysis

The purpose is instead to place the observed participation decline alongside administrative closure patterns, economic indicators, and the federal payment-error-rate framework so that policymakers and the public can evaluate the evidence together.

Data Sources

All figures are drawn from public records and are linked to their source in the dashboard's methodology section.

Louisiana Department of Health

Louisiana Department of Health SNAP Program Statistics, 2025–2026

Source for statewide SNAP participation, caseload trends, closure reasons, benefit amounts, and Louisiana's payment error rate reporting.

USDA Food and Nutrition Service

USDA Food and Nutrition Service, SNAP Quality Control Payment Error Rates

Source for the federally certified historical payment error rate series.

The dashboard uses the federally certified Louisiana rates for FY2017–FY2025. FY2020 and FY2021 are not included in the historical series because national SNAP Quality Control measurement was suspended during the pandemic.

Center on Budget and Policy Priorities

Center on Budget and Policy Priorities

Source for analysis of Louisiana's child SNAP participation, economic context, and the federal SNAP payment-error-rate cost-sharing framework.

Methodology Notes
Child Participation

The July 2025 and June 2026 child participation endpoints are published agency figures:

July 2025: 363,165
June 2026: 281,101

The dashboard calculates:

363,165 − 281,101 = 82,064 children

and:

82,064 ÷ 363,165 = 22.6 percent

The child loss figure is therefore an author calculation from two published endpoints, not a back-calculated baseline.

Total Participation

The statewide participation comparison uses the monthly LDH SNAP participation series. Three comparisons are labeled separately:

July 2025 to June 2026: 170,227 fewer recipients, or a 21.1 percent decline from the fixed baseline.

June 2025 to June 2026: 166,484 fewer recipients, or a 20.8 percent year over year decline.

May to June 2026: 2,677 more recipients, or a 0.4 percent monthly increase.

These are differences between monthly administrative counts, not a longitudinal count of unique people who left SNAP.

Because the statewide participation series, child series, closure series, and district dataset cover different reporting periods, they should not be interpreted as a single matched administrative cohort.

Closure Data

Closure totals are calculated from monthly LDH closure reports covering the dashboard's analyzed reporting period.

Closure categories are reported as provided by the agency. The dashboard does not reinterpret procedural closures as affirmative findings of eligibility or ineligibility.

The unresolved matching major category totals for closures effective December 2025 and February 2026 are disclosed beside the closure chart and in the methodology. Report month and effective month are recorded separately.

District Data

District participation figures are not estimates. They are reported administrative participation data for December 2025.

The state does not publish child participation by legislative district, so no district-level child figures are calculated or fabricated.

Payment Error Rates

Historical payment error rates are federally certified USDA figures.

The FY2024 rate is 6.62 percent and the FY2025 rate is 8.14 percent.

The dashboard distinguishes certified federal rates from any earlier state-reported or provisional rates.

Cost Exposure

The state-exposure figures are illustrative calculations based on the federal cost-sharing framework and stated benefit-issuance and administrative-cost assumptions.

They should be understood as estimated exposure under specified assumptions, not as a prediction of Louisiana's exact future liability.

Actual costs may vary based on future SNAP issuance, payment error rates, administrative expenditures, federal implementation rules, and changes in caseload or benefit levels.

Running Locally

No build step or backend is required. Internet access is needed for the existing external chart, map, style, and font dependencies.

git clone https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard.git
cd la-snap-policy-accountability-dashboard
open index.html


Or serve it for a local preview that matches GitHub Pages behavior:

python3 -m http.server 8000


Then visit:

http://localhost:8000

Deploying with GitHub Pages

Publish changes to the existing main branch in Tia-Fields/la-snap-policy-accountability-dashboard.

The November 2 inspection found no AGENTS.md, package manifest, custom Actions workflow, or data pipeline in the tracked tree. GitHub reports a successful managed "pages build and deployment" workflow from main. The live HTML matched commit 533461a405d1f4e3ab71926122a9f2b253ce16ad before this update. Preserve this deployment process.

In the repository, go to:

Settings → Pages

Under Source, select:

Deploy from a branch → main → root folder

Save. The site publishes at the GitHub Pages URL after deployment.

Tech
Single-file HTML
No backend
Tailwind CSS via CDN
Chart.js via CDN
Inter typeface
All analytical data embedded inline in the page; monthly recipient inputs generate the poverty coverage series and monthly closure categories generate the closure chart totals
No database or external API required for dashboard operation

The self-contained architecture allows the dashboard to be independently inspected, hosted, audited, and forked.

License and Use

The data presented here are public-record data sourced from LDH, USDA FNS, and CBPP. This dashboard is a policy research and public accountability tool.

See LICENSE for the code license and CITATION.cff for how to cite the analysis.

If you reference or build on this work, attribution to Tia Fields, Safety Net Policy Analyst, Invest in Louisiana, is appreciated.

Contact

Tia Fields
Safety Net Policy Analyst
Invest in Louisiana
Tia@investlouisiana.org

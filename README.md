Louisiana SNAP Child Impact Dashboard

An interactive accountability tool tracking the decline in child SNAP participation in Louisiana following H.R.1, with statewide participation data, procedural closure analysis, district-level participation data, and federal payment error rate context.

Live dashboard: https://tia-fields.github.io/la-snap-policy-accountability-dashboard/

Policy Analysis & Research: Tia Fields, Safety Net Policy Analyst, Invest in Louisiana

What This Is

This dashboard documents a significant decline in Louisiana SNAP participation among children following the enactment of H.R.1 in July 2025.

Between July 2025 and June 2026, 82,064 Louisiana children were no longer receiving SNAP, a 22.6 percent decline in child participation. Children represented 45.1 percent of Louisiana's SNAP participants at the July 2025 baseline but accounted for 48.2 percent of the statewide decline.

The dashboard pairs that headline with the administrative machinery behind SNAP case closures: procedural closures, eligibility-related closures, and the federal payment error rate that determines Louisiana's exposure to the new federal cost-sharing framework.

The dashboard does not claim that H.R.1 alone caused the observed decline. It documents the timing and scale of the change and presents administrative closure and payment-error data that provide important context for understanding the policy environment.

It is built as a single self-contained HTML file with no backend, so it loads instantly, can be hosted anywhere, audited line by line, and forked without dependencies.

Key Findings
Metric	Value	Meaning
Children lost from SNAP	82,064	Decline from 363,165 children in July 2025 to 281,101 in June 2026
Child participation decline	22.6%	Decline in child participation over the same period
Children's share of total losses	48.2%	Children represented 45.1% of the baseline caseload
Total participants lost	170,227	Statewide decline in SNAP participation over the analyzed period
Procedural closures	242,560	Cases closed through procedural categories during the analyzed reporting period
Procedural share of closures	75.3%	Share of reported closures classified as procedural
Income-based closures	16,017	Closures classified under income-related eligibility reasons
FY2025 payment error rate	8.14%	Louisiana's federally certified FY2025 SNAP payment error rate
FY2024 payment error rate	6.62%	Louisiana's federally certified FY2024 rate
Estimated FY2028 state exposure	$226.4M	Illustrative annual exposure under the dashboard's stated cost-share assumptions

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

What Is Driving It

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

The FY2025 rate places Louisiana in the federal cost-sharing band associated with a 10 percent state share of SNAP benefit costs under the framework described in the dashboard.

The dashboard estimates potential state exposure using specified benefit-issuance and administrative-cost assumptions. These are scenario estimates, not forecasts of an exact future state payment.

The FY2028 illustrative estimate is approximately $226.4 million annually, consisting of:

approximately $184.1 million in benefit cost exposure
approximately $42.3 million in administrative cost exposure

The dashboard also provides sensitivity calculations using more recent issuance levels.

Important Data-Quality Note on Closure Reports

The closure analysis aggregates monthly LDH SNAP closure reports.

The dashboard identifies a potential duplication between the December 2025 and February 2026 reports. If the February report is excluded as a duplicate:

the closure total falls from 322,048 to 294,405
the procedural share changes from 75.3 percent to approximately 74.8 percent

This does not materially change the conclusion that procedural closures constitute the large majority of reported closures, but it does affect the absolute closure count.

The dashboard therefore treats the reported total transparently rather than silently removing a potentially duplicated report.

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

The statewide participation comparison uses the monthly LDH SNAP participation series. The statewide participant-loss figure is calculated from the applicable beginning and ending reporting-period values.

Because the statewide participation series, child series, closure series, and district dataset cover different reporting periods, they should not be interpreted as a single matched administrative cohort.

Closure Data

Closure totals are calculated from monthly LDH closure reports covering the dashboard's analyzed reporting period.

Closure categories are reported as provided by the agency. The dashboard does not reinterpret procedural closures as affirmative findings of eligibility or ineligibility.

A potential duplicate between the December 2025 and February 2026 closure reports is disclosed in the dashboard and methodology.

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

No build step, no dependencies, no server required.

git clone https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard.git
cd la-snap-policy-accountability-dashboard
open index.html


Or serve it for a local preview that matches GitHub Pages behavior:

python3 -m http.server 8000


Then visit:

http://localhost:8000

Deploying with GitHub Pages

Push to the main branch.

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
All analytical data embedded inline in the page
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

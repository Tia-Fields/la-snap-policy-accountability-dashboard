# Data Sources, Methodology, and Lineage

This document identifies the source, calculation method, and limitations of the figures presented in the Louisiana SNAP Child Impact Dashboard. Its purpose is to make the analysis auditable. A reader, policymaker, researcher, or journalist should be able to distinguish between figures published directly by government agencies, figures calculated from published data, and estimates or contextual analysis produced by outside organizations.

## Review of November 2, 2026

The fixed baseline remains July 2025, the month in which H.R. 1 was enacted on July 4. Implementation dates differ by provision. The content review date is separate from every observation cutoff.

### New published snapshots added in the second November 2 refresh

The top of the dashboard now displays two newer published snapshots. Their source identities and reporting months stay separate from the historical LDH series. No September endpoint has been reconstructed, and the original LDH monthly charts have not been extended using secondary calculations.

**September 2026, CBPP published comparison.** The [public tracker](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-harmful-2025), updated October 23 with state agency data as of October 22, directly reports Louisiana's change since July 2025: 67,391 fewer children and 154,090 fewer total participants. It publishes both declines as 19 percent and children's share of the decline as 44 percent. Those percentages are displayed with CBPP's original whole number precision. These are attributed secondary findings, not independently retrieved September LDH observations. No new total, child, or adult endpoint is inferred from them.

**July 2026, original USDA snapshot.** The [official federal index](https://fns-prod.azureedge.us/pd/supplemental-nutrition-assistance-program-snap), updated October 20, identifies July 2026 as its latest month. The three original tables are dated October 9, 2026. Each has one page, with a Louisiana row:

* [Persons](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-persons-10.pdf)
* [Households](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-households-10.pdf)
* [Benefits](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-benefits-10.pdf)

| Federal observation | Persons | Households | Benefits |
| :--- | ---: | ---: | ---: |
| July 2025 | 800,046 | 393,849 | $147,901,883 |
| June 2026, preliminary | 626,575 | 316,703 | $118,390,312 |
| July 2026, initial | 613,661 | 309,714 | $115,648,323 |

The federal monthly comparisons use June and July from these same tables. Persons fell by 12,914, or 2.1 percent; households fell by 6,989, or 2.2 percent; benefits fell by $2,741,989, or 2.3 percent. The separate July 2025 to July 2026 federal recipient decline is 186,385, or 23.3 percent. Percent changes divide the difference by the earlier observation and round to one decimal place. July benefits display as $115.6 million, with the exact amount beside the card.

USDA warns that June and July observations are preliminary, subject to significant revision, and may include disaster assistance. Its Louisiana recipient counts differ from LDH's original table: July 2025 is 800,046 federally versus 805,633 in LDH, and June 2026 is 626,575 federally versus 635,406 in LDH. No retrieved official explanation reconciles the Louisiana differences. The dashboard therefore retains both source identities, uses each source's own comparison values, and does not connect the federal July point to the LDH June point. Federal totals provide no child breakdown.

The exact inputs, source URLs, cutoff dates, status labels, and missing endpoint fields are recorded in [data/current-snapshot.json](data/current-snapshot.json). This file is a provenance record for the embedded display, not an automated pipeline.

| Series | Displayed cutoff | Verification in this review |
| :--- | :--- | :--- |
| CBPP published participation changes | September 2026 | Public Louisiana row checked; secondary source clearly attributed; no original monthly endpoint inferred |
| USDA persons, households, and benefits | July 2026 | Three original federal tables retrieved; preliminary status and separate comparison basis disclosed |
| Total recipients and cases | June 2026 | Original two page LDH table retrieved; twelve monthly observations reconciled |
| Children and adults | June 2026 | Historical inputs retained from the earlier dashboard review; current June original age table not retrieved |
| Renewal outcomes | June 2026 | Historical monthly series retained; current original table not retrieved |
| Earned income households | June 2026 | Original June statewide row rechecked; July baseline retained from the historical series and matched by the available older official summary |
| Benefits | June 2026 | Historical observations and fiscal totals retained; accessible cached summary stopped at April |
| Closure events | Effective July 2026 | Original twelve report series rechecked; report months July 2025 through June 2026 |
| District observations | December 2025 benefit month | Existing 144 records preserved and map attributes reconciled; no new district observation claimed |
| Certified payment error rates | Federal FY2025 | All displayed Louisiana and national certified rates rechecked against original USDA tables |
| FRAC fiscal reference | August 2026 publication using federal FY2025 issuance | Original FRAC table rechecked |

CBPP's downloadable workbook links to the [LDH FY2027 statistics index](https://ldh.la.gov/page/program-statistics-2026-2027). The renewed retrieval returned HTTP 403 with Cloudflare error code 1010, establishing an automated access restriction. Retrieval stopped without bypassing that restriction. This is an access gap, not evidence that later reports are unpublished. CBPP's directly published changes are shown in the new attributed snapshot, while the original LDH monthly series retains its earlier cutoff.

Reports needed before extending the original LDH monthly series:

1. Original children and adults tables for July, August, and September 2026, plus a current FY2026 age table to repeat the June endpoint check.
2. Original total recipient, case, benefit issuance, renewal, and earned income household tables for July 2026 onward.
3. Closure reports after the June 2026 report, with report dates and effective dates checked separately.
4. A current FY2027 index check to establish whether October 2026 has been released.

Some official URLs returned HTTP 403 intermittently. A successful indexed official table was usable as evidence; a later failed retrieval did not establish that the source had changed. Older cached versions of the age and fiscal summary files were not used to invalidate later historical observations. Links are retained when access is restricted, with the limitation recorded here.

### Exact original tables checked

* [LDH cases and recipients](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Cases_Rec.pdf): cases on page 1, recipients on page 2. Downloaded PDF SHA256: `f61c2ae50b24fcb1a5469b661e52588e43be87d86b5e9c43c8642f12373607df`.
* [LDH cases by parish and region](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Cases.pdf): twelve monthly case columns through June 2026.
* [LDH households with earned income](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_HH_Earned_Income.pdf): June statewide row on page 2, May row on page 4.
* [LDH closure reasons](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Closures.pdf): twelve pages in reverse report order. Page 1 is the June 2026 report for closures effective July 2026; page 12 is the July 2025 report for closures effective August 2025.
* [LDH child and adult table](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Age.pdf) and [fiscal summary](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_SFY_Totals.pdf): only older cached versions were retrieved. June child, renewal, and benefit observations retain their earlier provenance.

### Verified monthly recipients and cases

These are original agency observations, not reconstructed values. The July baseline is unchanged. The poverty coverage chart is calculated from these recipient counts divided by the retained fixed benchmark of 1,079,536, rounded to one decimal place.

| Month | Cases | Recipients |
| :--- | ---: | ---: |
| July 2025 | 396,857 | 805,633 |
| August 2025 | 393,967 | 798,708 |
| September 2025 | 391,469 | 792,769 |
| October 2025 | 387,703 | 785,992 |
| November 2025 | 361,823 | 721,294 |
| December 2025 | 371,568 | 756,072 |
| January 2026 | 356,665 | 721,660 |
| February 2026 | 343,264 | 686,237 |
| March 2026 | 322,751 | 643,292 |
| April 2026 | 321,021 | 637,574 |
| May 2026 | 319,677 | 632,729 |
| June 2026 | 320,603 | 635,406 |

The same original table reports June 2025 cases of 395,732 and recipients of 801,890. The distinct recipient comparisons are:

* July baseline: 805,633 minus 635,406 equals 170,227 fewer, or 21.1 percent of the July baseline. July to June is an eleven month endpoint comparison.
* Year over year: 801,890 minus 635,406 equals 166,484 fewer, or 20.8 percent of June 2025.
* Month over month: 635,406 minus 632,729 equals 2,677 more, or 0.4 percent of May 2026.

June earned income households are 82,475 of 320,603 total households, or 25.72 percent. The original June report lists earned income of $137,078,547.42 and average earned income of $1,662.06 among those households. The historical July endpoint is 116,054 earned income households, so the decline is 33,579, or 28.9 percent. Total cases declined by 76,254, or 19.2 percent, over the same July to June endpoints.

### Verified monthly closure events

Income combines the agency's earned and unearned income categories. Other means the agency's broader Other Eligibility category in this table; it must not be confused with the detailed reason labeled only Other. These rows feed the embedded closure chart calculation. Counts are events and cannot identify unique households or people across months.

| Report month | Effective month | PDF page | Procedural | Other eligibility | Income | Client request | Sanctions | Total |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| July 2025 | August 2025 | 12 | 20,266 | 3,521 | 1,480 | 667 | 7 | 25,941 |
| August 2025 | September 2025 | 11 | 19,724 | 4,418 | 1,499 | 818 | 9 | 26,468 |
| September 2025 | October 2025 | 10 | 16,795 | 4,550 | 1,278 | 908 | 8 | 23,539 |
| October 2025 | November 2025 | 9 | 17,466 | 3,571 | 1,499 | 708 | 10 | 23,254 |
| November 2025 | December 2025 | 8 | 22,448 | 3,589 | 1,019 | 580 | 7 | 27,643 |
| December 2025 | January 2026 | 7 | 23,295 | 3,729 | 1,789 | 641 | 12 | 29,466 |
| January 2026 | February 2026 | 6 | 22,448 | 3,589 | 1,019 | 580 | 7 | 27,643 |
| February 2026 | March 2026 | 5 | 18,434 | 13,013 | 1,142 | 742 | 4 | 33,335 |
| March 2026 | April 2026 | 4 | 27,805 | 3,386 | 1,490 | 686 | 4 | 33,371 |
| April 2026 | May 2026 | 3 | 17,700 | 1,885 | 1,230 | 556 | 13 | 21,384 |
| May 2026 | June 2026 | 2 | 17,713 | 1,690 | 1,255 | 537 | 7 | 21,202 |
| June 2026 | July 2026 | 1 | 18,466 | 8,471 | 1,317 | 540 | 8 | 28,802 |
| Total | | | 242,560 | 55,412 | 16,017 | 7,963 | 96 | 322,048 |

The two rows for effective December 2025 and February 2026 match at the major category level but differ within Other Eligibility. Program requirement is 2 versus 2,336; the detailed Other code is 2,397 versus 63. This is an unresolved source concern, not confirmed duplication. Both published rows remain in the primary aggregate. Excluding the February effective month only as a sensitivity calculation gives 294,405 total events and 220,112 procedural events, or 74.8 percent. No official correction was verified.

The primary procedural share is 242,560 divided by 322,048, or 75.3 percent. The ratio to income based events is 242,560 divided by 16,017, or 15.1 to 1. Monthly shares use their own monthly denominators: 83.5 percent for effective June and 64.1 percent for effective July. None is combined with the differently defined renewal closure share.

### Public timeline sources

| Event | Date | Public official source |
| :--- | :--- | :--- |
| H.R. 1 enactment; July baseline | July 4, 2025 | [GovInfo law record](https://www.govinfo.gov/app/details/PLAW-119publ21) |
| SNAP transfer from DCFS to LDH | October 1, 2025 | [LDH transition announcement](https://ldh.la.gov/news/snap-to-ldh) |
| Expanded ABAWD age range for applicable applications and redeterminations | November 1, 2025 | [LDH applicability chart](https://www.ldh.la.gov/page/abawd), also identified by [page 5514](https://ldh.la.gov/page/5514) |
| Shutdown disruption; restoration announcement | November 2025; November 17, 2025 | [LDH notice](https://ldh.la.gov/news/shutdown-snap-benefits) and [governor announcement](https://www.gov.louisiana.gov/news/4989) |
| New 36 month ABAWD time limit period | April 1, 2026 | [LDH time limit guidance](https://www.ldh.la.gov/page/abawd) identifies April 2026 through March 2029 |
| Original LDH participation series cutoff | June 2026 | [Original LDH recipient table](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Cases_Rec.pdf), page 2 |
| State administrative share rises to 75 percent | October 1, 2026 | [Public Law 119 21](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm), section 10106 |
| Content review; separate September CBPP and July USDA snapshots | November 2, 2026 | This review ledger; November is not a new observation month |
| General benefit sharing start, scheduled future policy | October 1, 2027 | Same law, section 10105; statutory exceptions apply |

Official indexed LDH statements were available where direct page retrieval returned 403. The governor's full louisiana.gov URL worked during this review; the shorter gov.la.gov URL did not. Only public statements are cited. Restricted advocate correspondence is not published, anonymously paraphrased as agency reporting, or used to resolve source ambiguities. A public agency explanation is not an independent causal finding. The timeline's proximity and sequence do not establish causation.

For FY2028, section 10105 permits a state to elect FY2025 or FY2026. Later years generally use the third preceding fiscal year. The FY2025 rate of 8.14 percent therefore supports a 10 percent scenario, not a settled assessment. A relevant FY2025 rate multiplied by 1.5 reaching at least 20 percent delays implementation to FY2029; the specified FY2026 condition delays it to FY2030. Louisiana's FY2025 rate does not qualify. No pending proposal is displayed as enacted law.

### Exact certified rate sources

The [USDA index](https://fns-prod.azureedge.us/snap/qc/per) lists FY2025 as its latest year. All displayed pairs below were rechecked against the original PDFs. Certified totals remain authoritative because separately rounded components need not add exactly.

* [FY2017](https://fns-prod.azureedge.us/sites/default/files/resource-files/FY17-QC-Payment-Error-Rates.pdf)
* [FY2018](https://fns-prod.azureedge.us/sites/default/files/resource-files/FY18-SNAP-QC-Payment-Error-Rate-Chart.pdf)
* [FY2019](https://fns-prod.azureedge.us/sites/default/files/resource-files/FY2019SNAPQCPaymentErrorRateChartGeneric.pdf)
* [FY2022](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-fy22-qc-payment-error-rate.pdf)
* [FY2023](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-fy23-qc-payment-error-rate.pdf)
* [FY2024](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-fy24QC-PER.pdf), dated June 30, 2025
* [FY2025](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-qcfy25-per.pdf), dated June 24, 2026
* [USDA explanation of the FY2020 and FY2021 gaps](https://www.usda.gov/sites/default/files/guidance-documents/fns.snap-qc-error-rate-announcements-fy-2020-2021.pdf)

### FRAC fiscal reference

The [August 2026 FRAC table](https://frac.org/wp-content/uploads/SNAP-Cost-Shift-Table.pdf) reports federal FY2025 Louisiana issuance of $1,840,754,476. Ten percent is $184,075,447.60, reported as $184,075,448. Adding $42,300,000 in additional administrative exposure gives $226,375,448, displayed as $226.4 million. The administrative figure is additional cost, not total state administrative spending. Administrative and benefit components have different statutory start years. FRAC's informal band wording and explanatory webpage do not supersede the statutory inequalities or FY2028 election.

### Implementation and audit boundary

The current application embeds analytical data and geography in index.html. It uses Chart.js, Leaflet, Tailwind CSS, and Inter from external providers. No current Airtable pipeline, database, package manifest, repository agent instructions, or custom deployment workflow was present in the inspected tracked tree. The managed GitHub Pages workflow publishes main. Monthly source rows and calculations are documented here and embedded in the application; there is no automatic ingestion of newly published data.

The November 2 changes preserve the existing district observations and display metadata. A matching map and table proves internal consistency, not a new verification of legislative membership. The older roster check date remains September 3, 2026.

## Source Hierarchy

The dashboard uses three categories of evidence:

**Primary administrative data** are figures published by Louisiana or federal agencies responsible for administering or overseeing SNAP.

**Author calculations** are calculations performed using published administrative data. These calculations do not create new underlying observations.

**Secondary policy analysis** provides independent validation, interstate comparisons, economic context, and estimates of the fiscal consequences of federal policy changes.

---

# Primary Administrative Sources

## 1. Louisiana Department of Health and Office of Family Support

### SNAP Program Statistics, 2025–2026

https://ldh.la.gov/page/program-statistics-2025-2026

This is the principal source for Louisiana SNAP participation and administrative data used in the dashboard.

The published monthly series provides the underlying data for:

* Statewide SNAP participation
* Child and adult SNAP participation
* Monthly SNAP benefit issuance
* SNAP participation relative to the state's estimated population below 125 percent of the federal poverty level
* SNAP case closures by reason
* Monthly administrative trends used in the procedural churn analysis

### Child Participation

LDH reports:

* **July 2025 child participation:** 363,165
* **June 2026 child participation:** 281,101
* **Calculated decline:** 82,064 children
* **Calculated percentage decline:** 22.6 percent

LDH also reports total participation of 805,633 in July 2025 and 635,406 in June 2026.

The resulting decline of **170,227 participants, or 21.1 percent**, is an author calculation from the published monthly endpoints.

The dashboard therefore does **not** estimate the number of children who left SNAP. Both beginning and ending child participation counts are published agency figures.

### Procedural Closure Analysis

The dashboard analyzes twelve monthly LDH reports covering closures effective August 2025 through July 2026.

Across those reports:

* **322,048 total closures**
* **242,560 procedural closures**
* **16,017 income based closures**
* **55,412 other eligibility closures**
* **7,963 closures requested by the client**
* **96 sanctions**

Procedural closures account for approximately **75.3 percent of all closures** in the analyzed period.

These twelve month totals are author calculations. LDH publishes the underlying monthly closure data but does not publish a single annual total using the dashboard's categories.

### Important Closure Data Caveat

The reports for closures effective December 2025 and February 2026 have matching major category totals but differing detailed reason codes. Their report months are November 2025 and January 2026. No duplication has been established. Excluding the February effective month only as a sensitivity check produces 294,405 events, including 220,112 procedural events, or 74.8 percent.

The central finding therefore does not depend on inclusion of the potentially duplicated month.

Additionally, 34,305 closures are classified by the agency only as “Other.” The dashboard does not assign those cases to a more specific reason without supporting administrative documentation.

---

## 2. Louisiana Department of Health

### SNAP Quality Control

https://ldh.la.gov/page/snap-quality-control

Used for Louisiana specific SNAP quality control information and state administrative context.

Where an LDH internal or preliminary quality-control figure differs from a subsequently certified USDA figure, the dashboard treats the **USDA certified rate as authoritative for federal cost-share purposes**.

---

## 3. USDA Food and Nutrition Service

### SNAP Quality Control Payment Error Rates

https://www.fns.usda.gov/snap/qc/per

USDA Food and Nutrition Service is the authoritative source for federally certified SNAP payment error rates.

A SNAP payment error rate measures the accuracy of eligibility and benefit calculations for households that receive SNAP. It includes both overpayments and underpayments.

**It is not a fraud rate.**

The dashboard uses the official USDA series:

| Fiscal Year | Louisiana PER | National PER |
| ----------- | ------------: | -----------: |
| FY2017      |         6.56% |        6.30% |
| FY2018      |         2.70% |        6.80% |
| FY2019      |         3.79% |        7.36% |
| FY2022      |         7.19% |       11.54% |
| FY2023      |         6.65% |       11.68% |
| FY2024      |         6.62% |       10.93% |
| FY2025      |         8.14% |       10.62% |

For FY2025, Louisiana's 8.14 percent rate consists of:

* **6.84 percent overpayment error**
* **1.30 percent underpayment error**

The overpayment and underpayment components are added rather than netted.

### Missing FY2020 and FY2021 Rates

No Louisiana or national SNAP payment error rates are presented for FY2020 or FY2021.

USDA determined that valid national and state error rates could not be established for those fiscal years because pandemic related Quality Control flexibilities resulted in incomplete data.

The dashboard does not interpolate or estimate values for those years.

### Payment Error Rate Versus Denial and Closure Errors

The payment error rate should not be interpreted as a measure of all administrative mistakes in SNAP.

Payment error rates principally evaluate whether participating households received the correct benefit amount.

Cases in which an eligible household is improperly denied, terminated, or suspended are tracked separately through USDA's **Case and Procedural Error Rate**, or CAPER.

This distinction is material to the dashboard's analysis of incentives created by the new federal cost-sharing structure.

---

# District-Level Data

## LDH TINA-BI Geocoded SNAP Cases by Legislative District

The district dataset uses LDH geocoded SNAP administrative records for **benefit month December 2025**, from a report dated February 2, 2026.

The dataset covers:

* 105 Louisiana House districts
* 39 Louisiana Senate districts
* SNAP cases
* Total recipients
* Monthly benefit amounts

### What the District Data Does Not Show

The State of Louisiana does not separately publish child SNAP participation by legislative district in this dataset.

Accordingly:

**The dashboard does not estimate or fabricate district-level child counts.**

Every district figure presented represents total SNAP participation unless explicitly stated otherwise.

---

# Secondary and Independent Analytical Sources

## 4. Center on Budget and Policy Priorities

https://www.cbpp.org

CBPP provides independent national and interstate SNAP analysis and is used for:

* Comparison of Louisiana's child participation decline with other states
* Independent validation of state participation trends
* National SNAP caseload context
* Economic indicators relevant to interpreting participation declines
* Analysis of the 2025 federal reconciliation law
* SNAP and Medicaid implementation context

The historical CBPP analysis of July 21, 2026 reported that, through June 2026, Louisiana had experienced:

* **170,227 fewer SNAP participants overall**
* **82,064 fewer children receiving SNAP**
* Approximately **21 percent overall decline**
* Approximately **23 percent child decline when rounded to whole percentages**
* Children accounting for approximately **48 percent of Louisiana's total participation decline**

CBPP identifies these figures as calculations using state agency child participation data.

The dashboard calculates the Louisiana child decline more precisely as **22.6 percent** from the retained July 2025 and June 2026 endpoints. This historical comparison is not CBPP's current September 2026 snapshot; see the November 2 review ledger above.

### Historical Snapshot Note

Earlier CBPP analysis using April 2026 data reported a decline of:

* 168,059 total participants
* 79,148 children
* 21 percent overall
* 22 percent among children

Those figures remain valid for the **April 2026 snapshot**, but they should not be used as the dashboard's current June 2026 totals.

---

## 5. Food Research & Action Center

### SNAP Cost-Shift Analysis

FRAC's state-by-state analysis of H.R. 1 is used to contextualize Louisiana's potential fiscal exposure from the new federal SNAP financing structure.

The current dashboard reports approximately:

* **$42.3 million** in additional state administrative cost exposure
* **$184.1 million** in potential SNAP benefit cost share
* **$226.4 million combined annual exposure**

The benefit estimate uses FRAC's federal FY2025 issuance reference and a 10 percent scenario based on Louisiana's certified FY2025 rate. The statutory FY2028 election between FY2025 and FY2026 means it is not a final assessment.

These figures are fiscal exposure estimates, not current Louisiana expenditures.

The dashboard separately identifies assumptions and alternative calculations because future costs will depend on actual benefit issuance, administrative spending, federal implementation, and any subsequent legislative or regulatory changes.

---

# Author Calculations

The following figures are calculated by the dashboard author from published administrative data and should not be described as independently published agency statistics.

### Child Participation Decline

363,165 children in July 2025 minus 281,101 in June 2026:

**82,064 fewer children**

82,064 divided by 363,165:

**22.6 percent decline**

### Total Participation Decline

805,633 participants in July 2025 minus 635,406 in June 2026:

**170,227 fewer participants**

Equivalent to approximately:

**21.1 percent decline**

### Children's Share of Participation Loss

82,064 divided by 170,227:

**48.2 percent of the total participation decline**

### Procedural Closure Share

242,560 procedural closures divided by 322,048 total closures:

**75.3 percent**

These calculations may differ slightly from outside publications that round percentages to whole numbers.

---

# What Is Not Estimated

The dashboard intentionally avoids creating figures where the underlying administrative data do not support them.

It does **not** estimate:

* Child SNAP participation by legislative district
* Payment error rates for FY2020 or FY2021
* Unpublished monthly SNAP enrollment
* The number of procedural closures attributable to any specific technology failure without supporting administrative evidence
* The number of eligible people improperly removed from SNAP
* A causal effect of H.R. 1 on Louisiana's participation decline

---

# Causation and Interpretation

The dashboard documents a substantial decline in SNAP participation during a period of major federal and state administrative change.

That timing alone does not establish causation.

The dashboard therefore distinguishes among:

**Observed administrative outcomes**, such as participation and closure counts;

**Calculated measures**, such as percentage changes and shares of losses;

**Policy mechanisms**, such as federal payment error rate incentives and cost-sharing requirements; and

**Causal claims**, which would require additional statistical analysis or a credible counterfactual.

Unless such an analysis is explicitly presented, the dashboard should be interpreted as an accountability and descriptive policy analysis tool rather than a causal impact evaluation.

---

# Reproducibility and Public Access

The dashboard source code and embedded data are publicly available for review.

**GitHub repository:**
https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard

**Live dashboard:**
https://tia-fields.github.io/la-snap-policy-accountability-dashboard/

The dashboard is implemented as a self-contained web application with the analytical data embedded in the published code. This allows researchers, journalists, policymakers, advocates, and members of the public to inspect the underlying figures and methodology.

---

## Citation and Versioning Note

SNAP administrative data are updated over time. A figure may therefore be accurate for one reporting month and later be superseded by a newer observation.

For that reason, dashboard citations should identify the **reporting period or benefit month whenever possible**, rather than presenting a figure as timeless.

Where a newer government source supersedes a preliminary estimate or earlier reporting period, the dashboard uses the newer figure and preserves earlier figures only when needed to document historical snapshots.

**Current analytical period for statewide participation:** July 2025 through June 2026.

**Current closure analysis period:** closures effective August 2025 through July 2026.

**Current federally certified payment error rate:** FY2025.

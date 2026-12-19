# Data Sources, Methodology, and Lineage

Dashboard development and coding, research, policy analysis and spatial analysis by **Tia Fields**, Safety Net Policy Analyst at Invest in Louisiana. The sources below identify the agencies and publishers responsible for the underlying data.

## Source review of December 18, 2026

The [December 17 snapshot](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/tree/ff4266e75070f84d0ded916536606956d966d176) preserves the prior display and downloads. Review dates indicate when the dashboard checked the evidence. LDH publication dates were unavailable.

### Congressional passage and the Louisiana delegation

The House passed H.R. 11270 on [December 11, roll call 355](https://clerk.house.gov/Votes/2026355), 376 to 43. Troy Carter, Cleo Fields and Julia Letlow voted yes. Clay Higgins and Steve Scalise voted no. The Clerk recorded no vote for Speaker Mike Johnson.

On [December 17, roll call 315](https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00315.htm), the Senate voted 92 to 7 to limit debate. Both Louisiana senators voted for cloture. On [December 18, roll call 317](https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00317.htm), the Senate passed the measure by 88 to 9 with three senators not voting. Bill Cassidy voted yes. John Kennedy voted no. The [Senate floor record](https://www.dailypress.senate.gov/friday-december-18-2026/) and [committee announcement](https://www.agriculture.senate.gov/newsroom/rep/press/release/boozman-klobuchar-applaud-senate-passage-of-the-farm-bill) confirm passage. The retrieved Congress.gov action list ended on December 17. This review could not verify a signature or independently compare an enrolled copy.

[Section 4102 in the text received by the Senate](https://www.govinfo.gov/content/pkg/BILLS-119hr11270rds/html/BILLS-119hr11270rds.htm) would move the general start of SNAP benefit cost sharing from federal FY2028 to FY2030, October 1, 2029. The applicable payment error rate would come from three federal fiscal years earlier, FY2027 for FY2030. The default calculator follows [H.R. 1 as enacted](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm) until enactment is verified. At an assumed 10% share, the $184.1 million benefit amount and $42.3 million additional administrative expense are separate illustrations. Only the benefit share would be delayed. See the [vote log](data/congressional-watch.json).

### State participation and benefits

For July through November 2026, we summed the 64 parish rows and Other in the extracted [LDH age report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Age.pdf?v=20261218). Virtual rows were zero. We checked that each row's age groups add to its total. Each statewide count matches the separate [fiscal totals](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_SFY_Totals.pdf?v=20261218#page=1). We now use LDH directly for all five months. The four child counts previously reported through October agree with the earlier CBPP comparison. The [archived age report](data/ldh-snap-recipients-by-age-sfy2026.pdf) supplies July 2025 through June 2026.

| Benefit month | Children | Adults | Recipients | Households | With earnings | Benefits |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| July 2026 | 275,193 | 339,744 | 614,937 | 310,353 | 78,523 | $115,072,303.75 |
| August 2026 | 279,190 | 340,986 | 620,176 | 311,341 | 77,153 | $116,670,847.00 |
| September 2026 | 295,774 | 355,769 | 651,543 | 324,244 | 86,690 | $121,397,293.98 |
| October 2026 | 280,206 | 340,731 | 620,937 | 311,072 | 81,553 | $118,059,452.80 |
| November 2026 | 286,013 | 344,317 | 630,330 | 314,527 | 84,453 | $117,297,535.25 |

November totals include 285,937 children and 344,220 adults in the 64 parishes, plus 76 children and 97 adults in Other. Compared with [July 2025](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_SFY_Totals.pdf#page=1), 175,303 fewer residents received SNAP. Children accounted for 77,152 of that difference (44.0%). The comparison measures the net difference in participation. It cannot establish which families left or returned, why their benefits changed or how many remained eligible.

LDH reported $588,497,432.78 in benefits over five months, compared with $734,918,727.08 in the same months of 2025. This is a decrease of $146,421,294.30 (19.9%). We retained cents for each month and checked the rounded amounts against the [issuance table](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Ben_FY.pdf?v=20261218#page=1). LDH excludes reinstated and reissued benefits. Dividing the five month sum by five, multiplying by twelve and applying 10% yields an illustrative $141.24 million annual benefit share. This calculation excludes administrative expenses. The [USDA index](https://www.fna.usda.gov/pd/supplemental-nutrition-assistance-program-snap) still identifies September as its latest month.

### State closure and renewal records

[LDH closure reports](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Closures.pdf?v=20261218) for July through November 2026 correspond to closures effective the following month. The extracted report labels follow their data blocks. We matched each block to its effective month and reconciled all five broad categories to its state total. The income column combines earned and unearned income reasons.

| Report | Effective | Procedural | Other eligibility | Income | Client request | Sanctions | Total |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| July 2026 | August 2026 | 18,657 | 4,936 | 1,322 | 530 | 7 | 25,452 |
| August 2026 | September 2026 | 4,996 | 4,298 | 998 | 566 | 4 | 10,862 |
| September 2026 | October 2026 | 24,126 | 4,589 | 1,656 | 525 | 3 | 30,899 |
| October 2026 | November 2026 | 12,758 | 4,016 | 1,827 | 480 | 10 | 19,091 |
| November 2026 | December 2026 | 11,814 | 3,679 | 1,606 | 362 | 8 | 17,469 |
| **Total** | | **72,351** | **21,518** | **7,409** | **2,463** | **32** | **103,773** |

The procedural share equals 72,351 divided by 103,773 (69.7%). The [download](data/closure-events-monthly.csv) includes the earlier twelve months as a separate comparison. Repeated closure events can involve the same household. The earlier period includes two months with matching category counts as documented below. The five month figure excludes both.

The [November redetermination report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Redets.pdf?v=20261218) shows 2,927 certifications and 4,212 rejections, or 41% and 59% of 7,139 decisions. The reports note an extension of August renewals and simplified reports by one month due to Tropical Storm Arthur. Timing affects monthly comparisons. Renewal decisions and closure events can overlap. Neither series identifies the number of children who lost benefits or the reasons for the statewide participation change.

## Source review of December 17, 2026

**Child participation.** The [CBPP SNAP Tracker](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-republican-megabill) reports 82,959 fewer children receiving SNAP in Louisiana in October 2026 than in July 2025. The [monthly series](data/child-participation-monthly.csv) uses the archived LDH age report through June 2026 and CBPP’s workbook for July through October.

To check the four monthly counts, we added the 64 parish rows and the “Other” category in [LDH’s state FY2027 age report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Age.pdf) using text extracted from the PDF. Each total matched the CBPP workbook. Both sources draw on the same state records. The report’s publication date remains unconfirmed.

| Benefit month | 64 parishes | Other | LDH total | CBPP workbook | Difference |
| --- | ---: | ---: | ---: | ---: | ---: |
| July 2026 | 275,046 | 147 | 275,193 | 275,193 | 0 |
| August 2026 | 279,067 | 123 | 279,190 | 279,190 | 0 |
| September 2026 | 295,588 | 186 | 295,774 | 295,774 | 0 |
| October 2026 | 280,114 | 92 | 280,206 | 280,206 | 0 |

**Federal participation.** USDA updated its [SNAP Data Tables index](https://www.fna.usda.gov/pd/supplemental-nutrition-assistance-program-snap) on December 16, 2026. It now lists September 2026 as the latest month, consistent with the [December 11 tables](#usda-september-2026-state-tables-verified-december-15-2026). The index update did not change the Louisiana figures.

## Louisiana SNAP evidence as of December 15, 2026

**How often do eligible households lose SNAP during renewal, and how can Louisiana improve payment accuracy?** The available totals describe separate outcomes. They cannot establish why any household left SNAP.

[Monthly participation](data/child-participation-monthly.csv) · [State household and benefit totals](data/statewide-snap-sfy2027.csv) · [Monthly closure records](#verified-monthly-closure-events) · [USDA accuracy inputs](data/payment-accuracy.json) · [Federal participation](#usda-september-2026-state-tables-verified-december-15-2026) · [Historical source notes](#historical-source-notes)

### How to read the evidence

| Measure | Finding | Evidence and limits |
| :--- | :--- | :--- |
| Child participation | Louisiana recorded 363,165 children in July 2025 and 280,206 in October 2026. The net decline was 82,959, or 22.8%. | [Louisiana Department of Health (LDH) age records](data/ldh-snap-recipients-by-age-sfy2026.pdf) cover the series through June 2026. [Center on Budget and Policy Priorities (CBPP)](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-republican-megabill) republishes state counts through October. The comparison measures net change across months. |
| Procedural closures | Of 322,048 closure events effective August 2025 through July 2026, 242,560 carried procedural codes, or 75.3%. | The dashboard sums twelve [LDH reports](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Closures.pdf) across all ages. The reports do not establish unique households, continuing eligibility, agency fault or the number of affected children. |
| Case and procedural error rate (CAPER) | USDA reported 30.51% for Louisiana in federal FY2025. | [This review](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-qcfy25-caper.pdf) covers denials, terminations, suspensions and procedural requirements, including notices. It uses a different denominator from the closure share. |
| Payment error rate (PER) | USDA certified 8.14% for Louisiana in federal FY2025, with 6.84 points from overpayments and 1.30 from underpayments. | [The rate](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-qcfy25-per.pdf) measures erroneous benefit dollars. It does not measure fraud. Only two months of the closure series overlap that fiscal year. |

**Closure records need further review.** The reports for closures effective December 2025 and February 2026 have identical totals across the broad categories, but the detailed codes differ. The primary calculation retains both months. Omitting February solely to test sensitivity changes the share to 74.8%. The match alone cannot establish duplication. See [the monthly calculation](#verified-monthly-closure-events) and [coding limits](#important-closure-data-caveat).

### Geographic coverage and reconciliation

The [parish file](data/parish-participation-monthly.csv) ends in June 2026. That month, 280,973 children across 64 parishes plus 128 in the unassigned category equal the statewide count of 281,101. Changes in [overlapping parishes](data/district-parishes.json) cover each whole parish. They cannot be assigned to a legislative district.

For **December 2025**, the geocoded data for 105 House districts and 39 Senate districts each sum to 710,588 recipients across all ages. Each chamber represents a separate view of the same population. Adding the two chambers would double count recipients. The [LDH statewide report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_SFY_Totals.pdf) lists 756,072 recipients for that month. The difference of 45,484 people, about 6.0% of the statewide count, remains unexplained. Reconciliation requires the agency's inclusion criteria and records of unmatched cases. No district child counts or procedural closure rates are inferred. See [district source notes](#ldh-tina-bi-geocoded-snap-cases-by-legislative-district).

### Federal benefit cost sharing

[Enacted law](https://www.law.cornell.edu/uscode/text/7/2013) generally begins state benefit sharing in federal FY2028, subject to statutory exceptions. States may select FY2025 or FY2026 for the initial payment error rate. Applying 8.14% would put Louisiana in the 10% benefit share band. Actual costs depend on the rate used and benefits issued. [Administrative financing](https://www.govinfo.gov/app/details/PLAW-119publ21) follows a separate schedule.

The U.S. House passed H.R. 11270 on December 11 by 376 to 43 in [roll call 355](https://clerk.house.gov/Votes/2026355?Page=1). On December 14, the Senate voted 83 to 6 in [roll call 307](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm) to invoke cloture on the motion to proceed. The [Senate floor record](https://www.dailypress.senate.gov/monday-december-14-2026/) confirms this interim step limited debate on whether to take up the bill. **Final Senate passage and enactment remained pending at this review.** [Section 4102 in the text received by the Senate](https://www.govinfo.gov/content/pkg/BILLS-119hr11270rds/html/BILLS-119hr11270rds.htm) would move the general start to federal FY2030 and use the FY2027 payment error rate for that first year. Any estimates using the delay are conditional. See the [dated congressional record](data/congressional-watch.json).

### Proposed Louisiana House study

A House resolution could request that the Louisiana Department of Health examine procedural terminations, reinstatements, gaps in benefits, notice accuracy and the sources of payment errors. The proposal calls for **one public report by February 1, 2028** with findings, fiscal implications and corrective options. The resolution and reporting date are recommendations for legislative consideration.

### Study design and downloadable records

The [Louisiana Legislative Auditor](https://app.lla.state.la.us/publicreports.nsf/0/81a8cf9a2ac671bb86258965005b5181/%24file/00000d26a.pdf?.7773098=&openelement=#page=3) found 59.5% of cases closed from January 2019 through February 2020 reopened within 90 days. This historical measure cannot establish current churn. The study would ask for returns after 30, 60 and 90 days, benefit gaps and costs. The proposed recipients are the House Committees on Health and Welfare and Appropriations, before the 2028 Regular Session. [House Resolution 7 of 2021](https://www.legis.la.gov/Legis/ViewDocument.aspx?d=1220707) is a drafting example on a separate subject.

The [closure download](data/closure-events-monthly.csv) reproduces the twelve monthly rows used in the totals. The [archived district records](archive/legislative-districts-2025-12.geojson) preserve the former display geometry and all original district fields. Both were extracted from the [previous dashboard](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/blob/2f2d57ca822139eac56b52f09877d6eb827e6a82/index.html). The [FRAC fiscal reference](https://frac.org/wp-content/uploads/2026/10/SNAP-Cost-Shift-Table-1.pdf) provides the projected $42.3 million administrative increase and federal FY2025 issuance. The [LDH state fiscal totals](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_SFY_Totals.pdf) give $1,622,294,094.36 for state FY2026. The dashboard rounds this reference to whole dollars.

## USDA September 2026 state tables (verified December 15, 2026)

The three original USDA state tables are dated December 11, 2026. On December 15, the index still showed August. The [December 17 review](#source-review-of-december-17-2026) documents the subsequent index update. The three PDFs provide September data. USDA now labels August preliminary and September initial. Both months may change substantially and may include disaster assistance. Louisiana's August figures are unchanged.

| Louisiana measure | September 2025 | August 2026 | September 2026 | Monthly change | Annual change |
|---|---:|---:|---:|---:|---:|
| Participants | 782,139 | 616,299 | 648,957 | +5.3% | -17.0% |
| Households | 386,514 | 309,488 | 322,798 | +4.3% | -16.5% |
| Benefits | $144,114,763 | $119,414,859 | $121,473,598 | +1.7% | -15.7% |

Since August, participation rose by 32,658 people and 13,310 households, while benefits rose by $2,058,739. Compared with September 2025, participation fell by 133,182 people and 63,716 households, while benefits fell by $22,641,165. Changes compare USDA observations only and percentages divide the difference by the earlier observation. September LDH reports 651,543 people, 324,244 households and $121,397,294 in benefits. LDH exceeds USDA by 2,586 people and 1,446 households. USDA exceeds LDH benefits by $76,304. The reports differ in scope. The available records do not explain the differences. The federal data do not provide child counts and do not replace the October state series or revise parish or closure observations.

See the original USDA tables for [persons](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-persons-12.pdf) · [households](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-households-12.pdf) · [benefits](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-benefits-12.pdf). [Structured snapshot](data/current-snapshot.json).

## Historical source notes

The material below preserves earlier releases and their verification limits. Dates refer to the reviews in which those findings were recorded. Read any references to current status, coverage or pending action in that historical context. For the December 15 review, use [the overview](#louisiana-snap-evidence-as-of-december-15-2026) and [the congressional record](data/congressional-watch.json).

## Federal policy review of December 9, 2026

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

On December 6, House and Senate Agriculture Committee leaders released negotiated Farm Bill text; technical corrections followed December 8. The agreement would move the general SNAP benefit cost share start from October 1, 2027 (federal FY2028) to October 1, 2029 (federal FY2030) for all states. On December 9 the House agreed to H. Res. 1689 concerning H.R. 1520 by 344 to 74 (roll call 343, 1:37 p.m. Eastern). The temporary funding measure does not include the proposed delay. House Agriculture Chairman Thompson announced a leadership commitment to a Farm Bill vote this week; no specific floor date or enactment is confirmed. Senate negotiations remain unresolved. The administrative state share of 75 percent effective October 1, 2026 is separate and is not postponed by this benefit cost share proposal. Existing statutory dates, certified rates and fiscal scenarios remain unchanged; future benefit issuance and applicable error rates determine actual liability.

Verified December 9, 2026 at 3:07 p.m. CST. Public sources: [agreement](https://agriculture.house.gov/news/documentsingle.aspx?DocumentID=8297) · [text](https://www.agriculture.senate.gov/agricultural-act-of-2026-farm-bill-20) · [vote](https://clerk.house.gov/Votes/2026343) · [commitment](https://agriculture.house.gov/news/documentsingle.aspx?DocumentID=8301) · [crs](https://www.everycrsreport.com/files/2026-12-08_IN12723_552f7cbe64c5b1864cf2a455e0d44a7886690646.html) · [funding](https://www.axios.com/2026/12/09/government-shutdown-house-vote-spending-bill).

## Federal policy review of December 8, 2026

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

CBPP's December 7 public statement reports a bipartisan agreement to delay the SNAP benefit cost shift for all states by two years. This release treats the agreement as pending and retains the enacted general start of October 1, 2027, subject to statutory exceptions. [Public statement](https://www.cbpp.org/press/statements/congress-shouldnt-ignore-worsening-hunger-crisis-in-year-end-funding-package).

USDA published its proposed categorical eligibility rule on November 10. Written comments are due December 10, 2026. The proposed restriction of the TANF eligibility pathway is not a final rule. Louisiana household losses are not estimated from national projections. [Official Federal Register notice](https://www.govinfo.gov/content/pkg/FR-2026-11-10/html/2026-22936.htm).

Reviewed December 8, 2026 at 8:40 a.m. CST. Participation counts, fiscal scenarios and certified accuracy rates are unchanged by this policy review.

## Statewide participation review of December 8, 2026

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

**Current statewide benefit month: October 2026.** Louisiana had 280,206 children under 18 among 620,937 people receiving SNAP. There were 311,072 participating households, including 81,553 with earned income. Statewide recipient benefits totaled $118,059,452.80. The four new monthly rows extend the statewide series through October. The latest verified LDH parish age report covers June 2026. The legislative district figures cover all ages for December 2025.

### Source changes and verification

**Monthly child counts.** CBPP's tracker workbook lists Louisiana's state agency data. The workbook's *Data sources* sheet records November 24, 2026 as the update date and identifies LDH's state fiscal year 2027 statistics index for Louisiana. In the *State agency child* sheet, row 12 is Louisiana. In *State agency*, row 17 is Louisiana. Columns Y through AB cover July through October 2026 in both sheets. The workbook supplies exact monthly observations. Its twelve overlapping child counts and all age counts for July 2025 through June 2026 match the archived LDH series. The original state age PDF for July through October 2026 was unavailable for independent verification. Workbook SHA256 on December 8: `06911f9e6ffd5720a339ad308c7f999181d40246a66ed43ad1650aa184c670da`. [Downloadable workbook](https://snaptracker.apps.cbpp.org/data/downloadable_data.xlsx) · [Published tracker](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-republican-megabill) · [LDH state statistics index](https://ldh.la.gov/page/program-statistics-2026-2027)

**Statewide recipients, households and benefits.** LDH's *SNAP State Fiscal Year 2026/2027 Totals* supplies July through October 2026. Those four all age counts also agree with CBPP's state agency sheet. The December 8 monitoring review verified the agency report through its extracted PDF text. A page image was unavailable during the check. Agency publication date and revision status are unknown. In the separate indexed benefits by fiscal year table, the retrieved version ends in September. The July through September dollar amounts in the two tables agree to the nearest dollar. For fiscal context, LDH defines recipient benefits as issuance less reinstated and reissued benefits. [FY2027 statewide totals](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_SFY_Totals.pdf) · [FY2027 benefits by fiscal year](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Ben_FY.pdf#page=1) · [Prior year statewide totals](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_SFY_Totals.pdf#page=1)

| Benefit month | Children under 18 | Adults, calculated | Total recipients | Households | Households with earnings | Recipient benefits |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| July 2026 | 275,193 | 339,744 | 614,937 | 310,353 | 78,523 | $115,072,304 |
| August 2026 | 279,190 | 340,986 | 620,176 | 311,341 | 77,153 | $116,670,847 |
| September 2026 | 295,774 | 355,769 | 651,543 | 324,244 | 86,690 | $121,397,294 |
| October 2026 | 280,206 | 340,731 | 620,937 | 311,072 | 81,553 | $118,059,452.80 |

July through September dollars are shown at the whole dollar precision of the earlier statewide issuance table. October is shown to the cents recorded in the recovered report. Neither a statewide age count nor the all age fiscal report identifies a parish or a district count. The December 7 parish release retains its original 64 parish observations for each month through June.

### Changes against September and the baseline

| Measure | July 2025 baseline | October 2026 | Change since baseline | Change since September 2026 |
| :--- | ---: | ---: | ---: | ---: |
| Children under 18 | 363,165 | 280,206 | 82,959 fewer (22.8%) | 15,568 fewer (5.3%) |
| Total recipients | 805,633 | 620,937 | 184,696 fewer (22.9%) | 30,606 fewer (4.7%) |
| Households | 396,857 | 311,072 | 85,785 fewer (21.6%) | 13,172 fewer (4.1%) |
| Households with earnings | 116,054 | 81,553 | 34,501 fewer (29.7%) | 5,137 fewer (5.9%) |

A percentage change divides the difference by the earlier month's count. Children account for 82,959 divided by 184,696, or 44.9% of the net decline since July 2025. CBPP publishes this share as 45% and both participation declines as 23%. The download provides monthly counts for reproduction at a different precision. The decline between July 2025 and June 2026 remains 82,064 children. Movements between months measure net changes in caseload. The data do not follow individuals across benefit months.

For the same July and August 2026 months, LDH reports 1,276 and 3,877 more people than USDA, respectively, and 639 and 1,853 more households. Federal issuance exceeds the rounded state amounts by $576,019 in July and $2,744,012 in August. In the November 13 release USDA classified July as preliminary and August as initial; the December 11 release moves August to preliminary. Differences in timing or coverage require agency confirmation before reconciling the series. [Federal persons](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-persons-11.pdf) · [Federal households](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-households-11.pdf) · [Federal benefits](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-benefits-11.pdf)

The first four months of state FY2027 total approximately $471.2 million in recipient benefits. The same four months a year earlier totaled $591,127,999.08 using the fiscal summary's cents. The decline was approximately $119.9 million, or 20.3%. Annualizing the observed four month amount and applying a hypothetical 10% benefit share gives approximately $141.36 million. The calculation multiplies four months of issuance by three and then by 0.10. It assumes the same average monthly issuance for the other eight months and covers benefit costs only.

### Download definitions and revision history

The [statewide age and recipient file](data/child-participation-monthly.csv) uses benefit month, child recipients under 18, adult recipients and all recipients. In the first twelve records the age columns come directly from the LDH age report and the page field identifies the table. In the four new records the child source and reference identify the CBPP workbook, the total source and reference identify the statewide agency data, and the adult basis identifies subtraction of children from all recipients. The update field records when the dashboard updated the row. [FY2027 statewide fiscal file](data/statewide-snap-sfy2027.csv) records people, participating households, households reporting earned income, recipient benefits and source precision.

| Dashboard update in Central time | Change |
| :--- | :--- |
| December 8, 2026 at 8:40 a.m. CST | Added pending federal policy developments and verified comment deadline; no changes to observed counts or enacted financing dates. |
| December 8, 2026 at 8:03 a.m. CST | Added exact statewide counts for July through October and October household and benefit figures. Updated the age chart, downloads, calculations, methodology and citation metadata. |
| December 7, 2026 at 9:59 p.m. CST | Published all 64 parish rows across twelve months through June 2026, maps and district briefs. |
| December 5, 2026 at 9:30 a.m. CST | Verified LDH fiscal year benefit issuance through September, CBPP's October summary and USDA's August release. |
| November 2, 2026 at 2:29 p.m. CST | Verified original monthly LDH age data through June, archived closure records and documented the separate September CBPP and July USDA observations. |

The dated reviews below describe the evidence available at the time of each review. The December 8 release supersedes the earlier statewide cutoffs. Parish age counts remain verified through June, renewal dispositions through June, and closures through the June report effective July 2026. USDA's latest certified federal FY2025 Louisiana rates are 8.14% for PER and 30.51% for CAPER.

## Parish participation review of December 7, 2026

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

LDH's *SNAP Recipients by Children and Adults* covers the July 2025 through June 2026 benefit months on 24 pages. The original PDF was recovered from the research archive and its SHA256 matched the hash previously recorded in this ledger: `bf9f5977bfe878007f1f997dab96b0e79e2256541302797996396d657ec87e41`. This release publishes the underlying parish counts within the existing reporting period. [Agency report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Age.pdf) · [Verified copy](data/ldh-snap-recipients-by-age-sfy2026.pdf)

The [monthly CSV](data/parish-participation-monthly.csv) contains a record for each benefit month and parish, plus a separate Other record each month for LDH's unassigned and virtual categories. Children are recipients under 18. Each row identifies the printed PDF page. All 768 parish rows passed the check that children plus adults equals total recipients. All 108 monthly regional totals, twelve unassigned subtotals, and twelve statewide age and recipient totals reconcile. In June the 64 parishes account for 280,973 children, with another 128 in Other, giving the published statewide total of 281,101. The parish GEOID is blank for Other. No counts were redistributed.

The [geographic file](data/parish-child-participation.geojson) contains one feature per parish. The monthly child and source page fields are keyed by benefit month. Change in children equals the endpoint count minus July 2025, and percent change uses the July count as denominator. The main map can compare any subsequent month in the report against that baseline. The ArcGIS companion uses the July and June endpoints. Monthly snapshots do not follow individual children. Sources in the statewide closure and payment accuracy panels retain their original geographic coverage.

Boundaries are from the U.S. Census Bureau, 2025 county cartographic boundaries at 1:500,000. Selected Louisiana county equivalents using state FIPS 22, converted to WGS84, and joined five digit Census GEOIDs to the LDH parish names. Normalized De Soto, La Salle and St. John the Baptist. The layer contains all 64 unique polygons or multipolygons. The Census layer is intended for thematic display. [Census publication](https://www.census.gov/geographies/mapping-files/2025/geo/carto-boundary-file.html) · [Original source archive](https://www2.census.gov/geo/tiger/GENZ2025/shp/cb_2025_us_county_500k.zip)

District briefs use the Legislature's district and parish reports for the plans in effect for the December 2025 observation. The [district to parish lookup](data/district-parishes.json) identifies the intersecting parishes for each of 105 House districts and 39 Senate districts. Original report pages list 180 House and 141 Senate relationships. Each district's reported parish population rows sum to its published district population. The brief displays official LDH district SNAP figures alongside whole parish child counts. The 2026 precinct changes to Senate districts 33, 34 and 35 postdate these district observations. [House plan](https://redist.legis.la.gov/2023_07/2023HOUSE) · [Senate plan](https://redist.legis.la.gov/2023_07/2023SENATE) · [Act 955 of 2026](https://redist.legis.la.gov/2026_Files/2026SenateAct955)

The application assistance link uses the [LDH SNAP community partner directory](https://ldh.la.gov/directory/snap-community-partners) and [service definitions](https://ldh.la.gov/page/snap-community-partners). A complete agency location file with verified coordinates and service levels was unavailable for this release.

## Review of December 5, 2026

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

### Louisiana statewide benefit issuance

The Louisiana Department of Health (LDH) reports benefits issued by state fiscal year in dollars. Page 1 gives amounts for the two fiscal years side by side. July through September 2026 are the first three months of Louisiana state FY2027. The October row in the version retrieved on December 5 was blank. The December 8 review above located a separate LDH report with October issuance. [LDH statewide issuance table, page 1](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Ben_FY.pdf#page=1).

| Month | State FY2026, calendar 2025 | State FY2027, calendar 2026 | Change in issuance |
| :--- | ---: | ---: | ---: |
| July | $148,695,359 | $115,072,304 | $33,623,055 less |
| August | $148,179,826 | $116,670,847 | $31,508,979 less |
| September | $144,879,155 | $121,397,294 | $23,481,861 less |
| First quarter, calculated | $441,754,340 | $353,140,445 | $88,613,895 less |

The six monthly dollar amounts were verified in the indexed text of the original LDH table on December 5. A direct PDF download returned HTTP 403. The three comparison months were also checked against the indexed FY2026 edition. The agency publication date and revision status could not be established. The LDH series excludes reinstated and reissued benefits. [FY2027 report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Ben_FY.pdf#page=1) · [FY2026 report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Ben_FY.pdf#page=1).

Summing the three months in each column gives a decline of $88,613,895 divided by $441,754,340, or 20.1%. The annualized 10% benefit share scenario multiplies $353,140,445 by four quarters and then by 0.10, yielding $141,256,178. This illustration assumes first quarter issuance repeats throughout the year. It covers benefits only. Actual future issuance and the applicable cost share determine any state obligation.

### Louisiana observations in the USDA release

USDA updated its state tables on November 19, 2026, using data as of November 13. July moved from initial to preliminary with the same Louisiana values as the October release. August was the new observation in that release. Both months are subject to revision, and USDA says the figures may include disaster assistance. [USDA monthly release index](https://fns-prod.azureedge.us/pd/supplemental-nutrition-assistance-program-snap).

| Louisiana measure | July 2026, preliminary | August 2026, initial | July to August change |
| :--- | ---: | ---: | :--- |
| People receiving SNAP, all ages | 613,661 | 616,299 | 2,638 more (0.4%) |
| Participating households | 309,714 | 309,488 | 226 fewer (0.1%) |
| Benefits issued | $115,648,323 | $119,414,859 | $3,766,536 more (3.3%) |

Counts and dollars come from the Louisiana row of each original USDA table. Percentages use July as the denominator and are rounded to one decimal place. [USDA persons](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-persons-11.pdf) · [USDA households](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-households-11.pdf) · [USDA benefits](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-benefits-11.pdf).

USDA issuance exceeds LDH issuance by $576,019 for July and $2,744,012 for August. The two agencies describe different inclusions and revision practices. The portion of each difference attributable to those practices remains unknown.

### October child participation comparison and original state reporting periods

CBPP's November 24 tracker compares October 2026 with July 2025. Its Louisiana row reports 82,959 fewer children (23%) and 184,696 fewer participants overall (23%). Children represented 45% of the decrease. CBPP gives November 24 as the source data date and rounds percentages to whole numbers. The published comparison supplies changes from baseline. The October child endpoint has not been independently verified in an original LDH age table. [CBPP state agency comparison, Louisiana row](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-republican-megabill).

At the December 5 review, original LDH child, adult, total recipient and case records ran through June 2026. The verified LDH closure report covers closures effective July 2026. The December check did not recover later original age or closure tables. The earlier September CBPP comparison and July USDA release are documented in the November review below. [Current inputs and source status](data/current-snapshot.json) · [LDH FY2027 statistics index](https://ldh.la.gov/page/program-statistics-2026-2027).

## Review of November 2, 2026

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

The fixed baseline remains July 2025, the month in which H.R. 1 was enacted on July 4. Implementation dates differ by provision. The content review date is separate from every observation cutoff.

### Dashboard focus and observation cutoffs

Children are the dashboard's primary focus, followed by payment accuracy and the separate quality control measure for denials and closures. The original LDH child series now includes all twelve verified months from July 2025 through June 2026 and all 64 parishes. Annual 2025 Census child poverty estimates provide context. They are not a SNAP eligibility denominator or a monthly poverty series.

Newer published snapshots remain separately attributed. Their source identities and reporting months stay separate from the original LDH series. No September endpoint has been reconstructed, and the original LDH monthly charts have not been extended using secondary calculations.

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

The federal monthly comparisons use June and July from these same tables. Persons fell by 12,914, or 2.1 percent; households fell by 6,989, or 2.2 percent; benefits fell by $2,741,989, or 2.3 percent. The separate July 2025 to July 2026 federal recipient decline is 186,385, or 23.3 percent. Percent changes divide the difference by the earlier observation and round to one decimal place. July benefits round to $115.6 million; the exact federal input is retained in the table and audit file.

USDA warns that June and July observations are preliminary, subject to significant revision, and may include disaster assistance. Its Louisiana recipient counts differ from LDH's original table: July 2025 is 800,046 federally versus 805,633 in LDH, and June 2026 is 626,575 federally versus 635,406 in LDH. No retrieved official explanation reconciles the Louisiana differences. The dashboard therefore retains both source identities, uses each source's own comparison values, and does not connect the federal July point to the LDH June point. Federal totals provide no child breakdown.

The exact inputs, source URLs, cutoff dates, status labels, and missing endpoint fields are recorded in [data/current-snapshot.json](data/current-snapshot.json). This file is a provenance record for the embedded display, not an automated pipeline.

| Series | Observation cutoff | Verification in this review |
| :--- | :--- | :--- |
| CBPP published participation changes | September 2026 | Public Louisiana row checked; secondary source clearly attributed; no original monthly endpoint inferred |
| USDA persons, households, and benefits | July 2026 | Three original federal tables retrieved; preliminary status and separate comparison basis disclosed |
| Total recipients and cases | June 2026 | Original two page LDH table retrieved; twelve monthly observations reconciled |
| Children and adults | June 2026 | Original LDH age PDF supplied for this review; all twelve monthly statewide rows and all 64 parish rows reconciled |
| Renewal outcomes, archived | June 2026 | Historical inputs retained in this ledger; the dashboard section has been removed; current original table not retrieved |
| Earned income households | June 2026 | Original June statewide row rechecked; July baseline retained from the historical series and matched by the available older official summary |
| Benefits | June 2026 | Historical observations and fiscal totals retained; accessible cached summary stopped at April |
| Closure events | Effective July 2026 | Original twelve report series rechecked; report months July 2025 through June 2026 |
| District observations | December 2025 benefit month | Existing 144 records preserved and map attributes reconciled; no new district observation claimed |
| Certified payment error rates | Federal FY2025 | All displayed Louisiana and national certified rates rechecked against original USDA tables |
| Case and Procedural Error Rates | Federal FY2025 | Original USDA annual CAPER tables checked; distinct from monthly closure reason shares |
| Census poverty context | 2025 ACS annual estimates | Original B17020, B17001, and B17002 summary files retrieved; release date October 29, 2026 |
| FRAC fiscal reference | August 2026 publication using federal FY2025 issuance | Original FRAC table rechecked |

CBPP's downloadable workbook links to the [LDH FY2027 statistics index](https://ldh.la.gov/page/program-statistics-2026-2027). The renewed retrieval returned HTTP 403 with Cloudflare error code 1010, establishing an automated access restriction. Retrieval stopped without bypassing that restriction. This is an access gap, not evidence that later reports are unpublished. CBPP's directly published changes are shown in the new attributed snapshot, while the original LDH monthly series retains its earlier cutoff.

Open source requests recorded November 2, before recovery of the FY2027 statewide fiscal summary:

1. Original children and adults tables for July, August, and September 2026. The June 2026 age table and all earlier months in that fiscal year have now been verified from the supplied original PDF.
2. Original total recipient, case, benefit issuance, renewal, and earned income household tables for July 2026 onward.
3. Closure reports after the June 2026 report, with report dates and effective dates checked separately.
4. A current FY2027 index check to establish whether October 2026 has been released.

Some official URLs returned HTTP 403 intermittently. A successful indexed official table was usable as evidence; a later failed retrieval did not establish that the source had changed. The original supplied age PDF resolved the earlier June child source gap. The older cached fiscal summary was not used to invalidate later historical benefit observations. Links are retained when access is restricted, with the limitation recorded here.

### Exact original tables checked

* [LDH cases and recipients](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Cases_Rec.pdf): cases on page 1, recipients on page 2. Downloaded PDF SHA256: `f61c2ae50b24fcb1a5469b661e52588e43be87d86b5e9c43c8642f12373607df`.
* [LDH cases by parish and region](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Cases.pdf): twelve monthly case columns through June 2026.
* [LDH households with earned income](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_HH_Earned_Income.pdf): June statewide row on page 2, May row on page 4.
* [LDH closure reasons](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Closures.pdf): twelve pages in reverse report order. Page 1 is the June 2026 report for closures effective July 2026; page 12 is the July 2025 report for closures effective August 2025.
* [LDH child and adult table](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Age.pdf): the original 24 page PDF supplied for this review contains July 2025 through June 2026, with two pages per month in reverse order. State totals appear on pages 24, 22, 20, 18, 16, 14, 12, 10, 8, 6, 4, and 2. SHA256: `bf9f5977bfe878007f1f997dab96b0e79e2256541302797996396d657ec87e41`. PDF metadata dated July 13, 2026 is not treated as a public release date.
* [LDH population and poverty comparison](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Rec_Pov.pdf): supplied original twelve month report, SHA256 `d2ba590b6f5a0bd4b06e33ca9dd9e0ea032b0a4bf03f175ddee2e907f8fdbee3`. The fixed population and poverty columns require the interpretation below.
* [LDH fiscal summary](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_SFY_Totals.pdf): the accessible cached version stopped at April. June benefits, annual fiscal totals, and renewal inputs retain their earlier dashboard provenance; this review does not present them as newly retrieved observations.

### Verified monthly children, adults, recipients, and cases

These are original agency observations, not reconstructed values. The July baseline is unchanged. Children means recipients under 18 in the LDH age report. The statewide age totals reconcile to the separate recipient table in every month.

| Month | Children under 18 | Adults | Total recipients | Cases | Age PDF page |
| :--- | ---: | ---: | ---: | ---: | ---: |
| July 2025 | 363,165 | 442,468 | 805,633 | 396,857 | 24 |
| August 2025 | 359,702 | 439,006 | 798,708 | 393,967 | 22 |
| September 2025 | 356,825 | 435,944 | 792,769 | 391,469 | 20 |
| October 2025 | 354,464 | 431,528 | 785,992 | 387,703 | 18 |
| November 2025 | 321,093 | 400,201 | 721,294 | 361,823 | 16 |
| December 2025 | 341,652 | 414,420 | 756,072 | 371,568 | 14 |
| January 2026 | 324,945 | 396,715 | 721,660 | 356,665 | 12 |
| February 2026 | 305,538 | 380,699 | 686,237 | 343,264 | 10 |
| March 2026 | 289,499 | 353,793 | 643,292 | 322,751 | 8 |
| April 2026 | 284,017 | 353,557 | 637,574 | 321,021 | 6 |
| May 2026 | 280,069 | 352,660 | 632,729 | 319,677 | 4 |
| June 2026 | 281,101 | 354,305 | 635,406 | 320,603 | 2 |

The audit file [data/child-participation-monthly.csv](data/child-participation-monthly.csv) preserves the monthly inputs and source pages. All 64 parishes had fewer child recipients in June 2026 than in July 2025. State totals also include the agency's Other or Virtual records; these are not assigned to a parish. June's 64 parish child counts sum to 280,973, plus 128 in Other, giving the published 281,101 statewide count. Parish labels normalize only La Salle, De Soto, and St. John the Baptist; no counts are redistributed.

Children declined by 82,064, or 22.6 percent, over the July baseline comparison; adults declined by 88,163, or 19.9 percent. Children were 45.1 percent of the July caseload and 48.2 percent of the total decline. May to June child participation increased by 1,032, or 0.4 percent. These are net differences between monthly counts, not a count of unique children followed as they left SNAP. The November decline and December increase are preserved in the chart, so the series is not described as an uninterrupted monthly decline.

The same original table reports June 2025 cases of 395,732 and recipients of 801,890. The distinct recipient comparisons are:

* July baseline: 805,633 minus 635,406 equals 170,227 fewer, or 21.1 percent of the July baseline. July to June is an eleven month endpoint comparison.
* Year over year: 801,890 minus 635,406 equals 166,484 fewer, or 20.8 percent of June 2025.
* Month over month: 635,406 minus 632,729 equals 2,677 more, or 0.4 percent of May 2026.

June earned income households are 82,475 of 320,603 total households, or 25.72 percent. The original June report lists earned income of $137,078,547.42 and average earned income of $1,662.06 among those households. The historical July endpoint is 116,054 earned income households, so the decline is 33,579, or 28.9 percent. Total cases declined by 76,254, or 19.2 percent, over the same July to June endpoints.

### Historical renewal and benefit inputs

Historical redetermination inputs are retained here for provenance after removal of the dashboard section. The earlier series reports July 2025 outcomes of 55.67 percent recertified and 44.33 percent closed, compared with 35.54 percent recertified and 64.46 percent closed in June 2026. These are shares of recorded renewal outcomes. A closure does not establish continued eligibility or identify a cause. At the November 2 review, the original renewal file could not be retrieved. See the [June statewide renewal dispositions](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Redets.pdf#page=2) for the subsequently verified 5,106 recertifications and 9,261 closures, including LaCAP.

The historical benefit comparison uses $184.57 per recipient in July 2025 and $186.32 in June 2026, an increase of about 0.9 percent, while issuance fell 20.4 percent. The aggregate comparison does not imply that each household's allotment was unchanged. Retained LDH state fiscal year totals are $1.866896 billion in 2024–25 and $1.622294 billion in 2025–26, a decline of about $244.6 million, or 13.1 percent. Ten percent of the latter is an illustrative $162.2 million benefit share. Annualizing June's approximately $118.4 million issuance produces an illustrative 10 percent share of $142.1 million. These historical LDH figures retain their earlier provenance because the newly accessible cached summary ended in April. They are distinct from the newly retrieved July USDA snapshot and FRAC's federal fiscal year denominator.

### Census child poverty and the LDH poverty benchmark

The [2025 ACS one year estimates](https://www.census.gov/newsroom/press-kits/2026/acs-1-year-estimates.html) were released October 29, 2026. The dashboard uses original Census summary files for [B17020, poverty status by age](https://www2.census.gov/programs-surveys/acs/summary_file/2025/table-based-SF/data/1YRData/acsdt1y2025-b17020.dat), [B17001, poverty status by sex and age](https://www2.census.gov/programs-surveys/acs/summary_file/2025/table-based-SF/data/1YRData/acsdt1y2025-b17001.dat), and [B17002, income to poverty ratio](https://www2.census.gov/programs-surveys/acs/summary_file/2025/table-based-SF/data/1YRData/acsdt1y2025-b17002.dat). These are annual survey estimates, not November 2026 observations.

| Geography | Children under 18 below 100 percent of poverty | Children for whom poverty status is determined | Calculated rate |
| :--- | ---: | ---: | ---: |
| Louisiana | 259,925 | 1,033,089 | 25.2% |
| United States | 10,484,141 | 70,656,634 | 14.8% |

For B17020, the child numerator is E003 + E004 + E005; the denominator adds E011 + E012 + E013. The Louisiana numerator is 88,550 + 92,152 + 79,223. The denominator adds 234,440 + 253,421 + 285,303. Both geographies reconcile exactly to independently summed child rows in B17001. Percentages divide the estimated count by its own estimated child universe and round to one decimal place. The published aggregate child margin of error was not independently retrieved; component margins are not presented as an aggregate margin, and no significance claim is made.

For the same nominal below 125 percent threshold used in the LDH benchmark, 2025 B17002 has four relevant bins. Louisiana's 400,739 below 0.50, 199,909 from 0.50 to 0.74, 212,033 from 0.75 to 0.99, and 206,729 from 1.00 to 1.24 sum to **1,019,410 people**. This is 22.7 percent of the 4,495,160 people for whom poverty status is determined. The calculation uses E002 + E003 + E004 + E005; the 0.50 to 0.99 range is split into two cells in this table. No aggregate margin of error is invented.

LDH's monthly report repeats a fixed **1,079,536** residents below 125 percent of poverty and a population column of 4,532,187. The heading dates the population column to a July 1, 2020 Census estimate, but does not establish the source table or year of the poverty estimate. The dashboard therefore compares the LDH benchmark with the clearly dated 2025 Census estimate without calling their difference a measured poverty decline. Neither number is a count of people eligible for SNAP.

The former ratio of monthly SNAP recipients to LDH's fixed poverty benchmark was 74.6 percent in July 2025 and 58.9 percent in June 2026. It moved only with recipient counts. It is not actual SNAP takeup, does not track a changing monthly poverty population, and is no longer the main poverty chart. Monthly SNAP recipients and annual poverty populations are not matched people or identical periods. The current chart compares Louisiana and United States child poverty using the same Census definition and year; no correlation with SNAP enrollment is calculated.

Census poverty uses money income before taxes and excludes noncash benefits such as SNAP. Its universe excludes unrelated children under 15, people in institutional group quarters, college dormitory residents, and people in military barracks. The income questions concern the preceding twelve months. See [Census poverty brief ACSBR-029](https://www2.census.gov/library/publications/2026/demo/acsbr-029.pdf), page 6 for the universe and Appendix Table 1 for state estimates. Louisiana's all age poverty estimate is 812,681, or 18.1 percent, with a 90 percent margin of error of 37,572 people or 0.8 percentage points. The published change from 18.7 percent in 2024 to 18.1 percent in 2025 is not statistically significant. Census also cautions that 2024 to 2025 count changes include population methodology updates; the dashboard does not interpret raw count differences as a clean temporal change.

The supplied comparative social characteristics table is ACS CP02, with separate annual columns. Its 1,043,090 children refer to the civilian noninstitutionalized disability universe, and its 28.2 percent refers to households with children. Neither is a child poverty measure. The dashboard's poverty counts come from the verified poverty tables above. Exact inputs, formulas, source hashes, and limitations are in [data/child-poverty-context.json](data/child-poverty-context.json).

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

## Closure records and quality control

The dashboard tracks payment accuracy alongside errors in denials and closures because they describe different administrative outcomes. Their definitions and denominators remain separate.

| Federal fiscal year | Louisiana overpayment | Louisiana underpayment | Louisiana payment error rate | United States payment error rate | Louisiana CAPER | United States CAPER |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| FY2024 | 5.14% | 1.48% | 6.62% | 10.93% | 28.10% | 43.81% |
| FY2025 | 6.84% | 1.30% | 8.14% | 10.62% | 30.51% | 38.34% |

Original USDA sources: [FY2024 payment errors](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-fy24QC-PER.pdf), [FY2025 payment errors](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-qcfy25-per.pdf), [FY2024 CAPER](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-fy24QC-CAPER.pdf), and [FY2025 CAPER](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-qcfy25-caper.pdf). FY2024 tables are dated June 30, 2025; FY2025 tables are dated June 24, 2026. Louisiana's payment error rate rose 1.52 percentage points, with overpayment up 1.70 points and underpayment down 0.18 points. Its CAPER rose 2.41 points. These differences are descriptive, with no causal or significance claim.

**Payment error rate (PER)** estimates overpayment and underpayment dollars relative to benefits issued, using reviewed active cases and federal validation. The components are added rather than netted. It is not the share of recipients who committed fraud. The national rate weights state rates by their share of national benefit issuance. Certified totals are retained even when rounded components do not add exactly. [USDA's overview](https://fns-prod.azureedge.us/snap/qc) and [7 CFR 275.23](https://www.ecfr.gov/current/title-7/subtitle-B/chapter-II/subchapter-C/part-275/section-275.23) describe the calculation. The [individual error tolerance](https://fns-prod.azureedge.us/snap/qc/ett) excludes errors at or below $57 in FY2025, $58 in FY2026, and $59 in FY2027 from this calculation.

**Case and Procedural Error Rate (CAPER)** is a separate annual quality control measure for denied applications and terminated or suspended benefits. It covers accuracy of the action and compliance with required procedures, notices, and timing. An incomplete or late notice may be an error even if the eligibility decision is correct. Louisiana's 30.51 percent is not the share of all closures, the procedural reason share, or an estimate that 30.51 percent of closed households remained eligible. See the [USDA CAPER definition](https://fns-prod.azureedge.us/snap/qc/caper).

**Procedural closure share** is the number of recorded closure events assigned to procedural categories divided by all recorded closure events in the stated effective months. The 75.3 percent aggregate is not a verified error rate. The renewal closure share uses yet another denominator: recorded redetermination outcomes. These percentages cannot be combined or substituted for one another.

The available closure series spans effective August 2025 through July 2026: two months of federal FY2025 and ten months of FY2026. FY2025 quality control covers October 1, 2024 through September 30, 2025, before the October 2025 transfer to LDH and November 2025 work rule changes. FY2026 quality control covers October 1, 2025 through September 30, 2026; its certified rate is not yet verified as published. There are **zero complete matched annual pairs** between the present monthly closure series and the annual quality control measures. No correlation is calculated, and repeating an annual rate over monthly closure observations would not create independent annual evidence.

A closure does not itself lower the payment error rate. As an analytical possibility, changes in the composition of participating households could affect the measured rate, but a smaller caseload does not mechanically lower a ratio. A household's issued benefits may still be reviewed even if its case later closes. These aggregate data do not establish an effect of closures on payment accuracy or an agency motive. A future analysis would require complete fiscal years of closure events, additional annual quality control observations, consistent definitions and coding, and an explicit design addressing other changes.

The next normal deadline is **June 30, 2027 for FY2026 rates** under 7 CFR 275.23(c). The regulation allows a delay where late state data prevent calculation; this is not a guaranteed publication date. Exact annual inputs, definitions, sources, and comparison limits are recorded in [data/payment-accuracy.json](data/payment-accuracy.json).

### Public timeline sources

| Event | Date | Public source |
| :--- | :--- | :--- |
| H.R. 1 enactment; July baseline | July 4, 2025 | [GovInfo law record](https://www.govinfo.gov/app/details/PLAW-119publ21) |
| SNAP transfer from DCFS to LDH | October 1, 2025 | [LDH transition announcement](https://ldh.la.gov/news/snap-to-ldh) |
| Expanded ABAWD age range for applicable applications and redeterminations | November 1, 2025 | [LDH applicability chart](https://www.ldh.la.gov/page/abawd), also identified by [page 5514](https://ldh.la.gov/page/5514) |
| Shutdown disruption; restoration announcement | November 2025; November 17, 2025 | [LDH notice](https://ldh.la.gov/news/shutdown-snap-benefits) and [governor announcement](https://www.gov.louisiana.gov/news/4989) |
| New 36 month ABAWD time limit period | April 1, 2026 | [LDH time limit guidance](https://www.ldh.la.gov/page/abawd) identifies April 2026 through March 2029 |
| Original LDH child series cutoff | June 2026 | [Original LDH recipients by age](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats25-26/SNAP/fy2026_FS_Age.pdf), page 2 |
| Separately attributed child comparison | September 2026 | [CBPP public tracker](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-harmful-2025), updated October 23 |
| State administrative share rises to 75 percent | October 1, 2026 | [Public Law 119 21](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm), section 10106 |
| Content review; separate September CBPP and July USDA snapshots | November 2, 2026 | This review ledger; November is not a new observation month |
| Normal FY2026 annual accuracy publication deadline | June 30, 2027 | [7 CFR 275.23(c)](https://www.ecfr.gov/current/title-7/subtitle-B/chapter-II/subchapter-C/part-275/section-275.23), subject to the late state data exception |
| General benefit sharing start, scheduled future policy | October 1, 2027 | Same law, section 10105; statutory exceptions apply |

Official indexed LDH statements were available where direct page retrieval returned 403. The governor's full louisiana.gov URL worked during this review; the shorter gov.la.gov URL did not. Only public agency statements with a dated source may be used for an agency explanation. Such an explanation is kept separate from measured outcomes and independent causal findings. The timeline's proximity and sequence do not establish causation.

Federal FY2028 begins **October 1, 2027**. Under section 10105, the state benefit share is 0 percent when the payment error rate is below 6 percent; 5 percent from 6 to below 8 percent; 10 percent from 8 to below 10 percent; and 15 percent at 10 percent or higher. For FY2028, states may elect their FY2025 or FY2026 rate. Later years use the third preceding fiscal year: FY2029 uses FY2026 and FY2030 uses FY2027.

Louisiana's FY2025 rate of 8.14 percent supports a 10 percent scenario if that year is selected, not a settled FY2028 assessment. A FY2025 rate multiplied by 1.5 reaching at least 20 percent permits a delayed start in FY2029; the statutory FY2026 condition permits a delayed start in FY2030. Louisiana's FY2025 rate does not qualify, and no unpublished FY2026 result is assumed. The administrative share change is separate: section 10106 raises the state share to 75 percent beginning October 1, 2026, federal FY2027. No pending proposal is displayed as enacted law.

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

The current application embeds analytical data and geography in index.html. It uses Chart.js, Leaflet, Tailwind CSS, and Inter from external providers. No current Airtable pipeline, database, package manifest, repository agent instructions, or custom deployment workflow was present in the inspected tracked tree. The managed GitHub Pages workflow publishes main. Monthly source rows and calculations are documented here and embedded in the application; there is no automatic ingestion of newly published data. The audit files are [child participation](data/child-participation-monthly.csv), [poverty context](data/child-poverty-context.json), [payment accuracy](data/payment-accuracy.json), and [separate newer snapshots](data/current-snapshot.json). They make the inputs reviewable without implying an automated data pipeline.

The November 2 changes preserve the existing district observations and display metadata. A matching map and table proves internal consistency, not a new verification of legislative membership. The older roster check date remains September 3, 2026.

## Source Hierarchy

The dashboard uses three categories of evidence:

**Primary government data** include administrative figures published by Louisiana and federal agencies responsible for SNAP, and the separately identified Census survey estimates used for poverty context.

**Author calculations** use published administrative observations or Census survey estimates. These calculations do not create new underlying observations, matched populations, or a causal relationship.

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
* A fixed population benchmark below 125 percent of poverty, with its year not established in the supplied table; this is not a measure of SNAP takeup
* SNAP case closures by reason
* Monthly administrative trends used in the procedural churn analysis

### Child Participation in the original FY2026 age report

The FY2026 age report provides these historical statewide endpoints:

* **July 2025 child participation:** 363,165
* **June 2026 child participation:** 281,101
* **Calculated decline:** 82,064 children
* **Calculated percentage decline:** 22.6 percent

LDH also reports total participation of 805,633 in July 2025 and 635,406 in June 2026.

The resulting decline of **170,227 participants, or 21.1 percent**, is an author calculation from the published monthly endpoints.

Both beginning and ending child counts are published agency figures. Their difference measures a net participation decline; it does not count unique children tracked leaving SNAP or identify why they left.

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

The procedural share remains a majority under this sensitivity check. Matching major totals do not establish that either published month is a duplicate.

Additionally, 34,305 closures are classified by the agency only as “Other.” The dashboard does not assign those cases to a more specific reason without supporting administrative documentation.

---

## 2. Louisiana Department of Health

### SNAP Quality Control

https://ldh.la.gov/page/snap-quality-control

Used for Louisiana specific SNAP quality control information and state administrative context.

Where a publicly reported preliminary state figure differs from a subsequently certified USDA figure, the dashboard treats the **USDA certified rate as authoritative for federal cost share purposes**.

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

USDA's **Case and Procedural Error Rate**, or CAPER, separately evaluates denial, termination, and suspension decisions and required procedures, notices, and timing. A procedural error does not necessarily mean the household was eligible. The annual table, definitions, and limits on comparison with monthly closure records appear in [Closure records and quality control](#closure-records-and-quality-control).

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

The November 24 workbook supplies Louisiana's statewide child counts for July through October 2026. Exact cells, attribution, checks and calculations are documented in the [December 8 source review](#statewide-participation-review-of-december-8-2026). [CBPP workbook](https://snaptracker.apps.cbpp.org/data/downloadable_data.xlsx)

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

The historical July 2025 to June 2026 comparison yields a **22.6 percent** decline. Extending the comparison through October gives a **22.8 percent** decline. The December 5 review documents the rounded October summary, and the December 8 review documents the exact monthly counts. The November 2 review retains the previous comparison through September 2026.

### Historical Snapshot Note

Earlier CBPP analysis using April 2026 data reported a decline of:

* 168,059 total participants
* 79,148 children
* 21 percent overall
* 22 percent among children

Those figures describe the historical **April 2026 snapshot**. The current statewide comparison ends in October 2026.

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

### Child participation decline through October 2026

363,165 children in July 2025 minus 280,206 in October 2026 gives **82,959 fewer children**. Dividing by 363,165 yields a **22.8% decline**. The [December 8 review](#statewide-participation-review-of-december-8-2026) identifies the original and republished source for each endpoint.

### Total participation decline through October 2026

805,633 recipients in July 2025 minus 620,937 in October 2026 gives **184,696 fewer recipients**, or **22.9%** of July participation.

### Children's share of the decline

82,959 fewer children divided by 184,696 fewer recipients gives **44.9%**. This share measures children's contribution to the net change in monthly participation.

### Procedural Closure Share

242,560 procedural closures divided by 322,048 total closures:

**75.3 percent**

These calculations may differ slightly from outside publications that round percentages to whole numbers.

---

# What Is Not Estimated

The dashboard intentionally avoids creating figures where the underlying administrative data do not support them.

It does **not** estimate:

* Child SNAP participation by legislative district
* Payment error rates for FY2020, FY2021, or an unpublished FY2026 result
* Unpublished monthly SNAP enrollment
* The number of procedural closures attributable to any specific technology failure without supporting administrative evidence
* The number of eligible people improperly removed from SNAP
* A causal effect of H.R. 1 on Louisiana's participation decline
* Actual SNAP takeup from a ratio of SNAP recipients to the Census poverty population
* A correlation between annual quality control rates and the present closure period, which supplies no matched complete fiscal years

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

**Statewide participation.** Monthly records cover July 2025 through October 2026. Original LDH age records and parish observations extend through June. Statewide child counts for July through October come from state agency data published by CBPP. LDH's original statewide fiscal records verify all age recipients, households, households with earnings and recipient benefits through October.

**Other reporting periods.** LDH's closure analysis spans effective August 2025 through July 2026. USDA's latest verified monthly Louisiana release covers September 2026. The latest certified Louisiana PER and CAPER are for federal FY2025. The ordinary FY2026 rate publication deadline is June 30, 2027, subject to the late state data exception. Census context uses the 2025 ACS one year estimates released October 29, 2026. The district benefit month is December 2025.

**Archived source and content review** · December 8, 2026 at 8:03 a.m. CST. Use the separate reporting month or fiscal year with each figure.

## December 9 research expansion

The [complete pre expansion archive](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/tree/archive/2026-12-09-pre-expansion) preserves the prior repository tree and layout. New sections separate fiscal scenarios, legislative status and observed school nutrition participation. FRAC's July 2026 report, tables 1 and 2, records 1,205 participating Louisiana schools out of 1,275 eligible (94.5 percent), compared with 1,230 out of 1,301 in the prior school year. The net decline is 25 divided by 1,230, or 2.0 percent. District adoption is 131 of 147 eligible districts. Original table images checked December 9, 2026. [Report](https://frac.org/wp-content/uploads/2026/08/CEP-Report-2026.pdf). No causal inference or school level projection is made. [Baseline data](data/cep-baseline.json). Fiscal simulator uses existing FRAC issuance and administrative inputs, statutory PER bands and a hypothetical delay; no new fiscal forecast is asserted. School inventory and geographic joins remain pending.

## December 9 implementation audit

The [prior expanded release](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/tree/archive/2026-12-09-research-expansion) is archived. FRAC July 2026 report Table 3, PDF page 15, was visually verified December 9: 25 to 39%: 5 adopting of 57 eligible; 40 to 49%: 155 adopting of 169 eligible; 50 to 59%: 326 adopting of 330 eligible; 60% or higher: 719 adopting of 719 eligible. The first three bands contain 486 adopting schools, or 40.3% of 1,205. The 60% and higher band straddles the 62.5% full free claiming threshold, so the exact number below that threshold cannot be inferred. These are observed ISP bands, not projected losses. [Table 3](https://frac.org/wp-content/uploads/2026/08/CEP-Report-2026.pdf#page=15). LDH's [2026 Sun Bucks school listing](https://ldh.la.gov/page/sun-bucks-cep-schools) provides school names, LEAs and identifiers, but its coverage must be reconciled against the FRAC universe; it is not assumed to be a complete CEP inventory. [LDOE CEP program](https://doe.louisiana.gov/school-system-leaders/school-system-finances/grants/community-eligibility-provision) is the source contact for original ISP, enrollment, groups and renewal dates. No district exposure estimates are imputed. See [research register](research/implementation-register.md) and [ISP data](data/cep-isp-bands.json).

## Louisiana School Nutrition Exposure Index

December 9, 2026: independent illustrative claiming sensitivity calculator and [methodology](research/cep-exposure-methodology.md) added. FRAC interactive school records not extracted; state aggregate data requested. No named school scores or map published.

## Congressional watch: December 9, 2026 at 10:20 p.m. CST

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

As of December 9, 2026 at 10:20 p.m. CST, Section 4102 remains pending. H. Res. 1693 has been reported by the Rules Committee but not verified as adopted by the House. The December 10 schedule lists the rule for possible consideration. General benefit cost sharing remains October 1, 2027 under current law, subject to exceptions; the proposal would defer the general start to October 1, 2029. Administrative financing is separate. Congress.gov direct retrieval unsuccessful.

* 2026-12-09 | 2:40 p.m. CST (earliest announced consideration, not actual start): **Emergency Rules Committee consideration.** H.R. 11270 added to emergency agenda; consideration scheduled no earlier than 2:40 p.m. Central. [Official source](https://rules.house.gov/media/announcement/meeting-announcement-december-9-2026).
* 2026-12-09 | Exact event time unknown: **Amendment to strike Section 4102.** Clyde amendment version 2 proposes removing the benefit cost sharing delay; revised, not adopted. [Official source](https://rules.house.gov/bill/119/hr-11270).
* 2026-12-09 | Exact event time unknown: **Closed rule reported.** Rules Committee reported H. Res. 1693 by voice vote; H. Rept. 119–928. If adopted, ordinary floor amendments are not permitted. One hour of general debate and one motion to recommit are provided. [Official source](https://rules.house.gov/bill/119/hr-11270).
* 2026-12-09 | 9:00:26 p.m. CST (House Clerk 10:00:26 p.m. Eastern): **House adjourns.** No adoption of H. Res. 1693 or passage of H.R. 11270 verified in the December 9 proceedings. [Official source](https://clerk.house.gov/FloorSummary/ViewFloorActions).
* 2026-12-09 | Exact event time unknown: **Separate Senate procedural vote.** Roll call 300 rejected cloture on the motion to proceed to H.R. 2913, 45 to 50. This was not a direct vote on Section 4102. [Official source](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm).
* 2026-12-10 | 8:00 a.m. CST (scheduled convening; not a completed event): **House rule listed for potential consideration.** First votes expected 11:30 a.m. Central; last votes expected 4:30 p.m. Central. No specific Farm Bill rule vote time confirmed. [Official source](https://www.majorityleader.gov/schedule/).

Illustrative FY2028 exposure remains $226.4 million under current law versus $42.3 million if the delay is enacted, holding existing FRAC inputs constant. No new fiscal estimate or observed participation revision. No private correspondence used.

## Congressional watch: December 10, 2026 at 5:33 p.m. CST

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

House adopted H. Res. 1693 by 404 to 17 at 2:55 p.m. CST on December 10. This is adoption of the closed rule, not passage of H.R. 11270. Section 4102 remains in the introduced bill; ordinary floor amendments are not permitted under the adopted rule. Final House passage, Senate passage and enactment have not been verified. Current law retains the general October 1, 2027 benefit cost share start, subject to statutory exceptions. The proposal would begin October 1, 2029, using FY2027 payment error rates for FY2030. Administrative financing remains separate.

* 10:36:43 CST: House takes up H. Res. 1693. Formal consideration of the rule begins.
* 10:38:11 CST: Rule debate begins. House proceeds with debate on the procedural resolution.
* 11:24:33 CST: Recorded vote requested. Proceedings postponed after a recorded vote was demanded on the previous question.
* 14:40:30 CST: Previous question ordered. Roll call 352: 409 yeas, 8 nays.
* 14:55:24 CST: House adopts closed rule. Roll call 353: 404 yeas, 17 nays. This is not final passage of the Farm Bill.

Official records: [floor](https://clerk.house.gov/FloorSummary/ViewFloorActions) · [rules](https://rules.house.gov/bill/119/hr-11270) · [bill](https://www.govinfo.gov/content/pkg/BILLS-119hr11270ih/html/BILLS-119hr11270ih.htm) · [resolution](https://www.govinfo.gov/content/pkg/BILLS-119hres1693rh/html/BILLS-119hres1693rh.htm) · [vote](https://clerk.house.gov/Votes/2026353?Page=2) · [senate](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm). House floor records reviewed through 5:01:25 p.m. CST. Congress.gov direct retrieval unsuccessful. No verified final passage. Illustrative fiscal inputs and all observed participation records unchanged.

## Congressional and regulatory watch: December 11, 2026 at 10:13 a.m. CST

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

House passed H.R. 11270 on December 11 at 9:54:22 a.m. CST, 376 yeas to 43 nays (roll call 355). The bill was considered under the closed rule adopted December 10; no amendment removing Section 4102 is recorded in the retrieved House proceedings. Section 4102 in the introduced text moves the general benefit cost share start to October 1, 2029 (FY2030) and uses FY2027 payment error rates for the initial year. Senate passage and enactment remain unverified. Current law remains in force, with a general October 1, 2027 benefit cost share start subject to statutory exceptions; the 75 percent state administrative share is separate.

* 08:18:21 CST: House begins consideration of H.R. 11270. Consideration under H. Res. 1693.
* 08:18:47 CST: General debate begins. House debates the Farm Bill under the closed rule.
* 08:51:08 CST: Debate resumes. House resumes consideration.
* 09:27:51 CST: Previous question ordered. Ordered pursuant to the rule.
* 09:54:22 CST: House passes Farm Bill. Roll call 355: 376 yeas, 43 nays. Senate passage and enactment remain pending.
* 09:54:28 CST: Motion to reconsider disposed of. Laid on the table without objection.

December 10: a joint governors' letter published by the North Carolina governor's office urges USDA to withdraw its proposed BBCE restriction. The letter describes its signatories as representing 24 states. This is a public regulatory comment position, not a final rule or a measured change in eligibility. [Published letter](https://governor.nc.gov/december-10-2026-joint-letter-led-governor-stein-letter-us-department-agriculture).

Illustrative FY2028 exposure remains $226.4 million under current law and $42.3 million under the proposed delay, using unchanged FRAC reference assumptions. The two year benefit cost deferral illustration remains $368.2 million, not realized savings. The official House floor record confirms passage. The separate roll call detail and Congress.gov were inaccessible at review; the engrossed text and Senate receipt were not independently retrieved. The introduced text (pages 322 and 323) and closed rule were verified. No change to existing fiscal inputs or observed participation series.

Official sources: [floor](https://clerk.house.gov/FloorSummary/ViewFloorActions) · [rules](https://rules.house.gov/bill/119/hr-11270) · [section 4102](https://rules.house.gov/sites/evo-subsites/republicans-rules.house.gov/files/documents/ffnsa26_01_xml.pdf#page=322) · [senate](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm) · [senate committee](https://www.agriculture.senate.gov/farm-bill) · [governors letter](https://governor.nc.gov/december-10-2026-joint-letter-led-governor-stein-letter-us-department-agriculture).


## Congressional status refresh: December 11, 2026 at 12:52 p.m. CST

> **Archived review.** This entry records what was known on the date above. [December 15 overview](#louisiana-snap-evidence-as-of-december-15-2026)

House passed H.R. 11270 on December 11 at 9:54:22 a.m. CST, 376 yeas to 43 nays (roll call 355). The House Clerk floor record reconfirms passage under a closed rule. Section 4102 in the introduced text proposes moving the general benefit cost share start to October 1, 2029 (FY2030), using FY2027 payment error rates for the initial year. Senate receipt, passage and enactment are not verified. The December 11 Senate vote 303 concerns cloture on H.R. 1520, not the Farm Bill. Current law retains the general October 1, 2027 start, subject to statutory exceptions. The 75 percent state administrative share is separate and unchanged by the proposed benefit delay.

The House Clerk floor summary reconfirms final passage and reports the conclusion of anticipated legislative business at 10:28:07 a.m. CST. The individual roll call was reported accessible in the 12:35 p.m. monitoring review; repeat retrieval at this review was unsuccessful. The Senate official roll call list shows vote 303 on H.R. 1520; the Senate Agriculture Committee page still lists the negotiated text released December 6 and technical corrections December 8. Congress.gov and the engrossed text were inaccessible. No Senate receipt, passage or enactment was verified. Fiscal assumptions and observed participation data remain unchanged.

The proposed delay remains conditional on enactment. FY2028 illustrative exposure remains $226.4 million under current law and $42.3 million under the proposed delay; the two year benefit cost deferral illustration remains $368.2 million, not realized savings. The proposal does not itself reverse existing eligibility restrictions or restore lost benefits. No participant count is presented as a guaranteed number of households protected.

Sources: [House proceedings](https://clerk.house.gov/FloorSummary/ViewFloorActions) · [House roll call 355](https://clerk.house.gov/Votes/2026355?Page=1) · [Senate roll calls](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm) · [Senate floor log](https://www.periodicalpress.senate.gov/) · [Senate Agriculture Committee](https://www.agriculture.senate.gov/farm-bill) · [Congress.gov bill record](https://www.congress.gov/bill/119th-congress/house-bill/11270) · [Associated Press corroboration](https://apnews.com/article/776d9ada83725235ce650b4cb83e5e43).

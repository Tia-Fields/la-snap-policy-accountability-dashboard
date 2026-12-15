# Louisiana SNAP Child Impact Dashboard

An interactive policy research dashboard following children's SNAP participation and program accuracy in Louisiana during implementation of H.R. 1.

**Policy Analysis & Research: Tia Fields, Safety Net Policy Analyst, Invest in Louisiana**

[Live dashboard](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/) · [Source and calculation ledger](SOURCES.md)

**Last content update** · December 15, 2026

## USDA September 2026 state tables (verified December 15, 2026)

The three original USDA state tables are dated December 11, 2026. The release index retrieved still showed August; the original PDFs independently establish the September figures. August status changed from initial to preliminary, with the same Louisiana values. September is initial. Both months may undergo significant revision, and figures may include disaster assistance.

| Louisiana measure | September 2025 | August 2026 | September 2026 | Monthly change | Annual change |
|---|---:|---:|---:|---:|---:|
| Participants | 782,139 | 616,299 | 648,957 | +5.3% | -17.0% |
| Households | 386,514 | 309,488 | 322,798 | +4.3% | -16.5% |
| Benefits | $144,114,763 | $119,414,859 | $121,473,598 | +1.7% | -15.7% |

Monthly changes: 32,658 people, 13,310 households and $2,058,739 more benefits. Annual declines: 133,182 people, 63,716 households and $22,641,165 in benefits. Changes compare USDA observations only and percentages divide the difference by the earlier observation. September LDH reports 651,543 people, 324,244 households and $121,397,294 in benefits. LDH exceeds USDA by 2,586 people and 1,446 households; USDA exceeds LDH benefits by $76,304. Published scopes differ; the reason for the gaps remains unresolved. The federal data do not provide child counts and do not replace the October state series or revise parish or closure observations.

Original sources: [persons](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-persons-12.pdf) · [households](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-households-12.pdf) · [benefits](https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-benefits-12.pdf). [Structured snapshot](data/current-snapshot.json).



## Federal policy review of December 9, 2026

On December 6, House and Senate Agriculture Committee leaders released negotiated Farm Bill text; technical corrections followed December 8. The agreement would move the general SNAP benefit cost share start from October 1, 2027 (federal FY2028) to October 1, 2029 (federal FY2030) for all states. On December 9 the House agreed to H. Res. 1689 concerning H.R. 1520 by 344 to 74 (roll call 343, 1:37 p.m. Eastern). The temporary funding measure does not include the proposed delay. House Agriculture Chairman Thompson announced a leadership commitment to a Farm Bill vote this week; no specific floor date or enactment is confirmed. Senate negotiations remain unresolved. The administrative state share of 75 percent effective October 1, 2026 is separate and is not postponed by this benefit cost share proposal. Existing statutory dates, certified rates and fiscal scenarios remain unchanged; future benefit issuance and applicable error rates determine actual liability.

Verified December 9, 2026 at 3:07 p.m. CST. Public sources: [agreement](https://agriculture.house.gov/news/documentsingle.aspx?DocumentID=8297) · [text](https://www.agriculture.senate.gov/agricultural-act-of-2026-farm-bill-20) · [vote](https://clerk.house.gov/Votes/2026343) · [commitment](https://agriculture.house.gov/news/documentsingle.aspx?DocumentID=8301) · [crs](https://www.everycrsreport.com/files/2026-12-08_IN12723_552f7cbe64c5b1864cf2a455e0d44a7886690646.html) · [funding](https://www.axios.com/2026/12/09/government-shutdown-house-vote-spending-bill).

## Federal policy review of December 8, 2026

CBPP's December 7 public statement reports a bipartisan agreement to delay the SNAP benefit cost shift for all states by two years. This release treats the agreement as pending and retains the enacted general start of October 1, 2027, subject to statutory exceptions. [Public statement](https://www.cbpp.org/press/statements/congress-shouldnt-ignore-worsening-hunger-crisis-in-year-end-funding-package).

USDA published its proposed categorical eligibility rule on November 10. Written comments are due December 10, 2026. The proposed restriction of the TANF eligibility pathway is not a final rule. Louisiana household losses are not estimated from national projections. [Official Federal Register notice](https://www.govinfo.gov/content/pkg/FR-2026-11-10/html/2026-22936.htm).

Reviewed December 8, 2026 at 8:40 a.m. CST. Participation counts, fiscal scenarios and certified accuracy rates are unchanged by this policy review.

## October 2026 statewide participation

Louisiana had **280,206 children under 18 receiving SNAP in October 2026**, among **620,937 recipients of all ages**. Compared with July 2025, that is **82,959 fewer children (22.8%)** and **184,696 fewer recipients (22.9%)**. September had 295,774 children and 651,543 total recipients. From September to October, participation fell by 15,568 children (5.3%) and 30,606 people overall (4.7%). Children accounted for 44.9% of the net decline since July 2025. [CBPP monthly state agency workbook](https://snaptracker.apps.cbpp.org/data/downloadable_data.xlsx) · [LDH statewide fiscal report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_SFY_Totals.pdf)

The statewide series covers 16 benefit months. The first twelve months come from the original Louisiana Department of Health (LDH) recipients by age report. For July through October 2026, the Center on Budget and Policy Priorities (CBPP) publishes the Louisiana agency's monthly child counts in its workbook. The all age values agree with LDH's fiscal year 2027 report. Adult counts for those four months equal total recipients minus children. A difference between monthly counts measures the net change in participation. Identifying individual exits, returns or reasons for closure requires separate records. [Statewide monthly counts with row sources](data/child-participation-monthly.csv) · [Calculation and source notes](SOURCES.md#statewide-participation-review-of-december-8-2026)

## Reporting periods

July 2025 is the baseline. H.R. 1 was enacted July 4, 2025, and its provisions have different implementation dates.

| Series | Latest period in this release |
| :--- | :--- |
| Statewide children under 18 | October 2026. LDH age report through June, then state agency counts published by CBPP. |
| Statewide recipients, households, households with earnings and benefit issuance | October 2026. LDH state fiscal year 2027 totals. |
| Parish children, adults and recipients | June 2026. Twelve original monthly observations per parish. |
| USDA all age monthly snapshot | September 2026, initial and subject to revision. |
| LDH closure reasons | June 2026 report, with closures effective July 2026. |
| LDH renewal outcomes | June 2026 dispositions. |
| Legislative district cases, recipients and benefits | December 2025 benefit month. |
| Latest USDA certified PER and CAPER | Federal FY2025. |
| Census child poverty context | 2025 ACS one year estimates. |

## Parish participation and child poverty

Between July 2025 and June 2026, child participation fell in all 64 parishes. The statewide LDH age report shows 363,165 children in July and 281,101 in June, a decline of 82,064 (22.6%). Monthly statewide figures for July through October 2026 provide no geographic breakdown. June remains the comparison endpoint for the parish maps and tables. [LDH age report](data/ldh-snap-recipients-by-age-sfy2026.pdf)

### Parish map and printable district briefs

The [parish explorer](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/#parish-explorer) displays the 64 parishes across twelve benefit months. Choose an endpoint to compare with July 2025, switch between number and percentage change, and select a parish for its monthly counts and exact LDH source pages. The [companion ArcGIS map](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/parish-arcgis.html) shares the same reviewed geographic data. The application help link leads to the state directory with current provider listings.

The district explorer provides a printable brief for each House and Senate district. December 2025 district figures cover all ages. Each overlapping parish has a separate row for its whole parish child count.

[Parish monthly counts](data/parish-participation-monthly.csv) · [GIS data](data/parish-child-participation.geojson) · [Archived LDH age report](data/ldh-snap-recipients-by-age-sfy2026.pdf) · [Parish methods and boundaries](SOURCES.md#parish-participation-review-of-december-7-2026)

The 2025 ACS estimates **259,925 Louisiana children below poverty**, out of 1,033,089 children for whom poverty status is determined. The calculated rate is **25.2%**, compared with **14.8%** nationally. The estimates were released October 29, 2026; counts reconcile across original Census tables B17020 and B17001.

This replaces the former fixed denominator SNAP chart. An expandable note cross references the LDH all age benchmark below 125 percent of poverty, **1,079,536**, against the 2025 ACS estimate at that threshold, **1,019,410**. LDH's poverty estimate year is unspecified. The difference is not a measured poverty change. Annual poverty populations and monthly SNAP counts do not identify the same people, so no takeup percentage or causal correlation is calculated.

[Poverty counts, definitions and original sources](data/child-poverty-context.json).

## State and federal reporting

The November 24 CBPP tracker rounds Louisiana's child and total participation declines to 23% each and the child share of the decline to 45%. The workbook provides exact monthly counts, which the dashboard uses to calculate percentages to one decimal place. [CBPP tracker, Louisiana row](https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-republican-megabill) · [Workbook](https://snaptracker.apps.cbpp.org/data/downloadable_data.xlsx)

The USDA snapshot records **648,957 people**, **322,798 households** and **$121,473,598 in benefits** in September 2026. USDA labels August preliminary and September initial. LDH’s September figures are 651,543 people and 324,244 households. Compare observations from the same agency when measuring change. [Release records](data/current-snapshot.json)

## Louisiana households and benefit issuance

LDH reports 311,072 participating households in October 2026, including 81,553 with earned income. September had 324,244 participating households, including 86,690 with earned income. October statewide issuance was **$118,059,452.80**. Issuance for July through October was approximately **$471.2 million**, compared with **$591.1 million** for the same months of 2025, a decline of **$119.9 million (20.3%)**. The report defines recipient benefits as benefits less amounts reinstated or reissued. [LDH statewide totals](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_SFY_Totals.pdf) · [July through October download](data/statewide-snap-sfy2027.csv)

If the average issuance for these four months continued for twelve months, a 10% state share of benefits would be about **$141.36 million**. Actual future issuance and the applicable federal rate determine the state's obligation. [Calculation and assumptions](SOURCES.md#statewide-participation-review-of-december-8-2026)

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

The December 8 review added four statewide observations from the November 24 workbook and October household and fiscal measures from the original LDH statewide totals. The December 7 release added the complete parish series and district briefs. The December 5 check established state issuance through September and the published October comparison. The source ledger preserves those earlier reviews. [Version history and source coverage](SOURCES.md#statewide-participation-review-of-december-8-2026)

Published agency explanations use public linked statements. Private advocate correspondence is not a public source.

## Implementation and deployment

This is the existing static HTML application, with analytical inputs and geography embedded in index.html. The files in data/ provide downloadable inputs and source records, not an automatic feed. There is no current Airtable pipeline, backend, package manifest, custom deployment workflow, or repository agent instruction file in the inspected tree. The repository description's Airtable reference does not describe the implementation.

The page preserves the brand palette, Inter typography, Invest in Louisiana logo, attribution, navigation style, cards and district explorer. Chart.js, Leaflet, Tailwind CSS and fonts use the existing external providers. The statewide child chart uses the monthly series, with a separate source period for the parish explorer.

For a release, update the affected observations, source notes, and the dated entry in the release history together. In new or revised sections, wrap `UPDATED_ISO`, `UPDATED_LABEL`, or `UPDATED_DATE` in two at signs on each side. Pass the changed files to `python3 scripts/stamp_release.py` once before committing. This applies the same fixed Louisiana time to the marked changes. Earlier release entries and source reporting periods retain their original dates. The same timestamp is displayed on a return visit until another release changes that section.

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

## December 9 research expansion

The [complete pre expansion archive](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/tree/archive/2026-12-09-pre-expansion) preserves the prior repository tree and layout. New sections separate fiscal scenarios, legislative status and observed school nutrition participation. FRAC's July 2026 report, tables 1 and 2, records 1,205 participating Louisiana schools out of 1,275 eligible (94.5 percent), compared with 1,230 out of 1,301 in the prior school year. The net decline is 25 divided by 1,230, or 2.0 percent. District adoption is 131 of 147 eligible districts. Original table images checked December 9, 2026. [Report](https://frac.org/wp-content/uploads/2026/08/CEP-Report-2026.pdf). No causal inference or school level projection is made. [Baseline data](data/cep-baseline.json). Fiscal simulator uses existing FRAC issuance and administrative inputs, statutory PER bands and a hypothetical delay; no new fiscal forecast is asserted. School inventory and geographic joins remain pending.

## December 9 implementation audit

The [prior expanded release](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/tree/archive/2026-12-09-research-expansion) is archived. FRAC July 2026 report Table 3, PDF page 15, was visually verified December 9: 25 to 39%: 5 adopting of 57 eligible; 40 to 49%: 155 adopting of 169 eligible; 50 to 59%: 326 adopting of 330 eligible; 60% or higher: 719 adopting of 719 eligible. The first three bands contain 486 adopting schools, or 40.3% of 1,205. The 60% and higher band straddles the 62.5% full free claiming threshold, so the exact number below that threshold cannot be inferred. These are observed ISP bands, not projected losses. [Table 3](https://frac.org/wp-content/uploads/2026/08/CEP-Report-2026.pdf#page=15). LDH's [2026 Sun Bucks school listing](https://ldh.la.gov/page/sun-bucks-cep-schools) provides school names, LEAs and identifiers, but its coverage must be reconciled against the FRAC universe; it is not assumed to be a complete CEP inventory. [LDOE CEP program](https://doe.louisiana.gov/school-system-leaders/school-system-finances/grants/community-eligibility-provision) is the source contact for original ISP, enrollment, groups and renewal dates. No district exposure estimates are imputed. See [research register](research/implementation-register.md) and [ISP data](data/cep-isp-bands.json).

## Louisiana School Nutrition Exposure Index

December 9, 2026: independent illustrative claiming sensitivity calculator and [methodology](research/cep-exposure-methodology.md) added. FRAC interactive school records not extracted; state aggregate data requested. No named school scores or map published.

## Congressional watch: December 9, 2026 at 10:20 p.m. CST

As of December 9, 2026 at 10:20 p.m. CST, Section 4102 remains pending. H. Res. 1693 has been reported by the Rules Committee but not verified as adopted by the House. The December 10 schedule lists the rule for possible consideration. General benefit cost sharing remains October 1, 2027 under current law, subject to exceptions; the proposal would defer the general start to October 1, 2029. Administrative financing is separate. Congress.gov direct retrieval unsuccessful.

* 2026-12-09 | 2:40 p.m. CST (earliest announced consideration, not actual start): **Emergency Rules Committee consideration.** H.R. 11270 added to emergency agenda; consideration scheduled no earlier than 2:40 p.m. Central. [Official source](https://rules.house.gov/media/announcement/meeting-announcement-december-9-2026).
* 2026-12-09 | Exact event time unknown: **Amendment to strike Section 4102.** Clyde amendment version 2 proposes removing the benefit cost sharing delay; revised, not adopted. [Official source](https://rules.house.gov/bill/119/hr-11270).
* 2026-12-09 | Exact event time unknown: **Closed rule reported.** Rules Committee reported H. Res. 1693 by voice vote; H. Rept. 119–928. If adopted, ordinary floor amendments are not permitted. One hour of general debate and one motion to recommit are provided. [Official source](https://rules.house.gov/bill/119/hr-11270).
* 2026-12-09 | 9:00:26 p.m. CST (House Clerk 10:00:26 p.m. Eastern): **House adjourns.** No adoption of H. Res. 1693 or passage of H.R. 11270 verified in the December 9 proceedings. [Official source](https://clerk.house.gov/FloorSummary/ViewFloorActions).
* 2026-12-09 | Exact event time unknown: **Separate Senate procedural vote.** Roll call 300 rejected cloture on the motion to proceed to H.R. 2913, 45 to 50. This was not a direct vote on Section 4102. [Official source](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm).
* 2026-12-10 | 8:00 a.m. CST (scheduled convening; not a completed event): **House rule listed for potential consideration.** First votes expected 11:30 a.m. Central; last votes expected 4:30 p.m. Central. No specific Farm Bill rule vote time confirmed. [Official source](https://www.majorityleader.gov/schedule/).

Illustrative FY2028 exposure remains $226.4 million under current law versus $42.3 million if the delay is enacted, holding existing FRAC inputs constant. No new fiscal estimate or observed participation revision. No private correspondence used.

## Congressional watch: December 10, 2026 at 5:33 p.m. CST

House adopted H. Res. 1693 by 404 to 17 at 2:55 p.m. CST on December 10. This is adoption of the closed rule, not passage of H.R. 11270. Section 4102 remains in the introduced bill; ordinary floor amendments are not permitted under the adopted rule. Final House passage, Senate passage and enactment have not been verified. Current law retains the general October 1, 2027 benefit cost share start, subject to statutory exceptions. The proposal would begin October 1, 2029, using FY2027 payment error rates for FY2030. Administrative financing remains separate.

* 10:36:43 CST: House takes up H. Res. 1693. Formal consideration of the rule begins.
* 10:38:11 CST: Rule debate begins. House proceeds with debate on the procedural resolution.
* 11:24:33 CST: Recorded vote requested. Proceedings postponed after a recorded vote was demanded on the previous question.
* 14:40:30 CST: Previous question ordered. Roll call 352: 409 yeas, 8 nays.
* 14:55:24 CST: House adopts closed rule. Roll call 353: 404 yeas, 17 nays. This is not final passage of the Farm Bill.

Official records: [floor](https://clerk.house.gov/FloorSummary/ViewFloorActions) · [rules](https://rules.house.gov/bill/119/hr-11270) · [bill](https://www.govinfo.gov/content/pkg/BILLS-119hr11270ih/html/BILLS-119hr11270ih.htm) · [resolution](https://www.govinfo.gov/content/pkg/BILLS-119hres1693rh/html/BILLS-119hres1693rh.htm) · [vote](https://clerk.house.gov/Votes/2026353?Page=2) · [senate](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm). House floor records reviewed through 5:01:25 p.m. CST. Congress.gov direct retrieval unsuccessful. No verified final passage. Illustrative fiscal inputs and all observed participation records unchanged.

## Congressional and regulatory watch: December 11, 2026 at 10:13 a.m. CST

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

House passed H.R. 11270 on December 11 at 9:54:22 a.m. CST, 376 yeas to 43 nays (roll call 355). The House Clerk floor record reconfirms passage under a closed rule. Section 4102 in the introduced text proposes moving the general benefit cost share start to October 1, 2029 (FY2030), using FY2027 payment error rates for the initial year. Senate receipt, passage and enactment are not verified. The December 11 Senate vote 303 concerns cloture on H.R. 1520, not the Farm Bill. Current law retains the general October 1, 2027 start, subject to statutory exceptions. The 75 percent state administrative share is separate and unchanged by the proposed benefit delay.

The House Clerk floor summary reconfirms final passage and reports the conclusion of anticipated legislative business at 10:28:07 a.m. CST. The individual roll call was reported accessible in the 12:35 p.m. monitoring review; repeat retrieval at this review was unsuccessful. The Senate official roll call list shows vote 303 on H.R. 1520; the Senate Agriculture Committee page still lists the negotiated text released December 6 and technical corrections December 8. Congress.gov and the engrossed text were inaccessible. No Senate receipt, passage or enactment was verified. Fiscal assumptions and observed participation data remain unchanged.

The proposed delay remains conditional on enactment. FY2028 illustrative exposure remains $226.4 million under current law and $42.3 million under the proposed delay; the two year benefit cost deferral illustration remains $368.2 million, not realized savings. The proposal does not itself reverse existing eligibility restrictions or restore lost benefits. No participant count is presented as a guaranteed number of households protected.

Sources: [House proceedings](https://clerk.house.gov/FloorSummary/ViewFloorActions) · [House roll call 355](https://clerk.house.gov/Votes/2026355?Page=1) · [Senate roll calls](https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm) · [Senate floor log](https://www.periodicalpress.senate.gov/) · [Senate Agriculture Committee](https://www.agriculture.senate.gov/farm-bill) · [Congress.gov bill record](https://www.congress.gov/bill/119th-congress/house-bill/11270) · [Associated Press corroboration](https://apnews.com/article/776d9ada83725235ce650b4cb83e5e43).

# Louisiana SNAP Policy Accountability Dashboard

[Public dashboard](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/) · [Evidence and methods](SOURCES.md) · [Citation](CITATION.cff)

Dashboard development and coding, research, policy analysis and spatial analysis by **Tia Fields**, Safety Net Policy Analyst at Invest in Louisiana.

[Source review dated December 21, 2026](SOURCES.md#source-review-of-december-21-2026). The reporting periods and figures are unchanged.

Louisiana counted **82,959 fewer children receiving SNAP** in October 2026 than in July 2025. Of 322,048 closure events across all ages effective August 2025 through July 2026, 242,560 carried procedural codes. The dashboard leads with children receiving SNAP. Closure records count events across all ages. They cannot show how many children returned or how long assistance was interrupted.

## Read the dashboard

| Section | What it answers |
| --- | --- |
| 1. Overview | How much did participation change, and what remains unknown about household returns? |
| 2. Policy questions | What can the state study, what could it owe and what is Congress considering? |
| 3. Child impact | How did participation, household earnings and issuance change? |
| 4. State oversight | What do closure reasons show and what records could LDH link? |
| 5. State fiscal exposure | What does the payment error rate mean for state costs? |
| 6. Federal tracker | Which requirements are enacted, proposed or pending verification? |
| 7. USDA monthly data | How do federal and state totals differ? |
| 8. School nutrition | How might a change in direct certification affect meal reimbursement? |
| 9. Sources | Which observations, methods, limits and source records support each claim? |

## What is established

| Evidence | Period and interpretation |
| --- | --- |
| [Statewide participation](data/child-participation-monthly.csv) | July 2025 to October 2026. Children declined from 363,165 to 280,206. The series uses archived LDH age tables through June 2026. The [LDH age report](https://ldh.la.gov/assets/docs/searchable/OFS/Statistics/Stats26-27/SNAP/fy2027_FS_Age.pdf) confirms the four monthly child counts from CBPP for July through October. Adults for those months equal all participants less children. |
| [State household and benefit data](data/statewide-snap-sfy2027.csv) | Four months through October 2026. State and federal fiscal years begin in different months. |
| [Closures](data/closure-events-monthly.csv) | Twelve published months. The 75.3% share counts events. December 2025 and February 2026 match in broad categories. Excluding February as a sensitivity check gives 74.8%. Duplication remains unconfirmed. |
| [Federal data](data/current-snapshot.json) | The [USDA index](https://www.fna.usda.gov/pd/supplemental-nutrition-assistance-program-snap) updated December 16 lists September as the latest month. The December 11 tables report 648,957 people, 322,798 households and $121,473,598 in benefits for September 2026. The figures are initial and subject to revision. They stay separate from state counts. |
| [USDA quality control](data/payment-accuracy.json) | Federal FY2025 PER was 8.14%. CAPER was 30.51%. Only PER determines the applicable benefit share. |
| [School nutrition](data/cep-baseline.json) | FRAC reports 1,205 participating schools out of 1,275 eligible in the 2025 to 2026 school year. [Published bands](data/cep-isp-bands.json) cannot identify individual school losses. |
| [Child poverty](data/child-poverty-context.json) | The 2025 American Community Survey estimates that 25.2% of Louisiana children lived in poverty. Eligibility cannot be inferred from this measure. |

## Policy and budget

A **proposed 2027 Louisiana House Study Resolution** would request one public LDH report by **February 1, 2028**, before the 2028 Regular Session. The proposal would examine procedural terminations, benefit gaps, administrative accuracy and state fiscal risk. It does not represent a filing or legal mandate.

Under [H.R. 1 as enacted](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm), the state administrative share rose to 75% on October 1, 2026. Benefit sharing generally starts October 1, 2027, subject to exceptions. The [FRAC scenario](https://frac.org/wp-content/uploads/2026/10/SNAP-Cost-Shift-Table-1.pdf) illustrates $184.1 million for benefits plus $42.3 million for added administration. The resulting $226.4 million is conditional on issuance and the applicable certified rate. The school calculator separately illustrates how the share of meals reimbursed at the free rate could change.

Use the [dated federal record](https://tia-fields.github.io/la-snap-policy-accountability-dashboard/#legislative-intelligence) for the latest verified legislative stage. The dashboard distinguishes proposed changes from enacted law and effective dates.

## Historical geographic records

The public page uses statewide measures. The former map address redirects to statewide child participation. The page loads no geographic scripts, map tiles, filters or district briefs. The original source files remain available for audit.

* [Monthly parish records](data/parish-participation-monthly.csv), [map data](data/parish-child-participation.geojson) and the [archived LDH age report](data/ldh-snap-recipients-by-age-sfy2026.pdf) cover July 2025 through June 2026.
* [December 2025 district archive](archive/legislative-districts-2025-12.geojson) retains the original records and display geometry from [the prior page](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/blob/2f2d57ca822139eac56b52f09877d6eb827e6a82/index.html). Each chamber separately totals 710,588 recipients, 45,484 below the statewide 756,072. Never add the chambers. The December statewide observation remains in the monthly series.
* The [House boundaries](la-house-districts.json), [Senate boundaries](la-senate-districts.json) and [crosswalk](data/district-parishes.json) remain unchanged. The former geographic scripts and stylesheet are inert. The complete [previous map page](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/blob/2f2d57ca822139eac56b52f09877d6eb827e6a82/parish-arcgis.html) remains in Git history.

## Website integration

The [Invest in Louisiana homepage](https://investlouisiana.org/) and [report layout](https://investlouisiana.org/guide-to-the-nov-3-constitutional-amendments/) guide the visual treatment. The [primary wordmark](IIL-Logo-Primary-FullColor-Website.svg) comes from the [official website header](https://investlouisiana.org/wp-content/uploads/2026/02/IIL-Logo-Primary-FullColor-Website.svg). The secondary logo remains the social preview. Both belong to Invest in Louisiana.

The [stylesheet](dashboard.css) defines the palette and type families at the top. Antonio sets navigation, section labels and report headings. Hind sets card headlines, article text, charts and tables. The local Latin fonts come from Fontsource for [Antonio](https://github.com/fontsource/font-files/tree/main/fonts/variable/antonio/files) and [Hind](https://github.com/fontsource/font-files/tree/main/fonts/google/hind/files). Retain both SIL Open Font License notices with the files, [Antonio](fonts/OFL-Antonio.txt) and [Hind](fonts/OFL-Hind.txt).

Keep the compact Tia Fields credit above the headline and preserve equal styling for all four contributions. The byline uses the report template’s Mr Eaves XL Modern Narrow family when available through the host theme, then Verdana, Arial and sans serif. This package includes no Adobe kit. Keep the local fonts directory next to the stylesheet. When changing CSS, refresh the stylesheet version in index.html.

For the simplest integration, serve this folder as its own static page. If integrating into a CMS theme, isolate the dashboard styles from global site rules and avoid duplicating the site header. Keep the section anchors, navigation controls and script references together. Check the print view, navigation and both calculators after integration.

## Review and maintenance

Open the repository root index.html directly or serve this directory as a static site. The page uses local CSS, JavaScript, logo and embedded charts. No build system, external script, credentials or live data requests are required. All key figures and comparison tables work without JavaScript. Online sources require an internet connection.

1. Review new primary documents, observation periods, release status and calculation bases. Record discrepancies in [SOURCES.md](SOURCES.md).
2. Update the relevant files under data and their HTML tables, chart coordinates, narrative and labels together. The page is a reviewed static snapshot. Replacing a CSV alone will leave the public display unchanged.
3. For congressional changes, verify the measure, motion, vote number and date. Keep the dated log, current snapshot, tracker, calculators and fiscal assumptions consistent. A procedural vote cannot establish final passage. Verify enactment separately.
4. Run `python3 scripts/check_dashboard.py` from the project root to verify the current snapshot. Update dated assertions when adding a new release. Check both calculators, links, print view and small screens. Use the optional release stamp helper only on files containing its documented markers.
5. Update citation metadata when a version changes. The version reflects the evidence review. Record the release date when published. The [repository metadata file](https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard/blob/main/.github/repository.json) contains suggested GitHub About values. GitHub does not automatically apply those settings.

The [MIT license](LICENSE) covers dashboard code. Source agencies and publishers retain their own terms for data, reports and identity assets.

# Data Sources, Methodology, and Lineage

This document identifies the source, calculation method, and limitations of the figures presented in the Louisiana SNAP Child Impact Dashboard. Its purpose is to make the analysis auditable. A reader, policymaker, researcher, or journalist should be able to distinguish between figures published directly by government agencies, figures calculated from published data, and estimates or contextual analysis produced by outside organizations.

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

The December 2025 and February 2026 reports appear to contain duplicated data. Excluding the disputed February report produces 294,405 total closures, of which 74.8 percent remain procedural.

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

CBPP's July 21, 2026 child participation analysis reported that, through June 2026, Louisiana had experienced:

* **170,227 fewer SNAP participants overall**
* **82,064 fewer children receiving SNAP**
* Approximately **21 percent overall decline**
* Approximately **23 percent child decline when rounded to whole percentages**
* Children accounting for approximately **48 percent of Louisiana's total participation decline**

CBPP identifies these figures as calculations using state agency child participation data.

The dashboard calculates the Louisiana child decline more precisely as **22.6 percent** from LDH's published July 2025 and June 2026 endpoints.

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

The benefit cost estimate reflects Louisiana's FY2025 SNAP issuance and the cost-sharing percentage associated with Louisiana's federally certified FY2025 payment error rate.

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

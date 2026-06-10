# Louisiana SNAP Child Impact Dashboard

**An interactive accountability tool tracking the decline in child SNAP participation in Louisiana following H.R.1, with district level participation data, procedural churn analysis, and federal payment error rate context.**

**Live site:** https://tia-fields.github.io/la-snap-policy-accountability-dashboard/

**Policy Analysis &amp; Research:** Tia Fields, Safety Net Policy Analyst, Invest in Louisiana

---

## What This Is

This dashboard documents a single, urgent finding: since H.R.1 became law in July 2025, **79,148 Louisiana children have lost SNAP**, a 22 percent decline. Children make up roughly a third of the state's SNAP caseload but account for 47 percent of everyone the state has lost. They are falling off the rolls faster than any other group, and the loss cannot be explained by families becoming better off.

The tool pairs that headline with the machinery behind it: the procedural churn driving closures, the federal payment error rate pressure pushing the state to tighten access, and a district level participation table that lets any legislator see the scale of SNAP households in their own seat.

It is built as a single self contained HTML file with no backend, so it loads instantly and can be hosted anywhere, audited line by line, and forked without dependencies.

---

## Key Findings

| Metric | Value | Meaning |
|---|---|---|
| Children lost from SNAP | **79,148** | Off the rolls since July 2025 |
| Child participation decline | **22%** | Steeper than the statewide rate |
| Children's share of total losses | **47%** | Far above their share of the caseload |
| Total participants lost | **168,059** | 21 percent statewide decline |
| Procedural closures | **21,405** | Versus ~4,000 eligibility closures |
| Current payment error rate | **7.6%** | LDH reported, above the last certified rate |
| Last federally certified error rate | **6.62%** | USDA FNS, FY2024 |
| Estimated state liability | **$95M+** | Under the H.R.1 cost shift, beginning FFY2027 |

The core story is procedural, not eligibility based. Families are not being found ineligible at scale. They are being closed out by paperwork: portal login loops that block account creation and password resets, document upload failures, more frequent re-verification, new income counting rules, and citizenship verification processes.

---

## Sections

- **Child Impact** A before and after H.R.1 view of child participation, the loss composition split, and the economic indicators that rule out a "families are better off" explanation.
- **What Is Driving It** Procedural churn versus eligibility closures, with the 82 percent churn share.
- **District Data** All 144 legislative seats (105 House, 39 Senate) matched to administrative participation data, searchable and sortable, with an intensity grid and top district ranking.
- **Cost Shift Pressure** The federal payment error rate trajectory and the fiscal mechanism creating pressure on the state to cut its rolls.
- **Calls to Action** The farm bill window, the agency fix, and the public message.
- **Methodology &amp; Citations** Every figure tied to its primary source with a live link.

---

## Data Sources

All figures are drawn from public records. Each claim in the dashboard is linked to its source in the on page methodology section.

- **Louisiana Department of Health, SNAP Program Statistics 2025 to 2026**
  https://ldh.la.gov/page/program-statistics-2025-2026
  Source for participation, caseload decline, closure reasons, and the current payment error rate.

- **USDA Food and Nutrition Service, SNAP Quality Control Payment Error Rates**
  https://www.fns.usda.gov/snap/qc/per
  Source for the federally certified historical error rate series. FY2017 through FY2024 values in the chart match the official USDA tables to the decimal. FY2020 and FY2021 are absent because national QC was suspended during the pandemic.

- **Center on Budget and Policy Priorities**
  https://www.cbpp.org
  Source for the child caseload analysis, the economic context indicators, and the H.R.1 cost shift framework.

### A note on the two error rates

The dashboard reports **7.6 percent** as the current rate (LDH reported) and references **6.62 percent** as the last federally certified rate (USDA FY2024). These are different measures, not a contradiction. The 6.62 figure is the last number USDA certified; the 7.6 figure is the state's current internal rate, which sits above it. The gap is the point: the rate is climbing toward the cost shift trigger.

---

## Methodology Notes

- **District child counts are not estimated.** The state does not publish SNAP child participation at the legislative district level, so the district table reports total participants only. No per district child figures are fabricated. This protects the dashboard's credibility under adversarial review.
- **The pre H.R.1 child baseline is derived.** The 22 percent decline and the 79,148 loss imply a starting population, which is back calculated for the before and after chart. If LDH later publishes a different absolute baseline, that one chart shifts; every other figure is directly sourced.
- **Projected points are labeled.** The 2025 and 2026 error rate points are projections reflecting the current LDH rate, marked with an asterisk and never presented as USDA certified.

---

## Running Locally

No build step, no dependencies, no server required.

```bash
git clone https://github.com/Tia-Fields/la-snap-policy-accountability-dashboard.git
cd la-snap-policy-accountability-dashboard
open index.html
```

Or serve it for a local preview that matches GitHub Pages behavior:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

### Deploying with GitHub Pages

1. Push to the `main` branch.
2. In the repository, go to **Settings &rarr; Pages**.
3. Under **Source**, select **Deploy from a branch**, choose `main` and the root folder.
4. Save. The site publishes at the URL above within a minute or two.

---

## Tech

- Single file HTML, no backend
- Tailwind CSS via CDN
- Chart.js via CDN for the participation, churn, and error rate visuals
- Inter typeface
- All data embedded inline in the page for full transparency and auditability

---

## License and Use

The data presented here is public record sourced from LDH, USDA FNS, and CBPP. This dashboard is a policy research and public accountability tool. See `LICENSE` for the code license and `CITATION.cff` for how to cite the analysis.

If you reference or build on this work, attribution to **Tia Fields, Safety Net Policy Analyst, Invest in Louisiana** is appreciated.

---

## Contact

**Tia Fields**
Safety Net Policy Analyst, Invest in Louisiana
Tia@investlouisiana.org

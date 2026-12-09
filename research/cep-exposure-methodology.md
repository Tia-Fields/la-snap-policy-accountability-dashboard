# Louisiana School Nutrition Exposure Index

Version 0.1, December 9, 2026. A deterministic sensitivity measure, not a probability of school exit or a BBCE forecast.

For verified participating schools use the applicable claiming ISP (percentage from 0 to 100), not individual ISP when a group claim applies. Let d be an explicitly selected hypothetical decline in percentage points, from 0 to 100. Modeled ISP = max(0, ISP − d). Free claiming percentage F(x) = min(100, 1.6 × x). Exposure index = F(ISP) − F(modeled ISP), measured in percentage points, on a 0 to 100 scale. Higher values mean greater modeled reduction in free claiming share, not greater probability of leaving CEP. Also report current and modeled ISP, distance to 25 and 62.5 thresholds, and whether modeled ISP falls below 25 at a new election. Do not infer immediate eligibility loss during a cycle. No index for missing or unverified claiming ISP. No weighted composite of poverty, geography or enrollment. Enrollment and geography are separate context fields; group values must not be counted as independent group decisions. Fiscal dollars require meal counts and applicable free and paid rates. Do not treat statewide child SNAP decline as a school ISP decline.

## Acquisition status

FRAC database: https://frac.org/research-resources/interactive-data-tools/cep-database/ . Public page retrieved December 9, 2026 but interactive records were not exposed in retrieved text; no complete Louisiana export obtained. Metadata: https://frac.org/research-resources/interactive-data-tools/about-the-cep-database/ . LDH school listing https://ldh.la.gov/page/sun-bucks-cep-schools indexed excerpts available, direct retrieval failed; not a reconciled inventory. LDOE program https://doe.louisiana.gov/school-system-leaders/school-system-finances/grants/community-eligibility-provision . Aggregate records requested December 9; response pending. No student-level records requested. School-year universe, duplicate IDs, ISP type, cycle dates and geographic joins must be verified before public school rankings or maps. Unknown is not zero.

## Import contract

Use research/cep-inventory-schema.csv. Retain raw source and retrieval date, school year, exact IDs as strings, and verify group claiming ISP and status. Reconcile counts against same-year FRAC tables; report unmatched and suppressed records. Do not publish raw confidential records. Public statewide baseline remains in data/cep-baseline.json and data/cep-isp-bands.json. No school-level rows have been verified for this index.

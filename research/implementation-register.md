# Research implementation register

Reviewed December 9, 2026. Dates below are planned milestones, not completed deliverables.

## Publication calendar

| Date | Priority |
|---|---|
| December 9 | Deployment audit and legislative sources |
| December 10 | CEP source acquisition and regulatory comment records |
| December 11 | Verify authorized public research before integration |
| December 14 to 18 | School geography and fiscal scenario validation |
| December 21 to 23 | Year in review and legislative briefing |
| January 2027 | Research releases and session preparation |

## Publication series

* Louisiana Children Are Losing SNAP (planned research product)
* When SNAP Eligibility Changes Reach the Classroom (planned research product)
* Fewer People Fed While Louisiana Pays More (planned research product)
* The Administrative Cost of Losing Food Assistance (planned research product)
* Louisiana SNAP: 2026 Year in Review (planned research product)
* Louisiana SNAP Fiscal Outlook for 2027 (planned research product)

## CEP acquisition and mapping

* Official LDH school identifiers: https://ldh.la.gov/page/sun-bucks-cep-schools (source located; complete extraction and scope reconciliation pending).
* LDOE CEP: https://doe.louisiana.gov/school-system-leaders/school-system-finances/grants/community-eligibility-provision. Request school identifiers, enrollment, individual and claiming ISP, group identifiers, cycle dates, participation and reimbursement data.
* FRAC database: https://frac.org/research-resources/interactive-data-tools/about-the-cep-database/ (state agency data, claiming ISP for most participating schools).
* Join verified school IDs to official school location and district boundary files; retain unmatched records, distinguish school location from student residence, and do not infer school-specific future losses.
* Administrative accountability: retain closure events, weighted procedural share, redetermination outcomes, reinstatements, resource policy and PER/CAPER separately. Request reinstatement counts and coding clarifications; no causal inference.

## Release control

Archive each release before changes. Verify original sources, note reporting period separately from retrieval date, test simulator and links, record commit and Pages deployment. Never publish restricted materials before clearance.

## Louisiana School Nutrition Exposure Index

December 9, 2026: independent illustrative claiming sensitivity calculator and [methodology](cep-exposure-methodology.md) added. FRAC interactive school records not extracted; state aggregate data requested. No named school scores or map published.

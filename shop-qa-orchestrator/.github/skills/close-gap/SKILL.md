---
name: close-gap
description: Close the open coverage gaps for one contract by delegating to the surface specialists (api, web, mobile). Use when asked to close gaps, check coverage, or get a contract such as COUPON-01 covered on one or more surfaces.
---

# Close gap

Close the coverage gaps for one contract id.

## Inputs

- **contract**: a contract id, for example `COUPON-01`. If it is missing, ask for it.

## Method

1. Start from `get_coverage_matrix` and `find_gaps` for that contract only.
2. Delegate one subagent per surface with the full brief and the required report-back
   block. Run the surfaces one after another (api, web, mobile), never in parallel, and
   wait for each report-back before starting the next. Tell each specialist to run only
   the targeted scenario(s), not the full suite.
3. Re-run `get_coverage_matrix` and confirm the cells flipped. A claimed success with no
   matrix change is a failure.
4. If a specialist reports `app_bug_suspected: true`, use the `bug-reproduction-brief`
   skill and report it. Do not edit `shop-platform`.

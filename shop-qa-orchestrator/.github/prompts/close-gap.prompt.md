---
description: Close the open coverage gaps for one contract by delegating to the surface specialists.
agent: shop-qa-orchestrator
---

Close the coverage gaps for contract ${input:contract:Contract id, for example COUPON-01}.

- Start from `get_coverage_matrix` and `find_gaps` for that contract only.
- Delegate one subagent per surface with the full brief and the required report-back block.
- Re-run `get_coverage_matrix` and confirm the cells flipped. A claimed success with no
  matrix change is a failure.
- If a specialist reports `app_bug_suspected: true`, use the `bug-reproduction-brief` skill
  and report it. Do not edit `shop-platform`.

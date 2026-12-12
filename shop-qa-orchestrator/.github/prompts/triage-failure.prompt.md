---
description: Classify a failing scenario using Allure evidence and recommend one next action.
agent: agent
---

Triage this failing scenario: ${input:scenario:Scenario name and surface}.

Use the `allure-failure-triage` skill. Re-run only that scenario once. If the result is a
suspected app defect, continue with the `bug-reproduction-brief` skill and stop before any
fix. Finish with the classification block from the skill.

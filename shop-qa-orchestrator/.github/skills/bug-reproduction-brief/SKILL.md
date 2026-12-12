---
name: bug-reproduction-brief
description: Turn a vague, intermittent, or environment-specific bug report into a minimal evidence-backed reproduction before proposing a fix. Use when allure-failure-triage classifies a failure as a suspected app defect, or before reporting any bug.
---

<!-- Vendored from github/awesome-copilot (skills/bug-reproduction-brief), MIT licence, adapted from
     https://github.com/skyestrela/ai-agent-skill-preview. Reviewed for the Shop QA workshop. -->

# Bug reproduction brief

Prove the smallest observable failure before diagnosis or repair begins. In this repo the
output feeds an `app_bug_suspected: true` report; it never leads to editing `shop-platform`.

## 1. Record the observed failure

Capture the exact error or incorrect value, timestamp, affected route or screen, and the
smallest known input. Keep logs free of secrets and personal data. Label second-hand
descriptions as unverified.

## 2. Identify the environment

Record only facts you can inspect: repository and commit, runtime versions, local Docker
stack or hosted, surface (api, web, mobile), and the seeded user.

## 3. Separate expected from actual

```text
Expected: [observable result]
Actual:   [observable result, including status or error]
```

Do not put the suspected cause in either statement.

## 4. Reduce the reproduction

Start from the failing scenario and remove steps one at a time. On this project the
smallest reproduction is usually one API call sequence through the `ShopApi` facade or the
app's `/api` endpoints with a freshly seeded user.

## 5. Prove repeatability

Run it at least twice. If intermittent, report the observed frequency instead of calling it
deterministic.

## 6. Stop before repair

The verified reproduction is the deliverable. Do not edit implementation code while
building it.

## Output

```markdown
# Bug Reproduction Brief

- Target and commit:
- Environment:
- Expected:
- Actual:
- Minimal steps:
- Minimal fixture:
- Reproduced: yes / no / intermittent
- Evidence:
- Unknowns:
- Safe next hypothesis to test:
```

## Safety boundaries

- Do not change shared or production data merely to reproduce a bug.
- Do not claim a root cause from correlation alone.
- Use read-only or reversible steps first.

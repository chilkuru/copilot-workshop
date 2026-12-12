---
name: gherkin-lint
description: Lint the shared Gherkin contracts for a phrase used as both a precondition and an assertion, and for mechanical (HTTP, locator) wording. Use after adding or editing any .feature file, or when a Cucumber suite fails at glue time with duplicate or ambiguous step definitions.
---

# Gherkin lint

Cucumber matches on step text and ignores Given/When/Then, so one phrase cannot be both a
precondition and an assertion. Steps must also describe behaviour, not HTTP calls or
locators. Reusing the same step in several features is fine and expected.

## Run

```
node .github/skills/gherkin-lint/lint.mjs contracts/features
```

Run from `shop-qa-orchestrator`. Exit code 1 lists each problem as `file:line reason`.

## Fix

- Precondition and assertion share text: reword the assertion, for example
  `Given my cart is empty` versus `Then my cart is now empty`.
- Mechanical wording: rewrite as what the shopper does, for example
  `When I apply coupon "SAVE10"`.
- Then run `node mcp/contract-mcp/selftest.js` and confirm every scenario still parses.

Quoted parameters and numbers are normalised, so `I add "A" to my cart` and
`I add "B" to my cart` count as one step shape.

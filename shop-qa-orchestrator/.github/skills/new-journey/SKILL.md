---
name: new-journey
description: Turn a one-line idea into a Gherkin journey in the shared contract layer, with surface tags and a lint pass. Use when asked to add, draft or refine a scenario or journey, for example "add a scenario for removing a coupon".
---

# New journey

Add one scenario to `shop-qa-orchestrator/contracts/features` for the idea the user gave.

## Inputs

- **idea**: what the shopper should be able to do. If it is missing, ask for it before
  doing anything else.

## Method

1. Check `list_scenarios` and the app UI or API to confirm the behaviour exists. If it does
   not, stop and report; the app is read-only.
2. Write behavioural steps. Reuse existing step text where it already says the right thing.
3. Tag only the surfaces that can genuinely exercise it, and leave a short comment above
   the scenario stating why any surface is left out.
4. Run the `gherkin-lint` skill and `node mcp/contract-mcp/selftest.js`.
5. Call `find_gaps` and show which cells the new scenario opened.

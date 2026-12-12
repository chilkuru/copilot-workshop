---
description: Turn a one-line idea into a Gherkin journey in the contract layer, with surface tags and a lint pass.
agent: contract
---

Add a new scenario to the contracts for: ${input:idea:What should the shopper be able to do?}

1. Check `list_scenarios` and the app UI or API to confirm the behaviour exists. If it does
   not, stop and report; the app is read-only.
2. Write behavioural steps. Reuse existing step text where it already says the right thing.
3. Tag only the surfaces that can genuinely exercise it, and leave a short comment above the
   scenario stating why any surface is left out.
4. Run the `gherkin-lint` skill and `node mcp/contract-mcp/selftest.js`.
5. Call `find_gaps` and show which cells the new scenario opened.

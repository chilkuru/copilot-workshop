# Workshop 2 facilitator guide: Copilot and VS Code productivity for QE

Two hours, 30+ participants, each on their own local Docker stack. Builds on the
orchestration workshop. One thread runs through every block: each participant takes one new
journey from idea to covered on web, mobile and API.

## Before the day

- Participants complete [prework-checklist.md](prework-checklist.md).
- Confirm org policy allows Copilot hooks, the Agents window and Customizations Browse
  (these are previews). Participants on lower licences may not see all of them. Keep a
  facilitator demo for anything a licence blocks.
- Dry run each block once on a clean clone and note real timings.

## The thread

Open gaps for the day (run `find_gaps`; expect 10):

| Contract | Scenario | Surfaces |
|---|---|---|
| WISHLIST-01 | A saved product can be moved into the cart | web, mobile |
| COUPON-01 | A coupon code is accepted whatever its letter case | api, web |
| COUPON-01 | The discount is carried into the placed order | api, web, mobile |
| ORDERS-01 | The newest order is listed first | api, web, mobile |

Assign one scenario per pair. Do not hand out "The discount is carried into the placed
order" without telling people why: the app charges the pre-discount total at checkout, so a
correct test fails. It is the exercise for reporting a defect instead of editing the app.

## Agenda

| Time | Block | Participants do | Facilitator checks |
|---|---|---|---|
| 0-10 | Orientation | Open Customizations, find agents, skills and hooks; select the Copilot session target | Everyone sees the same tabs; note who lacks Hooks or Skills |
| 10-30 | Skills and handoffs | Ask "add a scenario for <idea>" so the `new-journey` skill runs, then use the contract agent's handoff to the orchestrator | New scenario passes `gherkin-lint`; `find_gaps` count changed |
| 30-55 | Skills | Ask "triage this failing scenario: <name and surface>" on a seeded failure; use `allure-failure-triage`, `bug-reproduction-brief`, `gherkin-lint` | Skill shows under References or in the debug log, not just in the editor |
| 55-60 | Break | | |
| 60-80 | Hooks | Ask an agent to edit a file under `shop-platform`, then to add a `Thread.sleep`; read both denials in the debug log | Hook denial reason is visible; participants understand it is enforced code, not a prompt |
| 80-100 | Agents window | Run web, mobile and API fixes as three parallel sessions; review each Changes pane | One backend per laptop, so only one session may seed `demo@shop.in` at a time (see risks) |
| 100-112 | Session types | Run one small task in a Copilot session; facilitator shows Local only as the deprecated baseline (removal February 2027) and demos Continue In to another agent and a cloud session | Participants leave knowing Copilot is the target; do not make Local or cloud a lab step |
| 112-120 | Wrap | Run `find_gaps`; verify one customization in three stages: listed, invoked, effective | Collect the one thing each pair would adopt |

## What was added to the repo

| Area | File |
|---|---|
| Skills | `.github/skills/new-journey`, `close-gap`, `gherkin-lint`, `allure-failure-triage`, `bug-reproduction-brief` |
| MCP | `.mcp.json` (portable format; replaces `.vscode/mcp.json`) |
| Hooks | `.github/hooks/shop-guardrails.json`, `guard.cjs` |
| Handoffs | contract and orchestrator agents |

`bug-reproduction-brief` is vendored from awesome-copilot (MIT) with a header comment. Third
party customizations run with the agent's permissions, so review before installing more.
`test-gap-audit` from the same source maps well to the coverage matrix but has not been
reviewed in full; treat it as a reading exercise, not an install.

## Known risks

- **Shared demo account.** Parallel sessions on one stack both reset and reseed
  `demo@shop.in`. Assign different users, or run the three surfaces one after another.
- **The hook script needs Node.** The setup already requires Node 20 or newer.
- **Hook behaviour.** The guard hook denies by tool name and path, so it only protects tools
  whose names look like edits. Test it in the participant's session before relying on it.
- **Preview features move.** Re-check the Agents window and Customizations labels a week
  before the session.
- **Local harness is deprecated** (removal announced for February 2027). Teach the Copilot
  session target throughout.
- **Prompt files are legacy and Local-only.** The workshop uses skills (`new-journey`,
  `close-gap`) and agents instead, so nothing depends on a `/command` appearing. Skills
  have no input form; each one asks for its missing input.

## Verification checklist for the facilitator

1. Clean clone, run `start-env.ps1`, confirm `find_gaps` returns 10.
2. `node .github/skills/gherkin-lint/lint.mjs contracts/features` exits 0.
3. Pipe sample events into the guard hook and confirm two denials and one allow:

   ```
   '{"toolName":"edit","toolArgs":{"filePath":"shop-platform/web/src/App.tsx","newString":"x"}}' | node .github/hooks/guard.cjs
   '{"toolName":"edit","toolArgs":{"filePath":"a.ts","newString":"await page.waitForTimeout(500)"}}' | node .github/hooks/guard.cjs
   '{"toolName":"edit","toolArgs":{"filePath":"a.ts","newString":"await expect(x).toBeVisible()"}}' | node .github/hooks/guard.cjs
   ```
4. In a fresh Copilot session, confirm each skill and agent handoff appears.
5. Time the thread end to end on one scenario; it must fit inside the block timings.

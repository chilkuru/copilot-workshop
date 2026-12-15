# Workshop 2 pre-work checklist

Finish this before the session. Allow time for downloads.

## Required

- [ ] Latest VS Code. In the gear menu choose Check for Updates, then restart.
- [ ] GitHub Copilot and Copilot Chat signed in. Open Chat and confirm it answers.
- [ ] Node.js 20 or newer (`node --version`). The workshop hooks run on Node.
- [ ] Docker Desktop running.
- [ ] Clone the repo and pull `main`.
- [ ] Run the setup script from `shop-qa-orchestrator`: `scripts/start-env.ps1`. It must finish
      without errors, including the emulator and Appium unless you skipped mobile.
- [ ] Open the multi-root workspace, set the session target to Copilot, and confirm the MCP
      servers `contract`, `shop-app` and `android` (from `shop-qa-orchestrator/.mcp.json`)
      start in Chat: Open Customizations > MCP Servers. No "Migration available" warning
      should remain; if the Migrations tab still lists them, tell the facilitator.
- [ ] Ask the orchestrator agent to run `find_gaps`. You should see 10 open gaps.
- [ ] Run `node .github/skills/gherkin-lint/lint.mjs contracts/features` from
      `shop-qa-orchestrator`. It should print `OK`.

## Check these settings and views

- [ ] In the Chat view, set the session target to Copilot (not Local).
- [ ] Open Chat: Open Customizations and confirm you can see Skills, Hooks and Agents
      tabs. Tell the facilitator which are missing. Prompt files are legacy and Local-only,
      so the workshop does not use them.
- [ ] In a new Copilot session, ask "which skills are available?" and confirm you see
      `new-journey`, `close-gap`, `allure-failure-triage`, `bug-reproduction-brief` and
      `gherkin-lint`.
- [ ] Confirm the `chat.customizations.marketplace.enabled` setting is on if you want to
      browse; if it is policy-blocked that is fine.

## Optional

- [ ] Install GitHub Copilot CLI following the official installation guide and sign in with
      `copilot` once. The workshop does not depend on it.
- [ ] Skim the awesome-copilot Learning Hub pages on skills and hooks.

## If something fails

Note the exact error and the last command you ran, and bring it to the first ten minutes.
Do not edit `shop-platform` to get past an error.

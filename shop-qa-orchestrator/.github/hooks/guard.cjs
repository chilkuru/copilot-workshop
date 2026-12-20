// preToolUse guard for the Shop QA working agreements.
// "deny" = rejected outright.
const fs = require('node:fs');

const respond = (decision, reason) => {
  process.stdout.write(JSON.stringify({ permissionDecision: decision, permissionDecisionReason: reason }));
  process.exit(0);
};
const deny = (reason) => respond('deny', reason);
const allow = () => {
  process.stdout.write('{}');
  process.exit(0);
};

let event;
try {
  event = JSON.parse(fs.readFileSync(0, 'utf8'));
} catch {
  allow();
}

let args = event.toolArgs;
if (typeof args === 'string') {
  try { args = JSON.parse(args); } catch { args = { raw: args }; }
}
args = args && typeof args === 'object' ? args : {};

const strings = [];
const walk = (v, key) => {
  if (typeof v === 'string') strings.push({ key: key || '', value: v });
  else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, k));
};
walk(args);

const toolName = String(event.toolName || '');
const isShell = /bash|powershell|shell|terminal/i.test(toolName);
const isWrite = /edit|write|create|replace|patch|apply/i.test(toolName);
const norm = (p) => p.replace(/\\/g, '/');

const WAITS = [
  /Thread\.sleep\s*\(/,
  /waitForTimeout\s*\(/,
  /TimeUnit\.\w+\.sleep\s*\(/,
  /new\s+Promise\s*\(\s*\(?\s*\w+\s*\)?\s*=>\s*setTimeout\s*\(/,
  /\bpage\.pause\s*\(/,
  /waitForLoadState\s*\(\s*['"]networkidle['"]/,
];

// ---- Shell commands -------------------------------------------------------
if (isShell) {
  const cmd = strings.map((s) => s.value).join('\n');

  const copiesFeature = /(Copy-Item|Move-Item|New-Item|Set-Content|Add-Content|Out-File|\bcp\b|\bmv\b|\bcopy\b|\bmove\b|>>?\s*\S)/i;
  if (/\.feature\b/i.test(cmd) && copiesFeature.test(cmd) && /shop-(web|api|mobile)-automation/i.test(cmd)) {
    deny('Feature files live ONLY in shop-qa-orchestrator/contracts/features. Never copy a .feature into a framework repo.');
  }
  if (WAITS.some((re) => re.test(cmd))) {
    deny('Fixed-duration waits are rejected. Wait for a condition (visible state, response, count) instead.');
  }

  const mutates = /(Set-Content|Add-Content|Out-File|Remove-Item|Move-Item|Copy-Item|New-Item|\brm\b|\bmv\b|\bsed\s+-i|git\s+(checkout|restore|reset|clean|apply)|>>?\s*\S)/i;
  if (/shop-platform/i.test(cmd) && mutates.test(cmd)) {
    deny('shop-platform is the system under test and is read-only. Report the app defect instead of changing it.');
  }
  if (/coverage\.yaml/i.test(cmd) && mutates.test(cmd)) {
    deny('coverage.yaml is generated. Call link_implementation on the contract MCP instead.');
  }
  allow();
}

if (!isWrite) allow();

// ---- File edits -----------------------------------------------------------
const PATH_KEY = /^(path|paths|file|filepath|file_path|filename|file_name|uri|target)$/i;
const paths = strings.filter((s) => PATH_KEY.test(s.key)).map((s) => norm(s.value));
const content = strings.filter((s) => !PATH_KEY.test(s.key)).map((s) => s.value).join('\n');
const touches = (re) => paths.some((p) => re.test(p));

// Hard denials: the "Rejected outright" list and the single-source-of-truth rules.
if (touches(/(^|\/)shop-platform\//i)) {
  deny('shop-platform is the system under test and is read-only. Report the app defect instead of editing it.');
}
if (touches(/(^|\/)contracts\/coverage\/coverage\.yaml$/i)) {
  deny('coverage.yaml is generated. Call link_implementation on the contract MCP instead of hand-editing it.');
}
if (touches(/\.feature$/i) && !touches(/(^|\/)contracts\/features\//i)) {
  deny('Feature files live ONLY in shop-qa-orchestrator/contracts/features. Never copy a .feature into a framework repo.');
}

if (WAITS.some((re) => re.test(content))) {
  deny('Fixed-duration waits are rejected. Wait for a condition (visible state, response, count) instead.');
}

// Layering: no assertions in page/screen/service objects.
const inObjectLayer = touches(/(^|\/)(pages?|screens?|services?|components?)\//i);
if (inObjectLayer && /\b(assertThat|assertEquals|assertTrue|assertFalse|Assert\.|expect\s*\()/.test(content)) {
  deny('Page/Screen/Service objects hold interactions and waits only. Move assertions to the step definition.');
}

// Layering: no locators or raw driver/HTTP calls in step definitions.
const inSteps = touches(/(^|\/)(steps?|stepdefs?|step_definitions)\//i) || touches(/Steps?\.(java|ts)$/);
if (inSteps) {
  if (/(page|driver)\.(locator|getByRole|getByText|getByTestId|getByLabel|findElement|findElements)\s*\(|By\.(id|xpath|cssSelector|name|className)\s*\(|AppiumBy\./.test(content)) {
    deny('Step definitions hold assertions only. Put locators in a Page/Screen object.');
  }
  if (/\b(given|when|then)\s*\(\s*\)\s*\.\s*(get|post|put|patch|delete)\s*\(|RestAssured\.|["'`]\/api\//.test(content)) {
    deny('Step definitions must not contain HTTP paths or raw Rest Assured calls. Use a Service object or the ShopApi facade.');
  }
}

allow();

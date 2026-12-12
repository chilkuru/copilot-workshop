// preToolUse guard: blocks edits to the read-only SUT and fixed-duration waits in test code.
const fs = require('node:fs');

const deny = (reason) => {
  process.stdout.write(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: reason }));
  process.exit(0);
};

let event;
try {
  event = JSON.parse(fs.readFileSync(0, 'utf8'));
} catch {
  process.stdout.write('{}');
  process.exit(0);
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

const isWrite = /edit|write|create|replace|patch|apply/i.test(String(event.toolName || ''));
if (!isWrite) {
  process.stdout.write('{}');
  process.exit(0);
}

const paths = strings.filter((s) => /path|file/i.test(s.key)).map((s) => s.value);
if (paths.some((p) => /(^|[\\/])shop-platform[\\/]/i.test(p))) {
  deny('shop-platform is the system under test and is read-only. Report the app defect instead of editing it.');
}

const content = strings.filter((s) => !/path|file/i.test(s.key)).map((s) => s.value).join('\n');
if (/Thread\.sleep\s*\(|waitForTimeout\s*\(/.test(content)) {
  deny('Fixed-duration waits are rejected. Wait for a condition (visible state, response, count) instead.');
}

process.stdout.write('{}');

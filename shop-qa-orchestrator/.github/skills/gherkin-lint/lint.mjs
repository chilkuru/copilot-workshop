// Lints contract features: a phrase used as both precondition and assertion, and mechanical wording.
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] ?? path.resolve('contracts', 'features');
const stepRe = /^\s*(Given|When|Then|And|But)\s+(.*\S)\s*$/;
const httpVerb = /\b(POST|GET|PUT|PATCH|DELETE)\b/;
const mechanical = /\/api\/|\bxpath\b|\bcss\b|\bselector\b|data-testid|\{\s*"/i;

const roles = new Map();
const problems = [];

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.feature'))) {
  const lines = fs.readFileSync(path.join(dir, file), 'utf8').split(/\r?\n/);
  let role = 'Given';
  lines.forEach((line, i) => {
    const m = stepRe.exec(line);
    if (!m) return;
    if (!/^(And|But)$/.test(m[1])) role = m[1];
    const where = `${file}:${i + 1}`;
    if (httpVerb.test(m[2]) || mechanical.test(m[2])) problems.push(`${where} mechanical wording: ${m[2]}`);
    const kind = role === 'Then' ? 'assertion' : 'action';
    const text = m[2].replace(/"[^"]*"/g, '"<p>"').replace(/\b\d+\b/g, '<n>');
    const prev = roles.get(text);
    if (prev && prev.kind !== kind) problems.push(`${where} used as ${kind}, but also as ${prev.kind} at ${prev.where}: ${m[2]}`);
    else if (!prev) roles.set(text, { kind, where });
  });
}

if (problems.length) {
  console.log(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${roles.size} distinct step shapes, none used as both precondition and assertion, none mechanical.`);

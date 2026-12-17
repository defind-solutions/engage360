import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const failures = [];
if (!html.toLowerCase().includes('<!doctype html>')) failures.push('Missing HTML doctype');
if (!html.includes('</html>')) failures.push('Missing closing </html>');
if (!html.includes('ENGAGE360')) failures.push('ENGAGE360 branding not found');

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
for (let i = 0; i < scripts.length; i++) {
  const code = scripts[i][1].trim();
  if (!code) continue;
  try {
    new vm.Script(code, { filename: `inline-script-${i + 1}.js` });
  } catch (error) {
    failures.push(`Inline script ${i + 1}: ${error.message}`);
  }
}

if (failures.length) {
  console.error('ENGAGE360 validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`ENGAGE360 validation passed. Checked HTML shell and ${scripts.length} inline script block(s).`);

import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const targets = [
  { path: 'index.html', brand: 'ENGAGE360' },
  { path: 'myextras.html', brand: 'MyExtras' }
];
const failures = [];
let totalScripts = 0;

for (const target of targets) {
  let html;
  try { html = readFileSync(target.path, 'utf8'); }
  catch { failures.push(`Missing required file: ${target.path}`); continue; }

  if (!html.toLowerCase().includes('<!doctype html>')) failures.push(`${target.path}: missing HTML doctype`);
  if (!html.toLowerCase().includes('</html>')) failures.push(`${target.path}: missing closing HTML tag`);
  if (!html.includes(target.brand)) failures.push(`${target.path}: ${target.brand} branding not found`);

  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  totalScripts += scripts.length;
  for (let i = 0; i < scripts.length; i++) {
    const code = scripts[i][1].trim();
    if (!code) continue;
    try { new vm.Script(code, { filename: `${target.path}-inline-${i + 1}.js` }); }
    catch (error) { failures.push(`${target.path} inline script ${i + 1}: ${error.message}`); }
  }
}
if (failures.length) {
  console.error('ENGAGE360 validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`ENGAGE360 validation passed. Checked ${targets.length} HTML pages and ${totalScripts} inline script block(s).`);

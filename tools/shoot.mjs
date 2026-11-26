// Drive headless Chrome over the DevTools protocol (Node 22, standard library only).
// usage: node tools/shoot.mjs <plan.json> <baseUrl> [--offline]
// plan.json: [{ "file": "out.jpg" | null, "path": "#/economy", "viewport": {"width":1280,"height":800},
//               "actions": ["js expression", ...], "scroll": 0, "full": false }]
// Prints console errors, page exceptions and any request that leaves the base origin.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [planFile, base, flag] = process.argv.slice(2);
const plan = JSON.parse(readFileSync(planFile, 'utf8'));
const offline = flag === '--offline';
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = mkdtempSync(join(tmpdir(), 'tally-chrome-'));
const port = 9333 + Math.floor(Math.random() * 500);
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let targets;
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (targets.length) break; } catch { /* starting */ }
  await wait(200);
}
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map(); const problems = [];
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') problems.push('EXCEPTION ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) problems.push('CONSOLE ' + m.params.args.map((a) => a.value ?? a.description).join(' '));
  if (m.method === 'Network.requestWillBeSent') {
    const u = m.params.request.url;
    if (!u.startsWith(base.replace(/index\.html$/, '')) && !u.startsWith('data:') && !u.startsWith('blob:')) problems.push('EXTERNAL REQUEST ' + u);
  }
  if (m.method === 'Network.loadingFailed' && !m.params.canceled) problems.push('FAILED LOAD ' + m.params.errorText);
});
const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Runtime.enable'); await send('Network.enable'); await send('Page.enable');
if (offline) await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

for (const shot of plan) {
  const vp = shot.viewport || { width: 1280, height: 800 };
  const mobile = vp.width < 600;
  await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: shot.dark ? 'dark' : 'light' }] });
  await send('Page.navigate', { url: base + (shot.path || '') });
  await wait(900);
  await evaluate('location.reload()'); // re-run with the viewport applied from the first paint
  await wait(900);
  for (const a of shot.actions || []) { const v = await evaluate(a); if (v !== undefined) console.log('  action ->', JSON.stringify(v)); await wait(350); }
  if (shot.scroll !== undefined) { await evaluate(`window.scrollTo(0, ${shot.scroll})`); await wait(300); }
  const info = await evaluate('({title: document.title, h: document.documentElement.scrollHeight, tiles: document.querySelectorAll(".kpi").length, charts: document.querySelectorAll(".chart-svg, .share-bar").length, overflowX: document.documentElement.scrollWidth > innerWidth})');
  console.log(`${shot.path || '(home)'} @${vp.width}x${vp.height}:`, JSON.stringify(info));
  if (shot.file) {
    const clip = shot.full ? { x: 0, y: 0, width: vp.width, height: Math.min(info.h, 4000), scale: 1 } : undefined;
    const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: shot.quality || 82, ...(clip ? { clip, captureBeyondViewport: true } : {}) });
    writeFileSync(shot.file, Buffer.from(r.result.data, 'base64'));
    console.log('  saved', shot.file);
  }
}
console.log(problems.length ? 'PROBLEMS:\n' + [...new Set(problems)].join('\n') : 'No console errors, exceptions or external requests.');
ws.close(); proc.kill(); await wait(300);
try { rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
process.exit(0);

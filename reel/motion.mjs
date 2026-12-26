// Motion reels (Dec 2026): one idea shown happening, 7-12 seconds, no paragraphs.
// Used by reel/render.mjs when a spec has "format": "motion". See README.md ("Motion reels").
// Layout: hook at the top (complete on frame 1), one animated scene below it, a small caption
// for the source or the "example" label, then the payoff line replaces the hook near the end.
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const W = 1080, H = 1920, FPS = 30;
const words = (s = '') => s.replace(/[\[\]]/g, '').trim().split(/\s+/).filter(Boolean).length;
// scene: [seconds, second the payoff appears, times of the tick sounds]
export const SCENES = {
  swap: [9, 5.4, [0.9, 1.7, 2.5, 3.3, 4.2]],
  margin: [9.5, 6.6, [0.8, 2.0, 2.6, 4.2, 5.4]],
  ailogo: [9, 5.6, [0.3, 0.8, 1.3, 1.8, 2.3, 2.8, 3.3, 3.8, 4.4]],
  journey: [9.5, 5.6, [0.8, 1.5, 2.2, 2.9, 3.8]],
  seven: [9, 5.6, [0.7, 2.2, 2.5, 2.8, 3.1, 3.4, 3.7]],
  shortlist: [9.5, 6.2, [0.8, 2.0, 3.3, 4.4]],
  tiers: [9.5, 6.0, [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.4]],
};

export async function renderMotion(spec, outDir) {
  const fail = (m, c = 2) => { console.error(m); process.exit(c); };
  const { chromium } = createRequire(import.meta.url)('playwright');
  if (!SCENES[spec.scene]) fail(`scene must be one of: ${Object.keys(SCENES).join(', ')}`);
  for (const [k, max] of [['hook', 10], ['payoff', 11], ['caption', 14]]) {
    if (!spec[k]) fail(`motion spec needs "${k}"`);
    if (words(spec[k]) > max) fail(`${k}: ${words(spec[k])} words, max ${max}`);
    if (/—/.test(spec[k])) fail(`${k}: no em dashes`);
  }
  const theme = spec.theme ?? 'dark';
  if (!['dark', 'blue'].includes(theme)) fail('theme must be "dark" or "blue"');
  const [total, payAt, ticks] = SCENES[spec.scene];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const typo = (s) => esc(s).replace(/(^|[\s(“\[])'/g, '$1‘').replace(/'/g, '’').replace(/(^|[\s(‘\[])"/g, '$1“').replace(/"/g, '”').replace(/\[/g, '<b>').replace(/\]/g, '</b>');
  const mark = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(here, '..', 'carousel', 'brand', 'id-mark-white-tight.svg')).toString('base64');
  const css = fs.readFileSync(path.join(here, 'motion.css'), 'utf8');
  const js = fs.readFileSync(path.join(here, 'scenes.js'), 'utf8');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="frame ${theme}">
<div class="glow"></div><div class="brand"><img src="${mark}">Inkbot Design</div>
<div class="head" id="hook">${typo(spec.hook)}</div><div class="head" id="payoff">${typo(spec.payoff)}</div>
<div class="stage" id="stage"></div><div class="cap">${typo(spec.caption)}</div></div>
<script>${js}
window.boot(${JSON.stringify(spec.scene)},${payAt},${total});</script></body></html>`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (!(await page.evaluate(() => document.fonts.check('800 40px Inter')))) fail('Inter is not installed', 3);
  const bad = await page.evaluate(() => window.fits());
  if (bad.length) fail(`${bad.join(', ')}: text does not fit. Shorten it.`, 4);

  // audio: one of the original tracks, plus soft synthesised ticks on the scene's beats
  const sr = 44100, n = Math.round(total * sr), pcm = Buffer.alloc(n * 2);
  for (const at of ticks) for (let i = 0; i < 0.09 * sr; i++) {
    const p = Math.round(at * sr) + i; if (p >= n) break;
    const v = Math.sin(2 * Math.PI * 880 * i / sr) * Math.exp(-i / (0.014 * sr)) * 0.5;
    pcm.writeInt16LE(Math.max(-32767, Math.min(32767, pcm.readInt16LE(p * 2) + v * 32767)) | 0, p * 2);
  }
  const raw = path.join(outDir, 'ticks.raw'), wav = path.join(outDir, 'audio.wav');
  fs.writeFileSync(raw, pcm);
  const track = path.join(here, 'tracks', `${spec.audio || 'momentum'}.m4a`);
  if (!fs.existsSync(track)) fail(`audio track not found: ${track}`);
  const a = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', track, '-f', 's16le', '-ar', String(sr), '-ac', '1', '-i', raw, '-t', String(total),
    '-filter_complex', `[0:a]volume=0.8[m];[1:a]volume=0.7[k];[m][k]amix=inputs=2:duration=longest:normalize=0,afade=t=in:d=0.03,afade=t=out:st=${total - 0.6}:d=0.6,loudnorm=I=-15:TP=-1.5:LRA=7`,
    '-ar', String(sr), '-ac', '2', wav], { stdio: 'inherit' });
  if (a.status !== 0) fail('audio generation failed', 5);

  const mp4 = path.join(outDir, 'reel.mp4');
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', wav, '-c:v', 'libx264', '-preset', 'veryfast',
    '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exited ' + c)))));
  for (let f = 0; f < Math.round(total * FPS); f++) {
    await page.evaluate((t) => window.setT(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (f === 0) fs.writeFileSync(path.join(outDir, 'cover.jpg'), buf);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await done; await browser.close();
  fs.rmSync(wav); fs.rmSync(raw);
  console.log(`wrote ${mp4} (${total}s, motion: ${spec.scene})`);
}

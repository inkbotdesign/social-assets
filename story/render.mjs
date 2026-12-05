#!/usr/bin/env node
// Inkbot Design story card renderer: one question per story, answered by replying to the story.
// (Planable can't add Instagram poll or question stickers, so the reply bar is the answer box.)
// Usage: node story/render.mjs <story-specs/slug.json> [outDir]
// Writes stories/<slug>/story.png (1080x1920). Needs Playwright (Chromium) and the Inter font.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)('playwright');
const specPath = process.argv[2];
if (!specPath) { console.error('usage: node story/render.mjs story-specs/<slug>.json [outDir]'); process.exit(2); }
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const outDir = process.argv[3] || path.join(here, '..', 'stories', spec.slug);
fs.mkdirSync(outDir, { recursive: true });

const fail = (m, code = 2) => { console.error(m); process.exit(code); };
const words = (s = '') => s.replace(/[\[\]*]/g, '').trim().split(/\s+/).filter(Boolean).length;

// ---- validate -------------------------------------------------------------
if (!spec.slug || !spec.question) fail('spec needs "slug" and "question"');
const theme = spec.theme ?? 'dark';
if (!['dark', 'blue'].includes(theme)) fail(`theme must be "dark" or "blue", not "${theme}"`);
if (words(spec.question) > 16) fail(`question: ${words(spec.question)} words, max 16`);
if (!/\?\s*$/.test(spec.question.replace(/[\]]/g, ''))) fail('question must end with a question mark');
if (spec.kicker && words(spec.kicker) > 6) fail('kicker: max 6 words');
const opts = spec.options || [];
if (opts.length && (opts.length < 2 || opts.length > 4)) fail('options: use 2-4, or leave them out');
opts.forEach((o, i) => { if (words(o) > 8) fail(`option ${i + 1}: max 8 words`); });
const all = [spec.question, spec.kicker || '', spec.reply || '', ...opts].join(' ');
if (/—/.test(all)) fail('no em dashes');
const letters = ['A', 'B', 'C', 'D'];
const reply = spec.reply || (opts.length ? `Reply with ${letters.slice(0, opts.length - 1).join(', ')} or ${letters[opts.length - 1]}` : 'Reply to this story');
if (words(reply) > 8) fail('reply: max 8 words');

// ---- page -----------------------------------------------------------------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const typo = (s) => s.replace(/(^|[\s(“])'/g, '$1‘').replace(/'/g, '’').replace(/(^|[\s(‘])"/g, '$1“').replace(/"/g, '”');
const accent = (s) => typo(esc(s)).replace(/\[([^\]]+)\]/g, '<span class="acc">$1</span>');
const MARK = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(here, '..', 'carousel', 'brand', 'id-mark-white-tight.svg')).toString('base64');
const css = fs.readFileSync(path.join(here, 'style.css'), 'utf8');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame ${theme}" id="f"><div class="grid"></div>
<div class="brand"><img src="${MARK}">Inkbot Design</div>
<div class="stage" id="s">${spec.kicker ? `<div class="kicker">${typo(esc(spec.kicker))}</div>` : ''}<div class="q">${accent(spec.question)}</div>
${opts.length ? `<div class="opts">${opts.map((o, i) => `<div class="opt"><b>${letters[i]}</b>${typo(esc(o))}</div>`).join('')}</div>` : ''}</div>
<div class="reply"><span>↓</span>${typo(esc(reply))}</div></div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
if (!(await page.evaluate(() => document.fonts.check('800 40px Inter')))) fail('Inter is not installed (e.g. apt-get install fonts-inter).', 3);
let k = 1;
for (;;) {
  const over = await page.evaluate((k) => { const f = document.getElementById('f'); f.style.setProperty('--k', k);
    const s = document.getElementById('s'); return s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1; }, k);
  if (!over) break;
  k = Math.round((k - 0.04) * 100) / 100;
  if (k < 0.72) fail('text does not fit the story safe zone even at 72% type. Shorten it.', 4);
}
if (k < 1) console.log(`type scaled to ${Math.round(k * 100)}% to fit`);
await page.screenshot({ path: path.join(outDir, 'story.png'), type: 'png' });
await browser.close();
console.log(`wrote ${path.join(outDir, 'story.png')}`);

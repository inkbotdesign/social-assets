# social-assets

This repo stores Inkbot Design's Instagram carousel images and the template that makes them. It holds no website code. Planable pulls the images from the public raw URLs:

`https://raw.githubusercontent.com/inkbotdesign/social-assets/main/instagram/<slug>/slide-<n>.png`

## Choosing what to post (Stuart, 8 Dec 2026)

Standing guidance for the autopilot when it picks a source and writes a carousel. The scheduled task's own rules (Instagram operating rules, performance update, house rules) win if anything here differs.

- **Parked ideas first.** Planable holds many of Stuart's own Instagram posts that are approved but not set to publish (most from Aug to Oct 2026). Before choosing evergreen sources for a free Instagram day, scan them (Instagram page, status "approved", outside the autopilot campaigns) for strong ideas that haven't run as a carousel in the last 3 weeks. Rework the idea as a new carousel built from a live guide on inkbotdesign.com that carries the facts and numbers. Never republish a parked caption or its slides, and never change, schedule or re-enable a parked post.
- **Check the source page.** Don't build a carousel from a page whose live copy contains "£110M", "160+ reviews", "Top 30", "three-page", "studio" or a bare "£3,000 per month". Pick another source and list the page in the run's report so Stuart can fix it on the site.
- **Design for saves.** When a carousel carries a formula, a checklist, a price range or a diagnostic, add one short line to the caption just before the closing question saying why it is worth saving (for example "Worth saving before your next fee review.").
- **One claim, one source.** Each carousel uses one guide. Numbers from third-party studies keep their source and any caveat the guide gives (for example "US benchmark" or "observational").

## Visual style (Stuart, 11 Dec 2026: matches inkbotdesign.com's update)

Every run that makes a carousel, story or other graphic follows this. The template (`carousel/`, `story/`) already applies the backgrounds; these rules are for the words and choices that go into specs, and for anything made outside the template.

- **Backgrounds: no grids, graph paper, blueprint lines, textures or patterns.** Dark slides are flat ink #0A0A0A with a very faint, smooth pool of brand blue in one corner (the template adds it: it should read as almost-black with a hint of depth, never as a visible blue shape). Blue slides are flat brand blue #0042C7. Light slides are flat paper #F8F9FA.
- **Covers alternate dark and blue** from one carousel to the next (see the scheduled task's COVER COLOUR rule); stories alternate day to day.
- **Colour:** blue #0042C7, ink #0A0A0A, slate #334155, mist #E6F0FF, paper #F8F9FA; light blue #7AA7FF for accents on dark. Blue is an accent (one highlighted phrase in the headline, a line, a number), never a second background colour on the same slide, never a gradient between colours.
- **Type:** Inter only. Headlines Inter 800, tight tracking, sentence case, 2 to 5 lines. One highlighted phrase per headline at most. Small labels in sentence case, never spaced-out capitals.
- **Layout:** one idea per slide, left-aligned, plenty of empty space; content inside the central 1080 x 1080 square. Photos or screenshots (only where the scheduled task allows them) sit in rounded frames, never full-bleed behind text.
- **Details:** "Inkbot Design" with the ID mark small in the footer; "1 / 7 →" swipe cue on covers; arrow icons only on the call-to-action slide.
- **Words:** British English, plain, sentence case, no em dashes, no hype; facts only from the house rules ("300+ identity projects", "clients in 21 countries", "Google 4.9/5 from 87 reviews", the free audit "typically within two working days").
- **Check before booking:** it should look like the website's header bands: calm, mostly black or blue, one accent, nothing patterned, readable on a phone at arm's length.

## Making a carousel

```bash
git clone --depth 1 https://github.com/inkbotdesign/social-assets
cd social-assets
# write specs/<slug>.json (see below), then push only the spec:
git add specs && git commit -m "Carousel: <slug>" && git push origin main
```

The **Render carousels** GitHub Action (`.github/workflows/render-carousels.yml`) runs on every push to `main` that adds or changes a spec. It renders `instagram/<slug>/slide-1.png ...`, checks each slide is 1080 x 1440, and commits the images back to `main` as `github-actions[bot]`. Wait for that run to finish green, and for the images to appear at the raw URLs, before using them in Planable. If a slide doesn't fit, the run fails with `slide N: content does not fit...`: shorten that slide's text and push the spec again.

To re-render by hand: Actions > Render carousels > Run workflow, with a slug or `all`. Changing the template (`carousel/`) does not re-render existing carousels automatically, so images already scheduled in Planable stay as they are.

Local rendering (`node carousel/render.mjs specs/<slug>.json`) still works if Playwright (Chromium) and the Inter font are installed, but scheduled Claude runs aren't allowed to execute repo code, so they push specs and let the Action render.

## Format

- 1080 x 1440 px (3:4). All content sits inside the central 1080 x 1080 square (180 px clear top and bottom, 84 px sides). The renderer measures every slide, shrinks the type down to 72% if needed, and fails if the content still doesn't fit.
- Brand: Inter 800 headings with -0.04em tracking; blue #0042C7, ink #0A0A0A, slate #334155, paper #F8F9FA; no grid or pattern (dark slides get a faint blue glow, light and blue slides are flat); sentence-case labels; ID mark and "Inkbot Design" in the footer, plus "n / total" (the cover adds a small → swipe cue).
- Slide 1 is the cover: dark by default, or brand blue with `"cover": "blue"`. The last slide is the single blue band (call to action). The slides between are light.

## Spec

```json
{ "slug": "post-slug", "url": "https://inkbotdesign.com/post-slug/", "cover": "dark", "slides": [
  {"type": "cover",   "kicker": "...", "title": "...", "lede": "..."},
  {"type": "point",   "kicker": "...", "title": "...", "text": "..."},
  {"type": "compare", "kicker": "...", "title": "...", "cards": [{"label": "...", "text": "..."}, {"label": "...", "text": "..."}]},
  {"type": "chips",   "kicker": "...", "title": "...", "chips": ["...", "..."], "note": "...", "strong": true},
  {"type": "stat",    "kicker": "...", "title": "...", "stat": "824,000+", "text": "...", "source": "..."},
  {"type": "list",    "kicker": "...", "title": "...", "items": [{"title": "...", "text": "..."}]},
  {"type": "quote",   "kicker": "...", "quote": "...", "text": "..."},
  {"type": "cta",     "kicker": "The full guide", "title": "...", "lede": "... Read the full guide via the link in our bio.", "url": "inkbotdesign.com/links"}
]}
```

`cover` sets slide 1's background: `"dark"` (default, black) or `"blue"` (brand blue, with highlighted words in pale blue). The autopilot alternates them by publish order so the profile grid and feed get some variation.

`[words]` in a title turns them blue; `**words**` in a note makes them bold. Straight quotes and apostrophes become typographic automatically.

Limits: kicker 5 words; cover title 9 words; titles 12 words; lede/note/text 35 words; chips 3-6 items of up to 4 words; list up to 6 items (title 7 words, text 9 words); card text 12 words. Seven slides: cover, five content slides using at least three different types, call to action. Facts from the article only.

## Reels (faceless: text on screen + background audio)

Added 21 Nov 2026 after the Instagram audit. Reels reach non-followers far better than carousels, so the autopilot now makes faceless reels as well as carousels.

```bash
# write reel-specs/<slug>.json, then push only the spec:
git add reel-specs && git commit -m "Reel: <slug>" && git push origin main
```

The **Render reels** Action (`.github/workflows/render-reels.yml`) renders `reels/<slug>/reel.mp4` (1080 x 1920, 30 fps, H.264 + AAC) and `reels/<slug>/cover.jpg`, checks them and commits them to `main`. Raw URL for Planable: `https://raw.githubusercontent.com/inkbotdesign/social-assets/main/reels/<slug>/reel.mp4`.

```json
{ "slug": "reel-slug", "theme": "dark", "beats": [
  {"text": "The hook: one specific claim, [accent words] in brackets"},
  {"kicker": "Optional label", "text": "One idea per beat"},
  {"text": "..."}
], "end": {"title": "Short closing line", "lede": "Optional one line", "url": "inkbotdesign.com/links"} }
```

- `theme`: `"dark"` or `"blue"` (alternate them like carousel covers).
- 4-8 beats, max 12 words each (kicker max 5), end title max 9 words. Total 12-35 seconds (holds are automatic: about 2-3s a beat, the end card 3.2s; set `"hold"` on a beat to override).
- Beat 1 is the hook and is fully on screen from the first frame, so it reads as a still in the feed and the grid. No greeting, no logo sting, no "In this video".
- Text stays inside the reel safe zone (y 300-1460, x 84-930), clear of Instagram's top bar, caption and side buttons; type shrinks to 76% if needed, otherwise the run fails with "text does not fit".
- Background music: four original tracks in `reel/tracks/` (boardroom, clarity, focus, momentum), synthesised from scratch by `reel/tracks/make_tracks.py`, so there is nothing to license. Each reel gets one picked from its slug so consecutive reels vary; set `"audio": "focus"` (etc.) in a spec to choose. The track starts on the beat (no slow intro), is trimmed to the reel and faded out, and is mixed for phone speakers (melody and chords carry without bass). Trending Instagram audio can't be added through Planable; add it in the Instagram app if you want it.
- UK English, sentence case, no em dashes, facts from the post or the locked brand facts only.


## Motion reels (from 26 Dec 2026, replaces the text reels above)

The text reels above ran about 21 seconds and earned 192 views across 23 posts, so don't make more of them. A motion reel shows one idea happening on screen in about 9 seconds. Put `"format": "motion"` in a normal `reel-specs/<slug>.json`; the same Render reels Action picks it up.

```json
{ "slug": "homepage-swap-a", "format": "motion", "scene": "swap", "theme": "dark", "audio": "momentum", "source": "what-is-branding",
  "test": {"pair": "homepage-swap", "version": "A", "hook_style": "number"},
  "hook": "Four firms. [One homepage].", "payoff": "If a rival could paste it, [it positions nobody].", "caption": "Try it with your own homepage headline." }
```

- `scene`: swap, ailogo, seven, margin, journey, shortlist, tiers. Each scene draws one specific example (its numbers live in `reel/scenes.js`), so a new idea needs a new scene, not new words on an old one.
- `hook` max 10 words, complete on the first frame. `payoff` max 11 words. `caption` max 14 words: the source, or a label saying it is an example.
- A and B versions differ in the hook only: same scene, theme, music and Instagram caption, about a week apart, never back to back.

## Stories (question cards)

Planable can't add Instagram poll or question stickers, so a story asks one question and people answer by replying to the story (replies arrive as DMs). One card a day, used on Instagram and Facebook stories.

```
# write story-specs/<slug>.json, then push only the spec:
git add story-specs/<slug>.json && git commit -m "Story: <slug>" && git push
```

The "Render stories" Action renders `stories/<slug>/story.png` (1080 x 1920) and commits it. Raw URL:
`https://raw.githubusercontent.com/inkbotdesign/social-assets/main/stories/<slug>/story.png`

Spec:

```json
{
  "slug": "fee-challenge-question",
  "theme": "blue",
  "kicker": "Quick question for partners",
  "question": "When a client challenges your fee, what are they [really questioning]?",
  "options": ["Whether the work is worth it", "Whether you are the right firm", "Whether they can get it cheaper"]
}
```

- `question`: required, max 16 words, ends with "?". `[words]` show in the accent colour.
- `theme`: "dark" (default) or "blue". Alternate day to day.
- `kicker`: optional, max 6 words.
- `options`: optional, 2-4 answers of max 8 words, shown as A-D; the reply line becomes "Reply with A, B or C". Without options it says "Reply to this story".
- `reply`: optional custom reply line, max 8 words.
- UK English, sentence case, no em dashes, no emoji. Content stays inside y 300-1560 (clear of the story header and reply bar); the renderer shrinks type to fit and fails if it can't.
- Local render: `node story/render.mjs story-specs/<slug>.json`

---
name: Civora (civora.sk), identity "Dvere"
description: Warm but strict, like a beloved teacher. Trust between people and their town.
colors:
  indigo: "#34408a"
  indigo-deep: "#232c63"
  terracotta: "#b5523a"
  terracotta-deep: "#9a4430"
  clay-tint: "#f4d9cc"
  paper: "#fbf6ee"
  cream: "#f3e9db"
  rule: "#e3d8c8"
  sheet-line: "#d9cdbb"
  ink: "#2b2a40"
  muted: "#5b576c"
  band-text: "#e3dcee"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.4rem + 4.4vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  display-zmluvy:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 1.3rem + 3.6vw, 3.85rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.3rem + 2vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
  figure:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.1
  stat:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 2rem + 2vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  sheet-cell:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.35
    fontFeature: "\"tnum\" 1, \"lnum\" 1"
  sheet-head:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
rounded:
  card: "10px"
  pill: "999px"
  arch: "999px 999px 20px 20px"
  arch-portrait: "999px 999px 14px 14px"
  arch-small: "11px 11px 2px 2px"
  arch-tab: "999px 999px 0 0"
spacing:
  gutter: "clamp(20px, 5vw, 48px)"
  section: "clamp(56px, 8vw, 104px)"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-deep}"
  button-line:
    textColor: "{colors.indigo}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "44px"
  button-line-hover:
    backgroundColor: "{colors.indigo}"
    textColor: "{colors.paper}"
  panel-quiet:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  band-strict:
    backgroundColor: "{colors.indigo-deep}"
    textColor: "{colors.paper}"
  band-strict-text:
    textColor: "{colors.band-text}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.sheet-cell}"
    rounded: "{rounded.card}"
  sheet-bar:
    backgroundColor: "{colors.cream}"
    padding: "12px 14px 0"
  sheet-tab:
    textColor: "{colors.muted}"
    rounded: "{rounded.arch-tab}"
    padding: "11px 20px 12px"
  sheet-tab-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.indigo}"
  day-pill-soon:
    backgroundColor: "{colors.clay-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  day-pill-mid:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  day-pill-renewed:
    textColor: "{colors.indigo}"
  day-pill-open:
    textColor: "{colors.muted}"
  plan-row-pick:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.card}"
  plan-action:
    width: "11rem"
  plan-badge:
    textColor: "{colors.indigo}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  period-switch:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "3px"
  period-switch-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.indigo}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  founder-portrait:
    backgroundColor: "{colors.indigo}"
    rounded: "{rounded.arch-portrait}"
    width: "132px"
  founder-portrait-mobile:
    width: "108px"
---

# Design System: Civora (civora.sk)

Shipped state of the civora.sk landing page and 404 page. Token names and values match `brand/tokens.css`; the site inlines them in `index.html` (`:root`, prefix `--civora-`). Brand source: the "Dvere" identity (round 2, variant 1).

This copy also governs zmluvy.civora.sk, the supplier-facing surface. Sections 1 to 8 describe the civora.sk identity, which stays binding. Where zmluvy.civora.sk departs from it with the owner's approval, the departure is recorded once, in **Surface: zmluvy.civora.sk** at the end, and the civora.sk lines it overrides say so.

## Overview

**Creative North Star: "The Open Door"**

Civora is the quiet, dependable place where people and their town hall meet. The page behaves like a good clerk who respects you: calm in tone, exact in facts, never loud. An indigo arch with a lit terracotta doorway is the mark, and the page builds its whole illustration language from that shape plus the modrotlač pattern (town, hall, houses, people at a door) and leads with people and a story, not with features.

The ground is warm paper, never white. Indigo carries strictness (links, headings accents, the mark); terracotta carries warmth and is reserved for the single primary action and the lit door. Roughly 70 % paper and cream, 20 % indigo, 10 % terracotta. The earlier cold blue-on-white look is an anti-reference: no blue buttons, no navy band, no grey tints.

**Key Characteristics:**
- Warm paper ground, one strict deep-indigo band (the closing call to action).
- Story first: a clerk, a colleague, a citizen, in short concrete moments; a small founder line instead of a pitch.
- Humanist type pairing: Alegreya Sans for voice, Source Sans 3 for reading.
- Terracotta only on fills (button, door); never on body text.
- Flat surfaces with hairlines; depth only on product screenshots and product frames.
- Slovak first: every face and subset covers ľ š č ť ž ý á í é ô ä ň ď.
- Product truth in copy: numbers and sources over adjectives, no pilot terms; no prices on civora.sk (zmluvy.civora.sk publishes its plans, see the surface section).

## Colors

A paper-and-ink palette with one cool anchor and one warm companion.

### Primary
- **Modrotlač Indigo** (#34408a): links, checklist titles, the active gallery title, the arch in the mark, the town hall and the checklist arches. 8.7:1 on paper.
- **Terakota** (#b5523a): the primary button fill, the lit doorway, the CRZ checklist arch. White on it is 4.96:1; never use it as text colour.
- **Terakota Deep** (#9a4430): hover state of the primary button only. Derived for this site; not a brand colour.

### Neutral
- **Teplý Papier** (#fbf6ee): page ground and the reversed text on indigo.
- **Krém** (#f3e9db): the hero dome and quiet full-width sections (workflow, gallery).
- **Hlina** (#f4d9cc): soft fill, selection highlight, the middle door in the closing row.
- **Tuš** (#2b2a40): body and headings. Warm, not black. 12.9:1 on paper.
- **Prach** (#5b576c): secondary text. 6.45:1 on paper, 5.8:1 on cream.
- **Rule** (#e3d8c8): hairlines and dividers.
- **Deep Indigo** (#232c63): the one strict band. Text on it is paper or Band Lilac (9.8:1).
- **Band Lilac** (#e3dcee): running text inside the deep-indigo band, a touch quieter than paper so the heading leads.
- **Sheet Line** (#d9cdbb): the frame, bar, header and tab outlines of product frames drawn in HTML (zmluvy.civora.sk sheet, period switch). One step darker than Rule so a sheet reads as an object on paper; row dividers inside it stay Rule.

### Named Rules
**The One Warm Thing Rule.** Terracotta appears once per viewport as an action (the button) plus at most the doors. If two things glow, neither is the door.
**The No Pure White Rule.** Brand surfaces use paper or cream. White is only for product screenshots.

## Typography

**Display Font:** Alegreya Sans 700 (self-hosted, fallback system-ui)
**Body Font:** Source Sans 3 400 / 600 (self-hosted, fallback system-ui)

**Character:** A humanist, slightly old-fashioned friendly display face over a clear, neutral reading face. The headline sounds like a person; the paragraph reads like a form you can trust.

### Hierarchy
- **Display** (700, clamp 2.5 to 4.25rem, 1.1, -0.012em): the single H1 on the page.
- **Headline** (700, clamp 1.9 to 2.75rem, 1.1): section headings (H2).
- **Title** (700, 1.5rem, 1.15): vignette and gallery titles (H3); checklist titles at 1.375rem in indigo.
- **Body** (400, 1.125rem, 1.55): copy, measure capped at 66ch. Lead paragraph 1.3125rem in muted.
- **Label** (600, 1rem): navigation, buttons, facts.

### Named Rules
**The Slovak Subset Rule.** Alegreya ships as `latin` + `latin-ext` 700 woff2, Source Sans 3 as `latin` + `sk-ext` 400/600. Preload the ones above the fold; never load fonts from third-party hosts.
**The Weight Is Emphasis Rule.** Headings are 700, nothing is gradient, spaced out, or all-caps. The 500 weight belongs to the wordmark outlines only.

## Layout

A story, not a template. `.wrap` is a 1180px container with a fluid gutter (20 to 48px). Order: hero (text left, illustrated town right, standing on a cream ground and a modrotlač strip), the story (a narrow 900px column, three vignettes zig-zagging at 230px art), "Čo si môžete overiť" (a 4fr/7fr split with a hairline checklist, on cream), the screenshots (small and secondary), and the one indigo band, which carries the founder block. No card grid, no numbered steps, no feature grid. Splits collapse at 900px; below 640px the header keeps only the wordmark and the button, vignettes stack, and the hero button goes full width. No horizontal scroll at 375px. (zmluvy.civora.sk uses its own order and breakpoints; see the surface section.)

## Elevation & Depth

Flat by default; hairlines (`--civora-rule`) separate. Lifted: screenshots (they are windows onto another surface, always inside a cream mat with a demo-data caption) and HTML product frames such as the zmluvy.civora.sk sheet. No glass, no glow on UI, no hard offset shadows.

## Shapes

The arch is the one signature shape (`999px 999px 20px 20px`, or an SVG `a` arc). It is the town hall, every house, every doorway, every window, every figure's body, the vignette frames, the photo placeholder and the closing doors. Everything else is calm: pills for buttons, 10px radius for screenshots, 1px hairlines. Smaller arches follow the same silhouette with tighter feet: the checklist marker (11px top, 2px feet), the founder portrait (14px feet) and sheet tabs (open feet, the tab sits on the sheet).

## Illustration Language

Own SVG, inline, built from three things only: arches, the palette, and the modrotlač pattern.
- **Town:** the town hall is the mark scaled up (indigo arch, terracotta doorway, a clock showing the visitor's local time). Houses are smaller arches in clay, deep indigo and cream with arched windows. Flat fills, no outlines except thin deep-indigo details on the clock and flag.
- **People:** abstract paper dolls, an arch body plus a round head, no faces, no skin tones, in paper, clay and cream. Never generated, never stock. Names in copy are invented and the page says so.
- **Modrotlač:** a 22px tile of paper-coloured dots (a five-dot flower plus corner dots) printed on indigo, like resist-dyed cloth. Used only as the strip under the hero and on the hall's frieze (on zmluvy.civora.sk, as the 36px strip under the closing band). It lives in `--mr` (CSS data URI) and `#mr` (SVG pattern); keep both in sync.
- **Vignettes:** one 200 x 240 arch per person (clay, indigo, cream grounds); the one warm element in each (lamp, magnifier, window) is terracotta.
- **Rules:** one terracotta thing per scene; terracotta-deep only for the silhouette in the lit door. Illustrations are `aria-hidden` except the hero, which is `role="img"` with a Slovak label.

## Motion

Quiet and respectful. Defaults are always visible; motion enhances them.
- **Door light:** `--lit` on the hero scene warms from 0.2 to 1 as you scroll the first 90% of a viewport. It drives the opacity of the peach door layer, the halo, the floor glow and the silhouette in the doorway.
- **Rising in:** houses, hall, people, doors and each vignette rise 18 to 26px and fade in once, staggered by `--d`, with `cubic-bezier(.16,1,.3,1)`. One observer, no libraries.
- **Delight:** the town hall clock shows the visitor's own time.
- `prefers-reduced-motion: reduce` turns all of it off (content visible, door lit at 0.85, no transitions). Without JavaScript everything is visible (`.js` is only set by script).

## Components

### Buttons
- **Primary:** terracotta fill, white 600 text, pill, 48px high (44px in the header), 28px side padding. Hover darkens to Terakota Deep (and lifts 1px with a pointer). One per viewport. Focus ring: 3px indigo outline offset 3px (paper outline on the indigo band).
- **Line:** indigo 1px outline and indigo text on paper, pill, 44px high, 22px side padding, 1rem. Hover fills indigo with paper text. The quiet action when the warm one is already on screen (zmluvy.civora.sk plan rows).
- **Text link:** indigo, underlined with 0.18em offset; hover thickens to 2px and deepens.

### Navigation
civora.sk: wordmark SVG left, two plain labels (Príbeh, Ukážky) and the primary button right. Below 640px only the wordmark and the button remain. (zmluvy.civora.sk has no header button; see the surface section.)

### Checklist ("Čo si môžete overiť")
A `ul` of six hairline-separated items. Each opens with a small indigo arch (terracotta for the CRZ item), a 1.375rem Alegreya title in indigo, a muted sentence.

### Founder block
civora.sk: lives in the indigo contact band, between the intro sentence and the phone and e-mail line. A 68px round photo (`img/denys.jpg`, `object-position: 50% 28%`, paper ring) beside one Alegreya line, "Civoru stavia Denys Kozlov", and one short sentence in Band Lilac. No letter, no sheet, no separate section. Stays on one row down to 375px. Never a stock or generated face. (zmluvy.civora.sk uses the arch-framed portrait; see the surface section.)

### Product frame and gallery
Screenshots sit in a cream mat, then a 1px rule frame with 10px radius, as wide as the content (about 1100px), one per step in workflow order, each under a short heading with one or two sentences. They show the fictional "Mesto Ukážkové" only and carry the product's current look (warm paper, the town's own colours); the note says that the town, contracts and people are invented. Every screenshot has five files (PNG plus WebP at four widths) and a `?v=YYYYMMDD` cache-bust. Five screens, stacked, with no script. The publication-copy PDF sits beside its text on wide screens, with a soft terracotta marker (CSS) over the redacted lines; the public catalogue carries a small phone inset on screens 640px and wider.

### Closing band
The only deep-indigo surface: paper heading, Band Lilac text, white underlined contact links, the primary button, the offer line ("Cena podľa veľkosti obce — pošlem ponuku", no prices; civora.sk only) and the three doors on the right, which rise in.

### Brand files
Published at stable URLs under `/brand/` (wordmarks, marks at 16 to 512 px, icons, tokens), plus `/favicon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/manifest.webmanifest` and the 1200 x 630 Open Graph image at `/img/og-image.png`. The e-mail signature uses `https://civora.sk/brand/mark-96.png`.

## Do's and Don'ts

### Do:
- **Do** keep paper as the ground and use terracotta once per viewport, for the action.
- **Do** write like a person: short sentences, concrete moments, invented names that the page admits are invented. "Verejné ešte neznamená čitateľné", "Poďte dnu, pozrite sa sami".
- **Do** keep motion optional: visible by default, off for reduced motion, no libraries.
- **Do** lead with trust between people and their town; present Civora Zmluvy as the first product.
- **Do** keep the CRZ attribution wherever CRZ data is shown (footer and the CRZ detail screenshot).
- **Do** show only the fictional "Mesto Ukážkové" in civora.sk screenshots, and use "Cena podľa veľkosti obce — pošlem ponuku" for pricing on civora.sk.
- **Do** check 375px (no horizontal scroll) and Slovak diacritics in every face after a copy change.

### Don't:
- **Don't** go back to a card grid, a numbered "Postup 1-2-3-4", a feature list or a trust strip.
- **Don't** use stock photos or AI-generated people; the only photo allowed is a real one of the founder.
- **Don't** publish prices on civora.sk, or pilot terms or the names of prospect towns anywhere. Prices appear only on zmluvy.civora.sk, in the plan ledger.
- **Don't** recolour, rotate, stretch, shadow or crop the mark; below 24px use `mark-tight`.
- **Don't** put terracotta on text, or paper text on terracotta below 4.5:1 (white on #b5523a is 4.96:1).
- **Don't** reintroduce the old cold blue, navy bands, grey tints or white page grounds.
- **Don't** use hype ("revolučný", "AI"), superlatives, urgency, emoji, or accuse towns of hiding contracts.
- **Don't** add third-party fonts, scripts or stylesheets; the page stays self-contained.

## Surface: zmluvy.civora.sk

The supplier landing page in this repository (`index.html`). Same world, same tokens with the `--civora-` prefix inlined in `:root`, plus `--sheet-line`. Instead of an illustrated town, the hero shows the thing a supplier receives: a sheet of real CRZ contracts with the ending ones lit. Everything in sections 1 to 8 holds here except the approved departures below.

### Approved departures from civora.sk
1. **Published plans and prices.** Four plans in a ledger list with an 11rem action column; the Pro row is inset on cream and marked "Odporúčame"; a monthly/yearly switch swaps the prices. Prices are exact from PRODUCT.md, without VAT.
2. **Arch-framed founder portrait.** 132px wide (108px below 720px), 3:4, in the indigo band, replacing the 68px round photo.
3. **The sample sheet product frame.** A cream bar with arch tabs, a hairline grid with tabular numerals, day pills on an urgency scale, and both tab panels stacked in one grid cell.
4. **Header without a button.** The hero button is the warm action (One Warm Thing); the header carries only the wordmark and plain links.
5. **Two named colours.** Sheet Line for product-frame outlines, Band Lilac for band text.

### Colors on this surface
Terracotta appears as fills only: the hero IČO button, the closing band button and the first checklist arch ("Dodatky posúvajú koniec"). The direction contract proposed terracotta on the "končí" cells; the build lights them in Hlina instead, which keeps the button the only warm action in the first viewport. Hlina, Krém and indigo carry the sheet's urgency scale.

**The Lit Is Clay Rule.** Inside product frames, urgency is Hlina, not terracotta. Terracotta stays the action.

### Typography on this surface
- **Display** uses the `display-zmluvy` step (700, clamp 2.4 to 3.85rem): slightly smaller than civora.sk so the H1 shares the first viewport with the sheet.
- **Figure** (Alegreya 700, 1.625rem): plan names and prices; the price unit ("/ mesiac", "/ rok") is Source Sans 400 1rem muted.
- **Stat** (Alegreya 700, clamp 2.5 to 3.5rem, indigo): one measured fact per page, above its sentence, separated from the lede by a Rule hairline.
- **Sheet cell** (Source Sans 0.9375rem, 1.35) with tabular lining numerals on every money and date cell; values never wrap. **Sheet head** (600, 0.8125rem, muted) for column headers, the CRZ date stamp and the sheet foot note.
- Offer titles (H3) step up to clamp 1.5 to 1.875rem.

**The Tabular Money Rule.** Money and dates use tabular lining figures, right-aligned, non-breaking ("114 660,00 €" with non-breaking spaces), so a column reads like a register.

### Layout on this surface
Order: header, hero (5fr text / 7fr sheet), "Jeden register, dva pohľady" (two offers side by side, divided by a vertical Rule hairline, no cards), "Ako čítame register" on cream (4fr/7fr split: lede with the stat, checklist of four), the plan ledger, the indigo band with the founder, the modrotlač strip, the footer with CRZ attribution. Breakpoints: 980px collapses the hero, the split, the band and the plan rows; 720px hides the header's first link and the wordmark descriptor, stacks the offers, makes the hero button full width and reflows the sheet into stacked rows. No horizontal scroll at 375px.

### Components on this surface

#### Header
Wordmark (38px high) with a muted descriptor, "pre dodávateľov verejného sektora", set off by a 1px Rule hairline on its left; three plain 600 links right (Ako čítame register, Plány, Kontakt). Link hover: a 2px indigo underline bar, text stays ink. No button.

#### Sample sheet
- **Frame:** paper, 1px Sheet Line border, 10px radius, the product-frame lift (see sidecar), clipped corners.
- **Bar:** cream, Sheet Line bottom edge, tabs bottom-left and a muted "stav CRZ k …" stamp right.
- **Tabs:** arch tabs (`arch-tab`), 600 0.9375rem. Inactive: muted, no border, ink on hover. Active: paper fill, indigo text, Sheet Line outline, overlapping the bar edge by 1px so it joins the sheet. Full ARIA tablist with arrow, Home and End keys.
- **Grid:** column heads in Sheet Head on paper over a Sheet Line rule; rows divided by Rule hairlines; buyer in 600 ink with the subject in muted 0.875rem below; amendment and renewal notes in indigo 0.8125rem. In "Príležitosti" the buyer is an indigo link to the contract in CRZ.
- **Day pills:** pill, right-aligned, min 4.6em. Clay tint 600 up to about 45 days (the sample lights 46), cream 600 up to about 90 days, plain beyond; "obnovená" in indigo 600 without a fill; "bez konca" muted. In "Príležitosti" the same pill scale wraps the end date itself.
- **Panels:** both tab panels sit in one grid cell (row 2, column 1); the hidden one keeps its box with `visibility: hidden`, so switching tabs never changes the frame's height. Each panel ends in a cream foot note that says what the rows are.
- **Motion:** on switch, rows rise 6px and fade in over 0.5s with the house easing, staggered 45ms; off under reduced motion.
- **Below 720px:** column heads become visually hidden and each row becomes a small grid: buyer across, then value, end date and pill on one line (supplier gets its own line in "Príležitosti").

#### Plan ledger
- **Ledger:** a `ul` under a 1px ink top rule; rows divided by Rule hairlines, 22px vertical padding. Four columns: name, price, what you get (muted, items separated by " · "), and an 11rem action column with a right-aligned line button.
- **Recommended row:** Pro sits on a cream inset with 10px radius, pulled out by half a gutter on each side so its text stays on the ledger's alignment; its divider disappears. The "Odporúčame" badge is a small indigo-outlined pill beside the name, never a fill and never terracotta.
- **Period switch:** a cream pill track with a Sheet Line outline holding two buttons (Mesačne, Ročne); the pressed one is a paper pill with indigo text. It swaps prices and units in place; yearly is 10 × monthly. The plan buttons are line buttons, so the warm action stays unique.
- **Below 980px:** each row becomes name and price on one line, the description, then the button left-aligned.

#### Indigo band and founder
Band heading and Band Lilac copy left (7fr), founder right (5fr). The portrait is an arch (`arch-portrait`) in indigo, 132px wide at 3:4, photo at `object-position: 50% 22%`, framed by a 2px deep-indigo ring and a 2px half-paper ring; name in Alegreya 700 1.5rem beside it, role and contacts in Band Lilac, contact links white. Below 720px the portrait is 108px. The 36px modrotlač strip follows the band.

#### Checklist
Same pattern as civora.sk with four items; the marker is a 22 x 28px `arch-small` arch, indigo, terracotta for the first item.

### Do's and Don'ts on this surface
- **Do** keep the header free of buttons; the hero IČO button is the first warm thing.
- **Do** draw product frames in HTML with Sheet Line outlines and Rule row dividers, tabular figures and real CRZ rows, with a foot note saying what the rows are.
- **Do** keep tab panels stacked in one cell so the sheet never jumps when tabs switch.
- **Don't** make plan buttons terracotta or give the recommended row a filled badge; the recommendation is the cream inset and an outlined pill.
- **Don't** light urgency in terracotta inside a sheet; use the Hlina, Krém, plain scale.

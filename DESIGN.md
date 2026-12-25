---
name: Universal History & Learning Timeline
description: History as an Isotype wall chart; six domain rows of flat pictograms, each event standing at its true moment.
colors:
  bg: "#EEF1F5"
  surface: "#FFFFFF"
  surface-2: "#F6F7F9"
  ink: "#16181D"
  ink-2: "#4D5463"
  ink-3: "#646B79"
  line: "#DDE2E9"
  line-2: "#EBEEF2"
  focus: "#2456E8"
  science: "#2C64E3"
  languages: "#13955F"
  geography: "#B97C0A"
  wars: "#E0422F"
  art: "#D0428F"
  philosophy: "#7653D6"
  ok: "#13955F"
  warn: "#B86E00"
  bad: "#D93A2B"
  night: "#0D1430"
  scrim: "rgba(16, 19, 26, 0.38)"
  bg-dark: "#0D1015"
  surface-dark: "#161A21"
  surface-2-dark: "#1C212A"
  ink-dark: "#EEF1F6"
  ink-2-dark: "#B0B8C6"
  ink-3-dark: "#8E97A7"
  line-dark: "#2B313C"
  line-2-dark: "#222833"
  focus-dark: "#8DB0FF"
  science-dark: "#6F9BFF"
  languages-dark: "#3DC48B"
  geography-dark: "#E2AE3F"
  wars-dark: "#FF6D5B"
  art-dark: "#F06DB0"
  philosophy-dark: "#A68CFF"
  ok-dark: "#3DC48B"
  warn-dark: "#E9A23B"
  bad-dark: "#FF6D5B"
  night-dark: "#0A0F24"
  scrim-dark: "rgba(0, 0, 0, 0.55)"
typography:
  display:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.015em"
    fontFeature: '"tnum" 1'
  headline:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "20px"
    fontWeight: 700
    fontFeature: '"tnum" 1'
  title:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.25
    fontFeature: '"tnum" 1'
  body:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: '"tnum" 1'
  prose:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: '"tnum" 1'
  action:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "16px"
    fontWeight: 500
    fontFeature: '"tnum" 1'
  label:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "14px"
    fontWeight: 500
    fontFeature: '"tnum" 1'
  small:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "14px"
    fontWeight: 400
    fontFeature: '"tnum" 1'
  tile:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.005em"
    fontFeature: '"tnum" 1'
  caption:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.3
    fontFeature: '"tnum" 1'
  plate:
    fontFamily: "Jost, Futura, 'Century Gothic', 'Avenir Next', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.09em"
    fontFeature: '"tnum" 1'
rounded:
  s: "8px"
  m: "12px"
  l: "20px"
  pill: "999px"
  circle: "50%"
spacing:
  hair: "2px"
  chip-gap: "6px"
  control-gap: "8px"
  toolbar-gap: "12px"
  gutter-narrow: "14px"
  gutter: "20px"
  section: "28px"
  lane: "48px"
  key-column: "170px"
  key-column-narrow: "76px"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "color-mix(in oklab, #16181D 86%, #FFFFFF)"
    textColor: "{colors.surface}"
  button-pressed:
    backgroundColor: "color-mix(in oklab, #7653D6 14%, #FFFFFF)"
    textColor: "{colors.ink}"
  button-small:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "34px"
  button-icon:
    rounded: "{rounded.pill}"
    size: "40px"
  badge:
    backgroundColor: "{colors.bad}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 7px"
    height: "24px"
  search-input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 44px 0 42px"
    height: "42px"
  search-input-focus:
    backgroundColor: "{colors.surface}"
  field:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.m}"
    padding: "0 14px"
    height: "44px"
  segmented:
    backgroundColor: "{colors.line-2}"
    rounded: "{rounded.pill}"
    padding: "3px"
  segmented-option:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "34px"
  segmented-option-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "34px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  era-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "32px"
  era-chip-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  tag-domain:
    backgroundColor: "color-mix(in oklab, #2C64E3 12%, #FFFFFF)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px 0 6px"
    height: "30px"
  tag-plain:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "30px"
  link-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.pill}"
    padding: "4px 14px 4px 4px"
    height: "44px"
  row-key:
    backgroundColor: "color-mix(in oklab, #FFFFFF 90%, transparent)"
    textColor: "{colors.ink}"
    typography: "{typography.plate}"
    rounded: "{rounded.pill}"
    padding: "0 12px 0 4px"
    height: "32px"
  pictogram-tile:
    textColor: "{colors.ink}"
    typography: "{typography.tile}"
    rounded: "{rounded.pill}"
    padding: "2px 10px 2px 2px"
    height: "44px"
    size: "40px"
  pictogram-tile-hover:
    backgroundColor: "{colors.surface}"
  tally:
    textColor: "{colors.science}"
    rounded: "{rounded.pill}"
    padding: "0 7px"
    height: "26px"
  count-symbol:
    textColor: "{colors.wars}"
    size: "30px"
  chart-plate:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.l}"
  sheet:
    backgroundColor: "{colors.surface}"
    width: "min(760px, 100vw)"
  hero-domain:
    backgroundColor: "color-mix(in oklab, #2C64E3 13%, #FFFFFF)"
    rounded: "{rounded.l}"
  rate-panel:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.l}"
    padding: "18px"
  grade-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.m}"
    padding: "10px 14px"
    height: "64px"
  menu:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.m}"
    padding: "6px"
  modal:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.l}"
    width: "min(720px, calc(100vw - 32px))"
  tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.s}"
    padding: "8px 12px"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "12px 18px"
---

# Design System: Universal History & Learning Timeline

## Overview

**Creative North Star: "The Isotype Wall Chart"**

History is drawn as a classroom wall chart in the Isotype tradition. Six horizontal rows, one per domain, each belong to a saturated ink, and every event stands in its row as a flat, friendly pictogram at its true moment. The eye reads time left to right and subject top to bottom, then counts, compares and recalls. Quantities are never bars or big numerals; they are repeated symbols, so a crowded century becomes a row of dots and nine million soldiers become nine helmets.

The material is crisp chart white laid on a cool blue-grey ground, with soft shadows only where something lifts or floats. One geometric face, Jost, letters everything from the 28px event title down to the tracked capitals on the chart plate. Density is that of a printed plate: up to five lanes of 40px pictograms per row, captions that step around each other, a frozen key column on the left and a whole-history mini chart underneath. The controls around the plate are quiet white pills with ink-black selection, so the six inks stay the loudest thing on screen.

Motion follows the LottieFiles motion-design skill the user asked for: Playful for pictograms, feedback and celebrations (a mild overshoot, pictograms that bob, sway and twinkle once touched), Corporate smoothness for navigation (pans, zooms, menus, panels). Opening an event is a portal aperture: a circle irises open from the pictogram into the detail sheet while the pictogram flies up to land as the hero. The world refuses the starfield scroller, the parchment strip, the pastel SaaS card list and the old library card catalogue.

**Key Characteristics:**
- Six domain rows, each a pale band of its own ink, read against one time axis (logarithmic or linear).
- Every event has its own pictogram, drawn on a 48-unit grid in four tones of its domain ink.
- Counts are repeated symbols: tallies of dots and "10" tokens, rows of unit symbols, a dotted mini chart.
- Chart-white plates on a cool ground; shadows only for lift and float.
- One typeface, tabular numerals, tracked capitals reserved for plate lettering.
- Pill controls with ink-black selection; the domain inks colour marks, never words.
- Still at rest, playful on contact, smooth in navigation; reduced motion strips the decoration.

### Named Rules
**The Arrivals Overshoot Rule.** `--e-pop` (`cubic-bezier(.3,1.35,.6,1)`, a mild overshoot) is reserved for things arriving, answering a touch or being celebrated: tiles popping in, tally marks counting up, the peek, the hero pictogram, the reveal flip, the toast, presses, the hover lift and the toggle knob. Navigation moves on `--e-out` (`cubic-bezier(.2,0,0,1)`) or `--e-io` (`cubic-bezier(.65,0,.35,1)`); exits leave on `--e-in` (`cubic-bezier(.3,0,1,1)`). Nothing that navigates bounces.

**The Still At Rest Rule.** Pictogram idle motion exists only on contact: a part names its animation (`--an`) and nothing plays at rest, so a still tile and print show the drawing as drawn, and leaving puts it back. It plays on the tile that is hovered, focused, pressed or linked, in the hero and the round-complete card, and on the same contact with link chips, peek items, list rows and cards. Every keyframe starts from the drawn pose; delays are positive. Stone, buildings and statues do not bob. Reduced motion removes the idle motion entirely.

**The Exits Rule.** Anything that opens over content also leaves: dialogs, the menu and the empty note fade out over `--t1` on `--e-in`; the first-visit card and the tour controls drop away over 180ms; the peek shrinks over 140ms. Nothing takes clicks while leaving. A redraw never replays an entrance.

**The Touch Rule.** Hover styles on shared controls apply only where the pointer can hover; presses answer with scale or a tint. Reduced motion also removes delays, coasting and transitions.

## Colors

A neutral chart plate (cool ground, chart white, ink black) carrying six saturated categorical inks; the inks are the only colours with a voice, and ink black is the action colour.

### Primary
- **Chart Ink** (#16181D): the action and selection colour. Fills the primary pill (Review, Reveal, Start review), selected chips, the current era chip, tooltips, toasts, the today marker and the mini-chart window outline; sets all primary text. Text reversed out of it is chart white.

### Secondary
The six domain inks: categorical, equal in weight, one per row.
- **Science Blue** (#2C64E3): Science & Tech.
- **Language Green** (#13955F): Languages & Literature.
- **Geography Ochre** (#B97C0A): Geography & Climate.
- **Wars Red** (#E0422F): Wars & Revolts.
- **Art Magenta** (#D0428F): Architecture & Art.
- **Ideas Violet** (#7653D6): Philosophy & Religion, and the study-mode accent (see The Study Violet Rule).

### Tertiary
Signals, kept apart from the inks.
- **Focus Blue** (#2456E8): focus outlines, focused field borders and their halo, the file-drop border.
- **Mastered Green** (#13955F): mastered marks and grade, the checked dot in menus, the round-complete card and its burst. Shares its value with Language Green.
- **Review Amber** (#B86E00): review-soon marks and grade; the "close" guess result.
- **Difficult Red** (#D93A2B): difficult and due marks, the due badge, destructive menu items, the wrong-guess result.

### Neutral
- **Cool Ground** (#EEF1F5): the page itself; the chart and mini chart sit on it as white plates.
- **Chart White** (#FFFFFF): plates, header, rail, sheet, menus, control fills, and the paper cut-outs inside pictograms.
- **Wash** (#F6F7F9): recessed fills: search and text fields, hovered rows, the rate panel, plain tags, keyword pills.
- **Ink Soft** (#4D5463): secondary text: resting era chips and segments, the sheet's date line, link buttons, prompts.
- **Ink Quiet** (#646B79): tertiary text: counts, asides, placeholders, the status line, era names on the canvas (5.4:1 on white).
- **Rule** (#DDE2E9): 1px control borders, header and rail rules, the key-column rule, era boundaries, empty count slots, the resting toggle track.
- **Faint Rule** (#EBEEF2): segmented tracks, facet dividers, the sheet bar's rule, the progress track.
- **Night** (#0D1430): the sky of the space habitat behind cosmic heroes.
- **Scrim** (rgba(16, 19, 26, 0.38)): behind the sheet, modals and the mobile filter drawer.

### Dark Theme
Every token has a `-dark` counterpart, applied by `data-theme="dark"` or the system preference. The ground goes near-black (#0D1015) under charcoal plates (#161A21); the inks are lifted to lighter versions (Science #6F9BFF, Ochre #E2AE3F) that hold 6.2 to 8.6:1 on the plate; row bands thicken from 9% to 11%; pictogram shade mixes 62% with black instead of 68%, and the light tone mixes 45% of the ink into the plate instead of 32%. Text reversed out of an ink becomes the dark plate colour, not white.

### Named Rules
**The Ink Owns Its Row Rule.** Each domain ink belongs to one subject and appears wherever that subject does, in fixed doses: 7% for a link-chip hover wash, 9% for the row band (11% dark), 12% for tags and the rail's glyph tiles, 13% for the hero field, 14% for a hovered tally, 30% for duration spans, full strength for pictograms, tally marks, count symbols, the domain toggle, threads and the active-tile ring. A thread is drawn in the ink of the row it lands in.

**The Marks, Not Words Rule.** Domain inks colour marks, never running text. Row keys put the ink on the glyph and set the word in Chart Ink. In the light theme ochre (3.5:1) and green (3.8:1) would fail as text anyway.

**The Study Violet Rule.** Study state is the one borrower of a domain ink: the pressed Study button (14% violet tint, violet border), the study bar (12% tint, 35% border), its checkboxes, the review progress bar and the "Clue" pill (16%). Celebration bursts are the only place all six inks appear together.

## Typography

**Display Font:** Jost (with Futura, Century Gothic, Avenir Next, then the system sans)
**Body Font:** Jost (same stack)
**Label/Mono Font:** Jost for labels; the system monospace appears only in the JSON sample inside Help.

**Character:** A Futura revival: geometric, round-shouldered and friendly, the kind of face Isotype charts were lettered in. Bold weights carry titles and captions; the regular weight keeps long reading calm.

### Hierarchy
- **Display** (700, 28px, 1.12, -0.015em, balanced wrapping): the event title in the detail sheet and the round-complete heading; 26px under 560px.
- **Headline** (700, 20px): section heads in the sheet, the rail's "Filters", list-view era heads, modal titles. A Small aside in Ink Quiet often sits on the same baseline ("Why it mattered · historical trajectory"). The wordmark uses this size and weight at 1.1 line height and -0.01em.
- **Title** (600, 16px, 1.25): list-row titles, facet heads, the rating question, grade names, the review-session label.
- **Body** (400, 16px, 1.5): the interface default.
- **Prose** (400, 16px, 1.6; 1.65 in sheet sections): summary, clue and "why it mattered", capped at 62 to 66ch.
- **Action** (500, 16px): button labels, menu items, search text, the date line under the sheet title.
- **Label** (500, 14px): chips, era chips, segmented options, tags, small buttons, tooltips.
- **Small** (400, 14px): counts, asides, the status line, the readout, sub-labels; usually Ink Quiet.
- **Tile** (600, 14px, 1.1, -0.005em): pictogram captions on the chart, up to two lines within 124px; peek and link-chip titles share the weight.
- **Caption** (400, 12px, 1.3): dates under captions and in the peek, save notices. Under-captions on the chart use 600; axis and mini-chart labels use 500.
- **Plate** (600, 12px, 0.09em, uppercase): row keys (SCIENCE, LANGUAGE, GEOGRAPHY, WARS, ART, IDEAS). Era names painted across the top of the chart use the same weight and size at 1.4px tracking.

The ramp is compact (12, 14, 16, 20, 28, plus 18px for the zoom − and + glyphs) across weights 400 to 700.

### Named Rules
**The One Face Rule.** Jost sets everything: wordmark, titles, captions, axis labels and canvas lettering. Variety comes from weight (400 to 700) and size, never from a second family. The only other face is the system monospace inside the JSON code sample.

**The Plate Lettering Rule.** Tracked capitals belong to the chart plate only: row keys and era names. Buttons, headings, chips and labels stay in sentence case.

**The Tabular Numerals Rule.** The body sets tabular numerals for the whole app, so years, counts, ranges and axis labels align in columns. Don't switch a role to proportional figures.

## Layout

The app is a full-height shell that never scrolls as a page: a header, then a filter rail beside a stage. The rail, the list view and the sheet scroll inside themselves.

- **Header:** three columns (brand, search centred at up to 560px, actions), 10px 20px padding, 20px gaps, a 1px Rule underneath.
- **Rail:** a 300px column (268px under 1180px), 18px padding, facets separated by a Faint Rule and 18px.
- **Stage, top to bottom:** a toolbar (segmented zoom presets, scale switch, readout, zoom buttons, view switch) that scrolls sideways without a scrollbar; the study bar when study mode is on; a row of era chips with a 44px fade at its right edge; the chart plate filling the remaining height with 20px side margins; the 64px mini chart 10px below it; a 40px status line.
- **Chart geometry:** visible rows share the plate height equally. Each row stacks up to five 48px lanes (a 40px pictogram plus 8px), and its bottom 30px is kept free for tallies. Tiles begin 170px from the left edge (76px under 560px) and the key-column rule sits 24px left of that; the right padding is 56px (40px). The axis band runs along the bottom with labels 24px under its rule.
- **Caption placement:** a caption sits right of its pictogram, flips to the left when the right is taken, drops under the pictogram in 12px type on the bottom lane when there is room, or is left off and the pictogram stands bare. Wider-scope events (cosmic, then planetary, global, down to local) claim caption space first.
- **Detail sheet:** docked right at full height, min(760px, 100vw) wide; a bar with 12px 18px padding; a scrolling body with 20px 24px 56px padding (14px under 560px); sections 28px apart.
- **Rhythm:** the CSS has no spacing tokens; the recurring steps are 2, 4, 6, 8, 12, 14, 18, 20, 24 and 28px (the frontmatter names the structural ones). Gutters are 20px, tightening to 14px for the toolbar and 12px around the plates under 900px.
- **Under 1180px:** the wordmark's subtitle and the long "Load custom JSON" label drop; the rail narrows to 268px.
- **Under 900px:** the rail becomes an off-canvas drawer (min(340px, 88vw)) opened by a Filters button with a count pip; search moves to its own row; the readout, import button and keyboard hints hide; "In numbers" rows stack; list rows collapse to pictogram, title and date.
- **Under 560px:** pictograms shrink to 36px; the header becomes a two-row grid (brand, Study, Review, More; then Filters and search) with icon-only Study and Review; row keys keep only their glyph; grade buttons stack; the hero scene drops to 180px.

### Named Rules
**The Frozen Key Rule.** Row keys live in a frozen column left of a 1px Rule; tiles, tallies, era washes and threads are clipped to the right of it, so panning never slides content under a key.

**The No Collision Rule.** Nothing on the plate overlaps. A caption flips, drops under or disappears; a pictogram with no free lane joins its row's tally; neighbouring tallies merge until a clear 12 to 14px gap remains, because two counts that touch read as one.

## Elevation & Depth

A hybrid of tonal layering and two soft, cool shadows. There are three levels: the cool ground; chart-white plates resting on it with a soft shadow (the chart, the mini chart); and floating layers above everything (menus, search suggestions, the peek, the empty-state note, the sheet, modals, the toast, the mobile drawer) with a long, low shadow. Inside the plate, depth is tonal: ink bands, a 2.8% ink wash on alternate era columns (3.5% dark), and row keys on 90% white. Controls are flat with 1px Rules; only the selected segment carries a small thumb shadow.

### Shadow Vocabulary
- **Plate** (`box-shadow: 0 1px 2px rgba(22,24,29,.06), 0 10px 24px -14px rgba(22,24,29,.28)`): the chart and mini chart, a hovered or active tile, an open tally. Dark: `0 1px 2px rgba(0,0,0,.4), 0 12px 28px -14px rgba(0,0,0,.8)`.
- **Float** (`box-shadow: 0 2px 6px rgba(22,24,29,.08), 0 28px 60px -24px rgba(22,24,29,.45)`): menus, suggestions, peek, note, sheet, modals, toast, drawer. Dark: `0 2px 6px rgba(0,0,0,.5), 0 30px 60px -24px rgba(0,0,0,.9)`.
- **Thumb** (`box-shadow: 0 1px 3px rgba(22,24,29,.14)`): the selected option of a segmented control.
- **Knob** (`box-shadow: 0 1px 2px rgba(0,0,0,.25)`): the toggle knob.
- **Ink Ring** (`box-shadow: 0 0 0 2px <row ink>, <Plate>`): the active tile, tiles linked to the hovered one, an open tally.
- **Focus Halo** (`box-shadow: 0 0 0 4px color-mix(in oklab, <Focus Blue> 18%, transparent)`): focused search and text fields.

### Named Rules
**The Ground, Plate, Float Rule.** Three levels only. Plates rest with the Plate shadow; anything that opens over content floats with the Float shadow; nothing sits between. Bands, washes and tints carry every other difference in depth.

**The Lift On Contact Rule.** A tile has no plate at rest. On hover or focus it rises 2px onto its own white pill with the Plate shadow while its pictogram grows to 1.12 and tilts -4°; selection adds the Ink Ring.

## Shapes

Round geometry throughout, matching Jost and the pictograms.

- **Pills (999px)** for standalone controls and tokens: buttons, chips, era chips, segments and their tracks, search, tags, tile hover plates, tallies, row keys, link chips, toasts, badges, the progress bar, toggles. The "10" token inside a tally is a 14px pill.
- **Container steps of 8, 12 and 20px:** 8px for small surfaces (menu items, suggestion rows, tooltips); 12px for panels, fields and multi-line rows (menus, suggestions, peek, study bar, mini chart, guess and note fields, grade buttons, list rows, rail domain rows, masked placeholders); 20px for the big plates (chart, hero, rate panel, modals, empty-state note, drop zone).
- **Circles:** status marks (16px with a 2.5px plate-coloured ring), tally dots (7px), the today marker, thread ends, the aperture.
- **The sheet** is square-edged and full height; only its hero card is rounded. The hero body overlaps the scene by 18px with a 20px top radius, a card slid over a picture.
- **Pictograms:** a 48×48 viewBox with a baseline near 44 and visible overflow; filled shapes, round caps and joins; human figures with a round head, a rounded torso and stroked limbs. Four tones of one ink: the ink itself, a shade (the ink mixed 68% with black), a light tone (32% of the ink in the plate colour), plus Chart Ink details and paper cut-outs. Count symbols are a simpler 24-unit set (person, fish, helmet, book, scroll, tile, square, cloud, mask, page, dinosaur, law) in ink, shade and paper.
- **Canvas strokes:** 1px rules; 1px dashed (2, 5) era boundaries; a 1.5px dashed (4, 4) "now" line in Chart Ink at 28%; 2.5px thread arcs, dashed (3, 5) for "related", ending in a 10px dot; 5px duration spans with round ends.

### Named Rules
**The Pill Rule.** Every standalone control and token is a full pill. Multi-line rows and panels take the 8 or 12px container radius instead. No control has a square corner.

**The 48-Unit Grid Rule.** Every event pictogram is drawn on the 48-unit grid in four tones of its domain ink, with round joins and no outlines around filled shapes. A new pictogram that needs a gradient, a stroke outline or a fifth colour is not on the grid.

**The Dots Count, Hatches Hide Rule.** A row of dots means a count. A hidden title or date is a crosshatch of 45° and -45° lines in the domain ink (40 to 45% opacity), never dots or a solid bar. A section waiting to be revealed is 135° Wash stripes with a dashed Rule border. A dashed outline means empty or droppable.

## Components

### Buttons
Soft white pills that squash slightly under the finger.
- **Shape:** full pill (999px), 40px tall, 16px side padding, 20px icons with an 8px gap.
- **Default:** chart white with a 1px Rule border and Action type. Hover darkens the border to Ink Quiet; press scales to 0.96 over 150ms on `--e-pop`.
- **Primary:** Chart Ink fill with white text (Review, Reveal, Start review); hover mixes 14% white into the ink. Reveal grows to 46px tall with 22px padding.
- **Pressed toggle:** Study mode on wears a 14% Ideas Violet tint with a violet border and Chart Ink text.
- **Small / Icon:** 34px with 12px padding in Label type (Back, Skip, Close); 40×40 for More.
- **Badge:** a 24px pill in Difficult Red with 14px/600 numerals for due counts and the filter pip; at zero it fades to an 18% tint of the current text colour.
- **Link button:** Ink Soft 14px text underlined in Rule colour 4px below; hover turns both to Chart Ink.
- **Key hints:** `kbd` caps, 20px, 1px Rule border thickened to 2px at the bottom, 6px radius, 500 12px Ink Quiet.
- **Focus:** a 2.5px Focus Blue outline offset 2px, everywhere.

### Chips
- **Filter chips:** 34px pills, 12px padding, Label type, white with a Rule border; hover darkens the border; press 0.95; selected chips fill with Chart Ink, white text and the count at 70%. Empty chips go dashed with Ink Quiet text. Place chips lead with a flag or globe; review chips lead with a 10px status dot.
- **Era chips:** 32px pills with 14px padding in Ink Soft; the current era fills with Chart Ink.
- **Segmented controls:** a Faint Rule pill track (3px padding, 2px gaps) holding 34px pill options in Label type and Ink Soft; the selected option becomes a white thumb with Chart Ink text and the Thumb shadow. Used for zoom presets, scale, zoom steps and the Timeline/List switch.
- **Domain tags:** 30px pills with a 20px pictogram, the domain ink at 12% behind Chart Ink text; plain tags (place, scope, era) sit on Wash. Keyword pills are 28px, Wash, Ink Soft.

### Cards / Containers
- **Corner Style:** 20px for plates and the hero, 12px for panels, 8px for small items (see Shapes).
- **Background:** chart white for plates, menus and the sheet; Wash for the rate panel; a 13% ink tint for the hero field.
- **Shadow Strategy:** Plate for resting plates, Float for everything that opens (see Elevation & Depth).
- **Border:** menus and suggestions take a 1px Rule; plates and the sheet have none.
- **Internal Padding:** 18 to 24px for panels and the sheet body, 6px around lists.
- **Menus and suggestions** open 8px below their anchor over 250ms on `--e-out` (fade, 0.96 scale, 4px drop) from the anchor's corner. Items have an 8px radius and Wash on hover; a checked theme option shows an 8px Mastered Green dot; destructive items are Difficult Red.
- **Empty-state note:** a centred 400px card with a 72px Ink Quiet pictogram, a 20px/600 title and a pair of buttons; rises in over 400ms.
- **Modals:** min(720px, 100vw − 32px), header with a Faint Rule, opening over 300ms on `--e-out`.

### Inputs / Fields
- **Style:** Wash fill, 1px Rule border; search is a 42px pill with an 18px magnifier inset 15px and a `/` key hint on the right; the guess field is 44px with a 12px radius; the note field is a textarea of at least 96px with a 12px radius.
- **Focus:** the field turns white with a Focus Blue border and the Focus Halo instead of an outline. Hover darkens the border to Ink Quiet.
- **Feedback:** the guess result is a 12px-radius banner tinted Mastered Green 14%, Review Amber 16% or Difficult Red 13%; it pops in over 360ms, and a wrong guess shakes horizontally over 360ms on `--e-io`. A 12px save notice sits under the note field.
- **Toggle switch:** a 34×20 pill track in Rule grey with a 14px white knob; when on, the track fills with the row's ink and the knob slides 14px over 250ms on `--e-pop`. Off domains dim their name to Ink Quiet and their glyph to 45%.
- **Checkboxes:** native, 18px, accented in Ideas Violet (study bar only).

### Navigation
- **Header:** a white bar over a 1px Rule. The brand mark is three 24×32 pictograms (a big bang in Science Blue, a pyramid in Wars Red, a book in Language Green) before the wordmark in Headline type, with "& Learning Timeline" in Small Ink Quiet beneath. Search sits centred; Study, Review, Load custom JSON and More sit right.
- **Filter rail:** domain rows of 44px (a 34px glyph on a 12% tint tile with a 10px radius, the name, a count, the toggle; an "Only" pill appears on hover), review chips, place chips with disclosure chevrons that rotate over 250ms, and a legend. It updates in place, so switches, chevrons and chips move to their new state. Under 900px it slides in from the left over 400ms on `--e-out` above the Scrim and leaves over 250ms on `--e-in`; a leftward swipe closes it.
- **List view:** era groups with sticky Headline heads; 56px rows of a 44px pictogram, a 140px date column, the title, places and a status mark; Wash on hover; the list keeps its place through a redraw and only rows that join it rise in (30ms stagger, capped at 12).
- **View switch:** the new view fades in over 220ms, sliding 16px from the side its segment sits on.
- **Status line:** Small type in Ink Quiet with Chart Ink figures at 600 and a dot key ("● = 1 event").

### Domain Row and Pictogram Tile
The chart plate itself, painted on a canvas with tiles laid over it as buttons.
- **Row:** a band of the row's ink at 9% across the full width, separated from its neighbours by a 2px chart-white gap. Alternate era columns take a 2.8% Chart Ink wash, era boundaries are dashed Rules, and era names run across the top in Plate capitals in Ink Quiet.
- **Row key:** a 32px pill on 90% white holding a 26px domain glyph in the ink and the Plate word in Chart Ink, frozen left of the key rule.
- **Tile:** a 40px pictogram (36px under 560px) in the row's ink with a Tile caption and a Caption date in Ink Quiet, inside a 44px pill that is transparent at rest. Flipped tiles mirror the layout; under-captions centre beneath the pictogram; bare tiles show the pictogram alone.
- **States:** hover and focus apply The Lift On Contact Rule; hovering a tile draws its threads and fades unrelated tiles to 30%, while linked tiles get the Ink Ring. A 16px status mark sits on the pictogram's shoulder (Mastered Green, Review Amber, or Difficult Red; due marks breathe over 2.4s).
- **Spans and threads:** a duration span is a 5px bar in the ink at 30%, 3px under the pictogram, reaching to the end date. Threads are 2.5px arcs that rise 26 to 90px between linked pictograms, in the ink of the row they land in, with a 10px dot marking the effect.
- **Axis and now:** minor ticks 4px in Ink Quiet, major ticks 8px in Ink Soft with 500 12px labels ("CE" appended when the view also shows BCE years); a 12px Chart Ink dot with a breathing ring marks today, over a dashed "now" line.
- **Motion:** new tiles pop in over 300ms on `--e-pop` (from 0.55 scale and 12px low) with a 22ms stagger capped at 420ms; leaving tiles shrink out over 180ms on `--e-in`; tiles settle to new positions over 360ms on `--e-out`. Pans and zooms ease out exponentially over 560ms, and a log/linear switch morphs over 760ms; an interrupted morph carries on from what is on screen. A released drag coasts and slows (200ms decay) until it stops or is touched. A mouse-wheel notch glides over 180ms, while trackpad and pinch steps follow the fingers directly. A tile pops once per entrance.

### Chart Marks (named rule)
Marks drawn *in* the chart rather than around it (period bars, span bars, tally "10" tokens, compact tallies, "During" chips) are data, not controls: they use small radii (3–5px) so they read as bars rather than pills, and a micro label step (9–13px, 500–700 weight) below the UI ramp. Nothing interactive outside the chart uses these values.

### Categories, Sapiens Lens and Learning Paths
- **Category chips** sit in the rail under small tracked-caps group heads (Science · Discoveries & technology · Society). Each chip carries a 22px neutral pictogram (Ink Quiet, inverted when pressed) so categories never borrow a domain ink: ink colour stays reserved for the six rows.
- **Lenses** sit under a 2×2 tab grid (Sapiens, Nexus, Big History, Silk Roads); selections persist per lens and a small dot marks a tab whose lens is filtering. Big History and Silk Roads number their parts from 1; Sapiens and Nexus start at 0 ("before humans"). Sheet tags use the lens ink: philosophy (Sapiens), science (Nexus), geography (Big History), art (Silk Roads). Sheet tags read "Sapiens · …" and "Nexus · …" with the same ringed numeral.
- **Sapiens lens** is a numbered list (24px ringed numerals, name, one-line date span, count), styled like a table of contents rather than chips, because the periods are ordered.
- **Path cards** use a 40px pictogram on a 12% Ideas Violet tile; the path's sheet note uses the same violet at 9% with a 22% border, chapter names in tracked caps. Violet is the "guidance" accent (it already marks study mode), not a new colour.
- **Link explanations** sit beside each connected-event chip in Body Small, Ink 2; they wrap under the chip below 700px.
- **Sheet tags** for categories (outlined) and the Sapiens period (violet tint with a numbered dot) are buttons that filter the timeline.

### Period Bands
Empires, dynasties and states run as 15px flat bars in a track between the era band and the first domain row, packed into 2–4 lanes by years (so a bar keeps its lane while you zoom). Bars are neutral ink at 9% with a 3px ink rule at the start, so they read as context, never competing with the six domain inks; labels use the short form in 11px Jost and appear only when the bar is wider than 46px. A "PERIODS" key sits in the frozen key column. Place filters swap in that place's own periods. In the detail sheet, "During" chips use the same bar treatment.

### Map
A halftone dot map (Equal Earth projection, three dot grids: 6, 3 and 1.5 units, the finest only for Europe) in Ink at 11%, with countries that have matching events lifted to 27%. Each place gets a 40px round pin (34px on phones) on Chart White with a 2px ring in its leading event's domain ink and that event's pictogram; a Chart Ink count badge sits at the upper right. Pins closer than ~1.1 pin widths merge. Events tied to the whole world or a continent go to a chip tray below the map rather than a misleading pin. Region changes fly the viewBox over 620ms while pins step aside, then pins pop back in with an 18ms stagger. A redraw during a flight lets it finish; outside a flight only places not pinned before pop in.

### Language Switch

A two-option segmented control (EN · RO) sits in the header before the overflow menu, using the same `.seg` track and pressed state as the toolbar segments; the menu repeats it as a radio group, and it is the only path on phones (≤560px). Labels stay in their own language (`lang` attribute). Romanian strings run about 10–20% longer, so toolbar segment suffixes (`.long`) drop below 1320px and the toolbar wraps below 1100px instead of scrolling.

### Tally
The Isotype count for events too close to show one by one.
- **Style:** a 26px pill under the row in the row's ink: one 7px dot per event and a 14px "10" token (700 10px numerals reversed out of the ink) for every ten; at 100 or more, a single numeral token. The numerals belong to the symbol: on light-theme ochre and green they sit near 3.5:1, so the token is never a precedent for text on an ink.
- **States:** hover tints the pill 14% and grows the dots to 1.18; open, it takes the Ink Ring and the peek.
- **Motion:** marks count in over 260ms on `--e-pop` with a 28ms stagger (capped after 12).
- **Peek:** a 300px list of the tallied events (36px pictograms, Tile titles, Caption dates) that grows out of the tally over 260ms on `--e-pop`, its rows rising in with a 30ms stagger; a "Zoom in" link sits in its head when the events are spread apart.

### In Numbers
The sheet's Isotype count: one symbol, one unit.
- **Style:** a 150px label column (a 600 14px label over a Small value) beside rows of 30px symbols with 3px gaps in the domain ink. A partial unit is clipped to its fraction; an uncertain range is the same symbol at 38% opacity; empty slots are Rule grey. A Small caption in Ink Quiet states the unit ("Each helmet = 1 million soldiers") and any caveat.
- **Motion:** symbols pop in over 320ms on `--e-pop`, 12ms apart (capped after 36), after a 260ms pause.

### Portal Aperture and Detail Sheet
- **Opening:** the sheet irises open as a circle growing from 22px at the pictogram's centre to cover the panel over 480ms on `--e-out`, while the scrim fades in over 300ms. The pictogram itself flies from its tile to the hero over 560ms on `cubic-bezier(.5,0,.2,1)`, arcing 70px up and tilting -8° at midflight. Closing reverses the iris over 300ms on `--e-in`, into the event's tile, list row or pin if it is on screen and toward the hero if not; closed while still opening, it turns back from the size it has reached.
- **Moving on:** inside an open sheet the next event's sections slide in 28px over 280ms, 30ms apart with no initial wait, from the right if it is later and the left if earlier (review rounds and paths follow their own order). Progress lines grow from where they were.
- **Hero:** a 13% ink field holding a 210px habitat scene: air (drifting motes), space (a radial glow of the ink into Night with twinkling white stars, and the pictogram's paper turned white), sea (a deepening ink wash with rising bubbles), ice (falling flakes) or ember (rising sparks). The 156px pictogram plays its idle motion; its own entrance is a 640ms `--e-pop` grow-and-untilt (from 0.4 scale and -8°) after a 120ms pause. Motes and idle motion pause while the scene is out of view or under another dialog.
- **Body:** tags, the Display title, the Action date in Ink Soft, Prose summary; then the rating, "In numbers", "Why it mattered", a self-explanation field, connected events as link chips (a 34px pictogram that plays on hover, the border turning to the ink with a 7% wash, press 0.96) and sources. Sections rise in over 360ms, 50ms apart, on first open.
- **Study:** hidden titles and dates become crosshatched bars in the ink; the clue leads with a violet "Clue" pill; Reveal flips the title card shut over 160ms on `--e-in` and open over 300ms on `--e-pop`.

### Recall Rating
- **Style:** a Wash panel with three 64px grade buttons (Difficult, Review soon, Mastered): white, a 12px radius, a 12px dot in the grade colour, the Title-weight name, a Small hint and the number key in the corner.
- **States:** hover tints the 2px border to 50% of the grade colour; the current grade takes the full colour with a 12% tint; disabled until revealed. Rated history follows as 26px pills.
- **Celebration:** Mastered fires a burst of 14 rounded 10px squares flung 62 to 108px over 640ms on `--e-out`, two in three in Mastered Green and every third in a domain ink.

### Tooltip and Toast
- **Tooltip:** a Chart Ink box with white Label text and a regular second line at 75%, 8px radius, at most 260px wide, centred over the tile with a transform; it fades and slides 4px into place over 150ms.
- **Toast:** a Chart Ink pill with white Body text and the Float shadow, centred 52px above the bottom with auto margins (docked bottom right inside the sheet). It rises 16px from 0.94 over 360ms on `--e-pop`, stays 4.2s and drops out over 200ms on `--e-in`. A toast already on screen changes its words in place.

### Named Rules
**The Transform Box Rule.** Tiles, tallies, row keys, the today marker and the tooltip are positioned with `transform`. The individual `scale` property composes after `transform`, so scaling one of those boxes also scales its offset and throws it across the plate. Animate their children (the tile pop, the tally count, the today ring) or use `translate` and opacity only. Boxes placed with left/top or auto margins (the peek, the toast) may scale.

## Do's and Don'ts

### Do:
- **Do** give every event its own pictogram on the 48-unit grid, in its domain ink plus shade, light tone, Chart Ink and paper.
- **Do** show every quantity as repeated symbols: one dot per event with a "10" token per ten in tallies, one symbol per unit in "In numbers", partial units clipped, uncertain units at 38%, empty slots in Rule grey.
- **Do** keep each domain ink in its row and in its doses: 9% band (11% dark), 12% tags, 13% hero, full strength for marks.
- **Do** fill primary and selected states with Chart Ink (#16181D) and reverse their text to the plate colour.
- **Do** keep pictograms still at rest and let them play on hover, on focus, in the hero, in link chips, peek items and list rows.
- **Do** use `--e-pop` for arrivals, presses and celebrations, `--e-out` or `--e-io` for navigation, and `--e-in` for exits.
- **Do** cap staggers (22ms per tile up to 420ms, 28ms per tally mark for the first 12, 12ms per count symbol for the first 36) so a crowded view never queues a long entrance.
- **Do** open events through the portal aperture (480ms iris from the pictogram, 560ms flight to the hero) and close back into the tile.
- **Do** mark focus with a 2.5px Focus Blue outline offset 2px; fields swap the outline for a Focus Blue border and the 4px halo.
- **Do** keep sheet prose at 16px with 1.6 to 1.65 line height and 62 to 66ch.

### Don't:
- **Don't** frame the app as a starfield scroller, a parchment strip, a pastel SaaS card list or a library card catalogue; a night sky belongs only in the hero habitat of cosmic events.
- **Don't** set running text in a domain ink; light-theme ochre (3.5:1) and green (3.8:1) are for marks.
- **Don't** draw a hidden title or date as dots or a solid bar; the card back is a crosshatch in the domain ink, because rows of dots read as a count.
- **Don't** apply the individual `scale` property to a box positioned with `transform`; animate its children instead.
- **Don't** let captions, tiles or tallies overlap; flip the caption, drop it under, go bare, or fold into the tally.
- **Don't** add a second typeface, or tracked capitals anywhere outside the row keys and era names.
- **Don't** use an emoji as an event's graphic; emoji appear only as place markers (flags, globes) in chips and tags.
- **Don't** reverse white text out of a dark-theme ink or the dark alert red; those lifted colours are too light for white (2.8:1 on #FF6D5B).
- **Don't** leave decorative motion running under reduced motion: idle pictograms, habitat motes, breathing marks, the aperture, the flight and bursts all switch off.


## Wikidata import dialog

A standard modal: type, country and year range on one row, then a scrollable checklist. Each row shows year (tabular), title, Wikidata description and flag; rows already in the timeline (matched by source URL) are dimmed, unticked and labelled "already in the timeline". The status line carries progress and errors in plain language; the import button names the count it will add.

## Path note: thinking question and chapter quiz

Under the bridging note, a white inset with a 3px philosophy rule carries the historical-thinking question: a ringed glyph per concept (★ significance, ⌕ evidence, ⇄ continuity, → cause, ◐ perspective, ⚖ ethics), the uppercase concept label, the question at 15px/500, and a link that scrolls to the "Explain it in your own words" box. The last step of a chapter of three or more steps adds a quiet row: "End of chapter…" plus a small button.

## Chronology quiz dialog

A 560px modal. "↑ Earliest" and "↓ Latest" caps labels frame a vertical list of rows (number, 40px pictogram in domain ink, title, ↑/↓ buttons); rows drag on desktop. After checking, rows turn ok/bad tints with ✓/✗, show the date and the correct position, and titles become links to the event. The primary button switches between "Check order" and "New round". Rows slide to their new place over 250ms on `--e-out`; on Check the marks pop in top to bottom, 60ms apart, once.

## Play through time

The camera flies to its start, eases in over 800ms, lingers where events are dense and hurries through gaps, and brakes into today; any other camera move or dialog pauses it. With reduced motion it steps event by event and highlights each stop.

## Learning hub and exercises
- The hub is a modal with a segmented tab list, full screen on phones. One ink-black primary button per tab at most.
- Progress repeats symbols, never bars: the six domain rows against the eras, filled dot = mastered, ring = learning, small grey dot = not started; due counts use dots and the "10" token.
- Exercises share one dialog and one round engine: progress line, event card, answer, explanation, results. Every pointer exercise has a keyboard equivalent.

## Event sheet order
Hero (domains and places, title, date, summary, periods, filing tags), rating if quizzed, why it mattered, numbers, on this scale, connected events, meanwhile elsewhere, explain it yourself, rating if reading, before and after, sources.
- The causal chain is two columns around the event's medallion, joined by 2.5px connectors in the event's ink; below 700px it is one column with a spine.
- Nothing in the sheet may reveal a title or date that study mode hides.

## Phone layout and welcome
- One 44px header row (wordmark, search, Learn, Review, more) and one toolbar row (filters, view, options). Presets, scale, zoom and eras fold behind options, so the chart comes first.
- The first-visit card is a non-modal Float card, skipped for shared links and returning users; it can be reopened from the menu.

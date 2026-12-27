# Product

<!-- impeccable:product-schema 1 -->

> Interview probe returned "user unavailable — work autonomously". Every fact below marked *(inferred)* comes from the original brief alone and should be confirmed.

## Platform

web

## Users

A single self-directed adult learner (the author) studying world history on their own time. They want to move fluidly from cosmic "Big History" down to country- and domain-specific events, and to actually retain what they read rather than skim it. Romania is named explicitly alongside France, China and Egypt, suggesting a personal interest in Romanian/Eastern European history *(inferred)*. Primary device is a laptop/desktop study session, with phone use for quick review *(inferred)*.

## Product Purpose

"Universal History & Learning Timeline": a single-file, offline-capable HTML application that combines an explorable multi-scale timeline (13.8 billion years → individual treaties and revolts) with evidence-based study mechanics. Success means the learner can locate any event in deep time, understand why it mattered and what it connects to, and reliably recall it later.

## Positioning

Most timelines are either reference displays (scroll and read) or flashcard decks (no spatial/temporal context). This product fuses the two: the timeline *is* the study surface. Active recall, spaced repetition, elaborative "why it mattered" prompts and causal links all live on the same events, placed at their true position in time.

## Operating Context

- Opened as a local file in a modern browser (no build step, no server).
- Study sessions: browse an era, toggle Study Mode to quiz, grade events Mastered / Review Soon / Difficult, then later filter to "due for review".
- Content grows over time by importing custom JSON files (potentially thousands of events).

## Capabilities and Constraints

- Single self-contained HTML file, assembled from `src/` by `build.mjs`; HTML5 + CSS + vanilla JS; CDN libraries allowed only if they cannot break (prefer zero dependencies).
- Must render 13.8 Gyr span with log/linear switching without lag.
- Multi-tag filtering: domain (Science & Tech, Languages & Literature, Geography & Climate, Wars & Revolts, Architecture & Art, Philosophy & Religion), geography (Global/Cosmic, continent, country), era, scale; keyword search; era quick-jump.
- Seed dataset of 621 events, 79 periods, and 7 learning paths, each event with sources (Britannica, NASA, Smithsonian, Wikipedia, etc.), "why it mattered", and connected events.
- Learning progress persisted in `localStorage`; Load Custom JSON import that appends/merges.
- Dark and light themes; responsive; smooth animation.
- Categories (topics) cut across the six domain rows: science (biology, chemistry, physics, astronomy, medicine, mathematics, Earth & climate, human evolution), discoveries & technology (scientific discoveries, inventions, computing & AI, spaceflight) and society (money & trade, empires & states, religion, exploration, farming, writing, rights, arts). Every event carries 1–4; imports without them get a best guess.
- A "Sapiens lens" groups events by the periods of Yuval Noah Harari's *Sapiens: A Brief History of Humankind* (before humans, human species, Cognitive, Agricultural, unification of humankind, Scientific). The catalogue was checked against the book's milestones; notes are original summaries, never quotations.
- A second book lens, "Nexus · Homo Deus", groups events by the stages of information networks in Harari's later books (before humans, stories, documents, print, mass media, inorganic networks), with its own events (Library of Alexandria, telegraph, Turing test, AlphaGo, Snowden…). The rail switches between lenses with tabs.
- Every connection between events explains why the two are linked (English and Romanian). Seven guided learning paths (the Sapiens story, the history of science, Homo Deus/Nexus, Big History, the Silk Roads, Romania, the struggle for rights) step through linked events with bridging notes. Every step also asks one historical-thinking question built on Peter Seixas's six concepts (significance, evidence, continuity and change, cause and consequence, perspective, ethics), and each chapter ends with a chronology quiz.
- Four switchable lenses: Sapiens, Nexus · Homo Deus, Big History (David Christian's 8 thresholds, by date) and Silk Roads (membership-based, inspired by Peter Frankopan; imports can join it with "lenses": ["silk"]).
- Spaced repetition uses FSRS-5 with the published default weights and 90% target retention (Difficult = Again, Review soon = Good, Mastered = Easy); each grade button previews when the card returns. Older progress is migrated from its stored interval.
- The learning hub (Learn button or E) has four tabs. Today plans about ten minutes: due reviews, then a few new events to read and rate (3, 5 or 10 a day), then one exercise. Practise offers the exercises on everything, the current filters, one era or recent mistakes. Progress shows what is mastered, learning or not started by era and domain, a retention estimate, a 7-day forecast and the hardest events. Paths resume at the furthest step.
- Five exercises: place it on the timeline, cause and effect, where did it happen, name it from the clue, and put them in order. Feedback explains; missed events join spaced repetition only when the learner asks.
- An event's sheet shows its causes and effects as a chain, what was happening elsewhere at the same time, the events before and after, and for deep time / human history where it falls on a one-day scale and generation count.
- Two calendar modes: Standard (BCE / CE) and Human Era (+10,000, where 10,000 BCE is year 0 HE).
- "Play through time" tour pans across history at selectable speed with Space to pause and Escape to stop (reduced-motion safe).
- First-visit Welcome card offers quick starting points and can be reopened from the ⋯ menu.
- Print stylesheets cover event sheets, chronological list, and map view; forced-colors mode keeps focus rings and marks legible.
- Search understands years, centuries, several words, Romanian without diacritics and small typos.
- A backup (events, progress, notes, activity, paths) can be saved and merged on another device.
- A chronology quiz (put five events in order; dates revealed after checking) is available from the ⋯ menu, at the end of path chapters and after review sessions. Events are picked so their spans don't overlap and the gap is meaningful for their age.
- Romanian history is covered from Burebista to the 1977 earthquake, and the period bands include the Hamangia, Cucuteni–Trypillia and Gumelnița cultures, Burebista's Dacia, Roman Moesia, Scythia Minor, the First Bulgarian Empire, Byzantine Paristrion, the Voivodeship of Transylvania, the Phanariote era and the Organic Regulation regime; they split the Kingdom of Romania (Old Kingdom, Greater Romania, war years) and add Bessarabia and Habsburg Bukovina. World periods include Sumer, the Hittites, Assyria, Carthage, Parthia, the Sasanians, the Delhi Sultanate, Joseon, the British Empire and the Zulu Kingdom.
- "Import from Wikidata" (⋯ menu) queries the public Wikidata SPARQL endpoint for battles, sieges, treaties, revolutions, rebellions, expeditions, earthquakes, eruptions and epidemics, by country and years, and imports the ticked results as ordinary custom events (with English/Romanian Wikipedia links). It is the only feature that needs a network; everything else stays offline.
- Three views of the same filtered events: timeline (with period bands for empires, dynasties and states), chronological list, and a dot map of where they happened.
- The address bar is always a shareable link to the current view (event, time window, layout, filters, search, language, map region).
- Fully offline by default: the Jost typeface is embedded; no automatic network requests (the only network call is the opt-in "Import from Wikidata…" search above).
- Must stay responsive with thousands of imported events (tested with 5,000: 60 fps pan/zoom, list rows page in as you scroll).
- Bilingual: English and Romanian for the interface and every built-in event (`i18n.ro` on each event; imports may carry their own). The language follows the browser until the user picks one with the EN/RO switch, then persists. Romanian dates use î.Hr./d.Hr. and decimal commas.

## Brand Commitments

User-stated, binding (October 2026 redesign request):

- The interface must feel **modern and friendly**, a drastic departure from the earlier retro card-catalog look.
- **Motion is part of the product**: purposeful animation following the LottieFiles motion-design skill (`~/.agents/skills/motion-design`), with a reduced-motion alternative.
- **Every event has its own graphic**, richer than an emoji.
- The catalog keeps **growing**: breadth across continents, deep time and Romania matters.

## Evidence on Hand

No existing content, data, or assets. Seed events and their source links are authored from well-established historical/scientific consensus; dates for deep-time events are approximations and must be labeled as such. No testimonials, user counts, or external claims exist and none may be fabricated.

## Product Principles

1. Time is the spine: every event is placed at its true position, and scale changes are explicit, never hidden.
2. Retrieval over re-reading: the default study path asks before it tells.
3. Every fact is traceable: each event cites sources the learner can open.
4. Connections over isolated facts: causes and consequences are first-class, clickable links.
5. Open-ended data: the schema and import path must welcome thousands of new events without code changes.

## Accessibility & Inclusion

No specific requirement given. Default to WCAG AA contrast, full keyboard operation, visible focus, and reduced-motion support *(inferred)*.

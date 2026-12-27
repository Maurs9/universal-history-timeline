/* pictograms for the global expansion events in data/events/71-global-expansion.json */
Object.assign(PG, {
  /* ---------- Africa ---------- */
  // Narmer Palette: shield-shaped palette, the king in the White Crown smiting, two serpopard necks and the circular well between them
  'narmer-palette': () => P('M24 2.4C33 2.4 40.8 6.4 42.6 13.2C44.6 23 42.4 35.2 35.6 41.4C32 44.2 16 44.2 12.4 41.4C5.6 35.2 3.4 23 5.4 13.2C7.2 6.4 15 2.4 24 2.4Z', 'l')
    + L('M16.4 22.4C12.6 17.2 12.8 11.2 16.8 7.2', 3.2, 's') + L('M31.6 22.4C35.4 17.2 35.2 11.2 31.2 7.2', 3.2, 's')
    + C(16.6, 6.2, 4.2, 's') + C(31.4, 6.2, 4.2, 's')
    + P('M13.4 3.6L15.4 0.8 17.8 3.8Z', 's') + P('M28.2 3.8L30.6 0.8 32.6 3.6Z', 's')
    + C(16.6, 6.2, 1.4, 'w') + C(31.4, 6.2, 1.4, 'w')
    + C(24, 14.2, 5.2, 'w') + O(24, 14.2, 5.2, 1.4, 's')
    + fig(16.6, 20.2, 21.2, { r: 'up' }) + L('M21.2 26.6L29.2 16.8', 2.2, 'k') + P('M27.8 15.6L31.6 12.6 32.4 17.6Z', 'k')
    + P('M28.4 36.4L32 32.6 34.2 36.4 38.2 35.2 35.4 39 39.2 40.8 34.4 40.4 32.6 43.6 31.8 40.2 28.4 40.2Z', 's')
    + R(12, 43.4, 24, 1.6, .8, 'k'),
  // Carthage's circular military harbour: the round basin, the island arsenal and a Phoenician galley
  'carthage-harbour': () => C(24, 23, 19.4, 'l') + O(24, 23, 19.4, 2.6) + C(24, 23, 13.2, 'w') + C(24, 23.6, 6.4, 's')
    + R(21.6, 16.4, 4.8, 6.4, 1) + P('M20.4 16.4L24 12.8 27.6 16.4Z', 's')
    + G('a-rock', P('M7 32H22L20 36.4H9Z', 'k') + P('M10 32L14.5 25.2 19 32Z', 's'))
    + G('a-wave', L('M28 33Q31 31 34 33T40 33', 1.6) + L('M28 37Q31 35 34 37T40 37', 1.6))
    + R(4, 44.4, 40, 1.6, .8, 'l'),
  // Bantu expansion: farmers carrying iron hoe and spear, a clay pot, walking south and east
  'bantu-migration': () => G('a-walk', fig(13, 14, 28, { stride: 1 }) + fig(26, 17, 25, { stride: 1, c: 's' })) + L('M33 12V40', 1.6, 'k') + P('M33 12L31.4 16H34.6Z', 'k') + L('M8 20L17 27', 1.6, 'k') + P('M5 18L9 17 10 21 6 22Z', 's') + P('M35 31C35 27 43 27 43 31C43 37 41 40 39 40C37 40 35 37 35 31Z', 'l') + E(39, 30, 4, 1.4, 's') + G('a-bob', L('M36 8L44 8M41 5L44 8 41 11', 1.6)) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Ghana (Wagadu): gold dust and nuggets weighed against goods, under the royal canopy
  'wagadu-gold': () => P('M8 12Q24 2 40 12L38 15H10Z', 's') + L('M10 15V40M38 15V40', 1.6, 's') + L('M24 10V18', 1.4, 'k') + L('M12 18H36', 2, 'k') + L('M14 18L11 27M14 18L17 27M34 18L31 27M34 18L37 27', 1, 'k') + P('M9 27H19L17 30H11Z') + P('M29 27H39L37 30H31Z') + C(12.5, 26, 1.6) + C(15.5, 25.6, 1.4, 's') + G('a-bob', R(31, 22.5, 6, 4, .8, 'l')) + P('M20 40L22 35 26 34 28 37 27 40Z') + C(31, 39, 1.6, 's') + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Mapungubwe: the gold-foil rhinoceros figurine on its hilltop capital
  'golden-rhino': () => P('M4 42L14 32H34L44 42Z', 'l') + E(19.5, 26.4, 14.2, 9) + P('M31.4 21.6C35.6 19.2 40.4 19.4 43.6 22.2L44.6 26.4C42.2 28.4 37.6 28.8 33.6 27.2Z') + P('M40.6 20.4L45.4 6.6 42.8 21.6Z', 's') + P('M37.2 20.6L38.8 13.6 39.4 21.2Z', 's') + P('M34.6 18.4L32.4 13.6 37.2 17.2Z') + L('M9.6 33.2V42.4M16.2 34.2V43M25.6 34.2V43M32.4 33.2V42.4', 3) + C(40.4, 22.4, 1.15, 'w') + E(18.4, 24.4, 5.6, 1.6, 's') + G('a-tw', P(star(8, 12, 4, 3.6, 1.2), 's')) + R(4, 42.6, 40, 1.6, .8, 'k'),
  // Tondibi 1591: the Moroccan arquebus, its long barrel on a rest, smoke puff
  'tondibi-arquebus': () => fig(11, 12, 30, { c: 's', r: 'fwd' }) + T('rotate(-14 26 20)', R(12, 18, 30, 2.8, 1) + P('M8 17H14V25L8 26Z', 'k') + R(20, 20.8, 2.6, 4, .6, 'k')) + L('M36 24L33 42M36 24L40 42', 1.6, 'k') + G('a-rise', C(44, 10, 2.6, 'l') + C(40, 6, 2, 'l')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Dutch Cape station 1652: the five-bastioned Castle of Good Hope with the Company flag, Table Mountain behind
  'cape-refreshment-fort': () => P('M26 24L34 10H44L48 24Z', 'l') + P('M4 26L8 20H14L16 26 22 20H28L30 26 36 20H42L44 26V40H4Z') + [8, 16, 24, 32, 40].map(x => R(x - 1.5, 23, 3, 3, .3, 's')).join('') + R(21, 31, 6, 9, 1, 'w') + L('M24 20V6', 1.6, 'k') + G('a-flag', P('M24 6H34V12H24Z', 's') + R(24, 8, 10, 2, 0, 'w')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Congo Free State: a rubber vine tapped, latex dripping into a cup beside a cut hand (a record of the atrocities)
  'congo-rubber-vine': () => R(6, 4, 10, 38, 2.2) + L('M7.4 14L15 20M7.4 24L15 30', 1.6, 'w')
    + E(24, 8.4, 7, 3, 's', -28) + E(35, 6.4, 6, 2.6, 's', 18)
    + G('a-drop', E(18.4, 24.4, 1.5, 2.6) + E(18.4, 33.4, 1.3, 2.2, 's')) + P('M15.2 36.4H22.4L21.2 41.4H16.2Z', 's')
    + P('M30 22A1.7 1.7 0 0 1 33.4 22V29 17.6A1.7 1.7 0 0 1 36.8 17.6V29 18.6A1.7 1.7 0 0 1 40.2 18.6V29 22.4A1.7 1.7 0 0 1 43.6 22.4V33.4C43.6 38.6 40.8 41.6 37 41.6C33.2 41.6 31.4 39.4 29.8 37.2L26.6 34A1.8 1.8 0 0 1 29.2 31.6L31 33.4Z')
    + R(4, 42.6, 40, 1.8, .9, 'k'),
  // Maji Maji 1905: the sacred water said to turn bullets to water, poured from a gourd, with millet stalks
  'maji-water': () => P('M12 16H26L25 20C30 22 31 30 28 36C26 40 14 40 12 36C9 30 10 22 13 20Z') + E(19, 16, 7, 2, 's') + R(17, 9, 4, 7, 1, 's') + T('rotate(38 22 20)', P('M30 14H42L41 18C45 20 45 27 42 31C40 34 32 34 30 31C27 27 27 20 31 18Z', 'l') + E(36, 14, 6, 1.8, 's')) + G('a-drop', E(29, 27, 1.5, 2.4) + E(32, 34, 1.3, 2)) + P('M40 41C38 36 40 30 43 27C45 31 46 37 44 41Z', 's') + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Algerian War: the FLN flag, green and white halves with a crescent and star
  'algiers-crescent-flag': () => L('M8 4V44', 2.2, 'k') + G('a-flag', R(8, 7, 34, 22, 1, 'l') + R(8, 7, 17, 22, 1) + C(26, 18, 6.5, 's') + C(28.2, 17, 5.4, 'l') + P(star(31, 18, 5, 3.2, 1.3), 's')) + R(4, 44.4, 10, 1.6, .8, 'l'),

  /* ---------- Asia ---------- */
  // Persepolis: the Apadana terrace, its tall columns and the stairway with tribute reliefs
  'persepolis-terrace': () => R(4, 36, 40, 5, .6, 's') + P('M4 41H20V38H24V36', 'l') + [8, 16, 24, 32, 40].map(x => R(x - 1.3, 14, 2.6, 22, .3) + P('M' + (x - 3) + ' 14V11H' + (x - 1) + 'V9H' + (x + 1) + 'V11H' + (x + 3) + 'V14Z', 's')).join('') + R(5, 32, 38, 1.6, .4, 'l') + [10, 14, 17.5].map((x, i) => R(x, 38 + i * 0, 2.2, 3, .4, 'w')).join('') + G('a-tw', C(24, 6, 1.4, 'k')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // the Lion Capital of Ashoka's dynasty: lions back to back above the wheel
  'maurya-lion': () => P(star(10, 17.6, 12, 10, 8)) + P(star(38, 17.6, 12, 10, 8)) + R(7, 20, 34, 13) + C(7.6, 18, 4.8, 'l') + C(40.4, 18, 4.8, 'l') + C(6, 16.8, 1.3, 'k') + C(42, 16.8, 1.3, 'k') + R(15, 20, 18, 13, 0, 's') + P(star(24, 15.6, 12, 13, 10.4), 's') + C(24, 16.6, 7.6, 'l') + C(21, 14.6, 1.5, 'k') + C(27, 14.6, 1.5, 'k') + P('M21.8 18H26.2L24 20.6Z', 'k') + R(4, 32.4, 40, 9.4, 1.4) + C(24, 37, 3.8, 'w') + L(spokes(24, 37, 0, 3, 8), 1, 's') + R(12, 41.6, 24, 3.4, 1, 's'),
  // Qin Great Wall: the wall winding over ridges, with watchtowers and crenellations
  'qin-long-wall': () => P('M2 42L12 24 20 34 30 16 38 28 46 20V42Z', 'l') + L('M2 34L12 18 20 28 30 10 38 22 46 14', 4.2) + [6, 12, 20, 30, 38, 44].map((x, i) => R(x - 1.2, [27, 13, 23, 5, 17, 9][i], 2.4, 2.6, .3, 's')).join('') + R(27, 4, 6, 9, .6, 's') + R(28.5, 7, 1.2, 2, .2, 'w') + R(30.5, 7, 1.2, 2, .2, 'w') + G('a-rise', C(30, 2.5, 1.2, 'k')) + R(2, 42.4, 44, 1.8, .9, 'k'),
  // Tang dynasty: a dragon among clouds over the palace gate of Chang'an
  'tang-dragon-court': () => R(5, 33, 38, 9, .6) + P('M2 33Q24 22 46 33L43 35H5Z', 's') + R(20, 36, 8, 6, 1, 'w')
    + G('a-sway', L('M4.4 24.2C9.2 11.4 17.2 27.4 24.4 16.2C29.6 8.2 35.2 20.4 39.2 14.2', 5.2)
      + P('M36.4 8.2C40.2 5.2 45.6 6.2 46.6 10.4L47.4 12 44.4 13.8C41.8 16.4 37.4 15.6 35.4 13Z')
      + P('M38.4 7L36.6 1.8 41 6.2Z', 's') + P('M42 6.4L43.8 1.4 45.6 6.8Z', 's')
      + C(42.6, 10.2, 1.15, 'w') + L('M45.2 12.6Q47.8 15 45.8 17.6', 1.4, 'k')
      + L('M11.4 21.2L7.6 28.4M13.6 21.8L17.4 28.6M23.6 16.2L20.6 23.6M26.2 16.2L30 22.8', 1.8, 's')
      + P('M5 22L1.4 17.4 2.6 22.6 0.8 25 5.4 23.6Z', 's'))
    + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Dome of the Rock: octagonal shrine, golden dome on its drum, colonnade
  'dome-rock-octagon': () => P('M8 40V22L14 16H34L40 22V40Z') + P('M17 16V13H31V16Z', 's') + P('M16 13C16 5 32 5 32 13Z', 's') + L('M24 5V2', 1.4, 'k') + C(24, 2.4, 1, 'k') + [12, 18, 24, 30, 36].map(x => R(x - 1.6, 25, 3.2, 9, 1.6, 'l')).join('') + [12, 18, 24, 30, 36].map(x => C(x, 23, 1, 'w')).join('') + R(20, 34, 8, 6, 3, 'w') + G('a-tw', P(star(42, 10, 4, 3, 1), 'l')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Baghdad founded 762: al-Mansur's Round City, concentric walls, four gates and the palace at the centre
  'baghdad-round-city': () => C(24, 24, 19, 'l') + O(24, 24, 19, 2.4) + O(24, 24, 14.5, 1.6, 's') + C(24, 24, 10, 'w') + R(21, 20, 6, 8, .6) + P('M20 20L24 16 28 20Z', 's') + [0, 90, 180, 270].map(a => T('rotate(' + a + ' 24 24)', R(21.5, 3, 5, 6, .6, 'k') + P('M22.5 9V6.5A1.5 1.5 0 0 1 25.5 6.5V9Z', 'w'))).join('') + G('a-pulse', C(24, 24, 1.4, 's')) + R(4, 45, 40, 1.6, .8, 'l'),
  // Republic of Turkey 1923: the crescent and star over the new parliament at Ankara
  'ankara-republic-1923': () => R(6, 26, 36, 15, .6) + R(4, 24, 40, 3, .6, 's') + [11, 17, 31, 37].map(x => R(x - 1.4, 29, 2.8, 12, .3, 'l')).join('') + R(21, 30, 6, 11, 3, 'w') + C(24, 14, 8) + C(27, 12.5, 6.6, 'w') + P(star(29.5, 14.5, 5, 2.8, 1.2)) + G('a-tw', P(star(8, 8, 4, 2.6, 1), 's')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Timur in Samarkand: the ribbed, fluted turquoise dome of his age
  'timur-samarkand': () => R(10, 30, 28, 12, .6) + R(14, 18, 20, 12, .6, 's') + P('M14 19C12 8 18 4 24 3C30 4 36 8 34 19Z') + L('M24 3V19M19 5Q17 12 18 19M29 5Q31 12 30 19', 1.1, 'w') + L('M24 3V1', 1.2, 'k') + R(21, 33, 6, 9, 3, 'w') + [13, 35].map(x => R(x - 1, 32, 2, 10, .3, 'l')).join('') + G('a-tw', P(star(41, 9, 4, 3, 1), 's')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Plassey 1757: a Company field cannon, the powder magazine struck by lightning in the monsoon
  'plassey-cannon': () => T('rotate(-12 22 28)', R(8, 25, 28, 5, 2.2) + R(34, 24, 4, 7, 1, 's') + C(9, 27.5, 2.6, 's')) + C(20, 34, 6) + C(20, 34, 2.2, 'w') + L(spokes(20, 34, 2.2, 5.4, 6), 1, 'w') + L('M8 31L4 40', 2, 'k') + G('a-flick', P('M41 4L35 14H39L36 22L45 11H40.5L44 4Z', 's')) + G('a-drop', E(30, 12, 1, 1.8, 'l') + E(26, 17, 1, 1.8, 'l')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Perry's Black Ships: a steam frigate with paddle wheel, funnel smoke and furled masts
  'black-ships-perry': () => P('M4 30H44L40 38H9Z', 'k') + R(12, 26, 24, 4, .4, 's') + R(22, 16, 4, 10, .6) + L('M14 30V12M34 30V14', 1.4, 'k') + L('M10 16H18M30 18H38', 1.2, 'k') + C(24, 32, 4.4, 'l') + L(spokes(24, 32, 1, 4, 6), 1, 'k') + G('a-rise', C(24, 11, 2.6, 'l') + C(27, 6, 3.4, 'l')) + G('a-wave', wave(41, 1.6, 'l', 1.8)),
  // Indonesian independence: the red-over-white Merdeka flag raised
  'merdeka-flag': () => L('M9 3V44', 2.2, 'k') + C(9, 3, 1.4) + G('a-flag', R(9, 6, 34, 11, .6) + R(9, 17, 34, 11, .6, 'l') + L('M9 17H43', 1, 's')) + fig(20, 26, 16, { r: 'up', c: 's' }) + R(4, 44.4, 40, 1.6, .8, 'l'),

  /* ---------- Europe ---------- */
  // Knossos: Minoan palace with downward-tapering red columns and the horns of consecration on the roof
  'minoan-palace': () => R(6, 16, 36, 26, .6, 'l') + R(6, 14, 36, 3, .4, 's') + [14, 24, 34].map(x => P('M' + (x - 3) + ' 19H' + (x + 3) + 'L' + (x + 2) + ' 40H' + (x - 2) + 'Z') + R(x - 3.6, 17.5, 7.2, 2, .4, 's')).join('') + P('M17 14C17 8 20 8 20.5 12C21 8 22 7 24 9C26 7 27 8 27.5 12C28 8 31 8 31 14Z', 'k') + R(9, 22, 3, 6, .4, 'w') + R(36, 22, 3, 6, .4, 'w') + G('a-tw', C(40, 8, 1.4, 's')) + R(4, 42.4, 40, 1.8, .9, 's'),
  // Roman Republic: the fasces, a bundle of rods bound with straps and an axe blade
  'republic-fasces': () => [19, 22, 25, 28].map((x, i) => R(x - 1.4, 9, 2.8, 33, 1, i % 2 ? 's' : '')).join('') + P('M18 9Q23.5 3 29 9Z', 's') + P('M28 13.5H32C36 10 42 10.5 45 14C43.5 15.5 43.5 20 45 21.5C42 25 36 25.5 32 22H28Z', 'k') + [15, 23, 31].map(y => R(17.5, y, 12, 3, .6, 'l') + L('M19 ' + (y + 1.5) + 'L28 ' + (y + 1.5), .8, 's')).join('') + G('a-tw', P(star(10, 12, 4, 3.2, 1.1), 's')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Justinian's Corpus Juris Civilis: a bound codex with a clasp, the imperial diadem above
  'justinian-codex': () => R(9, 12, 30, 29, 2) + R(12, 15, 24, 23, 1, 'l') + L('M16 21H32M16 26H32M16 31H28', 1.5, 's') + R(9, 12, 4, 29, 1, 's') + R(34, 24, 5, 5, 1, 'k') + P('M14 9L16 3 20 7 24 2 28 7 32 3 34 9Z', 's') + C(24, 5, 1, 'w') + G('a-bob', C(40, 8, 1.6, 'k')) + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Lindisfarne 793: a Viking longship with dragon prow and round shields, before the monastery
  'lindisfarne-ship': () => R(34, 12, 8, 14, .4, 'l') + P('M33 12L38 6 43 12Z', 'l') + L('M38 6V3M36.5 4.5H39.5', 1, 'k') + G('a-rock', P('M3 30C6 26 6 22 4 20C8 21 9 25 9 29H39C39 25 40 21 44 20C42 22 42 26 45 30C40 36 10 36 3 30Z') + L('M24 29V8', 1.6, 'k') + P('M24 9H36L33 15 36 21H24Z', 's') + [12, 17, 31].map((x, i) => C(x, 31.5, 2.2, i === 1 ? 'w' : 'l')).join('')) + G('a-wave', wave(40, 1.8, 'l', 1.8)),
  // Hanseatic League: a broad-beamed cog with a single square sail and stern castle
  'hanse-cog': () => P('M6 30H42L37 39H12Z') + R(6, 27, 8, 4, .4, 's') + L('M23 30V5', 1.6, 'k') + G('a-sway', P('M12 9H34V26H12Z', 'l') + L('M23 9V26', 1, 's')) + L('M23 5L40 29M23 5L8 29', 1, 'k') + P('M23 5H29L27.5 7 29 9H23Z', 's') + G('a-wave', wave(42, 1.6, 'l', 1.8)),
  // Fall of Granada 1492: the key of the city handed over, before the towers of the Alhambra
  'granada-key': () => R(6, 22, 10, 20, .4, 'l') + R(32, 18, 10, 24, .4, 'l') + P('M6 22V19H8.5V22H10.5V19H13V22H16V19', 'l') + P('M32 18V15H34.5V18H36.5V15H39V18H42V15', 'l') + G('a-bob', O(15, 22, 6, 3) + L('M20 25L38 37', 3.4) + L('M33 33.5L31 37M37 36L35 39.5', 2.6)) + P('M22 30V26A2 2 0 0 1 26 26V30Z', 's') + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Thirty Years' War: the Defenestration of Prague, a castle window thrown open
  'prague-window': () => R(3, 6, 8, 36, .4, 'l') + R(37, 6, 8, 36, .4, 'l') + R(11, 4, 26, 36, 1)
    + R(14, 7, 20, 26, .6, 'w') + L('M24 7V33M14 20H34', 1.6, 's')
    + T('rotate(-32 34 16)', R(32, 6, 6, 20, .6, 'l'))
    + G('a-drop', fig(24, 16.4, 22.4, { c: 'k', l: 'out', r: 'out' }))
    + R(4, 42.4, 40, 1.8, .9, 's'),
  // German Empire proclaimed 1871: the imperial crown with arches and cross, in the Hall of Mirrors
  'versailles-crown': () => P('M10 32C8 18 16 12 24 12C32 12 40 18 38 32Z', 'l') + P('M8 32H40V37H8Z') + [12, 18, 24, 30, 36].map(x => C(x, 34.5, 1.2, 'w')).join('') + L('M10 30C14 20 20 16 24 14C28 16 34 20 38 30', 2, 's') + R(22.6, 4, 2.8, 8, .4, 's') + R(20.5, 6, 7, 2.6, .4, 's') + P('M12 32L14 24 17 30 20 22 24 30 28 22 31 30 34 24 36 32Z') + G('a-tw', P(star(42, 8, 4, 3, 1), 's')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Solidarity 1980: the Gdańsk shipyard gate with flowers, an anchor and the striking workers
  'solidarity-anchor': () => R(4, 14, 40, 28, .6, 'l') + [8, 14, 20, 26, 32, 38].map(x => L('M' + x + ' 16V40', 1.2, 's')).join('') + R(4, 12, 40, 3, .4) + G('a-bob', O(24, 15, 2.6, 1.6, 'k') + L('M24 17.5V30', 2.2, 'k') + L('M19 21H29', 2, 'k') + L('M17 25C17 31 31 31 31 25', 2.2, 'k')) + fig(11, 24, 17, { r: 'up' }) + fig(37, 24, 17, { l: 'up', c: 's' }) + R(4, 42.6, 40, 1.6, .8, 'k'),
  // Treaties of Rome 1957: a signed treaty beneath a ring of six stars for the six founding states
  'rome-treaty-six': () => R(9, 18, 30, 23, 2, 'l') + L('M14 24H34M14 29H34M14 34H28', 1.6, 's') + L('M16 38Q20 35 24 38T32 37', 1.5, 'k')
    + [[24, 6], [33.4, 8.4], [14.6, 8.4], [38.2, 14.2], [9.8, 14.2], [24, 13.2]].map(([x, y], i) => G('a-tw d' + (i % 3), P(star(x, y, 5, 3.4, 1.4), i % 2 ? 's' : ''))).join('')
    + R(4, 42.4, 40, 1.8, .9, 'k'),

  /* ---------- North America ---------- */
  // Poverty Point: the concentric C-shaped earthen ridges around the plaza, seen from above
  'poverty-ridges': () => P('M44 5C16 5 5 15 5 24C5 33 16 43 44 43V38C20 38 10.4 30.2 10.4 24C10.4 17.8 20 10 44 10Z')
    + P('M44 12.2C24 12.2 14.6 18.2 14.6 24C14.6 29.8 24 35.8 44 35.8V31.6C26.8 31.6 19.6 27.4 19.6 24C19.6 20.6 26.8 16.4 44 16.4Z', 's')
    + P('M44 18.8C30.6 18.8 24.4 21.2 24.4 24C24.4 26.8 30.6 29.2 44 29.2V26.2C33.4 26.2 29.2 25 29.2 24C29.2 23 33.4 21.8 44 21.8Z', 'l')
    + P('M18 24L22 20.4 26 24 22 27.6Z', 'k') + R(4, 44.2, 40, 1.6, .8, 'l'),
  // Monte Albán: the levelled hilltop plaza with its platforms and the arrow-shaped Building J
  'monte-alban-plaza': () => P('M2 42L10 30H38L46 42Z', 'l') + R(10, 26, 28, 4, .4, 's') + R(12, 14, 5, 12, .4) + R(31, 14, 5, 12, .4) + R(17, 10, 14, 4, .4) + [18.5, 22, 25.5, 29].map(x => R(x - .6, 10.5, 1.2, 3.5, .2, 'w')).join('') + P('M21 18H27V24L24 26 21 24Z', 's') + R(14, 20, 3, 4, .3) + R(31, 20, 3, 4, .3) + G('a-tw', C(40, 7, 1.4, 'k')) + R(2, 42.4, 44, 1.8, .9, 'k'),
  // Haudenosaunee Confederacy: the elm-bark longhouse and the Tree of Peace with the white roots
  'longhouse-peace': () => P('M4 40V26C4 18 12 16 18 16H30V40Z') + P('M4 26C4 18 12 16 18 16', 's') + L('M8 22V40M14 18V40M20 16.5V40M26 16V40', 1, 'l') + R(15, 30, 6, 10, 2.4, 'w') + L('M38 34V18', 2, 'k') + C(38, 14, 6, 's') + C(35, 11, 3.6, 's') + C(41, 12, 3.4, 's') + L('M38 34L33 40M38 34L43 40M38 34V41', 1.2, 'l') + G('a-tw', P(star(38, 4, 4, 2.4, .9), '')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Jamestown 1607: the triangular palisade fort with bastions, beside the James River
  'jamestown-fort': () => P('M6 38L24 8 42 38Z', 'l') + L('M6 38L24 8 42 38Z', 1.6, 's') + [10, 15, 20, 28, 33, 38].map((x, i) => { const y = x < 24 ? 38 - (x - 6) * 30 / 18 : 8 + (x - 24) * 30 / 18; return P('M' + (x - 1.2) + ' ' + (y + 1) + 'V' + (y - 3) + 'L' + x + ' ' + (y - 4.6) + 'L' + (x + 1.2) + ' ' + (y - 3) + 'V' + (y + 1) + 'Z'); }).join('') + [6, 24, 42].map((x, i) => C(x, i === 1 ? 8 : 38, 3.2)).join('') + R(19, 28, 10, 7, .4, 's') + P('M18 28L24 23 30 28Z', 'k') + G('a-wave', wave(42, 1.4, 'l', 1.6)),
  // the Pueblo Revolt: knots in a cord count the days, beside the adobe houses
  'pueblo-knot-cord': () => P('M0 43V27H6V17H12V8H23V17H28V43Z') + R(4, 32, 6, 11, .4, 'w') + R(15, 32, 6, 5, .4, 'w') + R(15, 21, 5, 5, .4, 'w') + L('M1 27H27M7 17H22', 2, 's') + G('a-sway', L('M39 2C36 9 42 14 39 21S36 32 39 45', 3, 'k') + E(39, 9, 4.8, 3.4, 's') + E(39.4, 19, 4.8, 3.4, 's') + E(38, 29, 4.8, 3.4, 's') + E(38.6, 39, 4.8, 3.4, 's')) + R(0, 42.6, 30, 2, 1, 's'),
  // Treaty of Paris 1763: a map of North America split along the Mississippi, with a wax seal
  'paris-1763-map': () => P('M6 10L18 7 26 11 36 8 42 12V36L34 40 22 37 12 40 6 35Z', 'l') + L('M18 7L20 18 17 28 19 39', 1.6, 's') + L('M26 12C24 20 28 26 25 36', 1.8, 'k') + P('M28 16L36 14 38 22 33 26 29 22Z', '') + P('M8 14L16 12 17 20 10 22Z', 's') + G('a-bob', C(35, 34, 5) + P(star(35, 34, 5, 3, 1.3), 'w')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // US Constitution 1787: the parchment with its opening words suggested by lines, signatures and a quill
  'philadelphia-parchment': () => R(8, 6, 28, 36, 1.4, 'l') + R(8, 6, 28, 5, 1.4) + L('M12 16H32M12 20H32M12 24H30M12 28H32', 1.3, 's') + L('M12 34Q15 31 18 34T24 33M26 35Q29 32 32 35', 1.2, 'k') + G('a-sway', P('M44 6C38 12 36 22 36 30L39 28C42 20 44 12 44 6Z') + L('M37.5 29L32 40', 1.4, 'k')) + R(4, 43.4, 40, 1.6, .8, 's'),
  // Trail of Tears: families walking west along a long road, carrying bundles
  'removal-trail': () => L('M46 44C36 40 30 44 22 40C14 36 10 40 2 36', 3, 'l') + G('a-walk', fig(36, 12, 26, { stride: 1 }) + fig(24, 16, 23, { stride: 1, c: 's' }) + fig(13, 19, 20, { stride: 1 })) + C(40, 20, 2.2, 'k') + P('M8 18L14 10 18 18Z', 'l') + G('a-drop', E(30, 8, 1, 1.8, 'l')) + R(4, 45, 40, 1.4, .7, 'k'),
  // Dust Bowl: a rolling black duster swallowing a farmhouse and windmill
  'dust-bowl-storm': () => G('a-rise', P('M4 36C2 26 10 22 14 24C14 14 26 10 30 18C38 12 46 20 44 30C46 34 44 38 40 38H8C5 38 4 37 4 36Z', 'l')) + P('M6 38C8 30 18 30 20 36C24 28 36 30 38 38Z', 's') + R(28, 32, 10, 8, .4) + P('M27 32L33 27 39 32Z', 'k') + L('M12 40V26', 1.4, 'k') + G('a-spin', L(spokes(12, 24, 1, 6, 4, 45), 1.6, 'k')) + R(2, 42.4, 44, 1.8, .9, 's'),
  // Cuban Revolution: the lone star over the Sierra Maestra mountains
  'sierra-star': () => P('M2 42L14 22 22 32 32 16 46 42Z') + P('M32 16L28.5 22 31 21 33 24 35.5 20Z', 'w') + P('M14 22L11.6 26 14 25.4 15.4 27.4 17 24.6Z', 'w') + G('a-tw', P(star(24, 10, 5, 6, 2.5), 's')) + fig(38, 30, 11, { c: 'k', r: 'up' }) + R(2, 42.4, 44, 1.8, .9, 'l'),

  /* ---------- Oceania ---------- */
  // Lake Mungo: a person laid in the ground and sprinkled with red ochre
  'mungo-cremation': () => P('M0 44V26C10 16 38 16 48 26V44Z') + R(4, 27, 40, 14, 3, 'k') + C(12, 34, 4.2, 'l')
    + L('M19 34.4H28.2L34 30.6 40 36.2', 4.6, 'l')
    + G('a-drop', C(16, 6, 2.4, 's') + C(24, 3.6, 2.4, 's') + C(32, 6.4, 2.4, 's') + C(20, 12, 2.4) + C(28, 12.6, 2.4))
    + G('a-flick', P('M40 8C42 12 41 16 38 18C36 14 37 10 40 8Z', 's')),
  // Polynesian settlement of Hawaiʻi: a double-hulled voyaging canoe with crab-claw sail
  'hawaii-voyagers': () => G('a-sway', P('M22 30C22 18 26 8 36 3C32 12 32 22 34 30Z', 'l') + L('M22 30L36 3', 1.2, 'k')) + P('M4 32H44L41 36H7Z') + P('M8 37H40L38 40H10Z', 's') + L('M14 32V37M24 32V37M34 32V37', 1.4, 'k') + fig(18, 20, 12, { c: 'k' }) + G('a-wave', wave(43, 1.4, 'l', 1.6)),
  // Nan Madol: walls of stacked basalt columns, laid log-cabin style, rising from the reef
  'nan-madol-basalt': () => G('a-wave', wave(40, 1.4, 'l', 1.6)) + [0, 1, 2, 3, 4].map(i => { const y = 34 - i * 5.2; return i % 2 ? [8, 19, 30].map(x => R(x, y, 10, 4.6, 1.2, i % 4 === 1 ? 's' : '')).join('') : [6, 17, 28, 39].map(x => R(x, y, 4.4, 4.6, 1, i % 4 === 2 ? 's' : '')).join(''); }).join('') + R(20, 6, 8, 4.6, 1.2, 'l') + R(4, 38.4, 40, 1.6, .8, 'k'),
  // the First Fleet: ships under sail together
  'first-fleet-cove': () => L('M24 34V3M7 38V17M41 38V17', 2, 'k') + P('M24 3H32L29.6 5.4 32 8H24Z', 'k') + P('M15.4 10H32.6L34 19H14Z') + P('M13.4 21H34.6L36 31H12Z') + P('M2.6 19H11.4L12 31H2Z', 's') + P('M36.6 19H45.4L46 31H36Z', 's') + P('M10 33H38L33.6 42H14.4Z', 'k') + P('M0 34H10L13 41H2.6Z', 's') + P('M48 34H38L35 41H45.4Z', 's') + G('a-wave', wave(44.6, 1.8, 'l', 2.4)),
  // Australian federation: six colonies gathered in the seven-pointed Commonwealth Star
  'federation-commonwealth': () => G('a-pulse', P(star(24, 25, 7, 23, 12.4))) + [0, 1, 2, 3, 4, 5].map(i => C(24 + 7.6 * Math.cos((i * 60 - 90) * Math.PI / 180), 25 + 7.6 * Math.sin((i * 60 - 90) * Math.PI / 180), 2.5, 'w')).join('') + C(24, 25, 3, 's'),
  // Gallipoli 1915: an ANZAC slouch hat with its turned-up brim, before the steep ridges of the peninsula
  'gallipoli-anzac': () => P('M0 42L10 20 18 30 30 14 48 42Z', 'l') + P('M30 14L27 19 30 18 32 21 34 18Z', 'w') + E(24, 34, 18, 5) + P('M13 33C13 20 35 20 35 33Z', 's') + R(13, 29, 22, 3, .6, 'k') + L('M35 31C40 30 42 26 41 24', 1.6) + R(2, 42.4, 44, 1.8, .9, 's'),
  // the Antarctic Treaty: a penguin between two olive branches
  'antarctic-treaty-seal': () => P('M8 45L13 38H35L40 45Z', 'l') + G('a-rock', P('M24 3C31 3 32 10 32 15C36 20 38 27 36 33L33 30C33 36 30 41 24 41S15 36 15 30L12 33C10 27 12 20 16 15C16 10 17 3 24 3Z', 'k') + P('M24 17C30 18 31 38 24 38S18 18 24 17Z', 'w') + C(21, 9.6, 1.5, 'w') + C(27, 9.6, 1.5, 'w') + P('M21.6 12H26.4L24 16Z')) + E(19.6, 41.4, 4, 2) + E(28.4, 41.4, 4, 2) + [[5, 32, -14], [3.4, 23, 6], [6, 14, 28]].map(([x, y, r]) => E(x, y, 2.6, 5, '', r) + E(48 - x, y, 2.6, 5, '', -r)).join(''),
  // the 1967 referendum: the answer written on the ballot paper
  'referendum-yes-vote': () => R(8, 18, 32, 24, 2.2) + R(12, 14, 24, 6.4, 1.2, 's') + R(20, 16.2, 8, 2.2, .6, 'k') + G('a-drop', R(17.4, 3.4, 13.2, 15.2, 1.2, 'w') + L('M20.6 10.2L23.4 13.4 28.2 7.2', 2.1, 'k')) + C(24, 30.4, 4.2, 'l') + R(4, 43.6, 40, 1.6, .8, 's'),
  // Ozone hole 1985: the protective ozone layer around the globe, thinned to a gap over Antarctica
  'ozone-hole-antarctica': () => C(24, 25, 13) + E(24, 25, 6, 13, 'l') + L('M11 25H37M24 12V38', 1, 's') + P('M19 31L22 28 27 29 29 33 25 35 20 34Z', 'w') + L('M5 30A20 20 0 1 1 43 30', 3, 'l') + G('a-pulse', L('M14 12A20 20 0 0 1 34 12', 3, 's')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Mabo 1992: Murray Island (Mer) in the Torres Strait, with its garden plots and a title document
  'mabo-native-title': () => G('a-wave', wave(40, 1.6, 'l', 1.6)) + P('M4 38C6 30 14 26 24 28C32 24 42 30 44 38Z') + P('M14 34L24 28 34 33 30 38H16Z', 's') + L('M22 12V22', 1.8, 'k') + P('M22 13Q14 10 12 16Q17 16 22 13ZM22 13Q30 9 33 15Q28 16 22 13ZM22 12Q18 6 22 5Q24 9 22 12Z', 's') + G('a-bob', R(30, 5, 15, 17, 1.2, 'l') + L('M33 10H42M33 13.4H42M33 16.8H39', 1.2, 's') + C(40.4, 19.4, 2, 'k')) + R(4, 42.6, 40, 1.6, .8, 'k'),

  /* ---------- South America ---------- */
  // Monte Verde: a tent-like dwelling of wooden frames covered in hides, beside the creek
  'monte-verde-camp': () => P('M6 40L18 14 30 40Z', 'l') + P('M18 14L30 40H40L26 18Z') + P('M14 40L18 28 22 40Z', 'w') + L('M18 14L14 8M18 14L22 8', 1.4, 'k') + L('M26 18L30 10', 1.4, 'k') + G('a-flick', P('M36 40C33 36 36 33 35 30C38 32 40 34 39 37C40 36 41 34 41 33C43 36 41 40 36 40Z', 's')) + G('a-wave', L('M2 44Q8 42 14 44T26 44', 1.4, 'l')) + R(28, 42.6, 16, 1.4, .7, 'k'),
  // Potato domestication in the Andes: tubers in the soil, leafy stems and flowers above
  'andean-potato': () => P('M2 30L12 18 18 24 28 12 38 22 46 16V30Z', 'l') + R(2, 30, 44, 12, 0, 's') + L('M24 30V12M24 22L16 16M24 20L32 14', 1.8, 'k') + E(15, 15, 4, 2.2, '', -30) + E(33, 13, 4, 2.2, '', 30) + E(24, 9, 2.4, 4) + C(24, 6, 1.6, 'w') + E(14, 36, 4.4, 3.2, 'l', -15) + E(24, 38, 5, 3.4) + E(34, 35.5, 4, 3, 'l', 20) + C(23, 37.5, .7, 's') + C(35, 35, .7, 's') + R(2, 42.6, 44, 1.4, .7, 'k'),
  // Chavín de Huántar: the Lanzón, a knife-shaped carved monolith with a fanged face
  'chavin-lanzon': () => P('M17.5 44V16.5L24 2 30.5 16.5V44Z') + P('M19.8 44V17.6L24 6.6 28.2 17.6V44Z', 'l') + C(24, 20.2, 5.3) + C(22.2, 19, 1.2, 'w') + C(25.8, 19, 1.2, 'w') + P('M21.2 22.4H26.8L25.6 25.4H22.4Z', 's') + P('M22.2 22.5V24.8L23.4 22.5ZM24.6 22.5V24.8L25.8 22.5Z', 'w') + L('M19.2 14.6C16.6 9.8 19.8 7.2 22.4 10.4M28.8 14.6C31.4 9.8 28.2 7.2 25.6 10.4', 1.7, 's') + L('M20.4 30.2H27.6M20.4 34.6H27.6M20.8 39H27.2', 1.6, 's') + G('a-tw', C(38.5, 10, 1.6, 'k')) + R(8, 43.6, 32, 1.8, .9, 'k'),
  // Moche: the great adobe platform pyramid, the Huaca del Sol, stepped and ramped
  'moche-huaca': () => P('M4 42L8 36H40L44 42Z', 'l') + R(9, 30, 30, 6, .3) + R(13, 24, 24, 6, .3, 's') + R(17, 18, 17, 6, .3) + R(20, 13, 11, 5, .3, 's') + P('M40 36L46 30V42H40Z', 'l') + L('M12 33H36M16 27H34', 1, 'w') + C(42, 9, 3.4, 's') + G('a-tw', C(8, 10, 1.2, 'k')) + R(2, 42.4, 44, 1.8, .9, 'k'),
  // Marajoara: a painted funerary urn with geometric labyrinth designs, on the mound
  'marajoara-urn': () => P('M4 42C8 38 40 38 44 42Z', 'l') + P('M14 12H34L32 18C40 22 40 34 32 38H16C8 34 8 22 16 18Z') + E(24, 12, 10, 2.6, 's') + L('M14 24H20V28H16V32H22M34 24H28V28H32V32H26', 1.4, 'w') + L('M12 21H36', 1.2, 's') + G('a-tw', C(40, 10, 1.4, 'k')) + R(4, 42.6, 40, 1.6, .8, 'k'),
  // War of the Triple Alliance: three allied banners against one, across the river boundary
  'triple-alliance-river': () => G('a-wave', wave(36, 2, 'l', 2.4)) + [8, 17, 26].map((x, i) => L('M' + x + ' 34V8', 1.6, 'k') + G('a-flag d' + i, P('M' + x + ' 8H' + (x + 7) + 'V15H' + x + 'Z', i === 1 ? 's' : ''))).join('') + L('M41 34V12', 1.6, 'k') + G('a-flag d2', P('M41 12H34V19H41Z', 'l')) + R(4, 42.4, 40, 1.8, .9, 's'),
  // Cajamarca 1532: the Inca emperor carried on his litter into the square
  'cajamarca-litter': () => G('a-bob', R(10, 22, 28, 4, .6) + R(14, 12, 20, 10, 1, 'l') + P('M12 12H36L33 7H15Z', 's') + fig(24, 12.5, 10, { c: 'k' })) + L('M4 24H44', 2, 'k') + fig(8, 26, 16, { c: 's' }) + fig(40, 26, 16, { c: 's' }) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Túpac Amaru II: the Andean rebel leader's banner with the radiant sun of the Incas
  'tupac-amaru-banner': () => L('M10 4V44', 2.2, 'k') + G('a-flag', P('M10 6H42V30H10Z') + C(26, 18, 5, 'l') + L(spokes(26, 18, 6.5, 9.5, 12), 1.4, 'l') + C(24.6, 17.4, .7, 's') + C(27.4, 17.4, .7, 's')) + fig(20, 28, 14, { c: 's', r: 'up' }) + R(4, 44.4, 40, 1.4, .7, 'l'),
  // Brazil 1822: Dom Pedro on horseback by the Ipiranga brook, raising his sword
  'ipiranga-cry': () => P('M8 31C8 26 12 24 17 24H29C34 24 37 26 37 30L39 26 40 30C38 34 34 35.5 30 35H15C11 35 8 34 8 31Z') + P('M35 26L39 17 41.5 19 38 27Z') + L('M12 35V42M18 35.5V42M28 35.5V42M34 34.5V41', 2.4) + L('M9 30L4 34', 1.6) + fig(22, 9, 15, { r: 'up' }) + L('M26 12L34 4', 1.6, 'k') + G('a-tw', P(star(40, 7, 4, 2.6, 1), 's')) + G('a-wave', wave(44, 1.2, 'l', 1.4)),
  // Chile 1973: the neoclassical La Moneda palace under attack, smoke rising
  'moneda-coup': () => R(4, 22, 40, 19, .4) + R(18, 16, 12, 25, .4, 's') + P('M17 16L24 10 31 16Z') + [8, 14, 34, 40].map(x => R(x - 1.6, 26, 3.2, 6, .4, 'l') + R(x - 1.6, 34, 3.2, 7, .4, 'l')).join('') + R(21.5, 30, 5, 11, 2.5, 'w') + [20, 24, 28].map(x => R(x - .8, 19, 1.6, 5, .3, 'l')).join('') + G('a-rise', C(12, 14, 3.4, 'l') + C(16, 8, 4.4, 'l') + C(11, 5, 2.6, 'l')) + R(4, 42.4, 40, 1.8, .9, 'k'),

  /* ---------- Art ---------- */
  // Venus of Willendorf: the carved limestone figurine with braided hair, folded arms and tapering legs
  'willendorf-figurine': () => E(24, 11, 5.4, 6.4) + L('M19.5 8Q24 6 28.5 8M19 10.5Q24 8.5 29 10.5M19.2 13Q24 11 28.8 13', 1, 's') + P('M18 17C12 20 12 30 18 33C20 38 20 41 22 42H26C28 41 28 38 30 33C36 30 36 20 30 17Z') + E(19.5, 25, 4.4, 3.6, 's', 20) + E(28.5, 25, 4.4, 3.6, 's', -20) + L('M18 20Q24 23 30 20', 1.4, 's') + E(24, 31, 3.4, 2.4, 's') + L('M24 36V41', 1, 's') + G('a-tw', P(star(39, 9, 4, 3, 1), 'l')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Thespis: the first actor, holding the tragic mask before the theatre
  'thespis-mask': () => P('M4 42C4 32 44 32 44 42Z', 'l') + P('M11 8C11 3.6 37 3.6 37 8V24C37 36 31 42 24 42C17 42 11 36 11 24Z') + P('M15.4 16.4Q19.4 12.2 23.4 16.4Q19.4 20.6 15.4 16.4ZM24.6 16.4Q28.6 12.2 32.6 16.4Q28.6 20.6 24.6 16.4Z', 'w') + E(24, 30.4, 5.2, 6.2, 'w') + E(24, 31.2, 3.1, 3.6, 's') + G('a-bob', L('M36 30L42 21', 1.8, 'k')) + R(4, 42.6, 40, 1.6, .8, 'k'),
  // Terracotta Army: a rank of life-size clay soldiers, armoured, with topknots
  'terracotta-warrior': () => fig(11, 12, 29, { c: 'l' }) + fig(37, 12, 29, { c: 'l' }) + C(24, 12, 4.6) + P('M25 8L28 3 28.5 8Z', 's') + R(17, 17, 14, 16, 2) + L('M18.5 21H29.5M18.5 25H29.5M18.5 29H29.5', 1, 's') + [21, 24, 27].map(x => C(x, 23, .6, 'w') + C(x, 27, .6, 'w')).join('') + R(19, 33, 4, 9, 1) + R(25, 33, 4, 9, 1) + L('M17 20L13 28M31 20L35 27', 2.6) + G('a-bob', L('M36 14V42', 1.4, 'k')) + R(4, 42.6, 40, 1.6, .8, 'k'),
  // Colosseum: the curved outer wall of stacked arcades, partly ruined
  'colosseum-arcade': () => P('M4 40V18C4 12 14 8 24 8C34 8 44 12 44 18V40Z') + P('M36 8.8C40 10 44 13 44 18V22L41 20 39 23 37 19 36 21Z', 'w') + [10, 17, 24, 31, 38].map(x => P('M' + (x - 2.2) + ' 22V18A2.2 2.2 0 0 1 ' + (x + 2.2) + ' 18V22Z', 'w') + P('M' + (x - 2.2) + ' 31V27A2.2 2.2 0 0 1 ' + (x + 2.2) + ' 27V31Z', 'w') + R(x - 1.6, 34, 3.2, 6, .4, 's')).join('') + L('M4 24H44M4 33H44', 1.2, 's') + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Ajanta: a cave mouth framing the painted bodhisattva with lotus and jewelled crown
  'ajanta-bodhisattva': () => P('M4 42V22C4 8 44 8 44 22V42Z', 'l') + P('M9 42V23C9 13 39 13 39 23V42Z', 's') + C(24, 20, 4) + P('M20 17L21 12 24 15 27 12 28 17Z', 'l') + P('M16 42C16 32 19 27 24 27C29 27 32 32 32 42Z') + L('M18 32Q24 36 30 31', 1.2, 'l') + G('a-sway', L('M33 38V30', 1.2, 'l') + C(33, 28, 2.4, 'l')) + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Ife bronzes: the serene cast head with crown, beaded veil strands and neck rings
  'ife-bronze-head': () => P('M15 12C15 4 33 4 33 12V16H15Z', 's') + C(24, 6, 1.6) + E(24, 24, 9, 11) + [17.5, 20, 22.5, 25.5, 28, 30.5].map(x => L('M' + x + ' 16V31', .8, 's')).join('') + L('M19 21H22M26 21H29', 1.4, 'k') + L('M22 28.5H26', 1.2, 'k') + [36, 39].map(y => R(17, y, 14, 2.2, 1, 'l')).join('') + G('a-tw', P(star(40, 12, 4, 2.8, 1), 'l')) + R(4, 42.4, 40, 1.8, .9, 's'),
  // Alhambra: the horseshoe arch on slender columns, with muqarnas and tile dado
  'alhambra-arch': () => R(6, 8, 36, 34, .6, 'l') + P('M14 42V24C10 18 14 10 24 10C34 10 38 18 34 24V42Z', 'w') + L('M14 24C10 18 14 10 24 10C34 10 38 18 34 24', 2, 's') + [16, 20, 24, 28, 32].map((x, i) => C(x, i % 2 ? 6 : 5, 1.1, 's')).join('') + R(11, 22, 3, 20, .4) + R(34, 22, 3, 20, .4) + R(6, 34, 5, 8, 0, 's') + R(37, 34, 5, 8, 0, 's') + G('a-tw', P(star(24, 18, 8, 3.4, 1.4), 'l')) + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Brunelleschi's dome: the octagonal ribbed dome of Florence cathedral with its marble lantern
  'brunelleschi-dome': () => R(8, 34, 32, 8, .4) + [12, 18, 30, 36].map(x => R(x - 1.4, 36, 2.8, 6, 1.4, 'w')).join('') + R(14, 31, 20, 3.4, .4, 's') + P('M11 31C11 18 16 11 24 9C32 11 37 18 37 31Z') + L('M24 9V31M16 13Q13 22 14 31M32 13Q35 22 34 31', 1.2, 'w') + R(21, 5, 6, 5, .4, 'l') + P('M20 5L24 1.5 28 5Z', 's') + L('M24 1.5V0.5', 1, 'k') + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Les Demoiselles d'Avignon: five angular figures, two with mask-like faces, in fractured planes
  'demoiselles-faces': () => P('M4 6L14 4 16 42H4Z', 'l') + P('M34 4L44 6V42H33Z', 'l') + [[11, 'l'], [19.5, ''], [28.5, ''], [38, 's']].map(([x, c]) => P('M' + (x - 4) + ' 16L' + x + ' 9L' + (x + 4) + ' 15L' + (x + 2.5) + ' 23L' + (x - 3) + ' 23Z', c === 'l' ? '' : c)).join('') + P('M36 14L40 11 42 17 39 23 36 20Z', 'k') + P('M6 24L15 22 16 42H5Z') + P('M15 23L24 24 24 42H16Z', 's') + P('M24 24L33 23 34 42H24Z') + P('M34 22L43 25 43 42H33Z', 's') + L('M9 15L12 14M18 14L21 14M27 14L30 14', 1.2, 'k') + P('M18 34L30 38 24 42H17Z', 'l') + R(4, 42.6, 40, 1.4, .7, 'k'),
  // The Rite of Spring: a dancer in a folk dress, feet turned in, in the jerky pose of the 1913 premiere
  'stravinsky-dancer': () => C(24, 9, 4) + P('M18 6Q24 2 30 6L29 8H19Z', 's') + P('M19 14H29L33 34H15Z') + L('M19 30H29M20 26H28', 1.2, 'l') + L('M20 16L12 10M28 16L36 11', 2.4) + L('M21 34L18 42M27 34L30 42', 2.6) + L('M18 42L14.5 41M30 42L33.5 41', 2.2, 's') + G('a-bob', L('M6 18Q8 14 10 18M38 20Q40 16 42 20', 1.4, 'l')) + R(4, 43.4, 40, 1.6, .8, 'l'),

  /* ---------- Geography & disasters ---------- */
  // Thera from above: the ring of land left around the flooded crater
  'thera-caldera': () => C(24, 24, 23, 'l') + L('M14 11.6C25 3 40 11 40 24S25 45 14 36.4', 9) + L('M7.6 20V28', 5.4, 's') + G('a-pulse', P(star(24, 24, 8, 8, 4.4), 'k')) + C(24, 24, 2.4, 'l') + L('M20 10C28 8 35 15 35.4 23', 2, 's'),
  // Dias 1488: a caravel rounding the Cape of Good Hope at the tip of Africa
  'dias-cape': () => P('M7 3H23C26.4 3 27.4 6.2 25.4 8.2C28.6 9.2 30.4 11.2 28.6 14.2C30.8 16.6 29.8 20.6 27.6 23.4C26.6 28.4 24.6 34.6 21.4 39.6C19.4 42.6 15.6 42.6 14.6 39.4C13.6 34.4 12.6 29.6 11.6 25.6C8.8 23.6 6.8 20.6 7.6 17.4C5.6 15.2 6.6 11.2 5.8 8.2C5.2 5.4 5.6 3 7 3Z') + G('a-rock', P('M30 32H46L43.2 37H32.8Z', 'k') + L('M38 32V20', 1.4, 'k') + P('M38 21Q45 26 38 31Z', 's') + P('M38 22Q32 26 38 30Z', 'l')) + G('a-pulse', O(20, 38.4, 3.4, 1.3, 's')) + G('a-wave', wave(43, 1.5, 'l', 1.6)),
  // Balboa 1513: the explorer on a peak of the isthmus, looking out over the South Sea
  'balboa-peak': () => P('M0 42L16 14 26 30 34 22 48 42Z') + P('M16 14L12.5 20 16 19 18 22 20 18Z', 'w') + fig(16, 4, 11, { c: 'k', r: 'out' }) + G('a-wave', wave(38, 1.4, 'l', 1.6)) + G('a-tw', C(40, 8, 2.4, 's')) + R(0, 42.6, 48, 1.6, .8, 'l'),
  // Shaanxi 1556: loess hills split by fissures, cave dwellings (yaodong) collapsing
  'shaanxi-yaodong': () => P('M2 42V22C2 16 10 12 18 14C24 8 36 10 40 16C46 18 46 24 46 42Z', 'l') + [8, 20, 32].map(x => P('M' + x + ' 40V32A4 4 0 0 1 ' + (x + 8) + ' 32V40Z', 's') + R(x + 2.6, 35, 2.8, 5, .3, 'w')).join('') + L('M26 12L23 20 27 24 24 32', 1.6, 'k') + L('M27 24L31 27', 1.2, 'k') + G('a-pulse', L('M4 8L8 5M40 6L44 9', 1.4, 's')) + R(2, 42.4, 44, 1.8, .9, 'k'),
  // Mercator 1569: the world map on its new projection, straight rhumb lines crossing a latitude-longitude grid
  'mercator-grid': () => R(5, 6, 38, 34, 1.4, 'l') + [13, 20, 27, 34].map(x => L('M' + x + ' 6V40', .9, 's')).join('') + [13, 20, 27, 34].map(y => L('M5 ' + y + 'H43', .9, 's')).join('') + P('M8 12L14 10 16 16 12 20 8 17Z') + P('M18 14L24 12 25 18 21 24 18 20Z', 's') + P('M28 12L38 11 39 17 33 20 29 17Z') + P('M20 26L25 25 26 34 22 36Z', 's') + P('M30 24L38 25 36 32 31 31Z') + '<path class="ln k a-draw" pathLength="100" d="M7 37L41 9" stroke-width="1.6"/>' + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Humboldt: Chimborazo and the Andes, with the bands of vegetation he charted by altitude
  'humboldt-andes': () => P('M2 42L18 8 26 22 32 14 46 42Z') + P('M18 8L14 16 17 15 19 18 22 14Z', 'w') + L('M8 32H20M6 36H24M12 27H18', 1.4, 'l') + L('M28 24V42', 1.4, 's') + [26, 31, 36].map(y => L('M28 ' + y + 'H34', 1.4, 'w')).join('') + G('a-bob', fig(38, 28, 13, { c: 'k', r: 'fwd' })) + R(2, 42.4, 44, 1.8, .9, 'l'),
  // Antarctica sighted in 1820: a flat wall of ice above a small ship
  'antarctica-ice': () => P('M1 14L9 6H41L35 14Z', 'l') + P('M1 14H35V39H1Z') + P('M35 14L41 6 47 13V39H35Z', 's') + L('M9 18V27M17 20V33M25 17V25', 2, 'l') + P('M17 35H44L40 42.4H21Z', 'k') + L('M26 35V21M35 35V23', 1.8, 'k') + P('M20.6 23H31V32.4H20.6Z', 'w') + P('M32.6 25H40.6V32.4H32.6Z', 'w') + G('a-wave', wave(44.6, 1.8, 'l', 2.4)),
  // HMS Challenger: a weighted line let down to the deep sea floor
  'challenger-sounding': () => R(0, 18, 48, 28, 0, 'l') + P('M5 13H37L32.6 21.4H9.6Z') + L('M14 13V2M26 13V2', 2, 'k') + R(9.6, 3, 8.8, 7.4, .6, 's') + R(21.6, 3, 8.8, 7.4, .6, 's') + L('M36 14L40 12V34', 2, 'k') + G('a-bob', P('M37.4 32H42.6L44 39H36Z', 'k')) + P('M0 38C7 32 13 41 21 39S38 45 48 38V46H0Z', 's') + G('a-bob d2', E(17, 29, 4.4, 2.4) + P('M20 29L25 26V32Z')),
  // Great Kantō earthquake 1923: Tokyo burning, flames and fire whirlwinds over the city
  'kanto-fire': () => R(6, 30, 8, 11, .4, 'l') + R(34, 28, 8, 13, .4, 'l') + P('M18 41V32H30V41Z', 's') + G('a-flick', P('M10 30C6 24 12 20 10 14C16 18 17 22 15 25C18 23 18 20 18 18C22 24 18 30 14 30Z') + P('M38 28C34 22 40 18 38 10C44 15 45 20 42 23C45 22 45 18 45 17C48 23 44 28 41 28Z')) + G('a-flick d2', P('M24 32C19 26 24 22 23 16C28 20 30 24 27 27C30 26 31 23 31 22C34 28 30 32 27 32Z', 's')) + R(2, 42.4, 44, 1.8, .9, 'k'),
  // 1931 China floods: the Yangtze bursting its banks, houses half under water, a rescue boat
  'yangtze-flood': () => R(8, 22, 12, 12, .4) + P('M6 22L14 15 22 22Z', 's') + R(12, 27, 4, 7, .4, 'w') + R(28, 25, 10, 9, .4, 'l') + P('M26 25L33 19 40 25Z', 's') + G('a-wave', P('M0 32C6 29 10 35 16 32S26 29 32 32S42 35 48 32V44H0Z', 'l')) + G('a-rock', P('M30 34H44L42 38H32Z', 'k') + fig(37, 25, 9, { c: 'k', r: 'fwd' })) + G('a-drop', E(24, 10, 1.2, 2, 's') + E(30, 6, 1.2, 2, 's')) + R(0, 44.4, 48, 1.4, .7, 's'),

  /* ---------- Languages & literature ---------- */
  // Egyptian hieroglyphs: small bone and ivory tags from Tomb U-j at Abydos, pierced and marked with signs
  'abydos-tags': () => [[6, 7, -10], [26, 5, 8], [14, 23, 4]].map(([x, y, r], i) => T('rotate(' + r + ' ' + (x + 8) + ' ' + (y + 9) + ')', R(x, y, 16, 18, 2.2, i === 1 ? 's' : '') + C(x + 8, y + 2.8, 1.4, 'w') + L('M' + (x + 4.4) + ' ' + (y + 8) + 'H' + (x + 11.6) + 'M' + (x + 8) + ' ' + (y + 8) + 'V' + (y + 13.4) + 'M' + (x + 4.4) + ' ' + (y + 13.4) + 'H' + (x + 11.6), 1.4, 'w'))).join('') + G('a-bob', R(33, 26, 11, 14, 1.8, 'l') + C(38.5, 28.6, 1.1, 's') + L('M36.2 32.4L38.5 35.6 40.8 32.4M38.5 31.4V36.6', 1.3, 'k')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Greek alphabet: alpha, with the vowels epsilon and omicron
  'alpha-vowels': () => L('M4 42L16.5 6 29 42M9 30H24', 6) + L('M45 6H36V21H45M36 13.5H43', 3.6, 's') + G('a-pulse', O(40, 35, 6, 3.6, 's')),
  // Jerome's Vulgate: the scholar-saint at his desk translating scripture into Latin
  'vulgate-codex': () => R(5, 34, 38, 3, .6, 's') + R(8, 37, 3, 5, .4, 's') + R(37, 37, 3, 5, .4, 's') + P('M7 33C12 30 18 30 23.5 32.5V22C18 19.5 12 19.5 7 22Z', 'l') + P('M41 33C36 30 30 30 24.5 32.5V22C30 19.5 36 19.5 41 22Z', 'l') + L('M10 25H20M10 28H20M28 25H38M28 28H38', 1, 's') + fig(24, 4, 17, { r: 'fwd' }) + O(24, 7.2, 6.2, 1.3, 's') + G('a-sway', L('M28 16L33 11', 1.4, 'k')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // the Quran of Uthman, open on its folding stand
  'uthmanic-codex': () => L('M9 44L33 21M39 44L15 21', 4.6, 's') + P('M24 27C18 19.6 9 18 1 20V6C9 4 18 5.6 24 12.6C30 5.6 39 4 47 6V20C39 18 30 19.6 24 27Z') + L('M24 13V26', 1.8, 'k') + L('M5.6 10.6Q13 9.6 19 14M5.6 15.4Q13 14.4 19 18.8M42.4 10.6Q35 9.6 29 14M42.4 15.4Q35 14.4 29 18.8', 2, 'w') + R(4, 43, 40, 2, 1, 'l'),
  // Shahnameh: the Persian crown above the Book of Kings
  'shahnameh-throne': () => G('a-bob', C(24, 4.4, 3.6, 's') + P('M10 23V9L17 14.4 24 7 31 14.4 38 9V23Z') + R(10, 19.4, 28, 4, .8, 's') + C(24, 14.8, 2.2, 'w')) + P('M23 45C17 40.6 8 40.6 1 42.6V28.6C8 26.6 17 27 23 31Z') + P('M25 45C31 40.6 40 40.6 47 42.6V28.6C40 26.6 31 27 25 31Z', 's') + L('M6 32.6Q12 31.4 18 33.6M6 37Q12 35.8 18 38M42 32.6Q36 31.4 30 33.6M42 37Q36 35.8 30 38', 1.8, 'w'),
  // Toledo translators: an Arabic manuscript and a Latin one side by side, knowledge passing between them
  'toledo-translation': () => R(4, 12, 17, 26, 1.4) + R(27, 12, 17, 26, 1.4, 's') + [17, 22, 27, 32].map(y => L('M7 ' + y + 'Q10 ' + (y - 2) + ' 13 ' + y + 'T18 ' + y, 1.3, 'w')).join('') + [17, 22, 27, 32].map(y => L('M30 ' + y + 'H38', 1.3, 'w')).join('') + G('a-bob', L('M21 25H27M25 23L27 25 25 27', 1.6, 'k')) + P('M19 12V8A5 5 0 0 1 29 8V12H26V8.5A2 2 0 0 0 22 8.5V12Z', 'l') + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Canterbury Tales: pilgrims riding to the cathedral, its twin towers ahead
  'canterbury-pilgrims': () => R(32, 14, 6, 26, .4, 'l') + R(40, 18, 5, 22, .4, 'l') + P('M31 14L35 5 39 14Z', 's') + P('M39.5 18L42.5 11 45.5 18Z', 's') + R(34, 19, 2, 5, 1, 'w') + R(41.5, 23, 2, 5, 1, 'w') + G('a-walk', P('M5 33C5 28 8 26 13 26H23C27 26 29 28 29 31L31 27 31.5 31C30 35 26 36 23 35.5H10C7 35.5 5 35 5 33Z') + P('M28 28L30 21 32 23 30 29Z') + L('M8 35V42M13 36V42M21 36V42M26 35V42', 2) + L('M6 31L3 34', 1.6) + fig(16, 12, 14, { r: 'fwd', c: 'k' })) + R(4, 42.6, 40, 1.6, .8, 'k'),
  // Dream of the Red Chamber: a red palace lantern hanging in the garden of the Jia mansion
  'red-chamber-lantern': () => L('M24 2V8', 1.4, 'k') + E(24, 22, 13, 12) + E(24, 22, 8, 12, 's') + L('M24 10V34', 1, 'l') + R(18, 8, 12, 3, .6, 'k') + R(18, 33, 12, 3, .6, 'k') + L('M24 36V40', 1.2, 'k') + G('a-sway', L('M21 40V45M24 40V46M27 40V45', 1.2, 's')) + R(4, 8, 4, 30, .4, 'l') + R(40, 8, 4, 30, .4, 'l'),
  // Braille 1824: the six-dot braille cell, raised dots read by a fingertip
  'braille-cell': () => R(6, 6, 22, 34, 3, 'l') + [[12, 13], [22, 13], [12, 23], [22, 23], [12, 33], [22, 33]].map(([x, y], i) => C(x, y, 3, [0, 2, 3, 5].includes(i) ? '' : 'w') + ([0, 2, 3, 5].includes(i) ? '' : O(x, y, 3, 1, 's'))).join('') + P('M32 44V30C32 24 42 24 42 30V44Z', 's') + L('M34 32Q37 30 40 32M34 36Q37 34 40 36', 1, 'w') + G('a-bob', C(37, 22, 1.4, 'k')),
  // Unicode: letters of four scripts around one plus sign
  'unicode-glyphs': () => R(1, 1, 22, 22, 3) + R(25, 1, 22, 22, 3, 's') + R(1, 25, 22, 22, 3, 's') + R(25, 25, 22, 22, 3) + L('M6 18L11 6 16 18M8 14H14', 2.6, 'w') + L('M42 18V6H36.6A3.6 3.6 0 0 0 36.6 13H42M37 13L32.6 18', 2.6, 'w') + L('M5.6 33H18.4V40H5.6ZM12 29.4V44', 2.6, 'w') + L('M32 42H34.6C30 37 31.6 30 37 30S44 37 39.4 42H42', 2.6, 'w') + C(24, 24, 5.6, 'k') + G('a-pulse', L('M24 21.4V26.6M21.4 24H26.6', 1.8, 'w')),

  /* ---------- Philosophy & religion ---------- */
  // Mahavira: the Jain teacher seated in meditation, the open palm of ahimsa (non-violence) raised
  'mahavira-hand': () => C(17, 14, 4.4) + P('M9 36C9 26 12 21 17 21C22 21 25 26 25 36Z') + L('M9 36H25', 2, 's') + P('M33 32V20.5A1.5 1.5 0 0 1 36 20.5V27 17.5A1.5 1.5 0 0 1 39 17.5V27 19A1.5 1.5 0 0 1 42 19V28 22.5A1.5 1.5 0 0 1 45 22.5V33C45 38 42 41 38.5 41C35 41 33 38 33 32Z', 'l') + P('M31 33L29 29A1.4 1.4 0 0 1 31.4 27.6L33.5 31Z', 'l') + O(39, 30, 2.4, 1.2, 's') + G('a-pulse', O(17, 14, 7, 1.2, 'l')) + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Twelve Tables: the bronze tablets of Roman law set up in the Forum
  'twelve-bronze': () => R(6, 8, 36, 32, 1.4, 's') + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => R(8.5 + c * 11, 10.5 + r * 7.4, 9, 5.8, .6, (r + c) % 2 ? 'l' : '') + L('M' + (10 + c * 11) + ' ' + (13.4 + r * 7.4) + 'H' + (16 + c * 11), .9, 'k')).join('')).join('') + G('a-tw', C(24, 5, 1.4, 'k')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Trial of Socrates: the philosopher with the cup of hemlock
  'socrates-cup': () => C(16, 13, 5.4) + P('M11 12Q16 6 21 12Q19 9 16 9.5Q13 9 11 12Z', 's') + P('M12.5 16Q16 21 19.5 16Q16 18 12.5 16Z', 's') + P('M8 40C8 26 11 21 16 21C21 21 24 26 24 40Z', 'l') + G('a-bob', P('M28 24H42L40 31C39 34 31 34 30 31Z') + L('M27 25H43', 1.6, 's') + L('M35 34V38M31 39H39', 1.8)) + G('a-rise', L('M33 20Q35 18 33 16M38 20Q36 18 38 16', 1, 'l')) + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Plato's Academy: the sacred olive grove outside Athens where Plato taught
  'academy-grove': () => [10, 24, 38].map((x, i) => L('M' + x + ' 42V' + (26 - (i === 1 ? 4 : 0)), 2.4, 'k') + C(x, 18 - (i === 1 ? 4 : 0), 7, i === 1 ? '' : 's') + C(x - 4, 22 - (i === 1 ? 4 : 0), 4.4, i === 1 ? '' : 's') + C(x + 4, 22 - (i === 1 ? 4 : 0), 4.4, i === 1 ? '' : 's')).join('') + fig(17, 28, 14, { r: 'fwd', c: 'l' }) + fig(31, 28, 14, { l: 'fwd', c: 'l' }) + G('a-sway', E(28, 8, 1.4, 2.2, 'k')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Nagarjuna: the endless knot, emblem of interdependence, beside the coiled naga that sheltered him
  'nagarjuna-knot': () => L('M19 14H35V30H13V20H29V36H19V14', 2.6) + C(40, 38, 3.6, 's') + L('M36.5 37C35 34 38 32.5 39.5 34.5', 1.4, 's') + C(41.2, 37.2, .8, 'w') + G('a-pulse', O(24, 25, 20, 1.2, 'l')) + R(4, 44.4, 40, 1.4, .7, 'l'),
  // Hobbes's Leviathan: the crowned sovereign whose body is made of many small people
  'hobbes-leviathan': () => P('M14 42C12 26 16 18 24 18C32 18 36 26 34 42Z', 'l') + C(24, 12, 5.4) + P('M18 8L19 3 21.5 6 24 2 26.5 6 29 3 30 8Z', 's') + L('M17 22L8 14', 2, 'k') + L('M31 22L40 12', 2, 'k') + P('M6 8H11V16H6Z', 'k') + [[19, 25], [24, 24], [29, 25], [18, 31], [23, 30], [28, 31], [20, 37], [25, 36], [29, 37]].map(([x, y]) => C(x, y, 1.5, 's')).join('') + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Al-Ghazali: stacked books of philosophy questioned by The Incoherence of the Philosophers
  'ghazali-books': () => R(8, 34, 30, 6, 1) + R(10, 28, 28, 6, 1, 's') + R(9, 22, 26, 6, 1, 'l') + L('M12 37H34M14 31H34M13 25H31', 1, 'w') + G('a-bob', R(14, 6, 20, 14, 1.4) + L('M24 6V20', 1.2, 'w') + L('M17 11H21M27 11H31', 1.4, 'w')) + G('a-tw', P(star(40, 10, 4, 3, 1), 's')) + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Guru Nanak and Sikhism: the Khanda, a double-edged sword within the circle, flanked by two kirpans
  'nanak-khanda': () => O(24, 25, 11, 2.6) + P('M24 2L21 10V30L24 34 27 30V10Z') + L('M18 34Q24 40 30 34', 2.2, 's') + P('M10 40C8 30 10 20 14 12C14 22 13 32 16 40Z', 's') + P('M38 40C40 30 38 20 34 12C34 22 35 32 32 40Z', 's') + G('a-tw', C(24, 25, 1.4, 'w')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Montesquieu: three columns of government, legislative, executive and judicial, held apart under one pediment
  'montesquieu-columns': () => P('M4 14H44L24 4Z') + R(4, 14, 40, 3, .4, 's') + [12, 24, 36].map((x, i) => R(x - 3, 20, 6, 18, .4, i === 1 ? 's' : '') + R(x - 4.4, 18, 8.8, 2.4, .4, 'k') + R(x - 4.4, 38, 8.8, 2.4, .4, 'k') + L('M' + x + ' 22V36', .9, 'w')).join('') + R(4, 40.4, 40, 2, .4) + G('a-pulse', L('M18 28H18.1M30 28H30.1', 2, 'l')),
  // Keynes's General Theory: the downward-sloping demand and rising supply curves crossing at equilibrium
  'keynes-curve': () => L('M8 5V40H44', 2, 'k') + L('M10 10C18 14 24 24 40 36', 2.4) + L('M10 36C20 32 28 20 40 8', 2.4, 's') + G('a-pulse', C(24.6, 22.4, 3, 'l') + C(24.6, 22.4, 1.4, 'k')) + L('M24.6 22.4V40M8 22.4H24.6', 1, 'l') + R(4, 42.4, 40, 1.8, .9, 'l'),

  /* ---------- Science ---------- */
  // Antikythera mechanism: corroded bronze gears with triangular teeth, meshing inside the fragment
  'antikythera-gears': () => P('M6 8L30 4 42 12 40 36 28 43 8 38 4 20Z', 'l') + G('a-spin', L(spokes(19, 24, 7, 11.5, 10), 3) + C(19, 24, 8) + C(19, 24, 3, 'w') + L(spokes(19, 24, 3, 7, 4), 1.6, 'w')) + G('a-spin', L(spokes(34, 31, 4, 6.8, 8), 2.4, 's') + C(34, 31, 5, 's') + C(34, 31, 1.6, 'w')) + L(spokes(34, 13, 2.5, 4.4, 6), 1.8, 'k') + C(34, 13, 3, 'k') + R(4, 44.4, 40, 1.4, .7, 'k'),
  // Zhang Heng's seismoscope: a bronze urn with dragon heads; one ball has dropped towards the toad below
  'dragon-seismoscope': () => P('M15 13C11 22 12 33 18 41H30C36 33 37 22 33 13Z') + P('M15 11.5C16 5 32 5 33 11.5Z', 's') + C(24, 4, 2.4, 's') + L('M14 25H34', 2.4, 'l') + L('M15 17C10 13 5 15 5 21M33 17C38 13 43 15 43 21', 4.4, 's') + C(5, 24.6, 2.6, 'k') + G('a-drop', C(43, 31, 2.6, 'k')) + P('M0 44C0 37 11 37 11 44Z', 's') + P('M37 44C37 37 48 37 48 44Z', 's') + R(14, 41, 20, 3.4, 1, 's'),
  // Harvey's circulation: the heart pumping blood through a closed loop of arteries and veins
  'harvey-heart': () => P('M24 36C14 28 10 22 12 16C14 11 21 11 24 16C27 11 34 11 36 16C38 22 34 28 24 36Z') + L('M20 14V8H12M28 14V7H36', 2, 's') + G('a-orbit', O(24, 25, 19, 1.6, 'l') + P('M41 21L43 26 45 21Z', 's') + P('M7 29L5 24 3 29Z', 's')) + G('a-pulse', C(24, 23, 2.4, 'w')) + R(4, 45, 40, 1.4, .7, 'l'),
  // Voltaic pile: alternating discs of zinc and copper separated by brine-soaked cloth, with wires
  'volta-pile': () => [0, 1, 2, 3, 4, 5, 6].map(i => E(24, 38 - i * 4.2, 11, 3, i % 2 ? 'l' : (i % 4 === 0 ? '' : 's')) + R(13, 36 - i * 4.2, 22, 2.4, 0, i % 2 ? 'l' : (i % 4 === 0 ? '' : 's'))).join('') + L('M24 8V4H40V22', 1.6, 'k') + L('M35 38H44V30', 1.6, 'k') + G('a-pulse', P('M42 22L38 28H41L39 33L45 26H42L44 22Z', 's')) + R(8, 40, 32, 2, .6, 'k'),
  // Ether anaesthesia 1846: the glass ether inhaler used in the domed operating theatre of the Ether Dome
  'ether-dome': () => P('M6 40V22C6 10 42 10 42 22V40Z', 'l') + P('M18 10C18 4 30 4 30 10Z', 's') + [12, 36].map(x => P('M' + (x - 3) + ' 40V30A3 3 0 0 1 ' + (x + 3) + ' 30V40Z', 'w')).join('') + C(24, 27, 7) + L('M24 20V14L29 12', 2.2, 's') + E(21, 24, 2, 3, 'w', 20) + fig(24, 32, 8, { c: 'k', l: 'out' }) + R(16, 39, 16, 2, .4, 's') + R(4, 42.4, 40, 1.8, .9, 'k'),
  // Lister's antiseptic surgery: a carbolic spray apparatus misting over the operating table
  'carbolic-spray': () => R(8, 24, 12, 16, 2) + R(11, 18, 6, 6, 1, 's') + L('M14 18V12H18', 1.6, 'k') + L('M20 27L32 22', 2.4, 's') + G('a-rise', [0, 1, 2, 3, 4, 5].map(i => C(34 + (i % 3) * 4, 18 + Math.floor(i / 3) * 5 + (i % 2) * 2, 1.2, 'l')).join('')) + R(24, 34, 20, 3, .6) + L('M27 37V42M41 37V42', 2, 'k') + G('a-pulse', P('M12 28H16V30H18V34H16V36H12V34H10V30H12Z', 'w')) + R(4, 42.6, 40, 1.6, .8, 'l'),
  // Röntgen's X-rays: the famous radiograph of a hand, bones and a ring showing through
  'xray-hand': () => R(5, 4, 38, 40, 3, 'k') + P('M16 40V26L11 20A2 2 0 0 1 14 17.4L18 22V10A2 2 0 0 1 22 10V21 7A2 2 0 0 1 26 7V21 9A2 2 0 0 1 30 9V22 13A2 2 0 0 1 34 13V30C34 36 32 40 30 41Z', 'l') + L('M20 12V26M24 9V26M28 11V26M32 15V27M13 19L18 25', 1.2, 's') + O(20, 29, 2.2, 1.2, 'w') + G('a-pulse', C(38, 9, 1.6, 'w')),
  // Special relativity: a moving clock, squeezed along its path and running slow
  'light-clock': () => L('M3 14H12M1 24H9M3 34H12', 3, 's') + E(30, 24, 14.5, 20) + E(30, 24, 10.5, 15.6, 'w') + L('M30 11V13M30 35V37M22.4 24H23.4M36.6 24H37.6', 2.4, 's') + G('a-sway', L('M30 24V15', 3, 'k')) + L('M30 24L35 28', 3, 'k') + C(30, 24, 2.4, 'k'),
  // Shannon's information theory: a stream of binary digits passing through a channel
  'shannon-bits': () => R(5, 8, 10, 32, 2.4) + R(8.2, 12.4, 3.6, 23.2, 1.2, 'w') + O(32, 24, 11, 3.4, 's') + C(32, 24, 5.4, 'l') + G('a-bob', C(20, 8, 2.1, 'k') + C(26, 5.6, 2.1, 's') + C(32, 8, 2.1, 'k')) + R(4, 42.6, 40, 1.8, .9, 'l'),
  // Cosmic microwave background: the giant horn antenna at Holmdel that picked up the afterglow
  'cmb-horn': () => P('M3 8L8 6 30 20 30 28 8 42 3 40Z') + P('M3 8L8 6 8.8 8.4 4 10.4Z', 's') + R(30, 20, 8, 8, .8, 's') + L('M20 32L17 42M26 30L31 42', 2, 'k') + G('a-wave', L('M40 14Q43 18 40 22M43 10Q48 18 43 26', 1.4, 'l')) + G('a-tw', C(14, 3, 1.1, 's') + C(24, 5, 1, 's')) + R(4, 43.4, 40, 1.6, .8, 'l'),

  /* ---------- Wars ---------- */
  // Thermopylae: a wall of Spartan shields between the cliff and the sea
  'thermopylae-pass': () => L('M20 27L25 2M31 27L36 2M41 27L46 2', 2.4, 'k') + P('M0 44V3L8 7 11 17 17 27 14 44Z', 's') + [40, 30, 20].map(x => C(x, 32, 8.6, 'w') + C(x, 32, 7.6)).join('') + L('M17 35L20 28.4 23 35M27.6 35L30.6 28.4 33.6 35M38 35L41 28.4 44 35', 2.2, 'w') + G('a-wave', wave(44, 1.8, 'l', 2.6)),
  // Zama 202 BCE: Hannibal's war elephant with tower, facing the Roman line
  'zama-elephants': () => G('a-walk', P('M8 32C6 22 12 16 20 16H30C36 16 39 20 39 25C42 27 43 32 40 35L38 32C37 30 36 32 36 34L34 34C34 30 31 30 30 33H18C16 30 13 30 12 34L10 34Z') + E(14, 24, 6, 7, 's') + L('M38 28C43 30 43 37 39 40', 2.2) + P('M36 31L42 34 37 35Z', 'w') + L('M14 34V41M20 34V41M28 34V41M34 34V41', 3) + R(20, 9, 10, 7, .6, 's') + fig(25, 3, 7, { c: 'k', r: 'up' }) + C(33, 22, 1, 'w')) + R(4, 42.4, 40, 1.8, .9, 'l'),
  // Manzikert 1071: a Seljuk horse archer's banner, the crescent on a pole with a yak tail
  'manzikert-banner': () => L('M12 3V44', 2.2, 'k') + C(12, 8.2, 4.4) + C(13.6, 7.4, 3.5, 'w')
    + G('a-sway', P('M12 13.2H28.4L25.2 19.2 28.4 25.2H12Z', 's'))
    + P('M22.4 35.4C22.4 31.2 25.6 29.2 30.2 29.2H38.6C42.6 29.2 44.8 31.4 44.8 34.6L47.2 31.4 47.2 35.6C45.2 38.8 42.2 39.8 38.8 39.4H27.6C24.8 39.4 22.4 38.2 22.4 35.4Z')
    + P('M42.6 31.2L46.2 24.2 47.6 26.4 44.8 32.2Z') + L('M26.2 38.6V44M30.6 39V44M37.2 39V44M41.2 38.6V44', 2.1)
    + fig(33.4, 16.6, 13.2, { c: 'l', l: 'fwd', r: 'out' }) + L('M29.2 19.2Q26.2 24.4 29.4 29.6', 1.3, 'k')
    + R(4, 44.6, 40, 1.4, .7, 'l'),
  // Baghdad 1258: the round city's walls breached, the House of Wisdom in flames, books in the river
  'baghdad-sack': () => C(22, 28, 15, 'l') + O(22, 28, 15, 2.2) + P('M30 15L33 20 30 22 34 26 31 29', 'w') + R(16, 24, 12, 12, .4) + P('M15 24L22 18 29 24Z', 's') + G('a-flick', P('M22 18C18 13 23 10 21 5C26 8 28 12 25 15C27 14 28 12 28 11C30 15 27 18 24 18Z')) + G('a-drop', R(38, 30, 6, 4, .4, 's') + R(40, 36, 5, 3.4, .4)) + G('a-wave', wave(42, 1.4, 'l', 1.6)),
  // Vienna 1683: the winged Polish hussar charging down from the Kahlenberg
  'vienna-hussars': () => P('M0 42L12 30H48V42Z', 'l') + G('a-walk', E(24, 32, 11, 5) + P('M33 30L38 22 41 24 36 32Z') + L('M16 36L14 42M21 37V42M28 37V42M33 36L35 42', 2.2) + L('M14 32L8 28', 1.6) + fig(23, 14, 14, { r: 'fwd' }) + P('M20 26C12 22 10 12 14 4C15 12 17 18 22 22Z', 's') + L('M26 20L44 12', 1.4, 'k') + P('M40 12L44 10 43 14Z', 's')) + R(2, 42.4, 44, 1.8, .9, 'k'),
  // Taiping Rebellion: the Taiping banner with its bold characters, raised over the Yangtze
  'taiping-banner': () => L('M8 3V44', 2.2, 'k') + G('a-flag', P('M8 6L42 8 40 30 8 28Z') + L('M18 13V24M14 17H22M16 21H20', 1.8, 'w') + L('M28 12L32 16M33 12L29 17M26 20H36M28 20V26M34 20V26M26 26H36', 1.6, 'w')) + fig(16, 30, 12, { c: 's', r: 'up' }) + R(4, 44.4, 40, 1.4, .7, 'l'),
  // Treaty of Versailles: the signed paper before the arches of the Hall of Mirrors
  'versailles-treaty': () => R(0, 2, 48, 36, 1) + [3, 18, 33].map(x => P(`M${x} 38V14A6 6 0 0 1 ${x + 12} 14V38Z`, 'l') + L(`M${x + 6} 9V38`, 1.2, 'w')).join('') + R(0, 36, 48, 5, 1, 's') + R(4, 40, 5, 5, .4, 's') + R(39, 40, 5, 5, .4, 's') + R(14, 19, 20, 24, 1, 'k') + R(15.6, 20.6, 16.8, 20.8, .6, 'w') + L('M19 25.6H29M19 30.4H29', 2, 'k') + G('a-pulse', C(27.6, 36.6, 3)),
  // Pearl Harbor: a torpedo bomber diving over the battleships in the harbour, smoke rising
  'pearl-harbor-raid': () => P('M3 33H34L31 39H7Z', 'k') + R(10, 28, 4, 5, .4, 's') + R(20, 27, 4, 6, .4, 's') + L('M16 28V22M26 27V22', 1, 'k') + G('a-rise', C(12, 22, 2.6, 'l') + C(22, 19, 3, 'l')) + T('rotate(30 36 13)', P('M24 13L33 11.5 35 5 37.5 11.5 46 13 46 15 37.5 15.5 37 19.5 40 20.5V22H32V20.5L35 19.5 34.5 15.5 24 15Z', 's')) + G('a-wave', wave(42, 1.4, 'l', 1.6)),
  // Stalingrad: the ruined grain elevator and shattered apartment blocks on the Volga
  'stalingrad-ruins': () => R(6, 12, 12, 29, .6) + P('M6 12L8 8 10 12 12 7 14 12 16 9 18 12Z', 's') + [16, 22, 28, 34].map(y => C(9.5, y, 1.4, 'w') + C(14.5, y, 1.4, 'w')).join('') + R(22, 20, 20, 21, .6, 'l') + P('M22 20L26 16 30 20 33 14 36 20 39 17 42 20Z') + [25, 31, 37].map(x => R(x - 1.6, 24, 3.2, 4, .3, 'k') + R(x - 1.6, 31, 3.2, 4, .3, 'k')).join('') + P('M28 41V36L32 34 34 38 33 41Z', 's') + G('a-rise', C(36, 10, 3, 'l') + C(40, 5, 2.2, 'l')) + R(4, 42.4, 40, 1.8, .9, 'k'),
});

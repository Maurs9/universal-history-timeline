/* pictograms for the events in data/events/74-new-science.json */
Object.assign(PG, {
  // 51 Pegasi b: a star rocks to and fro as a close giant planet circles it; the wobble is traced below
  'exoplanet-wobble': () => T('rotate(-14 24 17)', E(24, 17, 21, 7.4, 'l') + E(24, 17, 18.4, 5.4, 'w')) + G('a-wave', L(spokes(22, 17, 10.6, 13.4, 12), 1.8, 's') + C(22, 17, 8.8)) + C(39, 16.6, 5, 's') + L('M34.8 15.4Q39 17.4 43.4 14.8M34.8 18.6Q39 20.4 43 18.4', 1.2, 'l') + P(star(7, 5, 4, 2.6, .8), 's') + P(star(43, 4, 4, 2, .7), 'l') + L('M3 39H45', 1.2, 'l') + L('M3 39C6 31.6 10 31.6 13.5 39S21 46.4 24 39S31 31.6 34.5 39S42 46.4 45 39', 2.4, 'k'),
  // Casgevy: a sickled cell, a round cell, and the edited strand between them in a drop of blood
  'edited-blood': () => P('M24 2C31 12 41 20 41 30A17 15.6 0 0 1 7 30C7 20 17 12 24 2Z') + G('a-sway', P('M14.6 23C10.6 28 12 36.6 19 39.4C16 34.6 15.6 28.6 17.8 24.4Z', 'l')) + G('a-pulse', C(33, 32, 5, 'l') + C(33, 32, 2.2, 's')) + L('M21 13C21 18 28 18 28 23S21 28 21 33S28 38 28 42M28 13C28 18 21 18 21 23S28 28 28 33S21 38 21 42', 1.8, 'w') + L('M22 15.4H27M22 20.6H27M22 25.4H27M22 35.4H27M22 40.4H27', 1.2, 'w') + R(20, 28.6, 9, 3.6, .8, 'k'),
});

/* pictograms for the events in data/events/74-new-science.json */
Object.assign(PG, {
  // 51 Pegasi b: a star rocks to and fro as a close giant planet circles it; the wobble is traced below
  'exoplanet-wobble': () => T('rotate(-12 22 16)', E(22, 16, 18, 6.6, 'l') + E(22, 16, 15.4, 4.8, 'w')) + G('a-wave', L(spokes(20, 16, 9.4, 12.2, 10), 1.8, 's') + C(20, 16, 8.2)) + C(38.5, 15.4, 5.4, 's') + L('M34.2 14.2Q38.5 16.4 43 13.6M34.2 17.2Q38.5 19.2 42.6 17', 1.3, 'l') + P(star(6.5, 5, 4, 2.6, .8), 's') + L('M3 38.5H45', 1.3, 'l') + L('M3 38.5C6.2 30.6 10.4 30.6 14 38.5S21.6 46.4 24.5 38.5S31.6 30.6 35.2 38.5S42.4 46.4 45 38.5', 2.6, 'k'),
  // Casgevy: a sickled cell, a round cell, and the edited strand between them in a drop of blood
  'edited-blood': () => P('M24 2C31.4 12 41.5 20 41.5 30.2A17.4 16 0 0 1 6.5 30.2C6.5 20 16.6 12 24 2Z') + G('a-sway', P('M14.2 22.4C9.8 27.6 11.4 36.8 18.8 39.8C15.6 34.8 15.2 28.4 17.6 24Z', 'l')) + G('a-pulse', C(33.4, 32.2, 5.4, 'l') + C(33.4, 32.2, 2.4, 's')) + L('M20.6 12.4C20.6 17.6 28 17.6 28 22.8S20.6 28 20.6 33.2S28 38.4 28 42.4M28.4 12.4C28.4 17.6 21 17.6 21 22.8S28.4 28 28.4 33.2S21 38.4 21 42.4', 2, 'w') + L('M21.8 15H27.4M21.8 20.4H27.4M21.8 25.4H27.4M21.8 35.6H27.4M21.8 40.6H27.4', 1.3, 'w') + R(19.6, 28.4, 9.6, 3.8, .9, 'k'),
});

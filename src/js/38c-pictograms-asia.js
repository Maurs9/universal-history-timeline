/* pictograms for Asia & Middle East events in data/events/54-asia-me.json */
Object.assign(PG, {
  // Petra Al-Khazneh rock-cut facade inside sandstone cliffs
  'petra-treasury': () => R(0, 0, 11, 44, 0, 's') + R(37, 0, 11, 44, 0, 's')
    + R(12, 19, 24, 25, 0) + P('M11 19H37L24 12Z', 's') + R(12, 10, 24, 3, .6, 's')
    + [15, 20.5, 27.5, 33].map(x => R(x, 21, 2.2, 23, 0, 'l')).join('')
    + R(21, 31, 6, 13, 0, 'k')
    + P('M15 11V6L24 2L33 6V11H29V7H19V11Z', 'l') + C(24, 5.2, 2.6, 'w')
    + R(2, 43, 44, 2.2, 1, 'k'),

  // Palm-leaf manuscript tied with cord and stylus (Pali Canon)
  'palm-leaf-manuscript': () => G('a-bob',
    R(6, 16, 36, 18, 3, 's') + R(4, 12, 36, 17, 3)
    + [17, 21, 25].map(y => L(`M8 ${y}H36`, 1.2, 'w')).join('')
    + C(13, 20.5, 1.8, 'k') + C(31, 20.5, 1.8, 'k')
    + L('M13 12V34M31 12V34', 1.6, 'k'))
    + T('rotate(-18 32 39)', R(20, 38, 22, 2.6, 1.3, 'k') + P('M42 38L47 39.3L42 40.6Z', 's'))
    + R(4, 42.5, 40, 2, 1, 'l'),

  // Chola ocean warship crossing waves of the Bay of Bengal
  'chola-ship': () => G('a-rock',
    P('M4 30Q10 39 24 39Q38 39 44 30L46 25L40 28H8L2 24Z')
    + R(22.5, 7, 2.6, 22, 1, 'k') + R(12, 11, 24, 2.2, 1, 's')
    + P('M11 13Q24 10 36 13Q31 21 34 26H13Q16 20 11 13Z', 'l')
    + P('M24 7L32 9L24 11Z', 's')
    + L('M16 17H30M16 21H30', 1.2, 'w')
    + L('M13 36L10 42M20 37L18 42M28 37L30 42M35 36L38 42', 1.6, 'k'))
    + G('a-wave', wave(43.5, 2, 'l', 2)),

  // Bagan bell-shaped brick stupa and satellite spire
  'bagan-stupa': () => R(3, 41, 42, 3, 1, 's')
    + P('M9 41L13 34H35L39 41Z', 's')
    + P('M13 34L16 27H32L35 34Z')
    + P('M17 27C17 19 21 15 24 15C27 15 31 19 31 27Z', 'l')
    + P('M21.5 15L24 3L26.5 15Z', 'k')
    + L('M20 11H28M21 8H27', 1.2, 's')
    + P('M4 41L7 32L10 41Z') + P('M38 41L41 32L44 41Z')
    + C(24, 30.5, 2.2, 'w'),

  // Ram Khamhaeng four-sided inscribed siltstone stele
  'thai-stele': () => R(6, 41, 36, 3.2, 1, 's')
    + P('M15 41V13Q15 5 24 4Q33 5 33 13V41Z')
    + P('M24 4Q33 5 33 13V41H24Z', 's')
    + [12, 16, 20, 24, 28, 32, 36].map((y, i) => L(`M18 ${y}H${i % 2 ? 29 : 30}`, 1.4, 'w')).join('')
    + G('a-tw', P(star(40, 10, 4, 4.4, 1.5), 'l')),

  // Lan Xang elephant beneath the royal white parasol
  'lan-xang-elephants': () => R(2, 42.5, 44, 2, 1, 'l')
    + R(24, 7, 2, 17, 1, 's')
    + P('M13 10Q24 2 35 10Z', 'l') + P('M17 14Q24 9 31 14Z', 's')
    + G('a-bob', E(21, 29, 10, 7.5) + C(31, 26, 6.2)
    + P('M35 25C39 27 40 34 36 37L34 35.5C37 33 36.5 29 33 27.5Z')
    + P('M32 27.5Q37 29.5 39 33Q35 32.5 31.5 30Z', 'w')
    + E(27.5, 25.5, 3, 4.5, 's', -12)
    + R(13.5, 33.5, 3.2, 9, 1, 's') + R(18, 34, 3.2, 8.5, 1) + R(23.5, 33.5, 3.2, 9, 1, 's') + R(27.2, 34, 3.2, 8.5, 1)
    + C(32.5, 24.5, 1, 'w') + L('M11 29Q7 31 8 36', 1.8, 'k')),

  // Malacca trading junk with battened sails on monsoon waves
  'malacca-junk': () => G('a-rock',
    P('M4 31H44L38 39H11Z') + R(12, 26, 9, 5, 1, 's')
    + R(21, 7, 2.2, 24, 1, 'k') + R(34, 12, 2, 19, 1, 'k')
    + P('M23 9L32 13L30 27H23Z', 'l')
    + L('M23 14H31.5M23 18.5H31M23 23H30.5', 1.2, 's')
    + P('M36 14L43 17L41 27H36Z', 's')
    + L('M36 19H42.2M36 23H41.5', 1.1, 'w')
    + P('M10 15L21 11V24H12Z'))
    + G('a-wave', wave(43, 2.2, 'l', 2)),

  // Omani dhow with sweeping lateen sail and coastal fort
  'omani-dhow': () => R(3, 24, 12, 17, 1, 's') + [4, 8, 12].map(x => R(x, 21, 2.5, 3.5, .4, 's')).join('')
    + R(7, 32, 4, 9, 1, 'w')
    + G('a-rock',
    P('M17 31H45L40 39H22Z', 'k')
    + R(31, 10, 2, 21, 1, 's')
    + P('M32 6L17 29H36L34 14Z', 'l')
    + L('M32 6L17 29', 2, 's'))
    + G('a-wave', wave(43, 2, 'l', 2)),

  // Singapore harbour lighthouse and trading ship
  'singapore-port': () => R(2, 39, 44, 2.5, 1, 's')
    + P('M10 39L13 13H19L22 39Z') + R(11.5, 10, 9, 3.5, 1, 's') + R(13, 6, 6, 4, 1, 'l') + P('M12 6L16 2L20 6Z', 'k')
    + G('a-tw', P('M20 7.5L44 2V13Z', 'l'))
    + G('a-bob', P('M25 32H45L42 38H28Z', 'k') + R(29, 27, 11, 5, 1, 's') + R(33, 21, 3.6, 6, .6))
    + G('a-rise', C(35, 17, 2.2, 'l'))
    + G('a-wave', wave(43.5, 1.8, 'l', 2)),

  // Shaheed Minar monument (Bengali Language Movement)
  'shaheed-minar': () => R(2, 41, 44, 3, 1, 's')
    + G('a-pulse', C(24, 25, 9, 'l'))
    + R(6, 23, 3.5, 18, .6) + R(11, 19, 3.5, 22, .6)
    + R(33.5, 19, 3.5, 22, .6) + R(38.5, 23, 3.5, 18, .6)
    + P('M17.5 41V13L21 6H27L30.5 13V41H27.5V15H25.5V41H22.5V15H20.5V41Z', 'k')
    + L('M20 11H28', 1.8, 'w'),

  // Artillery hauled onto ridge above Dien Bien Phu valley
  'valley-artillery': () => P('M0 44L14 17L24 29L36 22L48 44Z', 'l')
    + P('M0 44L13 21L21 44Z', 's')
    + T('rotate(18 17 18)', R(12, 13, 16, 4.5, 1.8, 'k') + R(8, 14, 4, 2.5, .8, 's'))
    + C(15, 20, 4.2) + C(15, 20, 1.6, 'w')
    + G('a-tw', P(star(38, 11, 4, 5, 1.8), 's'))
    + R(2, 43, 44, 2, 1, 'k'),

  // Bandung Conference globe with Afro-Asian solidarity arc
  'bandung-globe': () => O(24, 22, 16, 2.4)
    + C(24, 22, 13.6, 'l')
    + L('M8 22H40M24 6V38M12 13Q24 18 36 13M12 31Q24 26 36 31', 1.4, 'w')
    + G('a-pulse', P('M15 20Q19 13 24 17Q28 11 33 17Q31 24 26 26Q22 33 17 28Z'))
    + L('M7 39Q24 46 41 39', 2.4, 'k')
    + G('a-tw', P(star(24, 42.5, 5, 3.8, 1.6), 's')),

  // UAE coastal pearl tower & federation arch
  'uae-pearl-tower': () => R(2, 42, 44, 2.5, 1, 's')
    + R(10, 20, 6, 22, 1) + R(32, 24, 6, 18, 1, 's')
    + P('M21.5 42L23 6L24 2L25 6L26.5 42Z', 'k')
    + L('M20 34H28M21 26H27M22 18H26', 1.4, 'w')
    + G('a-pulse', C(38, 11, 4.5, 'l') + C(38, 11, 2.2, 'w'))
    + [12, 16, 20, 24, 28, 32, 36].map((x, i) => C(x, 40.2, 1.2, i % 2 ? 'w' : 'l')).join(''),

  // Ballot box with checked vote (Taiwan democratization, 1987)
  'taiwan-ballot': () => R(8, 22, 32, 21, 2.5)
    + R(13, 25, 22, 3.6, 1.8, 'k')
    + G('a-bob', T('rotate(-10 24 14)', R(17, 5, 14, 19, 1.5, 'l')
      + L('M20.5 14.5L23.2 17.2L28 11', 2.4, 'k')))
    + R(2, 42.5, 44, 2, 1, 's')
    + G('a-tw', P(star(40, 10, 4, 4, 1.4), 's'))
});

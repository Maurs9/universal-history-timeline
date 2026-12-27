/* ================= interface strings =================
   English static text stays in the markup (applyStatic restores it); dynamic text lives here in both languages. */
const nEv = (n, ro) => ro ? `${n} ${PL(n, 'eveniment', 'evenimente', 'de evenimente')}` : `${n} event${n === 1 ? '' : 's'}`;
const I18N = {
  en: {
    docTitle: 'Universal History & Learning Timeline',
    plCosmic: 'Cosmic', plPlanet: 'Whole planet', plWorld: 'Worldwide',
    only: 'only', onlyAria: 'Show only {d}', nCountries: v => `${v.n} ${v.n === 1 ? 'country' : 'countries'}`,
    stAll: 'All', stDue: 'Due for review', stNew: 'Not studied yet',
    gDifficult: 'Difficult', gReview: 'Review soon', gMastered: 'Mastered',
    gDifficultSub: 'Back tomorrow', gReviewSub: 'In a few days', gMasteredSub: 'A week or more',
    filtersBtn: 'Filters', reset: 'Reset', closeFilters: 'Close filters', done: 'Done',
    fDomains: 'Domains', fDomainsSub: 'one row each', fReview: 'Review', fReviewSub: 'spaced repetition', fReviewAria: 'Review status',
    fPlaces: 'Places', everywhere: 'Everywhere', fImpact: 'Impact', fImpactSub: 'cosmic to local',
    legend: 'Reading the chart', legendBad: 'Difficult or due now',
    legendTally: 'Events too close to show one by one: a dot each, a 10 token for every ten. Click to list them',
    noMatchList: 'No events match these filters.', resetFilters: 'Reset filters', nEvents: v => nEv(v.n), hiddenCard: 'Hidden card',
    scaleLog: '×10 per {px} px', scaleLogT: 'Logarithmic: every {px} px to the left is ten times further back in time', scaleLinT: 'Linear: equal years get equal width',
    reviewDueT: v => `Review ${v.n} due card${v.n === 1 ? '' : 's'} (R)`, reviewNoneT: 'Nothing due: practise new cards (R)',
    stShown: '<b>{n}</b> shown', stDots: '<b>{n}</b> as dots', stKey: '= 1 event', stListed: '<b>{n}</b> listed',
    stMatch: v => `<b>${v.n}</b> of ${v.m} events match`,
    stDueN: v => v.n ? `<b>${v.n}</b> due<span class="long"> for review</span>` : 'Nothing due<span class="long"> for review</span>',
    hints: 'Drag to travel · scroll to zoom · <kbd>?</kbd> shortcuts',
    saveFail: 'Progress could not be saved: browser storage is full or blocked.',
    relNow: 'now', relTomorrow: 'tomorrow', relDays: 'in {n} days', relOn: 'on {d}', gBack: 'Back {w}',
    prompts: ['Why did this happen when and where it did, and not earlier or somewhere else?', 'What would the world look like today if this had not happened?',
      'Which earlier development made this possible, and how?', 'Who gained and who lost because of this?', 'How does this connect to something you already know well?'],
    gsUnread: 'Couldn\'t read “{g}” as a date. Try 1789, 500 BCE or 66 Ma.', gsInside: 'Spot on: {y} falls inside the event.', gsSpot: 'Spot on: you said {y}.',
    gsFactor: 'Off by a factor of {f}: you said {y}; it was {was}.', gsWithin: v => `Spot on: within ${v.n} years.`,
    gsOff: v => `Off by ${nfmt(v.n)} years: you said ${v.y}.`,
    impactTag: '{s} impact', dateHidden: 'Date hidden', clue: 'Clue', guessLbl: 'When did it happen? Commit to a guess.', guessPh: 'e.g. 1789 · 500 BCE · 66 Ma',
    reveal: 'Reveal', kSpace: 'Space', recallFirst: 'Recall as much as you can first.',
    notStudied: 'Not studied yet', dueNow: 'Due for review now', nextReview: 'Next review {w}',
    rateAria: 'Rate your recall', rateFirst: 'Reveal first, then rate yourself', howWell: 'How well did you know it?', rateCard: 'Rate this card', yourReviews: 'Your reviews:',
    back: '← Back', backT: 'Back to the previous event (Backspace)', reviewOf: 'Review {i} of {n}', skip: 'Skip', resume: 'Back to review ({i} of {n})', close: 'Close',
    lCaused: '← Caused or enabled by', lLed: 'Led to →', lRel: '↔ Related',
    maskLinks: 'Connections appear once you reveal the card.', noLinks: 'No connections yet. Add them with "connections" in a JSON import.',
    maskWhy: 'Why did it matter? Recall the trajectory, then reveal.', noWhy: 'No trajectory note yet. Add one with "significance" in a JSON import.',
    inNumbers: 'In numbers', oneSymbol: 'one symbol, one unit',
    maskSources: 'Sources appear once revealed; their titles would give the answer away.', noSources: 'No sources recorded for this event.',
    wantMore: 'Want more? {btn} to add events and sources.', loadJson: 'Load custom JSON', keywords: 'Keywords',
    whyMattered: 'Why it mattered', trajectory: 'historical trajectory', explain: 'Explain it to yourself',
    notePh: 'Write it in your own words. Saved on this device.', noteAria: 'Your explanation', connected: 'Connected events', sourcesH: 'Sources &amp; further reading',
    ratedToast: 'Rated “{g}”. Next review {w}.',
    rvNew: 'Nothing is due, so this round uses new cards from your current filters.', rvFree: 'Nothing is due and you have seen every card here: free practice round.',
    rvNone: 'No events match your filters. Reset them to start a review.', rvComplete: 'Review complete', rvRound: 'Round complete',
    rvRated: v => `You rated ${v.n} card${v.n === 1 ? '' : 's'}. Difficult cards come back tomorrow; mastered cards wait longer each time you get them right.`,
    rvAgain: 'Review another round',
    cardHidden: 'Hidden card: {dom}; {pl}{date}. Open to test yourself.', dateHiddenLc: 'date hidden', openHidden: 'Open a hidden card', openX: 'Open {x}',
    tallyAria: v => `${v.n} more ${v.d.toLowerCase()} events${v.y ? ' around ' + v.y : ''}. Opens a list.`, tallyTitle: '{n} events overlap here (one dot each): click to list them',
    nothingH: 'Nothing matches', nothingP: v => `No events fit these filters${v.q ? ` and the search “${v.q}”` : ''}. Widen a filter or reset them all.`, clearSearch: 'Clear search',
    aHiddenCard: 'a hidden card', earlier: 'earlier', later: 'later', quietH: 'A quiet stretch of time',
    quietP: 'None of the {n} matching events fall in this window.', nearest: 'The nearest is {x}, {dir}.', showMatching: 'Show matching events',
    datesHidden: 'Dates hidden while you study', today: 'Today', todayLc: 'today',
    peekAria: 'Overlapping events', peekHead: '{n} events here', zIn: 'Zoom in',
    studyOn: 'Study mode on: titles are hidden. Open a pictogram to test yourself.', studyOff: 'Study mode off: everything is visible again.',
    exported: 'Saved a file with every event, your ratings, notes, activity and path places.', noImported: 'There are no imported events to remove.',
    confirmClear: v => `Remove ${v.n} imported event${v.n === 1 ? '' : 's'}? The built-in events and your progress stay.`, cleared: 'Imported events removed.',
    confirmReset: 'Erase every rating, note, answer and path place on this device? This cannot be undone.', progressReset: 'Learning progress reset.',
    impBadJson: 'not valid JSON', impNoList: 'expected an array of events, or an object with an "events" array', impItem: 'item {n}',
    impAdded: '{n} added', impUpdated: '{n} updated', impSame: '{n} already in the timeline', impProg: v => `${v.n} review record${v.n === 1 ? '' : 's'} merged`, impNothing: 'Nothing was imported',
    impSkipped: '{n} skipped', impSession: 'kept for this session only because browser storage is full',
    impIssues: v => `${v.n} entr${v.n === 1 ? 'y' : 'ies'} could not be imported. Valid entries were added; fix these and load the file again.`,
    impMore: '…and {n} more in the browser console.', sugEmpty: 'No matching events. Try a place, a century or a keyword.',
    openToTest: 'Open it to test yourself', noteSaved: 'Saved on this device', noteFail: 'Not saved: browser storage is full',
    paused: 'Review paused: {n} of {m} cards rated.', ofN: '{a} of {n}',
    nPlaces: '{n} places', morePlaces: '+{n} more',
    wdKnown: 'already in the timeline', wdImportN: v => `Import ${v.n} event${v.n === 1 ? '' : 's'}`, wdSearching: 'Searching Wikidata…',
    wdFound: v => `${v.n} results${v.k ? `, ${v.k} already in the timeline` : ''}. Review them before importing.`, wdNone: 'No results. Try another type, country or range of years.',
    wdError: 'Wikidata could not be reached ({m}). This needs an internet connection.', wdImported: v => `${v.n} imported. They now appear on the timeline, map and list.`, wdAnyCountry: 'Any country',
    fTopics: 'Categories', fTopicsSub: 'any of', clearSel: 'Clear', fSapiens: 'Sapiens lens', fSapiensSub: 'Harari\'s periods', fLens: 'Lenses', fNexusSub: 'Nexus & Homo Deus: information networks', lensSapiens: 'Sapiens', lensNexus: 'Nexus', nexLens: 'Nexus · {x}', lensBig: 'Big History', fBigSub: 'David Christian\'s 8 thresholds', bigLens: 'Big History · {x}', lensSilk: 'Silk Roads', fSilkSub: 'after Frankopan\'s The Silk Roads', silkLens: 'Silk Roads · {x}',
    fPaths: 'Learning paths', fPathsSub: 'guided', pathSteps: v => `${v.n} linked steps`, filterBy: 'Show only: {x}', sapLens: 'Sapiens · {x}',
    pathOf: 'Step {i} of {n}', pathPrev: 'Previous step', pathNext: 'Next', pathFinish: 'Finish', pathResume: 'Back to the path ({i} of {n})',
    pathDone: 'Path complete: {x}. Explore the linked events on the timeline.', nowShowing: 'Showing: {x}. Reset filters to see everything.', periodsKey: 'Periods', periodsMore: 'Some periods overlap too much to show; filter by a place to see all of its periods.',
    during: 'During', periodGo: 'Show this period on the timeline', periodsOn: 'Periods on: empires, dynasties and states appear above the rows.', periodsOff: 'Periods hidden.', trayHead: 'Not tied to one country:', trayNone: 'Every matching event here has a country.', elsewhere: 'Other places',
    mapAllTime: 'All of history', mapRange: '{a} – {b}', stMap: v => `<b>${v.n}</b> on the map`, stTray: v => `<b>${v.n}</b> in wider areas`,
    mapHints: 'Pick a region · click a pin to see its events',
    copyLinkEv: 'Copy link to this event', linkCopied: 'Link copied: it opens this exact view.',
    linkCopiedLocal: 'Link copied. It opens this view on this computer; host the file online to share it with others.', linkFail: 'Could not copy. Copy the address bar instead.', onlyJson: 'Only .json files can be imported.', langChanged: 'Language: English',
    errNotObj: 'entry is not an object', errNoTitle: 'missing "title"', errDate: 'unreadable date',
    errDomain: 'no recognised domain (use science, languages, geography, wars, art or philosophy)',
    thinkH: 'Think it through', thinkWrite: 'Write your answer below', bs_significance: 'Historical significance', bs_evidence: 'Evidence', bs_continuity: 'Continuity and change', bs_cause: 'Cause and consequence', bs_perspective: 'Historical perspective', bs_ethics: 'Ethical dimension',
    chapEnd: 'End of chapter. Can you order what you just saw?', orderChapter: 'Put this chapter in order', rvOrder: 'Put these in order',
    ordCheck: 'Check order', ordAgain: 'New round', ordScore: '{n} of {m} in the right place. The dates are shown; try a new round.', ordPerfect: 'All in order. Well done!',
    ordUp: 'Move {x} earlier', ordDown: 'Move {x} later', ordRight: 'right place', ordWrong: 'wrong place', ordShould: 'belongs at {n}', ordNone: 'Too few events to order. Widen the filters.',
    ordFromFilters: 'From the events that match your filters', ordFromAll: 'From the whole timeline', ordFromReview: 'From your review session',
    mOrder: 'Chronology quiz…', zoomAria: 'Zoom', impRec: 'study record merged',
  },
  ro: {
    docTitle: 'Istoria universală · Cronologie pentru învățare',
    plCosmic: 'Cosmic', plPlanet: 'Întreaga planetă', plWorld: 'Mondial',
    only: 'doar', onlyAria: 'Arată doar {d}', nCountries: v => `${v.n} ${PL(v.n, 'țară', 'țări', 'de țări')}`,
    stAll: 'Toate', stDue: 'De recapitulat', stNew: 'Nestudiate încă',
    gDifficult: 'Dificil', gReview: 'Revăd curând', gMastered: 'Stăpânit',
    gDifficultSub: 'Revine mâine', gReviewSub: 'Peste câteva zile', gMasteredSub: 'O săptămână sau mai mult',
    filtersBtn: 'Filtre', reset: 'Resetează', closeFilters: 'Închide filtrele', done: 'Gata',
    fDomains: 'Domenii', fDomainsSub: 'câte un rând', fReview: 'Recapitulare', fReviewSub: 'repetiție spațiată', fReviewAria: 'Stadiul recapitulării',
    fPlaces: 'Locuri', everywhere: 'Peste tot', fImpact: 'Impact', fImpactSub: 'de la cosmic la local',
    legend: 'Cum citești graficul', legendBad: 'Dificil sau de recapitulat acum',
    legendTally: 'Evenimente prea apropiate ca să apară separat: câte un punct pentru fiecare, un jeton „10” la fiecare zece. Apasă ca să le vezi lista',
    noMatchList: 'Niciun eveniment nu corespunde acestor filtre.', resetFilters: 'Resetează filtrele', nEvents: v => nEv(v.n, true), hiddenCard: 'Card ascuns',
    scaleLog: '×10 la {px} px', scaleLogT: 'Logaritmic: la fiecare {px} px spre stânga ești de zece ori mai departe în trecut', scaleLinT: 'Liniar: fiecare an ocupă aceeași lățime',
    reviewDueT: v => `Recapitulează ${v.n} ${PL(v.n, 'card', 'carduri', 'de carduri')} (R)`, reviewNoneT: 'Nimic de recapitulat: exersează carduri noi (R)',
    stShown: '<b>{n}</b> afișate', stDots: '<b>{n}</b> ca puncte', stKey: '= 1 eveniment', stListed: '<b>{n}</b> în listă',
    stMatch: v => `<b>${v.n}</b> din ${nEv(v.m, true)} ${v.n === 1 ? 'se potrivește' : 'se potrivesc'}`,
    stDueN: v => v.n ? `<b>${v.n}</b> de recapitulat` : '<span class="long">Nimic de recapitulat</span>',
    hints: 'Trage pentru a călători · derulează pentru zoom · <kbd>?</kbd> scurtături',
    saveFail: 'Progresul nu a putut fi salvat: spațiul de stocare al browserului e plin sau blocat.',
    relNow: 'acum', relTomorrow: 'mâine', relDays: 'peste {n} zile', relOn: 'pe {d}', gBack: 'Revine {w}',
    prompts: ['De ce s-a întâmplat atunci și acolo, și nu mai devreme sau în altă parte?', 'Cum ar arăta lumea de azi dacă acest lucru nu s-ar fi întâmplat?',
      'Ce evoluție anterioară a făcut posibil acest lucru și cum?', 'Cine a câștigat și cine a pierdut de pe urma acestui eveniment?', 'Cum se leagă de ceva ce știi deja bine?'],
    gsUnread: 'Nu am putut citi „{g}” ca dată. Încearcă 1789, 500 î.Hr. sau 66 Ma.', gsInside: 'Exact: {y} se încadrează în intervalul evenimentului.', gsSpot: 'Exact: ai spus {y}.',
    gsFactor: 'Ai greșit cu un factor de {f}: ai spus {y}; a fost {was}.', gsWithin: v => `Exact: la cel mult ${v.n} ${PL(v.n, 'an', 'ani', 'de ani')} distanță.`,
    gsOff: v => `Ai greșit cu ${nfmt(v.n)} ${PL(v.n, 'an', 'ani', 'de ani')}: ai spus ${v.y}.`,
    impactTag: v => `Impact ${v.s.toLowerCase()}`, dateHidden: 'Dată ascunsă', clue: 'Indiciu', guessLbl: 'Când s-a întâmplat? Riscă un răspuns.', guessPh: 'de ex. 1789 · 500 î.Hr. · 66 Ma',
    reveal: 'Dezvăluie', kSpace: 'Spațiu', recallFirst: 'Mai întâi amintește-ți cât mai mult.',
    notStudied: 'Nestudiat încă', dueNow: 'De recapitulat acum', nextReview: 'Următoarea recapitulare: {w}',
    rateAria: 'Evaluează cât de bine ți-ai amintit', rateFirst: 'Dezvăluie întâi, apoi evaluează-te', howWell: 'Cât de bine l-ai știut?', rateCard: 'Evaluează acest card', yourReviews: 'Recapitulările tale:',
    back: '← Înapoi', backT: 'Înapoi la evenimentul anterior (Backspace)', reviewOf: 'Cardul {i} din {n}', skip: 'Sari peste', resume: 'Înapoi la recapitulare ({i} din {n})', close: 'Închide',
    lCaused: '← Cauzat sau făcut posibil de', lLed: 'A dus la →', lRel: '↔ Conexe',
    maskLinks: 'Legăturile apar după ce dezvălui cardul.', noLinks: 'Nicio legătură încă. Adaugă-le cu „connections” într-un import JSON.',
    maskWhy: 'De ce a contat? Amintește-ți traiectoria, apoi dezvăluie.', noWhy: 'Nicio notă despre traiectorie încă. Adaug-o cu „significance” într-un import JSON.',
    inNumbers: 'În cifre', oneSymbol: 'un simbol, o unitate',
    maskSources: 'Sursele apar după dezvăluire; titlurile lor ar trăda răspunsul.', noSources: 'Nicio sursă înregistrată pentru acest eveniment.',
    wantMore: 'Vrei mai mult? {btn} pentru a adăuga evenimente și surse.', loadJson: 'Încarcă JSON propriu', keywords: 'Cuvinte-cheie',
    whyMattered: 'De ce a contat', trajectory: 'traiectoria istorică', explain: 'Explică pe înțelesul tău',
    notePh: 'Scrie cu propriile cuvinte. Se salvează pe acest dispozitiv.', noteAria: 'Explicația ta', connected: 'Evenimente legate', sourcesH: 'Surse și lecturi suplimentare',
    ratedToast: 'Ai ales „{g}”. Următoarea recapitulare: {w}.',
    rvNew: 'Nu ai nimic de recapitulat, așa că runda aceasta folosește carduri noi din filtrele actuale.', rvFree: 'Nu ai nimic de recapitulat și ai văzut toate cardurile de aici: rundă de exercițiu liber.',
    rvNone: 'Niciun eveniment nu corespunde filtrelor. Resetează-le ca să începi o recapitulare.', rvComplete: 'Recapitulare încheiată', rvRound: 'Rundă încheiată',
    rvRated: v => `Ai evaluat ${v.n} ${PL(v.n, 'card', 'carduri', 'de carduri')}. Cardurile dificile revin mâine; cele stăpânite, tot mai rar, cu fiecare răspuns corect.`,
    rvAgain: 'Încă o rundă',
    cardHidden: 'Card ascuns: {dom}; {pl}{date}. Deschide-l ca să te testezi.', dateHiddenLc: 'dată ascunsă', openHidden: 'Deschide un card ascuns', openX: 'Deschide {x}',
    tallyAria: v => `Încă ${nEv(v.n, true)} (${v.d.toLowerCase()})${v.y ? ' în jurul anului ' + v.y : ''}. Se deschide o listă.`,
    tallyTitle: v => `${nEv(v.n, true)} se suprapun aici (câte un punct): apasă ca să le vezi lista`,
    nothingH: 'Niciun rezultat', nothingP: v => `Niciun eveniment nu se potrivește acestor filtre${v.q ? ` și căutării „${v.q}”` : ''}. Lărgește un filtru sau resetează-le pe toate.`, clearSearch: 'Șterge căutarea',
    aHiddenCard: 'un card ascuns', earlier: 'mai devreme', later: 'mai târziu', quietH: 'Un interval liniștit',
    quietP: v => `Filtrele actuale cuprind ${nEv(v.n, true)}, dar niciunul nu se află în acest interval.`, nearest: 'Cel mai apropiat este {x}, {dir}.', showMatching: 'Arată evenimentele potrivite',
    datesHidden: 'Datele sunt ascunse cât timp înveți', today: 'Azi', todayLc: 'azi',
    peekAria: 'Evenimente suprapuse', peekHead: v => `${nEv(v.n, true)} aici`, zIn: 'Mărește',
    studyOn: 'Modul studiu e pornit: titlurile sunt ascunse. Deschide o pictogramă ca să te testezi.', studyOff: 'Modul studiu e oprit: totul e din nou vizibil.',
    exported: 'Am salvat un fișier cu toate evenimentele, evaluările, notițele, activitatea și locurile din trasee.', noImported: 'Nu există evenimente importate de șters.',
    confirmClear: v => `Ștergi ${nEv(v.n, true)} ${v.n === 1 ? 'importat' : 'importate'}? Evenimentele predefinite și progresul tău rămân.`, cleared: 'Evenimentele importate au fost șterse.',
    confirmReset: 'Ștergi toate evaluările, notițele, răspunsurile și locurile din trasee de pe acest dispozitiv? Acțiunea nu poate fi anulată.', progressReset: 'Progresul a fost resetat.',
    impBadJson: 'JSON invalid', impNoList: 'se aștepta o listă de evenimente sau un obiect cu o listă „events”', impItem: 'elementul {n}',
    impAdded: '{n} adăugate', impUpdated: '{n} actualizate', impSame: '{n} deja în cronologie', impProg: 'înregistrări de recapitulare îmbinate: {n}', impNothing: 'Nu s-a importat nimic',
    impSkipped: '{n} omise', impSession: 'păstrate doar pentru această sesiune, deoarece stocarea browserului e plină',
    impIssues: v => `${v.n} ${PL(v.n, 'intrare nu a putut fi importată', 'intrări nu au putut fi importate', 'de intrări nu au putut fi importate')}. Intrările valide au fost adăugate; corectează-le pe celelalte și încarcă din nou fișierul.`,
    impMore: '…și încă {n} în consola browserului.', sugEmpty: 'Niciun eveniment potrivit. Încearcă un loc, un secol sau un cuvânt-cheie.',
    openToTest: 'Deschide-l ca să te testezi', noteSaved: 'Salvat pe acest dispozitiv', noteFail: 'Nesalvat: stocarea browserului e plină',
    paused: v => `Recapitulare în pauză: ${v.n} din ${v.m} ${PL(v.m, 'card evaluat', 'carduri evaluate', 'de carduri evaluate')}.`, ofN: '{a} din {n}',
    nPlaces: v => `${v.n} ${PL(v.n, 'loc', 'locuri', 'de locuri')}`, morePlaces: 'și încă {n}',
    wdKnown: 'deja în cronologie', wdImportN: v => `Importă ${nEv(v.n, true)}`, wdSearching: 'Se caută în Wikidata…',
    wdFound: v => `${v.n} ${PL(v.n, 'rezultat', 'rezultate', 'de rezultate')}${v.k ? `, din care ${v.k} deja în cronologie` : ''}. Verifică-le înainte de import.`, wdNone: 'Niciun rezultat. Încearcă alt tip, altă țară sau alt interval de ani.',
    wdError: 'Nu am putut accesa Wikidata ({m}). E nevoie de conexiune la internet.', wdImported: v => `Am importat ${nEv(v.n, true)}. Apar acum pe cronologie, pe hartă și în listă.`, wdAnyCountry: 'Orice țară',
    mWikidata: 'Importă din Wikidata…', wdTitle: 'Import din Wikidata', wdIntro: 'Caută în Wikidata, baza de cunoștințe liberă din spatele Wikipediei, mai multe evenimente. Rezultatele cele mai citate apar primele; bifează-le pe cele dorite și importă-le. E nevoie de internet; datele sunt CC0.',
    wdType: 'Tip', wdCountry: 'Țară', wdFrom: 'Din anul', wdTo: 'Până în anul', wdLimit: 'Cel mult', wdSearch: 'Caută', wdToggleAll: 'Selectează tot / nimic',
    fTopics: 'Categorii', fTopicsSub: 'oricare dintre', clearSel: 'Șterge', fSapiens: 'Lentila Sapiens', fSapiensSub: 'perioadele lui Harari', fLens: 'Lentile', fNexusSub: 'Nexus și Homo Deus: rețele de informație', lensSapiens: 'Sapiens', lensNexus: 'Nexus', nexLens: 'Nexus · {x}', lensBig: 'Big History', fBigSub: 'cele 8 praguri ale lui David Christian', bigLens: 'Big History · {x}', lensSilk: 'Drumurile mătăsii', fSilkSub: 'după Drumurile mătăsii de Frankopan', silkLens: 'Drumurile mătăsii · {x}',
    fPaths: 'Trasee de învățare', fPathsSub: 'ghidate', pathSteps: v => `${v.n} ${PL(v.n, 'pas legat', 'pași legați', 'de pași legați')}`, filterBy: 'Arată doar: {x}', sapLens: 'Sapiens · {x}',
    pathOf: 'Pasul {i} din {n}', pathPrev: 'Pasul anterior', pathNext: 'Înainte', pathFinish: 'Încheie', pathResume: 'Înapoi la traseu ({i} din {n})',
    pathDone: 'Traseu încheiat: {x}. Explorează evenimentele legate pe cronologie.', nowShowing: 'Se afișează: {x}. Resetează filtrele ca să vezi tot.', periodsKey: 'Perioade', periodsMore: 'Unele perioade se suprapun prea mult ca să apară toate; filtrează după un loc ca să-i vezi toate perioadele.',
    during: 'Contemporan cu', periodGo: 'Arată această perioadă pe cronologie', periodsOn: 'Perioadele sunt vizibile: imperiile, dinastiile și statele apar deasupra rândurilor.', periodsOff: 'Perioadele sunt ascunse.',
    periodsBtn: 'Perioade', periodsT: 'Arată imperiile, dinastiile și statele ca intervale (P)', trayHead: 'Nelegate de o singură țară:', trayNone: 'Toate evenimentele potrivite de aici au o țară.', elsewhere: 'Alte locuri',
    mapAllTime: 'Toată istoria', mapRange: '{a} – {b}', stMap: v => `<b>${v.n}</b> pe hartă`, stTray: v => `<b>${v.n}</b> în zone mai largi`,
    mapHints: 'Alege o regiune · apasă pe un reper ca să-i vezi evenimentele',
    vMap: 'Hartă', vMapT: 'Harta locurilor în care s-au petrecut evenimentele (V)', mapAria: 'Harta evenimentelor', regionAria: 'Regiune',
    rWorld: 'Lumea', rEurope: 'Europa', rAfrica: 'Africa', rAsia: 'Asia', rAmericas: 'Americile', rOceania: 'Oceania', allTime: 'Toată istoria',
    mapEmpty: 'Niciun eveniment potrivit în această fereastră de timp. Bifează „Toată istoria” sau lărgește filtrele.',
    copyLinkEv: 'Copiază linkul către acest eveniment', linkCopied: 'Link copiat: duce exact la această vizualizare.',
    linkCopiedLocal: 'Link copiat. Duce la această vizualizare pe acest calculator; ca să-l trimiți altora, publică fișierul online.', linkFail: 'Nu am putut copia. Copiază adresa din bara browserului.', onlyJson: 'Se pot importa doar fișiere .json.', langChanged: 'Limba: română',
    errNotObj: 'intrarea nu este un obiect', errNoTitle: 'lipsește „title”', errDate: 'dată ilizibilă',
    errDomain: 'niciun domeniu recunoscut (folosește science, languages, geography, wars, art sau philosophy)',

    /* static markup */
    skipLink: 'Sari la cronologie', brand: 'Istoria universală <span>Cronologie pentru învățare</span>',
    searchPh: 'Caută evenimente, locuri, idei…', searchAria: 'Caută în cronologie', suggestAria: 'Evenimente potrivite',
    studyTitle: 'Modul studiu: ascunde titlurile, datele sau consecințele (S)', studyLbl: 'Modul studiu', reviewLbl: 'Recapitulează',
    moreAria: 'Mai multe opțiuni', zoomAria: 'Zoom', impRec: 'date de studiu îmbinate',
    mImport: 'Încarcă JSON propriu…', mExport: 'Exportă evenimentele și progresul', mTemplate: 'Descarcă șablonul JSON', mCopyLink: 'Copiază linkul către această vizualizare', mTheme: 'Temă',
    mAuto: 'Ca sistemul', mLight: 'Luminoasă', mDark: 'Întunecată', mHelp: 'Scurtături și cum funcționează',
    mClear: 'Șterge evenimentele importate', mReset: 'Resetează progresul',
    tbAria: 'Comenzile cronologiei', zoomLevel: 'Nivel de zoom',
    pCosmic: 'Cosmic<span class="long"> și geologic</span>', pCosmicT: 'Marea istorie: 13,8 miliarde de ani pe scară logaritmică (1)',
    pAncient: 'Preistorie<span class="long"> și Antichitate</span>', pAncientT: '12.500 î.Hr. – 700 d.Hr. (2)',
    pModern: 'Modern<span class="long"> și detaliat</span>', pModernT: '1380 – azi (3)',
    timeScale: 'Scara timpului', logL: 'Log<span class="long">aritmic</span>', logT: 'Fiecare pas spre stânga duce de zece ori mai departe în trecut (L)',
    linL: 'Liniar', linT: 'Fiecare an ocupă aceeași lățime (L)',
    zOut: 'Micșorează', zOutT: 'Micșorează (−)', zInT: 'Mărește (+)', zFit: 'Încadrează toate evenimentele potrivite', zFitT: 'Încadrează toate evenimentele potrivite (F)',
    viewAria: 'Vizualizare', vTimeline: 'Cronologie', vTimelineT: 'Cronologie (V)', vList: 'Listă', vListT: 'Listă cronologică (V)',
    sbHide: 'Ascunde:', sbTitles: 'Titlurile', sbDates: 'Datele', sbWhy: 'De ce a contat',
    sbHint: 'Deschide o pictogramă, amintește-ți, dezvăluie, apoi evaluează-te.', startReview: 'Începe recapitularea',
    erasAria: 'Salt la o epocă', chartRole: 'cronologie',
    chartAria: 'Grafic cronologic cu câte un rând pentru fiecare domeniu. Trage sau folosește săgețile pentru a te deplasa în timp; plus și minus pentru zoom; Tab trece de la un eveniment la altul.',
    listAria: 'Lista cronologică a evenimentelor', ovAria: 'Privire de ansamblu asupra întregii istorii, pe scară logaritmică. Trage fereastra pentru a te deplasa în timp.',
    importReport: 'Raport de import', dropHint: 'Lasă aici fișierul JSON pentru a adăuga evenimente',
    helpBody: `
    <h3>Cum citești graficul</h3>
    <p>Fiecare rând este un domeniu și fiecare pictogramă un eveniment, așezat la momentul lui în timp. Treci cu mouse-ul peste o pictogramă ca să vezi titlul complet, cauzele și consecințele ei, desenate ca fire. Evenimentele prea apropiate ca să apară separat devin un șir de puncte sub rând: câte un punct pentru fiecare eveniment și un jeton „10” la fiecare zece. Apasă pe el ca să vezi lista sau mărește.</p>
    <h3>Categorii, lentile de carte și trasee de învățare</h3>
    <p><b>Categoriile</b> traversează cele șase rânduri: alege Biologie, Chimie, Fizică, Medicină, Descoperiri științifice, Invenții și tehnologie, Bani și comerț și altele; mai multe categorii se combină cu „sau”. <b>Lentila Sapiens</b> grupează evenimentele după perioadele din <i>Sapiens. Scurtă istorie a omenirii</i> de Yuval Noah Harari: înainte de oameni, speciile umane, revoluțiile cognitivă, agricolă și științifică și unificarea omenirii. Lentila <b>Nexus · Homo Deus</b> urmează cărțile lui ulterioare prin istoria rețelelor de informații: înainte de oameni, povești, documente, tipar, mass-media și rețele anorganice (calculatoare și IA). <b>Big History</b> urmează cele opt praguri de complexitate crescândă ale lui David Christian, de la Big Bang la revoluția modernă, iar <b>Drumurile mătăsii</b>, inspirată de cartea lui Peter Frankopan, adună evenimentele rețelelor de comerț, credință și putere care au legat Asia, Africa și Europa. <b>Traseele de învățare</b> te poartă pas cu pas prin evenimente legate și explică fiecare legătură; folosește ← și → ca să înaintezi. La „Evenimente legate”, fiecare legătură spune de ce cele două evenimente merg împreună.</p>
    <h3>Perioade, hartă, calendar și linkuri</h3>
    <p><b>Perioadele</b> (imperii, dinastii, state) apar ca bare gri deasupra rândurilor; filtrează după un loc ca să le vezi pe ale lui. Apasă pe una ca să o încadrezi. Fișa unui eveniment arată perioadele în care s-a petrecut. <b>Harta</b> arată unde au avut loc evenimentele potrivite din fereastra de timp curentă; bifează „Toată istoria” ca să le vezi pe toate. Din meniul ⋯ poți schimba calendarul la <b>Era Umană (+10.000)</b> (unde 10.000 î.Hr. devine anul 0 HE) și poți porni turul <b>Redă prin timp</b>. Adresa din browser duce mereu exact la ce vezi: copiaz-o din meniul ⋯ sau cu butonul de link al unui eveniment.</p>
    <h3>Tastatură</h3>
    <dl class="keys">
      <dt><kbd>/</kbd></dt><dd>Căutare</dd>
      <dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Deplasare în timp (cu graficul selectat) sau între evenimente</dd>
      <dt><kbd>+</kbd> <kbd>−</kbd> <kbd>F</kbd></dt><dd>Mărește, micșorează, încadrează toate evenimentele potrivite</dd>
      <dt><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd></dt><dd>Nivelurile de zoom: cosmic, preistorie și Antichitate, modern (într-un eveniment: evaluează-l)</dd>
      <dt><kbd>L</kbd> · <kbd>V</kbd></dt><dd>Comută scara logaritmică/liniară · trece pe rând prin cronologie, listă și hartă</dd>
      <dt><kbd>P</kbd></dt><dd>Arată sau ascunde perioadele (imperii, dinastii, state)</dd>
      <dt><kbd>S</kbd> · <kbd>R</kbd></dt><dd>Comută modul studiu · începe o recapitulare</dd>
      <dt><kbd>E</kbd></dt><dd>Deschide „Învață”: sesiunea de azi, exercițiile și progresul</dd>
      <dt><kbd>Spațiu</kbd></dt><dd>Dezvăluie un card ascuns sau pune pauză la turul „Redă prin timp”</dd>
      <dt><kbd>Backspace</kbd></dt><dd>Înapoi la evenimentul anterior pe care l-ai urmat</dd>
      <dt><kbd>?</kbd> · <kbd>Esc</kbd></dt><dd>Deschide acest ajutor · închide fișa, panoul sau oprește turul</dd>
    </dl>
    <h3>Metoda de învățare</h3>
    <ul>
      <li><b>Reamintire activă.</b> Modul studiu ascunde titlurile, datele sau „De ce a contat”. Încearcă să-ți amintești înainte să dezvălui: a extrage informația din memorie o fixează mai bine decât recitirea.</li>
      <li><b>Repetiție spațiată.</b> Evaluează fiecare card ca <i>Dificil</i>, <i>Revăd curând</i> sau <i>Stăpânit</i>; fiecare buton arată când revine cardul. Programarea folosește FSRS, un algoritm deschis, bazat pe cercetare, care estimează cât de repede uiți fiecare card și ți-l readuce chiar înainte să-l uiți, țintind o reamintire de 90%: cardurile grele revin în câteva zile, cele bine știute după săptămâni sau luni. Filtrul <i>De recapitulat</i> și butonul Recapitulează aduc cardurile înapoi la momentul potrivit.</li>
      <li><b>Interogare elaborativă.</b> Fiecare eveniment te întreabă de ce a contat și îți lasă loc să explici cu propriile cuvinte.</li>
      <li><b>Legături cauzale.</b> Evenimentele legate arată ce a dus la ce; urmează-le ca pe un traseu.</li>
      <li><b>Codare duală.</b> Fiecare eveniment are propria pictogramă animată, colorată după domeniu, iar unele își arată cifrele ca șiruri de simboluri Isotype.</li>
      <li><b>Gândire istorică.</b> Fiecare pas al unui traseu pune o întrebare construită pe cele șase concepte de gândire istorică ale lui Peter Seixas: semnificație, dovezi, continuitate și schimbare, cauză și consecință, perspectivă și dimensiunea etică.</li>
      <li><b>Test de cronologie.</b> La sfârșitul unui capitol de traseu, după o recapitulare sau din meniul ⋯, pune cinci evenimente în ordine și verifică-te; datele apar abia după verificare.</li>
      <li><b>Intercalare.</b> Recapitulările amestecă cardurile din epoci și domenii diferite.</li>
      <li><b>Un plan zilnic.</b> <i>Învață</i> alcătuiește o sesiune de vreo zece minute: recapitulările scadente, câteva evenimente noi pe care le citești și le evaluezi, apoi un exercițiu. Tot acolo vezi ce știi pe epoci și domenii, unde ai ajuns în fiecare traseu și poți salva o copie de rezervă a progresului.</li>
      <li><b>Exerciții.</b> În <i>Învață → Exersează</i> alegi mai întâi din ce exersezi (tot, filtrele actuale, o epocă sau greșelile recente), apoi exercițiul.</li>
    </ul>
    <h3>Adaugă-ți propriile evenimente</h3>
    <p><b>Importă din Wikidata</b> (meniul ⋯) caută în baza de date deschisă Wikidata bătălii, tratate, revoluții, cutremure, epidemii și altele, după țară și ani, și adaugă ce bifezi, cu linkuri Wikipedia în engleză și română. Are nevoie de internet; rezultatele sunt atât de bune cât sunt intrările din Wikidata, așa că verifică-le. Sau folosește <b>Încarcă JSON propriu</b> (sau trage un fișier .json oriunde). Importurile se salvează pe acest dispozitiv și se îmbină după <code>id</code>, deci un import repetat actualizează evenimentele. <b>Descarcă șablonul JSON</b> îți oferă un exemplu comentat. Textele în română se pun în <code>"i18n": { "ro": { … } }</code>. Un eveniment minimal:</p>
    <pre>{ "events": [ {
  "id": "union-1859", "title": "Union of Moldavia and Wallachia",
  "short": "Union of 1859",       // etichetă scurtă opțională pe grafic; în rest apare titlul
  "date": { "year": 1859 },   // sau "1859", "500 BCE", "66 Ma", { "ka": 300 }
  "domains": ["wars"],        // science · languages · geography · wars · art · philosophy
  "places": ["RO"],           // coduri ISO de țară, continente sau "global"
  "art": "handshake",         // pictogramă opțională; dedusă din titlu dacă lipsește
  "summary": "…", "significance": "…",
  "i18n": { "ro": { "title": "Unirea Principatelor", "short": "Unirea din 1859", "summary": "…" } },  // traduceri opționale
  "connections": [{ "id": "revolutions-1848", "rel": "caused_by" }],
  "sources": [{ "title": "…", "publisher": "Wikipedia", "url": "https://…" }]
} ] }</pre>
    <h3>Arhitectură</h3>
    <p>Un canvas desenează straturile dense (rândurile domeniilor, coloanele epocilor, axa, firele, privirea de ansamblu); doar pictogramele vizibile devin butoane, așa că aplicația rămâne rapidă și accesibilă chiar și cu mii de evenimente. Timpul e transformat în poziție printr-o singură funcție (ani pe scară liniară sau −log₁₀ din numărul de ani până azi), așa că schimbarea scării se poate anima lin. Progresul, notițele, importurile și preferințele se păstrează în <code>localStorage</code>.</p>
  `,
    thinkH: 'Gândește istoric', thinkWrite: 'Scrie-ți răspunsul mai jos', bs_significance: 'Semnificație istorică', bs_evidence: 'Dovezi și surse', bs_continuity: 'Continuitate și schimbare', bs_cause: 'Cauză și consecință', bs_perspective: 'Perspectivă istorică', bs_ethics: 'Dimensiunea etică',
    chapEnd: 'Sfârșit de capitol. Poți ordona ce tocmai ai văzut?', orderChapter: 'Pune capitolul în ordine', rvOrder: 'Pune-le în ordine',
    ordCheck: 'Verifică ordinea', ordAgain: 'Rundă nouă', ordScore: '{n} din {m} la locul lor. Datele sunt afișate; încearcă o rundă nouă.', ordPerfect: 'Toate sunt în ordine. Bravo!',
    ordUp: 'Mută {x} mai devreme', ordDown: 'Mută {x} mai târziu', ordRight: 'la locul lui', ordWrong: 'nu e la locul lui', ordShould: 'locul corect: {n}', ordNone: 'Prea puține evenimente de ordonat. Lărgește filtrele.',
    ordFromFilters: 'Din evenimentele care se potrivesc filtrelor', ordFromAll: 'Din toată cronologia', ordFromReview: 'Din sesiunea de recapitulare',
    mOrder: 'Test de cronologie…', ordTitle: 'Pune-le în ordine', ordIntro: 'Trage evenimentele sau folosește săgețile, de la cel mai vechi (sus) la cel mai recent (jos). Apoi verifică.', ordEarliest: 'Cel mai vechi', ordLatest: 'Cel mai recent',
  },
};



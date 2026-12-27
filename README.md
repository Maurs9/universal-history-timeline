# Universal History & Learning Timeline

**[Deschide site-ul](https://maurs9.github.io/universal-history-timeline/)**

Explorează istoria universală în română sau engleză. Urmărește evenimentele pe axa timpului, compară-le pe hartă sau parcurge un traseu tematic, precum istoria României ori istoria științei.

## Cum începi

1. Descarcă [index.html](https://raw.githubusercontent.com/Maurs9/universal-history-timeline/main/index.html) și deschide fișierul în browser. Dacă vezi codul sursă, salvează pagina cu extensia `.html`.
2. Caută un eveniment și deschide fișa lui pentru a vedea de ce a contat, ce legături are cu alte evenimente și ce surse poți consulta.
3. Încearcă exercițiile și revino pentru recapitulări la intervale adaptate răspunsurilor tale.

Aplicația funcționează offline, fără instalare sau server. Browserul păstrează progresul local. Exportă o copie de siguranță înainte să schimbi dispozitivul, să ștergi datele browserului sau să treci de la fișierul local la site. Importă apoi copia în noua versiune.

## Ce include aplicația

- **621 evenimente, 79 perioade și 7 trasee de învățare** (Sapiens, istoria științei, Nexus · Homo Deus, Big History, Drumurile mătăsii, România, lupta pentru drepturi).
- **3 vizualizări sincronizate**: cronologie (scară logaritmică și liniară, cu bare pentru imperii și state), listă cronologică și hartă interactivă.
- **4 lentile tematice**: Sapiens, Nexus · Homo Deus, Big History (8 praguri) și Drumurile mătăsii.
- **Învățare activă și FSRS-5**: mod studiu, recapitulare spațiată, 5 exerciții (inclusiv test de cronologie), plan zilnic și copie de rezervă JSON.
- **Calendar Era Umană (+10.000)** și tur **Redă prin timp** (meniul `⋯`).
- **Import din Wikidata** (opțional, necesită internet) și import JSON propriu; în rest aplicația funcționează complet offline.
- **Scurtături principale**: `/` căutare · `←`/`→` deplasare · `+`/`−`/`F` zoom · `L`/`V` scară/vizualizare · `S`/`R`/`E` studiu/recapitulare/Învățare · `Spațiu` dezvăluie sau pauză tur · `?`/`Esc` ajutor sau închide.

## Publicare pe GitHub Pages

GitHub Pages servește fișierul `index.html` din rădăcina ramurii [gh-pages](https://github.com/Maurs9/universal-history-timeline/tree/gh-pages). După o modificare pe `main`, publică și fișierul actualizat pe `gh-pages` pentru a actualiza site-ul.

## Dezvoltare și teste

Folosește Node.js 22, la fel ca în [fluxul de verificare GitHub Actions](.github/workflows/check.yml). Rulează comenzile din rădăcina proiectului.

```sh
npm ci
npx playwright install --with-deps chromium
npm test
```

Editează [sursele](src/). Găsești conținutul în [src/data](src/data/), stilurile în [src/css](src/css/) și logica în [src/js](src/js/). Păstrează textele în ambele limbi și identificatorii evenimentelor existente pentru ca progresul salvat și linkurile distribuite să rămână valide.

După modificări, regenerează pagina și rulează testele.

```sh
node build.mjs
npm test
```

Include fișierul generat `index.html` în același commit cu sursele. Pentru o verificare rapidă, `node build.mjs --check` confirmă că pagina corespunde surselor, iar `node test/validate.mjs` verifică datele catalogului.

---

## English overview

**Universal History & Learning Timeline** is a single-file, bilingual (EN/RO), offline-first HTML application combining a multi-scale timeline (13.8 billion years to the present, log/linear) with evidence-based study tools: FSRS-5 spaced repetition, active recall, five exercises, seven guided learning paths, four book/thematic lenses (Sapiens, Nexus · Homo Deus, Big History, Silk Roads), a chronological list, an interactive world map, Human Era (+10,000) calendar mode, and a "Play through time" tour.

Open the generated `index.html` directly in any browser (or visit the live GitHub Pages site linked above). Data and progress stay in `localStorage` with JSON export/import backup. The only optional network request is the "Import from Wikidata…" search in the `⋯` menu.

To develop and test (Node.js 22+):

```sh
npm ci
npx playwright install --with-deps chromium
node build.mjs && npm test
```

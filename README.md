# Universal History & Learning Timeline

Explorează istoria universală în română sau engleză. Urmărește evenimentele pe axa timpului, compară-le pe hartă sau parcurge un traseu tematic, precum istoria României ori istoria științei.

## Cum începi

1. Descarcă [index.html](https://raw.githubusercontent.com/Maurs9/universal-history-timeline/main/index.html) și deschide fișierul în browser. Dacă vezi codul sursă, salvează pagina cu extensia `.html`.
2. Caută un eveniment și deschide fișa lui pentru a vedea de ce a contat, ce legături are cu alte evenimente și ce surse poți consulta.
3. Încearcă exercițiile și revino pentru recapitulări la intervale adaptate răspunsurilor tale.

Aplicația funcționează offline, fără instalare sau server. Browserul păstrează progresul local. Exportă o copie de siguranță înainte să schimbi dispozitivul, să ștergi datele browserului sau să treci de la fișierul local la site. Importă apoi copia în noua versiune.

## Publicare pe GitHub Pages

După activare, site-ul va fi disponibil la [maurs9.github.io/universal-history-timeline](https://maurs9.github.io/universal-history-timeline/).

În [Settings → Pages](https://github.com/Maurs9/universal-history-timeline/settings/pages), alege **Deploy from a branch**, selectează ramura **main** și folderul **/ (root)**, apoi apasă **Save**. GitHub va publica fișierul `index.html` din rădăcina proiectului.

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

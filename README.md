# Sito Maddalena Pimponi

Sito vetrina della Dott.ssa Maddalena Pimponi, psicologa clinica dello sviluppo a Orvieto, Narni e online.

Il sito è fatto solo di file HTML, CSS e JavaScript nella cartella `static/`. Non serve installare nulla: non ci sono .NET, server, database o build. Il sito pubblicato è quello che GitHub Pages serve da `static/`.

> **Regola:** quando una modifica cambia il *funzionamento* del sito (non solo l'aspetto), aggiorna la sezione interessata e aggiungi una riga nella [cronologia](#cronologia-delle-funzionalità).

---

## Rami e pubblicazione

| Ramo | Uso |
|---|---|
| `develop` | Lavoro quotidiano e prove in locale. |
| `main` | Versione pubblicata. |

- Ogni push su `main` pubblica automaticamente il contenuto di `static/` tramite il workflow `.github/workflows/pages.yml`.
- I merge da `develop` a `main` li fa il proprietario del repository. Quindi la modifica va su `develop`, e diventa pubblica solo quando viene unita a `main`.
- Il sito è raggiungibile su `https://psicologamaddalenapimponi.it/`.

---

## Come si modifica

1. Lavora sul ramo `develop`.
2. Modifica i file in `static/`:

| Cosa | Dove |
|---|---|
| Pagine | `static/index.html`, `static/chi-sono/`, `static/di-cosa-mi-occupo/`, `static/domande-frequenti/`, `static/contatti/`, `static/privacy/`, `static/404.html` |
| Stili | `static/site.css` |
| Script | `static/js/navigation.js` (menu e comportamento), `static/js/consent.js` (banner cookie e mappe bloccate), `static/js/form.js` (modulo contatti) |
| Immagini e font | `static/images/`, `static/fonts/`, `static/favicon.*`, `static/apple-touch-icon.png` |
| SEO | `static/sitemap.xml`, `static/robots.txt`, dati strutturati JSON-LD in ogni pagina |
| Dominio | `static/CNAME` (`psicologamaddalenapimponi.it`) |

3. Controlla le modifiche aprendo le pagine in un browser.
4. Fai commit e push su `develop`. Il sito pubblico non cambia finché il proprietario non unisce `develop` in `main`.

---

## Cosa fa il sito

### Le pagine

| Indirizzo | Contenuto |
|---|---|
| `/` | Home: presentazione, ritratto, collegamenti rapidi |
| `/chi-sono/` | Percorso professionale, formazione e approccio |
| `/di-cosa-mi-occupo/` | Aree di intervento |
| `/domande-frequenti/` | Domande frequenti sul primo colloquio e sul percorso |
| `/contatti/` | Modulo, telefono, WhatsApp, email, sedi e mappe |
| `/privacy/` | Informativa privacy e cookie: titolare, dati, finalità, conservazione, diritti, storage del banner e mappe |
| `/404.html` | Pagina per indirizzi inesistenti |

### Modulo contatti

- Campi: nome e cognome, email, argomento (facoltativo), messaggio. Il consenso privacy è obbligatorio.
- Il campo nascosto `website` è una trappola per i robot: se viene compilato, il modulo non invia nulla.
- Se la costante `ENDPOINT` in `static/js/form.js` è vuota, il modulo apre il programma di posta con il messaggio già compilato verso la casella della professionista.
- Se `ENDPOINT` contiene l'indirizzo di un servizio di inoltro (per esempio Formspree), il messaggio parte direttamente dal browser.

### Cookie, consenso e contenuti esterni

- Il sito non usa cookie propri né analytics. Al primo accesso compare un banner centrato in fondo alla pagina, con la **X** in alto a destra per chiudere senza accettare.
- **X** e **Solo necessari** chiudono il banner senza caricare nulla di esterno; **Accetta tutti** abilita le mappe Google. La scelta è salvata in `sessionStorage` con la chiave `psicologamaddalenapimponi_cookie_consent` (valore `all` oppure `necessary`): vale per la scheda corrente e si azzera alla chiusura di scheda o browser, quindi il banner ricompare.
- Le mappe Google della pagina `/contatti/` non hanno un indirizzo nel codice HTML: il browser non contatta Google finché il visitatore non preme **Mostra la mappa** (anche senza accettare) o non sceglie **Accetta tutti**. Se il consenso viene tolto da **Preferenze cookie** nel footer, le mappe già caricate vengono scaricate.
- I font (`static/fonts/`) e le icone sono serviti dallo stesso dominio: nessuna richiesta a Google Fonts o CDN esterne.
- Dati legali compilati: P.IVA 01733700551 nel footer di tutte le pagine, indirizzo della titolare (Piazza Monte Rosa, Orvieto Scalo (TR)) nella sezione 1 di `/privacy/`, conservazione delle email 24 mesi dall’ultimo contatto, log tecnici rinviati all’informativa di GitHub Pages. Nessun segnaposto `----------------` residuo.

### Mappe e WhatsApp

- Le mappe Google non vengono caricate finché il visitatore non preme "Mostra la mappa": prima di quel clic non parte nessuna richiesta a Google. Dalla pagina `/contatti/` il pulsante carica la mappa incorporata nella stessa pagina (solo quella), dalla home apre Google Maps in una nuova scheda.
- Il pulsante WhatsApp flottante compare in basso a destra su tutte le pagine che non sono marcate con `senza-float` nel tag `<body>`. La pagina `/contatti/` lo nasconde perché ha già il pulsante WhatsApp nella propria sezione.

### Dominio e DNS

Il dominio personalizzato è impostato in **Settings → Pages → Custom domain** del repository GitHub. Con il workflow GitHub il file `static/CNAME` non basta da solo.

| Nome | Tipo | Valore |
|---|---|---|
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `andreasaccomanni.github.io` |

Un dominio può stare su un solo host: non lasciare record `AAAA` o record verso altri servizi.

Con l'apice impostato come dominio personalizzato, GitHub reindirizza automaticamente `www` all'apice con un 301 e il certificato copre entrambi i nomi. Dopo aver creato il record `www`, l'HTTPS su `www` può richiedere da pochi minuti a 24 ore: fino ad allora solo l'apice ha il certificato valido.

---

## Cronologia delle funzionalità

- **Versione statica su GitHub Pages**: il sito è riscritto come file statici; il ramo `main` pubblica con il workflow `pages.yml`. La versione Blazor/Render resta nella storia Git (commit `e159a9c`).
- **Mappe su clic**: le mappe Google si caricano solo quando il visitatore le attiva.
- **Pulsante WhatsApp**: flottante in basso a destra su tutte le pagine tranne `/contatti/`.
- **Studi in home**: la sezione "Dove ricevo" della home mostra le card degli studi di Orvieto e Narni, con il pulsante "Mostra la mappa" che apre Google Maps in una nuova scheda.
- **Privacy e cookie**: aggiunto il banner cookie con X in alto a destra, consenso in `sessionStorage`, mappe Google caricate solo su clic o consenso, pagina `/privacy/` riscritta con i dati reali del sito, dati legali completati (P.IVA 01733700551 in tutti i footer, indirizzo e tempi di conservazione in `/privacy/`), modulo contatti ridotto ai soli campi necessari (rimosso il telefono).
- **Studio di Orvieto**: l’indirizzo passa dal Centro Diagnostico Eolo di Piazza del Fanello 27 allo Studio Privato di Piazza Monte Rosa, Orvieto Scalo (TR), in home, contatti, FAQ, mappa Google e dati strutturati.
- **Pagina privacy**: rimossa l’illustrazione accanto al titolo; l’intestazione ora occupa tutta la larghezza.
- **Footer mobile**: spaziature ridotte e collegamenti «Pagine»/«Contatti» su due colonne, per occupare meno spazio verticale.

---

## Per chi lavora sul codice

- Nessuna dipendenza: il sito è HTML, CSS e JavaScript puri.
- Il JavaScript è in `static/js/`, caricato a fine pagina in ogni HTML.
- Per l'anteprima locale basta aprire i file in `static/` con un server statico qualsiasi.

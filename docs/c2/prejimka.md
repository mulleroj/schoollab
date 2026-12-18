# SchoolLab 2027 – závěrečná přejímka C2

Majitelka projektu přijala výsledky C2 dne 19. 12. 2026. Technická a licenční přejímka C2 je uzavřena v rozsahu doložených oprávnění. Etapa D a produkční nasazení čekají na samostatné schválení.

Výchozí commit je `094ad72f5c904448a1860331730c75a712036183` na větvi `feature/schoollab-advanced-experience`. Technickou část včetně obou příloh C2 uzavřel commit `d1edaaa3456470fc6316c009805ba409538f8388`.

## Přijaté výsledky

- Majitelka schválila odloženou inicializaci Canvasu a výpočtu geometrie i zbývající omezení slabších mobilů. V [párovém měření](mobilni-lcp.md) klesl medián LCP ze 7,260 s na 5,776 s. Cíl 2,5 s ani stabilních 30 FPS na simulovaném slabším mobilu nebyly prokázány. Vizuální koncepce je uzavřena. Další změny architektury nejsou povoleny.
- [Deset položek technického dluhu](technicky-dluh.md) zůstává otevřených. Majitelka přijímá zbytkové riziko za podmínky statického produkčního výstupu a bezpečného sestavení. Změna těchto podmínek vyžaduje nové posouzení před vydáním.
- Anglické titulky [The Portrait's Secret](../../public/media/the-portraits-secret.en.vtt) a [Pygmalion](../../public/media/pygmalion.en.vtt) jsou jazykově schválené. Zachovat autentické nestandardní vyjadřování v Pygmalionu včetně „Ain't no sense standing in the rain.“
- Majitelka schválila změny `app/data/projects.ts` z C1. Jde o typ knihy a dvě cesty k titulkům. Názvy, popisy, cílové adresy a dostupnost projektů se nezměnily.
- Při ověřování C2 prošel produkční build, TypeScript, ESLint a všech osm původních testů. Kontrolní snímky záhlaví se shodovaly na mobilu i desktopu. Lokální náhled na [127.0.0.1:5197](http://127.0.0.1:5197/) využívá oddělenou kopii sestavení C2.

## Uzavření licenční přejímky

Dne 19. 12. 2026 majitelka [potvrdila původ materiálů a rozsah souhlasu](../c1/materialy.md). Všechny prezentované vzdělávací projekty jsou podle jejího prohlášení její vlastní. Grafiky, ilustrace, obálky, trailery, hlasy a zvukové stopy pocházejí z její projektové tvorby. Souhlasí s jejich zveřejněním v rámci SchoolLab 2027 včetně technických úprav, optimalizace a doplnění titulků.

Podmínka potvrzení původu a oprávnění pro C2 je splněna. Povinnost respektovat licenční podmínky případně použitých generativních nástrojů trvá. Konkrétní nástroje nebyly uvedeny.

**Další krok vyžaduje samostatné rozhodnutí majitelky.** Do schválení etapy D neprovádět push, merge ani produkční nasazení.

## Plán pro schválenou etapu D

1. **Zajistit návrat.** V Netlify ověřit správný projekt, doménu a oprávnění k publikaci. V přehledu Deploys zaznamenat ID, odkaz a commit právě publikované funkční verze. Ověřit, že je stále dostupná pro Publish Deploy. Před spuštěním produkčního buildu ověřit nebo v rámci schválené etapy nastavit Lock to stop auto publishing. Bez dostupné návratové verze nepokračovat.
2. **Bezpečně sestavit.** Ověřit schválený Git SHA a čistý zdroj. V izolovaném prostředí použít verzi Node podle `netlify.toml`, prověřený `package-lock.json`, `npm ci` a `npm run build`. Nepředávat klientskému buildu tajné údaje. Ověřit úspěch kontrol a publikovat pouze statický `netlify-dist`. Při neočekávané změně závislostí, serverovém výstupu či nesouladu artefaktů vydání zastavit.
3. **Ověřit a zveřejnit konkrétní sestavení.** Na samostatné URL kandidáta prověřit úvodní stránku, přístroje, projektové odkazy, ruční přehrávání obou trailerů, titulky a licenční oznámení. Zapsat ID kandidáta. Přes Publish Deploy zveřejnit právě ověřený deploy a na hlavní doméně zkontrolovat stejné klíčové funkce.
4. **Okamžitý návrat při chybě.** Při nedostupnosti, chybějících souborech nebo zásadní regresi otevřít v Deploys uložené původní ID a zvolit Publish Deploy. Netlify obnoví předchozí verzi bez nového buildu. Zkontrolovat publikované ID, hlavní doménu, načtení CSS a JS a klíčové odkazy. Do vyřešení příčiny ponechat automatickou publikaci uzamčenou. Po úspěšném vydání ověřit dohodnutý režim publikace.

Postup vychází z [dokumentace Netlify k návratu a zámku publikace](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks). Aktuální produkční ID a stav zámku se ověří až v etapě D.

# Příloha C1.2 · Závislosti

Kontrola k 18. 12. 2026 pomocí npm 11.6.2 na Node 24.11.1. Počítají se názvy balíčků včetně nadřazených balíčků se zděděným nálezem. Jeden řádek proto neznamená jednu nezávislou zranitelnost. P označuje přímou vývojovou závislost, T tranzitivní. K / V / S / N znamenají kritickou, vysokou, střední a nízkou závažnost. Pomlčka označuje odstranění nálezu podle opakovaného auditu.

| Balíček | Typ | Před → po | Závažnost | Cesta a podmínka využití |
|---|---|---|---|---|
| vite | P | 8.0.13 → 8.1.7 | K → – | Vývojový server vystavený do sítě, obsluha cest a otevírání editoru |
| react-server-dom-webpack | P | 19.2.6 → 19.2.9 | K → – | Serverový dekodér RSC ve větvi Sites |
| cross-spawn | T | 7.0.6 → 7.1.2 | K → – | ESLint, spouštění procesů ve Windows s nedůvěryhodnými argumenty |
| @cloudflare/vite-plugin | P | 1.37.1 → 1.46.0 | V → V | Sestavení Sites a vývojová emulace, dědí Miniflare, Wrangler a ws |
| wrangler | P | 4.92.0 → 4.113.0 | V → V | Nástroj Sites, přetrvává Miniflare |
| miniflare | T | 4.20260515.0 → 4.20260721.0 | V → V | Emulátor Workers, dědí sharp, undici a ws |
| sharp | T | 0.34.5 | V → V | Miniflare, nativní dekodéry obrázků při zpracování cizích dat |
| undici | T | 7.24.8 → 7.28.0 | V → V | Miniflare, nedůvěryhodné HTTP požadavky a odpovědi, cache, přesměrování |
| ws | T | 8.18.0 → 8.21.0 | V → V | Emulátor a plugin, vyčerpání paměti přes WebSocket |
| esbuild | T | 0.27.3 a 0.28.0 → 0.28.1 | N → – | Vývojový server ve Windows, projekt nespouští esbuild serve |
| vinext | P | 1.0.0-beta.2 | V → V | Pouze Sites, dědí image-size a @vercel/og |
| image-size | T | 2.0.2 | V → V | vinext, zacyklení při parsování vadných JXL, HEIF nebo ICNS |
| @vercel/og | T | 0.8.6 | S → S | vinext, dynamická tvorba náhledů přes Satori |
| satori | T | 0.16.0 | S → S | Vložení značek přes neověřené hodnoty do generovaného SVG |
| fflate | T | 0.7.4 → 0.7.5 | S → – | @shuding/opentype.js, vadné archivy ZIP64, aplikace archivy nepřijímá |
| typescript-eslint | P | 8.59.3 → 8.76.0 | S → – | Lint, přebírá nálezy parseru a pravidel |
| @typescript-eslint/eslint-plugin | T | 8.59.3 → 8.76.0 | S → – | Lint, přes type-utils a utils |
| @typescript-eslint/parser | T | 8.59.3 → 8.76.0 | S → – | Lint, přes typescript-estree |
| @typescript-eslint/type-utils | T | 8.59.3 → 8.76.0 | S → – | Typová pravidla přes typescript-estree a utils |
| @typescript-eslint/utils | T | 8.59.3 → 8.76.0 | S → – | Pomocné funkce přes typescript-estree |
| @typescript-eslint/typescript-estree | T | 8.59.3 → 8.76.0 | S → – | Vyhledávání souborů přes minimatch |
| minimatch | T | 10.2.5 → 11.0.18 | S → – | Vnitřní kopie parseru, složité nebo chybně escapované vzory |
| brace-expansion | T | 1.1.14 a 5.0.6 → 1.1.22 a 5.1.6 | V → – | minimatch, extrémní rozvinutí vzoru při lintování |
| @babel/core | T | 7.29.0 → 7.29.20 | N → – | Pravidla React Hooks, čtení lokálních map z komentářů v cizím kódu |
| js-yaml | T | 4.1.1 → 4.3.3 | V → – | @eslint/eslintrc, náročné aliasy YAML, projekt má konfiguraci MJS |
| fast-uri | T | 3.1.2 → 3.1.9 | V → – | Ajv, nejednoznačné adresy ve schématech, bez uživatelských schémat |
| zod | T | 4.4.3 → 4.6.7 | V → – | React Hooks lint, validace příliš velkých kolekcí |
| semver | T | 6.3.1 a 7.8.0 → 6.3.2 a 7.8.6 | S → – | ESLint, Babel, sharp, náročné regulární výrazy nad rozsahy verzí |
| browserslist | T | 4.28.2 → 4.29.6 | V → – | Babel a webpack, cizí statistiky nebo nekonečná řada dotazů |
| baseline-browser-mapping | T | 2.10.30 → 2.11.45 | S → – | Browserslist, ukončení procesu vadným vstupem |
| terser | T | 5.47.1 → 5.51.4 | S → – | terser-webpack-plugin, únik zdrojů přes mapy, veřejný build mapy nevydává |
| postcss | T | 8.5.14 → 8.5.35 | V → – | Vite a Tailwind při buildu, cesty k mapám uvnitř CSS |
| source-map-js | T | 1.2.1 → 1.3.0 | V → – | PostCSS a Tailwind, blokování zpracování vadných map |
| nanoid | T | 3.3.12 → 3.3.20 | V → – | PostCSS, neplatná velikost generovaného identifikátoru |

## Dosažitelnost a zbývající rozhodnutí

- [Vite](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) vyžadoval síťově přístupný vývojový server. Skript dev ani konfigurace Netlify nezapínají veřejný host. Lokální vývojový server není součástí výstupu.
- [React Server Components](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3) mohou při dekódování neověřených dat umožnit běh cizího kódu. Sites má serverovou větev, proto se oprava týká i jí. React a React DOM byly sjednoceny na 19.2.9 kvůli kompatibilitě. Statický web používá createRoot a žádný RSC endpoint.
- [cross-spawn](https://github.com/advisories/GHSA-w3gc-668g-rf8f) byl relevantní pro pracovní Windows. V projektových skriptech nebyl nalezen přenos uživatelských vstupů do příkazů. ESLint si nyní bere opravenou verzi v povoleném rozsahu.
- Při vývoji a v CI jsou relevantní také vstupy z cizích změn zdrojů, konfigurace, obrázků a map. Používat prověřené vstupy a vázat vývojové služby na localhost. Statické nasazení podle netlify.toml sestavuje Vite s Reactem a publikuje jen netlify-dist. Náhled og.png je soubor, nejsou zde uploady, generování OG, serverová transformace obrázků ani emulátor Workers. Audit vynechávající dev závislosti hlásí nulu. To nevylučuje riziko při instalaci nebo sestavování.
- **Ke schválení samostatně** je přechod vinext z beta.2 na stabilní řadu 1.x. npm navrhl 1.4.9. Aktuální vinext pevně váže image-size 2.0.2 a vyžaduje @vercel/og ^0.8.6. Opravy [image-size](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq) a [Satori](https://github.com/advisories/GHSA-wx4j-mvgx-mqwp) jsou mimo tyto vazby.
- Druhé rozhodnutí se týká novější sady Cloudflare s Miniflare 5. Zvolená kombinace 1.46.0 / 4.113.0 opravuje esbuild a zachovává Miniflare 4 a sharp 0.34.5. Miniflare přesně připíná sharp, undici i ws. Zkoušená 1.49.0 / 4.116.0 a 1.72.2 / 4.171.0 selhaly v npm ls na sharp-wasm32 a @emnapi/runtime, druhá navíc zaváděla Miniflare 5 beta. Novější stabilní řada s Miniflare 5 vyžaduje samostatnou prověrku. Žádné vynucení verzí ani overrides.
- Z přímých verzí se nezměnila hlavní řada žádné závislosti. Parser typescript-eslint 8 si v rámci kompatibilní aktualizace sám vybírá privátní minimatch 11. Projekt jej přímo neimportuje.

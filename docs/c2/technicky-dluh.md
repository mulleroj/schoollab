# SchoolLab C2 · Technický dluh v závislostech

Výchozí stav je commit `094ad72f5c904448a1860331730c75a712036183`. Evidence navazuje na [rozbor C1](../c1/zavislosti.md) a jeho závěrečný npm audit. Všech deset položek je otevřených. Osm má vysokou a dvě střední závažnost. Část řádků popisuje přenos stejného rizika na nadřazený balíček. Nejde o deset nezávislých chyb.

**Dopad na vydání** — v prověřené statické cestě není u těchto deseti položek doložená bezpečnostní překážka nasazení. Publikaci to samo o sobě neschvaluje. Závěr platí pro `npm run build` přes `vite.netlify.config.ts` a pro obsah `netlify-dist` podle `netlify.toml`. Neplatí pro nasazení serverové větve Sites.

Balíčky se mohou instalovat v CI. Ani jeden z nich není potřebný pro obsluhu požadavků statického webu. Instalace vývojových závislostí nadále představuje obecnou důvěru ve stažený kód. Výsledek `npm audit --omit=dev` z C1 sám o sobě neověřuje bezpečnost procesu sestavení.

| ID a balíček | Závažnost a vazba | Vývoj | Sestavení a CI | Nasazení a provoz |
|---|---|---|---|---|
| C2-01 · @cloudflare/vite-plugin 1.46.0 | vysoká, přímá | Při vývoji Sites zpřístupňuje emulátor a WebSocket, rizika 02–06. | Používá jej konfigurace Sites. Veřejný Vite build jej nezapíná. | Statický výstup jej neobsahuje. Nezpřístupňovat vývojový server do veřejné sítě. |
| C2-02 · wrangler 4.113.0 | vysoká, přímá | Přebírá rizika Miniflare při lokálním běhu Workers. | Při použití příkazů Cloudflare je vystaven proces nástroje. Sestavení Netlify přes Wrangler neběží. | Netlify nepoužívá Wrangler k publikaci. Při změně na Workers znovu prověřit celý řetězec. |
| C2-03 · miniflare 4.20260721.0 | vysoká, tranzitivní | Nedůvěryhodné obrázky, síťová data a spojení mohou zasáhnout emulátor přes 04–06. | Riziko pro testy a náhledy Sites, které tyto služby používají. Emulátor není součástí statického buildu. | Do klienta se nepřenáší. Emulátor neprovozovat jako veřejnou službu. |
| C2-04 · [sharp 0.34.5](https://github.com/advisories/GHSA-f88m-g3jw-g9cj) | vysoká, tranzitivní | Nativní zpracování cizího obrazu může vyvolat chyby knihoven libvips, libheif nebo librsvg. | Riziko pro proces dekódující podvržený obrázek. Statická cesta kopíruje připravené soubory bez transformace přes sharp. | Web neprovozuje obrazový procesor ani upload. Znovu posoudit před přidáním optimalizace obrázků na serveru. |
| C2-05 · [undici 7.28.0](https://github.com/advisories/GHSA-4w7w-5xrc-9h26) | vysoká, tranzitivní | Při příslušné konfiguraci klienta hrozí záměna odpovědí v cache, únik dat, chyby TLS či vyčerpání prostředků. | Testy s cizími HTTP odpověďmi mohou poškodit sdílenou cache nebo přerušit běh. Projekt při veřejném buildu nestahuje obsah přes klienta Miniflare. | Prohlížeč nepoužívá tuto kopii undici. Serverové požadavky či sdílená cache by změnily závěr. |
| C2-06 · [ws 8.21.0](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) | vysoká, tranzitivní | Zahlcení automatickými odpověďmi může vyčerpat paměť procesu přijímajícího WebSocket spojení. | Týká se běžící služby či síťového testu. Statický build takovou službu nespouští. | Statický web WebSocket server nevystavuje. Omezit přístup k lokálním náhledům. |
| C2-07 · vinext 1.0.0-beta.2 | vysoká, přímá | Přebírá 08 a 09 při práci s obrázky či dynamickými náhledy. | Alternativní build Sites může zpracovávat metadata. Produkční konfigurace nepoužívá plugin vinext. | Statický web nemá server vinext. Před nasazením Sites vyžaduje novou kontrolu. |
| C2-08 · [image-size 2.0.2](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq) | vysoká, tranzitivní | [Vadné ICNS](https://github.com/advisories/GHSA-w3rx-r6r6-pgpr), JXL či HEIF mohou zablokovat smyčku Node. | Zpracování rozměrů nedůvěryhodného souboru by mohlo zastavit CI. Projekt takové formáty nedodává. | Statická služba nezjišťuje rozměry nahraných souborů. |
| C2-09 · @vercel/og 0.8.6 | střední, tranzitivní | Přebírá 10 při generování náhledů z cizích dat. | Generátor by mohl do odvozeného náhledu převzít nechtěné značky. Veřejný build kopíruje hotový og.png. | Není zde koncový bod pro dynamické OG náhledy. |
| C2-10 · [satori 0.16.0](https://github.com/advisories/GHSA-wx4j-mvgx-mqwp) | střední, tranzitivní | Nedostatečné escapování může změnit výslednou strukturu SVG. | Zkontrolovat vstupy do generátoru před jeho případným využitím. Statická větev jej nevolá. | Web nevytváří SVG z návštěvnických vstupů. Dopad by závisel na způsobu vložení SVG. |

## Podmínky uzavření

- C2-01 až 06 ponechat otevřené do schválení kompatibilní sady Cloudflare. Miniflare připíná konkrétní verze sharp, undici a ws. Nevynucovat samostatnou výměnu proti deklarovaným verzím.
- C2-07 až 10 ponechat otevřené do schválení aktualizace vinext a souvisejících knihoven. Do té doby používat prověřené obrazové podklady a statický náhled.
- Po schválené změně zkontrolovat čistou instalaci, strom závislostí, audit, obě sestavení a testy. Položku uzavřít až po ověření opravy nebo odstranění závislosti.
- Pokud se do produkčního sestavení dostane zpracování neověřených dat dotčeným kódem nebo se má zveřejnit zasažená služba, pozastavit vydání do nového posouzení. C2 nemění balíčky ani hosting.

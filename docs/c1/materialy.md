# Příloha C1.3 · Původ a oprávnění

## Statický balíček

[Oznámení v distribuci](../../public/THIRD-PARTY-NOTICES.txt) obsahuje texty MIT včetně copyrightů z nainstalovaných balíčků. Při další distribuci je ponechte u kódu podle [podmínek MIT](https://opensource.org/license/mit). Verze se při budoucí změně balíčků musí zkontrolovat proti manifestům a obsahu sestavení.

| Součást | Co se skutečně dodává | Licence |
|---|---|---|
| React a React DOM 19.2.9, Scheduler 0.27.0 | Klientský kód včetně JSX runtime, ověřený v kontrolní zdrojové mapě | MIT, Meta Platforms, Inc. and affiliates |
| Modernizr 3.0.0pre | Část označená v react-dom-client.production.js, zachováno [oznámení původního sestavení](https://raw.githubusercontent.com/Modernizr/Modernizr/v3.0.0/LICENSE) | MIT |
| Tailwind CSS 4.2.1 | Základní pravidla a vygenerované styly | MIT, Tailwind Labs, Inc. |
| Vite 8.1.7 a Rolldown 1.1.8 | Polyfill modulepreload a pomocný kód svazku | MIT, VoidZero a přispěvatelé |
| app/land.json | Vzorky zemské souše, zdroj uveden v app/globe.tsx od e178c8c | [Natural Earth 1:110m, public domain](https://www.naturalearthdata.com/about/terms-of-use/), uvedení zdroje dobrovolné |

Ve veřejném výstupu nejsou soubory písem, server Sites ani vývojové nástroje. CSS používá místně dostupná písma. Kontrolní zdrojová mapa není součástí výstupu.

## Prohlášení majitelky projektu ze dne 19. 12. 2026

Majitelka poskytla při uzavření C2 toto potvrzení pro stav projektu v commitu `d1edaaa3456470fc6316c009805ba409538f8388`.

> Jako majitelka projektu SchoolLab potvrzuji, že veškeré použité grafiky, ilustrace, obálky, filmové trailery, hlasy a zvukové stopy pocházejí z mé vlastní projektové tvorby.
>
> Všechny prezentované vzdělávací projekty jsou mými vlastními projekty.
>
> Souhlasím s veřejným zveřejněním těchto materiálů v rámci webu SchoolLab 2027, včetně jejich technických úprav, optimalizace a doplnění titulků.

**Rozsah oprávnění.** [Přejímka C2](../c2/prejimka.md) je uzavřena v rozsahu tohoto prohlášení. Souhlas se vztahuje na užití v rámci webu SchoolLab 2027. Evidence neposkytuje obecnou licenci k dalšímu šíření materiálů třetími osobami. O produkčním nasazení rozhodne majitelka samostatně.

**Generativní nástroje.** Pokud byly při tvorbě použity generativní nástroje, je nutné dodržet jejich příslušné licenční podmínky, včetně případných omezení užití a požadavků na uvedení zdroje. Majitelka neuvedla názvy nástrojů ani konkrétní licenční podmínky. Jejich splnění nebylo samostatně ověřeno. Licence knihoven a původ mapových dat uvedené výše zůstávají beze změny.

## Materiály zahrnuté v potvrzení

Cesty v tabulce jsou relativní ke složce `public/`. Údaje z Gitu a srovnání snímků slouží k identifikaci souborů. Původ a souhlas s užitím dokládá prohlášení majitelky.

| Položka | Doložená stopa | Užití v rámci SchoolLab 2027 |
|---|---|---|
| favicon.svg | d1e4bf5, vektorová značka webu | Značka a ikona webu |
| og.png | d1e4bf5, aktuální podoba 8f41737 | Náhled při sdílení odkazu na web |
| media/pygmalion-book-cover-b2.png a media/pygmalion-book-cover-b2.webp | 5c38672, dvě distribuované varianty B2, stránka načítá WebP | Obálka Pygmalionu v obou formátech |
| media/the-portraits-secret-trailer.mp4 | 53e92ce, zvuk AAC, 36,43 s | Trailer The Portrait's Secret včetně hlasu, zvukové stopy a titulků |
| media/pygmalion-trailer-v18-final-higgins.mp4 | 5c38672, zvuk AAC, 39,17 s | Trailer Pygmalion včetně hlasů, zvukové stopy a titulků |
| media/portrait-scene.webp a media/portrait-poster.webp | 696b14e, velmi blízká shoda s obrazem The Portrait's Secret | Pozadí knihy a náhled traileru |
| media/london-scene.webp a media/london-poster.webp | 696b14e, velmi blízká shoda s obrazem Pygmalionu | Pozadí knihy a náhled traileru |

Kontrola podobnosti ve FFmpeg na 400 × 225 px našla maximální SSIM 0,995 a 0,991 u dvojice portrait a 0,995 a 0,993 u dvojice london. Shoda podporuje souvislost s videem. Nedokládá směr odvození ani licenci. Jména Oscar Wilde a George Bernard Shaw v katalogu označují autory předloh. Metadata kodeků neidentifikují tvůrce díla.

**Grafika v kódu.** Prohlášení zahrnuje i obálku The Portrait's Secret vytvořenou HTML a CSS v app/page.tsx a app/globals.css, vektorové přístroje, ilustrace a značky v app/globe.tsx, app/instruments.tsx, app/illustrations.tsx, app/worlds.tsx, app/learning.tsx a app/page.tsx.

**Titulky C1** vznikly poslechem anglického zvuku distribuovaných MP4 a časováním podle zvukové stopy. Majitelka v C2 jazykově přijala [The Portrait's Secret](../../public/media/the-portraits-secret.en.vtt) i [Pygmalion](../../public/media/pygmalion.en.vtt) a výslovně souhlasila s doplněním titulků k filmům.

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

## Co musí potvrdit majitelka

Git dokládá výskyt souboru v projektu. Vlastníka práv, použité nástroje, licenční smlouvy ani souhlasy z něj nelze spolehlivě určit. Níže uvedené názvy jsou relativní k public/. U každé položky je třeba doložit původ a oprávnění k veřejnému webovému použití, případně povinnou atribuci. U odvozenin také povolení k úpravám.

| Položka | Doložená stopa | Potvrdit |
|---|---|---|
| favicon.svg | d1e4bf5, vektorová značka webu | Původ návrhu a právo užít značku |
| og.png | d1e4bf5, aktuální podoba 8f41737 | Grafika a práva k šíření sociálního náhledu |
| media/pygmalion-book-cover-b2.png a media/pygmalion-book-cover-b2.webp | 5c38672, dvě distribuované varianty B2, stránka načítá WebP | Autor nebo zdroj obálky, licence obou variant včetně ilustrace a typografie |
| media/the-portraits-secret-trailer.mp4 | 53e92ce, zvuk AAC, 36,43 s | Obraz, scénář a adaptace, hlas, zvuk, případná hudba a právo zveřejnit i opatřit titulky |
| media/pygmalion-trailer-v18-final-higgins.mp4 | 5c38672, zvuk AAC, 39,17 s | Totéž včetně dialogů, hlasů a zvukové kulisy |
| media/portrait-scene.webp a media/portrait-poster.webp | 696b14e, velmi blízká shoda s obrazem The Portrait's Secret | Potvrdit skutečný zdroj a užití samostatných snímků mimo film |
| media/london-scene.webp a media/london-poster.webp | 696b14e, velmi blízká shoda s obrazem Pygmalionu | Potvrdit skutečný zdroj a užití samostatných snímků mimo film |

Kontrola podobnosti ve FFmpeg na 400 × 225 px našla maximální SSIM 0,995 a 0,991 u dvojice portrait a 0,995 a 0,993 u dvojice london. Shoda podporuje souvislost s videem. Nedokládá směr odvození ani licenci. Jména Oscar Wilde a George Bernard Shaw v katalogu označují autory předloh. Metadata kodeků neidentifikují tvůrce díla.

**Grafika v kódu** zahrnuje obálku The Portrait's Secret vytvořenou HTML a CSS v app/page.tsx a app/globals.css, vektorové přístroje, ilustrace a značky v app/globe.tsx, app/instruments.tsx, app/illustrations.tsx, app/worlds.tsx, app/learning.tsx a app/page.tsx. Samostatný externí obrazový zdroj u těchto kreseb není uveden. Majitelka má potvrdit vlastní původ nebo uvést převzaté předlohy a související oprávnění.

**Titulky C1** vznikly poslechem anglického zvuku distribuovaných MP4 a časováním podle zvukové stopy. Zbývá jazyková přejímka a potvrzení oprávnění k užití filmů s titulky. Žádné původní médium nebylo změněno.

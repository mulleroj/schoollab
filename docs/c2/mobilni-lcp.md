# C2 · Poslední kontrola mobilního LCP

Párový test vychází z `094ad72f5c904448a1860331730c75a712036183`. Chrome 159.0.8154.58, 390 × 844, DPR 3, 4 hlášená jádra, CPU 6× pomalejší, latence 150 ms, 1,6 / 0,75 Mbit/s, lokální gzip, nová okna bez cache. Měření přes PerformanceObserver před interakcí. Časy v ms od navigace.

| Pořadí | LCP C1 | LCP C2 | První obsah C2 | Inicializace 2D C2 | První kreslení C2 |
|---|---:|---:|---:|---:|---:|
| C1 → C2 | 8348 | 6372 | 5472 | 6051 | 6153 |
| C2 → C1 | 6112 | 5484 | 4520 | 5154 | 5280 |
| C1 → C2 | 6172 | 5976 | 4860 | 5703 | 5803 |
| C2 → C1 | 8348 | 5576 | 4624 | 5282 | 5388 |
| Medián | 7260 | 5776 | 4742 | 5493 | 5596 |

LCP kleslo ve všech čtyřech dvojicích, medián o 20,4 %. CLS 0 v každém běhu. Výsledky kolísají se zatížením počítače. Jde o nové měření obou variant za shodných podmínek, ne o srovnání s dřívějším protokolem C1 ani o data ze skutečných telefonů.

Výpočty bodů souše a zeměpisné sítě se přesunuly z načtení modulu na první kreslení. Mobil čeká na viditelnost záhlaví. Ovládání je dostupné ihned. Pohyb přístrojů a světelné sekvence závisejí na zapnutí laboratoře. Úvodní CSS animace zůstaly zachované.

Ve všech bězích byl prvkem LCP text záhlaví (hero-copy). V C2 se Canvas inicializoval po prvním obsahu, ale ještě před konečným LCP. I nejrychlejší první obsah C2 trval přes 4,5 s. Odklad samotného Canvasu proto nestačí na cíl 2,5 s. Změny architektury klientského vykreslování jsou mimo rozsah C2.

Výsledný produkční build se po bajtech shodoval s měřenou variantou. Závislosti, data projektů a vizuální styly se nezměnily.

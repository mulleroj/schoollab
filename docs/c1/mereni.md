# Příloha C1.1 · Měření před a po

Výchozí 454dc3da2476f5a3f8c4916e7085c471dac7350a a výsledný statický build C1. Chrome 159.0.8154.58 bez okna, místní HTTP s gzip, vypnutá cache, nové kontexty. Tři páry pro každou velikost, pořadí A/B, B/A, A/B. Mobil 390 × 844, DPR 3, dotyk, 4 hlášená logická jádra, CPU zpomalené 6×, latence 150 ms, 1,6 / 0,75 Mbit/s. Desktop 1440 × 900, DPR 1 bez omezení. Jde o novou simulaci C1 na stejném hostiteli pro obě verze. Nelze ji zaměňovat za data ze skutečných telefonů.

LCP přes PerformanceObserver před prvním kliknutím, pokaždé text v hero-copy. CLS jako konzervativní součet všech posunů bez nedávného vstupu během načtení a testu. Po zobrazení přepínače čekání 1,65 s, ruční aktivace automatizovaným kliknutím a měření po dobu 8,5 s. FPS glóbu vychází z volání clearRect na viditelném Canvasu, jedno na vykreslení. Rozběh přibližně 0,1–2,5 s, ustálený pohyb posledních 5 s. P95 udává 95. percentil délky mezery mezi překresleními. rAF měří frekvenci callbacků prohlížeče, nikoli fyzické snímky displeje.

| Profil | Verze | LCP v ms | FPS rozběhu | FPS ustálené | P95 v ms | rAF/s | Nejvyšší CLS |
|---|---|---|---|---|---|---|---|
| Mobil | A | 9672 / 6592 / 6940 | 6,99 / 10,34 / 9,98 | 13,51 / 13,71 / 12,98 | 84,4 / 87,7 / 86,9 | 13,51 / 13,72 / 12,98 | 0 |
| Mobil | B | 5580 / 5492 / 6692 | 19,16 / 20,07 / 14,27 | 22,68 / 25,27 / 25,79 | 56,9 / 47,6 / 47,6 | 22,67 / 25,26 / 25,83 | 0 |
| Desktop | A | 1200 / 1076 / 1116 | 55,58 / 56,11 / 55,90 | 30,01 / 30,01 / 30,00 | 36,3 / 36,4 / 36,5 | 55,97 / 56,18 / 56,38 | 0,000565 |
| Desktop | B | 1056 / 1128 / 1144 | 56,34 / 55,70 / 55,19 | 29,99 / 30,00 / 30,00 | 36,2 / 36,3 / 36,3 | 56,14 / 56,77 / 56,17 | 0,000564 |

Mobilní medián LCP klesl z 6,94 na 5,58 s. První obsah se po změnách ukázal v mediánu za 4,83 s, zatímco DOMContentLoaded skončil za 1,52 s. Profilování ukázalo výraznou cenu výpočtu stylů a rozložení při klientském vykreslení. Odložení vzdálených sekcí část práce ušetřilo. Zásah do architektury vykreslování nebyl součástí opravy.

Mobilní medián vzrostl z 13,51 na 25,27 FPS. Limit 20 Hz je pryč. Při zátěži stále trvají některé snímky déle než 33,3 ms. Ani v jednom ze tří běhů nebylo dosaženo stabilních 30 FPS. Úsporný režim snižuje strop DPR z 2 na 1,5, počet bodů souše z 6 253 na 1 641 a hustotu vzorků zeměpisné sítě na třetinu. Zachovává světla všech měst. Aktivuje se na malých nebo dotykových zařízeních s nejvýše čtyřmi logickými jádry, nejvýše 4 GB hlášené paměti nebo opakovaným překračováním 44 ms. Ověřen také přechod při umělé zátěži. Kontrolní desktopový snímek rozsvíceného záhlaví při omezeném pohybu měl shodný SHA-256 před a po.

Výsledný výstup byl po čisté instalaci znovu sestaven a porovnán po bajtech s měřenou verzí. Žádné původní médium ani test se nezměnily.

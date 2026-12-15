# Spokojené hry — SPOKO

**Hraj. Bav se. Buď Spoko.**

Soukromý herní portál pro přátele. Cílem je nabídnout jedno místo pro více samostatných her, od jednoduchých logických her až po online multiplayer.

## Aktuální stav

- Základní responzivní homepage portálu.
- Centrální katalog her v `games.js`.
- Česká osmisměrka — odkaz na existující samostatnou hru.
- Online kooperační hra — připravuje se.
- Bez frameworku a bez placených závislostí.

## Struktura

```text
.
├── index.html       # úvodní stránka portálu
├── styles.css       # vzhled a responzivní layout
├── games.js         # katalog her
├── app.js           # vykreslení katalogu
└── assets/          # statické assety
```

## Přidání další hry

Do pole `window.SPOKO_GAMES` v `games.js` přidej objekt:

```js
{
  id: "moje-hra",
  title: "Moje hra",
  category: "LOGICKÁ HRA",
  description: "Krátký popis hry.",
  href: "games/moje-hra/",
  status: "available",
  visual: "placeholder",
  action: "Hrát hru"
}
```

Pro hru, která ještě není připravená, použij `status: "coming-soon"` a `href: null`.

## Lokální spuštění

Stačí otevřít `index.html` v prohlížeči. Pro testování přes lokální HTTP server lze použít například:

```bash
python -m http.server 8000
```

Poté otevři http://localhost:8000.

## Nasazení

Projekt je připravený jako statický web pro GitHub Pages. Po zapnutí Pages v nastavení repozitáře bude dostupný na:

`https://spokojenehry.github.io/herni-portal/`

Samostatná domovská stránka organizace `https://spokojenehry.github.io/` může být zřízena později v repozitáři pojmenovaném přesně `spokojenehry.github.io`.

## Další plánované části

- jednotná identita hráče a profily
- přihlášení a hostovský režim
- přátelé, žebříčky a úspěchy
- serverová logika a bezpečný multiplayer přes Supabase

# SPOKO Detektiv – obrázkové důkazy

## Vizuální princip

Detektivní případy používají kombinovaný styl:
- realistické archivní fotografie míst, osob a předmětů;
- dobové dokumenty (dopisy, účtenky, noviny, zápisy);
- ilustrované plánky, šifry a vizuální hádanky.

Obrázky jsou součástí důkazu, ne dekorace. Jeden důkaz může obsahovat více obrázků; pořadí v poli `media` určuje pořadí zobrazení.

## Datový formát

Do objektu důkazu v `det_case_catalog.public_content.evidence[]` lze přidat:

```json
{
  "id": "D01",
  "title": "První fotografie dortu",
  "category": "photograph",
  "text": "Fotografie zachycuje kompletní třípatrový dort.",
  "media": [
    {
      "id": "D01-photo-01",
      "kind": "photo",
      "storagePath": "blackwood-1924-001/D01/01.webp",
      "alt": "Kompletní třípatrový dort na stole v jídelně.",
      "caption": "Stav dortu v 18:30."
    }
  ]
}
```

Povinné pole je `storagePath`. Doporučená metadata jsou `id`, `kind`, `alt` a `caption`. Obrázky se načítají pouze u důkazů, které server právě zpřístupnil danému hráči.

## Úložiště a bezpečnost

- Supabase Storage bucket: `detective-evidence`.
- Bucket je **private**, nikoliv public.
- Povolené formáty: JPEG, PNG a WebP.
- Limit jednoho souboru: 10 MiB.
- Cesty začínají ID případu, například `blackwood-1924-001/D01/01.webp`.
- Klient nemá přímé Storage policies pro čtení ani zápis.
- Edge Function `spoko-detective` vytváří krátkodobé podepsané URL (5 minut) jen pro důkazy, které hráč smí právě vidět.
- Server ověřuje, že cesta patří do aktuálního případu. Neposílejte klientovi mapu soukromých přiřazení ani URL k cizím soukromým důkazům.
- Nikdy nevkládejte service-role ani secret klíče do webového klienta.

## Typy médií

Doporučené hodnoty `kind`:
- `photo` – fotografie místa nebo předmětu;
- `document` – dopis, účtenka, novinový výstřižek;
- `map` – půdorys nebo mapa;
- `illustration` – kreslená scéna nebo vysvětlující ilustrace;
- `puzzle` – obrázek určený k vizuálnímu luštění.

## Nahrávání nových obrázků

1. Připravte soubor ve formátu JPEG, PNG nebo WebP, ideálně WebP.
2. Zmenšete jej na rozumné rozlišení pro tablet (delší strana přibližně 1600–2000 px).
3. Nahrajte jej do private bucketu `detective-evidence` pod cestu `<case_id>/<evidence_id>/<filename>`.
4. Do příslušného objektu důkazu v `public_content.evidence[]` přidejte metadata podle výše uvedeného příkladu.
5. Ověřte přístup přes Edge Function ve dvou místnostech: vlastník soukromé indicie obrázek vidí, ostatní jej před zveřejněním nedostanou; po zveřejnění jej vidí všichni členové místnosti.

Nahrávání zatím probíhá správcovským postupem přes Supabase Studio. Veřejný upload formulář pro hráče není součástí systému a není potřeba pro běžné hraní.


## Aktuální ilustrace případu Blackwood 1924

Do případu byly přidány čtyři veřejné rekonstrukční ilustrace:
- D02 – poškozený dort;
- D04 – servírovací vozík v zimní zahradě;
- D05 – přehled forenzních stop;
- D07 – ukrytý dort.

Jsou hostované jako SVG v repozitáři portálu. Jde o atmosférické ilustrace, nikoliv o důkazní fotografie. Neobsahují text řešení ani další skryté informace.

/*
 * SPOKO — centrální katalog her.
 * Novou hru přidáš přidáním další položky do pole GAMES.
 * href může být relativní cesta nebo externí URL.
 */
window.SPOKO_GAMES = [
  {
    id: "ceska-osmismerka",
    title: "Česká osmisměrka",
    category: "LOGICKÁ HRA",
    description: "Procvič hlavu, hledej ukrytá slova a postupuj dalšími úrovněmi českého slovního dobrodružství.",
    href: "https://michapoko.github.io/ceska-osmismerka/",
    status: "available",
    visual: "wordsearch",
    action: "Hrát hru"
  },
  {
    id: "koop",
    title: "Společně ve hře",
    category: "ONLINE KOOPERACE",
    description: "Spojte síly s kamarády, pusťte se do společné výzvy a zjistěte, jak dobře vám to spolu jde.",
    href: null,
    status: "coming-soon",
    visual: "coop",
    action: "Připravujeme"
  }
];

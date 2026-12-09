// scripts/generate-og-images.js
//
// Generuje per-realizacja obrazek pod udostępnianie w social media
// (Discord/Facebook/Slack/LinkedIn/WhatsApp/Twitter-X itd. czytają ten sam
// og:image/twitter:image — jeden uniwersalny rozmiar 1200x630 wystarcza dla
// wszystkich, nie trzeba osobnych grafik per platforma).
//
// Źródło per realizacja (patrz pole "OG" w Gallery-data.js):
//   - OG: null (domyślnie) -> fallback: thumbnails[0] (pionowa miniatura 300x400).
//   - OG: path + "..." -> ręcznie wskazane zdjęcie (dedykowana grafika albo
//     jedno z istniejących zdjęć z "media" tej samej realizacji).
// W obu przypadkach źródło może nie mieć idealnych proporcji (kwadrat,
// portret, inny landscape niż 1200x630) - jeśli jest wystarczająco szerokie
// (>= MIN_LANDSCAPE_RATIO), robimy zwykłe przycięcie; inaczej dopełniamy
// rozmytym, przyciemnionym tłem z tego samego zdjęcia (ten sam trik co tła
// w Instagram Stories), żeby nic nie ucinać/rozciągać. Dzięki temu NIE trzeba
// przygotowywać gotowej grafiki 1200x630 - wystarczy wskazać samo zdjęcie,
// choć gotowa grafika w tym rozmiarze też przejdzie przez ten sam kod (po
// prostu "przycięcie" nic nie zmieni, bo już pasuje).
//
// Uruchamiany automatycznie jako "prebuild" (patrz package.json) — za każdym
// `npm run build` dogeneruje tylko to, co się zmieniło. Samo porównanie mtime
// pliku źródłowego vs wynikowego by nie wystarczyło (np. zamiana fallbacku na
// dedykowaną grafikę OG może wskazywać na STARSZY plik niż już wygenerowany
// wynik) - stąd mały cache (OG_CACHE_PATH) pamiętający, KTÓRY plik źródłowy
// i z jakim mtime wygenerował ostatni wynik per slug.
//
// Ten skrypt czyta Gallery-data.js jako czysty tekst (ten sam powód co w
// prerender.js: osobny proces Node, bez transpilacji ESM/JSX), więc "slug"/
// "OG"/"thumbnails" wyciągamy regexem, bez zakładania że sąsiadują liniami -
// każdemu slugowi przypisujemy najbliższe pasujące pole PO nim, ale PRZED
// kolejnym slugiem (część wpisów ma między nimi dodatkowe, opcjonalne pola).

const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
// Źródło szersze niż to (np. 16:9 = 1.78) wystarczy po prostu przyciąć -
// dopełnianie rozmytym tłem jest tylko dla kwadratu/portretu/lekkiego landscape.
const MIN_LANDSCAPE_RATIO = 1.5;

const GALLERY_DATA_PATH = path.join(
  __dirname, "..", "src", "components", "Gallery", "Gallery-data.js",
);
const PUBLIC_DIR = path.join(__dirname, "..", "public");
const OUT_DIR = path.join(PUBLIC_DIR, "og");
const OG_CACHE_PATH = path.join(__dirname, ".og-images-cache.json");

const galleryDataSrc = fs.readFileSync(GALLERY_DATA_PATH, "utf8");
const slugMatches = [...galleryDataSrc.matchAll(/slug:\s*"([^"]+)"/g)];
const thumbMatches = [
  ...galleryDataSrc.matchAll(/thumbnails:\s*\[\s*path \+ "([^"]+)"/g),
];
const ogMatches = [
  ...galleryDataSrc.matchAll(/OG:\s*(?:null|path \+ "([^"]+)")/g),
];

function nearestAfter(matches, start, end) {
  return matches.find((m) => m.index > start && m.index < end)?.[1];
}

const projectEntries = slugMatches.map((m, i) => {
  const start = m.index;
  const end = slugMatches[i + 1] ? slugMatches[i + 1].index : Infinity;
  return {
    slug: m[1],
    ogRelPath: nearestAfter(ogMatches, start, end),
    thumbRelPath: nearestAfter(thumbMatches, start, end),
  };
});

function loadCache() {
  try {
    return JSON.parse(fs.readFileSync(OG_CACHE_PATH, "utf8"));
  } catch {
    return {};
  }
}

function saveCache(cache) {
  fs.writeFileSync(OG_CACHE_PATH, JSON.stringify(cache, null, 2));
}

async function generateOne({ slug, ogRelPath, thumbRelPath }, cache) {
  const relPath = ogRelPath || thumbRelPath;
  if (!relPath) {
    console.warn(`  [${slug}] pominięto — brak "OG" i "thumbnails" dla tego wpisu`);
    return "missing";
  }

  // relPath to tylko to, co po `path + "`; Gallery-data.js definiuje
  // `path = process.env.PUBLIC_URL + "/Realizacje"`, więc pełna ścieżka na
  // dysku wymaga doklejenia tego prefiksu z powrotem.
  const srcPath = path.join(PUBLIC_DIR, "Realizacje", relPath);
  const outPath = path.join(OUT_DIR, `${slug}.jpg`);

  if (!fs.existsSync(srcPath)) {
    console.warn(`  [${slug}] pominięto — brak źródła ${relPath}`);
    return "missing";
  }

  const srcMtime = fs.statSync(srcPath).mtimeMs;
  const cached = cache[slug];
  if (
    cached?.srcPath === srcPath &&
    cached?.srcMtime === srcMtime &&
    fs.existsSync(outPath)
  ) {
    return "skipped";
  }

  const image = sharp(srcPath);
  const meta = await image.metadata();
  const ratio = meta.width / meta.height;

  fs.mkdirSync(OUT_DIR, { recursive: true });

  if (ratio >= MIN_LANDSCAPE_RATIO) {
    await sharp(srcPath)
      .resize(OG_WIDTH, OG_HEIGHT, { fit: "cover" })
      .jpeg({ quality: 85 })
      .toFile(outPath);
  } else {
    const background = await sharp(srcPath)
      .resize(OG_WIDTH, OG_HEIGHT, { fit: "cover" })
      .blur(40)
      .modulate({ brightness: 0.55 })
      .toBuffer();

    // Margines ok. 8% wysokości, żeby ostry oryginał nie dotykał krawędzi.
    const foreground = await sharp(srcPath)
      .resize({ height: Math.round(OG_HEIGHT * 0.92), fit: "inside" })
      .toBuffer();

    await sharp(background)
      .composite([{ input: foreground, gravity: "center" }])
      .jpeg({ quality: 82 })
      .toFile(outPath);
  }

  cache[slug] = { srcPath, srcMtime };
  return "generated";
}

async function run() {
  const cache = loadCache();
  const results = { generated: 0, skipped: 0, missing: 0 };

  for (const entry of projectEntries) {
    const result = await generateOne(entry, cache);
    results[result] += 1;
  }

  saveCache(cache);

  console.log(
    `✓ og-images: ${results.generated} wygenerowano, ${results.skipped} aktualnych, ${results.missing} pominiętych (brak źródła)`,
  );
}

run().catch((error) => {
  console.error("Generowanie obrazków OG nie powiodło się:", error);
  process.exit(1);
});

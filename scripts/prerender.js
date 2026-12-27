// scripts/prerender.js
//
// Statyczny prerendering pod kątem SEO (Lighthouse/Core Web Vitals liczą się
// dla realnych odwiedzających, nie tylko botów — patrz CLAUDE.md).
// Uruchamiany automatycznie jako "postbuild" po `npm run build`:
//  1. serwuje zbudowaną paczkę z build/ na lokalnym porcie,
//  2. dla każdej znanej trasy otwiera ją w prawdziwym Chrome (Playwright),
//     czeka aż strona się ustabilizuje i zapisuje w pełni wyrenderowany HTML
//     z powrotem do build/<trasa>/index.html,
//  3. src/index.js wykrywa taki gotowy HTML i "przejmuje" go przez
//     hydrateRoot zamiast renderować od nowa.
//
// Uwaga: karuzela opinii ma autoplay co 5s (Reviews.jsx) — capture musi się
// zdążyć zanim ten interwał pierwszy raz odpali, inaczej zapisany stan
// (index !== 0) nie zgadzałby się z tym, od czego zaczyna świeża hydracja
// u każdego kolejnego odwiedzającego. networkidle na tych stronach osiąga się
// w praktyce w ułamku sekundy, więc jest tu bezpieczny margines.

const path = require("path");
const fs = require("fs");
const http = require("http");
const { chromium } = require("playwright");

const BUILD_DIR = path.join(__dirname, "..", "build");
const PORT = 45123;
const CONCURRENCY = 4;

const STATIC_ROUTES = [
  "/",
  "/home", // przekierowuje po stronie klienta na "/" (React Router) — mimo
  // to dostaje własny prerenderowany plik, żeby bezpośrednie wejście na ten
  // adres (nie przez nawigację w aplikacji) nie kończyło się 404.
  "/technika",
  "/ceny",
  "/gallery",
  "/druk-scienny-krakow",
  "/druk-scienny-slask",
  "/inspiracje",
  "/polityka-prywatnosci",
];

// Każda realizacja z Gallery-data.js (widoczna czy nie - patrz pole
// "visible" obok "slug" w każdym wpisie) dostaje własny prerenderowany plik
// (/gallery/<slug>/), dzięki czemu link do konkretnej realizacji działa od
// razu, a robot widzi jej tytuł i treść bez uruchamiania JavaScriptu.
// visible:false oznacza "niewylistowane", nie "usunięte": taka realizacja
// znika z siatki miniatur i z sitemap (patrz addProjectsToSitemap niżej,
// korzysta z osobnej, przefiltrowanej listy) i dostaje noindex (patrz
// GalleryV2Page.jsx), ale kto ma bezpośredni link do jej /gallery/<slug>/
// (np. wysłany wcześniej klientowi), nadal go otworzy - stąd TEN plik wciąż
// dostaje prerenderowaną stronę dla WSZYSTKICH realizacji, bez filtrowania.
// Prawdziwe usunięcie realizacji to usunięcie jej wpisu z Gallery-data.js,
// nie ustawienie visible:false. Ten skrypt czyta Gallery-data.js jako czysty
// tekst (bez transpilacji ESM), więc "visible" wyciągamy tym samym regexem,
// co "slug" - oba pola muszą zostać sąsiadującymi liniami w każdym wpisie.
const GALLERY_DATA_PATH = path.join(
  __dirname, "..", "src", "components", "Gallery", "Gallery-data.js",
);
const projectEntries = [
  ...fs
    .readFileSync(GALLERY_DATA_PATH, "utf8")
    .matchAll(/slug:\s*"([^"]+)",\s*\r?\n\s*visible:\s*(true|false)/g),
].map((m) => ({ slug: m[1], visible: m[2] !== "false" }));

const projectRoutes = projectEntries.map((p) => `/gallery/${p.slug}`);
// Tylko widoczne realizacje trafiają do sitemap - to jest "nie promujemy
// tego do wyszukiwarek", osobne od tego, czy strona w ogóle istnieje.
const sitemapProjectRoutes = projectEntries
  .filter((p) => p.visible)
  .map((p) => `/gallery/${p.slug}`);

const ROUTES = [...STATIC_ROUTES, ...projectRoutes];

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".map": "application/json",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

function startServer(originalIndexHtml) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split("?")[0]);
    const filePath = path.join(BUILD_DIR, urlPath);

    const isRealFile =
      fs.existsSync(filePath) && fs.statSync(filePath).isFile();

    if (isRealFile) {
      const ext = path.extname(filePath);
      res.setHeader(
        "Content-Type",
        MIME_TYPES[ext] || "application/octet-stream",
      );
      fs.createReadStream(filePath).pipe(res);
      return;
    }

    // SPA fallback — każda nieznana ścieżka (w tym trasy, których jeszcze
    // nie zapisaliśmy w tym przebiegu) dostaje tę samą, niezmienioną kopię
    // powłoki z pamięci. Gdyby zamiast tego czytać build/index.html z dysku,
    // po pierwszej zapisanej trasie plik ten zawierałby już wyrenderowaną
    // (i niepasującą) treść poprzedniej strony — dokładnie to psuło hydrację
    // na kolejnych trasach.
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(originalIndexHtml);
  });

  return new Promise((resolve) => {
    server.listen(PORT, () => resolve(server));
  });
}

function findChrome() {
  return CHROME_CANDIDATES.find((candidate) => fs.existsSync(candidate));
}

// Zdjęcia i filmy nie wpływają na zapisywany HTML (same znaczniki zostają),
// więc robot dostaje ten sam dokument bez czekania na ich pobranie.
const MEDIA_URL = /\.(mp4|webm|webp|jpe?g|png|gif|avif)(\?.*)?$/i;

// Domeny GTM/GA4/Ads/Meta/CookieYes - druga, niezależna warstwa zabezpieczenia
// obok window.PRERENDER poniżej. Samo window.PRERENDER już zapobiega temu, że
// public/index.html w ogóle TWORZY te elementy <script>, więc w praktyce nic
// tu nie powinno nawet próbować się połączyć - ale blokujemy to i tak na
// wypadek nieprzewidzianego kodu/trzeciej strony, która próbowałaby się z
// nimi połączyć niezależnie od naszych własnych warunków w index.html.
const TRACKING_URL =
  /(googletagmanager\.com|google-analytics\.com|analytics\.google\.com|googleadservices\.com|googlesyndication\.com|doubleclick\.net|google\.com\/ccm\/collect|connect\.facebook\.net|facebook\.com\/tr|cdn-cookieyes\.com)/i;

async function renderRoute(browser, route) {
  const page = await browser.newPage();
  const jsErrors = [];
  page.on("pageerror", (error) => jsErrors.push(error.message));
  await page.route(MEDIA_URL, (req) => req.abort());
  await page.route(TRACKING_URL, (req) => req.abort());

  // Ustawione PRZED nawigacją (addInitScript biegnie przed jakimkolwiek
  // skryptem strony, w tym naszymi inline <script> w <head>), żeby
  // public/index.html mógł sam sprawdzić ten warunek i w ogóle NIE
  // tworzyć elementów <script> dla GTM/CookieYes/Meta Pixel podczas
  // prerenderingu - nie tylko zablokować im pobranie zasobu (to by
  // zostawiło sam element <script> w DOM, zapisywany przez page.content()).
  await page.addInitScript(() => {
    window.PRERENDER = true;
  });

  await page.goto(`http://localhost:${PORT}${route}`, {
    waitUntil: "networkidle",
  });
  // Animacje wejścia (framer-motion, banery kończą się po ~4 s) muszą się
  // skończyć przed zapisem, inaczej HTML zapisze stan pośredni.
  await page.waitForTimeout(5000);

  if (jsErrors.length > 0) {
    console.warn(`  [${route}] błędy JS podczas renderowania:`, jsErrors);
  }

  const html = await page.content();

  const outDir =
    route === "/" ? BUILD_DIR : path.join(BUILD_DIR, route.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);

  console.log(
    `✓ ${route} → build/${path.relative(BUILD_DIR, outDir) || "."}/index.html`,
  );

  await page.close();
}

async function prerender() {
  if (!fs.existsSync(BUILD_DIR)) {
    console.error("Brak build/ — uruchom najpierw `npm run build`.");
    process.exit(1);
  }

  const originalIndexHtml = fs.readFileSync(
    path.join(BUILD_DIR, "index.html"),
    "utf8",
  );

  const chromePath = findChrome();
  const server = await startServer(originalIndexHtml);
  const browser = await chromium.launch(
    chromePath ? { executablePath: chromePath } : {},
  );

  try {
    const queue = [...ROUTES];
    const workers = Array.from({ length: CONCURRENCY }, async () => {
      while (queue.length > 0) {
        await renderRoute(browser, queue.shift());
      }
    });
    await Promise.all(workers);
  } finally {
    await browser.close();
    server.close();
  }

  addProjectsToSitemap(sitemapProjectRoutes);
}

// Sitemapa w build/ powstaje z public/sitemap.xml; dopisujemy tu adresy
// realizacji (z ukośnikiem na końcu, tak jak kanoniczne adresy na stronie).
function addProjectsToSitemap(routes) {
  const sitemapPath = path.join(BUILD_DIR, "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) return;

  const today = new Date().toISOString().slice(0, 10);
  const entries = routes
    .map(
      (route) => `  <url>
    <loc>https://loftprint.pl${route}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.50</priority>
  </url>
`,
    )
    .join("");

  const xml = fs.readFileSync(sitemapPath, "utf8");
  fs.writeFileSync(sitemapPath, xml.replace("</urlset>", entries + "</urlset>"));
  console.log(`✓ sitemap.xml: dopisano ${routes.length} adresów realizacji`);
}

prerender().catch((error) => {
  console.error("Prerendering nie powiódł się:", error);
  process.exit(1);
});

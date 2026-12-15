// scripts/build-gallery.js
//
// Przygotowuje jeden zestaw mediów dla komponentu BentoSlider:
//  1. dla zdjęć: generuje AVIF + WebP w szerokościach 480/960/1600 do
//     public/media/realizacje/<nazwa>/,
//  2. dla wideo: kopiuje plik .mp4 bez zmian, a z jego klatki (ffmpeg)
//     generuje "plakat" (poster) tym samym pipeline'em co zdjęcia (sharp),
//  3. zapisuje/scala szkielet danych (wymiary oryginałów) do
//     src/data/galleries/<nazwa>.json — pola layoutu (hero/focalPoint/
//     grid/alt/notes) uzupełnia się potem ręcznie albo komendą
//     /add-gallery-set (patrz .claude/commands/add-gallery-set.md).
//
// Kafle tekstowe (type: "text") nie mają pliku źródłowego - dopisuje się
// je ręcznie wprost do JSON-a; ten skrypt tylko je zachowuje przy ponownym
// uruchomieniu (nie nadpisuje/nie usuwa wpisów bez odpowiadającego pliku).
//
// Użycie: node scripts/build-gallery.js <nazwa-zestawu>
// Wymaga: npm install -D sharp (jednorazowo) oraz ffmpeg/ffprobe w PATH
// (tylko jeśli zestaw zawiera wideo - do odczytu wymiarów i wyciągnięcia
// klatki na plakat; sam skrypt o to nie dba, jeśli nie ma wideo w zestawie).

const path = require("path");
const fs = require("fs");
const os = require("os");
const { execFileSync } = require("child_process");
const sharp = require("sharp");

const WIDTHS = [480, 960, 1600];
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png"];
const VIDEO_EXTENSIONS = [".mp4", ".webm"];

const setName = process.argv[2];
if (!setName) {
  console.error("Użycie: node scripts/build-gallery.js <nazwa-zestawu>");
  process.exit(1);
}

const SRC_DIR = path.join(
  __dirname, "..", "media-src", "realizacje", setName,
);
const OUT_IMG_DIR = path.join(
  __dirname, "..", "public", "media", "realizacje", setName,
);
const OUT_JSON_PATH = path.join(
  __dirname, "..", "src", "data", "galleries", `${setName}.json`,
);

const emptyLayout = () => ({
  isHero: false,
  focalPoint: { x: 50, y: 50 },
  alt: "",
  notes: "",
  desktop: { gridColumn: "auto", gridRow: "auto" },
  mobile: { gridColumn: "auto", gridRow: "auto" },
});

// Tylko pola layoutu (nie id/type/file/width/height - te zawsze liczymy na
// świeżo z pliku źródłowego, żeby np. zmiana wymiarów zdjęcia się odświeżyła).
const layoutFieldsOf = (prior) =>
  prior && {
    isHero: prior.isHero,
    focalPoint: prior.focalPoint,
    alt: prior.alt,
    notes: prior.notes,
    desktop: prior.desktop,
    mobile: prior.mobile,
  };

// Generuje AVIF+WebP w 3 szerokościach z dowolnego plik źródłowego obrazu
// (dla zdjęć to oryginał, dla wideo to wyciągnięta klatka-plakat).
async function generateResponsiveImage(srcPath, outDir, id) {
  for (const width of WIDTHS) {
    const resized = sharp(srcPath).resize({ width, withoutEnlargement: true });

    await resized
      .clone()
      // effort: 4 to domyślna wartość sharp — podnieś, jeśli kiedyś
      // będzie potrzebna mniejsza waga plików za cenę dłuższego builda;
      // zmniejsz (2-3), jeśli build na dużej partii zdjęć zacznie
      // przeszkadzać czasem.
      .avif({ quality: 50, effort: 4 })
      .toFile(path.join(outDir, `${id}-${width}.avif`));

    await resized
      .clone()
      .webp({ quality: 75 })
      .toFile(path.join(outDir, `${id}-${width}.webp`));
  }
}

function probeVideoDimensions(srcPath) {
  const out = execFileSync("ffprobe", [
    "-v", "error",
    "-select_streams", "v:0",
    "-show_entries", "stream=width,height",
    "-of", "csv=p=0:s=x",
    srcPath,
  ]).toString().trim();
  const [width, height] = out.split("x").map(Number);
  return { width, height };
}

function extractPosterFrame(srcPath, outJpgPath) {
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel", "error",
    "-ss", "1",
    "-i", srcPath,
    "-frames:v", "1",
    "-update", "1",
    outJpgPath,
  ]);
}

function hasFfmpeg() {
  try {
    execFileSync("ffprobe", ["-version"], { stdio: "ignore" });
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

async function main() {
  if (!fs.existsSync(SRC_DIR)) {
    console.error(`Brak folderu ${SRC_DIR} — dodaj tam zdjęcia/wideo źródłowe.`);
    process.exit(1);
  }

  const allFiles = fs.readdirSync(SRC_DIR).sort();
  const imageFiles = allFiles.filter((f) =>
    IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()),
  );
  const videoFiles = allFiles.filter((f) =>
    VIDEO_EXTENSIONS.includes(path.extname(f).toLowerCase()),
  );

  if (imageFiles.length === 0 && videoFiles.length === 0) {
    console.error(`Brak zdjęć/wideo w ${SRC_DIR}.`);
    process.exit(1);
  }

  if (videoFiles.length > 0 && !hasFfmpeg()) {
    console.error(
      "Znaleziono pliki wideo, ale ffmpeg/ffprobe nie są dostępne w PATH — " +
        "zainstaluj ffmpeg albo usuń wideo z folderu źródłowego.",
    );
    process.exit(1);
  }

  fs.mkdirSync(OUT_IMG_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(OUT_JSON_PATH), { recursive: true });

  const existing = fs.existsSync(OUT_JSON_PATH)
    ? JSON.parse(fs.readFileSync(OUT_JSON_PATH, "utf8"))
    : null;
  const existingById = new Map(
    (existing?.images ?? []).map((img) => [img.id, img]),
  );

  const images = [];
  const processedIds = new Set();

  for (const file of imageFiles) {
    const id = path.parse(file).name;
    const srcPath = path.join(SRC_DIR, file);
    const metadata = await sharp(srcPath).metadata();

    await generateResponsiveImage(srcPath, OUT_IMG_DIR, id);

    const prior = existingById.get(id);
    images.push({
      id,
      type: "image",
      file,
      width: metadata.width,
      height: metadata.height,
      ...emptyLayout(),
      ...layoutFieldsOf(prior),
    });
    processedIds.add(id);

    console.log(`✓ ${file} (${metadata.width}x${metadata.height})`);
  }

  for (const file of videoFiles) {
    const id = path.parse(file).name;
    const srcPath = path.join(SRC_DIR, file);
    const { width, height } = probeVideoDimensions(srcPath);

    const posterJpg = path.join(os.tmpdir(), `${setName}-${id}-poster.jpg`);
    extractPosterFrame(srcPath, posterJpg);
    await generateResponsiveImage(posterJpg, OUT_IMG_DIR, id);
    try {
      fs.rmSync(posterJpg, { force: true });
    } catch {
      // Plik tymczasowy w os.tmpdir() - nieistotne, jeśli Windows chwilę
      // trzyma uchwyt po ffmpeg; i tak zostanie posprzątany przez system.
    }

    fs.copyFileSync(srcPath, path.join(OUT_IMG_DIR, `${id}.mp4`));

    const prior = existingById.get(id);
    images.push({
      id,
      type: "video",
      file,
      width,
      height,
      ...emptyLayout(),
      ...layoutFieldsOf(prior),
    });
    processedIds.add(id);

    console.log(`✓ ${file} (wideo, plakat ${width}x${height})`);
  }

  // Kafle bez pliku źródłowego (np. type: "text") nie są tu generowane,
  // ale nie wolno ich zgubić przy ponownym odpaleniu skryptu.
  for (const img of existing?.images ?? []) {
    if (!processedIds.has(img.id)) {
      images.push(img);
    }
  }

  const data = {
    slug: setName,
    title: existing?.title ?? "",
    notes: existing?.notes ?? "",
    images,
  };

  fs.writeFileSync(OUT_JSON_PATH, JSON.stringify(data, null, 2) + "\n");

  console.log(
    `\n✓ ${imageFiles.length} zdjęć, ${videoFiles.length} wideo → ` +
      `public/media/realizacje/${setName}/\n` +
      `✓ dane zapisane do src/data/galleries/${setName}.json — ` +
      `uzupełnij pola layoutu (hero/focalPoint/grid/alt/notes) przed ` +
      `użyciem w komponencie.`,
  );
}

main().catch((error) => {
  console.error("Przygotowanie galerii nie powiodło się:", error);
  process.exit(1);
});

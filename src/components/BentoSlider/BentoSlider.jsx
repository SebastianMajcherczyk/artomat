import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, PlayArrow } from "@mui/icons-material";
import "./BentoSlider.css";

const WIDTHS = [480, 960, 1600];

// Rozpiętość kafla w kolumnach z zapisanego "1 / 3" -> 2, "auto" -> 1
// (fallback dla zestawów, którym jeszcze nie uzupełniono layoutu).
const spanOf = (gridColumn) => {
  const match = /^(\d+)\s*\/\s*(\d+)$/.exec(gridColumn ?? "");
  if (!match) return 1;
  return Number(match[2]) - Number(match[1]);
};

// Liczba wierszy siatki potrzebna dla danego zestawu, z zapisanych "7 / 9"
// -> 8 (koniec - 1). Siatka ma stałą, ograniczoną wysokość (.bento-grid w
// BentoSlider.scss) niezależnie od tej liczby - to tylko dzieli tę
// wysokość na odpowiednie proporcje, więc cały zestaw zawsze mieści się na
// ekranie bez przewijania, nawet przy wielu kaflach.
const rowCountOf = (images, breakpoint) => {
  let max = 1;
  for (const image of images) {
    const match = /^(\d+)\s*\/\s*(\d+)$/.exec(image[breakpoint]?.gridRow ?? "");
    if (match) max = Math.max(max, Number(match[2]) - 1);
  }
  return max;
};

// Siatka ma stałą maks. szerokość (.bento-grid w BentoSlider.scss: 760px
// desktop / 480px mobile), więc kolumna to stały ułamek w px, nie vw.
const sizesFor = (image) => {
  const desktopPx = spanOf(image.desktop?.gridColumn) * (760 / 4);
  const mobilePx = spanOf(image.mobile?.gridColumn) * (480 / 2);
  return `(min-width: 768px) ${desktopPx}px, ${mobilePx}px`;
};

const srcSetFor = (slug, id, ext) =>
  WIDTHS.map(
    (w) =>
      `${process.env.PUBLIC_URL}/media/realizacje/${slug}/${id}-${w}.${ext} ${w}w`,
  ).join(", ");

// Powyżej tego mnożnika niedopasowania proporcji (kafel vs. medium)
// przełączamy z "cover" (przycina, wypełnia kafel) na "contain" (skaluje,
// pokazuje całość, dokłada neutralne tło po bokach) - żeby pionowe/mocno
// odstające od kształtu kafla zdjęcia/wideo nie były toporanie przycinane.
// 1.0 = idealne dopasowanie; empirycznie dobrane, do skorygowania w razie
// potrzeby po dalszych testach z realnymi mediami.
const FIT_MISMATCH_THRESHOLD = 1.4;

// Mierzy realny, wyrenderowany kształt kafla (ResizeObserver, ten sam wzorzec
// co MediaGallery.jsx) i porównuje z naturalnymi proporcjami medium, żeby
// automatycznie dobrać cover/contain - bez ręcznego flagowania per zdjęcie,
// bo układ/proporcje będą się zmieniać w miarę dodawania nowych realizacji.
const useFitMode = (ref, naturalRatio) => {
  const [mode, setMode] = useState("cover");

  useEffect(() => {
    const el = ref.current;
    if (!el || !naturalRatio) return undefined;

    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      const boxRatio = width / height;
      const mismatch =
        Math.max(boxRatio, naturalRatio) / Math.min(boxRatio, naturalRatio);
      setMode(mismatch > FIT_MISMATCH_THRESHOLD ? "contain" : "cover");
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, naturalRatio]);

  return mode;
};

const gridVarsOf = (image) => ({
  "--bento-col-desktop": image.desktop?.gridColumn ?? "auto",
  "--bento-row-desktop": image.desktop?.gridRow ?? "auto",
  "--bento-col-mobile": image.mobile?.gridColumn ?? "auto",
  "--bento-row-mobile": image.mobile?.gridRow ?? "auto",
});

const ResponsivePicture = ({ slug, id, alt, width, height, focalPoint, image, eager, fitMode }) => (
  <picture>
    <source type="image/avif" srcSet={srcSetFor(slug, id, "avif")} sizes={sizesFor(image)} />
    <source type="image/webp" srcSet={srcSetFor(slug, id, "webp")} sizes={sizesFor(image)} />
    <img
      className={
        "bento-tile__img" + (fitMode === "contain" ? " bento-tile__img--contain" : "")
      }
      src={`${process.env.PUBLIC_URL}/media/realizacje/${slug}/${id}-960.webp`}
      width={width}
      height={height}
      alt={alt || ""}
      style={{
        objectPosition: `${focalPoint?.x ?? 50}% ${focalPoint?.y ?? 50}%`,
      }}
      fetchpriority={eager ? "high" : undefined}
      loading={eager ? undefined : "lazy"}
      decoding={eager ? undefined : "async"}
    />
  </picture>
);

// Gdy medium jest wyświetlane jako "contain" (patrz useFitMode), reszta
// kafla nie zostaje pustym szarym tłem - wypełnia ją rozmyta, przyciemniona
// kopia tego samego (małego, 480px) pliku, żeby wyglądało to jak świadomy
// zabieg projektowy, a nie puste miejsce. Ten sam, już i tak generowany
// plik - nic dodatkowego nie trzeba wytwarzać ani pobierać osobno.
const letterboxStyleOf = (slug, id, fitMode) =>
  fitMode === "contain"
    ? {
        "--bento-bg-url": `url(${process.env.PUBLIC_URL}/media/realizacje/${slug}/${id}-480.webp)`,
      }
    : undefined;

const ImageTile = ({ slug, image, isFirstSlide }) => {
  const eager = isFirstSlide && image.isHero;
  const tileRef = useRef(null);
  const fitMode = useFitMode(tileRef, image.width / image.height);

  return (
    <div
      className={"bento-tile" + (fitMode === "contain" ? " bento-tile--letterboxed" : "")}
      style={{ ...gridVarsOf(image), ...letterboxStyleOf(slug, image.id, fitMode) }}
      ref={tileRef}
    >
      <ResponsivePicture
        slug={slug}
        id={image.id}
        alt={image.alt}
        width={image.width}
        height={image.height}
        focalPoint={image.focalPoint}
        image={image}
        eager={eager}
        fitMode={fitMode}
      />
    </div>
  );
};

// Kafel wideo: pokazuje plakat (wyciągnięty z filmu, taki sam pipeline jak
// zdjęcia) z przyciskiem odtwarzania; sam <video> montuje się w DOM-ie
// dopiero po kliknięciu (preload="none" na starcie - nic nie pobiera się
// zawczasu), żeby wiele kafli wideo na slajdzie nie obciążało wydajności.
const VideoTile = ({ slug, image }) => {
  const [playing, setPlaying] = useState(false);
  const tileRef = useRef(null);
  const fitMode = useFitMode(tileRef, image.width / image.height);

  return (
    <div
      className={
        "bento-tile bento-tile--video" +
        (fitMode === "contain" ? " bento-tile--letterboxed" : "")
      }
      style={{ ...gridVarsOf(image), ...letterboxStyleOf(slug, image.id, fitMode) }}
      ref={tileRef}
    >
      {playing ? (
        <video
          className={
            "bento-tile__img" + (fitMode === "contain" ? " bento-tile__img--contain" : "")
          }
          src={`${process.env.PUBLIC_URL}/media/realizacje/${slug}/${image.id}.mp4`}
          controls
          autoPlay
          playsInline
        />
      ) : (
        <button
          type="button"
          className="bento-tile__play"
          onClick={() => setPlaying(true)}
          aria-label="Odtwórz wideo"
        >
          <ResponsivePicture
            slug={slug}
            id={image.id}
            alt={image.alt}
            width={image.width}
            height={image.height}
            focalPoint={image.focalPoint}
            image={image}
            eager={false}
            fitMode={fitMode}
          />
          <span className="bento-tile__play-icon">
            <PlayArrow />
          </span>
        </button>
      )}
    </div>
  );
};

const TextTile = ({ image }) => (
  <div className="bento-tile bento-tile--text" style={gridVarsOf(image)}>
    <div className="bento-tile__text-inner">
      <h4>{image.title}</h4>
      <p>{image.body}</p>
    </div>
  </div>
);

const BentoTile = ({ slug, image, isFirstSlide }) => {
  if (image.type === "text") return <TextTile image={image} />;
  if (image.type === "video") return <VideoTile slug={slug} image={image} />;
  return <ImageTile slug={slug} image={image} isFirstSlide={isFirstSlide} />;
};

// Pokazuje realizacje jako przewijane poziomo (scroll-snap) slajdy, każdy
// będący siatką bento dopasowaną do proporcji mediów danego zestawu (zdjęcia,
// wideo, kafle tekstowe). Układ kafli (desktop/mobile) jest zapisany w
// danych zestawu (src/data/galleries) — wybrany przy dodawaniu realizacji,
// nie liczony w przeglądarce w runtime. Przełączanie desktop/mobile jest
// czysto CSS-owe (custom properties + media query w BentoSlider.scss), więc
// zmiana szerokości okna nigdy nie przelicza layoutu w JS. Wysokość siatki
// jest też stała/ograniczona (.bento-grid), więc cały zestaw zawsze mieści
// się w jednym ekranie bez przewijania, niezależnie od liczby kafli.
const BentoSlider = ({ sets }) => {
  const scrollerRef = useRef(null);
  const settleTimer = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const count = sets.length;

  const goToSlide = (index) => {
    const clamped = Math.max(0, Math.min(count - 1, index));
    scrollerRef.current?.scrollTo({
      left: clamped * (scrollerRef.current?.clientWidth ?? 0),
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  };

  const handleScroll = () => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const scroller = scrollerRef.current;
      if (!scroller || !scroller.clientWidth) return;
      setActiveIndex(Math.round(scroller.scrollLeft / scroller.clientWidth));
    }, 120);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") goToSlide(activeIndex + 1);
    if (e.key === "ArrowLeft") goToSlide(activeIndex - 1);
  };

  return (
    <div
      className="bento-slider"
      role="region"
      aria-label="Galeria realizacji"
      onKeyDown={handleKeyDown}
    >
      {count > 1 && (
        <>
          <button
            type="button"
            className="bento-nav bento-nav--prev"
            onClick={() => goToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Poprzednia realizacja"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="bento-nav bento-nav--next"
            onClick={() => goToSlide(activeIndex + 1)}
            disabled={activeIndex === count - 1}
            aria-label="Następna realizacja"
          >
            <ChevronRight />
          </button>
        </>
      )}

      <div
        className="bento-scroller"
        ref={scrollerRef}
        onScroll={handleScroll}
      >
        {sets.map((set, slideIndex) => (
          <div className="bento-slide" key={set.slug}>
            {set.title && <h3 className="bento-slide__title">{set.title}</h3>}
            <div
              className="bento-grid"
              style={{
                "--bento-rows-desktop": rowCountOf(set.images, "desktop"),
                "--bento-rows-mobile": rowCountOf(set.images, "mobile"),
              }}
            >
              {set.images.map((image) => (
                <BentoTile
                  key={image.id}
                  slug={set.slug}
                  image={image}
                  isFirstSlide={slideIndex === 0}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="bento-dots">
          {sets.map((set, i) => (
            <button
              key={set.slug}
              type="button"
              className={
                "bento-dot" + (i === activeIndex ? " bento-dot--active" : "")
              }
              aria-label={`Przejdź do realizacji ${i + 1}`}
              aria-current={i === activeIndex}
              onClick={() => goToSlide(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BentoSlider;

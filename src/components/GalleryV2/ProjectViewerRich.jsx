import React, { useEffect, useRef, useState } from "react";
import { Close, ChevronLeft, ChevronRight } from "@mui/icons-material";
import "./ProjectViewerRich.css";

const AUTOPLAY_MS = 11000;

// Następca ProjectViewerV2 (ten plik zostaje na razie nieużywany, jako
// siatka bezpieczeństwa) - ta sama mechanika slidera (scroll-snap,
// strzałki, licznik, pętla, autoplay, pauza/play wideo w zależności od
// widoczności), rozszerzona o tytuł (zawsze, z fallbackiem na tytuł
// realizacji z miniatury) i opcjonalny, dłuższy opis pod każdym
// zdjęciem/wideo. Podpis jest częścią tego samego slajdu co media (nie
// osobnym elementem podmienianym przez JS), więc - tak jak już dziś alt
// na obrazkach - jest zawsze obecny w DOM-ie dla każdego slajdu, nie tylko
// aktywnego: crawler/bot widzi wszystkie tytuły i opisy w statycznym
// HTML-u, bez żadnej interakcji.
//
// Tytuły/opisy per zdjęcie (media[].title / media[].description w
// Gallery-data.js) są w pełni opcjonalne i dodawane stopniowo - brak
// opisu po prostu nie renderuje akapitu, nic się nie "psuje" wizualnie.
const ProjectViewerRich = ({ project, onClose }) => {
  const media = project.media;
  const count = media.length;
  const loop = count > 1;

  const slides = loop ? [media[count - 1], ...media, media[0]] : media;
  const offset = loop ? 1 : 0;

  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  const settleTimer = useRef(null);
  const pendingReal = useRef(null);
  // Blokuje kolejny step() póki trwa animowany scroll po poprzednim - bez
  // tego szybkie klikanie strzałek przy granicy pętli (np. next tuż przed
  // tym, jak settle() zdąży fizycznie poprawić scrollLeft z pozycji kopii
  // na realną) przerywa animację w połowie i każe jej dokończyć do
  // zupełnie innego miejsca, co wygląda jak duży skok przez cały pasek.
  const isAnimating = useRef(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slideWidth = () => scrollerRef.current?.clientWidth ?? 0;

  const currentPos = () => {
    const scroller = scrollerRef.current;
    if (!scroller || !slideWidth()) return offset;
    return Math.round(scroller.scrollLeft / slideWidth());
  };

  const realIndexFromPos = (pos) => {
    if (!loop) return pos;
    if (pos === 0) return count - 1;
    if (pos === slides.length - 1) return 0;
    return pos - offset;
  };

  const jumpTo = (slidePos) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollLeft = slidePos * slideWidth();
  };

  const goToSlide = (slidePos) => {
    scrollerRef.current?.scrollTo({
      left: slidePos * slideWidth(),
      behavior: "smooth",
    });
  };

  const step = (dir) => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const from = pendingReal.current ?? realIndexFromPos(currentPos());
    const to = (from + dir + count) % count;
    pendingReal.current = to;

    let pos;
    if (dir > 0 && from === count - 1) pos = slides.length - 1;
    else if (dir < 0 && from === 0) pos = 0;
    else pos = to + offset;
    goToSlide(pos);
  };

  const settle = () => {
    pendingReal.current = null;
    isAnimating.current = false;
    const pos = currentPos();
    if (loop && pos === 0) {
      jumpTo(count);
      setActiveIndex(count - 1);
    } else if (loop && pos === slides.length - 1) {
      jumpTo(1);
      setActiveIndex(0);
    } else {
      setActiveIndex(realIndexFromPos(pos));
    }
  };

  const handleScroll = () => {
    setActiveIndex(realIndexFromPos(currentPos()));
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(settle, 120);
  };

  useEffect(() => {
    jumpTo(offset);
    isAnimating.current = false;
    return () => clearTimeout(settleTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target.querySelector("video");
          if (!video) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { root: scroller, threshold: [0.6] },
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [project]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    // Chowany scrollbar (overflow: hidden) poszerza dostępną szerokość o
    // swoją grubość, co przy wyjustowanym tekście zmienia zawijanie wierszy
    // i wysokość akapitów nad i pod miejscem otwarcia - od czasu, gdy strona
    // pod spodem zostaje zamontowana (backgroundLocation w App-lazy.jsx),
    // ten efekt jest widoczny jako drobny "dryf" pozycji scrolla po
    // zamknięciu modalu. Doliczenie tej samej szerokości jako padding-right
    // na czas otwarcia modalu eliminuje tę zmianę layoutu.
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, []);

  // Fokus klawiatury: zapamiętujemy element, który miał fokus przed
  // otwarciem (link miniatury w galerii, jeśli otwarto kliknięciem/Enterem;
  // <body>, jeśli wejście było bezpośrednio pod adres realizacji), po
  // otwarciu przenosimy fokus do okna, a po zamknięciu próbujemy wrócić do
  // tego elementu. Jeśli go nie ma (wejście z adresu, zmiana slajdu nie
  // wchodzi w grę, bo komponent przy tym się nie odmontowuje), szukamy
  // miniatury odpowiadającej tej realizacji, a w ostatniej kolejności
  // nagłówka galerii.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    openerRef.current =
      previouslyFocused && previouslyFocused !== document.body
        ? previouslyFocused
        : null;
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      const opener = openerRef.current;
      if (opener && document.body.contains(opener)) {
        opener.focus();
        return;
      }
      const thumb = document.querySelector(
        `[data-slug="${project.slug}"]`,
      );
      if (thumb) {
        thumb.focus();
        return;
      }
      document.getElementById("gallery-heading")?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const next = () => step(1);
  const prev = () => step(-1);

  useEffect(() => {
    if (!loop) return undefined;
    const timer = setInterval(() => step(1), AUTOPLAY_MS);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusables = Array.from(
          dialog.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => !el.disabled && el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (!loop) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div
      className="pvr"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <button
        type="button"
        className="pvr-close"
        onClick={onClose}
        aria-label="Zamknij"
        ref={closeButtonRef}
      >
        <Close />
      </button>

      {count > 1 && (
        <>
          {/* Wizualny licznik jest dekoracyjny - ta sama informacja trafia
              do czytników ekranu przez region aria-live niżej (tylko numer
              slajdu, bez podpisu, żeby nie dublować tego, co czytnik i tak
              znajdzie w treści aktualnego slajdu). */}
          <div className="pvr-counter" aria-hidden="true">
            {`${activeIndex + 1} / ${count}`}
          </div>
          <div className="pvr-sr-only" aria-live="polite" aria-atomic="true">
            {`Slajd ${activeIndex + 1} z ${count}`}
          </div>
        </>
      )}

      {loop && (
        <>
          <button
            type="button"
            className="pvr-nav pvr-nav--prev"
            onClick={prev}
            aria-label="Poprzednia pozycja"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="pvr-nav pvr-nav--next"
            onClick={next}
            aria-label="Następna pozycja"
          >
            <ChevronRight />
          </button>
        </>
      )}

      <div className="pvr-scroller" ref={scrollerRef} onScroll={handleScroll}>
        {slides.map((item, pos) => {
          const title = item.title || project.title;
          // Jedna, aktualnie widoczna pozycja (łącznie z kopiami użytymi do
          // zapętlenia) jest dostępna dla czytników ekranu - resztę slajdów
          // (poza kadrem i kopie) wyłączamy z drzewa dostępności i z
          // nawigacji klawiaturą. Treść w DOM-ie zostaje niezmienna (crawler
          // nadal widzi wszystkie tytuły/opisy - patrz komentarz wyżej),
          // zmienia się tylko to, co jest wystawione przez aria-hidden/inert.
          const isCurrent = pos === activeIndex + offset;

          return (
            <div
              key={`${project.slug}-${pos}`}
              className="pvr-slide"
              ref={(el) => (slideRefs.current[pos] = el)}
              aria-hidden={!isCurrent}
              {...(!isCurrent ? { inert: "" } : {})}
            >
              <div className="pvr-media-wrap">
                {item.type === "image" ? (
                  <img
                    src={item.src}
                    alt={item.alt || title}
                    className="pvr-media"
                    loading={pos <= 2 ? "eager" : "lazy"}
                  />
                ) : (
                  <video
                    src={item.src}
                    className="pvr-media"
                    muted
                    loop
                    playsInline
                    preload={pos === offset ? "auto" : "metadata"}
                  />
                )}
              </div>

              <div className="pvr-caption">
                <h3>{title}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectViewerRich;

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./FocusSliceCarousel.css";

// Kafel wideo odtwarza się (wyciszony, w pętli) od razu, gdy stanie się
// aktywny/skupiony - "focus" w tej karuzeli to już i tak kliknięcie, więc
// nie ma potrzeby osobnego przycisku play jak w BentoSlider. Wyciszenie
// jest celowe: autoplay bez wyciszenia bywa blokowany przez przeglądarki,
// a to ma działać identycznie też przy nawigacji strzałkami, nie tylko
// kliknięciem.
// Te trzy wartości muszą się zgadzać z $unfocused-width / $unfocused-width-mobile
// / gap w FocusSliceCarousel.scss - stąd dubel, ale potrzebny: szerokość
// całego wiersza jest teraz liczona analitycznie w JS (patrz niżej, dlaczego).
const UNFOCUSED_WIDTH = 90;
const UNFOCUSED_WIDTH_MOBILE = 64;
const GAP = 4;
// Musi się zgadzać z "+ 24px" w regule :hover w .scss (podgląd pod
// kursorem). Wliczone NA STAŁE do szerokości wiersza (patrz totalWidth
// niżej), nie tylko gdy coś jest akurat pod kursorem - próba dynamicznego
// dokładania/odejmowania tego zapasu w reakcji na onMouseEnter/Leave
// (poprzednia wersja) powodowała sprzężenie zwrotne: poszerzenie wiersza
// przesuwało w bok wszystkie kafle PO najechanym, co czasem wypychało
// kursor na granicę sąsiedniego kafla w trakcie animacji, odpalając kolejne
// mouseenter/mouseleave jako SKUTEK UBOCZNY własnej animacji - stąd widoczne
// "trzęsienie się" przez 1-2s. Stały zapas = wiersz nigdy się nie przesuwa
// w reakcji na hover, więc ta pętla nie ma jak powstać. Koszt: karuzela w
// spoczynku jest stale o te 24px szersza niż ściśle potrzeba - niezauważalne
// wizualnie (scentrowana, 12px na stronę), dużo tańsze niż migotanie.
const HOVER_EXTRA = 24;
// Musi się zgadzać z $bp-desktop w .scss.
const BP_DESKTOP = 768;

const SliceMedia = ({ item, focused, eager }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (focused) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [focused]);

  if (item.type === "video") {
    return (
      <video
        ref={videoRef}
        className="fsc-slice__img"
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="metadata"
      />
    );
  }

  return (
    <img
      className="fsc-slice__img"
      src={item.src}
      alt={item.alt || ""}
      loading={eager ? undefined : "lazy"}
      decoding="async"
    />
  );
};

// Karuzela "focus slice" (wzorowana na popularnym wzorcu znanym m.in. z
// komponentu Framer "Focus Slice Carousel") - rząd kafli o stałej
// wysokości, jeden aktywny/rozwinięty na raz. Nieaktywny kafel ma stałą,
// wąską szerokość (90px - patrz .fsc-slice w .scss); aktywny ma szerokość
// wyliczoną z jego WŁASNYCH proporcji przy tej samej wysokości - więc nigdy
// nie jest przycinany ani "rozciągany", zawsze widać całe zdjęcie/wideo w
// naturalnych proporcjach. Łączna szerokość całej karuzeli to po prostu
// suma szerokości kafli (karuzela NIE rozciąga się na 100% kontenera) -
// stąd przy 3 elementach jest wąska, a przy 8 szersza.
//
// WAŻNE #1: szerokość aktywnego kafla jest liczona w JS (rowHeight * ratio),
// NIE przez CSS aspect-ratio + flex-basis:auto, mimo że to drugie wydawało
// się prostsze. Powód: CSS nie potrafi płynnie animować flex-basis
// pomiędzy konkretną wartością w px a "auto" - przejście po prostu
// "przeskakuje" natychmiast do docelowej szerokości zamiast się płynnie
// rozszerzać (sprawdzone klatka po klatce - to był realny, niewidoczny
// gołym okiem bug, nie tylko teoria). Wysokość wiersza (420/260) bierzemy
// WPROST z breakpointu przez matchMedia, NIE przez ResizeObserver na samym
// .fsc - obserwowanie własnej szerokości elementu, której wartość JS samo
// ustawia (patrz WAŻNE #2), tworzyło pętlę sprzężenia zwrotnego: zmiana
// szerokości (np. po najechaniu na kafel) odpalała obserwator, ten
// przeliczał stan, co mogło (przez zaokrąglenia w trakcie animacji
// przejścia CSS) nieznacznie zmieniać zmierzoną wysokość, co ponownie
// przeliczało szerokość aktywnego kafla - w praktyce dawało to widoczne,
// szybkie "trzęsienie się" całego wiersza. matchMedia nie ma tego problemu,
// bo zależy tylko od szerokości okna, nigdy od rozmiaru tego komponentu.
//
// WAŻNE #2: z tego samego powodu CAŁY wiersz (.fsc) też dostaje jawną
// szerokość w px z JS zamiast CSS-owego width:fit-content/inline-flex.
// Próba "niech przeglądarka sama zmierzy sumę dzieci" (fit-content,
// inline-flex - obie sprawdzone) kończyła się tym, że przeglądarka
// zamrażała szerokość kontenera na samej sumie odstępów (gap), ignorując
// całą szerokość dzieci, mimo że każde dziecko z osobna miało poprawny
// rozmiar (scrollWidth kontenera był poprawny, ale jego własny
// box/clientWidth - nie). To wygląda na błąd przeglądarki w połączeniu
// intrinsic-sizing flexboxa z dynamicznie zmienianym flex-basis dziecka,
// a nie błąd w tym komponencie - stąd obejście: liczymy sumę sami.
const FocusSliceCarousel = ({ items, height = 420, mobileHeight = 260 }) => {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < BP_DESKTOP,
  );

  useLayoutEffect(() => {
    const mql = window.matchMedia(`(max-width: ${BP_DESKTOP - 1}px)`);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  const rowHeight = isMobile ? mobileHeight : height;

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      setFocusedIndex((i) => Math.min(items.length - 1, i + 1));
    }
    if (e.key === "ArrowLeft") {
      setFocusedIndex((i) => Math.max(0, i - 1));
    }
  };

  // Przeciąganie myszą (chwyć i przesuń) - gdy wiersz jest szerszy niż
  // ekran (np. dużo kafli na średnim ekranie, zbyt wąskim na pełną
  // szerokość, ale za szerokim na breakpoint mobilny), zamiast paska
  // przewijania użytkownik może po prostu złapać i pociągnąć, tak jak na
  // dotyku. Pasek przewijania jest wizualnie ukryty w .scss (scrollbar
  // pozostaje funkcjonalnie dostępny - to tylko ukrycie samego widżetu,
  // przewijanie kółkiem myszy nadal działa).
  const handleMouseDown = (e) => {
    // Lewy przycisk, i tylko gdy jest co przeciągać.
    if (e.button !== 0) return;
    const scroller = e.currentTarget;
    if (scroller.scrollWidth <= scroller.clientWidth) return;

    const startX = e.pageX;
    const startScrollLeft = scroller.scrollLeft;
    let dragged = false;
    scroller.classList.add("fsc--dragging");

    const onMouseMove = (moveEvent) => {
      const dx = moveEvent.pageX - startX;
      if (Math.abs(dx) > 4) dragged = true;
      scroller.scrollLeft = startScrollLeft - dx;
    };

    const onMouseUp = () => {
      scroller.classList.remove("fsc--dragging");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      if (dragged) {
        // To był przeciąg, nie klik - nie pozwól, żeby "zwolnienie"
        // kliknięcia na kaflu pod kursorem zmieniło fokus.
        const suppressClick = (clickEvent) => {
          clickEvent.stopPropagation();
          clickEvent.preventDefault();
        };
        scroller.addEventListener("click", suppressClick, { capture: true, once: true });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const focusedItem = items[focusedIndex];
  const focusedRatio =
    focusedItem?.width && focusedItem?.height ? focusedItem.width / focusedItem.height : 1.6;
  const focusedWidth = Math.round(rowHeight * focusedRatio);
  const unfocusedWidth = isMobile ? UNFOCUSED_WIDTH_MOBILE : UNFOCUSED_WIDTH;
  const hoverReserve = isMobile ? 0 : HOVER_EXTRA;
  const totalWidth =
    focusedWidth + (items.length - 1) * unfocusedWidth + (items.length - 1) * GAP + hoverReserve;

  return (
    <div
      className="fsc"
      role="listbox"
      aria-label="Karuzela realizacji"
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onDragStart={(e) => e.preventDefault()}
      style={{
        "--fsc-height": `${height}px`,
        "--fsc-height-mobile": `${mobileHeight}px`,
        width: `${totalWidth}px`,
      }}
    >
      {items.map((item, i) => {
        const focused = i === focusedIndex;
        return (
          <button
            key={item.id}
            type="button"
            role="option"
            aria-selected={focused}
            className={"fsc-slice" + (focused ? " fsc-slice--focused" : "")}
            style={focused ? { flexBasis: `${focusedWidth}px` } : undefined}
            onClick={() => setFocusedIndex(i)}
            aria-label={item.title || item.alt || `Pozycja ${i + 1}`}
          >
            <SliceMedia item={item} focused={focused} eager={i === 0} />
            <span className="fsc-slice__dim" />
            {(item.title || item.description) && (
              <span className="fsc-slice__caption">
                {item.title && <strong>{item.title}</strong>}
                {item.description && <span>{item.description}</span>}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default FocusSliceCarousel;

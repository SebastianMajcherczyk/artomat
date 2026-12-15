import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash, state } = useLocation();
  // Ten komponent montuje się raz, globalnie (patrz App-lazy.jsx), więc jego
  // pierwszy efekt odpala się też przy zwykłym twardym odświeżeniu strony -
  // nie tylko przy nawigacji w obrębie aplikacji. Wymuszenie scrollTo(0,0)
  // przy tym pierwszym montowaniu ścigało się wtedy z natywnym przywracaniem
  // pozycji scrolla przez przeglądarkę po refreshu, dając widoczny "błysk"
  // góry strony przed doskoczeniem do właściwego miejsca. Pomijamy więc ten
  // pierwszy przebieg efektu - scrollTo(0,0) ma reagować tylko na faktyczną
  // zmianę trasy w działającej już aplikacji.
  const isFirstRender = useRef(true);
  // Zapamiętuje pathname z backgroundLocation, gdy ostatnia nawigacja
  // otworzyła modal realizacji nad bieżącą stroną (patrz backgroundLocation
  // w App-lazy.jsx) - true location zmienia się wtedy na /gallery/:slug,
  // mimo że widoczna strona (zamontowana pod spodem) wcale się nie zmienia,
  // więc normalny scrollTo(0,0) by ją niepotrzebnie przewinął. Potem, przy
  // zamknięciu modalu (navigate(-1) w GalleryProjectModal.jsx), pathname
  // wraca dokładnie do tej zapamiętanej wartości - to też pomijamy, zamiast
  // zresetować scroll na stronie, która przez cały czas była zamontowana.
  const backgroundPathname = useRef(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      backgroundPathname.current = state?.backgroundLocation?.pathname ?? null;
      return;
    }

    const isOpeningModal = !!state?.backgroundLocation;
    const isClosingModal =
      !isOpeningModal &&
      backgroundPathname.current !== null &&
      pathname === backgroundPathname.current;

    backgroundPathname.current = isOpeningModal
      ? state.backgroundLocation.pathname
      : null;

    if (isOpeningModal || isClosingModal) return;

    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash, state]);

  return null;
};

export default ScrollToTop;

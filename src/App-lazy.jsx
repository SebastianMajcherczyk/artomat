import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import "./App.css";
import { Header } from "./components/Header/Header";
import HomePage from "./pages/HomePage";
import TechnikaPage from "./pages/TechnikaPage";
import CenyPage from "./pages/CenyPage";
import { DrukSciennyKrakow } from "./components/DrukSciennyKrakow/DrukSciennyKrakow";
import { DrukSciennySlask } from "./components/DrukSciennySlask/DrukSciennySlask";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import GalleryV2Page from "./pages/GalleryV2Page";
import GalleryProjectModal from "./pages/GalleryProjectModal";
import InspiracjePage from "./pages/InspiracjePage";
import PolitykaPrywatnosciPage from "./pages/PolitykaPrywatnosciPage";
import TmpFocusSliceDemo from "./pages/_tmp_FocusSliceDemo";

const AppLazy = () => {
  const location = useLocation();
  // Wzorzec "background location" (standardowy sposób na routing modali w
  // react-router): linki "Zobacz więcej zdjęć tej realizacji" na
  // /druk-scienny-krakow i /druk-scienny-slask (KrakowRealizacje.jsx,
  // SlaskRealizacje.jsx) nawigują do /gallery/:slug ze
  // state.backgroundLocation ustawionym na bieżącą lokalizację. Dzięki temu
  // pierwsza <Routes> niżej dalej renderuje stronę, z której wyszedł
  // użytkownik (nie jest odmontowywana - stąd zachowana pozycja scrolla i
  // fokus po zamknięciu), a druga, osobna <Routes> dokłada nad nią tylko
  // samą nakładkę modalu (GalleryProjectModal). Bez backgroundLocation
  // (bezpośrednie wejście na /gallery/:slug, udostępniony link, prerender w
  // scripts/prerender.js) pierwsza <Routes> renderuje prawdziwą lokalizację
  // i GalleryV2Page samodzielnie pokazuje pełną stronę galerii + modal, jak
  // dotychczas.
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <>
      <Header />
      <ScrollToTop />
      <Routes location={backgroundLocation || location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/technika" element={<TechnikaPage />} />
        <Route path="/ceny" element={<CenyPage />} />
        <Route path="/gallery" element={<GalleryV2Page />} />
        <Route path="/druk-scienny-krakow" element={<DrukSciennyKrakow />} />
        <Route path="/druk-scienny-slask" element={<DrukSciennySlask />} />
        <Route path="/gallery/:slug" element={<GalleryV2Page />} />
        <Route path="/inspiracje" element={<InspiracjePage />} />
        <Route
          path="/polityka-prywatnosci"
          element={<PolitykaPrywatnosciPage />}
        />
        <Route path="/_tmp-focus-slice" element={<TmpFocusSliceDemo />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/gallery/:slug" element={<GalleryProjectModal />} />
        </Routes>
      )}
    </>
  );
};

export default AppLazy;

import React from "react";
import FocusSliceCarousel from "../components/FocusSliceCarousel/FocusSliceCarousel";
import test1 from "../data/galleries/test-1.json";

// Tymczasowa strona do podglądu FocusSliceCarousel - do usunięcia razem z
// route'em w App-lazy.jsx po akceptacji/feedbacku. Dane pożyczone z
// test-1.json (te same zdjęcia co w demo BentoSlider) wyłącznie po to,
// żeby mieć gotowy zestaw zdjęć o różnych proporcjach pod ręką.
const fromTest1 = test1.images
  .filter((img) => img.type === "image")
  .map((img) => ({
    id: img.id,
    src: `${process.env.PUBLIC_URL}/media/realizacje/test-1/${img.id}-960.webp`,
    alt: img.alt,
    width: img.width,
    height: img.height,
    title: img.alt,
  }));

// Dodatkowe zdjęcia (bez przetwarzania przez build-gallery.js - to tylko
// szybkie porównanie 3 vs 8 pozycji, nie docelowa treść) - poziome, żeby
// zrównoważyć zestaw w stronę orientacji, której będzie najwięcej docelowo.
const extra = [
  {
    id: "noah",
    src: `${process.env.PUBLIC_URL}/Realizacje/Noah/Noah_1.jpg`,
    alt: "Druk ścienny UV - realizacja Noah",
    width: 1981,
    height: 1080,
    title: "Noah",
  },
  {
    id: "gwizdek",
    src: `${process.env.PUBLIC_URL}/Realizacje/Gwizdek/Gwizdek_pict_1.jpg`,
    alt: "Druk ścienny UV - realizacja Gwizdek",
    width: 1920,
    height: 1192,
    title: "Gwizdek",
  },
  {
    id: "octagon",
    src: `${process.env.PUBLIC_URL}/Realizacje/Octagon/Druk-scienny-octagon-pict1.jpg`,
    alt: "Druk ścienny UV - realizacja Octagon",
    width: 2026,
    height: 1200,
    title: "Octagon",
  },
];

// Ten sam plik/plakat, co w demo BentoSlider (06-video) - startuje
// automatycznie (wyciszony, w pętli), gdy kafel staje się aktywny.
const videoItem = {
  id: "06-video",
  type: "video",
  src: `${process.env.PUBLIC_URL}/media/realizacje/test-1/06-video.mp4`,
  poster: `${process.env.PUBLIC_URL}/media/realizacje/test-1/06-video-960.webp`,
  width: 1080,
  height: 1920,
  title: "Druk ścienny UV - proces (wideo)",
};

const withVideoInsteadOf = (list, id) =>
  list.map((item) => (item.id === id ? videoItem : item));

const items3 = withVideoInsteadOf(fromTest1.slice(0, 3), "02-landscape");
const items5 = withVideoInsteadOf(fromTest1, "02-landscape");
const items8 = withVideoInsteadOf([...fromTest1, ...extra], "02-landscape");

export default function TmpFocusSliceDemo() {
  return (
    <main style={{ paddingTop: 100, padding: "100px 16px 40px" }}>
      <h2>3 zdjęcia</h2>
      <FocusSliceCarousel items={items3} />

      <h2 style={{ marginTop: 48 }}>5 zdjęć (poprzednie demo)</h2>
      <FocusSliceCarousel items={items5} />

      <h2 style={{ marginTop: 48 }}>8 zdjęć</h2>
      <FocusSliceCarousel items={items8} />
    </main>
  );
}

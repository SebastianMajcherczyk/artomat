import React from "react";
import BentoSlider from "../components/BentoSlider/BentoSlider";
import test1 from "../data/galleries/test-1.json";

// Tymczasowa strona do podglądu BentoSlider - do usunięcia razem z route'em
// w App-lazy.jsx po akceptacji/feedbacku. Drugi "zestaw" to kopia pierwszego
// (inny slug/tytuł) wyłącznie po to, żeby było co przełączać strzałkami/
// kropkami/klawiaturą - nie jest to osobny prawdziwy zestaw danych.
// slug musi zostać ten sam, co test1 - to on wyznacza folder z obrazami
// (public/media/realizacje/<slug>/); zmieniamy tylko tytuł, żeby było widać
// który slajd jest aktywny.
const test1Copy = { ...test1, title: "Kopia (do testu przełączania slajdów)" };

export default function TmpBentoDemo() {
  return (
    <main style={{ paddingTop: 100 }}>
      <BentoSlider sets={[test1, test1Copy]} />
    </main>
  );
}

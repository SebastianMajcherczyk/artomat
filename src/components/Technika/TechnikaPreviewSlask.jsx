import { Link as RouterLink } from "react-router-dom";
import "./TechnikaPreview.css";
import {
  LeftSideMotionDiv,
  RightSideMotionDiv,
  BottomSideMotionDiv,
} from "../Styled/StyledMotionDiv";
import { AnimatedH2, AnimatedH3 } from "../Styled/StyledHeader";
import useSectionReveal from "../../hooks/useSectionReveal";

const tech = process.env.PUBLIC_URL + "/TechnikaImg";

const surfaceTiles = ["Beton", "Metal", "Szkło", "Drewno", "Cegła"];

// Kafelki 1-2 współdzielą te same, region-agnostyczne ilustracje co
// TechnikaPreviewKrakow.jsx (max_size.webp / margins.webp). Kafelki 3-5 są
// tekstowe i treściowo odpowiadają Śląskowi.
const features = [
  {
    title: "Od niewielkiego logo po panoramiczny mural",
    image: {
      src: `${tech}/max_size.webp`,
      alt: "Maksymalna wysokość nadruku do 4 metrów, szerokość praktycznie bez ograniczeń",
    },
    content: (
      <>
        <p>
          Wysokość nadruku może sięgać około 4 m. Przy szerokich projektach,
          na przykład grafice biegnącej wzdłuż korytarza lub hali, dostępny
          format zależy od długości ściany i miejsca na rozłożenie szyn.
        </p>
        <p>
          Drukarka nanosi obraz bezpośrednio na podłoże. Nawet przy
          wielometrowej grafice nie ma łączeń typowych dla tapety układanej
          z pasów.
        </p>
      </>
    ),
  },
  {
    title: "Marginesy potrzebne do pracy drukarki",
    image: {
      src: `${tech}/margins.webp`,
      alt: "Minimalne marginesy robocze drukarki wokół nadruku",
    },
    content: (
      <>
        <p>
          Głowica potrzebuje miejsca na przejazd również poza krawędzią
          nadruku. W standardowych warunkach przy planowaniu grafiki
          przyjmij orientacyjnie:
        </p>
        <ul>
          <li>31 cm od podłogi</li>
          <li>31 cm od sufitu</li>
          <li>15 cm od lewej strony</li>
          <li>15 cm od prawej strony</li>
        </ul>
        <p>
          Przy schodach, wnękach, skosach i wystających ościeżnicach pole
          druku ustalamy indywidualnie. Sprawdzamy też, czy przed ścianą jest
          wystarczająco dużo miejsca na ustawienie drukarki i wypoziomowanie
          szyn.
        </p>
      </>
    ),
  },
  {
    title: "Druk na betonie, cegle i kolorowych ścianach",
    content: (
      <>
        <p>
          Przy druku na betonie lub cegle faktura podłoża pozostaje
          widoczna. Na stadionie Polonii Bytom wykorzystaliśmy tę
          możliwość, drukując oznaczenia pięter bezpośrednio na surowym
          betonie.
        </p>
        <p>
          Na ciemnych i intensywnie kolorowych ścianach stosujemy biały
          poddruk, żeby zachować czytelność jasnych elementów i nasycenie
          barw. Biel możemy nanieść tylko pod wybranymi fragmentami grafiki.
        </p>
        <div className="technika-preview-tags">
          {surfaceTiles.map((surface) => (
            <span key={surface}>{surface}</span>
          ))}
        </div>
      </>
    ),
  },
  {
    title: "Grafika dopasowana do układu wnętrza",
    content: (
      <>
        <p>
          Herb klubu, numery pięter czy postać z przedszkolnej ilustracji
          można wydrukować bez prostokątnego tła. Projekt może składać się z
          kilku oddzielnych elementów rozmieszczonych na jednej ścianie.
          Tłem między nimi pozostaje kolor podłoża.
        </p>
        <p>
          Jeśli grafika ma płynnie połączyć się z kolorem ściany, możemy
          przygotować miękkie, stopniowo zanikające krawędzie.
        </p>
      </>
    ),
  },
  {
    title: "Jak przygotować się do realizacji?",
    content: (
      <>
        <p>
          Zrób zdjęcie całej ściany i jej najbliższego otoczenia. Pokaż też
          stałą zabudowę, listwy i inne wystające elementy. Podaj
          przybliżony rozmiar nadruku i dołącz grafikę, jeśli już ją masz.
          Na tej podstawie ocenimy, jak ustawić drukarkę i czy plik nadaje
          się do wybranego formatu.
        </p>
        <p>
          Jeżeli znasz rodzaj farby lub powłoki na ścianie, podaj jej
          nazwę. Przy nietypowym podłożu możemy wcześniej wykonać próbę
          przyczepności.
        </p>
      </>
    ),
  },
];

const TechnikaPreviewSlask = () => {
  const [sectionRef, isSectionVisible] = useSectionReveal();

  return (
    <div className="technika-preview-container" ref={sectionRef}>
      <AnimatedH2 isSectionVisible={isSectionVisible}>Technika</AnimatedH2>

      <AnimatedH3 isSectionVisible={isSectionVisible}>
        Druk ścienny UV na Śląsku. Możliwości i wymagania techniczne
      </AnimatedH3>

      <LeftSideMotionDiv
        isSectionVisible={isSectionVisible}
        className="technika-preview"
      >
        <div className="technika-preview-card">
          <p>
            Drukarkę wallPen ustawiamy bezpośrednio przy ścianie. Urządzenie
            przesuwa się wzdłuż niej po poziomych szynach, a głowica
            nanosi obraz w pionie. Światło UV utwardza atrament już podczas
            druku, więc na typowej pomalowanej ścianie nadruk jest suchy
            zaraz po zakończeniu pracy.
          </p>
        </div>
      </LeftSideMotionDiv>

      <RightSideMotionDiv
        isSectionVisible={isSectionVisible}
        className="technika-preview-grid-wrap"
      >
        <div className="technika-preview-grid">
          {features.map((f) => (
            <div className="technika-preview-feature" key={f.title}>
              {f.image && (
                <img
                  src={f.image.src}
                  alt={f.image.alt}
                  loading="lazy"
                  className="technika-preview-feature-image"
                />
              )}
              <h4>{f.title}</h4>
              {f.content}
            </div>
          ))}
        </div>
      </RightSideMotionDiv>

      <BottomSideMotionDiv
        isSectionVisible={isSectionVisible}
        className="technika-preview-box"
      >
        <div className="technika-preview-card">
          <p>
            Planujesz druk ścienny na Śląsku? Poznaj szczegółowe możliwości
            technologii i sprawdź, jak przygotować ścianę do nadruku.
          </p>

          <div className="technika-preview-actions">
            <RouterLink
              to="/technika"
              className="technika-preview-link primary"
            >
              Poznaj technikę druku ściennego →
            </RouterLink>
          </div>
        </div>
      </BottomSideMotionDiv>
    </div>
  );
};

export default TechnikaPreviewSlask;

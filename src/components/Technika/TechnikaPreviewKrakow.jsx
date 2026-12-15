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

const features = [
  {
    title: "Duży format bez łączenia brytów",
    image: {
      src: `${tech}/max_size.webp`,
      alt: "Maksymalna wysokość nadruku do 4 metrów, szerokość praktycznie bez ograniczeń",
    },
    content: (
      <>
        <p>
          Drukujemy grafiki o wysokości do około 4 m. Możliwa szerokość
          zależy od długości dostępnej ściany i miejsca na ustawienie szyn.
          Nawet przy wielometrowym nadruku nie ma łączeń typowych dla
          fototapety układanej z pasów.
        </p>
        <p>
          Przykładem jest mural ze Smokiem Wawelskim o szerokości ponad 8 m,
          który wydrukowaliśmy w łączniku między parkingiem Kraków Airport a
          hotelem Hilton Garden Inn.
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
    title: "Druk na ciemnych i fakturowanych ścianach",
    content: (
      <>
        <p>
          Drukujemy na malowanym tynku, a po ocenie podłoża również na
          betonie, cegle czy drewnie. Faktura podłoża pozostaje widoczna po
          wydrukowaniu grafiki i może stać się częścią kompozycji.
        </p>
        <p>
          Na ciemnych lub intensywnie kolorowych ścianach stosujemy biały
          poddruk pod tymi fragmentami grafiki, które tego wymagają. Dzięki
          temu jasne elementy pozostają czytelne, a kolory zachowują
          nasycenie.
        </p>
      </>
    ),
  },
  {
    title: "Nadruk może mieć nieregularny obrys",
    content: (
      <>
        <p>
          Możemy wydrukować same litery, logotyp lub ilustrację bez
          prostokątnego tła. Projekt może też składać się z kilku
          oddzielnych elementów albo stopniowo zanikać przy krawędziach. W
          miejscach bez nadruku tłem pozostaje kolor ściany.
        </p>
        <p>
          Taki układ pozwala dopasować grafikę do wnętrza. Jej elementy
          można na przykład rozmieścić nad drzwiami i po ich bokach, jeśli
          jest tam miejsce na bezpieczny przejazd głowicy.
        </p>
      </>
    ),
  },
  {
    title: "Co sprawdzamy przed drukiem?",
    content: (
      <>
        <p>
          Prześlij zdjęcie całej ściany i podaj planowane wymiary grafiki.
          Jeśli masz już projekt, dołącz plik w najwyższej dostępnej
          jakości. Sprawdzimy, czy jego rozdzielczość i proporcje
          odpowiadają docelowemu formatowi.
        </p>
        <p>
          Jeśli ściana jest świeżo malowana lub pokryta specjalistyczną
          farbą, podaj jej nazwę. Przy nietypowych powłokach możemy wykonać
          próbę przyczepności przed właściwą realizacją.
        </p>
      </>
    ),
  },
];

const TechnikaPreviewKrakow = () => {
  const [sectionRef, isSectionVisible] = useSectionReveal();

  return (
    <div className="technika-preview-container" ref={sectionRef}>
      <AnimatedH2 isSectionVisible={isSectionVisible}>Technika</AnimatedH2>

      <AnimatedH3 isSectionVisible={isSectionVisible}>
        Druk ścienny UV w Krakowie. Możliwości i wymagania techniczne
      </AnimatedH3>

      <LeftSideMotionDiv
        isSectionVisible={isSectionVisible}
        className="technika-preview"
      >
        <div className="technika-preview-card">
          <p>
            W Loftprint pracujemy na dwóch drukarkach wallPen z
            przemysłowymi głowicami Ricoh. Głowica porusza się pionowo, a
            drukarka przesuwa się wzdłuż ściany po poziomych szynach.
            Atrament trafia bezpośrednio na podłoże i jest utwardzany
            światłem UV podczas druku.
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
            Planujesz druk ścienny w Krakowie lub okolicach? Poznaj
            szczegółowe możliwości technologii i sprawdź, jak przygotować
            ścianę do nadruku.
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

export default TechnikaPreviewKrakow;

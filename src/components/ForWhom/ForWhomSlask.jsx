import React, { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { AnimatedH2, AnimatedH3 } from "../Styled/StyledHeader";
import "./ForWhom.css";
import { RightSideMotionDiv } from "../Styled/StyledMotionDiv";
import useSectionReveal from "../../hooks/useSectionReveal";

const ForWhomSlask = () => {
  const [sectionRef, isSectionVisible] = useSectionReveal();

  const [expanded, setExpanded] = useState("panel1");
  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  return (
    <div className="for-whom-container" ref={sectionRef}>
      <AnimatedH2 isSectionVisible={isSectionVisible}>
        Dla kogo jest druk ścienny na Śląsku?
      </AnimatedH2>
      <AnimatedH3 isSectionVisible={isSectionVisible}>
        Dla firm, szkół, obiektów sportowych i prywatnych wnętrz
      </AnimatedH3>
      <RightSideMotionDiv
        isSectionVisible={isSectionVisible}
        className="for-whom"
      >
        <p>
          Ta sama technika pozwala wykonać logotyp w biurze, ilustrację w
          przedszkolu i wielkoformatowy mural w hali sportowej. W każdym z
          tych miejsc ściana może pełnić inną funkcję: wskazywać drogę,
          opowiadać historię albo po prostu zdobić wnętrze.
        </p>
        <div className="accordion-container">
          <Accordion
            expanded={expanded === "panel1"}
            onChange={handleChange("panel1")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <h3>Firmy, biura i zakłady produkcyjne</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Logo na ścianie recepcji, grafika produktowa w sali spotkań
                albo oś czasu przedstawiająca historię firmy. W biurach i
                zakładach produkcyjnych, również w Gliwicach i Tychach, taki
                nadruk można zaplanować w miejscu, które klienci lub
                pracownicy widzą na co dzień.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel2"}
            onChange={handleChange("panel2")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <h3>Domy i mieszkania</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Ulubione zdjęcie nad kanapą, delikatny wzór w sypialni albo
                ilustracja w pokoju dziecka. Grafikę możemy dopasować do
                układu mebli i koloru ściany, a jej kształt może wynikać z
                samego motywu.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel3"}
            onChange={handleChange("panel3")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel3-content"
              id="panel3-header"
            >
              <h3>Hotele, restauracje i kawiarnie</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Mural za barem, ilustracja nawiązująca do kuchni restauracji
                albo panorama w hotelowym lobby. W lokalach w Katowicach i
                okolicy nadruk może podkreślać klimat wnętrza i tworzyć
                naturalne tło do zdjęć gości.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleChange("panel4")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel4-content"
              id="panel4-header"
            >
              <h3>Szkoły, przedszkola i żłobki</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Mapa w sali geografii, ilustracje w przedszkolnej szatni albo
                grafiki pokazujące, gdzie znajdują się poszczególne sale.
                Wydruk na ścianie może być częścią wystroju i jednocześnie
                służyć jako pomoc dydaktyczna lub oznaczenie.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel5"}
            onChange={handleChange("panel5")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel5-content"
              id="panel5-header"
            >
              <h3>Przychodnie, gabinety i placówki medyczne</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Motyw roślinny w poczekalni, ilustracja w gabinecie
                dziecięcym albo czytelne oznaczenia na korytarzu. Projekt
                dobieramy do funkcji pomieszczenia i odległości, z jakiej
                będzie oglądany.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel6"}
            onChange={handleChange("panel6")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel6-content"
              id="panel6-header"
            >
              <h3>Salony beauty, barberzy i studia tatuażu</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Znak salonu przy recepcji lub autorska grafika przy
                stanowiskach może stać się charakterystycznym elementem
                wnętrza. Tę samą ścianę można wykorzystać jako tło do zdjęć
                fryzur, makijażu czy tatuaży.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel7"}
            onChange={handleChange("panel7")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel7-content"
              id="panel7-header"
            >
              <h3>Kluby i lokale rozrywkowe</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Grafika za sceną, motyw przewodni przy wejściu albo mural w
                strefie zdjęć. W miejscach takich jak kluby i sale wydarzeń w
                Zabrzu czy Chorzowie projekt można dopasować do oświetlenia i
                miejsc, z których goście najczęściej patrzą na ścianę.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel8"}
            onChange={handleChange("panel8")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel8-content"
              id="panel8-header"
            >
              <h3>Siłownie i kluby fitness</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Oznaczenia stref treningowych, grafiki ruchu lub mocny akcent
                w klubowych kolorach. Nadruk może porządkować dużą
                przestrzeń i pomóc klientom szybko odnaleźć właściwą strefę.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel9"}
            onChange={handleChange("panel9")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel9-content"
              id="panel9-header"
            >
              <h3>Kluby i obiekty sportowe</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Herb klubu, historyczne zdjęcia drużyny albo mural pokazujący
                najważniejsze momenty w historii zespołu. Takie grafiki dobrze
                pasują do szatni, korytarzy, sal konferencyjnych i stref dla
                kibiców.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel10"}
            onChange={handleChange("panel10")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel10-content"
              id="panel10-header"
            >
              <h3>Warsztaty i serwisy samochodowe</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Logo w punkcie przyjęcia, grafika motoryzacyjna w poczekalni
                albo numery stanowisk widoczne z wjazdu. Nadruk na ścianie
                pomaga połączyć wystrój serwisu z czytelnym oznakowaniem.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel11"}
            onChange={handleChange("panel11")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel11-content"
              id="panel11-header"
            >
              <h3>Deweloperzy i zarządcy nieruchomości</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Numery kondygnacji, grafiki w holach albo oznaczenia sektorów
                w garażu. W częściach wspólnych budynku można połączyć
                dekorację z informacją, której mieszkańcy i goście potrzebują
                na co dzień.
              </p>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel12"}
            onChange={handleChange("panel12")}
            sx={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          >
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel12-content"
              id="panel12-header"
            >
              <h3>Każdy, kto ma pomysł na ścianę</h3>
            </AccordionSummary>
            <AccordionDetails>
              <p>
                Masz zdjęcie, szkic lub motyw, który chcesz przenieść na
                ścianę? Na podstawie zdjęcia miejsca i orientacyjnych
                wymiarów pomożemy ocenić, jaki format nadruku sprawdzi się w
                Twoim wnętrzu.
              </p>
            </AccordionDetails>
          </Accordion>
        </div>
      </RightSideMotionDiv>
    </div>
  );
};

export default ForWhomSlask;

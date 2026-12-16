import { Link as RouterLink, useLocation } from "react-router-dom";
import { RightSideMotionDiv } from "../Styled/StyledMotionDiv";
import { AnimatedH2 } from "../Styled/StyledHeader";
import useSectionReveal from "../../hooks/useSectionReveal";
import { slaskRealizacje } from "./slask-realizacje-data";
import "./SlaskRealizacje.css";

// Miasto wyciągnięte z końcówki slug (np. "polonia-bytom" -> "bytom"),
// używane wyłącznie do grupowania wizualnego "rejestru" poniżej - nie zmienia
// treści ani kolejności danych źródłowych w slask-realizacje-data.js.
const CITY_LABELS = {
  biala: "Bielsko-Biała",
  bytom: "Bytom",
  knurow: "Knurów",
  myslowice: "Mysłowice",
  mikolow: "Mikołów",
};

// Kolejność grup odpowiada kolejności miast wymienionych w tekście wstępu/
// podsumowania sekcji ("Bielska-Białej, Bytomia, Knurowa, Mikołowa i
// Mysłowic").
const CITY_ORDER = ["biala", "bytom", "knurow", "mikolow", "myslowice"];

const cityKeyFromSlug = (slug) => slug.split("-").pop();

const groupedByCity = CITY_ORDER.map((key) => ({
  city: CITY_LABELS[key],
  items: slaskRealizacje.filter((item) => cityKeyFromSlug(item.slug) === key),
})).filter((group) => group.items.length > 0);

const SlaskRealizacje = () => {
  const [sectionRef, isSectionVisible] = useSectionReveal();
  const location = useLocation();
  let rowIndex = 0;

  return (
    <div className="sr-container" ref={sectionRef}>
      <AnimatedH2 isSectionVisible={isSectionVisible}>
        Realizacje Loftprint na Śląsku
      </AnimatedH2>

      <RightSideMotionDiv isSectionVisible={isSectionVisible} className="sr-body">
        <p className="sr-intro">
          Na stadionie nadruk w klubowych barwach pomaga kibicom odnaleźć
          właściwe piętro. W biurze może przywołać wspomnienie rodzinnego
          domu, a w przedszkolu powitać dzieci już od progu. Na Śląsku
          wykonaliśmy wszystkie te projekty, drukując bezpośrednio na
          ścianach u klientów.
        </p>
        <p className="sr-intro">
          Poniżej pokazujemy realizacje z Bielska-Białej, Bytomia, Knurowa,
          Mikołowa i Mysłowic. Są wśród nich klubowe oznakowanie,
          wielkoformatowa fotografia śląskiego familoka, grafika do pracowni
          fizycznej, reklama napoju na ścianie siłowni oraz dwa różne sposoby
          wykorzystania efektu głębi w dekoracji wnętrza.
        </p>

        <div className="sr-register">
          {groupedByCity.map((group) => (
            <div className="sr-city-group" key={group.city}>
              <span className="sr-city-label">{group.city}</span>

              {group.items.map((item) => {
                const isReversed = rowIndex % 2 === 1;
                rowIndex += 1;

                return (
                <article
                  key={item.slug}
                  className={"sr-row" + (isReversed ? " sr-row--reverse" : "")}
                >
                  <img
                    className="sr-row-thumb"
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="sr-row-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>

                    {(item.gallerySlug || item.facebookReelUrl) && (
                      <div className="sr-links">
                        {item.gallerySlug && (
                          <RouterLink
                            to={`/gallery/${item.gallerySlug}`}
                            state={{ backgroundLocation: location }}
                          >
                            Zobacz więcej zdjęć tej realizacji
                          </RouterLink>
                        )}
                        {item.facebookReelUrl && (
                          <a
                            href={item.facebookReelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Zobacz film z realizacji na Facebooku
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
                );
              })}
            </div>
          ))}
        </div>

        <div className="sr-outro">
          <h3>
            Druk ścienny na Śląsku – od klubowego herbu po wielkoformatową
            fotografię
          </h3>
          <p>
            Realizacje z Bielska-Białej, Bytomia, Knurowa, Mikołowa i
            Mysłowic pokazują, jak różne zadania może spełniać nadruk na
            ścianie. Może pomóc w orientacji na stadionie, wyróżnić szkolną
            pracownię albo
            przenieść do biura osobistą historię zapisaną na zdjęciu. Jeśli
            planujesz druk ścienny na Śląsku, zobacz pełną galerię lub
            skontaktuj się z nami. Zdjęcie ściany, orientacyjne wymiary
            grafiki i miejscowość pomogą nam ocenić możliwości i przygotować
            wstępną wycenę.
          </p>

          <div className="sr-outro-actions">
            <RouterLink to="/gallery" className="sr-link primary">
              Zobacz pełną galerię realizacji
            </RouterLink>
            <RouterLink
              to={{ pathname: "/", hash: "#kontakt" }}
              className="sr-link secondary"
            >
              Skontaktuj się z nami
            </RouterLink>
          </div>
        </div>
      </RightSideMotionDiv>
    </div>
  );
};

export default SlaskRealizacje;

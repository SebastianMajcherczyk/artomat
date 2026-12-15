import React, { Suspense } from "react";
import { Element } from "react-scroll";
import { Parallax } from "react-parallax";
import { Helmet } from "react-helmet-async";

import { Footer } from "../Footer/Footer";
import SubpageLinks from "../SubpageLinks/SubpageLinks";
import RegionalBanner from "../Banner/RegionalBanner";
import ForWhomSlask from "../ForWhom/ForWhomSlask";
import TechnikaPreviewSlask from "../Technika/TechnikaPreviewSlask";
import SlaskRealizacje from "./SlaskRealizacje";
import FAQ from "../FAQ/FAQ";
import { faqSlaskItems } from "../FAQ/faq-slask-data";

const Reviews = React.lazy(() => import("../Reviews/Reviews"));
const CenyPreviewSlask = React.lazy(() => import("../Ceny/CenyPreviewSlask"));
const Inspiracje = React.lazy(() => import("../Inspiracje/Inspiracje"));
const WallArtVisualizer = React.lazy(
  () => import("../WallArtVisualizer/WallArtVisualizer"),
);

// Patrz HomePage.jsx / DrukSciennyKrakow.jsx - ten sam powód: placeholder
// musi być "wystarczająco wysoki", żeby przeglądarka miała gdzie przywrócić
// zapamiętaną pozycję scrolla zaraz po odświeżeniu strony, zanim te sekcje
// się doczytają.
const sectionsFallback = <div style={{ minHeight: "500vh" }} />;

const slaskIntroParagraph = (
  <strong>
    Logo przy wejściu do firmy, mapa w szkolnym holu albo mural na całej
    długości korytarza. W Loftprint drukujemy na ścianach u klientów na
    Śląsku, m.in. w Katowicach, Gliwicach i Tychach. Dobieramy rozmiar i
    układ grafiki do wnętrza, od niewielkiego napisu przy recepcji po
    panoramiczny nadruk widoczny z drugiego końca hali.
  </strong>
);

const strength = 300;

// Powiązany przez "provider"."@id" z jedynym, wspólnym węzłem LocalBusiness
// zdefiniowanym w public/index.html (ten sam "@id" na każdej podstronie) -
// żeby nie duplikować tam adresu/geo/ocen, tylko dodać brakujący element:
// konkretną ofertę cenową usługi, powiązaną ze Śląskiem. Bazowa stawka jest
// ta sama co w serviceSchema dla Krakowa (cena ogólnokrajowa Loftprint) -
// pominięta jest tylko deklaracja "dojazd bezpłatny", bo ta w wersji
// krakowskiej odnosi się konkretnie do Krakowa i nie powinna być kopiowana
// bez potwierdzenia faktycznej zasady dojazdu na Śląsku.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Druk ścienny UV",
  provider: { "@id": "https://loftprint.pl/#business" },
  areaServed: { "@type": "AdministrativeArea", name: "Śląsk" },
  offers: {
    "@type": "Offer",
    priceCurrency: "PLN",
    price: "300.00",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "300.00",
      priceCurrency: "PLN",
      unitText: "m2",
    },
    description:
      "Druk ścienny UV bez białego podkładu, minimalna wartość zamówienia 800 zł netto. Koszt i zasięg dojazdu na Śląsku ustalamy indywidualnie.",
  },
};

export const DrukSciennySlask = () => {
  return (
    <>
      <Helmet>
        <title>
          Druk ścienny Śląsk - Loftprint | Murale drukowane na ścianie
        </title>

        <meta
          name="description"
          content="Druk ścienny UV na Śląsku - Katowice, Gliwice, Tychy i okolice. Trwałe nadruki bezpośrednio na ścianach do biur, szkół, siłowni, lokali usługowych i wnętrz prywatnych."
        />

        <link rel="canonical" href="https://loftprint.pl/druk-scienny-slask/" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Druk ścienny Śląsk - Loftprint" />
        <meta
          property="og:description"
          content="Murale i nadruki UV drukowane bezpośrednio na ścianach na Śląsku. Realizacje dla firm, szkół, lokali usługowych i wnętrz prywatnych."
        />
        <meta
          property="og:url"
          content="https://loftprint.pl/druk-scienny-slask/"
        />
        <meta
          property="og:image"
          content="https://loftprint.pl/social/loftprint-og.webp"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Druk ścienny Śląsk - Loftprint" />
        <meta
          name="twitter:description"
          content="Druk ścienny UV na Śląsku - murale i nadruki bezpośrednio na ścianach."
        />
        <meta
          name="twitter:image"
          content="https://loftprint.pl/social/loftprint-og.webp"
        />

        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
      </Helmet>

      <div className="App">
        <div className="app-container">
          <Parallax
            blur={0}
            bgImage={require("../../image21.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="home">
              <section className="first-section">
                <RegionalBanner
                  title="Druk ścienny UV na Śląsku"
                  introParagraph={slaskIntroParagraph}
                />
              </section>
            </Element>
          </Parallax>

          <Suspense fallback={sectionsFallback}>
          <Parallax
            blur={0}
            bgImage={require("../../image22.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="dla-kogo">
              <section>
                <ForWhomSlask />
              </section>
            </Element>
          </Parallax>

          <Parallax
            blur={0}
            bgImage={require("../../image21.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="technika">
              <section aria-label="Technika druku ściennego UV na Śląsku">
                <TechnikaPreviewSlask />
              </section>
            </Element>
          </Parallax>

          <Parallax
            blur={0}
            bgImage={require("../../image22.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="realizacje">
              <section aria-label="Realizacje druku ściennego na Śląsku">
                <SlaskRealizacje />
              </section>
            </Element>
          </Parallax>

          <Parallax
            blur={0}
            bgImage={require("../../image21.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="opinie">
              <section aria-label="Opinie klientów Loftprint">
                <Reviews />
              </section>
            </Element>
          </Parallax>

          <Parallax
            blur={0}
            bgImage={require("../../image22.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="ceny">
              <section className="price-section">
                <CenyPreviewSlask />
              </section>
            </Element>
          </Parallax>

          <Parallax
            blur={0}
            bgImage={require("../../image21.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="faq">
              <section aria-label="Najczęściej zadawane pytania">
                <FAQ
                  heading="Najczęściej zadawane pytania"
                  lead="Druk ścienny na Śląsku – co warto wiedzieć przed zamówieniem"
                  items={faqSlaskItems}
                />
              </section>
            </Element>
          </Parallax>

          <Parallax
            blur={0}
            bgImage={require("../../image22.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="inspiracje">
              <section>
                <Inspiracje />
              </section>
            </Element>
          </Parallax>

          <Parallax
            blur={0}
            bgImage={require("../../image21.jpg")}
            bgImageAlt="tło"
            strength={strength}
          >
            <Element name="visualizer">
              <section>
                <WallArtVisualizer />
              </section>
            </Element>
          </Parallax>

          <section
            aria-label="Druk ścienny w innych miejscach"
            style={{ minHeight: "auto" }}
          >
            <SubpageLinks
              title="Zobacz także"
              items={[
                {
                  label: "Strona główna",
                  to: "/",
                  description: "Loftprint - druk ścienny UV. Oferta, galeria i kontakt.",
                },
                {
                  label: "Druk ścienny Kraków",
                  to: "/druk-scienny-krakow",
                  description:
                    "Druk ścienny UV w Krakowie i okolicach - realizacje, technika i ceny.",
                },
              ]}
            />
          </section>

          <Element name="kontakt" style={{ width: "100%" }}>
            <Footer />
          </Element>
          </Suspense>
        </div>
      </div>
    </>
  );
};

export default DrukSciennySlask;

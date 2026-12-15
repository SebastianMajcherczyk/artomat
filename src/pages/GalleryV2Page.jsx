import React from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import { Footer } from "../components/Footer/Footer";
import GalleryV2 from "../components/GalleryV2/GalleryV2";
import SubpageLinks from "../components/SubpageLinks/SubpageLinks";
import { projects, visibleProjects } from "../components/Gallery/Gallery-data";

const BASE_TITLE = "Realizacje druku ściennego UV - Loftprint";
const BASE_DESCRIPTION =
  "Zobacz realizacje Loftprint - druk ścienny UV, murale i nadruki bezpośrednio na ścianach w biurach, szkołach, lokalach usługowych, obiektach sportowych i wnętrzach prywatnych.";

// Renderowana samodzielnie (pełna siatka miniatur + modal) tylko wtedy, gdy
// /gallery lub /gallery/:slug to prawdziwa, bezpośrednia lokalizacja
// (udostępniony link, wejście z wyszukiwarki, prerender w
// scripts/prerender.js). Otwarcie z /druk-scienny-krakow lub
// /druk-scienny-slask w ogóle nie montuje tego komponentu - obsługuje je
// osobno GalleryProjectModal.jsx (patrz backgroundLocation w App-lazy.jsx).
export default function GalleryV2Page() {
  const { slug } = useParams();
  const navigate = useNavigate();
  // Pełna lista (nie visibleProjects) - realizacja z visible:false ma być
  // nadal otwieralna po bezpośrednim linku (np. wcześniej wysłanym
  // klientowi), tylko nieobecna w siatce miniatur niżej.
  const activeProject = slug ? projects.find((p) => p.slug === slug) : null;

  const pageTitle = activeProject
    ? activeProject.metaTitle ||
      `${activeProject.title.trim()} - Realizacja druku ściennego UV - Loftprint`
    : BASE_TITLE;
  const pageDescription = activeProject
    ? activeProject.metaDescription || BASE_DESCRIPTION
    : BASE_DESCRIPTION;
  const canonical = activeProject
    ? `https://loftprint.pl/gallery/${activeProject.slug}/`
    : "https://loftprint.pl/gallery/";
  // Podgląd linku (Discord/Facebook/Messenger itp.) ma pokazywać obrazek TEJ
  // realizacji, nie ogólny obrazek strony. Surowa (pionowa) miniatura
  // wygląda źle w landscape karcie social media, więc zamiast niej używamy
  // wygenerowanego automatycznie /og/<slug>.jpg (patrz
  // scripts/generate-og-images.js, odpalany jako "prebuild" przy każdym
  // `npm run build`) - ogólny obrazek strony zostaje tylko jako fallback na
  // /gallery bez wybranego slugu.
  const ogImage = activeProject
    ? `https://loftprint.pl/og/${activeProject.slug}.jpg`
    : "https://loftprint.pl/social/loftprint-og.webp";

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonical} />
        {activeProject?.visible === false && (
          <meta name="robots" content="noindex" />
        )}

        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>

      <main>
        <section className="subpage-intro">
          <h1 id="gallery-heading" tabIndex={-1}>
            {activeProject?.h1 || "Realizacje druku ściennego UV"}
          </h1>

          <p>
            {activeProject?.description || (
              <>
                Zobacz realizacje wykonane przez Loftprint bezpośrednio na
                ścianach w biurach, szkołach, lokalach usługowych, obiektach
                sportowych i wnętrzach prywatnych. Kliknij miniaturę, aby
                otworzyć wybraną realizację i obejrzeć zdjęcia oraz filmy.
              </>
            )}
          </p>
        </section>

        <section aria-label="Galeria realizacji druku ściennego">
          <GalleryV2
            projects={visibleProjects}
            activeProject={activeProject}
            onClose={() => navigate("/gallery")}
          />
        </section>

        <SubpageLinks
          title="Co dalej?"
          items={[
            {
              label: "Strona główna",
              to: "/",
              description:
                "Wróć do strony głównej i zobacz najważniejsze informacje.",
            },
            {
              label: "Technika druku",
              to: "/technika",
              description: "Sprawdź, jak wygląda proces druku ściennego UV.",
            },
            {
              label: "Ceny",
              to: "/ceny",
              description: "Zobacz, od czego zależy wycena realizacji.",
            },
            {
              label: "Opinie klientów",
              to: { pathname: "/", hash: "#opinie" },
              description: "Zobacz, co mówią o nas klienci na Google.",
            },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}

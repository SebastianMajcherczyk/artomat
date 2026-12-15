import React from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import ProjectViewerRich from "../components/GalleryV2/ProjectViewerRich";
import { projects } from "../components/Gallery/Gallery-data";

const BASE_DESCRIPTION =
  "Zobacz realizacje Loftprint - druk ścienny UV, murale i nadruki bezpośrednio na ścianach w biurach, szkołach, lokalach usługowych, obiektach sportowych i wnętrzach prywatnych.";

// Renderowany TYLKO gdy nawigacja do /gallery/:slug niesie w state
// backgroundLocation (patrz App-lazy.jsx) - czyli gdy użytkownik otworzył
// podgląd z linku na /druk-scienny-krakow lub /druk-scienny-slask
// (KrakowRealizacje.jsx/SlaskRealizacje.jsx). Strona, z której wyszedł,
// zostaje zamontowana pod spodem (druga, "tłowa" <Routes> w App-lazy.jsx),
// więc ten komponent renderuje WYŁĄCZNIE samą nakładkę modalu (bez siatki
// miniatur, bez Footera) - to odróżnia go od GalleryV2Page.jsx, które
// renderuje pełną, samodzielną stronę /gallery/:slug, gdy ktoś trafia na ten
// adres bezpośrednio (udostępniony link, wejście z wyszukiwarki, prerender
// w scripts/prerender.js - żaden z tych przypadków nie niesie
// backgroundLocation).
export default function GalleryProjectModal() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const activeProject = projects.find((p) => p.slug === slug);

  if (!activeProject) return null;

  const pageTitle =
    activeProject.metaTitle ||
    `${activeProject.title.trim()} - Realizacja druku ściennego UV - Loftprint`;
  const pageDescription = activeProject.metaDescription || BASE_DESCRIPTION;
  const canonical = `https://loftprint.pl/gallery/${activeProject.slug}/`;
  const ogImage = `https://loftprint.pl/og/${activeProject.slug}.jpg`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonical} />
        {activeProject.visible === false && (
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

      <ProjectViewerRich
        project={activeProject}
        onClose={() => navigate(-1)}
      />
    </>
  );
}

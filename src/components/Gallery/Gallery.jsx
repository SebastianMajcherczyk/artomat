import { useState } from "react";
import { RightSideMotionDiv } from "../Styled/StyledMotionDiv";
import { AnimatedH2, AnimatedH3 } from "../Styled/StyledHeader";
import MediaGallery from "./MediaGallery";
import ProjectViewerV2 from "../GalleryV2/ProjectViewerV2";
import useSectionReveal from "../../hooks/useSectionReveal";
import "./Gallery.css";

// 12 pozycji: siatka podglądu (.gallery-grid--preview w MediaGallery.scss)
// ma STAŁĄ liczbę kolumn per breakpoint (3 kol. na telefonie, 4 na
// tablecie/desktopie, 6 na bardzo szerokich ekranach) zamiast dopasowywać
// kolumny do dostępnej szerokości - 12 dzieli się bez reszty przez 3, 4 i 6,
// więc ostatni wiersz nigdy nie ma samotnego jednego kafelka. Na telefonie
// CSS chowa 3 ostatnie (zostaje 9).
const FEATURED_GALLERY_IDS = [35, 30, 42, 14, 22, 29, 39, 38, 26, 43, 46, 12];

const DEFAULT_LEAD = (
  <p className="paragraph">
    Nasze realizacje nie są po prostu zwykłymi nadrukami na ścianach. Każdy
    wykonany projekt, to pasja, historia i pomysł, któremu nadaliśmy kształtu i
    formy. Odkryj, co zmalowaliśmy:
  </p>
);

const Gallery = ({
  mode = "full",
  showHeading = true,
  showLead = true,
  heading = "Galeria",
  subheading = "Zobacz nasze realizacje.",
  leadContent = DEFAULT_LEAD,
  previewProjectIds = FEATURED_GALLERY_IDS,
}) => {
  const [selectedProject, setSelectedProject] = useState(null);

  const isFullMode = mode === "full";

  const [sectionRef, isSectionVisible] = useSectionReveal({
    skip: isFullMode,
  });

  return (
    <div className="gallery-container" ref={sectionRef}>
      {selectedProject && (
        <ProjectViewerV2
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {showHeading && (
        <AnimatedH2 isSectionVisible={isSectionVisible}>{heading}</AnimatedH2>
      )}

      {showHeading && (
        <AnimatedH3 isSectionVisible={isSectionVisible}>
          {subheading}
        </AnimatedH3>
      )}

      <RightSideMotionDiv
        isSectionVisible={isSectionVisible}
        className="gallery title"
      >
        {showLead && leadContent}

        <MediaGallery
          mode={mode}
          previewProjectIds={previewProjectIds}
          setSelectedProject={setSelectedProject}
          initialRows={3.5}
          rowsStep={2}
        />
      </RightSideMotionDiv>
    </div>
  );
};

export default Gallery;

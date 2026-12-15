---
description: Generuje responsywne obrazy i układ bento dla nowej realizacji
argument-hint: <nazwa-zestawu>
---

Dodajesz nową realizację "$1" do Adaptive Bento Slider (komponent `src/components/BentoSlider/BentoSlider.jsx`).

1. Sprawdź, że `media-src/realizacje/$1/` istnieje i zawiera zdjęcia — jeśli nie, zatrzymaj się i poproś użytkownika o dodanie zdjęć.
2. Odpal: `node scripts/build-gallery.js $1`
   - generuje AVIF/WebP w 480/960/1600px do `public/media/realizacje/$1/`
   - zapisuje/scala szkielet `src/data/galleries/$1.json` z wymiarami oryginałów
3. Obejrzyj (Read) każde zdjęcie z `media-src/realizacje/$1/`.
4. Uzupełnij w `src/data/galleries/$1.json`, dla każdego zdjęcia:
   - dokładnie jedno `isHero: true` (najlepiej pokazujące nadruk na ścianie, największy kafel — typowo 2x2 w siatce 4-kolumnowej)
   - `focalPoint: {x, y}` (procenty) tak, żeby przy max. ~12% przycięcia kadru nadruk nie wypadł z ramki
   - `alt` — krótki opis po polsku
   - `desktop.gridColumn`/`desktop.gridRow` (siatka 4-kolumnowa) i `mobile.gridColumn`/`mobile.gridRow` (siatka 2-kolumnowa), dopasowane do proporcji zdjęcia (portret -> wyższy niż szerszy kafel, panorama -> pełny wiersz, kwadrat -> 1x1 lub 2x2)
   - `notes` — jedna linia uzasadniająca wybory

   Uzupełnij też `title` i `notes` całego zestawu na górze pliku.
5. Podsumuj podjęte decyzje layoutowe (hero, trudniejsze kadrowania) i przypomnij, że zestaw jest gotowy do użycia jako `<BentoSlider sets={[...]} />`.

Nie modyfikuj innych plików, nie dotykaj `src/App-lazy.jsx` ani routingu — to osobny, ręczny krok do podglądu/testów.

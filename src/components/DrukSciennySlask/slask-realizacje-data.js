// Realizacje Loftprint na Śląsku - sekcja lokalnego SEO na
// /druk-scienny-slask, analogiczna do krakow-realizacje-data.js (patrz
// komentarz tam). Zdjęcia: public/Lokalizacje/Slask/*_sq.webp - kwadratowe
// kadry pod małe, kwadratowe miniatury w tej sekcji.
//
// gallerySlug wskazuje na istniejący wpis w Gallery-data.js (link "Zobacz
// więcej zdjęć tej realizacji"): "polonia-bytom", "familok", "amea",
// "artformer", "skrzat-myslowice" i "ustronianka-arctic-plus" już tam
// istnieją - SP nr 3 (Mikołów) nie ma jeszcze własnego wpisu w pełnej
// galerii, więc zostaje null, żeby nie linkować donikąd.

const path = process.env.PUBLIC_URL + "/Lokalizacje/Slask";

export const slaskRealizacje = [
  {
    slug: "polonia-bytom",
    title: "Polonia Bytom – herb i oznakowanie stadionu",
    image: `${path}/Polonia_Bytom_sq.webp`,
    width: 600,
    height: 600,
    alt: "Herb Polonii Bytom wydrukowany na ścianie stadionu obok drukarki wallPen",
    text: "Na stadionie Polonii Bytom wykonaliśmy serię nadruków związanych z piłką nożną i identyfikacją klubu. Na ściany trafiły herb Polonii, grafiki w klubowych barwach oraz oznaczenia pięter, które pomagają poruszać się po budynku. W kolejnej realizacji dla klubu wydrukowaliśmy grafiki w sali konferencyjnej, w tym napis „DUMA BYTOMIA”. W jednym obiekcie druk ścienny spełnił więc dwie funkcje: uporządkował oznakowanie i nadał wnętrzom klubowy charakter.",
    gallerySlug: "polonia-bytom",
    facebookReelUrl: undefined,
  },
  {
    slug: "familok-knurow",
    title: "Śląski familok w Knurowie – fotografia na ścianie biura",
    image: `${path}/Familok_Knurow_sq.webp`,
    width: 600,
    height: 600,
    alt: "Wielkoformatowy nadruk śląskiego familoka w biurze w Knurowie, z motocyklem przed ścianą",
    text: "W Biurze Rachunkowym Nosiadek w Knurowie wydrukowaliśmy fotografię śląskiego familoka, w którym wychował się właściciel biura. Zdjęcie autorstwa Mariusza Truchlewskiego przenieśliśmy bezpośrednio na ścianę w dużym formacie. Ceglane podwórko z fotografii stało się tłem dla stojącego przed ścianą motocykla. Oba elementy tworzą jedną scenę, a sam nadruk opowiada osobistą historię związaną z architekturą Górnego Śląska.",
    gallerySlug: "familok",
    facebookReelUrl: undefined,
  },
  {
    slug: "skrzat-myslowice",
    title: "Akademia Przed-Szkolna Skrzat w Mysłowicach – maskotka na ścianie",
    image: `${path}/Skrzat_Myslowice_sq.webp`,
    width: 600,
    height: 600,
    alt: "Ponad dwumetrowa maskotka Akademii Przed-Szkolnej Skrzat na ścianie przedszkola w Mysłowicach",
    text: "W przedszkolu w Mysłowicach wydrukowaliśmy ponad dwumetrową maskotkę placówki. Skrzat w niebieskiej czapce trzyma tabliczkę z nazwą „Akademia Przed-Szkolna Skrzat” i wita dzieci od progu. Kolorową ilustrację nanieśliśmy w technologii UV bezpośrednio na białą ścianę. Nadruk ma obrys postaci i tabliczki, dzięki czemu biel ściany stanowi naturalne tło grafiki.",
    gallerySlug: "skrzat-myslowice",
    facebookReelUrl: undefined,
  },
  {
    slug: "sp-mikolow",
    title: "Szkoła Podstawowa nr 3 w Mikołowie – grafika do pracowni fizycznej",
    image: `${path}/SP_Mikolow_sq.webp`,
    width: 600,
    height: 600,
    alt: "Nadruk z napisem „FIZYKA”, wzorem E=mc² i ilustracjami doświadczeń w SP nr 3 w Mikołowie",
    text: "W Szkole Podstawowej nr 3 w Mikołowie wykonaliśmy nadruk ścienny do pracowni fizycznej. Wokół napisu „FIZYKA” znalazły się m.in. naczynia połączone, układ z bloczkami, przyrządy pomiarowe i wzór E=mc². Cienie pod ilustracjami sprawiają, że poszczególne elementy wyglądają, jakby odstawały od ściany. Druk wykonaliśmy w przerwie świątecznej, kiedy sala była wolna. To przykład grafiki szkolnej, która dekoruje pracownię i od razu nawiązuje do tematów omawianych na lekcjach.",
    gallerySlug: null,
    facebookReelUrl: undefined,
  },
  {
    slug: "amea-bytom",
    title: "Beauty Amea w Bytomiu – nadruk z efektem płaskorzeźby w sali jogi",
    image: `${path}/Amea_Bytom_sq.webp`,
    width: 600,
    height: 600,
    alt: "Nadruk medytującej postaci na kwiecie lotosu w sali jogi Beauty Amea w Bytomiu",
    text: "W sali jogi salonu kosmetycznego Beauty Amea w Bytomiu wydrukowaliśmy medytującą postać na kwiecie lotosu. Jasne odcienie i miękkie cienie nadają grafice wygląd płaskorzeźby. Z bliska widać detale warkocza, fałdy tkaniny i zarys płatków. Stonowany nadruk współgra z jasnymi zasłonami i spokojną kolorystyką wnętrza. Efekt głębi wynika ze światłocienia w samej grafice, wydrukowanej bezpośrednio na ścianie.",
    gallerySlug: "amea",
    facebookReelUrl: undefined,
  },
  {
    slug: "artformer-bytom",
    title: "Artformer w Bytomiu – dekoracyjna maska przy ekspozycji schodów",
    image: `${path}/Artformer_Bytom_sq.webp`,
    width: 600,
    height: 600,
    alt: "Granatowo-złota maska wydrukowana na ścianie przy ekspozycji drewnianych schodów w Artformer w Bytomiu",
    text: "W salonie Artformer w Bytomiu wykonaliśmy nadruk dekoracyjnej maski na ścianie obok ekspozycji drewnianych schodów. Granatowe i złote ornamenty, refleksy oraz cienie nadają masce wrażenie przestrzenności. Na jasnej ścianie wyraźnie widać jej nieregularny obrys. Grafika jest przykładem dekoracji do salonu wyposażenia wnętrz, która wykorzystuje wolną powierzchnię przy ekspozycji. Można ją obejrzeć z bliska i zobaczyć, jak druk ścienny oddaje drobne elementy ornamentu.",
    gallerySlug: "artformer",
    facebookReelUrl: undefined,
  },
  {
    slug: "impact-bielsko-biala",
    title: "Bielsko-Biała – druk ścienny w klubie IMPACT",
    image: `${path}/Ustronianka_Bielsko_Biala_sq.webp`,
    width: 600,
    height: 600,
    alt: "Druk ścienny UV w klubie IMPACT w Bielsku-Białej – wielkoformatowa reklama arctic+ na ścianie siłowni",
    text: "Realizacja druku ściennego w Bielsku-Białej, gdzie na zlecenie firmy Ustronianka wykonaliśmy nadruk reklamowy promujący markę arctic+ w klubie sportowym IMPACT. Wielkoformatową grafikę z wizerunkiem produktu, dynamicznymi rozbryzgami napoju i realistycznie odwzorowanym sprzętem treningowym wydrukowaliśmy bezpośrednio na ścianie siłowni w technologii UV. To przykład wykorzystania druku ściennego w reklamie produktów w miejscu, w którym ich potencjalni odbiorcy spędzają czas na co dzień. Podobne realizacje wykonujemy w siłowniach, klubach fitness i innych obiektach sportowych na terenie całego Śląska.",
    gallerySlug: "ustronianka-arctic-plus",
    facebookReelUrl: undefined,
  },
];

const path = process.env.PUBLIC_URL + "/Realizacje";

export const projects = [
  {
    id: 1,
    title: "Bulaj",
    slug: "bulaj",
    visible: true,
    thumbnails: [path + "/Bulaj/Druk-scienny-Bulaj-thumb2.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/Bulaj/Druk-scienny-Bulaj4.webp",
        alt: "Druk scienny Bulaj 4",
      },
      { id: 5, type: "video", src: path + "/Bulaj/Druk-scienny-Bulaj2.mp4" },
      {
        id: 6,
        type: "video",
        src: path + "/Bulaj/Druk-scienny-Bulaj-timelapseHD.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Bulaj/Druk-scienny-Bulaj-pict3.png",
        alt: "Druk scienny Bulaj 3",
      },
    ],
  },
  {
    id: 2,
    title: "Pirat",
    slug: "pirat",
    visible: true,
    thumbnails: [path + "/Pirat/Druk-scienny-Pirat-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/Pirat/Druk-scienny-Pirat-pict1.png",
        alt: "Druk ścienny Pirat 1",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Pirat/Druk-scienny-Pirat-pict2.png",
        alt: "Druk ścienny Pirat 2",
      },

      {
        id: 3,
        type: "image",
        src: path + "/Pirat/Druk-scienny-Pirat-pict3.png",
        alt: "Druk ścienny Pirat 3",
      },
      {
        id: 4,
        type: "video",
        src: path + "/Pirat/Druk-scienny-Pirat-timelapse.mp4",
      },
      {
        id: 5,
        type: "video",
        src: path + "/Pirat/Druk-scienny-Pirat-film2.mp4",
      },
    ],
  },
  {
    id: 3,
    title: "Księżyc",
    slug: "ksiezyc",
    visible: true,
    thumbnails: [path + "/Ksiezyc/Moon_thumb.webp"],
    OG: null,
    media: [
      { id: 1, type: "image", src: path + "/Ksiezyc/Moon_pict1.jpg" },
      { id: 2, type: "video", src: path + "/Ksiezyc/Moon_video1.mp4" },
      { id: 2, type: "video", src: path + "/Ksiezyc/Moon_video2.mp4" },
    ],
  },
  {
    id: 4,
    title: "Madoka Kaname",
    slug: "madoka-kaname",
    visible: true,
    thumbnails: [path + "/Madoka/Druk-scienny-Madoka-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/Madoka/Druk-scienny-Madoka-pict1.jpg",
        alt: "Druk ścienny Madoka Kaname 1",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Madoka/Druk-scienny-Madoka-pict2.jpg",
        alt: "Druk ścienny Madoka Kaname 2",
      },
      {
        id: 3,
        type: "video",
        src: path + "/Madoka/Druk-scienny-Madoka-film1.mp4",
      },
      {
        id: 4,
        type: "video",
        src: path + "/Madoka/Druk-scienny-Madoka-film2.mp4",
      },
    ],
  },
  {
    id: 5,
    title: "Symfonia",
    slug: "symfonia",
    visible: true,
    thumbnails: [path + "/Symfonia/Druk-scienny-Symfonia-thumb2.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/Symfonia/Druk-scienny-Symfonia-pict1.jpg",
        alt: "Druk scienny Symfonia 1",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Symfonia/Druk-scienny-Symfonia-film1.mp4",
      },
      {
        id: 3,
        type: "video",
        src: path + "/Symfonia/Druk-scienny-Symfonia-timelapse.mp4",
      },
    ],
  },
  {
    id: 6,
    title: "Wieloryb",
    slug: "wieloryb",
    visible: true,
    thumbnails: [path + "/Wieloryb/wieloryb-thumb.webp"],
    OG: null,
    media: [
      {
        type: "image",
        src: path + "/Wieloryb/Druk-scienny-wieloryb-pict1.jpg",
      },
      {
        type: "image",
        src: path + "/Wieloryb/Druk-scienny-wieloryb-pict2.jpg",
      },
      {
        type: "image",
        src: path + "/Wieloryb/Druk-scienny-wieloryb-pict3.jpg",
      },
    ],
  },
  {
    id: 7,
    title: "Frida&Kora",
    slug: "frida-i-kora",
    visible: true,
    thumbnails: [path + "/Frida&Kora/Druk-scienny-Realizacje-Frida-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/Frida&Kora/Druk-scienny-realizacje-Frida1.jpg",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Frida&Kora/Druk-scienny-Realizacje-Kora1.jpg",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Frida&Kora/Druk-scienny-Realizacje-Frida&Kora.jpg",
      },
      {
        id: 4,
        type: "video",
        src: path + "/Frida&Kora/Druk-scienny-Realizacje-Frida-film2.mp4",
      },
      {
        id: 5,
        type: "video",
        src: path + "/Frida&Kora/Druk-scienny-Realizacje-Kora-film2.mp4",
      },
    ],
  },

  {
    id: 8,
    title: "Krakowska Szkoła Tańca",
    slug: "krakowska-szkola-tanca",
    visible: false,
    thumbnails: [path + "/KST/KST-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/KST/Druk-scienny-Krakowska-Szkola-Tanca-pict1.jpg",
      },
      {
        id: 2,
        type: "video",
        src: path + "/KST/Druk-scienny-Krakowska-Szkola-Tanca-film1.mp4",
      },
    ],
  },
  {
    id: 9,
    title: "Octagon",
    slug: "octagon",
    visible: true,
    thumbnails: [path + "/Octagon/octagon-thumb2.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/Octagon/Druk-scienny-octagon-pict1.jpg",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Octagon/Druk-scienny-octagon-film1.mp4",
      },
      {
        id: 3,
        type: "video",
        src: path + "/Octagon/Druk-scienny-octagon-film2.mp4",
      },
    ],
  },
  {
    id: 10,
    title: "Las",
    slug: "las",
    visible: true,
    thumbnails: [path + "/Las/Druk-scienny-Las-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "image",
        src: path + "/Las/Druk-scienny-Las-pict1.jpg",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Las/Druk-scienny-las-video2.mp4",
      },
      {
        id: 3,
        type: "video",
        src: path + "/Las/Druk-scienny-Las-timelapse.mp4",
      },
    ],
  },
  {
    id: 11,
    title: "KZ Studio Projekt ",
    slug: "kz-studio-projekt",
    visible: true,
    thumbnails: [path + "/KZ/Druk-scienny-KZ-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/KZ/Druk-scienny-KZ-video.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/KZ/Druk-scienny-KZ-pict1.jpg",
      },
    ],
  },
  {
    id: 12,
    title: "Artformer ",
    slug: "artformer",
    visible: true,
    thumbnails: [path + "/Artformer/Druk-scienny-Artformer-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Artformer/Druk-scienny-Artformer-timelapse.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Artformer/Druk-scienny-Artformer-video.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Artformer/Druk-scienny-Artformer-pict1.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Artformer/Druk-scienny-Artformer-pict2.jpg",
      },
    ],
  },
  {
    id: 13,
    title: "Mountain",
    slug: "mountain",
    visible: true,
    thumbnails: [path + "/Mountain/Druk-scienny-Mountain-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Mountain/Druk-scienny-Mountain-timelapse.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Mountain/Druk-scienny-Mountain-vertical.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Mountain/Druk-scienny-Mountain-pict1.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Mountain/Druk-scienny-Mountain-pict2.jpg",
      },
    ],
  },
  {
    id: 14,
    title: "Empire of Coctails",
    slug: "empire-of-coctails",
    visible: true,
    thumbnails: [path + "/Empire/Druk-scienny-empire-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Empire/Druk-scienny-empire.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Empire/Druk-scienny-EmpireB&W1.jpg",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Empire/Druk-scienny-EmpireB&W2.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Empire/Druk-scienny-Empire-Red.jpg",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Empire/Druk-scienny-Empire-kot1.jpg",
      },
      {
        id: 6,
        type: "image",
        src: path + "/Empire/Druk-scienny-Empire-kot2.jpg",
      },
      {
        id: 7,
        type: "image",
        src: path + "/Empire/Druk-scienny-Empire-kot3.jpg",
      },
    ],
  },
  {
    id: 15,
    title: "Torkel Korling",
    slug: "torkel-korling",
    visible: true,
    thumbnails: [path + "/Korling/Druk-scienny-Korling-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Korling/Druk-scienny-Korling-film1.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Korling/Druk-scienny-Korling-pict1.jpg",
      },
    ],
  },
  {
    id: 16,
    title: "Dzungla Gym",
    slug: "dzungla-gym",
    visible: true,
    thumbnails: [path + "/DzunglaGym/Druk-scienny-Dzungla-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/DzunglaGym/Druk-scienny-Dzungla-film1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/DzunglaGym/Druk-scienny-Dzungla-film2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/DzunglaGym/Druk-scienny-Dzungla-pict1.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/DzunglaGym/Druk-scienny-Dzungla-pict2.jpg",
      },
      {
        id: 5,
        type: "image",
        src: path + "/DzunglaGym/Druk-scienny-Dzungla-pict3.jpg",
      },
      {
        id: 6,
        type: "image",
        src: path + "/DzunglaGym/Druk-scienny-Dzungla-pict4.jpg",
      },
    ],
  },
  {
    id: 17,
    title: "Ukryte drzwi",
    slug: "ukryte-drzwi",
    visible: true,
    thumbnails: [path + "/Hidden_doors/Druk-scienny-Hidden-doors-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Hidden_doors/Druk-scienny-Hidden-doors.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Hidden_doors/Druk-scienny-Hidden-doors2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Hidden_doors/Druk-scienny-Hidden-doors-pict1.jpg",
      },
    ],
  },
  {
    id: 18,
    title: "Morskie Oko",
    slug: "morskie-oko",
    visible: true,
    thumbnails: [path + "/Morskie_oko/Morskie-Oko-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Morskie_oko/Morskie-oko.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Morskie_oko/Morskie-oko-pict1.jpg",
      },
    ],
  },
  {
    id: 19,
    title: "World Map",
    slug: "world-map",
    visible: true,
    thumbnails: [path + "/WorldMap/World-map-thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/WorldMap/world-map-video.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/WorldMap/world_map_pict1.jpg",
      },
      {
        id: 3,
        type: "image",
        src: path + "/WorldMap/world_map_pict2.jpg",
      },
    ],
  },
  {
    id: 20,
    title: "Highway Automotive",
    slug: "highway-automotive",
    visible: true,
    thumbnails: [path + "/Highway_Automotive/Thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Highway_Automotive/HA_strona1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Highway_Automotive/HA_strona2.mp4",
      },
    ],
  },
  {
    id: 21,
    title: "sklepopon.com",
    slug: "sklepopon-com",
    visible: true,
    thumbnails: [path + "/Sklep_opon/sklepopon_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Sklep_opon/Film_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Sklep_opon/Film_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Sklep_opon/pict1.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Sklep_opon/pict2.jpg",
      },
    ],
  },
  {
    id: 22,
    title: "Witnica",
    slug: "witnica",
    visible: true,
    thumbnails: [path + "/Witnica/Thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Witnica/Film_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Witnica/Film_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Witnica/Pict_1.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Witnica/Pict_2.jpg",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Witnica/Pict_3.jpg",
      },
    ],
  },
  {
    id: 23,
    title: "Monet",
    slug: "monet",
    visible: true,
    thumbnails: [path + "/Monet/Thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Monet/Film_1.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Monet/pict_1.jpg",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Monet/pict_2.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Monet/pict_3.jpg",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Monet/pict_4.jpg",
      },
    ],
  },
  {
    id: 24,
    title: "Ratatuj",
    slug: "ratatuj",
    visible: true,
    thumbnails: [path + "/Ratatuj/Thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Ratatuj/ratatuj_video_2.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Ratatuj/pict_2.jpg",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Ratatuj/pict_3.jpg",
      },
    ],
  },
  {
    id: 25,
    title: "Mapa Europy",
    slug: "mapa-europy",
    visible: true,
    thumbnails: [path + "/Gwizdek/Gwizdek_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Gwizdek/Gwizdek_video_1.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Gwizdek/Gwizdek_pict_1.jpg",
      },
    ],
  },
  {
    id: 26,
    title: "Restauracja Noah",
    slug: "restauracja-noah",
    visible: true,
    thumbnails: [path + "/Noah/Noah_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Noah/Noah_video_1.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Noah/Noah_1.jpg",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Noah/Noah_2.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Noah/Noah_3.jpg",
      },
    ],
  },
  {
    id: 27,
    title: "Classic Rock Club",
    slug: "classic-rock-club",
    visible: true,
    thumbnails: [path + "/Classic_Rock_Club/Ozzy_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Classic_Rock_Club/Ozzy_video.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Classic_Rock_Club/Ozzy.jpg",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Classic_Rock_Club/Ozzy_pict2.jpg",
      },
    ],
  },
  {
    id: 28,
    title: "Chochołowska Zohylina",
    slug: "chocholowska-zohylina",
    visible: true,
    thumbnails: [path + "/Zohylina/Zohylina_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Zohylina/Zohylina_2.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Zohylina/Zohylina_3.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Zohylina/Gasienicowa.jpg",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Zohylina/Koscieliska.jpg",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Zohylina/Rusinowa.jpg",
      },
    ],
  },
  {
    id: 29,
    title: "Toyota",
    slug: "toyota",
    visible: true,
    thumbnails: [path + "/Toyota/Toyota_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Toyota/Toyota_video.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Toyota/Toyota_video2.mp4",
      },

      {
        id: 3,
        type: "image",
        src: path + "/Toyota/Toyota_pict_1.webp",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Toyota/Toyota_pict_2.webp",
      },
    ],
  },
  {
    id: 30,
    title: "Polonia Bytom",
    slug: "polonia-bytom",
    visible: true,
    // h1/description/metaTitle/metaDescription - opcjonalne pola per
    // realizacja (patrz GalleryV2Page.jsx), na razie uzupełnione tylko
    // tutaj jako test; pozostałe realizacje bez tych pól dalej pokazują
    // dotychczasowy, ogólny nagłówek/opis/meta.
    h1: "Druk ścienny na stadionie Polonii Bytom – grafiki klubowe i oznakowanie pomieszczeń",
    description:
      "Na nowym stadionie Polonii Bytom wykonaliśmy serię nadruków ściennych UV, łączących identyfikację wizualną klubu z funkcjonalnym oznakowaniem obiektu. Realizacja objęła zarówno dekoracyjne grafiki w klubowych barwach, jak i oznaczenia pięter, pomieszczeń oraz kierunków poruszania się po budynku. W sali konferencyjnej na ścianach pojawiły się charakterystyczne motywy „DUMA BYTOMIA” i „POLONIA Bytom”, a w pozostałych częściach stadionu między innymi herb klubu, symbole jego sportowych sukcesów i oznakowanie pomieszczeń. Szczególnie interesującym elementem realizacji był druk UV bezpośrednio na surowych ścianach betonowych i powierzchniach z bloczków. Technologia druku ściennego pozwoliła nanieść czytelne napisy i grafiki bez stosowania naklejek, folii czy tablic montowanych do ściany. To przykład wykorzystania druku na ścianie w obiekcie sportowym, gdzie estetyka, klubowa tożsamość i praktyczne potrzeby użytkowników tworzą spójną całość. Realizację w Bytomiu, w województwie śląskim, wykonała firma Loftprint z Krakowa.",
    metaTitle: "Druk ścienny UV na stadionie Polonii Bytom | Loftprint",
    metaDescription:
      "Druk ścienny na stadionie Polonii Bytom. Grafiki klubowe, herb, sala konferencyjna i oznakowanie pomieszczeń. Zobacz realizację Loftprint.",
    thumbnails: [path + "/Polonia_Bytom/Polonia_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Polonia_Bytom/Polonia_1.mp4",
        title: "Druk UV grafik klubowych w sali konferencyjnej Polonii Bytom",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Polonia_Bytom/Polonia_2.mp4",
        title: "Druk ścienny na stadionie Polonii Bytom – proces realizacji",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Polonia_Bytom/Polonia_pict_1.webp",
        title: "Herb Polonii Bytom i grafiki upamiętniające sukcesy klubu",
        alt: "Herb Polonii Bytom i grafiki przedstawiające sukcesy sportowe klubu na ścianach stadionu",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Polonia_Bytom/Polonia_pict_2.webp",
        title: "Druk oznakowania pomieszczeń na ścianie z bloczków",
        description:
          "Bezpośredni druk UV nazw i oznaczeń pomieszczeń stadionowych na malowanej ścianie z bloczków. Na zdjęciu drukarka wallPen podczas pracy.",
        alt: "Drukarka wallPen wykonująca oznakowanie pomieszczeń na ścianie z bloczków stadionu Polonii Bytom",
      },
      {
        id: 6,
        type: "image",
        src: path + "/Polonia_Bytom/Polonia_pict_3.webp",
        title: "Polonia Bytom – napis na niebieskiej ścianie",
        alt: "Napis Polonia Bytom na niebieskiej ścianie w budynku stadionowym",
      },
      {
        id: 7,
        type: "image",
        src: path + "/Polonia_Bytom/Polonia_pict_4.webp",
        title: "Druk UV oznakowania pięter bezpośrednio na betonie",
        description:
          "Dwujęzyczna informacja kierunkowa na betonowej ścianie stadionu. Druk ścienny pozwala tworzyć system oznakowania bez dodatkowych tablic i folii samoprzylepnych.",
        alt: "Druk UV informacji kierunkowej i oznaczeń pięter na betonowej ścianie stadionu w Bytomiu",
      },
      {
        id: 8,
        type: "image",
        src: path + "/Polonia_Bytom/Polonia_pict_5.webp",
        title: "Oznaczenia stadionowe drukowane na surowym betonie",
        alt: "Oznakowanie stadionowe wykonane technologią druku UV bezpośrednio na betonie",
      },
      {
        id: 9,
        type: "image",
        src: path + "/Polonia_Bytom/Konf_1.webp",
        title: "Sala konferencyjna – Duma Bytomia",
        description:
          "Nadruki ścienne w barwach Polonii Bytom, z motywem panoramy miasta oraz grafikami nawiązującymi do sportowych tradycji klubu.",
        alt: "Sala konferencyjna Polonii Bytom z nadrukiem ściennym Duma Bytomia w barwach klubowych",
      },
      {
        id: 10,
        type: "image",
        src: path + "/Polonia_Bytom/Konf_2.webp",
        title: "Logo Polonii Bytom na ścianie sali konferencyjnej",
        description:
          "Klubowy logotyp i poziome pasy w barwach Polonii Bytom, wydrukowane bezpośrednio na ścianie.",
        alt: "Logo Polonii Bytom i poziome pasy klubowe wydrukowane na ścianie sali konferencyjnej",
      },
    ],
  },
  {
    id: 31,
    title: "Kontakt.io",
    slug: "kontakt-io",
    visible: true,
    thumbnails: [path + "/Kontakt_io/Kontakt_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Kontakt_io/Kontakt.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Kontakt_io/Kontakt_pict_1.webp",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Kontakt_io/Kontakt_pict_2.webp",
      },
    ],
  },
  {
    id: 32,
    title: "Restauracja Scavolina",
    slug: "restauracja-scavolina",
    visible: true,
    thumbnails: [path + "/Scavolina/Scavolina_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Scavolina/Scavolina.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Scavolina/Mapa.webp",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Scavolina/Zabytki.webp",
      },
    ],
  },
  {
    id: 33,
    title: "SP nr 3 w Mikołowie",
    slug: "sp-nr-3-w-mikolowie",
    visible: true,
    thumbnails: [path + "/SP3_Mikolow/SP3_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/SP3_Mikolow/SP3_A.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/SP3_Mikolow/SP3_B.mp4",
      },
    ],
  },
  {
    id: 34,
    title: "Frozen District",
    slug: "frozen-district",
    visible: true,
    thumbnails: [path + "/Frozen_District/Frozen_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Frozen_District/Frozen_A.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Frozen_District/Frozen_pict_1.webp",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Frozen_District/Frozen_pict_2.webp",
      },
    ],
  },
  {
    id: 35,
    title: "AbbVie",
    slug: "abbvie",
    visible: true,
    thumbnails: [path + "/AbbVie/AbbVie_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/AbbVie/AbbVie_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/AbbVie/AbbVie_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/AbbVie/AbbVie_pict_1.webp",
      },
      {
        id: 4,
        type: "image",
        src: path + "/AbbVie/AbbVie_pict_2.webp",
      },
    ],
  },
  {
    id: 36,
    title: "Zespół Jednostek Edukacyjnych",
    slug: "zespol-jednostek-edukacyjnych",
    visible: true,
    thumbnails: [path + "/ZJEWM/ZJEWM_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/ZJEWM/ZJEWM_video_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/ZJEWM/ZJEWM_video_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/ZJEWM/ZJEWM_pict_1.webp",
      },
      {
        id: 4,
        type: "image",
        src: path + "/ZJEWM/ZJEWM_pict_2.webp",
      },
      {
        id: 5,
        type: "image",
        src: path + "/ZJEWM/ZJEWM_pict_3.webp",
      },
      {
        id: 6,
        type: "image",
        src: path + "/ZJEWM/ZJEWM_pict_4.webp",
      },
      {
        id: 7,
        type: "image",
        src: path + "/ZJEWM/ZJEWM_pict_5.webp",
      },
    ],
  },
  {
    id: 37,
    title: "SP w Sance",
    slug: "sp-w-sance",
    visible: true,
    thumbnails: [path + "/SP_Sanka/Sanka_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/SP_Sanka/SP_Sanka_video_1.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/SP_Sanka/pict_1.webp",
      },
      {
        id: 3,
        type: "image",
        src: path + "/SP_Sanka/pict_2.webp",
      },
      {
        id: 4,
        type: "image",
        src: path + "/SP_Sanka/pict_3.webp",
      },
    ],
  },
  {
    id: 38,
    title: "Amea Beauty",
    slug: "amea",
    visible: true,
    thumbnails: [path + "/Amea/Amea_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Amea/Amea_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Amea/Amea_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Amea/Amea_pict1.webp",
      },
    ],
  },
  {
    id: 39,
    title: "Familok",
    slug: "familok",
    visible: true,
    thumbnails: [path + "/Familok/Familok_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Familok/Familok_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Familok/Familok_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Familok/Familok_pict_1.webp",
      },
    ],
  },
  {
    id: 40,
    title: "Projmes",
    slug: "projmes",
    visible: true,
    thumbnails: [path + "/Projmes/projmes_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Projmes/Projmes_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Projmes/Projmes_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Projmes/projmes1.webp",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Projmes/projmes2.webp",
      },
    ],
  },
  {
    id: 41,
    title: "Krakow Airport Hotel",
    slug: "krakow-airport-hotel",
    visible: true,
    thumbnails: [path + "/Krakow_Airport_Hotel/Krakow_Airport_thumb.webp"],
    OG: path + "/Krakow_Airport_Hotel/Krakow_Airport_OG.webp",
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Krakow_Airport_Hotel/Dragon_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Krakow_Airport_Hotel/Dragon_2.mp4",
      },
      {
        id: 3,
        type: "video",
        src: path + "/Krakow_Airport_Hotel/Latmosphere.mp4",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Krakow_Airport_Hotel/Krakow_Airport1.webp",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Krakow_Airport_Hotel/Krakow_Airport2.webp",
      },
      {
        id: 6,
        type: "image",
        src: path + "/Krakow_Airport_Hotel/Krakow_Airport3.webp",
      },
    ],
  },
  {
    id: 42,
    title: "ZPUE Włoszczowa",
    slug: "zpue-wloszczowa",
    visible: true,
    thumbnails: [path + "/ZPUE_Wloszczowa/ZPUE_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/ZPUE_Wloszczowa/ZPUE_Video_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/ZPUE_Wloszczowa/ZPUE_video_2.mp4",
      },
      {
        id: 3,
        type: "video",
        src: path + "/ZPUE_Wloszczowa/ZPUE_video_3.mp4",
      },
      {
        id: 4,
        type: "image",
        src: path + "/ZPUE_Wloszczowa/ZPUE_1.webp",
      },
      {
        id: 5,
        type: "image",
        src: path + "/ZPUE_Wloszczowa/ZPUE_2.webp",
      },
      {
        id: 6,
        type: "image",
        src: path + "/ZPUE_Wloszczowa/ZPUE_3.webp",
      },
      {
        id: 7,
        type: "image",
        src: path + "/ZPUE_Wloszczowa/ZPUE_4.webp",
      },
      {
        id: 8,
        type: "image",
        src: path + "/ZPUE_Wloszczowa/ZPUE_5.webp",
      },
      {
        id: 9,
        type: "image",
        src: path + "/ZPUE_Wloszczowa/ZPUE_6.webp",
      },
    ],
  },
  {
    id: 43,
    title: "Restauracja Indyjska",
    slug: "restauracja-indyjska",
    visible: true,
    thumbnails: [path + "/Restauracja_Indyjska/RestauracjaIndyjska_thumb.webp"],
    OG: path + "/Restauracja_Indyjska/RestauracjaIndyjska_3.webp",
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Restauracja_Indyjska/RestauracjaIndyjska_video_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Restauracja_Indyjska/RestauracjaIndyjska_video_2.mp4",
      },
      {
        id: 3,
        type: "image",
        src: path + "/Restauracja_Indyjska/RestauracjaIndyjska_1.webp",
        alt: "Druk ścienny UV w trakcie realizacji – dekoracyjne łuki z widokiem na Tadż Mahal i palmy nad siedziskami w restauracji indyjskiej",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Restauracja_Indyjska/RestauracjaIndyjska_2.webp",
        alt: "Zbliżenie na drukowany mural – orientalne łuki z palmami i fragmentem Tadż Mahal na czarnej ścianie restauracji",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Restauracja_Indyjska/RestauracjaIndyjska_3.webp",
        alt: "Gotowy druk ścienny UV – trzy ozdobne łuki z motywem Tadż Mahal i palm w aranżacji restauracji indyjskiej",
      },
    ],
  },
  {
    id: 44,
    title: "Akademia Przed-Szkolna Skrzat",
    slug: "skrzat-myslowice",
    visible: true,
    thumbnails: [path + "/Skrzat_Myslowice/Skrzat_Myslowice_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Skrzat_Myslowice/Skrzat_Myslowice_video_1.mp4",
      },
      {
        id: 2,
        type: "image",
        src: path + "/Skrzat_Myslowice/Skrzat_Myslowice_1.webp",
        alt: "Ponad dwumetrowa maskotka Akademii Przed-Szkolnej Skrzat wydrukowana na ścianie przedszkola w Mysłowicach",
      },
    ],
  },
  {
    id: 45,
    title: "StayBuddy",
    slug: "staybuddy",
    visible: true,
    thumbnails: [path + "/Stay_Buddy/StayBuddy_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Stay_Buddy/Sb_A.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Stay_Buddy/Sb_B.mp4",
      },
      {
        id: 3,
        type: "video",
        src: path + "/Stay_Buddy/Sb_C.mp4",
      },
      {
        id: 4,
        type: "image",
        src: path + "/Stay_Buddy/StayBuddy_1.webp",
        alt: "Ilustracja postaci z logo StayBuddy wydrukowana na betonowej ścianie prywatnego akademika",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Stay_Buddy/StayBuddy_2.webp",
        alt: "Napis „Stay safe, Stay brave, STAYBUDDY” i ilustracje postaci przy barze nad łóżkami w akademiku",
      },
      {
        id: 6,
        type: "image",
        src: path + "/Stay_Buddy/StayBuddy_3.webp",
        alt: "Cztery postacie w ubraniach z logo StayBuddy wydrukowane na surowej betonowej ścianie",
      },
      {
        id: 7,
        type: "image",
        src: path + "/Stay_Buddy/StayBuddy_4.webp",
        alt: "Postać z kubkiem kawy i napis „Stay Focused” na ceglastej ścianie korytarza akademika",
      },
      {
        id: 8,
        type: "image",
        src: path + "/Stay_Buddy/StayBuddy_5.webp",
        alt: "Ilustracja postaci przy drzwiach windy, nadrukowana na ścianie w kolorze terakoty",
      },
    ],
  },
  {
    id: 46,
    title: "Ustronianka Arctic+",
    slug: "ustronianka-arctic-plus",
    visible: true,
    thumbnails: [path + "/Ustronianka_Arctic/Ustronianka_Arctic_thumb.webp"],
    OG: null,
    media: [
      {
        id: 1,
        type: "video",
        src: path + "/Ustronianka_Arctic/Ustronianka_Arctic_video_1.mp4",
      },
      {
        id: 2,
        type: "video",
        src: path + "/Ustronianka_Arctic/Ustronianka_Arctic_video_2.mp4",
      },
      {
        id: 3,
        type: "video",
        src: path + "/Ustronianka_Arctic/Ustronianka_Arctic_video_3.mp4",
      },
      {
        id: 4,
        type: "video",
        src: path + "/Ustronianka_Arctic/Ustronianka_Arctic_video_4.mp4",
      },
      {
        id: 5,
        type: "image",
        src: path + "/Ustronianka_Arctic/Ustronianka_Arctic_1.webp",
        alt: "Reklama napoju Arctic+ Vitamin Water Pro wydrukowana na ścianie siłowni, obok sztangi i hantli",
      },
      {
        id: 6,
        type: "image",
        src: path + "/Ustronianka_Arctic/Ustronianka_Arctic_2.webp",
        alt: "Zbliżenie na butelkę Arctic+ Protein o smaku mango-pomarańcza wydrukowaną na ścianie siłowni",
      },
    ],
  },
];

// Realizacje z visible:false są ukrywane bez usuwania danych/plików -
// wygodne do wycofywania najstarszych/najmniej atrakcyjnych zdjęć bez
// tracenia historii. Podgląd na stronie głównej (Gallery.jsx/MediaGallery.jsx)
// i pełna galeria (GalleryV2Page.jsx/GalleryV2.jsx) powinny korzystać z
// TEGO eksportu, nie z surowego "projects" - inaczej ukryta realizacja
// nadal pojawi się w siatce miniatur. scripts/prerender.js czyta ten plik
// jako czysty tekst (osobny proces Node, bez transpilacji ESM/JSX), więc
// NIE korzysta z tego eksportu wprost - zamiast tego ma własną, równoległą
// logikę filtrowania po polu "visible" wyciąganym regexem; zmieniając nazwę
// pola tutaj, zaktualizuj też ten regex w prerender.js.
export const visibleProjects = projects.filter((project) => project.visible);

// Pole "OG" (null domyślnie) to opcjonalna ręcznie dobrana grafika pod udostępnianie
// w social media (Discord/Facebook/itd.) - link do dedykowanej grafiki albo do
// jednego z istniejących zdjęć z "media" tej samej realizacji. Dopóki OG jest
// null, scripts/generate-og-images.js bierze zamiast tego "thumbnails[0]" jako
// źródło. W obu przypadkach ten skrypt sam dba o docelowy rozmiar 1200x630
// (dociąga rozmytym tłem, jeśli źródło nie jest wystarczająco szerokie) -
// wystarczy wskazać SAMO zdjęcie, nie trzeba przygotowywać gotowej grafiki
// 1200x630 (choć można, jeśli już taka gotowa istnieje).

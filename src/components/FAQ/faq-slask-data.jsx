// Odpowiedzi 1 i 4 linkują (kotwica w obrębie tej samej podstrony) do sekcji
// "Ceny" i "Grafika na ścianę" na /druk-scienny-slask - stąd answer jest tu
// JSX-em, nie czystym stringiem (patrz FAQ.jsx: w takim wypadku do schematu
// FAQPage trzeba osobno podać answerText jako czysty tekst).
export const faqSlaskItems = [
  {
    question: "Ile kosztuje druk ścienny na Śląsku?",
    answer: (
      <p>
        Cena zależy od wymiarów nadruku, rodzaju i koloru podłoża, potrzeby
        użycia białego poddruku oraz adresu realizacji. Stawki orientacyjne
        znajdziesz w sekcji <a href="#ceny">Ceny</a>. Do wstępnej wyceny
        prześlij zdjęcie ściany, planowane wymiary grafiki i miejscowość.
        Jeśli masz już projekt, dołącz go do wiadomości.
      </p>
    ),
    answerText:
      "Cena zależy od wymiarów nadruku, rodzaju i koloru podłoża, potrzeby użycia białego poddruku oraz adresu realizacji. Stawki orientacyjne znajdziesz w sekcji Ceny. Do wstępnej wyceny prześlij zdjęcie ściany, planowane wymiary grafiki i miejscowość. Jeśli masz już projekt, dołącz go do wiadomości.",
  },
  {
    question: "Ile trwa wykonanie nadruku na ścianie?",
    answer:
      "Sam druk trwa zwykle od kilku godzin do jednego dnia, zależnie od wielkości grafiki. Duży mural lub kilka nadruków w jednym obiekcie może wymagać więcej czasu. Termin ustalamy po sprawdzeniu miejsca druku i zakresu prac nad projektem.",
  },
  {
    question: "Czy nadruk UV na ścianie można myć?",
    answer:
      "Tak. Nadruk na typowej pomalowanej ścianie można delikatnie przecierać miękką, wilgotną ściereczką. Unikaj szorowania i silnych środków czyszczących. Jeśli ściana znajduje się w miejscu regularnie mytym lub dezynfekowanym, podaj nam tę informację przy wycenie, żebyśmy mogli ocenić warunki użytkowania.",
  },
  {
    question: "Czy muszę mieć gotowy projekt do druku na ścianie?",
    answer: (
      <p>
        Wystarczy zdjęcie, logo, szkic lub pomysł. Sprawdzimy, czy materiał
        ma odpowiednią jakość do druku w wybranym formacie, i pomożemy
        dopasować kompozycję do wymiarów, koloru i układu ściany. Możemy też
        przygotować grafikę od podstaw. Przykłady znajdziesz w sekcji{" "}
        <a href="#inspiracje">Grafika na ścianę</a>.
      </p>
    ),
    answerText:
      "Wystarczy zdjęcie, logo, szkic lub pomysł. Sprawdzimy, czy materiał ma odpowiednią jakość do druku w wybranym formacie, i pomożemy dopasować kompozycję do wymiarów, koloru i układu ściany. Możemy też przygotować grafikę od podstaw. Przykłady znajdziesz w sekcji Grafika na ścianę.",
  },
  {
    question:
      "Czy dojeżdżacie na druk ścienny do Katowic, Gliwic i innych miast Śląska?",
    answer:
      "Tak, wykonujemy nadruki bezpośrednio u klientów, m.in. w Katowicach, Gliwicach, Zabrzu, Chorzowie i Tychach. Jeśli planujesz nadruk w innej miejscowości na Śląsku, podaj jej nazwę lub adres w zapytaniu. Uwzględnimy lokalizację przy ustalaniu wyceny i terminu.",
  },
  {
    question: "Czy udzielacie gwarancji na druk ścienny?",
    answer:
      "Tak. Warunki gwarancji ustalamy przy zamówieniu, biorąc pod uwagę rodzaj podłoża i warunki, w jakich nadruk będzie użytkowany.",
  },
];

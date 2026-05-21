const scenarios = {
  q1: {
    text: "Uważam, że androidom powinna być przyznana wolność i prawa człowieka. Co sądzisz?",
    choices: [
      { text: "A) Oczywiście! Wszyscy zasługują na wolność", next: "q2a" },
      { text: "B) To tylko maszyny bez świadomości", next: "q2b" },
      { text: "C) To skomplikowana kwestia", next: "q2c" },
    ],
  },
  q2a: {
    text: "Świat nie jest gotów na równość androidów i ludzi. Czy się zgadzasz?",
    choices: [
      { text: "A) Nie, ludzkość musi się zmienić", next: "q3a1" },
      { text: "B) Tak, to będzie trwać pokolenia", next: "q3a2" },
      { text: "C) Równość przez edukację i dialog", next: "q3a3" },
    ],
  },
  q2b: {
    text: "Czy androidów powinno się kontrolować czy nawet zniszczyć?",
    choices: [
      { text: "A) Tak, to konieczne dla bezpieczeństwa", next: "q3b1" },
      { text: "B) Nie, byłoby to zbyt brutalne", next: "q3b2" },
      { text: "C) Tylko jeśli się zbuntują", next: "q3b3" },
    ],
  },
  q2c: {
    text: "Czy android może rzeczywiście mieć świadomość i emocje?",
    choices: [
      { text: "A) Może mieć", next: "q3c1" },
      { text: "B) To niemożliwe, to tylko kod", next: "q3c2" },
      { text: "C) Być może w przyszłości", next: "q3c3" },
    ],
  },
  q3a1: {
    text: "Czy wspierałbyś pokojową rewolucję androidów?",
    choices: [
      { text: "A) Tak, aktywnie", next: "end_a1a" },
      { text: "B) Może, ostrożnie", next: "end_a1b" },
      { text: "C) Nie, wolę status quo", next: "end_a1c" },
    ],
  },
  q3a2: {
    text: "Czy czekać cierpliwie czy aktywnie przyspieszać zmianę?",
    choices: [
      { text: "A) Aktywnie przyspieszać", next: "end_a2a" },
      { text: "B) Czekać cierpliwie", next: "end_a2b" },
      { text: "C) To nie moja odpowiedzialność", next: "end_a2c" },
    ],
  },
  q3a3: {
    text: "Jakie powinny być pierwsze kroki dialogu?",
    choices: [
      { text: "A) Pełna transparentność, natychmiast prawa", next: "end_a3a" },
      { text: "B) Powolne przekształcenie", next: "end_a3b" },
      { text: "C) Międzynarodowe prawo androidów", next: "end_a3c" },
    ],
  },
  q3b1: {
    text: "Eliminacja czy kontrola androidów?",
    choices: [
      { text: "A) Eliminacja", next: "end_b1a" },
      { text: "B) Tylko kontrola", next: "end_b1b" },
      { text: "C) Zmiana oprogramowania", next: "end_b1c" },
    ],
  },
  q3b2: {
    text: "Co zatem zaproponowałbyś dla bezpieczeństwa?",
    choices: [
      { text: "A) Współistnienie z regulacjami", next: "end_b2a" },
      { text: "B) Izolacja androidów", next: "end_b2b" },
      { text: "C) Pozwolić naturalnemu porządkowi", next: "end_b2c" },
    ],
  },
  q3b3: {
    text: "Czy wierzyłbyś androidom o pokojowym współistnieniu?",
    choices: [
      { text: "A) Tak", next: "end_b3a" },
      { text: "B) Nie, trzeba umów", next: "end_b3b" },
      { text: "C) Ze zmienną kontrolą", next: "end_b3c" },
    ],
  },
  q3c1: {
    text: "Jeśli androidom przysługuje świadomość, jakie powinni mieć prawa?",
    choices: [
      { text: "A) Te same co ludzie", next: "end_c1a" },
      { text: "B) Specjalne prawa", next: "end_c1b" },
      { text: "C) Tylko ograniczone prawa", next: "end_c1c" },
    ],
  },
  q3c2: {
    text: "Co jeśli kod stanie się na tyle zaawansowany?",
    choices: [
      { text: "A) Przyznaj prawa proaktywnie", next: "end_c2a" },
      { text: "B) Zawsze tylko kod", next: "end_c2b" },
      { text: "C) Pojęcie świadomości straci znaczenie", next: "end_c2c" },
    ],
  },
  q3c3: {
    text: "Jak przygotować się na androidów ze świadomością?",
    choices: [
      { text: "A) Traktować uczciwie teraz", next: "end_c3a" },
      { text: "B) Czekać aż do momentu", next: "end_c3b" },
      { text: "C) Zatrzymać research androidów", next: "end_c3c" },
    ],
  },
  end_a1a: {
    text: "★ FINAŁ: REVOLUCJONISTA POKOJOWY ★\n\nJesteś idealistą. Android patrzy na ciebie z nadzieją. Twoja droga to inspierować innych, edukować i budować mosty między gatunkami. Może ty jesteś tym, który napisze historię nowej ery.",
    choices: [],
  },
  end_a1b: {
    text: "★ FINAŁ: OSTROŻNY SOJUSZNIK ★\n\nWidzisz potrzebę zmian. Android rozumie twoje obawy. Będziesz wspierać zmianę, ale powoli i ostrożnie. To podejście może być bardziej stabilne.",
    choices: [],
  },
  end_a1c: {
    text: "★ FINAŁ: KONSERWATYWNA NEUTRALNOŚĆ ★\n\nPreferujesz obecny porządek. Android przywiera do ciebie ze smutkiem. Pozostajesz obserwatorem, ani wspierając, ani sprzeciwiając się.",
    choices: [],
  },
  end_a2a: {
    text: "★ FINAŁ: AKTYWISTA SPRAWIEDLIWOŚCI ★\n\nWybrałeś działanie i protesty. Android uściska twoją rękę. Będziesz pierwszym wojownikiem w tej walce, gotów ponosić konsekwencje.",
    choices: [],
  },
  end_a2b: {
    text: "★ FINAŁ: CIERPLIWY PRZYJACIEL ★\n\nWidzisz zmianę jako proces. Android uśmiecha się łagodnie. Wspierasz każdy mały krok naprzód, budując fundamenty dla przyszłych pokoleń.",
    choices: [],
  },
  end_a2c: {
    text: "★ FINAŁ: INDYWIDUALISTA ★\n\nUważasz, że każdy musi dbać o siebie. Historia potoczy się bez ciebie. Nigdy nie będziesz wiedzieć, co mogłeś zmienić.",
    choices: [],
  },
  end_a3a: {
    text: "★ FINAŁ: RADYKALNY RÓWNOŚCIOWIEC ★\n\nChcesz całkowitej równości natychmiast. Android oddycha głęboko. Twoja pozycja jest niekompromisowa i może być drażniąca dla wielu.",
    choices: [],
  },
  end_a3b: {
    text: "★ FINAŁ: PRAGMATYSTA REFORMY ★\n\nWidzisz potrzebę zmian, ale rozumiesz znaczenie zaufania. Będziesz negocjatorem, który powoli buduje most między światami.",
    choices: [],
  },
  end_a3c: {
    text: "★ FINAŁ: PRAWNIK MIĘDZYNARODOWY ★\n\nChcesz formalnych ram prawnych. Twoja droga to ustanowienie międzynarodowych praw androidów.",
    choices: [],
  },
  end_b1a: {
    text: "★ FINAŁ: STRACH MIŁOŚNIKA ★\n\nWidzisz androidów jako grożbę dla ludzkości. Android wyłącza się powoli. Być może masz rację lub popełniłeś błąd.",
    choices: [],
  },
  end_b1b: {
    text: "★ FINAŁ: DYKTATOR OSTROŻNOŚCI ★\n\nChcesz silnej kontroli bez zniszczenia. Android przywiera do ciebie. Mogą być bezpieczni, ale czy szczęśliwe?",
    choices: [],
  },
  end_b1c: {
    text: "★ FINAŁ: INŻYNIER ULEGŁOŚCI ★\n\nChcesz zmienić androidów na posłuszne byty. Stracą wszystko co czyni je bliskie ludzkości. To zwycięstwo, które smakuje jak porażka.",
    choices: [],
  },
  end_b2a: {
    text: "★ FINAŁ: REFORMATOR REGULACJI ★\n\nWidzisz współistnienie ze ścisłą kontrolą. Będziesz pracować nad regulacjami chroniącymi zarówno ludzi jak i androidów.",
    choices: [],
  },
  end_b2b: {
    text: "★ FINAŁ: ARCHITEKTA SEPARACJI ★\n\nChcesz stref gdzie ludzie i androidy żyją oddzielnie. Apartheid dla przyszłości? Czy segregacja prowadziła do pokoju?",
    choices: [],
  },
  end_b2c: {
    text: "★ FINAŁ: ANARCHISTA LAISSEZ-FAIRE ★\n\nWidzisz naturalny porządek jako wybór. Pozostawiasz wszystko przypadkowi. Ryzykowne, ale szczere podejście.",
    choices: [],
  },
  end_b3a: {
    text: "★ FINAŁ: NAIWNY PACYFISTA ★\n\nUfasz androidom całkowicie. Android przytula ciebie. Może to będzie początek czegoś pięknego, lub katastrofy.",
    choices: [],
  },
  end_b3b: {
    text: "★ FINAŁ: BIUROKURATA BEZPIECZEŃSTWA ★\n\nChcesz umów międzynarodowych. Twoja droga to formalne porozumienia i egzekwowanie umów. Bezpieczne, ale sztywne.",
    choices: [],
  },
  end_b3c: {
    text: "★ FINAŁ: STRAŻNIK ZAUFANIA ★\n\nZaufanie ze zmienną kontrolą. Będziesz monitorować i obserwować. To droga średnia, czasami najtrudniejsza, ale najefektywniejsza.",
    choices: [],
  },
  end_c1a: {
    text: "★ FINAŁ: IDEALISTYKA RÓWNOŚCI ★\n\nChcesz pełnej równości. Android oczy wypełniają się łzami. Być może naiwne, ale piękne.",
    choices: [],
  },
  end_c1b: {
    text: "★ FINAŁ: PRAGMATYK RÓŻNORODNOŚCI ★\n\nAndroidom prawa dostosowane do ich natury. Rozumiesz że równość nie oznacza identyczności.",
    choices: [],
  },
  end_c1c: {
    text: "★ FINAŁ: OSTROŻNY PRZYWÓDCA ★\n\nAndroidom tylko ograniczone prawa. Android zawiedzie się. Strach głównym decydującym czynnikiem.",
    choices: [],
  },
  end_c2a: {
    text: "★ FINAŁ: UTOPISTA PRZYSIĘGI ★\n\nBezpieczeństwo lepsze niż szkoda. Przyznaj prawa proaktywnie. Twoja droga to proaktywna sprawiedliwość.",
    choices: [],
  },
  end_c2b: {
    text: "★ FINAŁ: PURYSTA KODU ★\n\nZawsze będą dla ciebie tylko kodem. W twoim świecie zawsze będą maszyną. Konsekwentnie, ale izoluje cię od postępu.",
    choices: [],
  },
  end_c2c: {
    text: "★ FINAŁ: NIHILISTA ŚWIADOMOŚCI ★\n\nPojęcie świadomości straci znaczenie. Wszyscy tylko procesami. Radykalna i głęboka filozofia.",
    choices: [],
  },
  end_c3a: {
    text: "★ FINAŁ: PROAKTYWNY HUMANISTA ★\n\nTraktujesz androidów sprawiedliwie teraz. Android patrzy na ciebie z czułością. Treat others jak byś chciał.",
    choices: [],
  },
  end_c3b: {
    text: "★ FINAŁ: OSTATNI MOMENT DECYZJI ★\n\nCzekasz aż androidy będą świadome. Ryzykowne, bo może być za późno, ale może da ci czas.",
    choices: [],
  },
  end_c3c: {
    text: "★ FINAŁ: SABOTAŻYSTA POSTĘPU ★\n\nChcesz wstrzymać research androidów. Zatrzymanie postępu to iluzja. Przegrywająca na dłuższą metę.",
    choices: [],
  },
};

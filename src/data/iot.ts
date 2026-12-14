export type Copy = { en: string; pl: string; uk: string };

export type Item = {
  group: "general" | "living" | "kitchen" | "bedroom";
  title: Copy;
  body: Copy;
  action: number;
  labor: number;
  regular?: number;
  /** Second Action price, same labor. Used for the two ceiling lights. */
  alt?: { action: number; en: string; pl: string; uk: string };
};

export const actionShop = "https://www.action.com/pl-pl/brand/lsc-smart-connect/";

export function zl(amount: number) {
  return amount.toFixed(2).replace(".", ",") + " zł";
}

export function commission(action: number, labor: number) {
  const cents = Math.round(action * 100) + Math.round(labor * 100);
  return Math.round(cents * 0.2) / 100;
}

export function clientPrice(item: Item): Copy {
  if (item.regular) {
    return {
      en: `The part is ${zl(item.action)} at Action until 15 December 2026, and ${zl(item.regular)} after that. Fitting, as a guide, is ${zl(item.labor)}.`,
      pl: `Część kosztuje w Action ${zl(item.action)} do 15 grudnia 2026, a potem ${zl(item.regular)}. Montaż, jako orientacja, to ${zl(item.labor)}.`,
      uk: `Річ в Action коштує ${zl(item.action)} до 15 грудня 2026, а далі ${zl(item.regular)}. Монтаж, як орієнтир, — ${zl(item.labor)}.`,
    };
  }
  if (item.alt) {
    return {
      en: `The smaller part is ${zl(item.action)} at Action. The larger is ${zl(item.alt.action)}. Fitting, as a guide, is ${zl(item.labor)} either way.`,
      pl: `Mniejsza część kosztuje w Action ${zl(item.action)}. Większa kosztuje ${zl(item.alt.action)}. Montaż, jako orientacja, to ${zl(item.labor)} w obu przypadkach.`,
      uk: `Менша річ в Action коштує ${zl(item.action)}. Більша коштує ${zl(item.alt.action)}. Монтаж, як орієнтир, — ${zl(item.labor)} в обох випадках.`,
    };
  }
  return {
    en: `The part is ${zl(item.action)} at Action. Fitting, as a guide, is ${zl(item.labor)}.`,
    pl: `Część kosztuje w Action ${zl(item.action)}. Montaż, jako orientacja, to ${zl(item.labor)}.`,
    uk: `Річ в Action коштує ${zl(item.action)}. Монтаж, як орієнтир, — ${zl(item.labor)}.`,
  };
}

export function internalPrice(item: Item): Copy {
  if (item.regular) {
    const promo = commission(item.action, item.labor);
    const later = commission(item.regular, item.labor);
    return {
      en: `Action ${zl(item.action)} until 15 December 2026. The price shown before that cut is ${zl(item.regular)}. Theoretical labor ${zl(item.labor)}. Your commission is ${zl(promo)} at ${zl(item.action)}, and ${zl(later)} at ${zl(item.regular)}.`,
      pl: `Action ${zl(item.action)} do 15 grudnia 2026. Cena podana przed tą obniżką to ${zl(item.regular)}. Teoretyczna robocizna ${zl(item.labor)}. Twoja prowizja to ${zl(promo)} przy ${zl(item.action)} i ${zl(later)} przy ${zl(item.regular)}.`,
      uk: `Action ${zl(item.action)} до 15 грудня 2026. Ціна, показана до цього зниження, — ${zl(item.regular)}. Теоретична робота ${zl(item.labor)}. Твоя комісія — ${zl(promo)} при ${zl(item.action)} і ${zl(later)} при ${zl(item.regular)}.`,
    };
  }
  if (item.alt) {
    const smaller = commission(item.action, item.labor);
    const larger = commission(item.alt.action, item.labor);
    return {
      en: `Action ${zl(item.action)} for the smaller, ${zl(item.alt.action)} for the larger. Theoretical labor ${zl(item.labor)} either way. Your commission is ${zl(smaller)} on the smaller, and ${zl(larger)} on the larger.`,
      pl: `Action ${zl(item.action)} za mniejszą, ${zl(item.alt.action)} za większą. Teoretyczna robocizna ${zl(item.labor)} w obu przypadkach. Twoja prowizja to ${zl(smaller)} przy mniejszej i ${zl(larger)} przy większej.`,
      uk: `Action ${zl(item.action)} за менший, ${zl(item.alt.action)} за більший. Теоретична робота ${zl(item.labor)} в обох випадках. Твоя комісія — ${zl(smaller)} за менший і ${zl(larger)} за більший.`,
    };
  }
  const cut = commission(item.action, item.labor);
  return {
    en: `Action ${zl(item.action)}. Theoretical labor ${zl(item.labor)}. Your commission is ${zl(cut)}.`,
    pl: `Action ${zl(item.action)}. Teoretyczna robocizna ${zl(item.labor)}. Twoja prowizja to ${zl(cut)}.`,
    uk: `Action ${zl(item.action)}. Теоретична робота ${zl(item.labor)}. Твоя комісія — ${zl(cut)}.`,
  };
}

export const groups: { id: Item["group"]; title: Copy }[] = [
  { id: "general", title: { en: "General", pl: "Ogólne", uk: "Загальне" } },
  { id: "living", title: { en: "Living room", pl: "Salon", uk: "Вітальня" } },
  { id: "kitchen", title: { en: "Kitchen", pl: "Kuchnia", uk: "Кухня" } },
  { id: "bedroom", title: { en: "Bedroom", pl: "Sypialnia", uk: "Спальня" } },
];

export const items: Item[] = [
  {
    group: "general",
    title: { en: "Smart plug", pl: "Inteligentna wtyczka", uk: "Розумна розетка" },
    body: {
      en: "It sits in a normal socket. A lamp, or anything else already plugged in, turns off from the phone when the client leaves. There is no new cable.",
      pl: "Wchodzi w zwykłe gniazdko. Lampa albo cokolwiek, co już jest włączone do prądu, gaśnie z telefonu, kiedy klient wychodzi. Nie ma nowego kabla.",
      uk: "Стає у звичайну розетку. Лампа або будь-що, що вже ввімкнене, вимикається з телефона, коли клієнт виходить. Нового кабелю немає.",
    },
    action: 19.99,
    regular: 29.9,
    labor: 50,
  },
  {
    group: "general",
    title: { en: "Heating", pl: "Ogrzewanie", uk: "Опалення" },
    body: {
      en: "This is the Action convector, 2000 W, not a valve on the radiator that is already in the room. The client turns it down from the phone.",
      pl: "To konwektor z Action, 2000 W, a nie zawór na kaloryferze, który już jest w pokoju. Klient ścisza go z telefonu.",
      uk: "Це конвектор з Action, 2000 Вт, а не вентиль на радіаторі, який уже стоїть у кімнаті. Клієнт зменшує його з телефона.",
    },
    action: 279.9,
    labor: 120,
  },
  {
    group: "living",
    title: { en: "Dimmer bulb", pl: "Żarówka ściemniana", uk: "Лампа з затемненням" },
    body: {
      en: "One E27 bulb, 7 W, 600 lm. The switch on the wall still works. From the phone the same bulb dims, from very warm to warm white.",
      pl: "Jedna żarówka E27, 7 W, 600 lm. Włącznik na ścianie dalej działa. Z telefonu ta sama żarówka się ściemnia, od bardzo ciepłej do ciepłej bieli.",
      uk: "Одна лампа E27, 7 Вт, 600 лм. Вимикач на стіні далі працює. З телефона та сама лампа тьмяніє, від дуже теплого до теплого білого.",
    },
    action: 34.99,
    labor: 80,
  },
  {
    group: "living",
    title: { en: "Evening scene", pl: "Scena wieczorna", uk: "Вечірня сцена" },
    body: {
      en: "Three E27 bulbs, colour and brightness from the app. One scene is the evening: the main light down, a lamp on. Guests still use the switch on the wall.",
      pl: "Trzy żarówki E27, kolor i jasność z aplikacji. Jedna scena to wieczór: światło główne w dół, lampa włączona. Goście dalej używają włącznika na ścianie.",
      uk: "Три лампи E27, колір і яскравість із застосунку. Одна сцена — вечір: основне світло вниз, лампа ввімкнена. Гості й далі користуються вимикачем на стіні.",
    },
    action: 54.99,
    labor: 120,
  },
  {
    group: "living",
    title: { en: "Ceiling light", pl: "Plafoniera", uk: "Стельовий світильник" },
    body: {
      en: "For when the renovation is already changing the ceiling point. The smaller one is 29 cm, 22 W, 1800 lm. The larger one is 35 cm, 1600 lm.",
      pl: "Na sytuację, kiedy remont i tak rusza punkt na suficie. Mniejsza ma 29 cm, 22 W, 1800 lm. Większa ma 35 cm, 1600 lm.",
      uk: "Для випадку, коли ремонт і так чіпає точку на стелі. Менший має 29 см, 22 Вт, 1800 лм. Більший має 35 см, 1600 лм.",
    },
    action: 34.96,
    alt: { action: 64.99, en: "larger", pl: "większa", uk: "більший" },
    labor: 200,
  },
  {
    group: "living",
    title: { en: "Wall panels", pl: "Panele na ścianę", uk: "Панелі на стіну" },
    body: {
      en: "Six panels, 12 cm each. For a wall you are already building or painting. They light from the app.",
      pl: "Sześć paneli, po 12 cm. Na ścianę, którą i tak budujesz albo malujesz. Świecą z aplikacji.",
      uk: "Шість панелей, по 12 см. На стіну, яку ти й так будуєш або фарбуєш. Світять із застосунку.",
    },
    action: 64.95,
    labor: 250,
  },
  {
    group: "kitchen",
    title: { en: "Short strip", pl: "Krótka taśma", uk: "Коротка стрічка" },
    body: {
      en: "Four pieces, 50 cm each, with a remote and the app. It goes under the cabinets, where the hands are.",
      pl: "Cztery odcinki po 50 cm, z pilotem i aplikacją. Idzie pod szafki, tam gdzie są ręce.",
      uk: "Чотири відрізки по 50 см, з пультом і застосунком. Іде під шафки, туди, де руки.",
    },
    action: 54.95,
    labor: 150,
  },
  {
    group: "kitchen",
    title: { en: "Long strip", pl: "Długa taśma", uk: "Довга стрічка" },
    body: {
      en: "Ten metres, RGB, 1400 lm. For a longer run along the cabinets, or behind the television if the cable is already going there.",
      pl: "Dziesięć metrów, RGB, 1400 lm. Na dłuższy odcinek wzdłuż szafek albo za telewizorem, jeśli kabel i tak tam idzie.",
      uk: "Десять метрів, RGB, 1400 лм. На довшу лінію вздовж шафок або за телевізором, якщо кабель і так туди йде.",
    },
    action: 89.99,
    labor: 180,
  },
  {
    group: "bedroom",
    title: { en: "Light from the bed", pl: "Światło z łóżka", uk: "Світло з ліжка" },
    body: {
      en: "The same dimmer bulb as the living room. It turns off from the bed, so the last trip is not back to the door. Set low, it is the light for getting up at night.",
      pl: "Ta sama ściemniana żarówka co w salonie. Gaśnie z łóżka, więc ostatni krok nie jest z powrotem do drzwi. Ustawiona nisko jest światłem na wstawanie w nocy.",
      uk: "Та сама лампа з затемненням, що у вітальні. Вимикається з ліжка, тож останній крок — не назад до дверей. Поставлена низько, вона світить, коли встаєш уночі.",
    },
    action: 34.99,
    labor: 80,
  },
  {
    group: "bedroom",
    title: { en: "Floor lamp", pl: "Lampa podłogowa", uk: "Торшер" },
    body: {
      en: "A floor lamp, 130 cm, 90 lm. It does not light the whole room. There is no wiring. It stands beside the bed and runs from the app.",
      pl: "Lampa podłogowa, 130 cm, 90 lm. Nie oświetla całego pokoju. Nie ma przewodów do ciągnięcia. Stoi przy łóżku i działa z aplikacji.",
      uk: "Торшер, 130 см, 90 лм. Не освітлює всю кімнату. Проводів тягнути не треба. Стоїть біля ліжка і працює із застосунку.",
    },
    action: 77.9,
    labor: 40,
  },
];

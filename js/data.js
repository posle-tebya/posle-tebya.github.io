/* ПОСЛЕ ТЕБЯ — данные коллекции. Все ароматы и цены — вымышленные. */
window.COLLECTIONS = {
  tishina: {
    id: "tishina", roman: "I", name: "Тишина", latin: "Silence",
    short: "Мускус, бумага, кедр",
    desc: "Ароматы, которые звучат на расстоянии дыхания. Второй кожа, бумага письма, тепло дерева.",
    bg: "#d9cdb9", ink: "#2a241b"
  },
  shelk: {
    id: "shelk", roman: "II", name: "Шёлк", latin: "Soie",
    short: "Ирис, роза, пудра",
    desc: "Пудровая нежность, оставленная на подушке. Ирис, роза, кашемир и чуть-чуть памяти.",
    bg: "#d8b9b4", ink: "#2a1c1b"
  },
  dym: {
    id: "dym", roman: "III", name: "Дым", latin: "Fumée",
    short: "Ладан, кожа, табак",
    desc: "След, который держится в воздухе после ухода. Уд, ладан, кожа и чёрная роза.",
    bg: "#a98b64", ink: "#1c150e"
  },
  sol: {
    id: "sol", roman: "IV", name: "Соль", latin: "Sel",
    short: "Бергамот, инжир, амбра",
    desc: "Кожа после моря. Бергамот, солёный ветер, инжир и тёплая амбра на закате.",
    bg: "#a6b5ae", ink: "#17201d"
  }
};

window.PRODUCTS = [
  {
    id: "apres-minuit", name: "Après Minuit", collection: "dym",
    tagline: "Уд, ладан и чёрная роза",
    photo: "assets/img/photos/apres-minuit.webp",
    photoPos: "50% 45%",
    photoAlt: "Тёмный флакон на шерсти",
    family: "Восточный · древесный",
    badge: "Бестселлер",
    notes: { top: ["Шафран", "Чёрный перец"], heart: ["Уд", "Чёрная роза"], base: ["Ладан", "Амбра", "Пачули"] },
    desc: "Аромат пустой комнаты, в которой ещё звучит чужой голос. Après Minuit раскрывается медленно: сухой шафран, дымный уд, роза, а к утру на коже остаётся тёплый ладан.",
    price50: 25000, price100: 38000, year: 2023,
    longevity: "10–14 часов", sillage: "Выраженный", intensity: "Глубокий",
    bottle: { shape: "classic", bg: "#2a1c12", glow: "#7a4218", glass: "#4a3524", juice: "#7a4218", cap: "#c8a76a", label: "#efe4cf", ink: "#2b2115" },
    mood: ["vecher", "teplo", "dym"]
  },
  {
    id: "noir-absolu", name: "Noir Absolu", collection: "dym",
    tagline: "Кожа, табак и ваниль",
    photo: "assets/img/photos/noir-absolu.webp",
    photoPos: "55% 50%",
    photoAlt: "Янтарный флакон на тёмном дереве",
    family: "Кожаный · пряный",
    badge: "Лимитировано · 300",
    notes: { top: ["Коньяк", "Кардамон"], heart: ["Кожа", "Табак"], base: ["Ваниль", "Тонка", "Бензоин"] },
    desc: "Тёмный, густой, почти осязаемый. Коньяк и кардамон вспыхивают на входе, затем появляется кожа, табак и сладкая ваниль — след, который не хочется отпускать.",
    price50: 27500, price100: 42000, year: 2024,
    longevity: "12–16 часов", sillage: "Выраженный", intensity: "Громкий",
    bottle: { shape: "tall", bg: "#1b1512", glow: "#5a2d12", glass: "#2a211c", juice: "#5a2d12", cap: "#c8a76a", label: "#e9dcc3", ink: "#2b2115" },
    mood: ["vecher", "teplo", "dym"]
  },
  {
    id: "eclipse", name: "Éclipse", collection: "dym",
    tagline: "Шафран, уд и дым",
    photo: "assets/img/photos/eclipse.webp",
    photoPos: "62% 50%",
    photoAlt: "Янтарный флакон на светлом фоне",
    family: "Древесный · дымный",
    badge: "Новинка",
    notes: { top: ["Шафран", "Бергамот"], heart: ["Уд", "Дым"], base: ["Ладан", "Ветивер", "Амбра"] },
    desc: "Мгновение, когда свет уходит и воздух становится плотным. Шафран, уд и дым сплетаются в аромат, похожий на чёрный шёлк — гладкий снаружи, тёмный внутри.",
    price50: 30000, price100: 46000, year: 2026,
    longevity: "12–15 часов", sillage: "Выраженный", intensity: "Глубокий",
    bottle: { shape: "faceted", bg: "#211823", glow: "#4a2233", glass: "#322a3a", juice: "#4a2233", cap: "#b3925c", label: "#e8ddcb", ink: "#2a2030" },
    mood: ["vecher", "dym", "holod"]
  },
  {
    id: "fleur-de-cendre", name: "Fleur de Cendre", collection: "dym",
    tagline: "Пепельная роза и ладан",
    photo: "assets/img/photos/fleur-de-cendre.webp",
    photoPos: "30% 55%",
    photoAlt: "Флакон и сухая роза",
    family: "Цветочный · дымный",
    badge: "",
    notes: { top: ["Роза", "Розовый перец"], heart: ["Ладан", "Пепел"], base: ["Пачули", "Амбра", "Мускус"] },
    desc: "Роза, пережившая пожар. Сначала — влажный лепесток и перец, затем — холодный ладан и пепел. Красивый и немного опасный аромат для тех, кто не боится тишины.",
    price50: 23000, price100: 35000, year: 2022,
    longevity: "8–12 часов", sillage: "Умеренный", intensity: "Глубокий",
    bottle: { shape: "round", bg: "#2b2423", glow: "#7d4a4a", glass: "#4a3a38", juice: "#7d4a4a", cap: "#b9a07a", label: "#ede2d0", ink: "#2b211f" },
    mood: ["vecher", "dym", "holod"]
  },
  {
    id: "silk-no-2", name: "Silk No. 2", collection: "shelk",
    tagline: "Ирис, пудра и кашемир",
    photo: "assets/img/photos/silk-no-2.webp",
    photoPos: "50% 50%",
    photoAlt: "Розовый флакон на светлом фоне",
    family: "Пудровый · цветочный",
    badge: "Выбор дома",
    notes: { top: ["Ирис", "Мандарин"], heart: ["Пудра", "Пион"], base: ["Кашемировое дерево", "Мускус"] },
    desc: "Прикосновение шёлка к тёплой коже. Прозрачный ирис, мягкая пудра, пион — аромат, который не кричит, но остаётся на воротнике и на памяти.",
    price50: 19000, price100: 29000, year: 2021,
    longevity: "8–10 часов", sillage: "Интимный", intensity: "Тихий",
    bottle: { shape: "classic", bg: "#2b2320", glow: "#c69a8a", glass: "#5a4b46", juice: "#c69a8a", cap: "#c8a76a", label: "#f2e7d6", ink: "#2b211d" },
    mood: ["den", "nezhno", "tsvety"]
  },
  {
    id: "velours", name: "Velours", collection: "shelk",
    tagline: "Замша, миндаль и ваниль",
    photo: "assets/img/photos/velours.webp",
    photoPos: "50% 50%",
    photoAlt: "Золотая крышка флакона крупным планом",
    family: "Замшевый · гурманский",
    badge: "",
    notes: { top: ["Миндаль", "Бергамот"], heart: ["Замша", "Гелиотроп"], base: ["Ваниль", "Бензоин", "Тонка"] },
    desc: "Тёплый бархат на запястье. Миндаль и замша, мягкая ваниль без приторности — аромат вечернего платья и близкого расстояния.",
    price50: 20500, price100: 31000, year: 2023,
    longevity: "10–12 часов", sillage: "Умеренный", intensity: "Тёплый",
    bottle: { shape: "round", bg: "#2a2124", glow: "#8a5a5e", glass: "#4a3a40", juice: "#8a5a5e", cap: "#c8a76a", label: "#efe3d2", ink: "#2b2024" },
    mood: ["vecher", "teplo", "nezhno"]
  },
  {
    id: "rose-nue", name: "Rose Nue", collection: "shelk",
    tagline: "Роза, пион и белый мускус",
    photo: "assets/img/photos/rose-nue.webp",
    photoPos: "50% 62%",
    photoAlt: "Розовый флакон среди белых цветов",
    family: "Цветочный · мускусный",
    badge: "",
    notes: { top: ["Розовый перец", "Личи"], heart: ["Роза", "Пион"], base: ["Белый мускус", "Пачули"] },
    desc: "Роза без пафоса: влажная, прозрачная, почти шёпот. Розовый перец и личи добавляют искру, белый мускус делает аромат похожим на кожу.",
    price50: 18500, price100: 28000, year: 2024,
    longevity: "7–9 часов", sillage: "Интимный", intensity: "Тихий",
    bottle: { shape: "tall", bg: "#2c1f20", glow: "#c97f7a", glass: "#5a4642", juice: "#c97f7a", cap: "#c8a76a", label: "#f4e8d8", ink: "#2b1e1e" },
    mood: ["den", "nezhno", "tsvety"]
  },
  {
    id: "chambre-vide", name: "Chambre Vide", collection: "tishina",
    tagline: "Бумага, мускус и кедр",
    photo: "assets/img/photos/chambre-vide.webp",
    photoPos: "50% 50%",
    photoAlt: "Прозрачный флакон на белом фоне",
    family: "Мускусный · древесный",
    badge: "",
    notes: { top: ["Чёрный перец", "Бергамот"], heart: ["Бумага", "Ирис"], base: ["Белый мускус", "Кедр"] },
    desc: "Тишина, в которой слышно дыхание. Сухая бумага, ирис и белый мускус — аромат свежего письма и пустой комнаты, где только что закрылась дверь.",
    price50: 16000, price100: 24500, year: 2020,
    longevity: "6–8 часов", sillage: "Интимный", intensity: "Тихий",
    bottle: { shape: "tall", bg: "#24221e", glow: "#b9a07a", glass: "#4a4640", juice: "#b9a07a", cap: "#1c1915", label: "#f0e7d8", ink: "#2b261c" },
    mood: ["den", "holod", "tishina"]
  },
  {
    id: "musc-blanc", name: "Musc Blanc", collection: "tishina",
    tagline: "Белый мускус и хлопок",
    photo: "assets/img/photos/musc-blanc.webp",
    photoPos: "28% 50%",
    photoAlt: "Белый флакон на сером фоне",
    family: "Мускусный · пудровый",
    badge: "",
    notes: { top: ["Хлопок", "Груша"], heart: ["Ирис", "Фиалка"], base: ["Белый мускус", "Кашемир"] },
    desc: "Второй кожей. Мягкий хлопок, чуть пудровый ирис и тёплый мускус — аромат, который почти не заметен на вас, но остаётся в объятиях.",
    price50: 17500, price100: 26000, year: 2022,
    longevity: "7–9 часов", sillage: "Интимный", intensity: "Тихий",
    bottle: { shape: "round", bg: "#25231f", glow: "#e2d3b8", glass: "#6a655c", juice: "#e2d3b8", cap: "#c9c2b4", label: "#f6ede0", ink: "#2b2720" },
    mood: ["den", "nezhno", "tishina"]
  },
  {
    id: "peau-de-papier", name: "Peau de Papier", collection: "tishina",
    tagline: "Пергамент, миндаль и сандал",
    photo: "assets/img/photos/peau-de-papier.webp",
    photoPos: "50% 55%",
    photoAlt: "Флакон и сухие цветы на ткани",
    family: "Тёплый · древесный",
    badge: "",
    notes: { top: ["Миндаль", "Кардамон"], heart: ["Пергамент", "Гелиотроп"], base: ["Сандал", "Тонка", "Мускус"] },
    desc: "Письмо, которое не отправили. Миндаль и пергамент, гелиотроп и сандал — аромат старой библиотеки, где время идёт медленнее.",
    price50: 15500, price100: 23500, year: 2021,
    longevity: "8–10 часов", sillage: "Умеренный", intensity: "Тёплый",
    bottle: { shape: "classic", bg: "#2a241c", glow: "#a87a42", glass: "#5a4e3c", juice: "#a87a42", cap: "#6b4a2a", label: "#f0e4cf", ink: "#2b2418" },
    mood: ["den", "teplo", "tishina"]
  },
  {
    id: "sillage", name: "Sillage", collection: "sol",
    tagline: "Бергамот, соль и амбра",
    photo: "assets/img/photos/sillage.webp",
    photoPos: "50% 55%",
    photoAlt: "Голубой флакон и морские звёзды",
    family: "Цитрусовый · амбровый",
    badge: "",
    notes: { top: ["Бергамот", "Лист инжира"], heart: ["Морская соль", "Жасмин"], base: ["Амбра", "Мускус", "Кедр"] },
    desc: "Воздух после моря. Бергамот и солёный ветер, жасмин и тёплая амбра — аромат открытой кожи и белой рубашки, которую треплет ветер.",
    price50: 18000, price100: 27000, year: 2025,
    longevity: "8–10 часов", sillage: "Умеренный", intensity: "Свежий",
    bottle: { shape: "classic", bg: "#1d2422", glow: "#9db8a8", glass: "#4a5550", juice: "#9db8a8", cap: "#c9c2b4", label: "#eef0e8", ink: "#1f2723" },
    mood: ["den", "holod", "more"]
  },
  {
    id: "sel-de-peau", name: "Sel de Peau", collection: "sol",
    tagline: "Инжир, соль и сандал",
    photo: "assets/img/photos/sel-de-peau.webp",
    photoPos: "60% 50%",
    photoAlt: "Флакон на сером камне",
    family: "Солёный · древесный",
    badge: "",
    notes: { top: ["Инжир", "Мандарин"], heart: ["Морская соль", "Ирис"], base: ["Сандал", "Амбра", "Ваниль"] },
    desc: "Кожа, высохшая на солнце. Сладкий инжир, соль и сандал — аромат летнего вечера, когда море уже отпустило, а тепло ещё осталось.",
    price50: 17500, price100: 26500, year: 2024,
    longevity: "7–9 часов", sillage: "Интимный", intensity: "Тёплый",
    bottle: { shape: "round", bg: "#26231d", glow: "#c9a56a", glass: "#565044", juice: "#c9a56a", cap: "#7a5a3a", label: "#f2e8d4", ink: "#2b2418" },
    mood: ["den", "teplo", "more"]
  }
];

window.SAMPLE_PRICE = 1500;

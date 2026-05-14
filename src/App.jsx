import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const LANGUAGES = [
  { id: "ru", label: "RU", htmlLang: "ru" },
  { id: "uz", label: "UZ", htmlLang: "uz" },
];

const NAV_ITEMS = [
  { id: "services", labels: { ru: "Услуги", uz: "Xizmatlar" } },
  { id: "about", labels: { ru: "О клинике", uz: "Klinika haqida" } },
  { id: "doctors", labels: { ru: "Врачи", uz: "Shifokorlar" } },
  { id: "prices", labels: { ru: "Цены", uz: "Narxlar" } },
  { id: "reviews", labels: { ru: "Отзывы", uz: "Sharhlar" } },
  { id: "contact", labels: { ru: "Контакты", uz: "Aloqa" } },
];

const COPY = {
  ru: {
    cta: "Записаться",
    heroBadge: "Стоматология с 2010 года",
    heroTitle: "Спокойная стоматология для уверенной улыбки",
    heroText:
      "Лечение, имплантация, ортодонтия и эстетическая стоматология в Ташкенте. Без лишней спешки, с понятным планом лечения и вниманием к деталям.",
    heroPrimary: "Записаться на прием",
    heroSecondary: "Посмотреть услуги",
    trusted: "Нам доверяют",
    years: "лет практики",
    patients: "пациентов",
    rating: "рейтинг",
    servicesTag: "Направления",
    servicesTitle: "Все ключевые услуги в одной клинике",
    servicesText:
      "От профилактики до сложной реабилитации. Перед началом лечения врач объясняет этапы, сроки и стоимость.",
    details: "Подробнее",
    aboutTag: "Подход",
    aboutTitle: "Мы лечим не только зубы, а весь пациентский опыт",
    aboutText:
      "В drAbduv важны точная диагностика, бережная коммуникация и чистый результат. Команда работает по современным протоколам и сохраняет для пациента понятный маршрут лечения.",
    doctorsTag: "Команда",
    doctorsTitle: "Врачи с узкой специализацией",
    doctorsText:
      "Каждый специалист отвечает за свое направление, поэтому пациент получает план без случайных решений.",
    pricesTag: "Стоимость",
    pricesTitle: "Прозрачные цены",
    pricesText:
      "Цены ориентировочные. Финальная смета формируется после диагностики и согласования плана лечения.",
    serviceHeader: "Услуга",
    durationHeader: "Время",
    priceHeader: "Цена",
    priceNote:
      "Консультация включает осмотр и рекомендации. Снимки и дополнительные процедуры оплачиваются отдельно.",
    reviewsTag: "Отзывы",
    reviewsTitle: "Что говорят пациенты",
    reviewsText:
      "Мы оставили отзывы короткими и живыми, чтобы сайт было легко просматривать на телефоне.",
    contactTag: "Запись",
    contactTitle: "Подберем удобное время",
    contactText:
      "Оставьте заявку, и администратор свяжется с вами для подтверждения даты и врача.",
    formTitle: "Онлайн-запись",
    name: "Имя",
    namePlaceholder: "Как к вам обращаться",
    phone: "Телефон",
    phonePlaceholder: "+998 90 000 00 00",
    service: "Услуга",
    chooseService: "Выберите услугу",
    date: "Дата",
    message: "Комментарий",
    messagePlaceholder: "Например: болит зуб, нужна консультация по имплантам",
    submit: "Отправить заявку",
    successTitle: "Заявка принята",
    successText: "Мы свяжемся с вами в ближайшее рабочее время.",
    addressLabel: "Адрес",
    address: "Ташкент, ул. Шахрисабз, 18",
    scheduleLabel: "График",
    schedule: "Пн-Сб, 09:00-20:00",
    phoneLabel: "Телефон",
    phoneValue: "+998 90 000 00 00",
    footerText:
      "Современная стоматология в Ташкенте: диагностика, лечение, имплантация, ортодонтия и эстетика.",
    footerNav: "Навигация",
    footerServices: "Услуги",
    footerContact: "Связь",
    footerSocials: "Мы онлайн",
    copyright: "© 2026 drAbduv. Все права защищены.",
  },
  uz: {
    cta: "Qabulga yoziling",
    heroBadge: "2010 yildan beri faoliyat yuritamiz",
    heroTitle: "Ishonchli tabassum uchun xotirjam stomatologiya",
    heroText:
      "Toshkentda terapevtik davolash, implantatsiya, ortodontiya va estetik stomatologiya. Aniq reja, tushunarli narxlar va e'tiborli yondashuv.",
    heroPrimary: "Qabulga yoziling",
    heroSecondary: "Xizmatlarni ko'rish",
    trusted: "Bizga ishonishadi",
    years: "yil tajriba",
    patients: "bemor",
    rating: "reyting",
    servicesTag: "Yo'nalishlar",
    servicesTitle: "Barcha asosiy xizmatlar bir klinikada",
    servicesText:
      "Profilaktikadan murakkab reabilitatsiyagacha. Davolash boshlanishidan oldin shifokor bosqichlar, muddatlar va narxni tushuntiradi.",
    details: "Batafsil",
    aboutTag: "Yondashuv",
    aboutTitle: "Biz faqat tishlarni emas, bemorning qulayligini ham o'ylaymiz",
    aboutText:
      "drAbduv klinikasida aniq diagnostika, ehtiyotkor muloqot va sifatli natija muhim. Jamoa zamonaviy protokollar asosida ishlaydi va bemor uchun davolash jarayonini tushunarli qiladi.",
    doctorsTag: "Jamoa",
    doctorsTitle: "Har yo'nalish bo'yicha mutaxassis shifokorlar",
    doctorsText:
      "Har bir mutaxassis o'z yo'nalishi uchun javob beradi, shuning uchun davolash rejasi aniq bo'ladi.",
    pricesTag: "Narxlar",
    pricesTitle: "Shaffof narxlar",
    pricesText:
      "Narxlar taxminiy ko'rsatilgan. Yakuniy smeta diagnostika va davolash rejasi tasdiqlangandan keyin tuziladi.",
    serviceHeader: "Xizmat",
    durationHeader: "Vaqt",
    priceHeader: "Narx",
    priceNote:
      "Konsultatsiyaga ko'rik va tavsiyalar kiradi. Rentgen suratlari va qo'shimcha muolajalar alohida to'lanadi.",
    reviewsTag: "Sharhlar",
    reviewsTitle: "Bemorlar fikri",
    reviewsText:
      "Sayt telefonda ham qulay o'qilishi uchun sharhlar qisqa va tabiiy qoldirildi.",
    contactTag: "Yozilish",
    contactTitle: "Sizga qulay vaqtni topamiz",
    contactText:
      "Ariza qoldiring, administrator sana va shifokorni tasdiqlash uchun siz bilan bog'lanadi.",
    formTitle: "Onlayn yozilish",
    name: "Ism",
    namePlaceholder: "Sizga qanday murojaat qilaylik",
    phone: "Telefon",
    phonePlaceholder: "+998 90 000 00 00",
    service: "Xizmat",
    chooseService: "Xizmat turini tanlang",
    date: "Sana",
    message: "Izoh",
    messagePlaceholder: "Masalan: tishim og'riyapti, implant bo'yicha maslahat kerak",
    submit: "Ariza yuborish",
    successTitle: "Ariza qabul qilindi",
    successText: "Tez orada ish vaqtida siz bilan bog'lanamiz.",
    addressLabel: "Manzil",
    address: "Toshkent, Shahrisabz ko'chasi, 18",
    scheduleLabel: "Ish vaqti",
    schedule: "Du-Sha, 09:00-20:00",
    phoneLabel: "Telefon",
    phoneValue: "+998 90 000 00 00",
    footerText:
      "Toshkentdagi zamonaviy stomatologiya: diagnostika, davolash, implantatsiya, ortodontiya va estetik xizmatlar.",
    footerNav: "Navigatsiya",
    footerServices: "Xizmatlar",
    footerContact: "Aloqa",
    footerSocials: "Biz onlaynmiz",
    copyright: "(c) 2026 drAbduv. Barcha huquqlar himoyalangan.",
  },
};

const SERVICES = [
  {
    id: "therapy",
    icon: "M18 9.2c0 4.6-2.2 6.6-3.3 10.4-.5 1.6-.9 3-2 3s-1.5-1.6-2-3.2C10.1 17.5 9.2 16 8 16s-2.1 1.5-2.7 3.4c-.5 1.6-.9 3.2-2 3.2s-1.5-1.4-2-3C.2 15.8-2 13.8-2 9.2-2 4.6 1.2 2 5.2 2c1.2 0 2.1.3 2.8.7.7-.4 1.6-.7 2.8-.7 4 0 7.2 2.6 7.2 7.2Z",
    title: { ru: "Лечение зубов", uz: "Tishlarni davolash" },
    text: {
      ru: "Кариес, пульпит, реставрации и лечение каналов под увеличением.",
      uz: "Karies, pulpit, restavratsiya va kanallarni optik kattalashtirish ostida davolash.",
    },
  },
  {
    id: "implant",
    icon: "M12 2v20M8 6h8M7 10h10M9 14h6M10 18h4",
    title: { ru: "Имплантация", uz: "Implantatsiya" },
    text: {
      ru: "Планирование по снимкам, установка имплантов и постоянные коронки.",
      uz: "Suratlar asosida rejalashtirish, implant o'rnatish va doimiy koronka tayyorlash.",
    },
  },
  {
    id: "ortho",
    icon: "M4 8c4 3 12 3 16 0M4 16c4-3 12-3 16 0M7 7v10M12 6v12M17 7v10",
    title: { ru: "Ортодонтия", uz: "Ortodontiya" },
    text: {
      ru: "Брекеты, элайнеры и контроль прикуса для детей и взрослых.",
      uz: "Breket, elayner hamda bolalar va kattalar uchun tishlam nazorati.",
    },
  },
  {
    id: "aesthetic",
    icon: "M12 3l2.4 5.4L20 11l-5.6 2.6L12 19l-2.4-5.4L4 11l5.6-2.6L12 3Z",
    title: { ru: "Эстетика", uz: "Estetika" },
    text: {
      ru: "Виниры, отбеливание и аккуратное восстановление формы зубов.",
      uz: "Vinirlar, oqartirish va tish shaklini ehtiyotkorlik bilan tiklash.",
    },
  },
  {
    id: "kids",
    icon: "M12 21s7-4.4 7-10a7 7 0 1 0-14 0c0 5.6 7 10 7 10ZM9 10h.01M15 10h.01M9 14c1.5 1.2 4.5 1.2 6 0",
    title: { ru: "Детская стоматология", uz: "Bolalar stomatologiyasi" },
    text: {
      ru: "Мягкая адаптация, профилактика и лечение без давления на ребенка.",
      uz: "Yumshoq moslashtirish, profilaktika va bolaga bosim o'tkazmasdan davolash.",
    },
  },
  {
    id: "hygiene",
    icon: "M5 19c4-8 10-8 14 0M7 16c3-4 7-4 10 0M9 13c2-2 4-2 6 0M12 4v5",
    title: { ru: "Профгигиена", uz: "Professional gigiyena" },
    text: {
      ru: "AirFlow, ультразвук, полировка и персональные рекомендации.",
      uz: "AirFlow, ultratovush, polishing va individual tavsiyalar.",
    },
  },
  {
    id: "prosthetics",
    icon: "M5 9c2-2.8 4.5-4 7-4s5 1.2 7 4M5 15c2 2.8 4.5 4 7 4s5-1.2 7-4M7 10.5h10M7 13.5h10M10 6v12M14 6v12",
    title: { ru: "Протезирование", uz: "Protezlash" },
    text: {
      ru: "Коронки, вкладки, накладки и протезы с участием зубного техника.",
      uz: "Tish texnigi ishtirokida koronka, vkladka, nakladka va protezlar.",
    },
  },
];

const ADVANTAGES = [
  {
    title: { ru: "Диагностика до лечения", uz: "Davolashdan oldin diagnostika" },
    text: {
      ru: "План строится на осмотре, снимках и понятных медицинских показаниях.",
      uz: "Reja ko'rik, suratlar va aniq tibbiy ko'rsatmalar asosida tuziladi.",
    },
  },
  {
    title: { ru: "Бережное обезболивание", uz: "Ehtiyotkor og'riqsizlantirish" },
    text: {
      ru: "Объясняем каждый этап и подбираем комфортный режим лечения.",
      uz: "Har bir bosqichni tushuntiramiz va qulay davolash rejimini tanlaymiz.",
    },
  },
  {
    title: { ru: "Прозрачная смета", uz: "Shaffof hisob-kitob" },
    text: {
      ru: "Вы заранее понимаете, что будет сделано и сколько это стоит.",
      uz: "Nima qilinishi va qancha turishini oldindan tushunasiz.",
    },
  },
];

const DOCTORS = [
  {
    initials: "AA",
    name: { ru: "Абдулла Абдувалиев", uz: "Abdulla Abduvaliyev" },
    role: { ru: "Имплантолог, хирург", uz: "Implantolog, jarroh" },
    exp: { ru: "15 лет опыта", uz: "15 yil tajriba" },
  },
  {
    initials: "MK",
    name: { ru: "Мадина Каримова", uz: "Madina Karimova" },
    role: { ru: "Ортодонт", uz: "Ortodont" },
    exp: { ru: "11 лет опыта", uz: "11 yil tajriba" },
  },
  {
    initials: "ZR",
    name: { ru: "Зилола Рахимова", uz: "Zilola Rahimova" },
    role: { ru: "Детский стоматолог", uz: "Bolalar stomatologi" },
    exp: { ru: "9 лет опыта", uz: "9 yil tajriba" },
  },
  {
    initials: "FS",
    name: { ru: "Фаррух Саидов", uz: "Farrux Saidov" },
    role: { ru: "Зубной техник", uz: "Tish texnigi" },
    exp: { ru: "10 лет опыта", uz: "10 yil tajriba" },
  },
];

const PRICE_CATEGORIES = [
  { id: "diagnostics", label: { ru: "Диагностика", uz: "Diagnostika" } },
  { id: "treatment", label: { ru: "Лечение", uz: "Davolash" } },
  { id: "implant", label: { ru: "Имплантация", uz: "Implantatsiya" } },
  { id: "aesthetic", label: { ru: "Эстетика", uz: "Estetika" } },
  { id: "prosthetics", label: { ru: "Протезирование", uz: "Protezlash" } },
];

const PRICES = {
  diagnostics: [
    {
      id: "consult",
      title: { ru: "Первичная консультация", uz: "Birlamchi konsultatsiya" },
      duration: { ru: "30 мин", uz: "30 daq" },
      price: { ru: "от 80 000 сум", uz: "80 000 so'mdan" },
    },
    {
      id: "plan",
      title: { ru: "План лечения", uz: "Davolash rejasi" },
      duration: { ru: "45 мин", uz: "45 daq" },
      price: { ru: "от 150 000 сум", uz: "150 000 so'mdan" },
    },
    {
      id: "xray",
      title: { ru: "Прицельный снимок", uz: "Maqsadli rentgen" },
      duration: { ru: "10 мин", uz: "10 daq" },
      price: { ru: "от 60 000 сум", uz: "60 000 so'mdan" },
    },
  ],
  treatment: [
    {
      id: "caries",
      title: { ru: "Лечение кариеса", uz: "Kariesni davolash" },
      duration: { ru: "60 мин", uz: "60 daq" },
      price: { ru: "от 350 000 сум", uz: "350 000 so'mdan" },
    },
    {
      id: "canal",
      title: { ru: "Лечение каналов", uz: "Kanallarni davolash" },
      duration: { ru: "90 мин", uz: "90 daq" },
      price: { ru: "от 650 000 сум", uz: "650 000 so'mdan" },
    },
    {
      id: "hygiene",
      title: { ru: "Профессиональная гигиена", uz: "Professional gigiyena" },
      duration: { ru: "50 мин", uz: "50 daq" },
      price: { ru: "от 420 000 сум", uz: "420 000 so'mdan" },
    },
  ],
  implant: [
    {
      id: "implant-setup",
      title: { ru: "Установка импланта", uz: "Implant o'rnatish" },
      duration: { ru: "60 мин", uz: "60 daq" },
      price: { ru: "от 4 900 000 сум", uz: "4 900 000 so'mdan" },
    },
    {
      id: "crown",
      title: { ru: "Коронка на импланте", uz: "Implant ustiga koronka" },
      duration: { ru: "2 визита", uz: "2 tashrif" },
      price: { ru: "от 2 600 000 сум", uz: "2 600 000 so'mdan" },
    },
    {
      id: "bone",
      title: { ru: "Костная пластика", uz: "Suyak plastika operatsiyasi" },
      duration: { ru: "инд.", uz: "ind." },
      price: { ru: "после осмотра", uz: "ko'rikdan so'ng" },
    },
  ],
  aesthetic: [
    {
      id: "whitening",
      title: { ru: "Кабинетное отбеливание", uz: "Klinik sharoitda oqartirish" },
      duration: { ru: "75 мин", uz: "75 daq" },
      price: { ru: "от 1 200 000 сум", uz: "1 200 000 so'mdan" },
    },
    {
      id: "veneer",
      title: { ru: "Керамический винир", uz: "Keramik vinir" },
      duration: { ru: "2 визита", uz: "2 tashrif" },
      price: { ru: "от 3 200 000 сум", uz: "3 200 000 so'mdan" },
    },
    {
      id: "restoration",
      title: { ru: "Эстетическая реставрация", uz: "Estetik restavratsiya" },
      duration: { ru: "60 мин", uz: "60 daq" },
      price: { ru: "от 500 000 сум", uz: "500 000 so'mdan" },
    },
  ],
  prosthetics: [
    {
      id: "zirconia-crown",
      title: { ru: "Циркониевая коронка", uz: "Sirkoniy koronka" },
      duration: { ru: "2-3 визита", uz: "2-3 tashrif" },
      price: { ru: "от 2 400 000 сум", uz: "2 400 000 so'mdan" },
    },
    {
      id: "ceramic-inlay",
      title: { ru: "Керамическая вкладка", uz: "Keramik vkladka" },
      duration: { ru: "2 визита", uz: "2 tashrif" },
      price: { ru: "от 1 800 000 сум", uz: "1 800 000 so'mdan" },
    },
    {
      id: "temporary-crown",
      title: { ru: "Временная коронка", uz: "Vaqtinchalik koronka" },
      duration: { ru: "1 визит", uz: "1 tashrif" },
      price: { ru: "от 350 000 сум", uz: "350 000 so'mdan" },
    },
    {
      id: "removable-denture",
      title: { ru: "Съемный протез", uz: "Olinadigan protez" },
      duration: { ru: "инд.", uz: "ind." },
      price: { ru: "от 3 500 000 сум", uz: "3 500 000 so'mdan" },
    },
  ],
};

const REVIEWS = [
  {
    name: { ru: "Малика Т.", uz: "Malika T." },
    date: { ru: "Апрель 2026", uz: "Aprel 2026" },
    text: {
      ru: "Очень спокойно объяснили план лечения. Боялась анестезии, но все прошло мягко и без боли.",
      uz: "Davolash rejasini juda xotirjam tushuntirishdi. Anesteziyadan qo'rqqandim, lekin hammasi og'riqsiz o'tdi.",
    },
  },
  {
    name: { ru: "Сарвар И.", uz: "Sarvar I." },
    date: { ru: "Март 2026", uz: "Mart 2026" },
    text: {
      ru: "Ставил имплант. Все этапы расписали заранее, по цене не было неприятных сюрпризов.",
      uz: "Implant qo'ydirdim. Bosqichlar oldindan tushuntirildi, narxda kutilmagan holat bo'lmadi.",
    },
  },
  {
    name: { ru: "Дилноза К.", uz: "Dilnoza K." },
    date: { ru: "Февраль 2026", uz: "Fevral 2026" },
    text: {
      ru: "Привела ребенка на первый прием. Доктор нашла контакт за пару минут, теперь идем без слез.",
      uz: "Bolamni birinchi qabulga olib keldim. Shifokor tezda til topishdi, endi yig'isiz boramiz.",
    },
  },
];

const CONTACTS = [
  {
    id: "address",
    labelKey: "addressLabel",
    valueKey: "address",
    icon: "M12 21s7-4.8 7-11a7 7 0 1 0-14 0c0 6.2 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  },
  {
    id: "schedule",
    labelKey: "scheduleLabel",
    valueKey: "schedule",
    icon: "M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  },
  {
    id: "phone",
    labelKey: "phoneLabel",
    valueKey: "phoneValue",
    icon: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  },
];

const SOCIAL_LINKS = [
  {
    id: "instagram",
    label: "Instagram",
    value: "@drabduv",
    href: "https://instagram.com/drabduv",
    icon:
      "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 6.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4Zm5.2-1.1h.01",
  },
  {
    id: "telegram",
    label: "Telegram",
    value: "@drabduv_clinic",
    href: "https://t.me/drabduv_clinic",
    icon: "M22 3 2 10.5l6.8 2.2L18 6.8l-7.2 8.5-.3 5.7 3.4-4 4.7 3.6L22 3Z",
  },
  {
    id: "website",
    label: "Website",
    value: "drabduv.uz",
    href: "https://drabduv.uz",
    icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c2.5 2.7 4 6.1 4 10s-1.5 7.3-4 10c-2.5-2.7-4-6.1-4-10s1.5-7.3 4-10Z",
  },
];

function Icon({ path, size = 22 }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
      <path d={path} />
    </svg>
  );
}

function useLanguage() {
  const [language, setLanguage] = useState(() => {
    const saved = window.localStorage.getItem("drabduv-language");
    return LANGUAGES.some((item) => item.id === saved) ? saved : "ru";
  });

  useEffect(() => {
    const htmlLang = LANGUAGES.find((item) => item.id === language)?.htmlLang || "ru";
    document.documentElement.lang = htmlLang;
    window.localStorage.setItem("drabduv-language", language);
  }, [language]);

  return [language, setLanguage];
}

function Header({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const text = COPY[language];

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-lock", menuOpen);
    return () => document.body.classList.remove("menu-lock");
  }, [menuOpen]);

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${compact ? "is-compact" : ""}`}>
      <a className="brand" href="#hero" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">dA</span>
        <span>
          dr<span>Abduv</span>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.labels[language]}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <LanguageSwitch language={language} onChange={changeLanguage} />
        <a className="header-cta" href="#contact">
          {text.cta}
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-panel ${menuOpen ? "is-open" : ""}`}>
        <div className="mobile-languages">
          <LanguageSwitch language={language} onChange={changeLanguage} />
        </div>
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
            {item.labels[language]}
          </a>
        ))}
        <a className="mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>
          {text.cta}
        </a>
      </div>
    </header>
  );
}

function LanguageSwitch({ language, onChange }) {
  return (
    <div className="language-switch" aria-label="Language switcher">
      {LANGUAGES.map((item) => (
        <button
          key={item.id}
          type="button"
          className={language === item.id ? "is-active" : ""}
          aria-pressed={language === item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function Hero({ language }) {
  const text = COPY[language];

  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <p className="eyebrow">{text.heroBadge}</p>
        <h1>{text.heroTitle}</h1>
        <p className="hero-text">{text.heroText}</p>
        <div className="hero-actions">
          <a className="button primary" href="#contact">
            <span>+</span>
            {text.heroPrimary}
          </a>
          <a className="button ghost" href="#services">
            {text.heroSecondary}
          </a>
        </div>
        <dl className="hero-stats" aria-label={text.trusted}>
          <div>
            <dt>16</dt>
            <dd>{text.years}</dd>
          </div>
          <div>
            <dt>3 200+</dt>
            <dd>{text.patients}</dd>
          </div>
          <div>
            <dt>4.9</dt>
            <dd>{text.rating}</dd>
          </div>
        </dl>
      </div>

      <div className="hero-visual" aria-label="Modern dental clinic">
        <div className="hero-card">
          <span>{language === "ru" ? "Сегодня" : "Bugun"}</span>
          <strong>7</strong>
          <small>{language === "ru" ? "свободных окон" : "bo'sh vaqt"}</small>
        </div>
      </div>
    </section>
  );
}

function Services({ language }) {
  const text = COPY[language];

  return (
    <section className="section soft" id="services">
      <SectionIntro tag={text.servicesTag} title={text.servicesTitle} body={text.servicesText} />
      <div className="service-grid">
        {SERVICES.map((service) => (
          <article className="service-card" key={service.id}>
            <span className="icon-box">
              <Icon path={service.icon} />
            </span>
            <h3>{service.title[language]}</h3>
            <p>{service.text[language]}</p>
            <a href="#contact">{text.details}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function About({ language }) {
  const text = COPY[language];

  return (
    <section className="section about" id="about">
      <div className="about-media">
        <div className="clinic-frame" />
        <div className="metric-card">
          <strong>98%</strong>
          <span>{language === "ru" ? "пациентов рекомендуют нас" : "bemorlar tavsiya qiladi"}</span>
        </div>
      </div>
      <div>
        <SectionIntro tag={text.aboutTag} title={text.aboutTitle} body={text.aboutText} align="left" />
        <div className="advantage-list">
          {ADVANTAGES.map((item, index) => (
            <article key={item.title.ru}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{item.title[language]}</h3>
                <p>{item.text[language]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Doctors({ language }) {
  const text = COPY[language];

  return (
    <section className="section" id="doctors">
      <SectionIntro tag={text.doctorsTag} title={text.doctorsTitle} body={text.doctorsText} />
      <div className="doctor-grid">
        {DOCTORS.map((doctor) => (
          <article className="doctor-card" key={doctor.initials}>
            <div className="doctor-avatar">{doctor.initials}</div>
            <h3>{doctor.name[language]}</h3>
            <p>{doctor.role[language]}</p>
            <span>{doctor.exp[language]}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Prices({ language }) {
  const text = COPY[language];
  const [activeCategory, setActiveCategory] = useState(PRICE_CATEGORIES[0].id);
  const rows = PRICES[activeCategory];

  return (
    <section className="section soft" id="prices">
      <SectionIntro tag={text.pricesTag} title={text.pricesTitle} body={text.pricesText} />
      <div className="price-tabs" role="tablist" aria-label={text.pricesTitle}>
        {PRICE_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === category.id}
            className={activeCategory === category.id ? "is-active" : ""}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label[language]}
          </button>
        ))}
      </div>
      <div className="price-table">
        <div className="price-row price-head">
          <span>{text.serviceHeader}</span>
          <span>{text.durationHeader}</span>
          <span>{text.priceHeader}</span>
        </div>
        {rows.map((row) => (
          <div className="price-row" key={row.id}>
            <span>{row.title[language]}</span>
            <span>{row.duration[language]}</span>
            <strong>{row.price[language]}</strong>
          </div>
        ))}
      </div>
      <p className="price-note">{text.priceNote}</p>
    </section>
  );
}

function Reviews({ language }) {
  const text = COPY[language];

  return (
    <section className="section reviews" id="reviews">
      <SectionIntro tag={text.reviewsTag} title={text.reviewsTitle} body={text.reviewsText} />
      <div className="review-grid">
        {REVIEWS.map((review) => (
          <article className="review-card" key={review.name.ru}>
            <div className="stars" aria-label="5 out of 5">
              ★★★★★
            </div>
            <p>“{review.text[language]}”</p>
            <div>
              <strong>{review.name[language]}</strong>
              <span>{review.date[language]}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ language }) {
  const text = COPY[language];
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    serviceId: "",
    date: "",
    message: "",
  });

  const serviceOptions = useMemo(
    () => SERVICES.map((service) => ({ id: service.id, label: service.title[language] })),
    [language],
  );

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    setSent(true);
    setForm({ name: "", phone: "", serviceId: "", date: "", message: "" });
    window.setTimeout(() => setSent(false), 4200);
  };

  return (
    <section className="section contact" id="contact">
      <div>
        <SectionIntro tag={text.contactTag} title={text.contactTitle} body={text.contactText} align="left" />
            <div className="contact-list">
              {CONTACTS.map((item) => (
                <article key={item.id}>
                  <span className="icon-box">
                    <Icon path={item.icon} />
              </span>
              <div>
                <small>{text[item.labelKey]}</small>
                <strong>{text[item.valueKey]}</strong>
                  </div>
                </article>
              ))}
            </div>
            <div className="social-strip" aria-label={text.footerSocials}>
              {SOCIAL_LINKS.map((social) => (
                <a key={social.id} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                  <Icon path={social.icon} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

      <form className="contact-form" onSubmit={submitForm}>
        {sent ? (
          <div className="success-state" role="status">
            <span>✓</span>
            <h3>{text.successTitle}</h3>
            <p>{text.successText}</p>
          </div>
        ) : (
          <>
            <h3>{text.formTitle}</h3>
            <div className="form-grid">
              <label>
                {text.name}
                <input
                  required
                  value={form.name}
                  placeholder={text.namePlaceholder}
                  onChange={(event) => updateField("name", event.target.value)}
                />
              </label>
              <label>
                {text.phone}
                <input
                  required
                  inputMode="tel"
                  value={form.phone}
                  placeholder={text.phonePlaceholder}
                  onChange={(event) => updateField("phone", event.target.value)}
                />
              </label>
            </div>
            <label>
              {text.service}
              <select value={form.serviceId} onChange={(event) => updateField("serviceId", event.target.value)}>
                <option value="">{text.chooseService}</option>
                {serviceOptions.map((service) => (
                  <option value={service.id} key={service.id}>
                    {service.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {text.date}
              <input type="date" value={form.date} onChange={(event) => updateField("date", event.target.value)} />
            </label>
            <label>
              {text.message}
              <textarea
                value={form.message}
                placeholder={text.messagePlaceholder}
                onChange={(event) => updateField("message", event.target.value)}
              />
            </label>
            <button className="button primary form-button" type="submit">
              {text.submit}
            </button>
          </>
        )}
      </form>
    </section>
  );
}

function Footer({ language }) {
  const text = COPY[language];

  return (
    <footer className="site-footer">
      <div>
        <a className="brand" href="#hero">
          <span className="brand-mark">dA</span>
          <span>
            dr<span>Abduv</span>
          </span>
        </a>
        <p>{text.footerText}</p>
      </div>
      <div>
        <h3>{text.footerNav}</h3>
        {NAV_ITEMS.slice(0, 5).map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.labels[language]}
          </a>
        ))}
      </div>
      <div>
        <h3>{text.footerServices}</h3>
        {SERVICES.map((service) => (
          <a key={service.id} href="#services">
            {service.title[language]}
          </a>
        ))}
      </div>
      <div>
        <h3>{text.footerContact}</h3>
        <a href="tel:+998900000000">+998 90 000 00 00</a>
        <a href="mailto:hello@drabduv.uz">hello@drabduv.uz</a>
        <span>{text.schedule}</span>
      </div>
      <div>
        <h3>{text.footerSocials}</h3>
        <div className="footer-socials">
          {SOCIAL_LINKS.map((social) => (
            <a key={social.id} href={social.href} target="_blank" rel="noreferrer">
              <Icon path={social.icon} size={18} />
              <span>{social.value}</span>
            </a>
          ))}
        </div>
      </div>
      <small>{text.copyright}</small>
    </footer>
  );
}

function SectionIntro({ tag, title, body, align = "center" }) {
  return (
    <div className={`section-intro align-${align}`}>
      <p className="eyebrow">{tag}</p>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useLanguage();

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <main>
        <Hero language={language} />
        <Services language={language} />
        <About language={language} />
        <Doctors language={language} />
        <Prices language={language} />
        <Reviews language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

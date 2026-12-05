// =========================================================
// MOSHINA REMONT — CORE APPLICATION LOGIC (app.js)
// =========================================================

window.createSeatFallbackSVG = function (brand, model, accent = '#d4af37') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#17171c"/>
        <stop offset="100%" stop-color="#0b0b0e"/>
      </linearGradient>
    </defs>
    <rect width="600" height="400" fill="url(#bg)"/>
    <g transform="translate(215, 55)" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="42" y="10" width="86" height="38" rx="14" fill="rgba(212,175,55,0.12)"/>
      <path d="M35 58 C35 48, 135 48, 135 58 L145 190 C145 205, 25 205, 25 190 Z" fill="rgba(212,175,55,0.08)"/>
      <path d="M55 72 L115 72 M52 105 L118 105 M50 138 L120 138 M48 170 L122 170" stroke-width="3" opacity="0.65"/>
      <path d="M22 198 L148 198 L162 242 C164 252, 6 252, 8 242 Z" fill="rgba(212,175,55,0.15)"/>
    </g>
    <text x="300" y="340" fill="${accent}" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle" letter-spacing="3">${brand.toUpperCase()}</text>
    <text x="300" y="366" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">${model} — SEAT STUDIO</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
};

// Seat-only interior photography pool
const SEAT_PHOTOS = [
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80'
];

const INITIAL_50_CARS = [
  { id: 1, brand: 'Chevrolet', model: 'Cobalt', price: 320000, desc: 'Old va orqa sidinalarni tiklash, chidamli ekokoja qoplama.', img: SEAT_PHOTOS[0] },
  { id: 2, brand: 'Chevrolet', model: 'Lacetti', price: 350000, desc: 'Anatomik yon qismlarni tiklash va zamonaviy chok dizayni.', img: SEAT_PHOTOS[1] },
  { id: 3, brand: 'Chevrolet', model: 'Gentra', price: 380000, desc: 'Gentra o‘rindiqlari uchun premium romb tikish va porolon.', img: SEAT_PHOTOS[2] },
  { id: 4, brand: 'Chevrolet', model: 'Nexia 1', price: 250000, desc: 'Standart sidina ta’mirlash va mustahkam avto-mato qoplash.', img: SEAT_PHOTOS[3] },
  { id: 5, brand: 'Chevrolet', model: 'Nexia 2', price: 270000, desc: 'Yirtilgan qismlarni almashtirish va yumshoq porolon qo‘yish.', img: SEAT_PHOTOS[4] },
  { id: 6, brand: 'Chevrolet', model: 'Nexia 3', price: 310000, desc: 'Zavod uslubida qayta qoplash va bosh suyanchiq ta’miri.', img: SEAT_PHOTOS[0] },
  { id: 7, brand: 'Chevrolet', model: 'Spark', price: 260000, desc: 'Ixcham va qulay sidina qoplamalari, rang tanlash imkoniyati.', img: SEAT_PHOTOS[1] },
  { id: 8, brand: 'Chevrolet', model: 'Matiz', price: 250000, desc: 'To‘liq sidina restavratsiyasi va yangi qoplama tikish.', img: SEAT_PHOTOS[2] },
  { id: 9, brand: 'Chevrolet', model: 'Damas', price: 280000, desc: 'Old va orqa qator sidinalarini mustahkam materialda qoplash.', img: SEAT_PHOTOS[3] },
  { id: 10, brand: 'Chevrolet', model: 'Labo', price: 250000, desc: 'Haydovchi va yo‘lovchi o‘rindiqlarini chidamli ta’mirlash.', img: SEAT_PHOTOS[4] },
  { id: 11, brand: 'Chevrolet', model: 'Onix', price: 450000, desc: 'Sport uslubdagi ekokoja va Alcantara kombinatsiyasi.', img: SEAT_PHOTOS[0] },
  { id: 12, brand: 'Chevrolet', model: 'Tracker', price: 480000, desc: 'Krossover sidinalari uchun Nappa ekokoja va isitish ta’miri.', img: SEAT_PHOTOS[1] },
  { id: 13, brand: 'Chevrolet', model: 'Malibu', price: 550000, desc: 'Biznes-klass charm o‘rindiqlarni tiklash va bo‘yash.', img: SEAT_PHOTOS[2] },
  { id: 14, brand: 'Chevrolet', model: 'Equinox', price: 520000, desc: 'Perforatsiyalangan charm va ergonomik porolon tiklash.', img: SEAT_PHOTOS[3] },
  { id: 15, brand: 'Chevrolet', model: 'Captiva', price: 580000, desc: '7 o‘rinli salon sidinalarini to‘liq qayta qoplash.', img: SEAT_PHOTOS[4] },
  { id: 16, brand: 'Chevrolet', model: 'Orlando', price: 540000, desc: 'Oilaviy miniven o‘rindiqlari uchun chidamli ekokoja.', img: SEAT_PHOTOS[0] },
  { id: 17, brand: 'Chevrolet', model: 'Epica', price: 420000, desc: 'Yumshoq velur yoki charm bilan o‘rindiqlarni yangilash.', img: SEAT_PHOTOS[1] },
  { id: 18, brand: 'Chevrolet', model: 'Cruze', price: 430000, desc: 'Sport yon tayanchlarni kuchaytirish va qayta tikish.', img: SEAT_PHOTOS[2] },
  { id: 19, brand: 'Chevrolet', model: 'Aveo', price: 330000, desc: 'Sifatli avto-mato va ikki qatorli chok bilan qoplash.', img: SEAT_PHOTOS[3] },
  { id: 20, brand: 'Chevrolet', model: 'Traverse', price: 750000, desc: 'Katta SUV o‘rindiqlari uchun VIP Nappa charm dizayn.', img: SEAT_PHOTOS[4] },
  { id: 21, brand: 'Chevrolet', model: 'Tahoe', price: 850000, desc: 'Premium charm qoplash, ventilyatsiya va isitish tizimi.', img: SEAT_PHOTOS[0] },
  { id: 22, brand: 'Chevrolet', model: 'Trailblazer', price: 620000, desc: 'Yo‘ltanlamas sidinalari uchun suvga chidamli ekokoja.', img: SEAT_PHOTOS[1] },
  { id: 23, brand: 'Chevrolet', model: 'Camaro', price: 700000, desc: 'Sport kovsh o‘rindiqlarni Alcantara va charmda tikish.', img: SEAT_PHOTOS[2] },
  { id: 24, brand: 'Chevrolet', model: 'Impala', price: 560000, desc: 'Klassik va zamonaviy charm salon restavratsiyasi.', img: SEAT_PHOTOS[3] },
  { id: 25, brand: 'Chevrolet', model: 'Suburban', price: 900000, desc: '3 qatorli hashamatli charm o‘rindiqlar komplekti.', img: SEAT_PHOTOS[4] },
  { id: 26, brand: 'Toyota', model: 'Camry', price: 550000, desc: 'Camry o‘rindiqlari porolonini tiklash va Nappa charm.', img: SEAT_PHOTOS[0] },
  { id: 27, brand: 'Toyota', model: 'Corolla', price: 420000, desc: 'Zavod standartidagi mato yoki ekokoja qoplama.', img: SEAT_PHOTOS[1] },
  { id: 28, brand: 'Toyota', model: 'Prius', price: 440000, desc: 'Ekologik toza va nafas oluvchi zamonaviy qoplamalar.', img: SEAT_PHOTOS[2] },
  { id: 29, brand: 'Toyota', model: 'Land Cruiser', price: 950000, desc: 'VIP romb naqshli original charm va to‘liq restavratsiya.', img: SEAT_PHOTOS[3] },
  { id: 30, brand: 'Toyota', model: 'Prado', price: 820000, desc: 'Prado o‘rindiqlarini qayta qoplash va yumshatish.', img: SEAT_PHOTOS[4] },
  { id: 31, brand: 'Toyota', model: 'RAV4', price: 540000, desc: 'Krossover sidinalari uchun sport kontrast chokli dizayn.', img: SEAT_PHOTOS[0] },
  { id: 32, brand: 'Toyota', model: 'Highlander', price: 760000, desc: '7 o‘rinli salon uchun premium charm va tirsak qo‘ygichlar.', img: SEAT_PHOTOS[1] },
  { id: 33, brand: 'Toyota', model: 'Avalon', price: 650000, desc: 'Komfort klass o‘rindiqlar uchun yumshoq Nappa qoplama.', img: SEAT_PHOTOS[2] },
  { id: 34, brand: 'Toyota', model: 'Hilux', price: 520000, desc: 'Pikap sidinalari uchun yuqori chidamli ekokoja.', img: SEAT_PHOTOS[3] },
  { id: 35, brand: 'Toyota', model: 'Sienna', price: 780000, desc: 'Kapitan o‘rindiqlarni VIP darajada qayta tikish.', img: SEAT_PHOTOS[4] },
  { id: 36, brand: 'Hyundai', model: 'Sonata', price: 500000, desc: 'Zamonaviy perforatsiyalangan charm va isitish ta’miri.', img: SEAT_PHOTOS[0] },
  { id: 37, brand: 'Hyundai', model: 'Elantra', price: 430000, desc: 'Sport uslubdagi sidina dizayni va yon tayanchlar.', img: SEAT_PHOTOS[1] },
  { id: 38, brand: 'Hyundai', model: 'Tucson', price: 520000, desc: 'Krossover o‘rindiqlari uchun chidamli ekokoja qoplama.', img: SEAT_PHOTOS[2] },
  { id: 39, brand: 'Hyundai', model: 'Santa Fe', price: 660000, desc: 'Keng oilaviy salon sidinalarini premium charmda tikish.', img: SEAT_PHOTOS[3] },
  { id: 40, brand: 'Hyundai', model: 'Accent', price: 360000, desc: 'Sifatli va hamyonbop sidina ta’mirlash hamda qoplash.', img: SEAT_PHOTOS[4] },
  { id: 41, brand: 'Kia', model: 'K5', price: 560000, desc: 'GT-Line uslubida qizil yoki oltin chokli charm sidinalar.', img: SEAT_PHOTOS[0] },
  { id: 42, brand: 'Kia', model: 'K8', price: 720000, desc: 'Premium biznes-sedan o‘rindiqlari uchun Nappa charm.', img: SEAT_PHOTOS[1] },
  { id: 43, brand: 'Kia', model: 'Sportage', price: 530000, desc: 'Zamonaviy geometrik naqshli ekokoja va Alcantara.', img: SEAT_PHOTOS[2] },
  { id: 44, brand: 'Kia', model: 'Sorento', price: 680000, desc: '3 qatorli o‘rindiqlarni to‘liq qayta qoplash xizmati.', img: SEAT_PHOTOS[3] },
  { id: 45, brand: 'Kia', model: 'Carnival', price: 850000, desc: 'VIP miniven o‘rindiqlari uchun hashamatli charm dizayn.', img: SEAT_PHOTOS[4] },
  { id: 46, brand: 'Mercedes-Benz', model: 'E-Class', price: 950000, desc: 'Original Mercedes charmi va zavod choklari aniqligi.', img: SEAT_PHOTOS[0] },
  { id: 47, brand: 'Mercedes-Benz', model: 'S-Class', price: 1450000, desc: 'Maybach uslubidagi yostiqchalar va Nappa charm salon.', img: SEAT_PHOTOS[1] },
  { id: 48, brand: 'BMW', model: '5 Series', price: 920000, desc: 'BMW Dakota/Nappa charm va sport o‘rindiq restavratsiyasi.', img: SEAT_PHOTOS[2] },
  { id: 49, brand: 'BMW', model: '7 Series', price: 1400000, desc: 'Lyuks klass o‘rindiqlarni to‘liq tiklash va bo‘yash.', img: SEAT_PHOTOS[3] },
  { id: 50, brand: 'Lexus', model: 'RX', price: 980000, desc: 'Lexus RX uchun yumshoq anilin charm va ventilyatsiya.', img: SEAT_PHOTOS[4] }
];

const INITIAL_SERVICES = [
  { id: 1, icon: '🪡', title: 'Avtomobil sidinasini ta’mirlash', desc: 'Yirtilgan, kuygan yoki eskirgan sidina qismlarini asl holatiga qaytarish.' },
  { id: 2, icon: '🛋️', title: 'Charm (Koja) bilan qoplash', desc: 'Yuqori sifatli Nappa charm va ekokoja yordamida hashamatli qoplama.' },
  { id: 3, icon: '🧵', title: 'Mato (Velur) bilan qoplash', desc: 'Nafas oluvchi, yozda qizimaydigan premium avto-matolar.' },
  { id: 4, icon: '🧽', title: 'Sidina porolonini almashtirish', desc: 'Cho‘kib qolgan o‘rindiq shakli va yumshoqligini qayta tiklash.' },
  { id: 5, icon: '🔥', title: 'Sidina isitish tizimi ta’miri', desc: 'Ishlamay qolgan o‘rindiq isitgichlarini (podogrev) sozlash va o‘rnatish.' },
  { id: 6, icon: '✨', title: 'To‘liq salon restavratsiyasi', desc: 'Barcha o‘rindiqlar, shift va ustunlarni yagona uslubda yangilash.' },
  { id: 7, icon: '🎨', title: 'Individual (Custom) dizayn', desc: '3D romb, sport yon tayanchlar va maxsus rang kombinatsiyalari.' },
  { id: 8, icon: '🎡', title: 'Rul chambaragini qoplash', desc: 'Rulni anatomik shaklda charm yoki Alcantara bilan tikish.' },
  { id: 9, icon: '🚪', title: 'Eshik kartalarini qoplash', desc: 'Eshik ichki qoplamalari va tirsak qo‘ygichlarni yangilash.' }
];

const DEFAULT_SETTINGS = {
  phone: '+998 90 123 45 67',
  telegram: '@moshina_remont',
  whatsapp: '+998 90 123 45 67',
  address: 'Andijon shahri, Bobur shoh ko‘chasi, Avtoservis hududi',
  hours: 'Dushanba – Shanba: 08:30 – 19:00',
  mapUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=72.3100%2C40.7650%2C72.3750%2C40.8000&layer=mapnik&marker=40.7821%2C72.3442',
  price1: 250000,
  price2: 450000,
  price3: 2500000,
  price4: 3500000
};

const TRANSLATIONS = {
  uz: {
    brandSub: 'PREMIUM SEAT STUDIO',
    navCatalog: 'Katalog (50+)',
    navServices: 'Xizmatlar',
    navGallery: 'Oldin / Keyin',
    navOrder: 'Buyurtma',
    navContact: 'Aloqa',
    adminBtn: 'Admin',
    heroBadge: 'ANDIJON • PREMIUM AVTO ATELYE',
    heroTitle: 'Avtomobilingiz o‘rindiqlariga yangi hayot baxsh etamiz!',
    heroSubtitle: "Professional avtomobil sidinalarini ta'mirlash, qayta qoplash va zamonaviy dizayn xizmatlari.",
    btnServices: 'Xizmatlarimiz',
    btnOrder: 'Buyurtma berish',
    btnContact: 'Biz bilan bog‘lanish',
    statModels: 'Avtomobil modellari',
    statLeather: 'Ekokoja & Alcantara',
    statWarranty: 'Rasmiy kafolat',
    startingFrom: 'Boshlang‘ich narx',
    tier1Tag: 'STANDART',
    tier1Title: 'Oddiy sidina ta’mirlash',
    tier1Desc: 'Yirtilgan choklar, porolon tiklash va lokal ta’mirlash.',
    tier2Tag: 'QAYTA QOPLASH',
    tier2Title: '1 ta sidina qoplash',
    tier2Desc: 'Sifatli avto-mato yoki ekokoja bilan individual tikish.',
    tier3Tag: 'TO‘LIQ SALON',
    tier3Title: 'To‘liq salon qoplash',
    tier3Desc: 'Barcha o‘rindiqlar, bosh suyanchiqlar va tirsak qo‘ygichlar.',
    tier4Tag: 'VIP LUXURY',
    tier4Title: 'Premium charm (Nappa)',
    tier4Desc: 'Original Nappa charm, Alcantara va 3D romb dizayn.',
    priceDisclaimer: 'Muhim eslatma: Ko‘rsatilgan narxlar boshlang‘ich taxminiy qiymat hisoblanadi. Yakuniy narx o‘rindiqlarning holati va tanlangan material turiga qarab belgilanadi.',
    catalogKicker: 'AVTOMOBIL O‘RINDIQLARI KATALOGI',
    catalogTitle: '50+ Avtomobil Modellari Uchun Sidina Xizmatlari',
    catalogDesc: 'O‘z avtomobilingiz modelini tanlang, boshlang‘ich narxni ko‘ring va bir zumda buyurtma bering.',
    searchPlaceholder: 'Avtomobil nomini yozing (masalan: Gentra, Camry, K5)...',
    searchBtn: 'Qidirish',
    allBrands: 'Barcha brendlar',
    sortDefault: 'Saralash: Standart',
    sortAsc: 'Narx: Arzondan qimmatga',
    sortDesc: 'Narx: Qimmatdan arzonga',
    sortName: 'Nomi: A - Z',
    servicesKicker: 'PROFESSIONAL XIZMATLAR',
    servicesTitle: 'Bizning Asosiy Xizmatlarimiz',
    galleryKicker: 'NATIJALAR VA SIFAT',
    galleryTitle: 'Oldin va Keyin — O‘rindiqlar Restavratsiyasi',
    galleryDesc: 'Slayderni chapga yoki o‘ngga surib, eskirgan sidinalarning yangi ko‘rinishini solishtiring.',
    labelBefore: 'OLDIN',
    labelAfter: 'KEYIN',
    galCap1: 'Qora Nappa Charm & Oltin Chok',
    galCap2: 'Sport Anatomik Yon Qismlar',
    galCap3: 'Cognac Jigarrang Premium Qoplama',
    orderKicker: 'TEZKOR BUYURTMA',
    orderTitle: 'O‘rindiqlaringizni Yangilashga Tayyormisiz?',
    orderDesc: 'Formani to‘ldiring yoki to‘g‘ridan-to‘g‘ri Telegram / WhatsApp orqali ustamizga yozing.',
    formHeading: 'Buyurtma Qoldirish',
    lblName: 'Ismingiz *',
    lblPhone: 'Telefon raqamingiz *',
    lblCar: 'Avtomobil brendi va modeli *',
    lblService: 'Kerakli xizmat turi *',
    lblNote: 'Qo‘shimcha izoh',
    submitOrderBtn: 'Buyurtmani Saqlash va Yuborish',
    contactKicker: 'BIZ BILAN ALOQA',
    cPhone: 'Telefon raqam',
    cAddress: 'Ustaxona manzili',
    cHours: 'Ish vaqti',
    footerTagline: 'Andijondagi professional avtomobil o‘rindiqlarini ta’mirlash va qayta qoplash markazi.',
    cardOrderBtn: 'Buyurtma',
    cardFrom: 'dan'
  },
  ru: {
    brandSub: 'ПРЕМИУМ АТЕЛЬЕ СИДЕНИЙ',
    navCatalog: 'Каталог (50+)',
    navServices: 'Услуги',
    navGallery: 'До / После',
    navOrder: 'Заказать',
    navContact: 'Контакты',
    adminBtn: 'Админ',
    heroBadge: 'АНДИЖАН • ПРЕМИУМ АВТОАТЕЛЬЕ',
    heroTitle: 'Подарим сиденьям вашего автомобиля новую жизнь!',
    heroSubtitle: 'Профессиональный ремонт, перетяжка автомобильных сидений и современный дизайн салона.',
    btnServices: 'Наши услуги',
    btnOrder: 'Оформить заказ',
    btnContact: 'Связаться с нами',
    statModels: 'Моделей авто',
    statLeather: 'Экокожа и Алькантара',
    statWarranty: 'Официальная гарантия',
    startingFrom: 'Начальная цена',
    tier1Tag: 'СТАНДАРТ',
    tier1Title: 'Стандартный ремонт сиденья',
    tier1Desc: 'Восстановление швов, поролона и локальный ремонт.',
    tier2Tag: 'ПЕРЕТЯЖКА',
    tier2Title: 'Перетяжка 1 сиденья',
    tier2Desc: 'Индивидуальный пошив из автоткани или экокожи.',
    tier3Tag: 'ВЕСЬ САЛОН',
    tier3Title: 'Полная перетяжка салона',
    tier3Desc: 'Все сиденья, подголовники и подлокотники.',
    tier4Tag: 'VIP LUXURY',
    tier4Title: 'Премиум кожа (Nappa)',
    tier4Desc: 'Натуральная кожа Nappa, Алькантара и 3D ромб.',
    priceDisclaimer: 'Важно: Указанные цены являются ориентировочными. Итоговая стоимость зависит от состояния сидений и выбранных материалов.',
    catalogKicker: 'КАТАЛОГ АВТОМОБИЛЬНЫХ СИДЕНИЙ',
    catalogTitle: 'Услуги по сиденьям для 50+ моделей авто',
    catalogDesc: 'Выберите модель вашего автомобиля, узнайте ориентировочную цену и оформите заявку.',
    searchPlaceholder: 'Введите марку или модель (например: Gentra, Camry, K5)...',
    searchBtn: 'Поиск',
    allBrands: 'Все марки',
    sortDefault: 'Сортировка: По умолчанию',
    sortAsc: 'Цена: По возрастанию',
    sortDesc: 'Цена: По убыванию',
    sortName: 'Название: А - Я',
    servicesKicker: 'ПРОФЕССИОНАЛЬНЫЕ УСЛУГИ',
    servicesTitle: 'Наши основные услуги',
    galleryKicker: 'РЕЗУЛЬТАТЫ И КАЧЕСТВО',
    galleryTitle: 'До и После — Реставрация сидений',
    galleryDesc: 'Передвигайте ползунок влево и вправо, чтобы сравнить результат работы.',
    labelBefore: 'ДО',
    labelAfter: 'ПОСЛЕ',
    galCap1: 'Чёрная кожа Nappa и золотая строчка',
    galCap2: 'Спортивная боковая поддержка',
    galCap3: 'Премиум салон цвета Cognac',
    orderKicker: 'БЫСТРЫЙ ЗАКАЗ',
    orderTitle: 'Готовы обновить сиденья вашего авто?',
    orderDesc: 'Заполните форму или напишите мастеру напрямую в Telegram / WhatsApp.',
    formHeading: 'Оставить заявку',
    lblName: 'Ваше имя *',
    lblPhone: 'Номер телефона *',
    lblCar: 'Марка и модель автомобиля *',
    lblService: 'Выберите услугу *',
    lblNote: 'Дополнительное сообщение',
    submitOrderBtn: 'Сохранить и отправить заявку',
    contactKicker: 'СВЯЖИТЕСЬ С НАМИ',
    cPhone: 'Телефон',
    cAddress: 'Адрес мастерской',
    cHours: 'Режим работы',
    footerTagline: 'Профессиональный центр ремонта и перетяжки автосидений в Андижане.',
    cardOrderBtn: 'Заказать',
    cardFrom: 'от'
  },
  en: {
    brandSub: 'PREMIUM SEAT STUDIO',
    navCatalog: 'Catalog (50+)',
    navServices: 'Services',
    navGallery: 'Before / After',
    navOrder: 'Order',
    navContact: 'Contact',
    adminBtn: 'Admin',
    heroBadge: 'ANDIJAN • PREMIUM AUTO ATELIER',
    heroTitle: 'We Give Your Car Seats a Brand New Life!',
    heroSubtitle: 'Professional car seat repair, custom upholstery, and luxury automotive interior design.',
    btnServices: 'Our Services',
    btnOrder: 'Place Order',
    btnContact: 'Contact Us',
    statModels: 'Vehicle Models',
    statLeather: 'Eco-Leather & Alcantara',
    statWarranty: 'Official Warranty',
    startingFrom: 'Starting price',
    tier1Tag: 'STANDARD',
    tier1Title: 'Standard Seat Repair',
    tier1Desc: 'Torn seam stitching, foam restoration, and local repair.',
    tier2Tag: 'UPHOLSTERY',
    tier2Title: 'Single Seat Upholstery',
    tier2Desc: 'Custom tailoring with durable auto-fabric or eco-leather.',
    tier3Tag: 'FULL INTERIOR',
    tier3Title: 'Full Interior Upholstery',
    tier3Desc: 'All seats, headrests, and center armrests included.',
    tier4Tag: 'VIP LUXURY',
    tier4Title: 'Premium Leather (Nappa)',
    tier4Desc: 'Genuine Nappa leather, Alcantara, and 3D diamond stitch.',
    priceDisclaimer: 'Important Note: Prices shown are initial estimates. Final pricing depends on seat condition and selected materials.',
    catalogKicker: 'CAR SEAT CATALOG',
    catalogTitle: 'Seat Repair & Upholstery for 50+ Car Models',
    catalogDesc: 'Find your vehicle model, check estimated UZS pricing, and place an instant order.',
    searchPlaceholder: 'Search car model (e.g., Gentra, Camry, K5)...',
    searchBtn: 'Search',
    allBrands: 'All Brands',
    sortDefault: 'Sort: Default',
    sortAsc: 'Price: Low to High',
    sortDesc: 'Price: High to Low',
    sortName: 'Name: A - Z',
    servicesKicker: 'PROFESSIONAL SERVICES',
    servicesTitle: 'Our Core Upholstery Services',
    galleryKicker: 'RESULTS & CRAFTSMANSHIP',
    galleryTitle: 'Before & After — Seat Restoration',
    galleryDesc: 'Drag the slider left or right to compare worn seats with our finished leather upholstery.',
    labelBefore: 'BEFORE',
    labelAfter: 'AFTER',
    galCap1: 'Black Nappa Leather & Gold Stitching',
    galCap2: 'Sport Bolster Ergonomic Design',
    galCap3: 'Cognac Brown Luxury Upholstery',
    orderKicker: 'INSTANT BOOKING',
    orderTitle: 'Ready to Upgrade Your Car Seats?',
    orderDesc: 'Submit the form below or message our workshop directly via Telegram or WhatsApp.',
    formHeading: 'Book Your Service',
    lblName: 'Customer Name *',
    lblPhone: 'Phone Number *',
    lblCar: 'Car Brand & Model *',
    lblService: 'Desired Service *',
    lblNote: 'Additional Message',
    submitOrderBtn: 'Save & Submit Order',
    contactKicker: 'GET IN TOUCH',
    cPhone: 'Phone Number',
    cAddress: 'Workshop Address',
    cHours: 'Working Hours',
    footerTagline: 'Professional automotive seat repair and upholstery studio in Andijan, Uzbekistan.',
    cardOrderBtn: 'Order',
    cardFrom: 'from'
  }
};

// STATE
let currentLang = localStorage.getItem('mr_lang') || 'uz';
let currentTheme = localStorage.getItem('mr_theme') || 'dark';
let carsData = JSON.parse(localStorage.getItem('mr_cars')) || INITIAL_50_CARS;
let servicesData = JSON.parse(localStorage.getItem('mr_services')) || INITIAL_SERVICES;
let settingsData = JSON.parse(localStorage.getItem('mr_settings')) || DEFAULT_SETTINGS;
let ordersData = JSON.parse(localStorage.getItem('mr_orders')) || [];
let isAdminAuthenticated = false;

function formatUZS(num) {
  return Number(num).toLocaleString('en-US') + ' UZS';
}

// THEME
function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('mr_theme', theme);
  document.documentElement.classList.toggle('light', theme === 'light');
  document.documentElement.classList.toggle('dark', theme !== 'light');
  document.getElementById('themeIcon').textContent = theme === 'light' ? '🌙' : '☀️';
}

// LANGUAGE
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('mr_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.uz;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.placeholder = dict[key];
  });

  renderCatalog();
}

// BRAND FILTER OPTIONS
function populateBrandFilter() {
  const select = document.getElementById('brandFilter');
  const currentVal = select.value;
  const brands = [...new Set(carsData.map(c => c.brand))].sort();
  const allLabel = (TRANSLATIONS[currentLang] || TRANSLATIONS.uz).allBrands;
  select.innerHTML = `<option value="ALL">${allLabel}</option>` +
    brands.map(b => `<option value="${b}">${b}</option>`).join('');
  if (brands.includes(currentVal)) select.value = currentVal;
}

// RENDER CATALOG
function renderCatalog() {
  const grid = document.getElementById('carsGrid');
  const search = document.getElementById('searchInput').value.trim().toLowerCase();
  const brand = document.getElementById('brandFilter').value;
  const sort = document.getElementById('sortFilter').value;
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

  let filtered = carsData.filter(car => {
    const fullName = `${car.brand} ${car.model}`.toLowerCase();
    const matchesSearch = !search || fullName.includes(search) || car.desc.toLowerCase().includes(search);
    const matchesBrand = brand === 'ALL' || car.brand === brand;
    return matchesSearch && matchesBrand;
  });

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'name-asc') filtered.sort((a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`));

  document.getElementById('catalogCount').textContent = `${filtered.length} ta model`;

  grid.innerHTML = filtered.map(car => `
    <article class="car-card">
      <div class="car-img-wrap">
        <img
          src="${car.img}"
          alt="${car.brand} ${car.model} sidina"
          loading="lazy"
          onerror="this.src=window.createSeatFallbackSVG('${car.brand}','${car.model}')"
        />
        <span class="car-brand-pill">${car.brand}</span>
      </div>
      <div class="car-body">
        <h3 class="car-title">${car.brand} ${car.model}</h3>
        <p class="car-desc">${car.desc}</p>
        <div class="car-footer">
          <div class="car-price-box">
            <small>${dict.cardFrom}</small>
            <strong>${formatUZS(car.price)}</strong>
          </div>
          <button class="btn btn-gold car-order-btn" onclick="selectCarForOrder('${car.brand} ${car.model}', ${car.price})">
            ${dict.cardOrderBtn}
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

window.selectCarForOrder = function (carFullName, price) {
  const carInput = document.getElementById('custCar');
  const noteInput = document.getElementById('custNote');
  carInput.value = carFullName;
  noteInput.value = `Tanlangan model: ${carFullName} (Boshlang'ich narx: ${formatUZS(price)})`;
  document.getElementById('order-section').scrollIntoView({ behavior: 'smooth' });
  carInput.focus();
};

// RENDER SERVICES
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = servicesData.map(s => `
    <div class="service-card">
      <div class="service-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join('');
}

// APPLY SETTINGS (CONTACTS & BASE PRICES)
function applySettingsToUI() {
  document.getElementById('displayTier1').textContent = formatUZS(settingsData.price1);
  document.getElementById('displayTier2').textContent = formatUZS(settingsData.price2);
  document.getElementById('displayTier3').textContent = formatUZS(settingsData.price3);
  document.getElementById('displayTier4').textContent = formatUZS(settingsData.price4);

  document.getElementById('contactPhoneText').textContent = settingsData.phone;
  document.getElementById('contactTgText').textContent = settingsData.telegram;
  document.getElementById('contactWaText').textContent = settingsData.whatsapp;
  document.getElementById('contactAddressText').textContent = settingsData.address;
  document.getElementById('contactHoursText').textContent = settingsData.hours;
  document.getElementById('mapIframe').src = settingsData.mapUrl;

  const cleanTg = settingsData.telegram.replace('@', '').trim();
  const cleanWa = settingsData.whatsapp.replace(/[^0-9]/g, '');
  document.getElementById('tgHandleDisplay').textContent = settingsData.telegram;
  document.getElementById('waNumberDisplay').textContent = settingsData.whatsapp;
  document.getElementById('directTelegramBtn').href = `https://t.me/${cleanTg}`;
  document.getElementById('directWhatsappBtn').href = `https://wa.me/${cleanWa}`;
}

// BEFORE / AFTER INTERACTIVE SLIDER
function initBeforeAfterSlider() {
  const container = document.getElementById('baContainer');
  const clip = document.getElementById('baBeforeClip');
  const line = document.getElementById('baSliderLine');
  let active = false;

  const move = (clientX) => {
    const rect = container.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(5, Math.min(95, pct));
    clip.style.width = pct + '%';
    line.style.left = pct + '%';
  };

  container.addEventListener('mousedown', () => (active = true));
  window.addEventListener('mouseup', () => (active = false));
  container.addEventListener('mousemove', e => active && move(e.clientX));
  container.addEventListener('click', e => move(e.clientX));
  container.addEventListener('touchmove', e => {
    if (e.touches[0]) move(e.touches[0].clientX);
  }, { passive: true });
}

// ORDER FORM HANDLING
function buildOrderMessage() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const car = document.getElementById('custCar').value.trim();
  const service = document.getElementById('custService').value;
  const note = document.getElementById('custNote').value.trim();
  return `Assalomu alaykum, MOSHINA REMONT!\n👤 Ism: ${name}\n📞 Tel: ${phone}\n🚗 Avtomobil: ${car}\n🛠️ Xizmat: ${service}\n📝 Izoh: ${note || '-'}`;
}

function initOrderForm() {
  const form = document.getElementById('orderForm');
  const feedback = document.getElementById('formFeedback');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const car = document.getElementById('custCar').value.trim();
    const service = document.getElementById('custService').value;
    const note = document.getElementById('custNote').value.trim();

    if (!name || !phone || !car) {
      feedback.textContent = 'Iltimos, barcha majburiy maydonlarni to‘ldiring!';
      feedback.className = 'form-feedback error';
      return;
    }

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      name,
      phone,
      car,
      service,
      note
    };

    ordersData.unshift(newOrder);
    localStorage.setItem('mr_orders', JSON.stringify(ordersData));
    updateOrdersBadge();

    feedback.textContent = '✅ Buyurtmangiz muvaffaqiyatli saqlandi! Tez orada operatorimiz bog‘lanadi yoki quyidagi tugmalar orqali Telegram/WhatsAppga yuborishingiz mumkin.';
    feedback.className = 'form-feedback success';
    form.reset();
  });

  document.getElementById('sendViaTgBtn').addEventListener('click', () => {
    const cleanTg = settingsData.telegram.replace('@', '').trim();
    const text = encodeURIComponent(buildOrderMessage());
    window.open(`https://t.me/${cleanTg}?text=${text}`, '_blank');
  });

  document.getElementById('sendViaWaBtn').addEventListener('click', () => {
    const cleanWa = settingsData.whatsapp.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(buildOrderMessage());
    window.open(`https://wa.me/${cleanWa}?text=${text}`, '_blank');
  });
}

// =========================================================
// ADMIN DASHBOARD LOGIC
// =========================================================
function updateOrdersBadge() {
  document.getElementById('ordersBadge').textContent = ordersData.length;
}

function renderAdminCars() {
  const tbody = document.getElementById('adminCarsTableBody');
  tbody.innerHTML = carsData.map(car => `
    <tr>
      <td><img src="${car.img}" alt="${car.model}" onerror="this.src=window.createSeatFallbackSVG('${car.brand}','${car.model}')"/></td>
      <td><strong>${car.brand} ${car.model}</strong><br><small>${car.desc}</small></td>
      <td>${formatUZS(car.price)}</td>
      <td>
        <button class="tbl-btn" onclick="editAdminCar(${car.id})">✏️</button>
        <button class="tbl-btn del" onclick="deleteAdminCar(${car.id})">🗑️</button>
      </td>
    </tr>
  `).join('');
}

window.editAdminCar = function (id) {
  const car = carsData.find(c => c.id === id);
  if (!car) return;
  document.getElementById('editCarId').value = car.id;
  document.getElementById('carBrandInput').value = car.brand;
  document.getElementById('carModelInput').value = car.model;
  document.getElementById('carPriceInput').value = car.price;
  document.getElementById('carDescInput').value = car.desc;
  document.getElementById('carImgUrlInput').value = car.img;
  document.getElementById('saveCarBtn').textContent = 'Yangilash';
  document.getElementById('cancelEditCarBtn').classList.remove('hidden');
};

window.deleteAdminCar = function (id) {
  if (!confirm('Ushbu avtomobilni katalogdan o‘chirmoqchimisiz?')) return;
  carsData = carsData.filter(c => c.id !== id);
  localStorage.setItem('mr_cars', JSON.stringify(carsData));
  populateBrandFilter();
  renderCatalog();
  renderAdminCars();
};

function renderAdminOrders() {
  const box = document.getElementById('adminOrdersList');
  if (!ordersData.length) {
    box.innerHTML = '<p>Hozircha buyurtmalar yo‘q.</p>';
    return;
  }
  box.innerHTML = ordersData.map(o => `
    <div class="order-admin-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>${o.name} — ${o.phone}</strong>
        <button class="tbl-btn del" onclick="deleteAdminOrder(${o.id})">O‘chirish</button>
      </div>
      <p><b>Avtomobil:</b> ${o.car} | <b>Xizmat:</b> ${o.service}</p>
      <small>Sana: ${o.date} | Izoh: ${o.note || '-'}</small>
    </div>
  `).join('');
}

window.deleteAdminOrder = function (id) {
  ordersData = ordersData.filter(o => o.id !== id);
  localStorage.setItem('mr_orders', JSON.stringify(ordersData));
  updateOrdersBadge();
  renderAdminOrders();
};

function renderAdminServices() {
  const box = document.getElementById('adminServicesList');
  box.innerHTML = servicesData.map(s => `
    <div class="service-admin-card">
      <strong>${s.icon} ${s.title}</strong>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <input type="text" id="srvDesc_${s.id}" value="${s.desc}" style="flex:1;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--card);color:var(--text);" />
        <button class="btn btn-gold" style="padding:8px 14px;" onclick="saveServiceDesc(${s.id})">Saqlash</button>
      </div>
    </div>
  `).join('');
}

window.saveServiceDesc = function (id) {
  const val = document.getElementById(`srvDesc_${id}`).value.trim();
  const srv = servicesData.find(s => s.id === id);
  if (srv && val) {
    srv.desc = val;
    localStorage.setItem('mr_services', JSON.stringify(servicesData));
    renderServices();
    alert('Xizmat tavsifi yangilandi!');
  }
};

function populateSettingsForm() {
  document.getElementById('setPhone').value = settingsData.phone;
  document.getElementById('setTelegram').value = settingsData.telegram;
  document.getElementById('setWhatsapp').value = settingsData.whatsapp;
  document.getElementById('setAddress').value = settingsData.address;
  document.getElementById('setHours').value = settingsData.hours;
  document.getElementById('setMapUrl').value = settingsData.mapUrl;
  document.getElementById('setPrice1').value = settingsData.price1;
  document.getElementById('setPrice2').value = settingsData.price2;
  document.getElementById('setPrice3').value = settingsData.price3;
  document.getElementById('setPrice4').value = settingsData.price4;
}

function initAdmin() {
  const modal = document.getElementById('adminModal');
  const loginView = document.getElementById('adminLoginView');
  const dashView = document.getElementById('adminDashboardView');

  document.getElementById('openAdminBtn').addEventListener('click', () => {
    modal.classList.remove('hidden');
    if (isAdminAuthenticated) {
      loginView.classList.add('hidden');
      dashView.classList.remove('hidden');
      renderAdminCars();
      renderAdminOrders();
      renderAdminServices();
      populateSettingsForm();
    }
  });

  document.getElementById('closeAdminBtn').addEventListener('click', () => modal.classList.add('hidden'));

  document.getElementById('adminLoginSubmit').addEventListener('click', () => {
    const pass = document.getElementById('adminPasswordInput').value;
    if (pass === 'admin123') {
      isAdminAuthenticated = true;
      document.getElementById('adminLoginError').classList.add('hidden');
      loginView.classList.add('hidden');
      dashView.classList.remove('hidden');
      renderAdminCars();
      renderAdminOrders();
      renderAdminServices();
      populateSettingsForm();
    } else {
      document.getElementById('adminLoginError').classList.remove('hidden');
    }
  });

  document.getElementById('adminLogoutBtn').addEventListener('click', () => {
    isAdminAuthenticated = false;
    dashView.classList.add('hidden');
    loginView.classList.remove('hidden');
    document.getElementById('adminPasswordInput').value = '';
  });

  document.querySelectorAll('.admin-tab[data-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab[data-tab]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.add('hidden'));
      document.getElementById(tab.dataset.tab).classList.remove('hidden');
    });
  });

  // Upload seat image file as base64
  document.getElementById('carImgFileInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      document.getElementById('carImgUrlInput').value = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  // Add / Edit Car
  document.getElementById('adminCarForm').addEventListener('submit', e => {
    e.preventDefault();
    const editId = document.getElementById('editCarId').value;
    const brand = document.getElementById('carBrandInput').value.trim();
    const model = document.getElementById('carModelInput').value.trim();
    const price = Number(document.getElementById('carPriceInput').value);
    const desc = document.getElementById('carDescInput').value.trim();
    const img = document.getElementById('carImgUrlInput').value.trim() || window.createSeatFallbackSVG(brand, model);

    if (editId) {
      const idx = carsData.findIndex(c => c.id === Number(editId));
      if (idx !== -1) carsData[idx] = { id: Number(editId), brand, model, price, desc, img };
    } else {
      carsData.unshift({ id: Date.now(), brand, model, price, desc, img });
    }

    localStorage.setItem('mr_cars', JSON.stringify(carsData));
    e.target.reset();
    document.getElementById('editCarId').value = '';
    document.getElementById('saveCarBtn').textContent = '+ Saqlash';
    document.getElementById('cancelEditCarBtn').classList.add('hidden');

    populateBrandFilter();
    renderCatalog();
    renderAdminCars();
  });

  document.getElementById('cancelEditCarBtn').addEventListener('click', () => {
    document.getElementById('adminCarForm').reset();
    document.getElementById('editCarId').value = '';
    document.getElementById('saveCarBtn').textContent = '+ Saqlash';
    document.getElementById('cancelEditCarBtn').classList.add('hidden');
  });

  // Save Settings
  document.getElementById('adminSettingsForm').addEventListener('submit', e => {
    e.preventDefault();
    settingsData = {
      phone: document.getElementById('setPhone').value.trim(),
      telegram: document.getElementById('setTelegram').value.trim(),
      whatsapp: document.getElementById('setWhatsapp').value.trim(),
      address: document.getElementById('setAddress').value.trim(),
      hours: document.getElementById('setHours').value.trim(),
      mapUrl: document.getElementById('setMapUrl').value.trim(),
      price1: Number(document.getElementById('setPrice1').value),
      price2: Number(document.getElementById('setPrice2').value),
      price3: Number(document.getElementById('setPrice3').value),
      price4: Number(document.getElementById('setPrice4').value)
    };
    localStorage.setItem('mr_settings', JSON.stringify(settingsData));
    applySettingsToUI();
    alert('Barcha aloqa va narx sozlamalari saqlandi!');
  });
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  populateBrandFilter();
  applyLanguage(currentLang);
  renderServices();
  applySettingsToUI();
  updateOrdersBadge();
  initBeforeAfterSlider();
  initOrderForm();
  initAdmin();

  document.getElementById('themeToggle').addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  document.getElementById('searchBtn').addEventListener('click', renderCatalog);
  document.getElementById('searchInput').addEventListener('input', renderCatalog);
  document.getElementById('brandFilter').addEventListener('change', renderCatalog);
  document.getElementById('sortFilter').addEventListener('change', renderCatalog);
});
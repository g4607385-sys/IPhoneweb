/* ==========================================================================
   iPhone Store — Catalog (40 Models), Search/Filter, Cart & Auth Logic
   ========================================================================== */

(() => {
  'use strict';

  const CART_STORAGE_KEY = 'iphone_store_cart_v1';
  const USER_STORAGE_KEY = 'iphone_store_user_v1';

  // Color swatch metadata used for cards, detail modal, and filtering
  const COLOR_MAP = {
    'Qora': { label: 'Qora / Space Black', hex: '#1d1d1f' },
    'Oq': { label: 'Oq / Silver', hex: '#f2f2f5' },
    'Titanium': { label: 'Titanium / Oltin', hex: '#a89f91' },
    'Ko‘k': { label: 'Ko‘k (Blue)', hex: '#2f65a7' },
    'Yashil': { label: 'Yashil (Green)', hex: '#3d6b57' },
    'Pushti': { label: 'Pushti / Qizil', hex: '#e26a7e' },
    'Binafsha': { label: 'Binafsha / Sariq', hex: '#8b7ec8' }
  };

  // Extra USD cost per storage tier step
  const STORAGE_SURCHARGE = {
    '64GB': 0,
    '128GB': 0,
    '256GB': 100,
    '512GB': 300,
    '1TB': 500
  };

  // Official Apple Support & CDN product images (verified HTTPS URLs, unique per model)
  const PRODUCTS = [
    {
      id: 1,
      name: 'iPhone 17 Pro Max',
      year: 2025,
      generation: 'new',
      price: 1199,
      storages: ['256GB', '512GB', '1TB'],
      colors: ['Titanium', 'Qora', 'Oq', 'Ko‘k'],
      chip: 'A19 Pro',
      display: '6.9" Super Retina XDR 120Hz',
      camera: '48MP Pro Fusion Uchlik Kamera',
      desc: 'Eng kuchli flagman: A19 Pro chipi, ulkan 6.9 dyuymli ProMotion ekran va professional telefoto kamera.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-17-pro-max-colors.png',
      isNew: true,
      isBestseller: true
    },
    {
      id: 2,
      name: 'iPhone 17 Pro',
      year: 2025,
      generation: 'new',
      price: 999,
      storages: ['128GB', '256GB', '512GB', '1TB'],
      colors: ['Titanium', 'Qora', 'Oq', 'Ko‘k'],
      chip: 'A19 Pro',
      display: '6.3" Super Retina XDR 120Hz',
      camera: '48MP Pro Fusion Uchlik Kamera',
      desc: 'Ixcham Pro flagman: titanium korpus, A19 Pro unumdorligi va Apple Intelligence bilan.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-17-pro-colors.png',
      isNew: true,
      isBestseller: true
    },
    {
      id: 3,
      name: 'iPhone 17',
      year: 2025,
      generation: 'new',
      price: 799,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Qora', 'Oq', 'Ko‘k', 'Yashil', 'Pushti'],
      chip: 'A19',
      display: '6.3" Super Retina XDR 120Hz',
      camera: '48MP Dual Fusion Kamera',
      desc: 'Yangi avlod asosiy modeli: yorqin ekran, kuchli A19 chipi va kun bo‘yi yetadigan batareya.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-17-colors.png',
      isNew: true,
      isBestseller: false
    },
    {
      id: 4,
      name: 'iPhone Air',
      year: 2025,
      generation: 'new',
      price: 899,
      storages: ['256GB', '512GB', '1TB'],
      colors: ['Oq', 'Qora', 'Titanium', 'Ko‘k'],
      chip: 'A19 Pro',
      display: '6.5" Ultra-Slim OLED 120Hz',
      camera: '48MP Fusion Kamera',
      desc: 'Tarixdagi eng yupqa va yengil iPhone — nafis titanium ramka va innovatsion muhandislik.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-air-colors.png',
      isNew: true,
      isBestseller: false
    },
    {
      id: 5,
      name: 'iPhone 16 Pro Max',
      year: 2024,
      generation: 'new',
      price: 1099,
      storages: ['256GB', '512GB', '1TB'],
      colors: ['Titanium', 'Qora', 'Oq'],
      chip: 'A18 Pro',
      display: '6.9" Super Retina XDR 120Hz',
      camera: '48MP Fusion + 5x Telefoto',
      desc: '4K 120fps Dolby Vision video, Camera Control tugmasi va rekord darajadagi avtonomlik.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-16-pro-max-colors.png',
      isNew: false,
      isBestseller: true
    },
    {
      id: 6,
      name: 'iPhone 16 Pro',
      year: 2024,
      generation: 'new',
      price: 949,
      storages: ['128GB', '256GB', '512GB', '1TB'],
      colors: ['Titanium', 'Qora', 'Oq'],
      chip: 'A18 Pro',
      display: '6.3" Super Retina XDR 120Hz',
      camera: '48MP Fusion + 5x Telefoto',
      desc: 'Grade 5 titanium dizayn, A18 Pro grafik kuchi va professional mobil suratga olish.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-16-pro-colors.png',
      isNew: false,
      isBestseller: true
    },
    {
      id: 7,
      name: 'iPhone 16 Plus',
      year: 2024,
      generation: 'new',
      price: 849,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Ko‘k', 'Yashil', 'Pushti', 'Oq', 'Qora'],
      chip: 'A18',
      display: '6.7" Super Retina XDR',
      camera: '48MP Fusion Dual Kamera',
      desc: 'Katta ekran va uzoq ishlovchi batareyani yoqtiradiganlar uchun zamonaviy tanlov.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-16-plus-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 8,
      name: 'iPhone 16',
      year: 2024,
      generation: 'new',
      price: 749,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Ko‘k', 'Yashil', 'Pushti', 'Oq', 'Qora'],
      chip: 'A18',
      display: '6.1" Super Retina XDR',
      camera: '48MP Fusion Dual Kamera',
      desc: 'Action tugmasi, Camera Control va Apple Intelligence qo‘llab-quvvatlovchi yorqin smartfon.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-16-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 9,
      name: 'iPhone 16e',
      year: 2025,
      generation: 'new',
      price: 599,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Qora', 'Oq'],
      chip: 'A18',
      display: '6.1" Super Retina XDR',
      camera: '48MP 2-in-1 Fusion Kamera',
      desc: 'Hamyonbop narxda A18 chipi, Apple C1 modemi va uzoq quvvat saqlaydigan zamonaviy iPhone.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-16e/iphone-16e-colors.png',
      isNew: true,
      isBestseller: false
    },
    {
      id: 10,
      name: 'iPhone 15 Pro Max',
      year: 2023,
      generation: 'new',
      price: 969,
      storages: ['256GB', '512GB', '1TB'],
      colors: ['Titanium', 'Qora', 'Oq', 'Ko‘k'],
      chip: 'A17 Pro',
      display: '6.7" Super Retina XDR 120Hz',
      camera: '48MP Pro + 5x Telefoto',
      desc: 'Ilk titanium korpusli Pro Max, USB-C tez ma’lumot uzatish va konsol darajasidagi o‘yinlar.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/fall-2023-iphone-colors-iphone-15-pro-max.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 11,
      name: 'iPhone 15 Pro',
      year: 2023,
      generation: 'new',
      price: 849,
      storages: ['128GB', '256GB', '512GB', '1TB'],
      colors: ['Titanium', 'Qora', 'Oq', 'Ko‘k'],
      chip: 'A17 Pro',
      display: '6.1" Super Retina XDR 120Hz',
      camera: '48MP Pro + 3x Telefoto',
      desc: 'Yengil titanium ramka, Action Button va 3 nanometrli A17 Pro protsessori.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/fall-2023-iphone-colors-iphone-15-pro.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 12,
      name: 'iPhone 15 Plus',
      year: 2023,
      generation: 'new',
      price: 729,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Pushti', 'Ko‘k', 'Yashil', 'Binafsha', 'Qora'],
      chip: 'A16 Bionic',
      display: '6.7" Super Retina XDR',
      camera: '48MP Asosiy + Ultra-Wide',
      desc: 'Dynamic Island, USB-C porti va mat rangli orqa shisha bilan katta ekranli model.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/fall-2023-iphone-colors-iphone-15-plus.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 13,
      name: 'iPhone 15',
      year: 2023,
      generation: 'new',
      price: 649,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Pushti', 'Ko‘k', 'Yashil', 'Binafsha', 'Qora'],
      chip: 'A16 Bionic',
      display: '6.1" Super Retina XDR',
      camera: '48MP Asosiy + 2x Telefoto',
      desc: 'Dynamic Island va 48MP kameraga ega muvozanatli kundalik smartfon.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/fall-2023-iphone-colors-iphone-15.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 14,
      name: 'iPhone 14 Pro Max',
      year: 2022,
      generation: 'mid',
      price: 829,
      storages: ['128GB', '256GB', '512GB', '1TB'],
      colors: ['Binafsha', 'Qora', 'Oq', 'Titanium'],
      chip: 'A16 Bionic',
      display: '6.7" Always-On ProMotion',
      camera: '48MP ProRAW Triple Kamera',
      desc: 'Dynamic Island va Always-On Display texnologiyasiga ega yirik ekranli Pro model.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-14-pro-max-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 15,
      name: 'iPhone 14 Pro',
      year: 2022,
      generation: 'mid',
      price: 749,
      storages: ['128GB', '256GB', '512GB', '1TB'],
      colors: ['Binafsha', 'Qora', 'Oq', 'Titanium'],
      chip: 'A16 Bionic',
      display: '6.1" Always-On ProMotion',
      camera: '48MP Pro Triple Kamera',
      desc: 'Po‘lat romli nafis Pro dizayn, 2000 nit yorqinlik va professional kamera tizimi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-14-pro-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 16,
      name: 'iPhone 14 Plus',
      year: 2022,
      generation: 'mid',
      price: 629,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Binafsha', 'Ko‘k', 'Qora', 'Oq', 'Pushti'],
      chip: 'A15 Bionic',
      display: '6.7" Super Retina XDR',
      camera: '12MP Dual Photonic Engine',
      desc: 'Keng 6.7 dyuymli displey va ajoyib batareya quvvati bilan ishonchli model.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-14-plus-colors-spring-2023.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 17,
      name: 'iPhone 14',
      year: 2022,
      generation: 'mid',
      price: 559,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Binafsha', 'Ko‘k', 'Qora', 'Oq', 'Pushti'],
      chip: 'A15 Bionic',
      display: '6.1" Super Retina XDR',
      camera: '12MP Dual Photonic Engine',
      desc: 'Action Mode video barqarorligi va Crash Detection xavfsizlik funksiyalari bilan.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-14-colors-spring-2023.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 18,
      name: 'iPhone 13 Pro Max',
      year: 2021,
      generation: 'mid',
      price: 699,
      storages: ['128GB', '256GB', '512GB', '1TB'],
      colors: ['Yashil', 'Ko‘k', 'Titanium', 'Oq', 'Qora'],
      chip: 'A15 Bionic',
      display: '6.7" ProMotion 120Hz',
      camera: '12MP Pro Makro + Kino rejimi',
      desc: '120Hz silliq ProMotion ekran va uzoq ishlash bo‘yicha foydalanuvchilar sevgan model.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/2022-spring-iphone13-pro-max-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 19,
      name: 'iPhone 13 Pro',
      year: 2021,
      generation: 'mid',
      price: 619,
      storages: ['128GB', '256GB', '512GB', '1TB'],
      colors: ['Yashil', 'Ko‘k', 'Titanium', 'Oq', 'Qora'],
      chip: 'A15 Bionic',
      display: '6.1" ProMotion 120Hz',
      camera: '12MP Pro Uchlik Kamera',
      desc: 'Makro suratga olish, ProRes video va kuchli 5 yadroli GPU imkoniyatlari.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/2022-spring-iphone13-pro-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 20,
      name: 'iPhone 13',
      year: 2021,
      generation: 'mid',
      price: 499,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Yashil', 'Pushti', 'Ko‘k', 'Qora', 'Oq'],
      chip: 'A15 Bionic',
      display: '6.1" Super Retina XDR',
      camera: '12MP Diagonal Dual Kamera',
      desc: 'Eng ommabop klassiklardan biri — ishonchli tezlik, chiroyli kamera va hamyonbop narx.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/2022-spring-iphone13-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 21,
      name: 'iPhone 13 mini',
      year: 2021,
      generation: 'mid',
      price: 449,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Yashil', 'Pushti', 'Ko‘k', 'Qora', 'Oq'],
      chip: 'A15 Bionic',
      display: '5.4" Super Retina XDR',
      camera: '12MP Dual Kamera',
      desc: 'Bir qo‘l bilan boshqarishga qulay so‘nggi ixcham mini flagman.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/2022-iphone13-mini-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 22,
      name: 'iPhone 12 Pro Max',
      year: 2020,
      generation: 'mid',
      price: 549,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Ko‘k', 'Titanium', 'Qora', 'Oq'],
      chip: 'A14 Bionic',
      display: '6.7" Super Retina XDR',
      camera: '12MP Pro + LiDAR Scanner',
      desc: 'Ceramic Shield himoyasi, MagSafe va LiDAR skaneriga ega yirik Pro model.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-12-pro-max/iphone12-pro-max-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 23,
      name: 'iPhone 12 Pro',
      year: 2020,
      generation: 'mid',
      price: 489,
      storages: ['128GB', '256GB', '512GB'],
      colors: ['Ko‘k', 'Titanium', 'Qora', 'Oq'],
      chip: 'A14 Bionic',
      display: '6.1" Super Retina XDR',
      camera: '12MP Pro + LiDAR',
      desc: 'Qirrali premium dizayn, Dolby Vision HDR video va 5G tezligi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-12-pro/iphone12-pro-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 24,
      name: 'iPhone 12',
      year: 2020,
      generation: 'mid',
      price: 399,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Binafsha', 'Ko‘k', 'Yashil', 'Pushti', 'Oq', 'Qora'],
      chip: 'A14 Bionic',
      display: '6.1" OLED Super Retina XDR',
      camera: '12MP Dual Tungi Rejim',
      desc: 'Yupqa korpus, OLED ekran va MagSafe aksessuarlar ekotizimi bilan.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/2021-iphone12-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 25,
      name: 'iPhone 12 mini',
      year: 2020,
      generation: 'mid',
      price: 349,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Binafsha', 'Ko‘k', 'Yashil', 'Pushti', 'Oq', 'Qora'],
      chip: 'A14 Bionic',
      display: '5.4" OLED Super Retina XDR',
      camera: '12MP Dual Kamera',
      desc: 'Cho‘ntakbop ixcham o‘lchamda to‘liq OLED ekran va flagman tezligi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/2021-iphone12-mini-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 26,
      name: 'iPhone 11 Pro Max',
      year: 2019,
      generation: 'classic',
      price: 449,
      storages: ['64GB', '256GB', '512GB'],
      colors: ['Yashil', 'Titanium', 'Oq', 'Qora'],
      chip: 'A13 Bionic',
      display: '6.5" Super Retina XDR',
      camera: '12MP Triple Uchlik Kamera',
      desc: 'Ilk uch kamerali Pro Max — Midnight Green rangi va mustahkam shisha dizayni.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/identify-iphone-11pro-max.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 27,
      name: 'iPhone 11 Pro',
      year: 2019,
      generation: 'classic',
      price: 399,
      storages: ['64GB', '256GB', '512GB'],
      colors: ['Yashil', 'Titanium', 'Oq', 'Qora'],
      chip: 'A13 Bionic',
      display: '5.8" Super Retina XDR',
      camera: '12MP Triple Uchlik Kamera',
      desc: 'Qulay 5.8 dyuymli OLED ekran va Tungi rejimli uchta professional linza.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/identify-iphone-11pro.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 28,
      name: 'iPhone 11',
      year: 2019,
      generation: 'classic',
      price: 329,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Binafsha', 'Yashil', 'Pushti', 'Oq', 'Qora'],
      chip: 'A13 Bionic',
      display: '6.1" Liquid Retina HD',
      camera: '12MP Dual Ultra-Wide',
      desc: 'Rang-barang dizayn, keng burchakli kamera va hamyonbop narx uyg‘unligi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/identify-iphone-11-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 29,
      name: 'iPhone XS Max',
      year: 2018,
      generation: 'classic',
      price: 319,
      storages: ['64GB', '256GB', '512GB'],
      colors: ['Titanium', 'Oq', 'Qora'],
      chip: 'A12 Bionic',
      display: '6.5" OLED Super Retina',
      camera: '12MP Dual Smart HDR',
      desc: 'Zanglamas po‘lat korpus, oltin rang va katta OLED displey.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-xs-max-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 30,
      name: 'iPhone XS',
      year: 2018,
      generation: 'classic',
      price: 279,
      storages: ['64GB', '256GB', '512GB'],
      colors: ['Titanium', 'Oq', 'Qora'],
      chip: 'A12 Bionic',
      display: '5.8" OLED Super Retina',
      camera: '12MP Dual Smart HDR',
      desc: 'Nafis 5.8 dyuymli korpus, tezkor Face ID va sifatli stereo ovoz.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-xs-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 31,
      name: 'iPhone XR',
      year: 2018,
      generation: 'classic',
      price: 249,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Ko‘k', 'Pushti', 'Binafsha', 'Oq', 'Qora'],
      chip: 'A12 Bionic',
      display: '6.1" Liquid Retina',
      camera: '12MP Portret Rejimli Kamera',
      desc: 'Yorqin ranglar palitrasi, Face ID va kundalik vazifalar uchun ajoyib tezlik.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-xr/identify-iphone-xr-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 32,
      name: 'iPhone X',
      year: 2017,
      generation: 'classic',
      price: 239,
      storages: ['64GB', '256GB'],
      colors: ['Oq', 'Qora'],
      chip: 'A11 Bionic',
      display: '5.8" OLED Super Retina',
      camera: '12MP Dual OIS Kamera',
      desc: 'Yubiley modeli — ilk romsiz OLED ekran va Face ID davrini boshlab bergan afsona.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-x-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 33,
      name: 'iPhone 8 Plus',
      year: 2017,
      generation: 'classic',
      price: 229,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Titanium', 'Oq', 'Qora', 'Pushti'],
      chip: 'A11 Bionic',
      display: '5.5" Retina HD True Tone',
      camera: '12MP Dual Portret Yoritish',
      desc: 'Touch ID tugmasi, shisha orqa panel va simsiz quvvatlashga ega klassik Plus.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-8-plus/iphone-8plus-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 34,
      name: 'iPhone 8',
      year: 2017,
      generation: 'classic',
      price: 199,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Titanium', 'Oq', 'Qora', 'Pushti'],
      chip: 'A11 Bionic',
      display: '4.7" Retina HD True Tone',
      camera: '12MP 4K 60fps Kamera',
      desc: 'Ixcham shisha korpus, Touch ID va simsiz zaryadlash qulayligi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-8/iphone-8-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 35,
      name: 'iPhone 7 Plus',
      year: 2016,
      generation: 'classic',
      price: 199,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Qora', 'Oq', 'Titanium', 'Pushti'],
      chip: 'A10 Fusion',
      display: '5.5" Retina HD',
      camera: '12MP Dual 2x Optik Zoom',
      desc: 'Apple’ning ilk ikki kamerali portret rejimi va suvdan himoyalangan korpusi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-7-plus/iphone7plus-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 36,
      name: 'iPhone 7',
      year: 2016,
      generation: 'classic',
      price: 169,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Qora', 'Oq', 'Titanium', 'Pushti'],
      chip: 'A10 Fusion',
      display: '4.7" Retina HD',
      camera: '12MP OIS Kamera',
      desc: 'Stereo dinamiklar, suvga chidamli dizayn va yengil kundalik foydalanish.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-7/iphone7-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 37,
      name: 'iPhone SE (2022)',
      year: 2022,
      generation: 'mid',
      price: 379,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Qora', 'Oq', 'Pushti'],
      chip: 'A15 Bionic',
      display: '4.7" Retina HD',
      camera: '12MP Smart HDR 4',
      desc: 'Klassik Touch ID korpusi ichida iPhone 13 darajasidagi kuchli A15 Bionic chipi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-se-3rd-gen-colors.png',
      isNew: false,
      isBestseller: false
    },
    {
      id: 38,
      name: 'iPhone SE (2020)',
      year: 2020,
      generation: 'mid',
      price: 259,
      storages: ['64GB', '128GB', '256GB'],
      colors: ['Qora', 'Oq', 'Pushti'],
      chip: 'A13 Bionic',
      display: '4.7" Retina HD',
      camera: '12MP Portret Kamera',
      desc: 'Tezkor A13 Bionic protsessori va qulay Touch ID barmoq izi skaneri bilan.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-se/iphone-se-2nd-gen-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 39,
      name: 'iPhone 6s',
      year: 2015,
      generation: 'classic',
      price: 139,
      storages: ['64GB', '128GB'],
      colors: ['Titanium', 'Oq', 'Qora', 'Pushti'],
      chip: 'A9',
      display: '4.7" Retina HD 3D Touch',
      camera: '12MP Live Photos 4K',
      desc: 'Kolleksionerlar va oddiy qo‘ng‘iroqlar uchun afsonaviy alyuminiy 7000 seriyali model.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-6s-colors.jpg',
      isNew: false,
      isBestseller: false
    },
    {
      id: 40,
      name: 'iPhone 6s Plus',
      year: 2015,
      generation: 'classic',
      price: 159,
      storages: ['64GB', '128GB'],
      colors: ['Titanium', 'Oq', 'Qora', 'Pushti'],
      chip: 'A9',
      display: '5.5" Retina HD 3D Touch',
      camera: '12MP OIS Live Photos',
      desc: 'Katta 5.5 dyuymli ekran, 3.5 mm audio raz’em va Touch ID qulayligi.',
      image: 'https://cdsassets.apple.com/live/7WUAS350/images/iphone/iphone-6splus-colors.jpg',
      isNew: false,
      isBestseller: false
    }
  ];

  // Application state
  let cart = loadFromStorage(CART_STORAGE_KEY, []);
  let currentUser = loadFromStorage(USER_STORAGE_KEY, null);
  let activeModalProduct = null;
  let selectedModalStorage = null;
  let selectedModalColor = null;

  // DOM References
  const pageLoader = document.getElementById('pageLoader');
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  const bestsellersGrid = document.getElementById('bestsellersGrid');
  const productsGrid = document.getElementById('productsGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsCount = document.getElementById('resultsCount');

  // Filter DOM
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const generationFilter = document.getElementById('generationFilter');
  const storageFilter = document.getElementById('storageFilter');
  const colorFilter = document.getElementById('colorFilter');
  const sortSelect = document.getElementById('sortSelect');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const emptyResetBtn = document.getElementById('emptyResetBtn');

  // Cart DOM
  const openCartBtn = document.getElementById('openCartBtn');
  const footerCartLink = document.getElementById('footerCartLink');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartBadge = document.getElementById('cartBadge');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');

  // Product Detail Modal DOM
  const productModal = document.getElementById('productModal');
  const modalProductContent = document.getElementById('modalProductContent');

  // Auth Modal DOM
  const openAuthBtn = document.getElementById('openAuthBtn');
  const footerAuthLink = document.getElementById('footerAuthLink');
  const authBtnLabel = document.getElementById('authBtnLabel');
  const authModal = document.getElementById('authModal');
  const authModalTitle = document.getElementById('authModalTitle');
  const authModalSubtitle = document.getElementById('authModalSubtitle');
  const authAlert = document.getElementById('authAlert');
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  const accountView = document.getElementById('accountView');
  const switchToLoginBtn = document.getElementById('switchToLoginBtn');
  const switchToRegisterBtn = document.getElementById('switchToRegisterBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  // =========================================================================
  // Helpers
  // =========================================================================

  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function formatUSD(amount) {
    return '$' + Number(amount).toLocaleString('en-US');
  }

  // Inline SVG fallback image so no broken image icon is ever displayed
  function createFallbackImage(title) {
    const safeTitle = String(title || 'iPhone').replace(/[<>&"']/g, '');
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="0 0 420 420">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5f5f7"/>
            <stop offset="100%" stop-color="#e4e4ea"/>
          </linearGradient>
          <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#111827"/>
            <stop offset="55%" stop-color="#1e3a8a"/>
            <stop offset="100%" stop-color="#0071e3"/>
          </linearGradient>
        </defs>
        <rect width="420" height="420" rx="28" fill="url(#bg)"/>
        <rect x="135" y="45" width="150" height="305" rx="28" fill="#1d1d1f"/>
        <rect x="143" y="53" width="134" height="289" rx="22" fill="url(#screen)"/>
        <rect x="182" y="63" width="56" height="14" rx="7" fill="#09090b"/>
        <text x="210" y="382" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" fill="#1d1d1f">${safeTitle}</text>
      </svg>
    `.trim();
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function attachFallbackHandlers(root = document) {
    const images = root.querySelectorAll('img[data-fallback]');
    images.forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = createFallbackImage(img.dataset.fallback);
      });
    });
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // =========================================================================
  // Product Rendering
  // =========================================================================

  function createProductCard(product) {
    const defaultStorage = product.storages[0];
    const defaultColor = product.colors[0];

    let badgeHtml = `<span class="product-badge">${product.generation === 'new' ? 'Yangi avlod' : product.generation === 'mid' ? 'O‘rta avlod' : 'Klassik'}</span>`;
    if (product.isNew) {
      badgeHtml = `<span class="product-badge is-new">Yangi</span>`;
    } else if (product.isBestseller) {
      badgeHtml = `<span class="product-badge is-bestseller">Xit savdo</span>`;
    }

    const colorDots = product.colors
      .map((colorKey) => {
        const info = COLOR_MAP[colorKey] || { label: colorKey, hex: '#888' };
        return `<span class="color-dot" style="background:${info.hex}" title="${escapeHtml(info.label)}"></span>`;
      })
      .join('');

    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-badges">
        ${badgeHtml}
        <span class="product-year">${product.year}</span>
      </div>

      <div class="product-img-wrap" data-action="details" data-id="${product.id}">
        <img
          src="${product.image}"
          alt="${escapeHtml(product.name)}"
          class="product-img"
          loading="lazy"
          data-fallback="${escapeHtml(product.name)}"
        >
      </div>

      <h3 class="product-title">${escapeHtml(product.name)}</h3>
      <p class="product-desc">${escapeHtml(product.desc)}</p>

      <div class="product-specs-mini">
        <span class="storage-pill">${escapeHtml(product.storages.join(' / '))}</span>
        <div class="color-dots" aria-label="Mavjud ranglar">${colorDots}</div>
      </div>

      <div class="product-price-row">
        <span class="product-price">${formatUSD(product.price)}</span>
        <span class="product-price-note">${escapeHtml(defaultStorage)} dan</span>
      </div>

      <div class="product-actions">
        <button
          type="button"
          class="btn btn-primary btn-sm"
          data-action="buy"
          data-id="${product.id}"
          data-storage="${escapeHtml(defaultStorage)}"
          data-color="${escapeHtml(defaultColor)}"
        >Sotib olish</button>
        <button
          type="button"
          class="btn btn-secondary btn-sm"
          data-action="details"
          data-id="${product.id}"
        >Batafsil</button>
      </div>
    `;

    attachFallbackHandlers(card);
    return card;
  }

  function renderFeaturedSections() {
    const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

    newArrivalsGrid.innerHTML = '';
    newArrivals.forEach((p) => newArrivalsGrid.appendChild(createProductCard(p)));

    bestsellersGrid.innerHTML = '';
    bestsellers.forEach((p) => bestsellersGrid.appendChild(createProductCard(p)));
  }

  function getFilteredProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const generation = generationFilter.value;
    const storage = storageFilter.value;
    const color = colorFilter.value;
    const sort = sortSelect.value;

    const filtered = PRODUCTS.filter((product) => {
      const matchesName = product.name.toLowerCase().includes(query) || product.desc.toLowerCase().includes(query);
      const matchesGen = generation === 'all' || product.generation === generation;
      const matchesStorage = storage === 'all' || product.storages.includes(storage);
      const matchesColor = color === 'all' || product.colors.includes(color);
      return matchesName && matchesGen && matchesStorage && matchesColor;
    });

    filtered.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'newest') return b.year - a.year || a.id - b.id;
      if (sort === 'name-asc') return a.name.localeCompare(b.name);
      return a.id - b.id;
    });

    return filtered;
  }

  function renderCatalog() {
    const list = getFilteredProducts();
    productsGrid.innerHTML = '';

    const hasActiveFilters =
      searchInput.value.trim() !== '' ||
      generationFilter.value !== 'all' ||
      storageFilter.value !== 'all' ||
      colorFilter.value !== 'all' ||
      sortSelect.value !== 'featured';

    clearSearchBtn.hidden = searchInput.value.trim() === '';
    resetFiltersBtn.hidden = !hasActiveFilters;

    resultsCount.textContent = `${PRODUCTS.length} ta modeldan ${list.length} tasi ko‘rsatilmoqda`;

    if (list.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    list.forEach((product) => fragment.appendChild(createProductCard(product)));
    productsGrid.appendChild(fragment);
  }

  function resetAllFilters() {
    searchInput.value = '';
    generationFilter.value = 'all';
    storageFilter.value = 'all';
    colorFilter.value = 'all';
    sortSelect.value = 'featured';
    renderCatalog();
  }

  // =========================================================================
  // Product Detail Modal
  // =========================================================================

  function computeVariantPrice(product, storage) {
    const baseStorage = product.storages[0];
    const baseExtra = STORAGE_SURCHARGE[baseStorage] ?? 0;
    const chosenExtra = STORAGE_SURCHARGE[storage] ?? 0;
    return product.price + Math.max(0, chosenExtra - baseExtra);
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    activeModalProduct = product;
    selectedModalStorage = product.storages[0];
    selectedModalColor = product.colors[0];

    renderProductModalContent();
    openModal(productModal);
  }

  function renderProductModalContent() {
    const p = activeModalProduct;
    if (!p) return;

    const currentPrice = computeVariantPrice(p, selectedModalStorage);
    const storageOptions = p.storages
      .map(
        (st) =>
          `<button type="button" class="option-pill ${st === selectedModalStorage ? 'active' : ''}" data-select-storage="${escapeHtml(st)}">${escapeHtml(st)}</button>`
      )
      .join('');

    const colorOptions = p.colors
      .map((col) => {
        const info = COLOR_MAP[col] || { label: col, hex: '#888' };
        return `
          <button type="button" class="option-pill ${col === selectedModalColor ? 'active' : ''}" data-select-color="${escapeHtml(col)}">
            <span class="color-dot" style="background:${info.hex}; vertical-align:middle; margin-right:6px;"></span>${escapeHtml(col)}
          </button>
        `;
      })
      .join('');

    modalProductContent.innerHTML = `
      <div class="modal-img-box">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" data-fallback="${escapeHtml(p.name)}">
      </div>
      <div class="modal-product-info">
        <span class="section-tag">${p.year}-yil modeli</span>
        <h2 id="modalProductTitle">${escapeHtml(p.name)}</h2>
        <div class="modal-product-price">${formatUSD(currentPrice)}</div>
        <p class="modal-product-desc">${escapeHtml(p.desc)}</p>

        <div class="modal-specs-list">
          <div class="spec-chip"><span>Protsessor</span><strong>${escapeHtml(p.chip)}</strong></div>
          <div class="spec-chip"><span>Displey</span><strong>${escapeHtml(p.display)}</strong></div>
          <div class="spec-chip"><span>Kamera</span><strong>${escapeHtml(p.camera)}</strong></div>
          <div class="spec-chip"><span>Kafolat</span><strong>1 yil rasmiy</strong></div>
        </div>

        <div class="selector-block">
          <span class="selector-label">Xotira hajmini tanlang:</span>
          <div class="option-pills">${storageOptions}</div>
        </div>

        <div class="selector-block">
          <span class="selector-label">Rangni tanlang:</span>
          <div class="option-pills">${colorOptions}</div>
        </div>

        <button type="button" class="btn btn-primary btn-full" id="modalAddToCartBtn">
          Savatchaga qo‘shish — ${formatUSD(currentPrice)}
        </button>
      </div>
    `;

    attachFallbackHandlers(modalProductContent);
  }

  // =========================================================================
  // Shopping Cart (localStorage)
  // =========================================================================

  function addToCart(productId, storage, color) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenStorage = storage || product.storages[0];
    const chosenColor = color || product.colors[0];
    const unitPrice = computeVariantPrice(product, chosenStorage);
    const key = `${product.id}_${chosenStorage}_${chosenColor}`;

    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        storage: chosenStorage,
        color: chosenColor,
        price: unitPrice,
        image: product.image,
        qty: 1
      });
    }

    saveToStorage(CART_STORAGE_KEY, cart);
    renderCart();
    showToast(`${product.name} (${chosenStorage}) savatchaga qo‘shildi`, 'success');
  }

  function updateCartQty(key, delta) {
    const item = cart.find((c) => c.key === key);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((c) => c.key !== key);
    }

    saveToStorage(CART_STORAGE_KEY, cart);
    renderCart();
  }

  function removeFromCart(key) {
    cart = cart.filter((c) => c.key !== key);
    saveToStorage(CART_STORAGE_KEY, cart);
    renderCart();
    showToast('Mahsulot savatchadan o‘chirildi', 'info');
  }

  function clearCart() {
    if (cart.length === 0) return;
    cart = [];
    saveToStorage(CART_STORAGE_KEY, cart);
    renderCart();
    showToast('Savatcha tozalandi', 'info');
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartBadge.textContent = totalCount;
    cartTotalEl.textContent = formatUSD(totalPrice);

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p style="font-size:1.05rem; font-weight:600; color:#1d1d1f; margin-bottom:6px;">Savatchangiz hozircha bo‘sh</p>
          <p style="font-size:0.88rem;">Yoqqan iPhone modelini tanlab, "Sotib olish" tugmasini bosing.</p>
        </div>
      `;
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = '0.55';
      return;
    }

    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';

    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img
            src="${item.image}"
            alt="${escapeHtml(item.name)}"
            class="cart-item-img"
            data-fallback="${escapeHtml(item.name)}"
          >
          <div class="cart-item-info">
            <h4>${escapeHtml(item.name)}</h4>
            <div class="cart-item-meta">${escapeHtml(item.storage)} • ${escapeHtml(item.color)}</div>
            <div class="cart-qty-controls">
              <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(item.key)}" aria-label="Kamaytirish">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(item.key)}" aria-label="Oshirish">+</button>
            </div>
          </div>
          <div class="cart-item-right">
            <strong>${formatUSD(item.price * item.qty)}</strong>
            <button type="button" class="cart-remove-btn" data-cart-remove="${escapeHtml(item.key)}">O‘chirish</button>
          </div>
        </div>
      `
      )
      .join('');

    attachFallbackHandlers(cartItemsContainer);
  }

  function handleCheckout() {
    if (cart.length === 0) {
      showToast('Savatchangiz bo‘sh', 'error');
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const buyerName = currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Hurmatli mijoz';

    cart = [];
    saveToStorage(CART_STORAGE_KEY, cart);
    renderCart();
    closeCartDrawer();
    showToast(`${buyerName}, ${itemsCount} ta mahsulot (${formatUSD(total)}) uchun buyurtmangiz qabul qilindi!`, 'success');
  }

  // =========================================================================
  // Registration & Login (Demo LocalStorage Auth)
  // =========================================================================

  function setAuthView(mode) {
    hideAuthAlert();
    clearAuthErrors();

    if (currentUser && mode === 'auto') {
      registerForm.hidden = true;
      loginForm.hidden = true;
      accountView.hidden = false;
      authModalTitle.textContent = 'Shaxsiy kabinet';
      authModalSubtitle.textContent = 'iPhone Store foydalanuvchi ma’lumotlari';
      document.getElementById('accountAvatar').textContent =
        (currentUser.firstName[0] + currentUser.lastName[0]).toUpperCase();
      document.getElementById('accountFullName').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
      document.getElementById('accountEmail').textContent = currentUser.email;
      document.getElementById('accountPhone').textContent = currentUser.phone;
      return;
    }

    accountView.hidden = true;
    if (mode === 'login') {
      registerForm.hidden = true;
      loginForm.hidden = false;
      authModalTitle.textContent = 'Hisobga kirish';
      authModalSubtitle.textContent = 'Ro‘yxatdan o‘tgan email va parolingizni kiriting (Demo)';
    } else {
      loginForm.hidden = true;
      registerForm.hidden = false;
      authModalTitle.textContent = 'Ro‘yxatdan o‘tish';
      authModalSubtitle.textContent = 'iPhone Store shaxsiy hisobingizni yarating (Demo rejim)';
    }
  }

  function showAuthAlert(message, type) {
    authAlert.textContent = message;
    authAlert.className = `auth-alert ${type}`;
    authAlert.hidden = false;
  }

  function hideAuthAlert() {
    authAlert.hidden = true;
    authAlert.textContent = '';
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(errorId);
    if (input) input.classList.toggle('input-error', Boolean(message));
    if (errEl) errEl.textContent = message || '';
  }

  function clearAuthErrors() {
    const pairs = [
      ['regFirstName', 'errFirstName'],
      ['regLastName', 'errLastName'],
      ['regEmail', 'errEmail'],
      ['regPhone', 'errPhone'],
      ['regPassword', 'errPassword'],
      ['regConfirmPassword', 'errConfirmPassword'],
      ['loginEmail', 'errLoginEmail'],
      ['loginPassword', 'errLoginPassword']
    ];
    pairs.forEach(([inputId, errId]) => setFieldError(inputId, errId, ''));
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function updateNavbarAuthLabel() {
    authBtnLabel.textContent = currentUser ? currentUser.firstName : 'Ro‘yxatdan o‘tish';
  }

  function handleRegisterSubmit(event) {
    event.preventDefault();
    clearAuthErrors();
    hideAuthAlert();

    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    let valid = true;

    if (firstName.length < 2) {
      setFieldError('regFirstName', 'errFirstName', 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.');
      valid = false;
    }
    if (lastName.length < 2) {
      setFieldError('regLastName', 'errLastName', 'Familiya kamida 2 ta harfdan iborat bo‘lishi kerak.');
      valid = false;
    }
    if (!isValidEmail(email)) {
      setFieldError('regEmail', 'errEmail', 'To‘g‘ri email manzilini kiriting.');
      valid = false;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setFieldError('regPhone', 'errPhone', 'Telefon raqamini to‘g‘ri kiriting (+998 90 123 45 67).');
      valid = false;
    }
    if (password.length < 6) {
      setFieldError('regPassword', 'errPassword', 'Parol kamida 6 ta belgidan iborat bo‘lishi kerak.');
      valid = false;
    }
    if (password !== confirmPassword) {
      setFieldError('regConfirmPassword', 'errConfirmPassword', 'Parollar bir-biriga mos kelmadi.');
      valid = false;
    }

    if (!valid) {
      showAuthAlert('Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.', 'error');
      return;
    }

    currentUser = { firstName, lastName, email, phone, password };
    saveToStorage(USER_STORAGE_KEY, currentUser);
    updateNavbarAuthLabel();
    showAuthAlert(`Tabriklaymiz, ${firstName}! Demo hisobingiz muvaffaqiyatli yaratildi.`, 'success');
    showToast(`Xush kelibsiz, ${firstName}!`, 'success');
    registerForm.reset();

    setTimeout(() => {
      setAuthView('auto');
    }, 900);
  }

  function handleLoginSubmit(event) {
    event.preventDefault();
    clearAuthErrors();
    hideAuthAlert();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!isValidEmail(email)) {
      setFieldError('loginEmail', 'errLoginEmail', 'To‘g‘ri email manzilini kiriting.');
      return;
    }
    if (password.length < 6) {
      setFieldError('loginPassword', 'errLoginPassword', 'Parol kamida 6 ta belgi bo‘lishi kerak.');
      return;
    }

    const savedUser = loadFromStorage(USER_STORAGE_KEY, null);
    if (savedUser && savedUser.email.toLowerCase() === email.toLowerCase() && savedUser.password === password) {
      currentUser = savedUser;
      updateNavbarAuthLabel();
      showAuthAlert('Tizimga muvaffaqiyatli kirdingiz!', 'success');
      showToast(`Xush kelibsiz, ${currentUser.firstName}!`, 'success');
      setTimeout(() => setAuthView('auto'), 700);
    } else if (!savedUser) {
      showAuthAlert('Hali demo hisob yaratilmagan. Avval ro‘yxatdan o‘ting.', 'error');
    } else {
      showAuthAlert('Email yoki parol noto‘g‘ri.', 'error');
    }
  }

  // =========================================================================
  // Modal & Drawer Helpers
  // =========================================================================

  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    if (productModal.hidden && authModal.hidden && cartDrawer.hidden) {
      document.body.classList.remove('modal-open');
    }
  }

  function openCartDrawer() {
    cartDrawer.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeCartDrawer() {
    cartDrawer.hidden = true;
    if (productModal.hidden && authModal.hidden) {
      document.body.classList.remove('modal-open');
    }
  }

  // =========================================================================
  // UI Interactions (Scroll, FAQ, Contact, Mobile Menu)
  // =========================================================================

  function setupScrollEffects() {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add('revealed'));
    }

    // Highlight active nav link by section visibility
    const sections = ['hero', 'products', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.nav-link');

    if ('IntersectionObserver' in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((s) => navObserver.observe(s));
    }
  }

  function setupFAQ() {
    const faqList = document.getElementById('faqList');
    faqList.addEventListener('click', (event) => {
      const btn = event.target.closest('.faq-question');
      if (!btn) return;

      const item = btn.parentElement;
      const isOpen = item.classList.contains('active');

      faqList.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('active');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    const contactStatus = document.getElementById('contactStatus');

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (name.length < 2 || !isValidEmail(email) || message.length < 5) {
        contactStatus.textContent = 'Iltimos, ism, to‘g‘ri email va xabar matnini kiriting.';
        contactStatus.className = 'form-status error';
        return;
      }

      contactStatus.textContent = `Rahmat, ${name}! Xabaringiz qabul qilindi, mutaxassisimiz tez orada bog‘lanadi.`;
      contactStatus.className = 'form-status success';
      showToast('Xabaringiz yuborildi!', 'success');
      contactForm.reset();
    });
  }

  // =========================================================================
  // Event Delegation & Initialization
  // =========================================================================

  function bindEvents() {
    // Search and filters
    searchInput.addEventListener('input', renderCatalog);
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      renderCatalog();
      searchInput.focus();
    });
    generationFilter.addEventListener('change', renderCatalog);
    storageFilter.addEventListener('change', renderCatalog);
    colorFilter.addEventListener('change', renderCatalog);
    sortSelect.addEventListener('change', renderCatalog);
    resetFiltersBtn.addEventListener('click', resetAllFilters);
    emptyResetBtn.addEventListener('click', resetAllFilters);

    // Product card actions (Buy & Details) across all 3 grids
    document.addEventListener('click', (event) => {
      const buyBtn = event.target.closest('[data-action="buy"]');
      if (buyBtn) {
        addToCart(Number(buyBtn.dataset.id), buyBtn.dataset.storage, buyBtn.dataset.color);
        return;
      }

      const detailTrigger = event.target.closest('[data-action="details"]');
      if (detailTrigger) {
        openProductModal(Number(detailTrigger.dataset.id));
        return;
      }

      const closeTarget = event.target.closest('[data-close-modal]');
      if (closeTarget) {
        const modal = document.getElementById(closeTarget.dataset.closeModal);
        if (modal) closeModal(modal);
      }
    });

    // Product detail modal option selectors & Add to Cart
    modalProductContent.addEventListener('click', (event) => {
      const storageBtn = event.target.closest('[data-select-storage]');
      if (storageBtn) {
        selectedModalStorage = storageBtn.dataset.selectStorage;
        renderProductModalContent();
        return;
      }

      const colorBtn = event.target.closest('[data-select-color]');
      if (colorBtn) {
        selectedModalColor = colorBtn.dataset.selectColor;
        renderProductModalContent();
        return;
      }

      if (event.target.closest('#modalAddToCartBtn') && activeModalProduct) {
        addToCart(activeModalProduct.id, selectedModalStorage, selectedModalColor);
        closeModal(productModal);
        openCartDrawer();
      }
    });

    // Cart controls
    openCartBtn.addEventListener('click', openCartDrawer);
    footerCartLink.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    cartBackdrop.addEventListener('click', closeCartDrawer);
    checkoutBtn.addEventListener('click', handleCheckout);
    clearCartBtn.addEventListener('click', clearCart);

    cartItemsContainer.addEventListener('click', (event) => {
      const incBtn = event.target.closest('[data-cart-inc]');
      if (incBtn) {
        updateCartQty(incBtn.dataset.cartInc, 1);
        return;
      }
      const decBtn = event.target.closest('[data-cart-dec]');
      if (decBtn) {
        updateCartQty(decBtn.dataset.cartDec, -1);
        return;
      }
      const removeBtn = event.target.closest('[data-cart-remove]');
      if (removeBtn) {
        removeFromCart(removeBtn.dataset.cartRemove);
      }
    });

    // Auth modal & forms
    const openAuth = () => {
      setAuthView(currentUser ? 'auto' : 'register');
      openModal(authModal);
    };
    openAuthBtn.addEventListener('click', openAuth);
    footerAuthLink.addEventListener('click', openAuth);
    switchToLoginBtn.addEventListener('click', () => setAuthView('login'));
    switchToRegisterBtn.addEventListener('click', () => setAuthView('register'));
    registerForm.addEventListener('submit', handleRegisterSubmit);
    loginForm.addEventListener('submit', handleLoginSubmit);

    logoutBtn.addEventListener('click', () => {
      currentUser = null;
      localStorage.removeItem(USER_STORAGE_KEY);
      updateNavbarAuthLabel();
      setAuthView('register');
      showToast('Hisobdan chiqdingiz', 'info');
    });

    // Toggle password visibility (eye button)
    document.querySelectorAll('.toggle-password').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        if (!target) return;
        const isPassword = target.type === 'password';
        target.type = isPassword ? 'text' : 'password';
        btn.setAttribute('aria-label', isPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish');
      });
    });

    // Mobile hamburger menu
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburgerBtn.classList.toggle('open', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburgerBtn.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });

    // Escape key closes open overlays
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!productModal.hidden) closeModal(productModal);
      if (!authModal.hidden) closeModal(authModal);
      if (!cartDrawer.hidden) closeCartDrawer();
    });
  }

  function init() {
    attachFallbackHandlers(document);
    renderFeaturedSections();
    renderCatalog();
    renderCart();
    updateNavbarAuthLabel();
    setupScrollEffects();
    setupFAQ();
    setupContactForm();
    bindEvents();

    // Hide loading screen smoothly
    setTimeout(() => {
      pageLoader.classList.add('hidden');
    }, 350);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

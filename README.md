# iPhone Store — Premium Online Shop

Zamonaviy, minimalistik va to‘liq responsive **iPhone Store** internet-do‘koni loyihasi. Apple dizayn falsafasidan ilhomlanib, sof **HTML5**, **CSS3** va **Vanilla JavaScript** yordamida yaratilgan (hech qanday framework, bundler yoki backend talab qilinmaydi).

---

## Loyiha tarkibi

```text
iphone/
├── index.html   # Asosiy HTML tuzilma, barcha bo‘limlar va modallar
├── style.css    # Apple uslubidagi premium dizayn, animatsiyalar va responsive media queries
├── script.js    # 40 ta iPhone modeli katalogi, qidiruv/filter, savatcha (localStorage) va ro‘yxatdan o‘tish
└── README.md    # Loyiha haqida ma'lumot va GitHub / Netlify deploy qo‘llanmasi
```

---

## Asosiy imkoniyatlar

- **40 ta original iPhone modeli** (`iPhone 6s` dan `iPhone 17 Pro Max` va `iPhone Air` gacha) — har biri uchun Apple rasmiy serverlaridan olingan HTTPS mahsulot rasmlari va xatolikka qarshi fallback mexanizmi.
- **Real-time qidiruv va filtrlash**: model nomi bo‘yicha qidirish, narx bo‘yicha saralash, avlod (yangi/eski) bo‘yicha filter, xotira hajmi va ranglar bo‘yicha filter.
- **Savatcha (Shopping Cart)**: mahsulot qo‘shish, sonini oshirish/kamaytirish, o‘chirish, umumiy summani avtomatik hisoblash, `localStorage` orqali saqlash va buyurtmani tasdiqlash.
- **Ro‘yxatdan o‘tish va Kirish (Demo Auth)**: maydonlarni tekshirish (validation), email va parol mosligini nazorat qilish, parolni ko‘rsatish/yashirish tugmasi, xabarlar.
- **To‘liq Responsive dizayn**: Desktop (4 ustun), Tablet (2–3 ustun) va Mobile (1–2 ustun + hamburger menyu).
- **Qo‘shimcha bo‘limlar**: Eng ko‘p sotilganlar, Yangi kelgan modellar, Apple haqida, Nega biz, Mijozlar fikrlari, FAQ akkordeon, Aloqa formasi va Footer.

---

## Mahalliy kompyuterda ishga tushirish

1. Loyiha papkasini oching.
2. `index.html` faylini istalgan zamonaviy brauzerda (Chrome, Edge, Safari, Firefox) oching — yoki VS Code **Live Server** kengaytmasi orqali ishga tushiring.

---

## GitHub’ga yuklash (Bosqichma-bosqich)

1. [GitHub](https://github.com) hisobingizga kiring va **New repository** tugmasini bosing.
2. Repository nomi sifatida masalan `iphone-store` kiriting, **Public** ni tanlang va **Create repository** ni bosing.
3. Terminalni loyiha papkasida (`iphone/`) oching va quyidagi buyruqlarni ketma-ket bajaring:

```bash
git init
git add .
git commit -m "Initial commit: iPhone Store premium online shop"
git branch -M main
git remote add origin https://github.com/SIZNING_USERNAME/iphone-store.git
git push -u origin main
```

### GitHub Pages orqali yoqish (ixtiyoriy)
1. GitHub repository sahifasida **Settings → Pages** bo‘limiga o‘ting.
2. **Source** qismida `Deploy from a branch` ni tanlang.
3. **Branch** sifatida `main` va papka sifatida `/ (root)` ni belgilab, **Save** tugmasini bosing.
4. Bir necha daqiqadan so‘ng saytingiz `https://SIZNING_USERNAME.github.io/iphone-store/` manzilida ochiladi.

---

## Netlify orqali deploy qilish (Bosqichma-bosqich)

### 1-usul: GitHub orqali avtomatik deploy (Tavsiya etiladi)
1. [Netlify](https://app.netlify.com) saytiga kiring (GitHub hisobingiz bilan kirish eng qulayi).
2. **Add new site → Import an existing project** tugmasini bosing.
3. **Deploy with GitHub** ni tanlang va `iphone-store` repository’sini belgilang.
4. Build sozlamalari:
   - **Branch to deploy:** `main`
   - **Build command:** *(bo‘sh qoldiring — statik HTML/CSS/JS loyiha)*
   - **Publish directory:** `.` *(yoki bo‘sh qoldiring)*
5. **Deploy site** tugmasini bosing. Sayt bir necha soniyada tayyor bo‘ladi va `https://xxxx.netlify.app` manzili beriladi.
6. Keyinchalik `git push` qilganingizda Netlify saytni avtomatik yangilab turadi.

### 2-usul: Drag & Drop (Tezkor usul)
1. [app.netlify.com/drop](https://app.netlify.com/drop) sahifasini oching.
2. `index.html`, `style.css`, `script.js` va `README.md` joylashgan `iphone` papkasini to‘g‘ridan-to‘g‘ri brauzer oynasiga sudrab tashlang.
3. Bir necha soniya ichida saytingiz internetga joylanadi.

# NeoDent — редизайн сайту

Статичний сайт стоматологічної клініки NeoDent (Кривий Ріг) на [Astro](https://astro.build).
Увесь контент (послуги, лікарі, відгуки, контакти) перенесено з оригінального сайту neodent.com.ua без вигаданих фактів.

## Запуск

```bash
npm install
npm run dev      # локальна розробка: http://localhost:4321
npm run build    # збірка у dist/
npm run preview  # перегляд зібраної версії
```

## Структура

- `src/data/` — факти клініки: `site.ts` (контакти, графік, меню), `services.ts` (10 послуг), `doctors.ts`, `reviews.ts`.
- `src/components/` — компоненти дизайн-системи (Header, Footer, BookingForm, Gallery, CtaBand тощо).
- `src/styles/global.css` — токени (кольори бренду, типографіка, відступи), кнопки, поля форм.
- `src/views/` — сторінки; маршрути в `src/pages/` (та `src/pages/ru/`) збігаються з оригінальними URL (`/implantacija`, `/ru/doctors`, `/contact` …).
- `src/assets/` — зображення (оптимізуються під час збірки в AVIF/WebP).

## Мовні версії

Як і на оригінальному сайті, є українська (основна, без префікса) та російська (`/ru/...`) версії.

- `src/i18n/index.ts` — визначення мови за URL, побудова посилань (`lp('ru', '/contact')` → `/ru/contact`), спільні рядки інтерфейсу.
- `src/data/l10n.ts` — доступ до даних потрібною мовою; російські тексти послуг і лікарів — у `services.ru.ts` та `doctors.ru.ts`.
- `src/views/` — шаблони сторінок; `src/pages/*.astro` і `src/pages/ru/*.astro` лише підключають їх.
- Тексти, що належать одній сторінці, лежать у самому шаблоні в об’єкті `T = { uk: {...}, ru: {...} }`.
- Відгуки показуються мовою оригіналу в обох версіях. Листи клініці з форм — українською.

## Форми

Форми запису та відгуку надсилають JSON методом POST на адресу з `PUBLIC_FORM_ENDPOINT`
(змінна середовища під час збірки) або `site.formEndpoint` у `src/data/site.ts`.
Якщо адресу не задано, відкривається поштовий клієнт із заповненим листом на `info@neodent.com.ua`.

## Аналітика

Google Tag Manager (`GTM-N3WQCQH`) підключається лише на домені neodent.com.ua і після завантаження сторінки.
У `dataLayer` передаються події `call` (клік по телефону), `booking_open` та `form_submit`.

## Попередній перегляд на GitHub Pages

Workflow `.github/workflows/pages.yml` збирає сайт і публікує його на `https://<власник>.github.io/<репозиторій>/`
після кожного пушу в робочу гілку (або вручну: Actions → Deploy preview to GitHub Pages → Run workflow).
Одноразово потрібно ввімкнути: Settings → Pages → Build and deployment → Source: **GitHub Actions**.

Для цієї збірки задаються `SITE_URL` і `BASE_PATH` (сайт працює з підшляхом `/neodent/`), а сторінки позначаються `noindex`,
щоб копія не потрапила в пошук. Звичайна збірка (`npm run build`) — для домену neodent.com.ua, з кореня.

## Деплой

Збірка використовує `build.format: 'file'`: сторінки генеруються як `implantacija.html` тощо.
На сервері потрібно віддавати `/implantacija` → `implantacija.html`, `/ru` → `ru.html`, `/ru/contact` → `ru/contact.html` (у Nginx: `try_files $uri $uri.html $uri/ =404;`;
Netlify, Vercel і Cloudflare Pages роблять це автоматично). `404.html` — сторінка помилки.

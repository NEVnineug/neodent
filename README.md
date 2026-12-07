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
- `src/pages/` — сторінки; URL збігаються з оригінальними (`/implantacija`, `/doctors`, `/contact` …).
- `src/assets/` — зображення (оптимізуються під час збірки в AVIF/WebP).

## Форми

Форми запису та відгуку надсилають JSON методом POST на адресу з `PUBLIC_FORM_ENDPOINT`
(змінна середовища під час збірки) або `site.formEndpoint` у `src/data/site.ts`.
Якщо адресу не задано, відкривається поштовий клієнт із заповненим листом на `info@neodent.com.ua`.

## Аналітика

Google Tag Manager (`GTM-N3WQCQH`) підключається лише на домені neodent.com.ua і після завантаження сторінки.
У `dataLayer` передаються події `call` (клік по телефону), `booking_open` та `form_submit`.

## Деплой

Збірка використовує `build.format: 'file'`: сторінки генеруються як `implantacija.html` тощо.
На сервері потрібно віддавати `/implantacija` → `implantacija.html` (у Nginx: `try_files $uri $uri.html $uri/ =404;`;
Netlify, Vercel і Cloudflare Pages роблять це автоматично). `404.html` — сторінка помилки.

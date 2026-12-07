/**
 * Two language versions, as on the original site:
 * Ukrainian (default, no prefix) and Russian (/ru/...).
 */
export type Lang = 'uk' | 'ru';
export const langs: Lang[] = ['uk', 'ru'];

export const htmlLang: Record<Lang, string> = { uk: 'uk', ru: 'ru' };
export const ogLocale: Record<Lang, string> = { uk: 'uk_UA', ru: 'ru_UA' };

/**
 * Deploy base path ('' in production, e.g. '/neodent' for a GitHub Pages preview).
 * Every internal link goes through lp()/withBase() so the site works under either.
 */
const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
export const withBase = (path: string) => BASE + path;
const stripBase = (p: string) => (BASE && (p === BASE || p.startsWith(BASE + '/')) ? p.slice(BASE.length) || '/' : p);

/** Language of the page being rendered, from its URL. */
export function getLang(url: URL | string): Lang {
  const p = stripBase(typeof url === 'string' ? url : url.pathname);
  return /^\/ru(\/|\.html$|$)/.test(p) ? 'ru' : 'uk';
}

/** Path without the language prefix and the .html suffix: '/ru/contact.html' → '/contact'. */
export function basePath(url: URL | string): string {
  const p = stripBase(typeof url === 'string' ? url : url.pathname).replace(/\.html$/, '').replace(/\/index$/, '');
  const stripped = p.replace(/^\/ru(?=\/|$)/, '');
  return stripped.replace(/\/$/, '') || '/';
}

/** Localised link: lp('ru', '/contact') → '/ru/contact', lp('ru', '/') → '/ru'. Keeps #hash. */
export function lp(lang: Lang, path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const [p, hash] = path.split('#');
  const out = lang === 'uk' ? p || '/' : p === '/' || p === '' ? '/ru' : '/ru' + p;
  return withBase(out) + (hash ? `#${hash}` : '');
}

/** Interface strings shared by components. */
export const ui = {
  uk: {
    langName: 'Українська',
    langShort: 'Укр',
    langLabel: 'Мова сайту',
    skip: 'Перейти до змісту',
    home: 'Головна',
    toHome: 'NeoDent — на головну',
    mainMenu: 'Головне меню',
    mobileMenu: 'Мобільне меню',
    menu: 'Меню',
    openMenu: 'Відкрити меню',
    closeMenu: 'Закрити меню',
    close: 'Закрити',
    services: 'Послуги',
    showAllServices: 'Показати всі послуги',
    allServices: 'Усі послуги',
    megaPromoTitle: 'Не знаєте, з чого почати?',
    megaPromoText: 'Запишіться на комплексний огляд порожнини рота — лікар оцінить стан зубів і складе план лікування.',
    bookCheckup: 'Записатися на огляд',
    book: 'Записатися',
    call: 'Зателефонувати',
    quickActions: 'Швидкі дії',
    footerAbout: 'Діагностика та лікування зубів для всієї родини в Кривому Розі.',
    clinic: 'Клініка',
    ourDoctors: 'Наші лікарі',
    aboutClinic: 'Про клініку',
    certificates: 'Сертифікати',
    reviews: 'Відгуки',
    contacts: 'Контакти',
    rights: 'Усі права захищені.',
    toTop: 'Нагору',
    bookingLabel: 'Запис на прийом',
    bookingAsideTitle: 'Запрошуємо на комплексний огляд порожнини рота',
    bookingAsideText:
      'На професійному стоматологічному обладнанні. Залиште номер — адміністратор передзвонить і підбере зручний час.',
    orCall: 'Або зателефонуйте:',
    formName: 'Ваше ім’я',
    formNamePh: 'Як до вас звертатися',
    formPhone: 'Телефон',
    formService: 'Напрям',
    formCheckup: 'Комплексний огляд',
    formDoctor: 'Лікар',
    formAnyDoctor: 'Будь-який лікар',
    formComment: 'Коментар',
    formCommentPh: 'Що вас турбує або зручний час для дзвінка',
    formNote: 'Ми передзвонимо, щоб підтвердити час візиту.',
    ctaTitle: 'Запрошуємо на комплексний огляд',
    ctaText:
      'Пройдіть огляд порожнини рота на професійному стоматологічному обладнанні. Залиште номер — адміністратор передзвонить і підбере зручний час.',
    ctaOnline: 'Онлайн-запис',
    more: 'Детальніше',
    moreAria: 'детальніше',
    experience: 'досвіду',
    bookDoctor: 'Записатися до лікаря',
    crumbs: 'Навігаційний ланцюжок',
    lbView: 'Перегляд зображення',
    lbPrev: 'Попереднє зображення',
    lbNext: 'Наступне зображення',
    galleryStrip: 'Галерея, прокручується горизонтально',
    mapTitle: 'Стоматологія NeoDent на Google Maps',
  },
  ru: {
    langName: 'Русский',
    langShort: 'Рус',
    langLabel: 'Язык сайта',
    skip: 'Перейти к содержанию',
    home: 'Главная',
    toHome: 'NeoDent — на главную',
    mainMenu: 'Главное меню',
    mobileMenu: 'Мобильное меню',
    menu: 'Меню',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    close: 'Закрыть',
    services: 'Услуги',
    showAllServices: 'Показать все услуги',
    allServices: 'Все услуги',
    megaPromoTitle: 'Не знаете, с чего начать?',
    megaPromoText: 'Запишитесь на комплексный осмотр полости рта — врач оценит состояние зубов и составит план лечения.',
    bookCheckup: 'Записаться на осмотр',
    book: 'Записаться',
    call: 'Позвонить',
    quickActions: 'Быстрые действия',
    footerAbout: 'Диагностика и лечение зубов для всей семьи в Кривом Роге.',
    clinic: 'Клиника',
    ourDoctors: 'Наши врачи',
    aboutClinic: 'О клинике',
    certificates: 'Сертификаты',
    reviews: 'Отзывы',
    contacts: 'Контакты',
    rights: 'Все права защищены.',
    toTop: 'Наверх',
    bookingLabel: 'Запись на приём',
    bookingAsideTitle: 'Приглашаем на комплексный осмотр полости рта',
    bookingAsideText:
      'На профессиональном стоматологическом оборудовании. Оставьте номер — администратор перезвонит и подберёт удобное время.',
    orCall: 'Или позвоните:',
    formName: 'Ваше имя',
    formNamePh: 'Как к вам обращаться',
    formPhone: 'Телефон',
    formService: 'Направление',
    formCheckup: 'Комплексный осмотр',
    formDoctor: 'Врач',
    formAnyDoctor: 'Любой врач',
    formComment: 'Комментарий',
    formCommentPh: 'Что вас беспокоит или удобное время для звонка',
    formNote: 'Мы перезвоним, чтобы подтвердить время визита.',
    ctaTitle: 'Приглашаем на комплексный осмотр',
    ctaText:
      'Пройдите осмотр полости рта на профессиональном стоматологическом оборудовании. Оставьте номер — администратор перезвонит и подберёт удобное время.',
    ctaOnline: 'Онлайн-запись',
    more: 'Подробнее',
    moreAria: 'подробнее',
    experience: 'опыта',
    bookDoctor: 'Записаться к врачу',
    crumbs: 'Навигационная цепочка',
    lbView: 'Просмотр изображения',
    lbPrev: 'Предыдущее изображение',
    lbNext: 'Следующее изображение',
    galleryStrip: 'Галерея, прокручивается горизонтально',
    mapTitle: 'Стоматология NeoDent на Google Maps',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UI = (typeof ui)['uk'];

/** Everything a component needs: language, strings and a link helper. */
export function useI18n(url: URL) {
  const lang = getLang(url);
  return { lang, t: ui[lang] as UI, l: (path: string) => lp(lang, path) };
}

/** Slavic plural form: plural(22, ['відгук', 'відгуки', 'відгуків']) → 'відгуки'. */
export function plural(n: number, [one, few, many]: [string, string, string]) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

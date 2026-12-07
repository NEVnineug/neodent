/**
 * Localised accessors for the content data. Ukrainian is the source;
 * Russian text comes from the Russian version of the original site.
 */
import type { Lang } from '../i18n';
import { site as siteUk, mainNav as navUk, type NavItem } from './site';
import { services as servicesUk, categories as categoriesUk, type CategoryId, type Service } from './services';
import { servicesRu, categoriesRu } from './services.ru';
import { doctors as doctorsUk, type Doctor } from './doctors';
import { doctorsRu } from './doctors.ru';

const siteRu = {
  ...siteUk,
  tagline: 'Мы создаём безупречные улыбки',
  positioning: 'Клиника эстетической стоматологии и дентальной имплантации',
  city: 'Кривой Рог',
  address: {
    ...siteUk.address,
    line1: 'м-н Восточный-3, ул. Лисового, 37',
    line2: 'Кривой Рог, 50093',
    street: 'ул. Лисового, 37 (м-н Восточный-3)',
    locality: 'Кривой Рог',
  },
  hours: { ...siteUk.hours, label: 'Пн – Вс', short: 'Ежедневно 09:00–19:00' },
  generator: 'Работаем на генераторе',
};

export type Site = typeof siteUk | typeof siteRu;
export const getSite = (lang: Lang): Site => (lang === 'ru' ? siteRu : siteUk);

const navRu: NavItem[] = [
  { label: 'Услуги', href: '/services' },
  { label: 'Врачи', href: '/doctors' },
  { label: 'О клинике', href: '/about-us' },
  { label: 'Отзывы', href: '/reviews' },
  { label: 'Контакты', href: '/contact' },
];
export const getNav = (lang: Lang) => (lang === 'ru' ? navRu : navUk);

const servicesRuFull: Service[] = servicesUk.map((s) => ({ ...s, ...servicesRu[s.slug] }));
export const getServices = (lang: Lang): Service[] => (lang === 'ru' ? servicesRuFull : servicesUk);
export const getService = (lang: Lang, slug: string) => getServices(lang).find((s) => s.slug === slug);
export const servicesByCategory = (lang: Lang, id: CategoryId) => getServices(lang).filter((s) => s.category === id);
export const getCategories = (lang: Lang) =>
  lang === 'ru' ? categoriesUk.map((c) => ({ ...c, ...categoriesRu[c.id] })) : categoriesUk;

const doctorsRuFull: Doctor[] = doctorsUk.map((d) => ({ ...d, ...doctorsRu[d.id] }));
export const getDoctors = (lang: Lang): Doctor[] => (lang === 'ru' ? doctorsRuFull : doctorsUk);
export const getDoctor = (lang: Lang, id: string) => getDoctors(lang).find((d) => d.id === id);

export const yearsWord = (lang: Lang, n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  const one = m10 === 1 && m100 !== 11;
  const few = m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14);
  if (lang === 'ru') return one ? 'год' : few ? 'года' : 'лет';
  return one ? 'рік' : few ? 'роки' : 'років';
};

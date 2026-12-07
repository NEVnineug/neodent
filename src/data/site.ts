/**
 * Clinic facts. Every value here comes from the original neodent.com.ua site.
 */
export const site = {
  name: 'NeoDent',
  nameUa: 'НеоДент',
  tagline: 'Ми створюємо ідеальні посмішки',
  positioning: 'Клініка естетичної стоматології та дентальної імплантації',
  /** Production origin; a preview build (GitHub Pages) passes its own via SITE_URL. */
  url: ((import.meta.env.SITE as string | undefined) ?? 'https://neodent.com.ua').replace(/\/$/, ''),
  city: 'Кривий Ріг',
  address: {
    line1: 'м-н Східний-3, вул. Лісового, 37',
    line2: 'Кривий Ріг, 50093',
    street: 'вул. Лісового, 37 (м-н Східний-3)',
    locality: 'Кривий Ріг',
    postalCode: '50093',
    country: 'UA',
    mapUrl: 'https://goo.gl/maps/ynP6ufJ9CrBBKQsC7',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5344.234471114706!2d33.456472!3d47.953457!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xde54b2ab0b9ca9b9!2z0J3QtdC-0LTQtdC90YIg0KHRgtC-0LzQsNGC0L7Qu9C-0LPRltGP!5e0!3m2!1suk!2sua!4v1628585327714!5m2!1suk!2sua',
    geo: { lat: 47.953457, lng: 33.456472 },
  },
  phones: [
    { display: '+380 96 842 18 09', href: 'tel:+380968421809' },
    { display: '+380 63 940 23 03', href: 'tel:+380639402303' },
  ],
  emails: ['info@neodent.com.ua', 'neodent@gmail.com'],
  hours: { label: 'Пн – Нд', time: '09:00 – 19:00', short: 'Щодня 09:00–19:00', schema: 'Mo-Su 09:00-19:00' },
  generator: 'Працюємо на генераторі',
  /**
   * Where booking & review forms are sent (POST, JSON body).
   * Leave empty to fall back to composing an e-mail to `formEmail`.
   * Can also be set at build time with the PUBLIC_FORM_ENDPOINT env variable.
   */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) ?? '',
  formEmail: 'info@neodent.com.ua',
  /** Google Tag Manager container of the original site. Loaded only on the production domain. */
  gtmId: 'GTM-N3WQCQH',
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: 'Послуги', href: '/services' },
  { label: 'Лікарі', href: '/doctors' },
  { label: 'Про клініку', href: '/about-us' },
  { label: 'Відгуки', href: '/reviews' },
  { label: 'Контакти', href: '/contact' },
];

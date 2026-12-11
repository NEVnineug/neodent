/* NeoDent — progressive enhancement. Everything works without JS except dialogs/lightbox. */

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/* ---------- Analytics (original GTM container, production domain only) ---------- */
function initAnalytics() {
  const id = document.body.dataset.gtm;
  if (!id || !/(^|\.)neodent\.com\.ua$/.test(location.hostname)) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  const load = () => {
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
    document.head.appendChild(s);
  };
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 3000 });
  else setTimeout(load, 2000);
}
function track(event: string, data: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event, ...data });
}

/* ---------- Header: scrolled state, mega menu ---------- */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    document.documentElement.classList.toggle('mbar-visible', y > 420);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const mega = $('[data-mega]');
  const toggle = $<HTMLButtonElement>('[data-mega-toggle]');
  if (!mega || !toggle) return;
  let closeTimer = 0;
  const open = (v: boolean) => {
    mega.classList.toggle('is-open', v);
    toggle.setAttribute('aria-expanded', String(v));
  };
  const hoverable = window.matchMedia('(hover: hover) and (pointer: fine)');
  mega.addEventListener('mouseenter', () => {
    if (!hoverable.matches) return;
    clearTimeout(closeTimer);
    open(true);
  });
  mega.addEventListener('mouseleave', () => {
    if (!hoverable.matches) return;
    closeTimer = window.setTimeout(() => open(false), 160);
  });
  // On hover devices the pointer has already opened the panel by the time it clicks,
  // so a mouse click must not toggle it shut again; keyboard (detail 0) still toggles.
  toggle.addEventListener('click', (e) => {
    if (hoverable.matches && e.detail > 0) open(true);
    else open(!mega.classList.contains('is-open'));
  });
  mega.addEventListener('focusout', (e) => {
    if (!mega.contains(e.relatedTarget as Node)) open(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mega.classList.contains('is-open')) {
      open(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!mega.contains(e.target as Node)) open(false);
  });
}

/* ---------- Dialog helpers ---------- */
function lockScroll(lock: boolean) {
  document.documentElement.style.overflow = lock ? 'hidden' : '';
}
function bindDialog(dialog: HTMLDialogElement) {
  dialog.addEventListener('close', () => lockScroll(false));
  // click on backdrop closes
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
function openDialog(dialog: HTMLDialogElement) {
  if (dialog.open) return;
  dialog.showModal();
  lockScroll(true);
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const menu = $<HTMLDialogElement>('[data-menu]');
  const btn = $<HTMLButtonElement>('[data-menu-open]');
  if (!menu || !btn) return;
  bindDialog(menu);
  btn.addEventListener('click', () => {
    openDialog(menu);
    btn.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false'));
  $$('[data-menu-close]', menu).forEach((b) => b.addEventListener('click', () => menu.close()));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => menu.close()));
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && menu.open && menu.close());
}

/* ---------- Booking dialog ---------- */
function initBooking() {
  const dialog = $<HTMLDialogElement>('[data-booking]');
  if (!dialog) return;
  bindDialog(dialog);
  $$('[data-booking-close]', dialog).forEach((b) => b.addEventListener('click', () => dialog.close()));
  document.addEventListener('click', (e) => {
    const trigger = (e.target as Element).closest<HTMLElement>('[data-book]');
    if (!trigger) return;
    e.preventDefault();
    $<HTMLDialogElement>('[data-menu]')?.close();
    const service = trigger.dataset.bookService ?? document.body.dataset.pageService;
    const doctor = trigger.dataset.bookDoctor;
    const sel = $<HTMLSelectElement>('[data-service-select]', dialog);
    const doc = $<HTMLSelectElement>('[data-doctor-select]', dialog);
    if (sel) sel.value = service ?? '';
    if (doc) doc.value = doctor ?? '';
    const form = $<HTMLFormElement>('form', dialog);
    if (form?.dataset.sent === 'true') resetForm(form);
    openDialog(dialog);
    track('booking_open', { service, doctor });
    setTimeout(() => $<HTMLInputElement>('input[name="name"]', dialog)?.focus(), 50);
  });
}

/* ---------- Phone input mask (+380 XX XXX XX XX) ---------- */
function formatPhone(raw: string) {
  // drop the +380 prefix wherever the caret put new digits, then normalise
  let d = raw.replace('+380', '').replace(/\D/g, '');
  if (d.startsWith('380') && d.length > 9) d = d.slice(3);
  // national format typed after the prefix: 0XX XXX XX XX
  if (d.startsWith('0')) d = d.slice(1);
  d = d.slice(0, 9);
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return d.length ? `+380 ${parts.join(' ')}` : '';
}
function phoneDigits(v: string) {
  return v.replace(/\D/g, '').replace(/^380/, '');
}
function initPhoneInputs() {
  $$<HTMLInputElement>('[data-phone]').forEach((input) => {
    input.addEventListener('focus', () => {
      if (!input.value) {
        input.value = '+380 ';
        requestAnimationFrame(() => input.setSelectionRange(input.value.length, input.value.length));
      }
    });
    input.addEventListener('blur', () => {
      if (input.value.trim() === '+380') input.value = '';
    });
    input.addEventListener('input', () => {
      const before = input.value;
      const atEnd = input.selectionStart === before.length;
      const next = formatPhone(before) || '+380 ';
      if (next !== before) {
        input.value = next;
        if (atEnd || next.length <= 6) input.setSelectionRange(next.length, next.length);
      }
      if (input.getAttribute('aria-invalid') === 'true') validateField(input);
    });
  });
}

/* ---------- Forms ---------- */
/* Visitor-facing messages in the page language. Mail to the clinic stays in Ukrainian. */
const ru = document.documentElement.lang === 'ru';
const msgs = ru
  ? {
      phoneEmpty: 'Укажите номер телефона',
      phoneLen: 'Номер должен содержать 9 цифр после +380',
      required: 'Заполните это поле',
      email: 'Проверьте адрес почты',
      okReview: 'Спасибо! Ваш отзыв отправлен клинике.',
      okBooking: 'Спасибо! Заявка получена — администратор позвонит вам в ближайшее время.',
      fail: 'Не удалось отправить форму. Пожалуйста, позвоните нам: +380 96 842 18 09.',
      mailto: 'Мы открыли письмо в вашем почтовом приложении — осталось нажать «Отправить». Если письмо не открылось, позвоните: +380 96 842 18 09.',
    }
  : {
      phoneEmpty: 'Вкажіть номер телефону',
      phoneLen: 'Номер має містити 9 цифр після +380',
      required: 'Заповніть це поле',
      email: 'Перевірте адресу пошти',
      okReview: 'Дякуємо! Ваш відгук надіслано клініці.',
      okBooking: 'Дякуємо! Заявку отримано — адміністратор зателефонує вам найближчим часом.',
      fail: 'Не вдалося надіслати форму. Будь ласка, зателефонуйте нам: +380 96 842 18 09.',
      mailto: 'Ми відкрили лист у вашому поштовому застосунку — залишилося натиснути «Надіслати». Якщо лист не відкрився, зателефонуйте: +380 96 842 18 09.',
    };

function setError(field: HTMLInputElement | HTMLTextAreaElement, msg: string) {
  const err = field.getAttribute('aria-describedby');
  const el = err ? document.getElementById(err) : null;
  if (msg) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  if (el) el.textContent = msg;
}
function validateField(field: HTMLInputElement | HTMLTextAreaElement) {
  let msg = '';
  const v = field.value.trim();
  if (field.dataset.phone !== undefined) {
    if (!v || v === '+380') msg = msgs.phoneEmpty;
    else if (phoneDigits(v).length !== 9) msg = msgs.phoneLen;
  } else if (field.required && !v) {
    msg = msgs.required;
  } else if (field.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
    msg = msgs.email;
  }
  setError(field, msg);
  return !msg;
}
function resetForm(form: HTMLFormElement) {
  form.reset();
  delete form.dataset.sent;
  const status = $('[data-form-status]', form);
  if (status) {
    status.textContent = '';
    delete status.dataset.state;
  }
}
const subjects: Record<string, string> = {
  booking: 'Запис на прийом з сайту',
  review: 'Новий відгук з сайту',
};
const labels: Record<string, string> = {
  name: 'Ім’я',
  phone: 'Телефон',
  service: 'Напрям',
  doctor: 'Лікар',
  message: 'Повідомлення',
  email: 'Пошта',
};

function initForms() {
  $$<HTMLFormElement>('form[data-form]').forEach((form) => {
    const fields = $$<HTMLInputElement | HTMLTextAreaElement>('input:not([type=hidden]):not([name=website]), textarea', form);
    fields.forEach((f) =>
      f.addEventListener('blur', () => {
        if (f.value.trim() && f.value.trim() !== '+380') validateField(f);
      }),
    );
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('[data-form-status]', form)!;
      const ok = fields.map(validateField).every(Boolean);
      if (!ok) {
        fields.find((f) => f.getAttribute('aria-invalid') === 'true')?.focus();
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
      if (data.website) return; // honeypot
      delete data.website;
      const type = form.dataset.form || 'booking';
      const endpoint = form.dataset.endpoint;
      const btn = $<HTMLButtonElement>('button[type=submit]', form)!;
      const setStatus = (state: string, text: string) => {
        status.dataset.state = state;
        status.textContent = text;
      };

      if (endpoint) {
        btn.setAttribute('aria-busy', 'true');
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ type, lang: document.documentElement.lang, page: location.pathname, ...data }),
          });
          if (!res.ok) throw new Error(String(res.status));
          form.reset();
          form.dataset.sent = 'true';
          setStatus(
            'success',
            type === 'review' ? msgs.okReview : msgs.okBooking,
          );
          track('form_submit', { form: type });
        } catch {
          setStatus('error', msgs.fail);
        } finally {
          btn.removeAttribute('aria-busy');
        }
        return;
      }

      // No endpoint configured: hand the request over to the visitor's e-mail app.
      const body = Object.entries(data)
        .filter(([, v]) => String(v).trim())
        .map(([k, v]) => `${labels[k] ?? k}: ${v}`)
        .join('\n');
      const href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subjects[type] ?? 'Повідомлення з сайту')}&body=${encodeURIComponent(body + `\n\nСторінка: ${location.href}`)}`;
      window.location.href = href;
      setStatus(
        'info',
        msgs.mailto,
      );
      track('form_submit', { form: type, method: 'mailto' });
    });
  });
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lb = $<HTMLDialogElement>('[data-lightbox]');
  if (!lb) return;
  bindDialog(lb);
  const img = $<HTMLImageElement>('[data-lb-img]', lb)!;
  const cap = $('[data-lb-caption]', lb)!;
  const count = $('[data-lb-count]', lb)!;
  let items: HTMLAnchorElement[] = [];
  let index = 0;
  const show = (i: number) => {
    index = (i + items.length) % items.length;
    const a = items[index];
    img.src = a.href;
    img.alt = a.dataset.alt || '';
    cap.textContent = a.dataset.caption || '';
    count.textContent = items.length > 1 ? `${index + 1} / ${items.length}` : '';
  };
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-lightbox-group]');
    if (!a) return;
    e.preventDefault();
    items = $$<HTMLAnchorElement>(`a[data-lightbox-group="${a.dataset.lightboxGroup}"]`);
    lb.toggleAttribute('data-single', items.length < 2);
    show(items.indexOf(a));
    openDialog(lb);
  });
  $('[data-lb-close]', lb)!.addEventListener('click', () => lb.close());
  $('[data-lb-prev]', lb)!.addEventListener('click', () => show(index - 1));
  $('[data-lb-next]', lb)!.addEventListener('click', () => show(index + 1));
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  let x0: number | null = null;
  lb.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

/* ---------- Carousels (native scroll-snap + buttons) ---------- */
function initCarousels() {
  $$('[data-carousel]').forEach((root) => {
    const track = $('[data-carousel-track]', root)!;
    const prev = $<HTMLButtonElement>('[data-carousel-prev]', root);
    const next = $<HTMLButtonElement>('[data-carousel-next]', root);
    const step = () => {
      const item = track.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return item ? item.offsetWidth + gap : track.clientWidth;
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    };
    prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        track.scrollBy({ left: step(), behavior: 'smooth' });
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        track.scrollBy({ left: -step(), behavior: 'smooth' });
      }
    });
    window.addEventListener('resize', update);
    update();
  });
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Call tracking ---------- */
function initTracking() {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('[data-track="call"]');
    if (a) track('call', { event_category: 'call', event_label: a.getAttribute('href') });
  });
}

initAnalytics();
initHeader();
initMobileMenu();
initBooking();
initPhoneInputs();
initForms();
initLightbox();
initCarousels();
initReveal();
initTracking();

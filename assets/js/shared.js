/* Shared layout (header, drawer, footer, floating buttons) and reusable UI builders. */
(function () {
  const D = window.DATA, IM = window.IMG, S = D.site;

  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    star: '<path fill="currentColor" d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7z"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    stethoscope: '<path d="M6 3v6a5 5 0 0 0 10 0V3M4 3h4M14 3h4M11 14v2a5 5 0 0 0 10 0v-2"/><circle cx="21" cy="12" r="2"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    video: '<path d="m22 8-6 4 6 4V8z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5H3v8h4M14 21c3 0 7-1 7-8V5h-7v8h4"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    youtube: '<path d="M22.5 6.4a3 3 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a3 3 0 0 0-2 2C1 8.1 1 12 1 12s0 3.9.5 5.6a3 3 0 0 0 2 2C5.2 20 12 20 12 20s6.8 0 8.5-.4a3 3 0 0 0 2-2C23 15.9 23 12 23 12s0-3.9-.5-5.6z"/><path d="m10 15 5-3-5-3z"/>',
    whatsapp: '<path fill="currentColor" stroke="none" d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a8 8 0 0 1-2.400-1.500 9 9 0 0 1-1.600-2c-.2-.3 0-.4.100-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.100c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 2.500 1 3 .8 3.500.7.600-.1 1.700-.7 2-1.400.2-.7.2-1.300.2-1.400-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3.100.8.800-3-.2-.3A8.200 8.200 0 1 1 12 20.200z"/>',
  };
  const I = (n, c = 'size-5') =>
    `<svg class="${c} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* Design tokens as class strings */
  const G = 'bg-white/55 backdrop-blur-xl border border-white/70 shadow-[0_8px_32px_rgba(20,20,19,0.07)]';
  const GD = 'bg-white/10 backdrop-blur-xl border border-white/15';
  const B = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay';
  const BP = B + ' bg-linear-to-r from-clay to-coral text-white shadow-lg shadow-clay/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-clay/40';
  const BG = B + ' bg-white/60 backdrop-blur-md border border-white/80 text-ink hover:bg-white/90 hover:-translate-y-0.5';
  const BD = B + ' bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:-translate-y-0.5';
  const INP = 'w-full rounded-2xl border border-sand bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-stone transition focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/40';
  const R = (i = 0) => `data-r="${i}"`;
  const qs = new URLSearchParams(location.search);
  const $ = (s, r = document) => r.querySelector(s);
  const stars = (n = 5, c = 'size-4') => Array.from({ length: n }, () => `<span class="text-amber-500">${I('star', c)}</span>`).join('');
  const mapUrl = (q) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
  const waLink = (t = 'Hello Dr. Tanvir, I would like to book an appointment.') => `https://wa.me/${S.wa}?text=${encodeURIComponent(t)}`;

  /* ---------- Building blocks ---------- */
  const sec = (inner, cls = '') => `<section class="px-4 py-16 sm:px-6 sm:py-24 ${cls}"><div class="mx-auto max-w-7xl">${inner}</div></section>`;
  const head = (eyebrow, title, sub = '', center = false) =>
    `<div ${R(0)} class="max-w-2xl ${center ? 'mx-auto text-center' : ''}"><p class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-clay"><span class="h-px w-8 bg-clay"></span>${eyebrow}</p><h2 class="mt-3 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl">${title}</h2>${sub ? `<p class="mt-4 text-olive">${sub}</p>` : ''}</div>`;
  const pageHero = (t, s) =>
    `<section class="px-4 pb-6 pt-36 sm:pt-44"><div class="mx-auto max-w-4xl text-center"><h1 class="animate-rise font-display text-4xl font-medium tracking-tight text-balance sm:text-6xl">${t}</h1><div class="mx-auto mt-5 h-1 w-16 animate-rise rounded-full bg-linear-to-r from-clay to-coral [animation-delay:100ms]"></div><p class="mx-auto mt-5 max-w-2xl animate-rise text-base text-olive [animation-delay:180ms] sm:text-lg">${s}</p></div></section>`;

  const serviceCard = (s, i = 0) =>
    `<a href="service-details.html?id=${s.id}" ${R(i)} class="group relative flex flex-col overflow-hidden rounded-[2rem] ${G} p-3 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-clay/15">
      <div class="relative aspect-[16/10] overflow-hidden rounded-3xl">${IM.tag(s.image, 'size-full object-cover transition duration-700 group-hover:scale-110', s.title)}<div class="absolute inset-0 bg-linear-to-t from-ink/40 to-transparent"></div><span class="absolute left-3 top-3 grid size-11 place-items-center rounded-2xl bg-white/75 text-clay backdrop-blur-md">${I(s.icon)}</span></div>
      <div class="flex flex-1 flex-col p-4"><h3 class="font-display text-xl leading-snug">${s.title}</h3><p class="mt-2 flex-1 text-sm text-olive">${s.short}</p>
      <div class="mt-5 flex items-center justify-between text-sm"><span class="font-semibold text-clay">From ${s.price}</span><span class="grid size-9 place-items-center rounded-full bg-ink text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-clay">${I('arrow', 'size-4')}</span></div></div></a>`;

  const postCard = (p, i = 0) =>
    `<a href="blog-details.html?id=${p.id}" ${R(i)} class="group flex flex-col overflow-hidden rounded-[2rem] ${G} p-3 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-clay/15">
      <div class="relative aspect-[16/10] overflow-hidden rounded-3xl">${IM.tag(p.image, 'size-full object-cover transition duration-700 group-hover:scale-110', p.title)}<span class="absolute left-3 top-3 rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-clay backdrop-blur-md">${p.cat}</span></div>
      <div class="flex flex-1 flex-col p-4"><p class="flex items-center gap-2 text-xs text-stone">${I('calendar', 'size-3.5')}${p.date}<span>·</span>${p.read} read</p><h3 class="mt-2 font-display text-xl leading-snug transition group-hover:text-clay">${p.title}</h3><p class="mt-2 text-sm text-olive">${p.excerpt}</p></div></a>`;

  const testiCard = (t, i = 0) =>
    `<figure ${R(i)} class="relative flex flex-col rounded-[2rem] ${G} p-6 transition duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-clay/10">
      <span class="absolute right-6 top-5 text-clay/20">${I('quote', 'size-10')}</span><div class="flex">${stars(t.r)}</div>
      <blockquote class="mt-4 flex-1 text-[15px] leading-relaxed text-deep">“${t.t}”</blockquote>
      <figcaption class="mt-5 flex items-center gap-3"><span class="grid size-10 place-items-center rounded-full bg-linear-to-br from-clay to-coral text-sm font-semibold text-white">${t.n.replace(/^(Md\.|Engr\.)\s/, '')[0]}</span><span><span class="block text-sm font-semibold">${t.n}</span><span class="block text-xs text-stone">${t.p}</span></span></figcaption></figure>`;

  const faqList = (items) =>
    `<div class="grid gap-3" data-accgroup>${items.map((f, i) =>
      `<div ${R(i)} class="rounded-3xl ${G} px-5 transition hover:bg-white/80"><button type="button" data-exp aria-expanded="false" class="group flex w-full items-center justify-between gap-4 py-5 text-left font-semibold focus-visible:outline-2 focus-visible:outline-clay"><span>${f.q}</span><span class="grid size-8 shrink-0 place-items-center rounded-full bg-clay/10 text-clay transition duration-300 group-aria-expanded:rotate-45 group-aria-expanded:bg-clay group-aria-expanded:text-white">${I('plus', 'size-4')}</span></button><div inert class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300"><div class="overflow-hidden"><p class="pb-5 text-sm leading-relaxed text-olive">${f.a}</p></div></div></div>`).join('')}</div>`;

  const explorer = () => {
    const c0 = D.chambers[0];
    return `<div data-explorer class="grid items-start gap-6 lg:grid-cols-[.95fr_1.05fr]"><div class="grid gap-4">${D.chambers.map((c, i) =>
      `<article data-ch="${i}" data-active="${i === 0}" ${R(i)} class="cursor-pointer rounded-[1.75rem] border border-white/70 bg-white/50 p-5 backdrop-blur-xl transition duration-300 hover:bg-white/80 data-[active=true]:border-clay/60 data-[active=true]:bg-white/90 data-[active=true]:shadow-xl data-[active=true]:shadow-clay/10">
        <div class="flex items-start justify-between gap-3"><div><h3 class="font-display text-lg">${c.name}</h3><p class="mt-1 flex items-start gap-1.5 text-sm text-olive">${I('pin', 'mt-0.5 size-4 text-clay')}${c.address}</p></div><span class="shrink-0 rounded-full bg-clay/10 px-3 py-1 text-xs font-semibold text-clay">${c.fee}</span></div>
        <div class="mt-4 grid gap-3 text-sm sm:grid-cols-2"><p class="flex items-center gap-2">${I('calendar', 'size-4 text-clay')}${c.dayLabel}</p><p class="flex items-center gap-2">${I('clock', 'size-4 text-clay')}${c.time}</p></div>
        <div class="mt-4 flex flex-wrap gap-2"><a href="appointment.html?chamber=${c.id}" class="${BP} !px-4 !py-2 text-xs">Book here</a><a href="tel:${c.phone.replace(/[^+\d]/g, '')}" class="${BG} !px-4 !py-2 text-xs">${I('phone', 'size-3.5')}${c.phone}</a><button type="button" data-show="${i}" class="${BG} !px-4 !py-2 text-xs lg:hidden">${I('pin', 'size-3.5')}Show map</button></div></article>`).join('')}</div>
      <div ${R(1)} class="relative h-[380px] overflow-hidden rounded-[2rem] ${G} p-2 lg:sticky lg:top-28 lg:h-[540px]"><iframe data-map title="Chamber location map" class="size-full rounded-[1.6rem] border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapUrl(c0.map)}"></iframe>
      <div data-maplabel class="pointer-events-none absolute left-5 top-5 max-w-[70%] rounded-2xl bg-white/85 px-4 py-2 text-sm font-semibold shadow-lg backdrop-blur-md">${c0.name}</div>
      <a data-dir href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c0.map)}" target="_blank" rel="noopener" class="${BP} absolute bottom-5 right-5 !py-2 text-xs">${I('pin', 'size-4')}Directions</a></div></div>`;
  };

  const ctaBand = () => sec(`<div ${R(0)} class="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-ink via-deep to-ink p-8 text-white sm:p-14"><div class="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-clay/40 blur-3xl animate-drift"></div><div class="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between"><div class="max-w-xl"><h2 class="font-display text-3xl font-medium text-balance sm:text-4xl">Take the first step toward lasting relief.</h2><p class="mt-3 text-white/70">Book a private consultation or message us on WhatsApp — we reply within minutes during chamber hours.</p></div><div class="flex flex-wrap gap-3"><a href="appointment.html" class="${BP}">Book appointment ${I('arrow', 'size-4')}</a><a href="${waLink()}" target="_blank" rel="noopener" class="${BD}">${I('whatsapp', 'size-4')}WhatsApp</a></div></div></div>`, 'pt-4');

  /* ---------- Layout ---------- */
  const logo = (dark) => `<a href="index.html" class="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="${S.name} — home"><span class="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-clay to-coral text-white shadow-md shadow-clay/30 sm:size-10">${I('droplet', 'size-[18px] sm:size-5')}</span><span class="min-w-0 leading-tight"><span class="block whitespace-nowrap font-display text-[clamp(.9rem,4.3vw,1.125rem)] font-semibold ${dark ? 'text-white' : ''}">${S.name}</span><span class="block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.2em] ${dark ? 'text-white/60' : 'text-olive'}">Urologist</span></span></a>`;

  const bg = () => `<div aria-hidden="true" class="fixed inset-0 -z-10 overflow-hidden bg-linear-to-br from-ivory via-parchment to-[#f6e4d9]"><div class="absolute -left-32 top-10 size-[28rem] rounded-full bg-coral/25 blur-3xl animate-drift"></div><div class="absolute -right-24 top-1/3 size-[26rem] rounded-full bg-sky/20 blur-3xl animate-drift [animation-delay:-6s]"></div><div class="absolute bottom-0 left-1/3 size-[30rem] rounded-full bg-clay/15 blur-3xl animate-drift [animation-delay:-12s]"></div></div>`;

  const header = (active) => {
    const link = (n) => {
      const a = n.k === active, cls = `rounded-full px-3.5 py-2 text-sm font-medium transition xl:px-4 ${a ? 'bg-clay/10 text-clay' : 'text-deep hover:bg-white/70 hover:text-clay'}`;
      if (!n.sub) return `<a href="${n.h}" class="${cls}" ${a ? 'aria-current="page"' : ''}>${n.l}</a>`;
      return `<div class="group relative"><a href="${n.h}" class="${cls} inline-flex items-center gap-1" ${a ? 'aria-current="page"' : ''}>${n.l}${I('chevron', 'size-4 transition group-hover:rotate-180')}</a>
        <div class="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"><div class="rounded-3xl border border-white/70 bg-white/90 p-2 shadow-2xl shadow-ink/10 backdrop-blur-2xl">${D.services.map((s) => `<a href="service-details.html?id=${s.id}" class="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition hover:bg-clay/10"><span class="grid size-9 shrink-0 place-items-center rounded-xl bg-clay/10 text-clay">${I(s.icon, 'size-4')}</span>${s.title}</a>`).join('')}</div></div></div>`;
    };
    const exp = (label, items, open) => `<div><button type="button" data-exp aria-expanded="${!!open}" class="group flex w-full items-center justify-between rounded-full px-4 py-3 text-left text-base font-medium text-deep transition hover:bg-white/80 hover:text-clay"><span>${label}</span>${I('chevron', 'size-5 text-clay transition duration-300 group-aria-expanded:rotate-180')}</button><div ${open ? '' : 'inert'} class="grid ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'} transition-[grid-template-rows] duration-300"><div class="overflow-hidden"><div class="my-1 grid gap-0.5 rounded-3xl bg-white/70 p-1.5 ring-1 ring-sand">${items.map((i) => `<a href="${i.h}" class="flex items-center gap-3 rounded-2xl px-2.5 py-2.5 text-sm transition hover:bg-clay/10 hover:text-clay">${i.ic ? `<span class="grid size-8 shrink-0 place-items-center rounded-xl bg-clay/10 text-clay">${I(i.ic, 'size-4')}</span>` : ''}${i.l}</a>`).join('')}</div></div></div></div>`;
    const dl = D.nav.map((n) => n.sub
      ? exp(n.l, [{ l: 'All services', h: n.h }, ...D.services.map((s) => ({ l: s.title, ic: s.icon, h: 'service-details.html?id=' + s.id }))], false)
      : `<a href="${n.h}" ${n.k === active ? 'aria-current="page"' : ''} class="flex items-center justify-between rounded-full px-4 py-3 text-base font-medium transition hover:bg-white/80 hover:text-clay ${n.k === active ? 'bg-clay/10 text-clay' : 'text-deep'}">${n.l}${n.k === active ? '<span class="size-2 rounded-full bg-clay"></span>' : ''}</a>`).join('') + exp('More', D.more, false);
    const q = (ic, l, h, ext = '') => `<a href="${h}" ${ext} class="flex flex-col items-center gap-1.5 rounded-2xl bg-white/80 px-2 py-3 text-xs font-semibold text-ink ring-1 ring-sand transition hover:bg-white hover:text-clay">${I(ic, 'size-5 text-clay')}${l}</a>`;
    return `<a href="#main" class="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
    <header id="hdr" class="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 lg:px-8"><div class="mx-auto flex max-w-7xl items-center gap-2 rounded-full ${G} py-2 pl-3 pr-2 transition-shadow duration-300 sm:pl-4">
      ${logo(false)}<nav class="hidden flex-1 items-center justify-center gap-0.5 lg:flex" aria-label="Primary">${D.nav.map(link).join('')}</nav><span class="flex-1 lg:hidden"></span>
      <div class="flex shrink-0 items-center gap-1.5"><a href="sign-in.html" aria-label="Sign in" class="hidden size-11 place-items-center rounded-full text-deep transition hover:bg-white/70 hover:text-clay lg:grid xl:hidden">${I('user', 'size-5')}</a><a href="sign-in.html" class="hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-deep transition hover:bg-white/70 hover:text-clay xl:inline-flex">${I('user', 'size-4')}Sign in</a>
      <a href="appointment.html" class="${BP} max-[439px]:hidden !px-4 !py-2.5 text-sm sm:!px-6 sm:text-base">Appointment</a><a href="appointment.html" aria-label="Book an appointment" class="grid size-11 place-items-center rounded-full bg-linear-to-br from-clay to-coral text-white shadow-md shadow-clay/30 min-[440px]:hidden">${I('calendar', 'size-5')}</a>
      <button id="menu-btn" type="button" aria-label="Open menu" aria-controls="drawer" aria-expanded="false" class="grid size-11 place-items-center rounded-full bg-white/80 text-ink ring-1 ring-sand transition hover:bg-white lg:hidden">${I('menu', 'size-6')}</button></div></div></header>
    <div id="ov" aria-hidden="true" class="pointer-events-none fixed inset-0 z-50 bg-ink/50 opacity-0 backdrop-blur-sm transition-opacity duration-300"></div>
    <aside id="drawer" inert role="dialog" aria-modal="true" aria-label="Navigation menu" class="fixed inset-y-0 right-0 z-[60] flex w-[min(92vw,24rem)] translate-x-full flex-col bg-ivory shadow-2xl shadow-ink/30 transition-transform duration-300 ease-out">
      <div class="flex items-center justify-between gap-3 px-5 pb-3 pt-4">${logo(false)}<button id="menu-close" type="button" aria-label="Close menu" class="grid size-11 shrink-0 place-items-center rounded-full bg-white ring-1 ring-sand transition hover:bg-clay hover:text-white">${I('x', 'size-6')}</button></div>
      <div class="mx-4 flex items-center gap-3 rounded-2xl bg-white/80 p-3 ring-1 ring-sand"><span class="size-14 shrink-0 overflow-hidden rounded-xl">${IM.tag('face', 'size-full object-cover', S.full, 'eager')}</span><span class="min-w-0"><span class="block truncate text-sm font-semibold">${S.full}</span><span class="block text-xs text-olive">${S.role}</span><span class="mt-0.5 block text-[11px] font-medium text-clay">${S.reg}</span></span></div>
      <nav class="mt-2 flex-1 overflow-y-auto overscroll-contain px-3 py-2" aria-label="Mobile">${dl}</nav>
      <div class="grid gap-3 border-t border-sand bg-ivory px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4"><a href="appointment.html" class="${BP} w-full">${I('calendar', 'size-4')}Book appointment</a>
        <div class="grid grid-cols-3 gap-2">${q('phone', 'Call', 'tel:' + S.tel)}${q('whatsapp', 'WhatsApp', waLink(), 'target="_blank" rel="noopener"')}${q('user', 'Sign in', 'sign-in.html')}</div></div></aside>`;
  };

  const footer = () => {
    const ln = (l, h) => `<li><a href="${h}" class="inline-block py-2 text-white/70 transition hover:translate-x-1 hover:text-coral sm:py-1.5">${l}</a></li>`;
    const soc = (n, l) => `<a href="#" aria-label="${l}" class="grid size-11 place-items-center rounded-full ${GD} transition hover:-translate-y-1 hover:bg-clay">${I(n, 'size-4')}</a>`;
    return `<footer class="relative mt-8 overflow-hidden rounded-t-[2rem] bg-ink text-white sm:rounded-t-[2.5rem]"><div aria-hidden="true" class="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-clay/25 blur-3xl"></div><div aria-hidden="true" class="pointer-events-none absolute -bottom-32 right-0 size-96 rounded-full bg-coral/15 blur-3xl"></div>
      <div class="relative mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-6 sm:pt-16">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.3fr] lg:gap-12">
          <div>${logo(true)}<p class="mt-5 max-w-xs text-sm leading-relaxed text-white/70">${S.role}. Ethical, evidence-based care for kidney, bladder and prostate health.</p><a href="appointment.html" class="${BP} mt-6">Book appointment</a><div class="mt-6 flex gap-2">${soc('facebook', 'Facebook')}${soc('linkedin', 'LinkedIn')}${soc('youtube', 'YouTube')}</div></div>
          <div><h3 class="font-display text-lg">Explore</h3><ul class="mt-3 grid gap-0 text-sm">${ln('About', 'about.html')}${ln('Chambers', 'chambers.html')}${ln('Blog', 'blog.html')}${ln('Testimonials', 'testimonials.html')}${ln('FAQs', 'faqs.html')}${ln('Contact', 'contact.html')}</ul></div>
          <div><h3 class="font-display text-lg">Treatments</h3><ul class="mt-3 grid gap-0 text-sm">${D.services.map((s) => ln(s.title, 'service-details.html?id=' + s.id)).join('')}</ul></div>
          <div><h3 class="font-display text-lg">Visit &amp; contact</h3><ul class="mt-4 grid gap-3 text-sm text-white/70"><li class="flex gap-3">${I('pin', 'mt-0.5 size-4 text-coral')}<span class="min-w-0">${D.chambers[0].address}</span></li><li class="flex gap-3">${I('phone', 'mt-0.5 size-4 text-coral')}<a href="tel:${S.tel}" class="hover:text-coral">${S.phone}</a></li><li class="flex gap-3">${I('mail', 'mt-0.5 size-4 text-coral')}<a href="mailto:${S.email}" class="min-w-0 break-all hover:text-coral">${S.email}</a></li><li class="flex gap-3">${I('clock', 'mt-0.5 size-4 text-coral')}<span class="min-w-0">${D.chambers[0].dayLabel}, ${D.chambers[0].time}</span></li></ul></div></div>
        <div class="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 ${S.full}. ${S.reg}. All rights reserved.</p><div class="flex flex-wrap gap-x-5 gap-y-1"><a href="terms.html" class="py-1 hover:text-coral">Terms &amp; Conditions</a><a href="privacy.html" class="py-1 hover:text-coral">Privacy Policy</a><a href="sign-in.html" class="py-1 hover:text-coral">Sign in</a></div></div></div></footer>
      <a href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" class="group fixed bottom-4 right-4 z-40 grid size-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-xl shadow-[#1fa855]/40 transition duration-300 hover:scale-110 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1fa855] sm:bottom-5 sm:right-5"><span class="absolute inset-0 -z-10 rounded-full bg-[#1fa855] animate-ring"></span>${I('whatsapp', 'size-7')}</a>
      <button id="to-top" type="button" aria-label="Scroll to top" class="pointer-events-none fixed bottom-[5.25rem] right-5 z-40 grid size-11 translate-y-4 place-items-center rounded-full ${G} text-ink opacity-0 transition duration-300 hover:-translate-y-1 hover:bg-clay hover:text-white focus-visible:outline-2 focus-visible:outline-clay sm:bottom-24 sm:right-6">${I('up', 'size-5')}</button>`;
  };

  /* ---------- Behaviour ---------- */
  const reveal = (root = document) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
      requestAnimationFrame(() => { el.classList.remove('opacity-0', 'translate-y-8'); setTimeout(() => { el.style.transition = ''; }, 1600); });
    }), { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    root.querySelectorAll('[data-r]:not([data-rd])').forEach((el) => {
      el.dataset.rd = 1; const d = (+el.dataset.r || 0) * 90;
      el.classList.add('opacity-0', 'translate-y-8');
      el.style.transition = `opacity .8s ease ${d}ms, translate .8s cubic-bezier(.2,.7,.2,1) ${d}ms`; io.observe(el);
    });
  };
  const counters = (root = document) => {
    const fmt = (n) => Math.round(n).toLocaleString('en-US');
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
      const tick = (t) => { const p = Math.min((t - t0) / 1600, 1); el.textContent = fmt(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: 0.3 });
    root.querySelectorAll('[data-count]:not([data-cd])').forEach((el) => { el.dataset.cd = 1; el.textContent = fmt(+el.dataset.count) + (el.dataset.suffix || ''); if (!rm) { el.textContent = '0' + (el.dataset.suffix || ''); io.observe(el); } });
  };
  const bind = (root = document) => {
    root.querySelectorAll('[data-appt]:not([data-bd])').forEach((f) => { f.dataset.bd = 1; window.Booking.bind(f); });
    root.querySelectorAll('[data-explorer]:not([data-bd])').forEach((ex) => {
      ex.dataset.bd = 1; const map = $('[data-map]', ex), lab = $('[data-maplabel]', ex), dir = $('[data-dir]', ex);
      const pick = (i) => { const c = D.chambers[i]; ex.querySelectorAll('[data-ch]').forEach((a) => (a.dataset.active = a.dataset.ch == i));
        map.src = mapUrl(c.map); lab.textContent = c.name; dir.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.map); };
      ex.addEventListener('click', (e) => { const s = e.target.closest('[data-show]'); if (s) { pick(s.dataset.show); map.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        if (e.target.closest('a')) return; const c = e.target.closest('[data-ch]'); if (c) pick(c.dataset.ch); });
    });
  };

  const initChrome = () => {
    const drawer = $('#drawer'), ov = $('#ov'), btn = $('#menu-btn'), close = $('#menu-close'), de = document.documentElement;
    const behind = ['#hdr', '#main', '#site-footer'].map((s) => $(s)).filter(Boolean);
    const focusables = () => [...drawer.querySelectorAll('a[href],button:not([disabled])')].filter((x) => !x.closest('[inert]') && x.offsetParent !== null);
    const open = (o) => {
      drawer.classList.toggle('translate-x-full', !o); drawer.classList.toggle('translate-x-0', o);
      ov.classList.toggle('opacity-0', !o); ov.classList.toggle('opacity-100', o); ov.classList.toggle('pointer-events-none', !o); ov.classList.toggle('pointer-events-auto', o);
      behind.forEach((el) => { el.inert = o; });
      drawer.inert = !o; btn.setAttribute('aria-expanded', o);
      document.body.classList.toggle('overflow-hidden', o); de.classList.toggle('overflow-hidden', o);
      (o ? close : btn).focus({ preventScroll: true });
    };
    btn.addEventListener('click', () => open(true)); close.addEventListener('click', () => open(false)); ov.addEventListener('click', () => open(false));
    drawer.addEventListener('click', (e) => { const a = e.target.closest('a[href]'); if (a && !a.target) open(false); });
    document.addEventListener('keydown', (e) => {
      if (drawer.inert) return;
      if (e.key === 'Escape') return open(false);
      if (e.key !== 'Tab') return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    matchMedia('(min-width:1024px)').addEventListener('change', (m) => { if (m.matches && !drawer.inert) open(false); });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-exp]'); if (!b) return;
      const isOpen = b.getAttribute('aria-expanded') === 'true', grp = b.closest('[data-accgroup]');
      const set = (x, v) => { x.setAttribute('aria-expanded', v); const p = x.nextElementSibling; p.classList.toggle('grid-rows-[1fr]', v); p.classList.toggle('grid-rows-[0fr]', !v); p.inert = !v; };
      if (grp && !isOpen) grp.querySelectorAll('[data-exp]').forEach((x) => set(x, false));
      set(b, !isOpen);
    });
    const hdr = $('#hdr > div'), top = $('#to-top');
    const onScroll = () => { const y = scrollY; hdr.classList.toggle('shadow-xl', y > 20);
      const show = y > 500; top.classList.toggle('opacity-0', !show); top.classList.toggle('translate-y-4', !show); top.classList.toggle('pointer-events-none', !show); top.classList.toggle('opacity-100', show); top.classList.toggle('pointer-events-auto', show); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  };

  window.Layout = {
    mount(active, html, after) {
      document.documentElement.classList.add('scroll-smooth', 'bg-ivory', 'overflow-x-clip');
      document.body.className = 'min-h-screen overflow-x-clip font-sans text-ink antialiased';
      document.body.insertAdjacentHTML('afterbegin', bg());
      $('#site-header').innerHTML = header(active);
      $('#main').innerHTML = html;
      $('#site-footer').innerHTML = footer();
      initChrome(); bind(); reveal(); counters();
      if (after) after($('#main'));
    },
  };
  window.UI = { I, G, GD, B, BP, BG, BD, INP, R, qs, stars, sec, head, pageHero, serviceCard, postCard, testiCard, faqList, explorer, apptForm: (c) => window.Booking.form(c), ctaBand, reveal, counters, bind, waLink, mapUrl };
})();

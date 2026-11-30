(function () {
  const { I, G, BP, BG, R, sec, pageHero, ctaBand, faqList, qs } = UI;
  const D = DATA, IM = IMG;
  const s = D.services.find((x) => x.id === qs.get('id')) || D.services[0];
  document.title = `${s.title} | Dr. Tanvir Rahman, Urologist`;

  const facts = [['Starting fee', s.price, 'droplet'], ['Procedure time', s.duration, 'clock'], ['Hospital stay', s.stay, 'shield']];

  const body = sec(`<div class="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
    <div class="grid gap-10">
      <div ${R(0)} class="overflow-hidden rounded-[2.5rem] border-[6px] border-white/70 shadow-2xl shadow-clay/10"><div class="aspect-[16/9]">${IM.tag(s.image, 'size-full object-cover', s.title, 'eager')}</div></div>
      <div ${R(0)}><h2 class="font-display text-3xl">Overview</h2><p class="mt-4 leading-relaxed text-olive">${s.overview}</p></div>
      <div><h2 ${R(0)} class="font-display text-3xl">Conditions treated</h2><div class="mt-5 flex flex-wrap gap-3">${s.conditions.map((c, i) => `<span ${R(i)} class="inline-flex items-center gap-2 rounded-full ${G} px-4 py-2 text-sm font-medium">${I('check', 'size-4 text-clay')}${c}</span>`).join('')}</div></div>
      <div><h2 ${R(0)} class="font-display text-3xl">How your care works</h2><div class="mt-6 grid gap-4 sm:grid-cols-2">${s.process.map((p, i) => `<div ${R(i)} class="rounded-3xl ${G} p-5 transition hover:-translate-y-1"><span class="grid size-9 place-items-center rounded-full bg-linear-to-br from-clay to-coral text-sm font-semibold text-white">${i + 1}</span><h3 class="mt-3 font-display text-lg">${p.t}</h3><p class="mt-1 text-sm text-olive">${p.d}</p></div>`).join('')}</div></div>
      <div><h2 ${R(0)} class="font-display text-3xl">Common questions</h2><div class="mt-6">${faqList(D.faqs.filter((f) => ['Treatment', 'Recovery'].includes(f.c)).slice(0, 3))}</div></div>
    </div>
    <aside class="grid gap-6 lg:sticky lg:top-28">
      <div ${R(0)} class="rounded-[2rem] ${G} p-6"><h3 class="font-display text-xl">Treatment at a glance</h3><dl class="mt-5 grid gap-3">${facts.map(([k, v, ic]) => `<div class="flex items-center gap-3 rounded-2xl bg-white/60 px-4 py-3"><span class="grid size-10 place-items-center rounded-xl bg-clay/10 text-clay">${I(ic, 'size-5')}</span><div><dt class="text-xs text-stone">${k}</dt><dd class="text-sm font-semibold">${v}</dd></div></div>`).join('')}</dl>
        <a href="appointment.html?service=${s.id}" class="${BP} mt-5 w-full">Book this consultation</a><a href="tel:${D.site.tel}" class="${BG} mt-3 w-full">${I('phone', 'size-4')}${D.site.phone}</a>
        <p class="mt-4 text-xs text-stone">Final cost depends on hospital, cabin type and clinical findings. A written estimate is given after consultation.</p></div>
      <div ${R(1)} class="rounded-[2rem] ${G} p-6"><h3 class="font-display text-xl">Other treatments</h3><ul class="mt-4 grid gap-1">${D.services.filter((x) => x.id !== s.id).map((x) => `<li><a href="service-details.html?id=${x.id}" class="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-sm transition hover:bg-clay/10 hover:text-clay">${x.title}${I('arrow', 'size-4')}</a></li>`).join('')}</ul></div>
    </aside></div>`, 'pt-10');

  Layout.mount('services', pageHero(s.title, s.short) + body + ctaBand());
})();

(function () {
  const { I, G, R, sec, pageHero, explorer, ctaBand } = UI;
  const D = DATA;

  const info = sec(`<div class="grid gap-5 md:grid-cols-3">${[
    ['calendar', 'Walk-ins & serials', 'Online serials are prioritised; walk-ins are seen as time permits.'],
    ['clock', 'Arrive 15 minutes early', 'Bring previous reports, prescriptions and current medicines.'],
    ['phone', 'Emergency?', 'Go to the nearest hospital emergency room or call 999.'],
  ].map(([ic, t, d], i) => `<div ${R(i)} class="flex items-start gap-4 rounded-3xl ${G} p-6 transition hover:-translate-y-1"><span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-clay to-coral text-white">${I(ic)}</span><div><h3 class="font-display text-lg">${t}</h3><p class="mt-1 text-sm text-olive">${d}</p></div></div>`).join('')}</div>`, 'pt-0');

  const fees = sec(`<h2 ${R(0)} class="mb-6 font-display text-2xl sm:text-3xl">Days, hours &amp; fees</h2>
    <div ${R(0)} class="hidden overflow-hidden rounded-[2rem] ${G} md:block"><table class="w-full text-left text-sm"><thead class="bg-clay/10 text-xs uppercase tracking-wider text-clay"><tr><th class="px-6 py-4">Chamber</th><th class="px-6 py-4">Days</th><th class="px-6 py-4">Hours</th><th class="px-6 py-4">New patient</th><th class="px-6 py-4">Follow-up</th></tr></thead>
    <tbody>${D.chambers.map((c) => `<tr class="border-t border-sand/70 transition hover:bg-white/60"><td class="px-6 py-4 font-semibold">${c.name}<span class="block text-xs font-normal text-stone">${c.area}</span></td><td class="px-6 py-4">${c.dayLabel}</td><td class="px-6 py-4 whitespace-nowrap">${c.time}</td><td class="px-6 py-4 font-semibold text-clay">${c.fee}</td><td class="px-6 py-4">${c.follow}</td></tr>`).join('')}</tbody></table></div>
    <div class="grid gap-4 md:hidden">${D.chambers.map((c, i) => `<div ${R(i)} class="rounded-3xl ${G} p-5"><h3 class="font-display text-lg leading-snug">${c.name}</h3><p class="text-xs text-stone">${c.area}</p>
      <dl class="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm"><div><dt class="text-xs text-stone">Days</dt><dd class="font-medium">${c.dayLabel}</dd></div><div><dt class="text-xs text-stone">Hours</dt><dd class="font-medium">${c.time}</dd></div><div><dt class="text-xs text-stone">New patient</dt><dd class="font-semibold text-clay">${c.fee}</dd></div><div><dt class="text-xs text-stone">Follow-up</dt><dd class="font-medium">${c.follow}</dd></div></dl></div>`).join('')}</div>`, 'pt-0');

  Layout.mount('chambers', pageHero('Chambers & visiting hours', 'Three convenient locations. Select a chamber to view it on the map.') + sec(explorer(), 'pt-10') + info + fees + ctaBand());
})();

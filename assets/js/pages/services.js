(function () {
  const { I, G, R, sec, pageHero, serviceCard, ctaBand } = UI;
  const D = DATA;

  const cards = sec(`<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">${D.services.map(serviceCard).join('')}</div>`, 'pt-10');

  const why = sec(`<div class="grid gap-5 md:grid-cols-3">${[
    ['activity', 'Minimally invasive first', 'Laser and keyhole techniques mean smaller wounds and faster recovery.'],
    ['eye', 'Fees explained upfront', 'You receive a written estimate in BDT before any procedure is planned.'],
    ['shield', 'Hospital-grade safety', 'Surgery in accredited hospitals with a dedicated anaesthesia team.'],
  ].map(([ic, t, d], i) => `<div ${R(i)} class="rounded-3xl ${G} p-6 transition hover:-translate-y-1"><span class="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-clay to-coral text-white">${I(ic)}</span><h3 class="mt-4 font-display text-xl">${t}</h3><p class="mt-2 text-sm text-olive">${d}</p></div>`).join('')}</div>`, 'pt-0');

  Layout.mount('services', pageHero('Treatments & services', 'Comprehensive urological care — from first consultation to long-term follow-up.') + cards + why + ctaBand());
})();

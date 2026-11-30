(function () {
  const { I, G, R, sec, pageHero, testiCard, stars, ctaBand } = UI;
  const D = DATA;
  const bars = [[5, 94], [4, 5], [3, 1], [2, 0], [1, 0]];

  const summary = sec(`<div ${R(0)} class="grid items-center gap-8 rounded-[2.5rem] ${G} p-7 sm:p-10 md:grid-cols-[auto_1fr]">
    <div class="text-center md:pr-10"><p class="font-display text-6xl font-semibold text-clay">4.9</p><div class="mt-2 flex justify-center">${stars(5, 'size-5')}</div><p class="mt-2 text-sm text-olive">2,400+ verified reviews</p></div>
    <div class="grid gap-2.5">${bars.map(([n, p]) => `<div class="flex items-center gap-3 text-xs"><span class="w-10 text-olive">${n} star</span><span class="h-2.5 flex-1 overflow-hidden rounded-full bg-sand"><span class="block h-full w-[${p}%] rounded-full bg-linear-to-r from-clay to-coral"></span></span><span class="w-9 text-right text-olive">${p}%</span></div>`).join('')}</div></div>`, 'pt-10 pb-6 sm:pb-8');

  const grid = sec(`<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">${D.testimonials.map(testiCard).join('')}</div>`, 'pt-2');

  Layout.mount('testimonials', pageHero('Patient stories', 'Real experiences from patients treated across Dhaka, Chattogram and beyond.') + summary + grid + ctaBand());
})();

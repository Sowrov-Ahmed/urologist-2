(function () {
  const { I, G, R, sec, pageHero, apptForm, ctaBand } = UI;
  const D = DATA;

  const body = sec(`<div class="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
    <div ${R(0)} class="rounded-[2.5rem] ${G} p-6 shadow-2xl shadow-clay/10 sm:p-10"><h2 class="font-display text-2xl">Your details</h2><p class="mb-6 mt-1 text-sm text-olive">Pick a chamber, a visiting day and an open time slot.</p>${apptForm(false)}</div>
    <aside class="grid gap-5 lg:sticky lg:top-28">
      ${D.chambers.map((c, i) => `<div ${R(i)} class="rounded-3xl ${G} p-5"><h3 class="font-display text-lg">${c.name}</h3><p class="text-xs text-stone">${c.area}</p><p class="mt-3 flex items-center gap-2 text-sm">${I('calendar', 'size-4 text-clay')}${c.dayLabel}</p><p class="mt-1.5 flex items-center gap-2 text-sm">${I('clock', 'size-4 text-clay')}${c.time}</p><p class="mt-1.5 flex items-center gap-2 text-sm font-semibold text-clay">${I('shield', 'size-4')}Fee ${c.fee} · Follow-up ${c.follow}</p></div>`).join('')}
      <div ${R(3)} class="rounded-3xl bg-linear-to-br from-ink to-deep p-6 text-white"><h3 class="font-display text-lg">What to bring</h3><ul class="mt-3 grid gap-2 text-sm text-white/75">${['Previous prescriptions and reports', 'Recent ultrasound / CT films', 'List of current medicines', 'National ID or hospital card'].map((t) => `<li class="flex gap-2">${I('check', 'mt-0.5 size-4 text-coral')}${t}</li>`).join('')}</ul></div>
    </aside></div>`, 'pt-10');

  Layout.mount('appointment', pageHero('Book an appointment', 'Choose your chamber and time. Confirmation is instant.') + body);
})();

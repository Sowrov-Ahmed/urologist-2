(function () {
  const { I, G, BP, BG, R, sec, head, pageHero, ctaBand } = UI;
  const D = DATA, IM = IMG;

  const tl = (items) => `<ol class="relative mt-8 grid gap-6 border-l border-clay/30 pl-6">${items.map((e, i) => `<li ${R(i)} class="relative"><span class="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-white bg-clay shadow shadow-clay/40"></span><p class="text-xs font-semibold uppercase tracking-wider text-clay">${e.y}</p><h3 class="mt-1 font-display text-lg leading-snug">${e.t}</h3><p class="text-sm text-olive">${e.o}</p></li>`).join('')}</ol>`;

  const profile = sec(`<div class="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
    <div ${R(0)} class="relative mx-auto w-full max-w-md lg:sticky lg:top-28"><div class="absolute -inset-4 rounded-[3rem] bg-linear-to-br from-clay/25 to-sky/20 blur-2xl" aria-hidden="true"></div>
      <div class="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] border-[6px] border-white/70 shadow-2xl shadow-clay/15">${IM.tag('folder', 'size-full object-cover object-top transition duration-700 hover:scale-105', 'Prof. Dr. Tanvir Rahman holding a clinical folder', 'eager')}</div>
      <div class="absolute -bottom-5 left-4 right-4 rounded-3xl ${G} px-5 py-4 text-center"><p class="font-display text-lg font-semibold">${D.site.full}</p><p class="text-xs text-olive">${D.site.reg}</p></div></div>
    <div>${head('Biography', 'Surgeon, teacher and a calm voice in a worrying moment.')}
      <p ${R(1)} class="mt-5 text-olive">Prof. Dr. Tanvir Rahman is a consultant urologist and kidney transplant surgeon with 18 years of experience. He has performed more than 6,500 procedures and has published 32 papers on stone disease and prostate surgery.</p>
      <p ${R(2)} class="mt-4 text-olive">Patients value his straightforward approach: every option explained, every cost shared upfront, and surgery recommended only when it truly helps.</p>
      <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">${D.stats.map((s, i) => `<div ${R(i)} class="rounded-3xl ${G} p-4 text-center transition hover:-translate-y-1"><p class="font-display text-3xl font-semibold text-clay"><span data-count="${s.n}" data-suffix="${s.s}">0</span></p><p class="mt-1 text-xs text-olive">${s.l}</p></div>`).join('')}</div>
      <div class="mt-10 grid gap-4 sm:grid-cols-3">${[['shield', 'Ethical care', 'Only necessary tests and procedures.'], ['eye', 'Full transparency', 'Fees and options explained upfront.'], ['heart', 'Lasting follow-up', 'Reviews until you are fully well.']].map(([ic, t, d], i) => `<div ${R(i)} class="rounded-3xl ${G} p-5 transition hover:-translate-y-1"><span class="grid size-11 place-items-center rounded-2xl bg-clay/10 text-clay">${I(ic)}</span><h3 class="mt-4 font-display text-lg">${t}</h3><p class="mt-1 text-sm text-olive">${d}</p></div>`).join('')}</div>
    </div></div>`);

  const quals = sec(`<div class="grid gap-6 lg:grid-cols-2">
    <div ${R(0)} class="rounded-[2rem] ${G} p-7 sm:p-9"><h2 class="font-display text-2xl">Professional experience</h2>${tl(D.timeline)}</div>
    <div ${R(1)} class="rounded-[2rem] ${G} p-7 sm:p-9"><h2 class="font-display text-2xl">Education &amp; degrees</h2>${tl(D.education)}</div></div>`, 'pt-0');

  const banner = sec(`<div ${R(0)} class="relative overflow-hidden rounded-[2.5rem]"><div class="aspect-[16/10] sm:aspect-[21/9]">${IM.tag('lobby', 'size-full object-cover', 'Dr. Tanvir Rahman standing in the bright hospital atrium')}</div>
    <div class="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/20 to-transparent"></div>
    <div class="absolute inset-x-4 bottom-4 rounded-3xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-xl sm:inset-x-8 sm:bottom-8 sm:max-w-xl sm:p-7"><span class="text-coral">${I('quote', 'size-7')}</span><p class="mt-2 font-display text-xl leading-snug sm:text-2xl">Good urology begins with listening — and ends only when my patient is well.</p></div></div>`, 'pt-0');

  const awards = sec(`${head('Recognition', 'Awards & memberships', '', true)}<div class="mt-10 grid gap-5 md:grid-cols-3">${D.awards.map((a, i) => `<div ${R(i)} class="flex items-start gap-4 rounded-3xl ${G} p-6 transition hover:-translate-y-1"><span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-clay to-coral text-white">${I('award')}</span><p class="text-sm font-medium leading-relaxed">${a}</p></div>`).join('')}</div>
    <p ${R(0)} class="mx-auto mt-8 max-w-3xl text-center text-sm text-olive">Member: Bangladesh Society of Urology · Urological Association of Asia · Bangladesh Medical Association</p>`, 'pt-0');

  Layout.mount('about', pageHero('About Dr. Tanvir Rahman', 'Eighteen years of precise, compassionate urological surgery in Bangladesh.') + profile + quals + banner + awards + ctaBand());
})();

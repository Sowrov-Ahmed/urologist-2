(function () {
  const { I, G, BP, BG, R, sec, head, serviceCard, postCard, testiCard, faqList, explorer, apptForm } = UI;
  const D = DATA, IM = IMG;

  const next = D.chambers.map((c) => ({ c, o: Booking.firstOpen(c) })).filter((x) => x.o).sort((p, q) => p.o.d - q.o.d)[0];
  const ticket = next ? (() => { const { c, o } = next, day = o.today ? 'Today' : `${Booking.WD[o.d.getDay()]}, ${o.d.getDate()} ${Booking.MO[o.d.getMonth()]}`;
    return `<a href="appointment.html?chamber=${c.id}&date=${o.iso}&time=${encodeURIComponent(o.time)}" class="group absolute -bottom-4 left-3 flex max-w-[calc(100%-1.5rem)] -rotate-2 items-center gap-3 rounded-2xl border border-dashed border-clay/60 bg-white p-3.5 shadow-xl shadow-ink/10 transition duration-300 hover:rotate-0 hover:shadow-2xl sm:left-5 sm:p-4">
      <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-clay text-white">${I('calendar', 'size-5')}</span>
      <span class="min-w-0"><span class="block text-[10px] font-semibold uppercase tracking-[0.18em] text-clay">Next opening</span><span class="block truncate text-sm font-semibold">${c.area}</span><span class="block text-xs text-olive">${day} · ${o.time}</span></span>
      <span class="ml-1 hidden size-8 shrink-0 place-items-center rounded-full bg-ink text-white transition group-hover:bg-clay sm:grid">${I('arrow', 'size-4')}</span></a>`; })() : '';
  const steps = [['Consult', 'Listen first'], ['Diagnose', 'Clear tests'], ['Treat', 'Least invasive'], ['Follow up', 'Until well']];

  const hero = `
  <section class="relative px-4 pb-8 pt-28 sm:px-6 sm:pt-32 lg:pt-36">
    <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
      <div class="animate-rise lg:col-span-7">
        <p class="inline-flex items-center gap-2 rounded-full border border-sand bg-white/70 py-1.5 pl-1.5 pr-4 text-xs font-medium text-deep"><span class="grid size-6 place-items-center rounded-full bg-sage/15 text-sage">${I('check', 'size-3.5')}</span>Consultant urologist · Dhaka &amp; Chattogram</p>
        <h1 class="mt-6 font-display text-[2.4rem] font-medium leading-[1.06] tracking-tight sm:text-6xl xl:text-[4.4rem]">Kidney stones, prostate and urinary health, <span class="relative inline-block whitespace-nowrap text-clay">handled calmly.<svg viewBox="0 0 200 12" preserveAspectRatio="none" class="absolute -bottom-2 left-0 h-2.5 w-full" aria-hidden="true"><path d="M2 8c20-8 30 6 50-1s30-6 50 0 30 6 50-1 30-4 46 0" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></svg></span></h1>
        <p class="mt-7 max-w-xl text-base leading-relaxed text-olive sm:text-lg">Prof. Dr. Tanvir Rahman has operated on more than 6,500 patients. Every option is explained, every cost shared upfront, and surgery is advised only when it truly helps.</p>
        <div class="mt-8 flex flex-wrap items-center gap-3"><a href="appointment.html" class="${BP}">${I('calendar', 'size-4')}Book appointment</a><a href="tel:${D.site.tel}" class="${BG}">${I('phone', 'size-4')}${D.site.phone}</a></div>
        <ol class="relative mt-12 grid max-w-xl grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4" aria-label="How care works">
          <span aria-hidden="true" class="absolute left-4 right-4 top-4 hidden h-px bg-sand sm:block"></span>
          ${steps.map(([t, s], i) => `<li class="relative flex items-start gap-3 sm:block"><span class="relative grid size-8 shrink-0 place-items-center rounded-full border border-clay/40 bg-ivory text-sm font-semibold text-clay">${i + 1}</span><span class="sm:mt-3 sm:block"><span class="block text-sm font-semibold">${t}</span><span class="block text-xs text-olive">${s}</span></span></li>`).join('')}
        </ol>
      </div>

      <div class="animate-rise relative mx-auto w-full max-w-md [animation-delay:150ms] lg:col-span-5 lg:max-w-none">
        <div class="relative aspect-[4/5] overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-bl-[1.75rem] rounded-tr-[1.75rem] border-[6px] border-white bg-sand shadow-2xl shadow-clay/25 sm:rounded-tl-[7rem] sm:rounded-br-[7rem]">
          ${IM.tag('folder', 'size-full object-cover', 'Prof. Dr. Tanvir Rahman, consultant urologist, holding a patient folder', 'eager')}
        </div>
        <div class="absolute right-3 top-6 rotate-6 rounded-2xl bg-clay px-4 py-3 text-white shadow-lg shadow-clay/30 sm:right-5"><p class="font-display text-3xl font-semibold leading-none">18+</p><p class="mt-1 text-[11px] font-medium">years in practice</p></div>
        ${ticket}
      </div>
    </div>
  </section>`;

  const about = sec(`<div class="grid items-center gap-14 lg:grid-cols-2">
    <div ${R(0)} class="relative mx-auto w-full max-w-lg">
      <div aria-hidden="true" class="absolute -inset-4 rounded-[3rem] bg-linear-to-br from-clay/25 to-sky/20 blur-2xl"></div>
      <div class="relative aspect-square overflow-hidden rounded-[2.5rem] border-[6px] border-white/70 shadow-2xl shadow-clay/15">${IM.tag('portrait', 'size-full object-cover transition duration-700 hover:scale-105', 'Dr. Tanvir Rahman seated in his consulting room')}</div>
      <div class="absolute -bottom-6 right-4 rounded-3xl ${G} px-6 py-4 animate-float-slow"><p class="font-display text-4xl font-semibold text-clay"><span data-count="18" data-suffix="+">0</span></p><p class="text-xs text-olive">Years of experience</p></div>
    </div>
    <div>
      ${head('About the doctor', 'A surgeon who explains before he operates.')}
      <p ${R(1)} class="mt-5 text-olive">Trained at DMC and BSMMU with an endourology fellowship in Hyderabad, Dr. Tanvir leads the Department of Urology at Dhaka Medical Institute Hospital and teaches the next generation of surgeons.</p>
      <ul class="mt-6 grid gap-3 sm:grid-cols-2">${['Laser stone surgery (RIRS, PCNL)', 'HoLEP for enlarged prostate', 'Living-donor kidney transplant', 'Confidential men’s health care'].map((t, i) => `<li ${R(i + 1)} class="flex items-center gap-3 rounded-2xl ${G} px-4 py-3 text-sm font-medium"><span class="grid size-7 place-items-center rounded-full bg-clay/10 text-clay">${I('check', 'size-4')}</span>${t}</li>`).join('')}</ul>
      <div ${R(2)} class="mt-8 grid grid-cols-3 gap-4 border-t border-sand pt-6">${D.stats.slice(1).map((s) => `<div><p class="font-display text-2xl font-semibold sm:text-3xl"><span data-count="${s.n}" data-suffix="${s.s}">0</span></p><p class="text-xs text-olive">${s.l}</p></div>`).join('')}</div>
      <a ${R(3)} href="about.html" class="${BP} mt-8">Read full profile ${I('arrow', 'size-4')}</a>
    </div></div>`);

  const services = sec(`${head('Services', 'Focused treatment for every urological need', 'Modern, minimally invasive care with transparent starting fees.', true)}
    <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${D.services.slice(0, 3).map(serviceCard).join('')}</div>
    <div ${R(0)} class="mt-10 text-center"><a href="services.html" class="${BG}">View all services ${I('arrow', 'size-4')}</a></div>`);

  const chambers = sec(`${head('Chambers', 'Visit me in Dhaka or Chattogram', 'Choose a chamber to see its location, days and fees.')}<div class="mt-12">${explorer()}</div>`);

  const appt = sec(`<div ${R(0)} class="overflow-hidden rounded-[2rem] ${G}">
    <div class="flex flex-col gap-3 bg-ink px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div><p class="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Appointment</p><h2 class="mt-1 font-display text-2xl font-medium sm:text-3xl">Book your consultation in a minute</h2></div>
      <ul class="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-white/80">${['Instant serial number', 'Pay at the chamber', 'Follow-up within 30 days'].map((t) => `<li class="flex items-center gap-1.5"><span class="text-coral">${I('check', 'size-3.5')}</span>${t}</li>`).join('')}</ul>
    </div>
    <div class="p-5 sm:p-8">${apptForm(true)}</div></div>`, 'pt-4');

  const testi = sec(`<div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">${head('Testimonials', 'Trusted by patients across Bangladesh')}
    <div ${R(1)} class="flex items-center gap-4 rounded-3xl ${G} px-6 py-4"><p class="font-display text-4xl font-semibold text-clay">4.9</p><div><div class="flex">${UI.stars(5)}</div><p class="mt-1 text-xs text-olive">Based on 2,400+ reviews</p></div></div></div>
    <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${D.testimonials.slice(0, 3).map(testiCard).join('')}</div>
    <div ${R(0)} class="mt-10 text-center"><a href="testimonials.html" class="${BG}">Read more stories ${I('arrow', 'size-4')}</a></div>`);

  const blog = sec(`<div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">${head('Health journal', 'Advice you can use today')}<a ${R(1)} href="blog.html" class="${BG} self-start md:self-auto">All articles ${I('arrow', 'size-4')}</a></div>
    <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${D.posts.slice(0, 3).map(postCard).join('')}</div>`);

  const faq = sec(`<div class="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div class="lg:sticky lg:top-28 lg:self-start">${head('FAQs', 'Questions patients often ask')}
    <p ${R(1)} class="mt-4 text-olive">Can’t find your answer? Message us and our team will reply the same day.</p>
    <a ${R(2)} href="faqs.html" class="${BG} mt-6">See all FAQs ${I('arrow', 'size-4')}</a></div>${faqList(D.faqs.slice(0, 5))}</div>`);

  Layout.mount('home', hero + about + services + chambers + appt + testi + blog + faq);
})();

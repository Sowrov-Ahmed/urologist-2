(function () {
  const { I, G, BP, BG, R, sec, pageHero, INP, waLink, mapUrl } = UI;
  const D = DATA, S = D.site, IM = IMG;

  const cards = [
    ['phone', 'Call us', S.phone, `tel:${S.tel}`], ['whatsapp', 'WhatsApp', 'Chat with the chamber team', waLink()],
    ['mail', 'Email', S.email, `mailto:${S.email}`], ['clock', 'Hotline hours', 'Daily 9:00 AM – 9:00 PM', `tel:${S.tel}`],
  ].map(([ic, t, v, h], i) => `<a href="${h}" ${R(i)} class="group flex items-center gap-4 rounded-3xl ${G} p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-clay/10"><span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-clay to-coral text-white transition group-hover:scale-110">${I(ic)}</span><span class="min-w-0"><span class="block text-xs text-stone">${t}</span><span class="block break-words text-sm font-semibold">${v}</span></span></a>`).join('');

  const body = sec(`<div class="grid gap-6 lg:grid-cols-[1fr_1.15fr]  lg:items-start">
    <div class="grid content-start gap-4">${cards}</div>
    <div ${R(1)} class="flex flex-col rounded-[2rem] ${G} p-6 sm:p-9"><h2 class="font-display text-2xl">Send a message</h2><p class="mt-1 text-sm text-olive">We reply within one working day.</p>
      <form id="cf" novalidate class="mt-6 grid gap-4 sm:grid-cols-2">
        <label class="block"><span class="mb-1.5 block text-xs font-semibold">Full name</span><input name="name" autocomplete="name" placeholder="Your full name" class="${INP}"></label>
        <label class="block"><span class="mb-1.5 block text-xs font-semibold">Email or mobile</span><input name="contact" autocomplete="email" placeholder="Email or 01712345678" class="${INP}"></label>
        <label class="block sm:col-span-2"><span class="mb-1.5 block text-xs font-semibold">Subject</span><select name="subject" class="${INP}"><option>General enquiry</option><option>Report review</option><option>Surgery cost estimate</option><option>Online consultation</option></select></label>
        <label class="block sm:col-span-2"><span class="mb-1.5 block text-xs font-semibold">Message</span><textarea name="msg" rows="5" placeholder="How can we help?" class="${INP}"></textarea></label>
        <button class="${BP} sm:col-span-2" type="submit">${I('mail', 'size-4')}Send message</button><p id="cm" role="status" class="text-sm sm:col-span-2"></p></form></div></div>`, 'pt-10');

  const map = sec(`<div ${R(0)} class="grid gap-6 rounded-[2.5rem] ${G} p-3 lg:grid-cols-[.8fr_1.2fr]"><div class="p-5 sm:p-7"><h2 class="font-display text-2xl">Main chamber</h2><p class="mt-3 flex gap-2 text-sm text-olive">${I('pin', 'mt-0.5 size-4 text-clay')}${D.chambers[0].address}</p><p class="mt-2 flex gap-2 text-sm text-olive">${I('clock', 'mt-0.5 size-4 text-clay')}${D.chambers[0].dayLabel}, ${D.chambers[0].time}</p><a href="chambers.html" class="${BG} mt-6">All chambers ${I('arrow', 'size-4')}</a></div>
    <div class="h-72 overflow-hidden rounded-[2rem] sm:h-96"><iframe title="Dhanmondi chamber map" class="size-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapUrl(D.chambers[0].map)}"></iframe></div></div>`, 'pt-0');

  Layout.mount('contact', pageHero('Get in touch', 'Questions about a treatment, a report or an appointment? We are here to help.') + body + map, (root) => {
    const f = root.querySelector('#cf'), m = root.querySelector('#cm');
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const v = f.elements, ok = /\S+@\S+\.\S+|^(\+?88)?01[3-9]\d{8}$/.test(v.contact.value.replace(/[\s-]/g, ''));
      if (v.name.value.trim().length < 3 || !ok || v.msg.value.trim().length < 10) { m.className = 'text-sm font-medium text-red-600 sm:col-span-2'; m.textContent = 'Please complete your name, a valid email or mobile number, and a message.'; return; }
      m.className = 'animate-pop text-sm font-medium text-sage sm:col-span-2'; m.textContent = `Thank you, ${v.name.value.trim().split(' ')[0]}. Your message has been received — we will reply shortly.`; f.reset();
    });
  });
})();

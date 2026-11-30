(function () {
  const { I, G, BP, BG, R, sec, ctaBand, postCard, qs } = UI;
  const D = DATA, IM = IMG;
  const p = D.posts.find((x) => x.id === qs.get('id')) || D.posts[0];
  document.title = `${p.title} | Dr. Tanvir Rahman, Urologist`;
  const url = encodeURIComponent(location.href);

  const hero = `<section class="px-4 pb-6 pt-36 sm:pt-44"><div class="mx-auto max-w-3xl text-center">
    <span class="animate-rise inline-block rounded-full ${G} px-4 py-1.5 text-xs font-semibold text-clay">${p.cat}</span>
    <h1 class="mt-5 animate-rise font-display text-3xl font-medium leading-tight tracking-tight text-balance [animation-delay:100ms] sm:text-5xl">${p.title}</h1>
    <div class="mt-6 flex animate-rise items-center justify-center gap-3 text-sm text-olive [animation-delay:200ms]"><span class="size-10 overflow-hidden rounded-full border-2 border-white">${IM.tag('portrait', 'size-full object-cover object-top', 'Dr. Tanvir Rahman')}</span><span class="font-semibold text-ink">${D.site.name}</span><span>·</span><span>${p.date}</span><span>·</span><span>${p.read} read</span></div></div></section>`;

  const body = sec(`<div class="mx-auto max-w-3xl">
    <div ${R(0)} class="overflow-hidden rounded-[2.5rem] border-[6px] border-white/70 shadow-2xl shadow-clay/10"><div class="aspect-[16/9]">${IM.tag(p.image, 'size-full object-cover', p.title, 'eager')}</div></div>
    <article class="mt-10 grid gap-5 text-[17px] leading-relaxed text-deep">${p.body.map((t, i) => `<p ${R(0)} class="${i === 0 ? 'text-xl text-ink' : ''}">${t}</p>`).join('')}</article>
    <div ${R(0)} class="mt-10 rounded-[2rem] ${G} p-6 sm:p-8"><h2 class="font-display text-xl">Key takeaways</h2><ul class="mt-4 grid gap-3">${p.tips.map((t) => `<li class="flex items-start gap-3 text-sm"><span class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-clay/10 text-clay">${I('check', 'size-3.5')}</span>${t}</li>`).join('')}</ul></div>
    <div ${R(0)} class="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-sand py-5"><span class="text-sm font-semibold">Share this article</span><div class="flex gap-2"><a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener" aria-label="Share on Facebook" class="grid size-10 place-items-center rounded-full ${G} transition hover:bg-clay hover:text-white">${I('facebook', 'size-4')}</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" target="_blank" rel="noopener" aria-label="Share on LinkedIn" class="grid size-10 place-items-center rounded-full ${G} transition hover:bg-clay hover:text-white">${I('linkedin', 'size-4')}</a><a href="https://wa.me/?text=${url}" target="_blank" rel="noopener" aria-label="Share on WhatsApp" class="grid size-10 place-items-center rounded-full ${G} transition hover:bg-clay hover:text-white">${I('whatsapp', 'size-4')}</a></div></div>
    <div ${R(0)} class="mt-8 flex items-center gap-4 rounded-[2rem] ${G} p-5"><span class="size-16 shrink-0 overflow-hidden rounded-2xl">${IM.tag('portrait', 'size-full object-cover object-top', D.site.full)}</span><div class="flex-1"><p class="font-display text-lg">${D.site.full}</p><p class="text-sm text-olive">${D.site.role}</p></div><a href="appointment.html" class="${BP} max-sm:hidden !py-2.5">Book visit</a></div></div>`, 'pt-6');

  const related = sec(`<h2 ${R(0)} class="font-display text-3xl">Continue reading</h2><div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${D.posts.filter((x) => x.id !== p.id).slice(0, 3).map(postCard).join('')}</div>`, 'pt-0');

  Layout.mount('blog', hero + body + related + ctaBand());
})();

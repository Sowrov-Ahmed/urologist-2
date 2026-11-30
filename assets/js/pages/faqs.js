(function () {
  const { I, G, BP, BG, R, sec, pageHero, faqList, reveal } = UI;
  const D = DATA, IM = IMG;
  const cats = ['All', ...new Set(D.faqs.map((f) => f.c))];

  const html = pageHero('Frequently asked questions', 'Quick answers about appointments, treatment, recovery and fees.') + sec(`
    <div class="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]"><div>
      <div id="fc" class="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">${cats.map((c, i) => `<button type="button" data-c="${c}" aria-pressed="${i === 0}" class="rounded-full ${G} px-4 py-2 text-sm font-medium transition hover:bg-white aria-pressed:border-clay aria-pressed:bg-clay aria-pressed:text-white">${c}</button>`).join('')}</div>
      <div id="fl" class="mt-6"></div></div>
    <aside class="grid gap-6 lg:sticky lg:top-28"><div ${R(0)} class="overflow-hidden rounded-[2rem] ${G} p-3"><div class="aspect-[4/3] overflow-hidden rounded-3xl">${IM.tag('consult', 'size-full object-cover', 'Dr. Tanvir Rahman explaining a treatment plan to a patient')}</div>
      <div class="p-4"><h2 class="font-display text-xl">Still have a question?</h2><p class="mt-2 text-sm text-olive">Our team answers on WhatsApp during chamber hours.</p><div class="mt-4 flex flex-wrap gap-3"><a href="${UI.waLink('Hello, I have a question about treatment.')}" target="_blank" rel="noopener" class="${BP} !px-5 !py-2.5">${I('whatsapp', 'size-4')}WhatsApp</a><a href="contact.html" class="${BG} !px-5 !py-2.5">Contact</a></div></div></div></aside></div>`, 'pt-10');

  Layout.mount('faqs', html, (root) => {
    const list = root.querySelector('#fl'), draw = (c) => { list.innerHTML = faqList(D.faqs.filter((f) => c === 'All' || f.c === c)); reveal(list); };
    root.querySelector('#fc').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; root.querySelectorAll('[data-c]').forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.c); });
    draw('All');
  });
})();

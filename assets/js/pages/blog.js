(function () {
  const { I, G, R, sec, pageHero, postCard, INP, reveal } = UI;
  const D = DATA;
  const cats = ['All', ...new Set(D.posts.map((p) => p.cat))];

  const html = pageHero('Health journal', 'Clear, practical guidance on kidney, prostate and urinary health.') + sec(`
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div id="cats" class="flex flex-wrap gap-2" role="group" aria-label="Filter by category">${cats.map((c, i) => `<button type="button" data-cat="${c}" aria-pressed="${i === 0}" class="rounded-full ${G} px-4 py-2 text-sm font-medium transition hover:bg-white aria-pressed:border-clay aria-pressed:bg-clay aria-pressed:text-white">${c}</button>`).join('')}</div>
      <label class="relative block md:w-72"><span class="sr-only">Search articles</span><span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone">${I('search', 'size-4')}</span><input id="q" type="search" placeholder="Search articles" class="${INP} !pl-11"></label>
    </div>
    <div id="grid" class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"></div><p id="none" class="hidden py-16 text-center text-olive">No articles match your search. Try another keyword.</p>`, 'pt-10');

  Layout.mount('blog', html, (root) => {
    let cat = 'All', q = '';
    const grid = root.querySelector('#grid'), none = root.querySelector('#none');
    const draw = () => {
      const list = D.posts.filter((p) => (cat === 'All' || p.cat === cat) && (p.title + p.excerpt).toLowerCase().includes(q));
      grid.innerHTML = list.map(postCard).join(''); none.classList.toggle('hidden', list.length > 0); reveal(grid);
    };
    root.querySelector('#cats').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; root.querySelectorAll('[data-cat]').forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); });
    root.querySelector('#q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
  });
})();

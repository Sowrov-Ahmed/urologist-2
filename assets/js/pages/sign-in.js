(function () {
  const { I, G, BP, INP, R } = UI;
  const IM = IMG;
  const lab = (l, n, t, ph, ac) => `<label class="block"><span class="mb-1.5 block text-xs font-semibold">${l}</span><input name="${n}" type="${t}" placeholder="${ph}" autocomplete="${ac}" class="${INP}"></label>`;

  const html = `<section class="px-4 pb-10 pt-32 sm:px-6 sm:pt-40"><div class="mx-auto grid max-w-5xl overflow-hidden rounded-[2.5rem] ${G} shadow-2xl shadow-clay/10 lg:grid-cols-2">
    <div class="relative hidden min-h-[640px] lg:block">${IM.tag('folder', 'absolute inset-0 size-full object-cover', 'Prof. Dr. Tanvir Rahman holding a patient folder in a hospital corridor', 'eager')}<div class="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/30 to-transparent"></div>
      <div class="absolute inset-x-6 bottom-6 rounded-3xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-xl"><h2 class="font-display text-2xl">Your care, in one place.</h2><ul class="mt-4 grid gap-2 text-sm text-white/80">${['Manage and reschedule appointments', 'Access visit summaries', 'Priority serial booking'].map((t) => `<li class="flex gap-2">${I('check', 'mt-0.5 size-4 text-coral')}${t}</li>`).join('')}</ul></div></div>
    <div class="flex flex-col justify-center p-6 sm:p-10 lg:p-12"><div><div role="tablist" class="grid grid-cols-2 rounded-full bg-white/60 p-1 text-sm font-semibold"><button role="tab" data-tab="in" aria-selected="true" class="rounded-full py-2.5 transition aria-selected:bg-linear-to-r aria-selected:from-clay aria-selected:to-coral aria-selected:text-white aria-selected:shadow">Sign in</button><button role="tab" data-tab="up" aria-selected="false" class="rounded-full py-2.5 transition aria-selected:bg-linear-to-r aria-selected:from-clay aria-selected:to-coral aria-selected:text-white aria-selected:shadow">Create account</button></div>
      <h1 id="t" class="mt-8 font-display text-3xl">Welcome back</h1><p id="s" class="mt-1 text-sm text-olive">Sign in to manage your appointments.</p>
      <form id="f" novalidate class="mt-6 grid gap-4">
        <div id="nm" class="hidden">${lab('Full name', 'name', 'text', 'Your full name', 'name')}</div>
        ${lab('Mobile number or email', 'id', 'text', 'e.g. 01712345678', 'username')}
        <div id="pw"><label class="block"><span class="mb-1.5 block text-xs font-semibold">Password</span><span class="relative block"><input name="pass" type="password" placeholder="At least 8 characters" autocomplete="current-password" class="${INP} !pr-12"><button type="button" id="eye" aria-label="Show password" class="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center text-stone transition hover:text-clay">${I('eye', 'size-5')}</button></span></label></div>
        <div class="flex items-center justify-between text-xs"><label class="flex min-h-11 items-center gap-2"><input type="checkbox" class="size-5 accent-clay">Keep me signed in</label><a id="fg" href="contact.html" class="inline-flex min-h-11 items-center font-semibold text-clay">Forgot password?</a></div>
        <button id="b" type="submit" class="${BP}">Sign in ${I('arrow', 'size-4')}</button><p id="m" role="status" class="text-sm"></p></form></div></div></div></section>`;

  Layout.mount('signin', html, (root) => {
    let mode = 'in'; const $ = (s) => root.querySelector(s), f = $('#f'), m = $('#m');
    const set = (md) => { mode = md; root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === md));
      $('#t').textContent = md === 'in' ? 'Welcome back' : 'Create your account'; $('#s').textContent = md === 'in' ? 'Sign in to manage your appointments.' : 'Register to book and track visits easily.';
      $('#nm').classList.toggle('hidden', md === 'in'); $('#fg').classList.toggle('invisible', md === 'up'); $('#b').firstChild.textContent = md === 'in' ? 'Sign in ' : 'Create account '; m.textContent = ''; };
    root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => set(b.dataset.tab)));
    $('#eye').addEventListener('click', () => { const p = f.elements.pass, h = p.type === 'password'; p.type = h ? 'text' : 'password'; $('#eye').setAttribute('aria-label', h ? 'Hide password' : 'Show password'); });
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const v = f.elements, id = v.id.value.replace(/[\s-]/g, '');
      const bad = (t) => { m.className = 'text-sm font-medium text-red-600'; m.textContent = t; };
      if (mode === 'up' && v.name.value.trim().length < 3) return bad('Please enter your full name.');
      if (!/\S+@\S+\.\S+/.test(id) && !/^(\+?88)?01[3-9]\d{8}$/.test(id)) return bad('Enter a valid email or Bangladeshi mobile number.');
      if (v.pass.value.length < 8) return bad('Password must be at least 8 characters.');
      m.className = 'animate-pop text-sm font-medium text-sage'; m.textContent = mode === 'in' ? 'Signed in successfully. Taking you to booking…' : 'Account created. Taking you to booking…';
      setTimeout(() => (location.href = 'appointment.html'), 1200);
    });
  });
})();

(function () {
  const { I, G, BP, BG, R } = UI;
  const html = `<section class="relative flex min-h-[80vh] items-center overflow-hidden px-4 pb-16 pt-32 sm:px-6"><div class="mx-auto max-w-2xl text-center">
    <div class="relative mx-auto grid size-40 place-items-center"><span aria-hidden="true" class="absolute inset-0 rounded-full bg-clay/25 animate-ring"></span><span class="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-clay/50"></span><span class="grid size-28 animate-float place-items-center rounded-full bg-linear-to-br from-clay to-coral text-white shadow-2xl shadow-clay/40">${I('droplet', 'size-12')}</span></div>
    <p class="mt-8 animate-shimmer bg-linear-to-r from-clay via-coral to-clay bg-[length:200%_auto] bg-clip-text font-display text-8xl font-semibold text-transparent">404</p>
    <h1 class="mt-2 animate-rise font-display text-3xl font-medium sm:text-4xl">This page could not be found</h1>
    <p class="mx-auto mt-4 max-w-md animate-rise text-olive [animation-delay:120ms]">The link may be outdated or the page may have moved. Let’s get you back to the right place.</p>
    <div class="mt-8 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:220ms]"><a href="index.html" class="${BP}">Back to home</a><a href="appointment.html" class="${BG}">Book appointment</a><a href="contact.html" class="${BG}">Contact us</a></div></div></section>`;
  Layout.mount('', html);
})();

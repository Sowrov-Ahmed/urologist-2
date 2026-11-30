/* Tailwind v4 (browser build) theme tokens: palette, fonts, motion.
   Loaded BEFORE the Tailwind CDN script so the theme is registered on first compile. */
document.write(
  '<link rel="preconnect" href="https://fonts.googleapis.com">' +
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@400..700&display=swap">' +
  '<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 32 32%27%3E%3Crect width=%2732%27 height=%2732%27 rx=%2716%27 fill=%27%23c96442%27/%3E%3Cpath d=%27M16 6s7 8 7 12a7 7 0 0 1-14 0c0-4 7-12 7-12z%27 fill=%27white%27/%3E%3C/svg%3E">' +
  '<style type="text/tailwindcss">' +
  '@layer base{html{overflow-x:clip;scroll-padding-top:6.5rem;-webkit-text-size-adjust:100%}body{overflow-x:clip}img{max-width:100%;height:auto}[inert]{pointer-events:none}.grid>*,.flex>*{min-width:0}main :is(p,li,dd,h1,h2,h3){overflow-wrap:anywhere}}' +
  '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}' +
  '@theme {' +
  '--color-ink:#141413;--color-deep:#3d3d3a;--color-olive:#5e5d59;--color-stone:#87867f;' +
  '--color-sand:#e8e6dc;--color-parchment:#f5f4ed;--color-ivory:#faf9f5;' +
  '--color-clay:#c96442;--color-coral:#d97757;--color-sage:#788c5d;--color-sky:#6a9bcc;' +
  '--font-sans:"Plus Jakarta Sans",ui-sans-serif,system-ui,sans-serif;' +
  '--font-display:"Fraunces",Georgia,serif;' +
  '--animate-float:float 7s ease-in-out infinite;' +
  '--animate-float-slow:float 10s ease-in-out infinite reverse;' +
  '--animate-spin-slow:spin 36s linear infinite;' +
  '--animate-spin-rev:spin 50s linear infinite reverse;' +
  '--animate-marquee:marquee 45s linear infinite;' +
  '--animate-shimmer:shimmer 4s linear infinite;' +
  '--animate-ring:ring 2.4s ease-out infinite;' +
  '--animate-rise:rise .9s cubic-bezier(.2,.7,.2,1) both;' +
  '--animate-drift:drift 18s ease-in-out infinite;' +
  '--animate-pop:pop .5s cubic-bezier(.2,.9,.3,1.3) both;' +
  '@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}' +
  '@keyframes marquee{to{transform:translateX(-50%)}}' +
  '@keyframes shimmer{to{background-position:200% center}}' +
  '@keyframes ring{0%{transform:scale(.8);opacity:.55}100%{transform:scale(2.1);opacity:0}}' +
  '@keyframes rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}' +
  '@keyframes drift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(48px,-34px) scale(1.14)}}' +
  '@keyframes pop{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}' +
  '}' +
  '</style>'
);

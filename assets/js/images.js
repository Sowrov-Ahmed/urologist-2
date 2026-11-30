/* Central image registry. Every image is a local file in assets/images/.
   IMG.tag() adds width/height, lazy loading and a graceful gradient fallback. */
(function () {
  const L = (f) => `assets/images/${f}`;
  const MAP = {
    /* Doctor photographs */
    portrait: { src: L('doctor-portrait.jpg'), w: 1024, h: 1024, pos: 'object-[50%_20%]' },
    face:     { src: L('doctor-face.jpg'),     w: 600,  h: 600,  pos: 'object-center' },
    folder:   { src: L('doctor-folder.jpg'),   w: 896,  h: 1200, pos: 'object-top' },
    lobby:    { src: L('doctor-lobby.jpg'),    w: 1376, h: 768,  pos: 'object-[75%_30%]' },
    consult:  { src: L('doctor-consult.jpg'),  w: 1200, h: 896,  pos: 'object-[60%_30%]' },
    /* Service and article imagery */
    kidneyStone: { src: L('kidney-stone-surgery.avif'), w: 1200, h: 800, pos: 'object-center' },
    prostateScan: { src: L('prostate-ultrasound.avif'), w: 1200, h: 800, pos: 'object-center' },
    mensHealth: { src: L('mens-health-room.avif'), w: 1200, h: 800, pos: 'object-center' },
    utiWater: { src: L('uti-hydration.avif'), w: 1200, h: 800, pos: 'object-center' },
    transplantTeam: { src: L('transplant-surgical-team.avif'), w: 1200, h: 800, pos: 'object-center' },
    pediatricRoom: { src: L('pediatric-treatment-room.avif'), w: 1200, h: 800, pos: 'object-center' },
    stoneDiet: { src: L('stone-prevention-diet.avif'), w: 1200, h: 800, pos: 'object-center' },
    utiHydration: { src: L('uti-hydration-bottle.avif'), w: 1200, h: 800, pos: 'object-center' },
    urinaryScan: { src: L('urinary-ultrasound.avif'), w: 1200, h: 800, pos: 'object-center' },
    hydration: { src: L('hydration-still-life.avif'), w: 1200, h: 800, pos: 'object-center' },
  };
  const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23d97757'/%3E%3Cstop offset='1' stop-color='%236a9bcc'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='4' height='3' fill='url(%23g)'/%3E%3C/svg%3E";

  window.IMG = {
    map: MAP,
    url: (k) => (MAP[k] || MAP.portrait).src,
    tag(key, cls = '', alt = '', extra = '') {
      const m = MAP[key] || MAP.portrait;
      const eager = extra.includes('eager');
      return `<img src="${m.src}" width="${m.w}" height="${m.h}" alt="${String(alt).replace(/"/g, '&quot;')}" class="${m.pos} ${cls}" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.onerror=null;this.src='${FALLBACK}'">`;
    },
  };
})();

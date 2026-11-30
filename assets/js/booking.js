/* Chamber-aware appointment booking: only real chamber days, only open time slots.
   Used by the home page (compact) and the appointment page (full). */
(function () {
  const { I, INP, BP, BG, qs, waLink } = window.UI;
  const D = window.DATA;
  const SEATS = 2;            /* patients per 30-minute slot */
  const LEAD_MIN = 30;        /* a slot closes 30 minutes before it starts */
  const HORIZON = 14;         /* open days offered */
  const KEY = 'dtr-bookings';

  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const timeLabel = (h) => { const hh = Math.floor(h); return `${hh % 12 || 12}:${h % 1 ? '30' : '00'} ${hh >= 12 ? 'PM' : 'AM'}`; };
  const hash = (str) => { let h = 7; for (const c of str) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const store = {
    read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } },
    add(k) { try { const a = store.read(); a.push(k); localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* storage unavailable */ } },
  };

  /* ----- availability ----- */
  const slotsFor = (c) => { const out = []; for (let h = c.start; h < c.end; h += 0.5) out.push(h); return out; };
  const slotState = (c, dateIso, h, now) => {
    const idx = Math.round((h - c.start) * 2);
    const k = `${c.id}|${dateIso}|${timeLabel(h)}`;
    const base = hash(k) % 7 === 0 ? SEATS : hash(k) % 3 === 0 ? 1 : 0;
    const mine = store.read().filter((x) => x === k).length;
    const left = Math.max(0, SEATS - base - mine);
    const d = parse(dateIso); d.setHours(Math.floor(h), h % 1 ? 30 : 0, 0, 0);
    const passed = d.getTime() - now.getTime() < LEAD_MIN * 6e4;
    return { idx, k, left, passed, taken: SEATS - left };
  };
  const dayInfo = (c, dateIso, now) => {
    const hs = slotsFor(c), st = hs.map((h) => slotState(c, dateIso, h, now));
    const open = st.filter((s) => !s.passed && s.left > 0);
    return { total: hs.length, openCount: open.length, seats: open.reduce((a, s) => a + s.left, 0) };
  };
  const openDates = (c, now) => {
    const out = [];
    for (let i = 0; i < 90 && out.length < HORIZON; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      if (!c.days.includes(d.getDay())) continue;
      const di = dayInfo(c, iso(d), now);
      if (i === 0 && di.openCount === 0) continue; /* today is over or full */
      out.push({ iso: iso(d), d, today: i === 0, ...di });
    }
    return out;
  };

  /* ----- markup ----- */
  const radioCard = 'peer-checked:border-clay peer-checked:bg-clay/10 peer-checked:shadow-lg peer-checked:shadow-clay/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay';
  const stepHead = (n, t, sub = '') => `<div class="mb-3 flex items-center gap-3"><span class="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-xs font-semibold text-white">${n}</span><div class="min-w-0"><h3 class="text-sm font-semibold text-ink">${t}</h3>${sub ? `<p class="text-xs text-olive">${sub}</p>` : ''}</div></div>`;
  const field = (label, name, type, ph, ac, extra = '') =>
    `<label class="block min-w-0 ${extra}"><span class="mb-1.5 block text-xs font-semibold text-deep">${label}</span><input name="${name}" type="${type}" placeholder="${ph}" autocomplete="${ac}" ${type === 'tel' ? 'inputmode="tel"' : ''} class="${INP}"><span data-err="${name}" class="mt-1 hidden text-xs font-medium text-red-600"></span></label>`;

  function form(compact = false) {
    const chambers = D.chambers.map((c, i) =>
      `<label class="block min-w-0 cursor-pointer"><input class="peer sr-only" type="radio" name="chamber" value="${c.id}" ${i === 0 ? 'checked' : ''}>
        ${compact ? `<span class="flex h-full items-center justify-between gap-3 rounded-xl border border-sand bg-white/70 p-3 transition hover:border-clay/50 sm:flex-col sm:items-start sm:justify-start sm:gap-0 ${radioCard}"><span class="min-w-0"><span class="block text-sm font-semibold leading-snug">${c.area}</span><span class="mt-0.5 block text-[11px] leading-snug text-olive">${c.dayLabel}</span></span><span class="shrink-0 rounded-full bg-clay/10 px-2 py-0.5 text-[11px] font-semibold text-clay sm:mt-1.5">${c.fee}</span></span>` : ''}
        <span class="${compact ? 'hidden' : 'flex'} h-full flex-col rounded-2xl border border-sand bg-white/70 p-3.5 transition hover:border-clay/50 ${radioCard}">
          <span class="block text-sm font-semibold leading-snug text-ink">${c.area}</span><span class="mt-0.5 block text-xs leading-snug text-olive">${c.name}</span>
          <span class="mt-2.5 flex flex-wrap gap-1">${c.days.slice().sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)).map((d) => `<span class="rounded-md bg-ink/5 px-1.5 py-0.5 text-[11px] font-medium text-deep">${WD[d]}</span>`).join('')}</span>
          <span class="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-2.5 text-xs text-olive"><span class="inline-flex items-center gap-1.5">${I('clock', 'size-3.5 text-clay')}${c.time}</span><span class="rounded-full bg-clay/10 px-2 py-0.5 text-[11px] font-semibold text-clay">${c.fee}</span></span></span></label>`).join('');

    return `<form data-appt ${compact ? 'data-compact' : ''} novalidate class="grid min-w-0 gap-6 ${compact ? 'lg:grid-cols-[1.2fr_1fr] lg:gap-8' : ''}" aria-label="Book an appointment">${compact ? '<div class="grid min-w-0 content-start gap-5">' : ''}
      <fieldset class="min-w-0">${stepHead(1, 'Choose a chamber', 'Dates and times follow the chamber you pick.')}<div class="grid gap-3 ${compact ? 'grid-cols-1 sm:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-3'}">${chambers}</div></fieldset>

      <fieldset class="min-w-0">
        <div class="flex items-start justify-between gap-3">${stepHead(2, 'Pick an open day', '<span data-daynote></span>')}
          <div class="hidden shrink-0 gap-1.5 sm:flex"><button type="button" data-scroll="-1" aria-label="Earlier dates" class="grid size-9 place-items-center rounded-full border border-sand bg-white/80 text-ink transition hover:border-clay hover:text-clay">${I('chevron', 'size-4 rotate-90')}</button><button type="button" data-scroll="1" aria-label="Later dates" class="grid size-9 place-items-center rounded-full border border-sand bg-white/80 text-ink transition hover:border-clay hover:text-clay">${I('chevron', 'size-4 -rotate-90')}</button></div></div>
        <div data-dates class="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]"></div>
      </fieldset>

      <fieldset class="min-w-0">${stepHead(3, 'Select a time', '<span data-timenote>Choose a day first.</span>')}
        <div data-slots class="grid gap-4"></div>
        <p class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-olive"><span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-clay"></span>Selected</span><span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full border border-sand bg-white"></span>Available</span><span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-stone/40"></span>Full or passed</span></p>
      </fieldset>

      ${compact ? '</div><div class="grid min-w-0 content-start gap-4">' : ''}<fieldset class="grid min-w-0 gap-4 sm:grid-cols-2">
        <legend class="sr-only">Your details</legend>
        <div class="sm:col-span-2">${stepHead(4, 'Your details')}</div>
        ${field('Full name', 'name', 'text', 'Your full name', 'name')}${field('Mobile number', 'phone', 'tel', 'e.g. 01712 345 678', 'tel')}
        <div class="min-w-0 sm:col-span-2"><span class="mb-1.5 block text-xs font-semibold text-deep">Visit type</span>
          <div class="grid grid-cols-2 gap-2">${[['new', 'New patient', 'fee'], ['follow', 'Follow-up', 'follow']].map(([v, l, k], i) =>
            `<label class="block cursor-pointer"><input class="peer sr-only" type="radio" name="ptype" value="${v}" ${i === 0 ? 'checked' : ''}><span class="flex flex-col rounded-2xl border border-sand bg-white/70 px-4 py-3 text-sm transition hover:border-clay/50 ${radioCard}"><span class="font-semibold">${l}</span><span data-fee="${k}" class="text-xs font-semibold text-clay"></span></span></label>`).join('')}</div>
          <p data-ptnote class="mt-1.5 text-[11px] text-olive">Follow-up fee applies within 30 days of your last visit. Please bring your prescription.</p></div>
        <label class="block min-w-0 sm:col-span-2"><span class="mb-1.5 block text-xs font-semibold text-deep">Service</span><select name="service" class="${INP}">${D.services.map((s) => `<option value="${s.id}">${s.title}</option>`).join('')}</select></label>
        ${compact ? '' : `<label class="block min-w-0 sm:col-span-2"><span class="mb-1.5 block text-xs font-semibold text-deep">Health concern <span class="font-normal text-stone">(optional)</span></span><textarea name="note" rows="3" maxlength="300" placeholder="Briefly describe your symptoms" class="${INP}"></textarea></label>`}
      </fieldset>

      <div class="min-w-0 rounded-2xl border border-clay/25 bg-clay/5 p-4" aria-live="polite"><p class="text-[11px] font-semibold uppercase tracking-wider text-clay">Your booking</p><p data-summary class="mt-1 text-sm font-medium text-ink"></p></div>
      <button type="submit" class="${BP} w-full">${I('calendar', 'size-4')}Confirm appointment</button>
      <p data-msg role="status" class="min-h-5 text-sm"></p>${compact ? '</div>' : ''}</form>`;
  }

  /* ----- behaviour ----- */
  function bind(f) {
    const $ = (s) => f.querySelector(s), els = f.elements;
    const datesEl = $('[data-dates]'), slotsEl = $('[data-slots]'), sum = $('[data-summary]'), msg = $('[data-msg]');
    const chamber = () => D.chambers.find((c) => c.id === els.chamber.value);
    const svc = () => D.services.find((s) => s.id === els.service.value);
    let now = new Date();
    const cp = f.hasAttribute('data-compact');

    const setMsg = (t, ok) => { msg.className = `min-h-5 text-sm font-medium ${ok ? 'text-sage' : 'text-red-600'}`; msg.textContent = t; };
    const fieldErr = (n, t) => { const e = f.querySelector(`[data-err="${n}"]`); if (!e) return; e.textContent = t || ''; e.classList.toggle('hidden', !t); const i = els[n]; if (i) i.setAttribute('aria-invalid', t ? 'true' : 'false'); };

    const renderSlots = () => {
      const c = chamber(), d = els.date && els.date.value;
      const note = $('[data-timenote]');
      if (!d) { slotsEl.innerHTML = '<p class="rounded-2xl border border-dashed border-sand p-4 text-sm text-olive">Pick an open day to see its time slots.</p>'; note.textContent = 'Choose a day first.'; return; }
      now = new Date();
      const groups = {};
      slotsFor(c).forEach((h) => { const g = h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening'; (groups[g] = groups[g] || []).push({ h, s: slotState(c, d, h, now) }); });
      const di = dayInfo(c, d, now);
      note.textContent = di.openCount ? `${di.openCount} of ${di.total} slots open · ${di.seats} seats left` : 'No slots left on this day.';
      slotsEl.innerHTML = Object.entries(groups).map(([g, arr]) =>
        `<div><p class="mb-2 text-xs font-semibold uppercase tracking-wider text-olive">${g}</p><div class="grid grid-cols-3 gap-2 sm:grid-cols-4">${arr.map(({ h, s }) => {
          const dis = s.passed || s.left === 0, t = timeLabel(h);
          return `<label class="block ${dis ? 'cursor-not-allowed' : 'cursor-pointer'}"><input class="peer sr-only" type="radio" name="time" value="${t}" ${dis ? 'disabled' : ''}>
            <span class="flex ${cp ? 'min-h-[2.6rem]' : 'min-h-[3.25rem]'} flex-col items-center justify-center rounded-xl border border-sand bg-white/70 px-2 py-2 text-center transition hover:border-clay peer-checked:border-clay peer-checked:bg-clay peer-checked:text-white peer-checked:shadow-lg peer-checked:shadow-clay/25 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay peer-disabled:border-transparent peer-disabled:bg-stone/15 peer-disabled:text-stone peer-disabled:hover:border-transparent">
              <span class="text-sm font-semibold ${dis ? 'line-through' : ''}">${t}</span><span class="${cp ? 'hidden' : ''} text-[10px] opacity-80">${s.passed ? 'Passed' : s.left === 0 ? 'Full' : s.left === 1 ? '1 seat left' : s.left + ' seats'}</span></span></label>`; }).join('')}</div></div>`).join('');
      update();
    };

    const renderDates = (keep) => {
      const c = chamber(); now = new Date();
      const list = openDates(c, now), prev = keep || (els.date && els.date.value);
      $('[data-daynote]').textContent = `${c.dayLabel.replace(/ · /g, ', ')} · next ${list.length} open days`;
      datesEl.innerHTML = list.map((o) => {
        const low = o.seats <= 4;
        return `<label class="block shrink-0 cursor-pointer snap-start"><input class="peer sr-only" type="radio" name="date" value="${o.iso}">
          <span class="flex ${cp ? 'w-[3.9rem] py-2' : 'w-[4.6rem] py-3'} flex-col items-center rounded-2xl border border-sand bg-white/70 px-2 text-center transition hover:border-clay peer-checked:border-clay peer-checked:bg-clay peer-checked:text-white peer-checked:shadow-lg peer-checked:shadow-clay/25 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay">
          <span class="text-[11px] font-semibold uppercase tracking-wide opacity-80">${o.today ? 'Today' : WD[o.d.getDay()]}</span><span class="font-display text-2xl font-semibold leading-none">${o.d.getDate()}</span><span class="mt-0.5 text-[11px] opacity-80">${MO[o.d.getMonth()]}</span>${cp ? '' : `<span class="mt-1.5 text-[10px] ${low ? 'font-bold' : 'font-medium opacity-70'}">${low ? 'Few left' : o.openCount + ' slots'}</span>`}</span></label>`;
      }).join('');
      const pick = prev && list.find((o) => o.iso === prev);
      if (pick) { els.date.value = prev; const r = datesEl.querySelector(`input[value="${prev}"]`); if (r) r.checked = true; }
      renderSlots();
    };

    const update = () => {
      const c = chamber(), ft = els.ptype.value;
      f.querySelectorAll('[data-fee]').forEach((e) => (e.textContent = c[e.dataset.fee]));
      const d = els.date && els.date.value, t = els.time && els.time.value;
      sum.textContent = d && t
        ? `${WD[parse(d).getDay()]}, ${parse(d).getDate()} ${MO[parse(d).getMonth()]} · ${t} · ${c.area} · ${ft === 'follow' ? 'Follow-up' : 'New patient'} fee ${ft === 'follow' ? c.follow : c.fee}`
        : `${c.area} · fee ${ft === 'follow' ? c.follow : c.fee}. Select a day and a time to continue.`;
    };

    f.addEventListener('change', (e) => {
      const n = e.target.name; setMsg('');
      if (n === 'chamber') renderDates('');
      if (n === 'date') renderSlots();
      if (n === 'name' || n === 'phone') fieldErr(n, '');
      update();
    });
    f.addEventListener('input', (e) => { if (e.target.name === 'name' || e.target.name === 'phone') fieldErr(e.target.name, ''); });
    f.querySelectorAll('[data-scroll]').forEach((b) => b.addEventListener('click', () => datesEl.scrollBy({ left: +b.dataset.scroll * 260, behavior: 'smooth' })));

    /* prefill from the URL (?chamber= &service= &date= &time=) */
    const pc = D.chambers.find((c) => c.id === qs.get('chamber')); if (pc) els.chamber.value = pc.id;
    const ps = D.services.find((s) => s.id === qs.get('service')); if (ps) els.service.value = ps.id;
    const wantDate = qs.get('date'), wantTime = qs.get('time');
    renderDates(wantDate);
    if (wantDate && els.date.value === wantDate && wantTime) { const r = [...f.querySelectorAll('input[name="time"]')].find((x) => x.value === wantTime && !x.disabled); if (r) r.checked = true; }
    update();

    f.addEventListener('submit', (e) => {
      e.preventDefault(); const c = chamber(), v = els, phone = v.phone.value.replace(/[\s-]/g, '');
      fieldErr('name', ''); fieldErr('phone', '');
      let bad = null;
      if (v.name.value.trim().length < 3) { fieldErr('name', 'Please enter your full name.'); bad = bad || v.name; }
      if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone)) { fieldErr('phone', 'Enter a valid mobile number, e.g. 01712345678.'); bad = bad || v.phone; }
      const d = v.date ? v.date.value : '', t = v.time ? v.time.value : '';
      const live = d && openDates(c, new Date()).find((o) => o.iso === d);
      if (!d || !live) { setMsg('Please pick one of the open days for this chamber.', false); renderDates(''); const first = datesEl.querySelector('input'); return (bad || first || f).focus(); }
      if (!t) { setMsg('Please select a time slot.', false); const first = slotsEl.querySelector('input:not(:disabled)'); return (bad || first || f).focus(); }
      const st = slotState(c, d, [...slotsFor(c)].find((h) => timeLabel(h) === t), new Date());
      if (st.passed || st.left === 0) { setMsg('That slot was just taken. Please choose another time.', false); renderSlots(); return; }
      if (bad) { setMsg('Please correct the highlighted fields.', false); return bad.focus(); }
      store.add(st.k);
      done(f, c, svc(), v.ptype.value, v.name.value.trim(), phone, d, t, st);
    });
  }

  function ics(c, s, name, d, t) {
    const [hm, ap] = t.split(' '); let [h, m] = hm.split(':').map(Number); if (ap === 'PM' && h < 12) h += 12; if (ap === 'AM' && h === 12) h = 0;
    const ymd = d.replace(/-/g, ''), st = `${ymd}T${pad(h)}${pad(m)}00`, en = `${ymd}T${pad(m + 30 >= 60 ? h + 1 : h)}${pad((m + 30) % 60)}00`;
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dr Tanvir Rahman//Appointment//EN', 'BEGIN:VEVENT', `UID:${d}${h}${m}-${c.id}@drtanvirrahman`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART:${st}`, `DTEND:${en}`, `SUMMARY:Appointment with Prof. Dr. Tanvir Rahman`, `LOCATION:${c.name}\\, ${c.address}`, `DESCRIPTION:${s.title} for ${name}. Please arrive 15 minutes early.`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }

  function done(form, c, s, ptype, name, phone, d, t, st) {
    const when = parse(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const fee = ptype === 'follow' ? c.follow : c.fee, serial = st.idx * SEATS + st.taken + 1;
    const ref = `DTR-${d.slice(2).replace(/-/g, '')}-${(hash(name + d + t) % 9000 + 1000)}`;
    const txt = `Hello Dr. Tanvir, this is ${name}. I booked ${s.title} at ${c.name} on ${when}, ${t} (Serial ${serial}, Ref ${ref}).`;
    const row = (k, v) => `<div class="flex justify-between gap-4 py-2.5"><dt class="text-stone">${k}</dt><dd class="text-right font-semibold">${v}</dd></div>`;
    form.className = 'block min-w-0';
    form.innerHTML = `<div class="animate-pop text-center"><span class="mx-auto grid size-16 place-items-center rounded-full bg-sage/15 text-sage">${I('check', 'size-8')}</span>
      <h3 class="mt-4 font-display text-2xl">Appointment confirmed</h3><p class="mt-1 text-sm text-olive">Thank you, ${esc(name.split(' ')[0])}. Please arrive 15 minutes early.</p>
      <dl class="mx-auto mt-6 max-w-md divide-y divide-sand rounded-3xl border border-white/70 bg-white/70 px-5 py-2 text-left text-sm">${row('Reference', ref)}${row('Serial no.', '#' + pad(serial))}${row('Service', esc(s.title))}${row('Chamber', `${esc(c.name)}<span class="block text-xs font-normal text-stone">${esc(c.address)}</span>`)}${row('Date &amp; time', `${when}, ${t}`)}${row('Fee (pay at chamber)', fee)}</dl>
      <div class="mt-6 flex flex-wrap justify-center gap-3"><button type="button" data-ics class="${BP}">${I('calendar', 'size-4')}Add to calendar</button><a href="${waLink(txt)}" target="_blank" rel="noopener" class="${BG}">${I('whatsapp', 'size-4')}Share on WhatsApp</a><a href="" class="${BG}">Book another</a></div></div>`;
    form.querySelector('[data-ics]').addEventListener('click', () => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics(c, s, name, d, t)], { type: 'text/calendar' })); a.download = 'appointment.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* first bookable day and time for a chamber, used by the home page "Next openings" */
  function firstOpen(c) {
    const now = new Date();
    for (const o of openDates(c, now)) {
      for (const h of slotsFor(c)) { const s = slotState(c, o.iso, h, now); if (!s.passed && s.left > 0) return { iso: o.iso, d: o.d, today: o.today, time: timeLabel(h) }; }
    }
    return null;
  }

  window.Booking = { form, bind, openDates, firstOpen, timeLabel, WD, MO };
})();

(function () {
  const { I, G, R, sec, pageHero } = UI;
  const S = DATA.site;
  const PAGES = {
    terms: {
      title: 'Terms & Conditions', sub: 'Please read these terms before using this website or booking an appointment.', updated: '1 January 2026',
      sections: [
        ['Use of this website', 'This website provides general information about the practice of ' + S.full + '. Content is for education only and does not replace a medical consultation, diagnosis or treatment.'],
        ['Appointments', 'Online bookings are requests that are confirmed with a serial number. Please arrive 15 minutes early. Serials may be rescheduled when the doctor is called to an emergency or a surgery.'],
        ['Fees & payment', 'Consultation fees are shown on the Chambers page and are payable at the chamber by cash, bKash, Nagad or card. Procedure costs depend on the hospital, cabin type and clinical findings, and are shared in writing before treatment.'],
        ['Cancellations', 'Please inform the chamber at least 3 hours in advance to cancel or change a booking so the slot can be offered to another patient.'],
        ['Medical emergencies', 'This website is not for emergencies. For severe pain, fever with flank pain, heavy bleeding or inability to pass urine, go to the nearest emergency department or call 999.'],
        ['Intellectual property', 'All text, graphics and photographs on this website belong to the practice and may not be reproduced without written permission.'],
        ['Governing law', 'These terms are governed by the laws of the People’s Republic of Bangladesh. Disputes are subject to the courts of Dhaka.'],
        ['Contact', `Questions about these terms can be sent to ${S.email} or ${S.phone}.`],
      ],
    },
    privacy: {
      title: 'Privacy Policy', sub: 'How we collect, use and protect your personal and health information.', updated: '1 January 2026',
      sections: [
        ['Information we collect', 'We collect your name, mobile number, preferred chamber and appointment details when you book, and the messages you send us through the contact form.'],
        ['How we use it', 'Your details are used to confirm appointments, send reminders, respond to enquiries and improve our service. We never sell your information.'],
        ['Medical confidentiality', 'Clinical information shared during consultation is confidential and handled according to the ethical guidelines of the Bangladesh Medical and Dental Council.'],
        ['Sharing', 'Information is shared only with hospital staff involved in your care or when required by law. Payment providers such as bKash and Nagad process transactions under their own policies.'],
        ['Data security', 'We use secure systems, restricted access and routine reviews to protect records. No method of transmission over the internet is completely secure, so please avoid sending sensitive reports through unsecured channels.'],
        ['Cookies', 'This website uses only essential browser storage needed for a smooth experience and does not use advertising trackers.'],
        ['Your rights', 'You may request a copy, correction or deletion of the personal data we hold about you by contacting us.'],
        ['Contact', `Write to ${S.email} or call ${S.phone} for any privacy concern.`],
      ],
    },
  };
  const p = PAGES[document.body.dataset.page] || PAGES.terms;

  const toc = `<nav aria-label="On this page" class="grid gap-1 rounded-[2rem] ${G} p-5 lg:sticky lg:top-28"><p class="mb-2 px-3 font-display text-lg">Contents</p>${p.sections.map((s, i) => `<a href="#s${i}" class="rounded-xl px-3 py-2 text-sm text-olive transition hover:bg-clay/10 hover:text-clay">${s[0]}</a>`).join('')}</nav>`;
  const body = sec(`<div class="grid items-start gap-8 lg:grid-cols-[.7fr_1.6fr]"><div ${R(0)}>${toc}</div>
    <div class="grid gap-5">${p.sections.map(([h, t], i) => `<section id="s${i}" ${R(0)} class="scroll-mt-28 rounded-[2rem] ${G} p-6 sm:p-8"><h2 class="font-display text-xl">${h}</h2><p class="mt-3 leading-relaxed text-olive">${t}</p></section>`).join('')}<p class="px-2 text-xs text-stone">Last updated: ${p.updated}</p></div></div>`, 'pt-10');

  document.title = `${p.title} | Dr. Tanvir Rahman, Urologist`;
  Layout.mount('', pageHero(p.title, p.sub) + body);
})();

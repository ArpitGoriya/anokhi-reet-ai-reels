// ===== Boutique full, booking zero! (Kavya): 14 scenes, timed to the voice (see captions.js) =====
// Characters: KAVYA (cast, reused), BRIDE, CUSTOMER_W. New props: mannequinSVG, miniShopSVG.
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const wrap = (id, inner) => `<g id="${id}">${inner}</g>`;
const BR2 = dress(CUSTOMER_W, { top: C.pink, topD: C.pinkDark, pallu: '#F4B9C8', border: C.gold, necklace: true, skirt: { c: C.pink, d: C.pinkDark, b: C.gold } });
const card = (id, label, val, col = C.red) => `<g id="${id}"><rect x="-200" y="-120" width="400" height="240" rx="26" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><rect x="-200" y="-120" width="400" height="66" rx="26" fill="url(#mar)"/><text y="-74" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#FFF2DF">${label}</text><text id="${id}-n" y="80" text-anchor="middle" font-family="Inter" font-weight="900" font-size="120" fill="${col}">${val}</text></g>`;

// ================= S1: hook — wedding season, the boutique is full… bookings zero =================
addScene(0, 'c3', {
  svg: rentalShopBG('b1', { mirrorY: 720 }) + stand('br1', BRIDE, 230, 960, .82) + stand('br1b', BR2, 850, 960, .82) + `<g transform="translate(540,1120)">${card('b1-c', 'Bookings', '0')}</g>`,
  html: `<div class="title" style="top:430px">Boutique <span class="g">full</span>,<br>booking <span class="g">zero!</span></div>`,
  upd(t) { life('br1', t, { look: [0.6, 0], mouth: 'big', brows: 'up', tilt: 4, L: CLASP, R: CLASP }); life('br1b', t, { seed: 4, look: [-0.6, 0], mouth: 'smile', brows: 'up', tilt: -4, L: CLASP, R: CLASP }); }
});

// ================= S2: Kavya had the most beautiful lehengas =================
addScene('c3', 'c4', {
  svg: rentalShopBG('b2', { noMirror: true }) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".6"/>` + stand('ka2', KAVYA, 540, 950, .9),
  html: pillH(540, 352, 'c3+0.2', '<span class="hl">Kavya</span> ki boutique', 'big'),
  upd(t) { life('ka2', t, { mouth: 'grin', brows: 'up', tilt: 4, L: [62, -36], R: [62, -36], hL: 'open', hR: 'open', y: hop(t, T('c3') + .2, 12) }); }
});

// ================= S3: brides try, smile in the mirror… and vanish from the counter =================
addScene('c4', 'c7', {
  svg: rentalShopBG('b3', { mirrorY: 720 }) + wrap('b3-w', stand('br3', BRIDE, 0, 960, .84)) + stand('ka3', KAVYA, 860, 960, .84),
  html: `<div class="title" style="top:430px" data-t="c6+0.2">Counter se <span class="g">gaayab!</span></div>`,
  upd(t) {
    const out = T('c6') + .1, [gx, gy] = t < out ? [380, 0] : glide(t, out, 1.0, 380, -300); tf($('b3-w'), gx, gy, 1);
    life('br3', t, { seed: 2, look: t < out ? [0.8, -0.1] : [-0.9, 0], mouth: t < out ? 'grin' : 'smile', brows: 'up', tilt: t < out ? 5 : 0, L: t < out ? CLASP : [9, -14], R: t < out ? CLASP : [9, -14], blush: t < out ? .5 : 0 });
    life('ka3', t, { look: [-0.8, 0], mouth: t > out + .3 ? 'sad' : 'smile', brows: t > out + .3 ? 'worry' : 'up', tilt: -3, L: CLASP, R: CLASP });
  }
});

// ================= S4: only 2 of 10 book =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="${C.cream}"/>` + rosettes('b4-r', 540, 860, .07, C.goldTan) +
    [...Array(10)].map((_, i) => `<g transform="translate(${180 + (i % 5) * 180},${700 + ((i / 5) | 0) * 230})"><g data-t="c7+${(i * .05).toFixed(2)}">${personIcon(C.pink)}<g id="b4-ok${i}" opacity="0">${personIcon(C.emerald)}</g></g></g>`).join(''),
  html: pillH(540, 352, 'c7+0.3', '10 mein se sirf <span class="hl">2</span> booking ✗', 'big'),
  upd(t) { [2, 7].forEach(i => op($('b4-ok' + i), clamp((t - T('c7') - .9) / .3))); }
});

// ================= S5: she lowered the rent — margin down, bookings the same =================
addScene('c8', 'c11', {
  svg: rentalShopBG('b5', { noMirror: true }) + bust('ka5', KAVYA, 760, FLOOR + 40, .92) + counterSVG(FLOOR + 40) +
    `<g transform="translate(280,620)"><g data-t="c8+0.1" data-swing="10">${priceTagSVG('b5-t', 'KIRAYA', 0, 0, { fs: 38 })}</g></g>` +
    `<g transform="translate(280,694)"><path id="b5-x" d="M-150,-40 L130,40" stroke="${C.red}" stroke-width="16" stroke-linecap="round" stroke-dasharray="300" stroke-dashoffset="300"/></g>` +
    `<g transform="translate(280,820)"><g data-t="c8+0.9" data-k="drop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="90" fill="${C.emerald}">↓</text></g></g>` +
    `<g transform="translate(280,1030)">${at(0, 0, card('b5-c', 'Bookings', '2'), .8)}</g>`,
  html: pillH(540, 352, 'c9', 'Margin <span class="hl">ghat gaya</span>', '', 'c10-0.05') + pillH(540, 352, 'c10', 'Booking <span class="hl">wahin ki wahin</span>', 'big'),
  upd(t) {
    $('b5-x').setAttribute('stroke-dashoffset', (300 * (1 - E.io(clamp((t - T('c8') - .5) / .4)))).toFixed(0));
    life('ka5', t, { pivot: 0, look: [-0.8, 0.2], mouth: t > T('c10') ? 'sad' : 'flat', brows: 'worry', tilt: -5, R: t > T('c10') ? THINK : [9, -14], hR: 'fist' });
  }
});

// ================= S6: every bride asked the same question: matching dupatta, blouse, jewellery? =================
addScene('c11', 'c16', {
  svg: rentalShopBG('b6', { noMirror: true }) + bust('br6', NOSKIRT(BR2), 280, FLOOR + 40, .95) + bust('ka6', KAVYA, 800, FLOOR + 40, .92) + counterSVG(FLOOR + 40) +
    [['dupatta', 220], ['blouse', 540], ['jewel', 860]].map(([k, x], i) => `<g transform="translate(${x},720)"><g data-t="c14+${(i * .25).toFixed(2)}">${k === 'jewel' ? at(0, 30, jewelBoxSVG('b6-jb'), .6) : at(0, 0, k === 'dupatta' ? dupattaIcon() : blouseIcon(), .85)}<g transform="translate(80,-80)"><circle r="30" fill="${C.red}" stroke="${OL}" stroke-width="3"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">?</text></g></g></g>`).join(''),
  html: pillH(540, 352, 'c11', 'Har dulhan ka <span class="hl">ek hi sawaal</span>', '', 'c13-0.05') +
    `<div class="bubble" style="left:540px;top:460px;width:860px" data-t="c13">"Iske saath matching <span class="hl">dupatta, blouse aur jewellery</span> kahan milegi?"</div>`,
  upd(t) {
    life('br6', t, { pivot: 0, seed: 4, look: [0.8, 0], mouth: t > T('c13') && t < T('c16') ? 'talk' : 'smile', brows: t > T('c13') ? 'worry' : 'up', tilt: 5, L: CLASP, R: CLASP });
    life('ka6', t, { pivot: 0, look: [-0.8, 0], mouth: 'o', brows: t > T('c15') ? 'up' : 'norm', tilt: -3, R: t > T('c15') ? IDEA : [9, -14], hR: 'point' });
  }
});

// ================= S7: DECISION FATIGUE — three more shops to visit… "abhi rehne do" =================
addScene('c16', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('b7-r', 540, 860, .12, C.gold) + `<rect x="0" y="${FLOOR}" width="${W}" height="${H}" fill="#3B1410"/>` +
    [[C.teal, 'DUPATTA', 190], [C.emerald, 'BLOUSE', 540], ['#7A4FA0', 'JEWELLERY', 890]].map(([c, l, x], i) => `<g transform="translate(${x},${FLOOR})"><g data-t="c18+${(i * .3).toFixed(1)}" data-k="rise">${at(0, 0, miniShopSVG(c, l), .95)}</g></g>`).join('') +
    wrap('b7-w', at(0, 0, personIcon(C.pink), 1.4)),
  html: `<div class="title" style="top:470px;font-size:84px" data-t="c17"><span class="g">DECISION</span><br>FATIGUE 🧠</div>` +
    `<div class="bubble" style="left:540px;top:820px" data-t="c20">"<span class="hl">Abhi rehne do.</span>"</div>`,
  tin: .3, trans: 'zoom',
  upd(t) {
    tf($('b7-r'), 540, 860, 1, t * 6);
    const go = clamp((t - T('c18') - .4) / 1.6), back = clamp((t - T('c20') + .2) / .8);
    const x = back > 0 ? lerp(lerp(150, 760, go), 60, E.io(back)) : lerp(150, 760, E.io(go));
    tf($('b7-w'), x, FLOOR - 70 - Math.abs(Math.sin(t * 7)) * 10, 1, back > 0 ? 0 : 0);
  }
});

// ================= S8: three things — 1: a complete look with every lehenga =================
addScene('c21', 'c24', {
  svg: rentalShopBG('b8', { noMirror: true }) + `<circle cx="380" cy="820" r="380" fill="url(#glow)"/>` +
    `<g transform="translate(380,${FLOOR + 30})"><g data-t="c22+0.4" data-k="rise">${mannequinSVG(C.lehenga, C.lehengaDark, '#E8C25E', 1.05)}</g></g>` + bust('ka8', KAVYA, 820, FLOOR + 40, .9) + counterSVG(FLOOR + 40),
  html: `<div class="title" style="top:430px" data-t="c21" data-out="c22-0.1"><span class="g">3</span> kaam</div>` + stepPill(1, '<span class="hl">Poora look</span> taiyaar', 'c22'),
  upd(t) { life('ka8', t, { pivot: 0, look: [-0.8, 0], mouth: 'grin', brows: 'sure', tilt: -3, L: t > T('c22') + .4 ? [72, 2] : [9, -14], hL: 'point' }); }
});

// ================= S9: 2 — complete look on Anokhi Reet with clear rent =================
const row = (y, l, v, t0, hl) => `<g transform="translate(0,${y})"><g data-t="${t0}" data-k="rise"><rect x="-240" y="-40" width="480" height="80" rx="18" fill="${hl ? '#E3F3EA' : '#fff'}" stroke="${hl ? '#1F7A4D' : '#E6E0D9'}" stroke-width="3"/><text x="-216" y="12" font-family="Inter" font-weight="${hl ? 900 : 700}" font-size="32" fill="${hl ? '#1F7A4D' : '#141110'}">${l}</text><text x="216" y="12" text-anchor="end" font-family="Inter" font-weight="900" font-size="34" fill="${hl ? '#1F7A4D' : '#141110'}">${v}</text></g></g>`;
addScene('c24', 'c30', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="830" r="480" fill="url(#glow)"/>` +
    at(540, 830, phoneSVG('b9-ph', 0, 0, 560, 1000, arHeader() +
      `<rect x="-240" y="-370" width="480" height="380" rx="20" fill="${C.cream}"/><g transform="translate(0,-10)">${mannequinSVG(C.lehenga, C.lehengaDark, '#E8C25E', .55)}</g>` +
      `<text x="-230" y="60" font-family="Inter" font-weight="900" font-size="34" fill="#141110">Complete bridal look</text>` +
      row(130, 'Lehenga', '₹3,000', 'c27') + row(225, 'Baaki look', '₹1,500', 'c28') + row(330, 'Poora look', '₹4,000', 'c29', true)), .85) +
    `<g transform="translate(860,1150)"><g data-t="c29+0.5" data-swing="10">${priceTagSVG('b9-sv', '₹500 bachat', 0, 0, { fs: 28, color: C.emerald })}</g></g>`,
  html: stepPill(2, '<span class="hl">Anokhi Reet</span> pe complete look', 'c24'),
  cam: [1, 1.03], fy: 830
});

// ================= S10: 3 — separate rents kept open too =================
addScene('c30', 'c32', {
  svg: rentalShopBG('b10', { noMirror: true }) + bust('ka10', KAVYA, 820, FLOOR + 40, .9) + counterSVG(FLOOR + 40) +
    [['Poora look', C.red, '#FFF2DF'], ['Sirf lehenga', '#fff', '#141110'], ['Alag-alag', '#fff', '#141110']].map(([l, bg, fg], i) => `<g transform="translate(330,${600 + i * 160})"><g data-t="c30+${(.2 + i * .3).toFixed(1)}" data-k="slideL"><rect x="-230" y="-55" width="460" height="110" rx="55" fill="${bg === C.red ? 'url(#mar)' : bg}" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${fg}">${l}</text></g></g>`).join(''),
  html: stepPill(3, 'Alag <span class="hl">option</span> bhi', 'c30'),
  upd(t) { life('ka10', t, { pivot: 0, look: [-0.8, 0], mouth: 'smile', brows: 'up', tilt: -3, L: [72, 2], hL: 'open' }); }
});

// ================= S11: brides at home — nearby boutique, budget filter, book online =================
addScene('c32', 'c36', {
  svg: homeBG('b11', { noWindow: true, noClock: true }) + bust('br11', NOSKIRT(BR2), 280, FLOOR + 40, .95) + counterSVG(FLOOR + 40, C.woodLight) +
    at(740, 820, phoneSVG('b11-ph', 0, 0, 560, 1000, arHeader() +
      `<g transform="translate(0,-130)"><g data-t="c33+0.1"><g transform="scale(.4)">${cityMapSVG('b11-map', [])}</g><g transform="translate(-20,10)">${mapPinSVG(C.red, 34)}</g><g transform="translate(0,-60)"><rect x="-170" y="-28" width="340" height="56" rx="28" fill="url(#mar)"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#FFF2DF">Kavya's Boutique · paas</text></g></g></g>` +
      `<g transform="translate(0,230)"><g data-t="c34">${rangeSlider('b11-s', 380)}<text x="-200" y="-40" font-family="Inter" font-weight="800" font-size="26" fill="#141110">Budget</text></g></g>` +
      `<g transform="translate(0,370)"><g data-t="c35+0.3" data-k="rise">${toastSVG('Booked ✓', 360)}</g></g>`), .78),
  upd(t) {
    const k = E.io(clamp((t - T('c34') - .2) / .8)); rangeSet('b11-s', 380, lerp(0, .25, k), lerp(1, .6, k));
    life('br11', t, { pivot: 0, seed: 4, look: [0.8, 0.2], mouth: t > T('c35') ? 'grin' : 'smile', brows: 'up', tilt: 4, R: [70, 4], hR: 'point' });
  }
});

// ================= S12: next month 7 of 10 booked — 4 took the full look =================
addScene('c36', 'c40', {
  svg: `<rect width="${W}" height="${H}" fill="${C.cream}"/>` + rosettes('b12-r', 540, 760, .08, C.goldTan) +
    `<g transform="translate(540,640)">${card('b12-c', 'Agle mahine', '2/10', '#B23B3B')}</g>` +
    [0, 1, 2, 3].map(i => `<g transform="translate(${180 + i * 240},${FLOOR + 60})"><g data-t="c38+${(.2 + i * .25).toFixed(2)}" data-k="rise">${mannequinSVG(...[[C.lehenga, C.lehengaDark, '#E8C25E'], [C.pink, C.pinkDark, '#F4B9C8'], [C.emerald, C.emeraldDark, '#A6D3B0'], [C.marigold, '#C9821E', '#F7C548']][i], .55)}</g></g>`).join(''),
  html: pillH(540, 352, 'c38', '4 ne liya <span class="hl">poora look</span> ✓', 'gold big'),
  upd(t) { const on = t > T('c37'); $('b12-c-n').textContent = on ? '7/10' : '2/10'; $('b12-c-n').setAttribute('fill', on ? '#1F7A4D' : '#B23B3B'); tf($('b12-c'), 0, 0, 1 + (t > T('c37') && t < T('c37') + .25 ? .08 : 0)); }
});

// ================= S13: the lesson =================
addScene('c40', 'c42', {
  svg: `<rect width="${W}" height="${H}" fill="${C.cream}"/>` + rosettes('b13-r', 540, 880, .12, C.goldTan) + `<rect x="0" y="${FLOOR + 80}" width="${W}" height="${H}" fill="#F3E3C0"/>` + stand('ka13', KAVYA, 540, 1000, .82),
  html: `<div class="title" style="top:380px;font-size:62px" data-t="c40">Sirf outfit <span class="g">nahi</span>…</div><div class="title" style="top:490px;font-size:70px" data-t="c41"><span class="g">aasaan decision</span> chahiye</div>`,
  tin: .35, trans: 'fade', cam: [1, 1.04],
  upd(t) { tf($('b13-r'), 540, 880, 1, t * 5); const o = E.io(clamp((t - T('c41')) / .5)); life('ka13', t, { mouth: 'grin', brows: 'sure', tilt: 3, sway: 2, L: [lerp(9, 62, o), lerp(-14, -36, o)], R: [lerp(9, 62, o), lerp(-14, -36, o)], hL: o > .5 ? 'open' : 'fist', hR: o > .5 ? 'open' : 'fist' }); }
});

// ================= S14: list your boutique on Anokhi Reet — Rent. Earn. Repeat. Link in bio =================
addScene('c42', 9999, {
  svg: shopBG('b14', { sign: 'ANOKHI REET' }) + rosettes('b14-r', 540, 780, .08, C.goldTan) + bust('ka14', KAVYA, 540, FLOOR + 30, .95) + counterSVG(FLOOR + 30),
  html: pillH(540, 380, 'c42', 'Aapki <span class="hl">boutique</span> bhi', '', 'c44-0.05') + pillH(540, 480, 'c43', '<span class="hl">Anokhi Reet</span> pe list karein', 'gold big', 'c44-0.05') +
    `<div class="title" style="top:390px;font-size:76px" data-t="c44">Rent. <span class="g">Earn.</span> Repeat.</div>` +
    pillH(540, 500, 'c45', '🔗 Link in bio') +
    `<div class="follow" style="left:540px;top:610px" data-t="c45+0.5"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="b14-b"><span id="b14-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    tf($('b14-r'), 540, 780, 1, t * 5);
    const w = clamp((t - T('c44')) / .4);
    life('ka14', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, R: [lerp(9, WAVE(t, T('c44'))[0], E.io(w)), lerp(-14, WAVE(t, T('c44'))[1], E.io(w))], hR: w > .5 ? 'open' : 'fist' });
    const tp = VOICE_END + .7, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('b14-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('b14-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});

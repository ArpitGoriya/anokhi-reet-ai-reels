// ===== Online lehenga order kiya… aur jo aaya 😭 (female voice) =====
// Tanvi (TANVI_O .home white t-shirt / .leh rose trial lehenga) narrates; cousin Prachi (PRACHI_O, yellow kurti); the
// website model (MODEL_O). No prices (brand); the online shop is never named. App = "ek app" / "? ? ?" until the reveal.
// New: deliveryBoxSVG + boxOpen, cheapLehengaSVG + cheapLehengaFlop, websiteCardSVG.
const TA = TANVI_O, PR = PRACHI_O;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
// Tanvi's bedroom: pastel blue wall, a window, a wooden floor, a bed on the left (o.noBed hides it)
const blueRoom = (id, o = {}) => wallSVG('#BFDFF2', '#A9D0E8') + windowSVG(800, 420, 200, 240, { curtain: '#F4B9C8' }) + floorSVG('#A47648') + (o.noBed ? '' : bedSVG(260, FLOOR - 150, 520, '#F4B9C8'));
// the website: a model in the heavy designer lehenga inside a browser window
const SITE = (id, sc = 1) => websiteCardSVG(id, 460, 760, `<rect x="-230" y="-320" width="460" height="700" fill="#FBEFE6"/>` + rosettes(id + 'r', 0, 60, .1, '#F2CDB5') + stand(id + 'm', MODEL_O, 0, 350 - 372 * .72, .72));
const PICK_LOOKS = [{ c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, ROSE_LEH_O, { c: '#7A4FA0', d: '#5D3A7E', dupatta: '#D9C4EC' }, { c: C.lehenga, d: C.lehengaDark, dupatta: '#E8C25E' }];
const PICK = id => arPickScreen(id, { mystery: true, chips: ['📍 City', '🎉 Shaadi', '📅 Trial'], pick: 1, looks: PICK_LOOKS });

// ================= S1 split: "Website pe 😍" (model, heavy lehenga) | "Ghar pe aaya 😭" (Tanvi, thin shiny one) =================
addScene(0, 'c3', {
  svg: splitPanel(-1, 's1L', `<rect width="${W}" height="${H}" fill="#FBE3EC"/>` + `<g transform="translate(540,900) scale(.95)">${SITE('s1w')}</g>`) +
    splitPanel(1, 's1R', blueRoom('s1b', { noBed: true }) + stand('s1t', TA.home, 500, feet(.82), .82) + `<g id="s1cl">${cheapLehengaSVG('s1c')}</g>`) +
    splitLineSVG('s1ln'),
  html: `<div class="title" style="top:400px;font-size:66px" data-t="-1">Online lehenga…<br>aur <span class="g">YE</span> aaya 😭</div>` +
    BUB(270, 1270, '-1', 'Website pe 😍', 36) + BUB(760, 1270, '-1', 'Ghar pe aaya 😭', 36),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1380,
  upd(t) {
    const K = life('s1t', t, { mouth: 'sad', brows: 'worry', closed: t > 1.2, look: [-.5, .2], tilt: 6, R: [100, -60], hR: 'fist', L: [40, -178], hL: 'open', seed: 1 });
    atHand('s1cl', 's1t', K.hr, 0, -10, 4, 1.05); cheapLehengaFlop('s1c', P(t, .6, .6));
  }
});

// ================= S2 the website: heavy, flowy, designer — "Heavy · Flowy · Designer 😍" =================
addScene('c3', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EC"/>` + rosettes('s2r', 540, 900, .16, '#F2A0BD') + `<g transform="translate(540,900) scale(1.25)">${SITE('s2w')}</g>` + sparks([[150, 640], [930, 640], [150, 1160], [930, 1180]], 'c4'),
  html: LBL('c3', '<span class="hl">Website</span> pe? 😍', 'c4-0.05') + LBL('c4', 'Heavy · Flowy · <span class="hl">Designer</span> 😍'),
  noWm: true, cam: [1, 1.06], fy: 900, capY: 1380,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 8); op($('s2w-tag'), P(t, T('c4') + .6, .2));
    life('s2wm', t, { mouth: 'smile', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [150, -40], L: CLASP, hR: 'open', hL: 'open', seed: 8 });
  }
});

// ================= S3 unboxing: the box opens, the lehenga comes out and flops flat — "Patla 😩 · Chamakdaar 🙈 · Plastic jaisa 😭" =================
addScene('c5', 'c7', {
  svg: blueRoom('s3') + `<g transform="translate(330,${FLOOR + 30})">${deliveryBoxSVG('s3bx', 380)}</g>` + stand('s3t', TA.home, 720, feet(.84), .84) + `<g id="s3cl">${cheapLehengaSVG('s3c')}</g>`,
  html: LBL('c5', '<span class="hl">Ghar pe</span> aaya? 📦', 'c6-0.05') +
    BUB(270, 500, 'c6', 'Patla 😩', 40) + BUB(270, 610, 'c6+0.7', 'Chamakdaar 🙈', 40) + BUB(270, 720, 'c6+1.4', 'Plastic jaisa 😭', 40),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  upd(t) {
    boxOpen('s3bx', P(t, T('c5') + .1, .5, E.out));
    const out = P(t, T('c5') + .7, .6, E.out), flop = P(t, T('c6') + .2, .8);
    const K = life('s3t', t, { mouth: flop > .3 ? 'sad' : 'o', brows: flop > .3 ? 'worry' : 'up', look: [-.6, -.2], tilt: flop > .3 ? 6 : -2, R: [lerp(30, 100, out), lerp(-20, -70, out)], hR: 'fist', L: flop > .5 ? [40, -178] : CLASP, hL: 'open', seed: 1 });
    atHand('s3cl', 's3t', K.hr, 0, -10, -4, 1.15); op($('s3cl'), out > 0 ? 1 : 0); cheapLehengaFlop('s3c', flop);
  }
});

// ================= S4 "Shaadi: 5 din 📅" vs "Return: 10 din ❌" — Tanvi panics =================
addScene('c7', 'c9', {
  svg: blueRoom('s4', { noBed: true }) + bust('s4t', TA.home, 540, FLOOR + 230, 1.05) + EMO('s4s', 770, 760, '😱', 80),
  html: `<div class="pill gold" style="left:540px;top:400px;font-size:50px" data-t="c7">Shaadi: <b>5 din</b> 📅</div>` +
    `<div class="pill" style="left:540px;top:520px;font-size:50px;background:#C0262D;color:#fff" data-t="c8">Return: <b>10 din</b> ❌</div>`,
  noWm: true, cam: [1, 1.05], fy: 840, capY: 1420,
  upd(t) {
    const pan = t > T('c8');
    life('s4t', t, { pivot: 0, mouth: pan ? 'shock' : 'flat', brows: 'worry', look: [0, -.6], tilt: pan ? Math.sin(t * 9) * 5 : 0, L: pan ? [40, -178] : CLASP, R: pan ? [40, -178] : CLASP, hL: 'open', hR: 'open', seed: 1 });
    popIn('s4s', t, T('c8') + .3);
  }
});

// ================= S5 Prachi by the bed — "Agli baar pehle PEHEN ke dekh! 🪞" → "Apne sheher ki dukaan pe TRIAL 📲" =================
addScene('c9', 'c13', {
  svg: blueRoom('s5') + stand('s5p', PR, 330, feet(.84), .84) + stand('s5t', TA.home, 790, feet(.84), .84),
  html: BUB(540, 380, 'c10', 'Naya mangwayegi? Woh bhi <b>10 din</b> 📦⏳', 36, 'c11-0.05') + BUB(540, 380, 'c11', 'Isse achha… <b>RENT</b> pe dekh le! 📲', 38, 'c12-0.05') +
    BUB(540, 380, 'c12', 'Pehle <b>TRIAL</b>… pasand aaye tabhi <b>FINAL</b> ✅', 34),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1320,
  upd(t) {
    const tip = t > T('c11');
    life('s5p', t, { mouth: t > T('c10') ? talkMouth(t, true) : 'smile', brows: 'up', look: [.8, 0], tilt: -4, R: tip ? IDEA : [100, -40], hR: tip ? 'point' : 'open', L: CLASP, hL: 'open', seed: 4 });
    life('s5t', t, { mouth: tip ? 'o' : 'flat', brows: tip ? 'up' : 'worry', look: [-.8, 0], tilt: tip ? 4 : 8, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S6 the app ("? ? ?"): 📍 City → 🎉 Shaadi → the rose lehenga → 📅 Trial booked ✓ =================
addScene('c13', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#E4F1FA"/>` + rosettes('s6r', 540, 900, .14, '#A9D0E8') + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s6ph', 0, 0, 560, 1000, PICK('s6a'))}</g>`,
  html: LBL('c13', '📍 <span class="hl">City</span> select', 'c14-0.05') + LBL('c14', '🎉 <span class="hl">Occasion</span> choose', 'c15-0.05') + LBL('c15', '📅 <span class="hl">Trial</span> book ✓'),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) {
    tf($('s6r'), 540, 900, 1, t * 6);
    chipOnAR('s6a', 0, P(t, T('c13') + .2, .15)); chipOnAR('s6a', 1, P(t, T('c14') + .1, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c14') + .4, .2)));
    op($('s6a-sel'), P(t, T('c14') + .9, .2)); chipOnAR('s6a', 2, P(t, T('c15') + .1, .15)); op($('s6a-bk'), P(t, T('c15') + .8, .25));
  }
});

// ================= S7 trial at a shop in her city: Tanvi in the rose lehenga twirls at the mirror — "Jo dekha… WAHI mila ✅" =================
addScene('c16', 'c17', {
  svg: rentalShopBG('s7') + `<g transform="translate(330,${FLOOR + 30})">${standMirrorSVG('s7m')}</g>` + stand('s7t', TA.leh, 740, feet(.84), .84) + sparks([[600, 620], [920, 640], [960, 1060]], 'c16+0.4'),
  html: LBL('c16', 'Jo dekha… <span class="hl">WAHI</span> mila ✅', 'c16+1.4') + LBL('c16+1.4', '<span class="hl">Rent</span> pe le liya ✓ 🛍️'),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  init() { $('s7m-ref').innerHTML = `<g transform="translate(0,-560)">${lehengaHangerSVG('', ROSE_LEH_O, .62)}</g>`; },
  upd(t) {
    life('s7t', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 3) * 5, L: [150, -150 + Math.sin(t * 6) * 10], R: [150, -150 - Math.sin(t * 6) * 10], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S8 "Online order mein aisa hua hai? 👇" — comments float up =================
addScene('c17', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#E4F1FA"/>` + rosettes('s8r', 540, 900, .14, '#A9D0E8') + bust('s8t', TA.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s8c', ['Haan 😭', 'Size galat 🙈', 'Rang alag 😩', 'Bilkul mere saath 😂'])}</g>`,
  html: LBL('c17', 'Online order mein <span class="hl">aisa</span> hua hai? 👇', '', 320, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c17') + .3, .55, -40, 1100);
    life('s8t', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S9 the wedding (pink floral stage): Tanvi glows; guests — "Ye lehenga kahan se liya? 😍" =================
const GUEST_A = { hairStyle: 'bun', earrings: true, bindi: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A14', top: '#2F7F7A', topD: '#226360', pallu: '#7FC4BC', border: C.gold, skirt: { c: '#2F7F7A', d: '#226360', b: C.gold, w: 205 } };
const GUEST_B = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#D9A47E', skin2: '#C28C66', hair: '#1E140F', top: '#7A4FA0', topD: '#5D3A7E', embroidery: true, pants: { c: '#F6E7C8', d: '#DCC9A2', hem: 150 } };
addScene('c19', 'c21', {
  svg: weddingBG({ wall: '#FBE3EC', low: '#F6CFDC' }) + stand('s9a', GUEST_A, 200, feet(.74), .74) + stand('s9t', TA.leh, 540, feet(.82), .82) + stand('s9b', GUEST_B, 880, feet(.74), .74) +
    sparks([[400, 640], [690, 620], [540, 520]], 'c19+0.2'),
  html: BUB(540, 400, 'c20', 'Ye lehenga <b>kahan se</b> liya? 😍', 40),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  upd(t) {
    life('s9t', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [150, -40], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    const ask = t > T('c20');
    life('s9a', t, { mouth: ask ? 'o' : 'smile', brows: 'up', look: [.8, 0], tilt: 4, R: ask ? [100, -110] : CLASP, hR: 'point', L: CLASP, hL: 'open', seed: 3 });
    life('s9b', t, { mouth: ask ? 'grin' : 'smile', brows: 'up', look: [-.8, 0], tilt: -4, L: ask ? [40, -178] : CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 5 });
  }
});

// ================= S10 split card: "Online: Expectation ≠ Reality 😭" | "Trial: Reality = Expectation 😎" =================
addScene('c21', 'c23', {
  svg: splitPanel(-1, 's10L', `<rect width="${W}" height="${H}" fill="#F3E0E0"/>` + `<g transform="translate(450,860) scale(.55)">${SITE('s10w')}</g>` + `<g transform="translate(640,700)"><g id="s10cl">${cheapLehengaSVG('s10c')}</g></g>`) +
    splitPanel(1, 's10R', `<rect width="${W}" height="${H}" fill="#E0F3E8"/>` + stand('s10t', TA.leh, 540, feet(.74), .74)) + splitLineSVG('s10ln'),
  html: BUB(270, 420, 'c21', '<b>Online</b> 😭', 44) + BUB(270, 530, 'c21+0.6', 'Expectation <b>≠</b><br>Reality', 32) +
    BUB(810, 420, 'c22', '<b>Trial</b> 😎', 44) + BUB(790, 530, 'c22+0.6', 'Reality <b>=</b><br>Expectation', 32),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1420,
  upd(t) {
    cheapLehengaFlop('s10c', 1); op($('s10R-dim'), t < T('c22') ? .45 : 0); op($('s10L-dim'), t > T('c22') ? .3 : 0);
    life('s10t', t, { mouth: 'grin', brows: 'up', wink: t > T('c22') + .8, look: [0, 0], R: [150, -40], hR: 'thumb', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c23', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11ph', 0, 0, 560, 1000, PICK('s11a'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c23+0.9') + flash('s11fl'),
  html: LBL('c23', 'Woh <span class="hl">app</span>? 🤔', 'c23+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c23+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { [0, 1, 2].forEach(i => chipOnAR('s11a', i, 1)); [0, 1, 2, 3].forEach(i => op($(`s11a-r${i}`), 1)); op($('s11a-sel'), 1); op($('s11a-bk'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c23') + .9, .3));
    const f = t - T('c23') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Tanvi (rose lehenga) and Prachi, full body; comment box types LEHENGA; logo =================
addScene('c24', 9999, {
  svg: weddingBG({ wall: '#FBE3EC', low: '#F6CFDC' }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s12t', TA.leh, 390, feet(.78), .78) + stand('s12p', PR, 710, feet(.78), .78) +
    sparks([[160, 720], [930, 720]], 'c24+0.2') + `<g transform="translate(540,450)"><g data-t="c24+0.5" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c24', 'Pehle <span class="hl">trial</span>, phir <span class="hl">rent</span> 🪞', 'c25-0.05', 300) + LBL('c25', 'Comment <span class="hl">LEHENGA</span> 👇', '', 300) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s12t', t, { mouth: 'grin', brows: 'up', look: [.2, 0], L: WAVE(t, T('c24')), hL: 'open', R: [9, -14], seed: 1 });
    life('s12p', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], wink: t > T('c25'), R: [150, -40], hR: 'thumb', L: [9, -14], seed: 4 });
    commentType('s12cb', t, T('c25') + .1, 'LEHENGA', 700, 7);
  }
});

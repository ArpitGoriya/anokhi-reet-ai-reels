// ===== Mummy: "Ye lehenga sambhal ke rakh… teri BETI ki shaadi mein kaam aayega" 🙄 (female voice) =====
// Sneha (SNEHA_M .home peach kurti / .mint / .orange98) narrates; Mummy (MUMMY_M maroon saree, specs on her head; .down).
// Full bodies in every scene. No amounts (brand): a bookings counter. App = "ek app" / "? ? ?" until the reveal.
// New: plasticCoverSVG, futureCardSVG, look options puff (puffed sleeves) and specsUp.
const SN = SNEHA_M, MU = MUMMY_M;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const LISTING = id => listScreen(id, MINT_M, ['Mint', 'Lehenga']);
const COVERED = (sc = .5) => `<g transform="scale(${sc})"><g transform="translate(0,40)">${lehengaHangerSVG('', MINT_M, .9)}</g>${plasticCoverSVG(330, 520)}</g>`;
const MINIPHONE = id => `<g id="${id}"><rect x="-22" y="-40" width="44" height="80" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-16" y="-32" width="32" height="60" rx="4" fill="#BFE3F2"/></g>`;
const HOME = id => homeBG(id, { noShelf: true, noClock: true });

// ================= S1 Mummy zips the mint lehenga into plastic — "Sambhal ke rakh… teri BETI ki shaadi mein kaam aayega! 🙏" · Sneha 😐 =================
addScene(0, 'c4', {
  svg: HOME('s1h') + almirahSVG('s1al', 960, FLOOR, .8) + stand('s1m', MU, 330, feet(.8), .8) + stand('s1s', SN.home, 760, feet(.8), .8) + `<g id="s1c">${COVERED(.46)}</g>` + EMO('s1e', 900, 560, '😐', 70),
  html: `<div class="title" style="top:300px;font-size:40px" data-t="-1" data-out="c2-0.05">Mummy ka <span class="g">PLAN</span>: beti ki shaadi ke liye 🙄</div>` +
    BUB(470, 380, 'c2', 'Sambhal ke rakh… teri <b>BETI</b> ki<br>shaadi mein kaam aayega! 🙏', 36),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1290,
  upd(t) {
    const A = life('s1m', t, { mouth: t > T('c2') ? talkMouth(t, t < T('c4') - .2) : 'flat', brows: 'sure', look: [.6, .2], tilt: 3, R: [130, -130], hR: 'fist', L: CLASP, hL: 'open', seed: 6 });
    atHand('s1c', 's1m', A.hr, 0, -10, Math.sin(t * 2) * 3, 1);
    life('s1s', t, { mouth: 'flat', brows: t > T('c3') ? 'worry' : 'norm', look: [-.8, 0], tilt: 0, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 4 });
    popIn('s1e', t, T('c3') + .3);
  }
});

// ================= S2 Sneha to camera — "Mummy… meri toh abhi SHAADI bhi nahi hui 😂" =================
addScene('c4', 'c5', {
  svg: HOME('s2h') + stand('s2s', SN.home, 540, feet(.9), .9) + EMO('s2e', 860, 560, '😂', 80),
  html: BUB(540, 380, 'c4', 'Mummy… meri toh abhi <b>SHAADI</b> bhi nahi hui 😂', 38),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1390,
  upd(t) {
    life('s2s', t, { mouth: talkMouth(t, t < T('c5') - .2), brows: 'up', look: [0, 0], tilt: -6, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 4 });
    popIn('s2e', t, T('c4') + .8);
  }
});

// ================= S3 the maths card: "Meri shaadi: ?" · "Beti ki shaadi: 2051 😳" — "25+ SAAL baad 📅" =================
addScene('c5', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s3r', 540, 900, .14, C.goldTan) + stand('s3s', SN.home, 200, feet(.7), .7) +
    `<g transform="translate(640,720)"><rect x="-330" y="-220" width="660" height="440" rx="30" fill="#FFFDF5" stroke="${OL}" stroke-width="${OW}"/>` +
    [-160, -80, 0, 80, 160].map(y => `<path d="M-300,${y} H300" stroke="#BFD9F2" stroke-width="3"/>`).join('') + `<path d="M-250,-220 V220" stroke="#F2A0A0" stroke-width="3"/>` +
    `<g id="s3a" opacity="0"><text x="-220" y="-110" font-family="Inter" font-weight="900" font-size="48" fill="${C.text}">Meri shaadi: <tspan fill="${C.red}">?</tspan></text></g>` +
    `<g id="s3b" opacity="0"><text x="-220" y="0" font-family="Inter" font-weight="900" font-size="48" fill="${C.text}">Beti ki shaadi:</text><text x="-220" y="90" font-family="Inter" font-weight="900" font-size="80" fill="${C.red}">2051 😳</text></g></g>`,
  html: LBL('c6', '<span class="hl">25+ SAAL</span> baad 📅', '', 380, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    tf($('s3r'), 540, 900, 1, t * 6); popIn('s3a', t, T('c5') + .3); popIn('s3b', t, T('c6') + .6);
    life('s3s', t, { mouth: t > T('c6') + .8 ? 'shock' : 'flat', brows: t > T('c6') + .8 ? 'up' : 'sure', look: [.8, -.3], tilt: 6, R: THINK, hR: 'point', L: CLASP, hL: 'open', seed: 4 });
  }
});

// ================= S4 the 2051 card: robots, flying cars, and the lehenga in a dusty cover — "Fashion 10 baar BADAL jayega 😂" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#0F1230"/>` + `<g transform="translate(540,860) scale(.88)">${futureCardSVG('s4f', '2051')}</g>`,
  html: LBL('c7', 'Fashion <span class="hl">10 baar</span> BADAL jayega 😂', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1350,
  init() { $('s4f-slot').innerHTML = `<g transform="translate(0,60)">${COVERED(.62)}</g><g transform="translate(0,230)">${dustSVG('s4d', 260)}</g><g transform="translate(-60,90) scale(.8)">${cobwebSVG(1)}</g>`; },
  upd(t) { tf($('s4f-car'), Math.sin(t * 1.2) * 40, Math.sin(t * 2) * 10, 1); tf($('s4f-ufo'), Math.sin(t * 1.6 + 1) * 30, Math.sin(t * 2.4) * 14, 1); }
});

// ================= S5 Sneha opens the old steel trunk — "SABOOT 👇" =================
addScene('c8', 'c10', {
  svg: HOME('s5h') + `<g transform="translate(640,${FLOOR})">${steelTrunkSVG('s5t', 440, ['#F28C28', '#C9B8A6', '#D2B5B5', '#BFB3CC'])}</g>` + stand('s5s', SN.home, 260, feet(.8), .8),
  html: LBL('c8', 'Aur <span class="hl">SABOOT</span>? 👇', '', 360, 54),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    trunkOpen('s5t', P(t, T('c9') + .1, .6, E.out));
    life('s5s', t, { mouth: t > T('c9') + .5 ? 'o' : 'smirk', brows: 'up', look: [.8, .3], tilt: 4, R: t > T('c9') ? [100, -60] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 4 });
  }
});

// ================= S6 out comes Mummy's 1998 lehenga: shiny orange, big sequins, puffed sleeves ✨ =================
addScene('c10', 'c13', {
  svg: HOME('s6h') + `<g transform="translate(640,${FLOOR})">${steelTrunkSVG('s6t', 440, ['#F28C28', '#C9B8A6', '#D2B5B5', '#BFB3CC'])}</g>` +
    `<g id="s6lw"><g transform="translate(640,0)"><g id="s6l">${lehengaHangerSVG('', ORANGE98_M, .7)}</g></g></g>` + stand('s6s', SN.home, 240, feet(.8), .8) +
    sparks([[520, 560], [780, 560], [640, 480]], 'c10+0.6') + EMO('s6x1', 860, 640, '🧡', 60) + EMO('s6x2', 860, 760, '✨', 60) + EMO('s6x3', 860, 880, '🎈', 60),
  html: LBL('c10', 'Mummy ne bhi <span class="hl">"beti ke liye"</span> rakha tha 😂', 'c11-0.05', 340, 38) +
    LBL('c11', 'CHAMAKDAAR orange 🧡', 'c12-0.05', 340, 46) + LBL('c12', 'Bade <span class="hl">SEQUINS</span> · PHOOLE sleeves ✨', '', 340, 40),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1290,
  init() { trunkOpen('s6t', 1); },
  upd(t) {
    const k = P(t, T('c10') + .1, 1, E.out); tf($('s6lw'), 0, lerp(FLOOR - 60, FLOOR - 640, k), 1); tf($('s6l'), 0, 0, 1, Math.sin(t * 2) * 4);
    op($('s6lw'), k > 0 ? 1 : 0); popIn('s6x1', t, T('c11') + .2); popIn('s6x2', t, T('c12')); popIn('s6x3', t, T('c12') + .6);
    life('s6s', t, { mouth: 'big', brows: 'up', look: [.8, -.3], tilt: 6, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 4 });
  }
});

// ================= S7 Sneha wears it, sequins flashing · Mummy bursts out laughing — "Mummy KHUD hans padi 🤣" =================
addScene('c13', 'c15', {
  svg: HOME('s7h') + stand('s7s', SN.orange98, 360, feet(.84), .84) + stand('s7m', MU, 790, feet(.8), .8) + sparks([[200, 700], [520, 640], [300, 1000], [520, 1040]], 'c13+0.2') + EMO('s7e', 940, 560, '🤣', 80),
  html: LBL('c13', 'Pehen ke <span class="hl">dikhaya</span>… 💃', 'c14-0.05') + LBL('c14', 'Mummy <span class="hl">KHUD</span> hans padi 🤣'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    life('s7s', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 3) * 6, R: [150, -150], hR: 'open', L: [150, -150], hL: 'open', seed: 4 });
    const lol = t > T('c14');
    life('s7m', t, { mouth: lol ? 'big' : 'o', brows: 'up', closed: lol, look: [-.6, 0], tilt: lol ? Math.sin(t * 10) * 4 - 6 : 0, L: lol ? [40, -178] : CLASP, hL: 'open', R: lol ? [100, -40] : CLASP, hR: 'open', seed: 6 });
    popIn('s7e', t, T('c14') + .2);
  }
});

// ================= S8 the app ("? ? ?"): Photo → Size → Rent → Ready ✓ — "Mint Lehenga · Rent par ✓" =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F4EC"/>` + rosettes('s8r', 540, 900, .14, '#AEDCC7') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s8p', 0, 0, 560, 1000, LISTING('s8l'))}</g>`,
  html: LBL('c15', 'Apna lehenga… ek <span class="hl">app</span> pe ✓ 📲'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); [0, 1, 2, 3].forEach(i => op($(`s8l-s${i}`), P(t, T('c15') + .2 + i * .35, .15))); op($('s8l-card'), P(t, T('c15') + 1.7, .25)); }
});

// ================= S9 split card: "25 saal ALMARI mein 🔒🕸️" vs "Har mahine kisi ki SHAADI mein 💃" =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s9r', 540, 900, .14, C.goldTan) +
    `<g transform="translate(540,830) scale(1.08)">${compareCardSVG('s9k', ['25 SAAL', ['Almari mein', 'band 🔒', 'jaale 🕸️'], '❌'], ['HAR MAHINA', ['Kisi ki', 'SHAADI mein', 'nachte 💃'], '✅'])}</g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); [['L', T('c16') + .1], ['R', T('c17') + .1]].forEach(([s, at]) => { op($(`s9k-${s}`), t > at ? 1 : 0); }); }
});

// ================= S10 "Mummy ne kuch 'beti ke liye' rakha hai? 👇" — comments =================
addScene('c18', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s10r', 540, 900, .14, '#F2B6C4') + stand('s10s', SN.home, 230, feet(.74), .74) +
    `<g transform="translate(540,0)">${commentChipsSVG('s10c', ['Lehenga 😂', 'Saree 🥻', 'Pura trunk 🙈', 'Gehne bhi 💍'])}</g>`,
  html: LBL('c18', 'Mummy ne kuch <span class="hl">"beti ke liye"</span><br>rakha hai? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); commentChips('s10c', 4, t, T('c18') + .5, .55, -60, 1100);
    life('s10s', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 4 });
  }
});

// ================= S11 "1 saal baad… 📅" — Mummy sees the bookings counter climb to 12; her specs slide down 😳 =================
addScene('c20', 'c21', {
  svg: HOME('s11h') + stand('s11s', SN.home, 280, feet(.8), .8) + `<g id="s11mu">${stand('s11m', MU, 720, feet(.8), .8)}</g><g id="s11md" opacity="0">${stand('s11m2', MU.down, 720, feet(.8), .8)}</g>` +
    MINIPHONE('s11ph') + `<g transform="translate(930,470) scale(.62)">${counterBadgeSVG('s11b', 'BOOKINGS')}</g>` + EMO('s11e', 940, 760, '😳', 64),
  html: LBL('c20', '<span class="hl">1 saal</span> baad… 📅', '', 360, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    const n = Math.round(lerp(0, 12, P(t, T('c20') + .4, 1.2))); counterSet('s11b', n, n >= 12 ? '🔥' : '🔔');
    const down = t > T('c20') + 1.7; op($('s11mu'), down ? 0 : 1); op($('s11md'), down ? 1 : 0);
    const o = { mouth: down ? 'shock' : 'o', brows: 'up', look: [-.5, .4], tilt: down ? -6 : 0, L: CLASP, hL: 'open', R: [100, -60], hR: 'fist', seed: 6 };
    life('s11m', t, o); const A = life('s11m2', t, o); atHand('s11ph', down ? 's11m2' : 's11m', A.hr, 0, -20, 0, 1);
    life('s11s', t, { mouth: 'smirk', brows: 'up', look: [.8, 0], tilt: 4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 4 });
    popIn('s11e', t, T('c20') + 1.8);
  }
});

// ================= S12 Mummy glances at the trunk, then at Sneha — "Beta… MERA wala bhi daal de 🙈" =================
addScene('c21', 'c24', {
  svg: HOME('s12h') + `<g transform="translate(910,${FLOOR})">${steelTrunkSVG('s12t', 300, ['#F28C28', '#C9B8A6', '#D2B5B5'])}</g>` + stand('s12s', SN.home, 230, feet(.8), .8) + stand('s12m', MU.down, 600, feet(.8), .8) + EMO('s12e', 760, 520, '🙈', 70),
  html: LBL('c21', 'Thodi der… <span class="hl">chup</span> 🤔', 'c23-0.05') + BUB(540, 380, 'c23', 'Beta… <b>MERA</b> wala bhi daal de 🙈', 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    const atTrunk = t > T('c22') && t < T('c23');
    life('s12m', t, { mouth: t > T('c23') ? talkMouth(t, t < T('c24') - .2) : 'flat', brows: t > T('c23') ? 'worry' : 'norm', look: atTrunk ? [.9, .4] : [-.8, 0], tilt: atTrunk ? 6 : -4, L: CLASP, hL: 'open', R: atTrunk ? [130, -40] : CLASP, hR: 'point', seed: 6 });
    life('s12s', t, { mouth: t > T('c23') + .5 ? 'big' : 'smirk', brows: 'up', look: [.8, 0], tilt: 4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 4 });
    popIn('s12e', t, T('c23') + .5);
  }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c24', 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, LISTING('s13l'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c24+0.9') + flash('s13fl'),
  html: LBL('c24', 'Woh <span class="hl">app</span>? 🤔', 'c24+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c24+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s13l-s${i}`), 1)); op($('s13l-card'), 1); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6); op($('s13l-real'), P(t, T('c24') + .9, .3));
    const f = t - T('c24') - .9; op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Sneha in mint and Mummy holding her orange lehenga (full body); comment box types RENT; logo =================
addScene('c25', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E3F4EC"/>` + rosettes('s14r', 540, 900, .16, '#AEDCC7') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s14s', SN.mint, 360, feet(.8), .8) + stand('s14m', MU, 740, feet(.8), .8) + `<g id="s14l"><g transform="scale(.4)">${lehengaHangerSVG('', ORANGE98_M, .9)}</g></g>` + sparks([[130, 640], [950, 640]], 'c25+0.2') +
    `<g transform="translate(540,470)"><g data-t="c25+0.4" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c25', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', 'c26-0.05', 320, 38) + LBL('c26', 'Comment <span class="hl">RENT</span> 👇', '', 320) +
    `<img id="s14wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6);
    life('s14s', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c26') + .6, R: WAVE(t, T('c25')), hR: 'open', L: [9, -14], seed: 4 });
    const A = life('s14m', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [130, -130], hR: 'fist', L: [9, -14], seed: 6 });
    atHand('s14l', 's14m', A.hr, 0, -10, Math.sin(t * 2) * 4, 1);
    commentType('s14cb', t, T('c26'), 'RENT', 700, 7);
  }
});

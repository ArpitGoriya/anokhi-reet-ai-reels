// ===== Lehenga bechne gayi… dukaan wala bola "Bas itna dunga" 😳 (female voice) =====
// Avni (AVNI_W .home mustard top / .red deep-red gota lehenga) narrates; second-hand shopkeeper Pravinbhai (PRAVIN_P);
// friend Krupa (KRUPA_LB). No rupee amounts (brand): the calculator shows a tiny coin. App = "ek app" / "? ? ?" until
// the reveal. New: secondHandShopBG, shopCounterFrontSVG, compareCardSVG, look option checks (checked shirt).
const AV = AVNI_W, PR = PRAVIN_P, KR = KRUPA_LB, RL = RED_GOTA_P;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const LISTING = id => listScreen(id, RL, ['Red', 'Lehenga']);
const LEH_IN = sc => `<g transform="translate(0,-360)">${lehengaHangerSVG('', RL, sc)}</g>`;
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); };
const CTOP = FLOOR - 140;
// the lehenga lying on the counter (a hanger look turned on its side), group `${id}` to flip it
const lyingLeh = (id, x, y, sc = .7) => `<g transform="translate(${x},${y})"><g id="${id}"><g transform="rotate(-90) translate(0,-160)">${lehengaHangerSVG('', RL, sc)}</g></g></g>`;
const paan = id => `<g id="${id}"><path d="M-14,-318 q8,10 18,4" fill="none" stroke="#B3122B" stroke-width="6" stroke-linecap="round"/></g>`;

// ================= S1 the second-hand shop: calculator shows a tiny 🪙 — Avni's jaw drops =================
addScene(0, 'c3', {
  svg: secondHandShopBG('s1') + bust('s1p', PR, 790, CTOP + 120, .9) + stand('s1a', AV.home, 250, feet(.8), .8) + shopCounterFrontSVG(CTOP + 120) +
    lyingLeh('s1l', 560, CTOP + 100, .62) + `<g transform="translate(860,${CTOP + 40}) scale(.55)">${calculatorSVG('s1c', '')}</g>` + EMO('s1coin', 870, CTOP - 80, '🪙', 54) + EMO('s1e', 430, 640, '😳', 80),
  html: `<div class="title" style="top:360px;font-size:54px" data-t="-1">Shauk wala lehenga…<br>sirf <span class="g">ITNA?!</span> 😳</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1300,
  upd(t) {
    const hit = t > T('c2') + .3;
    life('s1p', t, { pivot: 0, mouth: talkMouth(t, t > T('c2') && t < T('c3') - .3), brows: 'sure', look: [-.6, .5], tilt: 4, R: [100, -40 + Math.sin(t * 14) * 6], hR: 'point', L: CLASP, hL: 'open', seed: 7 });
    popIn('s1coin', t, T('c2') + .2);
    life('s1a', t, { mouth: hit ? 'shock' : 'smile', brows: hit ? 'up' : 'norm', look: [.8, .2], tilt: hit ? -6 : 0, L: hit ? [40, -178] : CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 2 });
    popIn('s1e', t, T('c2') + .5);
  }
});

// ================= S2 "Result 6 mahine baad dekho 👀" — Avni winks =================
addScene('c3', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE9E3"/>` + rosettes('s2r', 540, 900, .16, '#F0B9A8') + bust('s2a', AV.home, 540, FLOOR + 220, 1.1) + EMO('s2e', 820, 760, '📅', 90),
  html: LBL('c3', 'Result <span class="hl">6 mahine</span> baad dekho 👀', '', 360, 46),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1400,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 6); popIn('s2e', t, T('c4'));
    life('s2a', t, { pivot: 0, mouth: 'smirk', brows: 'up', wink: t > T('c4') + .3, look: [0, 0], tilt: -6, R: [100, -60], hR: 'point', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S3 flashback "⏪ Sagai 💍" — Avni in the red gota lehenga =================
addScene('c5', 'c6', {
  svg: weddingThemeBG('s3w', 'pink') + stand('s3a', AV.red, 540, feet(.86), .86) + `<g transform="translate(800,720)"><g data-t="c5+0.3" data-k="pop" data-bob="6">${ringSVG(1.2)}</g></g>` + sparks([[220, 640], [880, 980]], 'c5+0.5'),
  html: LBL('c5', '⏪ Meri <span class="hl">sagai</span> 💍'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) { life('s3a', t, { mouth: 'grin', brows: 'up', look: [.3, -.2], tilt: Math.sin(t * 1.5) * 4, R: [12, -110], hR: 'open', L: CLASP, hL: 'open', seed: 2 }); }
});

// ================= S4 "1 baar ✓" — the almari closes 🔒 =================
addScene('c6', 'c7', {
  svg: homeBG('s4h', { noShelf: true, noClock: true }) + almirahSVG('s4al', 540, FLOOR, 1.35) + EMO('s4lk', 540, 640, '🔒', 120),
  html: LBL('c6', '<span class="hl">1 baar</span> ✓ … phir ALMARI 🔒'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1400,
  init() { $('s4al-inside').innerHTML = LEH_IN(.95); },
  upd(t) { doors('s4al', 1 - P(t, T('c6') + .6, .45, E.in)); popIn('s4lk', t, T('c6') + 1.1); }
});

// ================= S5 Avni packs the lehenga into a bag — "Bech deti hoon… kuch toh aayega 🤷‍♀️" =================
addScene('c7', 'c9', {
  svg: homeBG('s5h', { noShelf: true }) + stand('s5a', AV.home, 330, feet(.82), .82) + `<g transform="translate(740,${FLOOR - 10}) scale(.9)"><g id="s5l">${lehengaHangerSVG('', RL, .8)}</g>${bagSVG()}</g>`,
  html: BUB(560, 380, 'c7', 'Bech deti hoon… <b>kuch toh aayega</b> 🤷‍♀️', 38),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    const k = P(t, T('c7') + .6, 1.2, E.inOut); tf($('s5l'), 0, lerp(-260, 60, k), lerp(1, .6, k)); op($('s5l'), 1 - P(t, T('c7') + 1.6, .3));
    life('s5a', t, { mouth: 'flat', brows: 'worry', look: [.8, .3], tilt: 4, R: [100, -40], hR: 'open', L: t > T('c8') ? [60, -60] : CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S6 the shop: Pravinbhai flips the lehenga — "Purana hai… bas itna 😏" · "EK hi baar pehna hai! 😤" · "Madam, purana toh purana 🤷‍♂️" =================
addScene('c9', 'c13', {
  svg: secondHandShopBG('s6') + bust('s6p', PR, 780, CTOP + 120, .92) + stand('s6a', AV.home, 250, feet(.8), .8) + shopCounterFrontSVG(CTOP + 120) + lyingLeh('s6l', 600, CTOP + 100, .62) +
    `<g transform="translate(780,0)">${paan('s6pn')}</g>`,
  html: BUB(700, 360, 'c10', 'Purana hai… <b>bas itna</b> 😏', 40, 'c11-0.05') + BUB(380, 360, 'c11', '<b>EK hi baar</b> pehna hai! 😤', 40, 'c12-0.05') + BUB(700, 360, 'c12', 'Madam, <b>purana toh purana</b> 🤷‍♂️', 38),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    const flip = Math.sin(P(t, T('c9') + .3, 1.6) * Math.PI * 2); tf($('s6l'), 0, -Math.abs(flip) * 30, 1, flip * 12);
    const pt = (t > T('c10') && t < T('c11') - .2) || (t > T('c12') && t < T('c13') - .2), at = t > T('c11') && t < T('c12') - .2;
    life('s6p', t, { pivot: 0, mouth: pt ? talkMouth(t, true) : 'smirk', brows: 'sure', look: [-.8, .2], tilt: t > T('c12') ? 8 : 2, R: t > T('c12') ? [150, -40] : [100, -40], hR: 'open', L: t > T('c12') ? [150, -40] : CLASP, hL: 'open', seed: 7 });
    life('s6a', t, { mouth: at ? talkMouth(t, true) : (t > T('c10') ? 'worry' : 'flat'), brows: at ? 'angry' : 'worry', look: [.8, 0], tilt: at ? -6 : 0, L: at ? [100, -60] : CLASP, hL: 'point', R: CLASP, hR: 'open', seed: 2 });
  }
});

// ================= S7 Avni walks out with the bag — "Nahi bechna 🙅‍♀️" =================
addScene('c13', 'c14', {
  svg: secondHandShopBG('s7') + `<g id="s7aw">${stand('s7a', AV.home, 0, 0, .82)}<g transform="translate(115,250) scale(.42)">${bagSVG()}</g></g>`,
  html: LBL('c13', 'Nahi <span class="hl">bechna</span> 🙅‍♀️', '', 360, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    const k = P(t, T('c13'), 1.6, E.inOut); tf($('s7aw'), lerp(360, 900, k), feet(.82) - Math.abs(Math.sin(t * 8)) * 8 * (k < 1 ? 1 : 0), 1);
    const A = life('s7a', t, { mouth: 'flat', brows: 'angry', look: [.8, 0], tilt: 0, R: [9, -14], hR: 'fist', L: [9, -14], seed: 2 });
  }
});

// ================= S8 home: Krupa on the sofa — "Bech kyun rahi hai? RENT pe de… lehenga bhi TERA rahega 😌" =================
addScene('c14', 'c16', {
  svg: homeBG('s8h', { noShelf: true }) + sofaSVG(720, FLOOR - 40) + bust('s8k', KR, 720, FLOOR + 10, .85) + stand('s8a', AV.home, 260, feet(.8), .8) + `<g transform="translate(400,${FLOOR - 30}) scale(.5)">${bagSVG()}</g>`,
  html: BUB(700, 360, 'c14', 'Bech <b>kyun</b> rahi hai? 🤨', 40, 'c15-0.05') + BUB(640, 360, 'c15', '<b>RENT</b> pe de… lehenga bhi<br><b>TERA</b> rahega 😌', 38),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    life('s8k', t, { pivot: 0, mouth: talkMouth(t, t < T('c16') - .2), brows: 'up', look: [-.8, 0], tilt: -4, R: CLASP, L: t > T('c15') ? [100, -60] : CLASP, hL: 'point', hR: 'open', seed: 8 });
    life('s8a', t, { mouth: t > T('c15') + .8 ? 'grin' : 'o', brows: 'up', look: [.8, 0], tilt: 0, L: CLASP, R: t > T('c15') + .8 ? IDEA : CLASP, hR: 'point', hL: 'open', seed: 2 });
  }
});

// ================= S9 the app ("? ? ?"): Photo → Size → Rent → Ready ✓ — "Red Lehenga · Rent par ✓" =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE9E3"/>` + rosettes('s9r', 540, 900, .14, '#F0B9A8') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s9p', 0, 0, 560, 1000, LISTING('s9l'))}</g>`,
  html: LBL('c16', 'Ek <span class="hl">app</span> pe list ✓ 📲'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); [0, 1, 2, 3].forEach(i => op($(`s9l-s${i}`), P(t, T('c16') + .2 + i * .25, .15))); op($('s9l-card'), P(t, T('c16') + 1.2, .25)); }
});

// ================= S10 month pages + BOOKINGS counter: MAHINA 1 → 2 · MAHINA 3 → 5 · MAHINA 6 → 11 🔥 =================
addScene('c17', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s10r', 540, 900, .14, C.goldTan) + `<g transform="translate(470,860) scale(.75)">${monthPagesSVG('s10c', [['MAHINA 1', 2], ['MAHINA 3', 5], ['MAHINA 6', 6]])}</g>` +
    `<g transform="translate(870,1160) scale(.7)"><g id="s10bw">${counterBadgeSVG('s10b', 'BOOKINGS')}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1380,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); monthPages('s10c', 3, t, [T('c17'), T('c18'), T('c19')], .2);
    const n = t > T('c19') + .4 ? Math.round(lerp(5, 11, P(t, T('c19') + .4, 1))) : t > T('c18') + .3 ? 5 : t > T('c17') + .3 ? 2 : 0;
    counterSet('s10b', n, n >= 11 ? '🔥' : '🔔'); tf($('s10bw'), 0, 0, n >= 11 ? 1 + .05 * Math.sin(t * 10) : 1);
  }
});

// ================= S11 "Kapde purane mein beche hain? Kitne mile? 👇" — comments =================
addScene('c20', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE9E3"/>` + rosettes('s11r', 540, 900, .14, '#F0B9A8') + bust('s11a', AV.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s11c', ['Bahut kam 😭', 'Aadhe se bhi kam 🙈', 'Kuch nahi 😩', 'Kabhi nahi bechunga 😤'])}</g>`,
  html: LBL('c20', 'Kapde purane mein beche hain?<br><span class="hl">Kitne mile?</span> 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); commentChips('s11c', 4, t, T('c20') + .5, .6, -60, 1100);
    life('s11a', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S12 the comparison card: BECHA ❌ vs RENT ✅ — Avni smiles 😎 =================
addScene('c22', 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s12r', 540, 900, .14, C.goldTan) +
    `<g transform="translate(540,830) scale(1.08)">${compareCardSVG('s12k', ['BECHA', ['Ek baar ke', 'paise', 'Lehenga GAYA'], '❌'], ['RENT', ['11 bookings', 'har baar kamaai', 'Lehenga MERA'], '✅'])}</g>` +
    EMO('s12e', 880, 1230, '😎', 90) + sparks([[760, 450], [1000, 700]], 'c23+0.4'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    [['L', T('c22') + .1], ['R', T('c23') + .1]].forEach(([s, at]) => { const k = P(t, at, .35, E.back); op($(`s12k-${s}`), t > at ? 1 : 0); tf($(`s12k-${s}`), 0, 0, 1, 0); });
    popIn('s12e', t, T('c24') + .3);
  }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c25', 'c26', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, LISTING('s13l'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c25+0.9') + flash('s13fl'),
  html: LBL('c25', 'Woh <span class="hl">app</span>? 🤔', 'c25+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c25+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s13l-s${i}`), 1)); op($('s13l-card'), 1); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6); op($('s13l-real'), P(t, T('c25') + .9, .3));
    const f = t - T('c25') - .9; op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Avni in the red lehenga and Krupa (full body); comment box types RENT; logo =================
addScene('c26', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FDE9E3"/>` + rosettes('s14r', 540, 900, .16, '#F0B9A8') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s14a', AV.red, 360, feet(.8), .8) + stand('s14k', KR, 740, feet(.8), .8) + sparks([[130, 640], [950, 640]], 'c26+0.2') +
    `<g transform="translate(540,470)"><g data-t="c26+0.4" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c26', 'Bechne se pehle socho… <span class="hl">RENT</span> pe do ✨', 'c27-0.05', 320, 38) + LBL('c27', 'Comment <span class="hl">RENT</span> 👇', '', 320) +
    `<img id="s14wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6);
    life('s14a', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c27') + .6, R: WAVE(t, T('c26')), hR: 'open', L: [9, -14], seed: 2 });
    life('s14k', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 8 });
    commentType('s14cb', t, T('c27'), 'RENT', 700, 7);
  }
});

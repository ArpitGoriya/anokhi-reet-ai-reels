// ===== Shaadi Hacks: Shaadi ke outfit mein ye galti mat karna! (flat sticker style: solid colour cards, yellow top
// label, TING!/GALTI! stickers, tape border top and bottom; fast cuts; female voice) =====
// Chintu (CHINTU_S), his sister Komal (KOMAL_S), shopkeeper Seth ji (SETH_JI, funny and harmless: rental shop owners
// are our listers too). App = "ek app" / "? ? ?" until the reveal. No prices or amounts (brand).
const KS = KOMAL_S;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '') => `<div class="pill gold" style="left:540px;top:310px;font-size:46px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const STICK = (x, y, at, text, col, rot = -10, fs = 64) => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop">${burstStickerSVG(text, col, fs)}</g></g>`;
const XMARK = (x, y, at, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><g data-t="${at}" data-k="pop"><path d="M-120,-120 L120,120 M120,-120 L-120,120" stroke="${OL}" stroke-width="56" stroke-linecap="round"/><path d="M-120,-120 L120,120 M120,-120 L-120,120" stroke="${C.red}" stroke-width="38" stroke-linecap="round"/></g></g>`;
const BIG = (at, html, fs = 130, top = 820) => `<div class="title" style="top:${top}px;font-size:${fs}px" data-t="${at}">${html}</div>`;
const COL = { cream: '#FBEFD9', coral: '#F2705E', pink: '#F7B6C8', mint: '#A8E0C8', yellow: '#F7D154', sky: '#9CCDEB' };
const TAPE = tapeBorderSVG();

// ================= F1 market: Chintu and Komal walking with bags — "Shaadi ka outfit 👗" → zoom "SABSE BADI GALTI? 😳" =================
addScene(0, 'c3', {
  svg: bazaarBG('f1', { noSun: true }) + `<g id="f1c">${stand('f1ch', CHINTU_S, 0, 0, .78)}<g transform="translate(105,90) scale(.42)">${bagSVG()}</g></g><g id="f1k">${stand('f1ko', KS.suit, 0, 0, .74)}<g transform="translate(-100,90) scale(.4)">${bagSVG()}</g></g>` + TAPE,
  html: LBL('-1', 'Shaadi ka outfit 👗', 'c2-0.05') + LBL('c2', '<span class="hl">SABSE BADI GALTI?</span> 😳'),
  noWm: true, cam: [1, 1.12], fy: 820,
  upd(t) {
    bazaarScroll('f1', t * 120, t);
    const bob = -Math.abs(Math.sin(t * 8)) * 10, z = P(t, T('c2'), .4, E.out);
    tf($('f1c'), 600, feet(.78) + bob, 1); tf($('f1k'), 360, feet(.74) - Math.abs(Math.sin(t * 8 + 1)) * 10, 1);
    life('f1ch', t, { mouth: z > .5 ? 'shock' : 'smile', brows: 'up', look: [-.6, 0], R: [9, -14], hR: 'fist', L: [9, -14], seed: 2 });
    life('f1ko', t, { mouth: z > .5 ? 'o' : 'grin', brows: 'up', look: [.6, 0], L: [9, -14], hL: 'fist', R: [9, -14], seed: 1 });
  }
});

// ================= F2 coral: "Ek din ke liye KHAREEDNA!" — Chintu, hand on mouth, big ❌, "GALTI!" =================
addScene('c3', 'c4', {
  svg: flatBG(COL.coral) + XMARK(540, 780, 'c3+0.15', 1.9) + stand('f2c', CHINTU_S, 540, feet(.86), .86) + STICK(820, 560, 'c3+0.3', 'GALTI!', '#141110', 12) + TAPE,
  html: LBL('c3', 'Ek din ke liye <span class="hl">KHAREEDNA!</span>'),
  noWm: true, cam: [1.06, 1], fy: 800,
  upd(t) { life('f2c', t, { mouth: 'shock', brows: 'worry', look: [0, 0], L: [150, -165], hL: 'open', R: [9, -14], seed: 2 }); }
});

// ================= F3 pink: "Maan lo…" =================
addScene('c4', 'c5', {
  svg: flatBG(COL.pink) + rosettes('f3r', 540, 900, .14, '#fff') + bust('f3c', CHINTU_S, 540, FLOOR + 200, 1.2) + TAPE,
  html: LBL('c4', 'Maan lo… 🤔'),
  noWm: true, cam: [1, 1.04], fy: 900,
  upd(t) { tf($('f3r'), 540, 900, 1, t * 10); life('f3c', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.4, -.8], R: [150, -150], hR: 'point', L: [9, -14], seed: 2 }); }
});

// ================= F4 the shop counter: Chintu points at Komal, Seth ji behind the counter — "Behen ki shaadi hai! 💍" =================
addScene('c5', 'c7', {
  svg: shopBG('f4', { noSign: true }) + stand('f4s', SETH_JI, 780, feet(.8) - 40, .8) + `<g transform="translate(0,${FLOOR - 340})">${''}</g>` +
    `<rect x="560" y="${FLOOR - 250}" width="520" height="${H - FLOOR + 250}" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="540" y="${FLOOR - 268}" width="560" height="30" rx="6" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    stand('f4k', KS.suit, 170, feet(.76), .76) + stand('f4c', CHINTU_S, 400, feet(.8), .8) + TAPE,
  html: LBL('c5+0.2', 'Behen ki <span class="hl">shaadi</span> hai! 💍'),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    life('f4c', t, { mouth: talkMouth(t, true), brows: 'up', look: [-.8, 0], L: [55, 25], hL: 'point', R: [9, -14], seed: 2 });
    life('f4k', t, { mouth: 'shy', brows: 'up', look: [.8, 0], blush: .5, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    life('f4s', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 6 });
  }
});

// ================= F5 yellow: Seth ji close-up, star eyes ⭐⭐, hands folded — "TING! ✨" =================
addScene('c7', 'c8', {
  svg: flatBG(COL.yellow) + rosettes('f5r', 540, 820, .16, '#fff') + bust('f5s', SETH_JI, 540, FLOOR + 230, 1.3) + STICK(820, 600, 'c7+0.3', 'TING! ✨', C.red, 10) + sparks([[300, 560], [760, 470]], 'c7+0.2') + TAPE,
  html: LBL('c7', 'Seth ji ki aankhein <span class="hl">chamak</span> gayi! ⭐'),
  noWm: true, cam: [1, 1.08], fy: 760,
  upd(t) { tf($('f5r'), 540, 820, 1, t * 14); life('f5s', t, { pivot: 0, mouth: 'grin', brows: 'up', stars: P(t, T('c7') + .2, .15), tilt: Math.sin(t * 6) * 4, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 6 }); }
});

// ================= F6 sky blue: a red lehenga on a mannequin with a big blank tag — "Mehenga lehenga 💸" =================
addScene('c8', 'c9', {
  svg: flatBG(COL.sky) + `<g transform="translate(540,${FLOOR + 40}) scale(1.25)">${mannequinSVG('#C0262D', '#97151B', '#E8C25E')}</g>` +
    `<g transform="translate(800,560) rotate(12)"><g data-t="c8+0.2" data-swing="10"><path d="M-80,-60 L60,-60 L110,0 L60,60 L-80,60 Z" fill="${C.gold}" stroke="${OL}" stroke-width="5"/><circle cx="70" cy="0" r="10" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="-10" y="20" text-anchor="middle" font-size="60">💸</text></g></g>` + TAPE,
  html: LBL('c8', '<span class="hl">Mehenga</span> lehenga 💸'),
  noWm: true, cam: [1, 1.05], fy: 800,
  upd(t) {}
});

// ================= F7 pink: Komal wears it at the shaadi, one photo flash 📸 — "1 baar ✓" =================
addScene('c9', 'c10', {
  svg: flatBG(COL.pink) + `<g transform="translate(0,-40)">${toranSVG(W, 0)}</g>` + stand('f7k', KS.red, 540, feet(.86), .86) + `<g transform="translate(830,560)"><g data-t="c9+0.2" data-k="pop" data-out="c9+0.6">${flashSVG(90)}</g></g>` + flash('f7fl') + TAPE,
  html: LBL('c9', '<span class="hl">1 baar</span> ✓'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) { const f = t - T('c9') - .2; op($('f7fl'), f > 0 && f < .25 ? (1 - f / .25) * .8 : 0); life('f7k', t, { mouth: 'grin', brows: 'up', look: [.6, -.2], L: [9, -14], R: CLASP, hR: 'open', seed: 1 }); }
});

// ================= F8 cream: the lehenga in a plastic cover inside the almari, cobweb 🕸️ — "Almari mein… 🔒" =================
addScene('c10', 'c11', {
  svg: flatBG(COL.cream) + almirahSVG('a8', 540, FLOOR + 62, 1.25) + `<g transform="translate(800,380)"><g data-t="c10+0.4" data-k="pop">${cobwebSVG(1.4)}</g></g>` +
    `<g transform="translate(700,1100)"><g data-t="c10+0.6" data-k="pop"><text font-size="110">🔒</text></g></g>` + TAPE,
  html: LBL('c10', '<span class="hl">Almari</span> mein… 🔒'),
  noWm: true, cam: [1, 1.04], fy: 800,
  init() { $('a8-inside').innerHTML = `<g transform="translate(0,-420)">${coverBagSVG({ c: '#C0262D', d: '#97151B', dupatta: '#E8C25E' }, .62)}</g>` + `<g transform="translate(100,-120)">${cobwebSVG(.8)}</g>`; },
  upd(t) { const o = P(t, T('c10'), .4, E.out); tf($('a8-dL'), 0, 0, lerp(1, .13, o), 0, -150, 0, 1); tf($('a8-dR'), 0, 0, lerp(1, .13, o), 0, 150, 0, 1); }
});

// ================= F9 coral: Chintu holding a giant calculator — "Ise kehte hain…" → a crown lands — "WEDDING TAX! 😩" =================
addScene('c11', 'c13', {
  svg: flatBG(COL.coral) + stand('f9c', CHINTU_S, 300, feet(.82), .82) + `<g id="f9calc">${calculatorSVG('f9k', 'TAX')}</g>` + `<g id="f9cr">${crownSVG(1)}</g>` + sparks([[760, 420], [940, 520]], 'c12+0.2') + TAPE,
  html: LBL('c11', 'Ise kehte hain…', 'c12-0.05') + LBL('c12', '<span class="hl">WEDDING TAX!</span> 😩'),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    life('f9c', t, { mouth: 'sad', brows: 'worry', look: [.8, -.3], tilt: -4, L: [9, -14], R: [90, -80], hR: 'open', seed: 2 });
    tf($('f9calc'), 700, 900, 1.05, 6);
    const d = P(t, T('c12'), .35, E.out); tf($('f9cr'), 700, lerp(200, 660, d), 1, 6); op($('f9cr'), t > T('c12') ? 1 : 0);
  }
});

// ================= F10 yellow: 4 outfits pop — "Mehendi · Sangeet · Shaadi · Reception" — "1 shaadi · 4 outfit 😵" =================
const FOUR = [['#F7C548', '#D9A52E', 'Mehendi'], ['#F49AB8', '#D9779A', 'Sangeet'], ['#C0262D', '#97151B', 'Shaadi'], ['#1F3260', '#15244A', 'Reception']];
addScene('c13', 'c15', {
  svg: flatBG(COL.yellow) + FOUR.map(([c, d, l], i) => `<g transform="translate(${150 + i * 260},${i % 2 ? 900 : 820})"><g data-t="c13+${(.2 + i * .35).toFixed(2)}" data-k="pop">` +
    `<rect x="-115" y="-200" width="230" height="330" rx="20" fill="#fff" stroke="${OL}" stroke-width="5"/><g transform="translate(0,-110)">${lehengaHangerSVG('', { c, d, dupatta: '#FFF0F5' }, .45)}</g>` +
    `<text y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${l}</text></g></g>`).join('') + STICK(540, 1180, 'c14', '😵 x4', C.red, -4, 60) + TAPE,
  html: LBL('c13', '1 shaadi · <span class="hl">4 outfit</span> 😵'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1420,
  upd(t) {}
});

// ================= F11 mint: "TRICK NO. 1️⃣" =================
addScene('c15', 'c16', {
  svg: flatBG(COL.mint) + rosettes('f11r', 540, 860, .2, '#fff') + TAPE,
  html: BIG('c15', 'TRICK<br>NO. <span class="g">1</span>'),
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('f11r'), 540, 860, 1, t * 12); }
});

// ================= F12 mint: Komal with a lehenga, thinking — "Dobara kab? 🤷‍♀️" → ❌ on the tag — "Pata nahi? MAT khareedo ❌" =================
addScene('c16', 'c20', {
  svg: flatBG(COL.mint) + stand('f12k', KS.suit, 330, feet(.82), .82) + `<g id="f12h">${lehengaHangerSVG('', { c: '#C0262D', d: '#97151B', dupatta: '#E8C25E' }, .7)}</g>` +
    `<g transform="translate(700,600)"><g data-t="c17-0.1" data-k="pop">${thoughtCloudSVG(500, 220)}<text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.text}">Dobara kab? 🤷‍♀️</text></g></g>` +
    XMARK(760, 1030, 'c19', .8) + TAPE,
  html: LBL('c16', '<span class="hl">Dobara</span> kab pehnoge?', 'c18-0.05') + LBL('c18', 'Pata nahi? <span class="hl">MAT</span> khareedo ❌'),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    const no = t > T('c19');
    const K = life('f12k', t, { mouth: no ? 'flat' : (t > T('c18') ? 'worry' : 'flat'), brows: no ? 'sure' : 'worry', look: [.6, -.6], tilt: -5, R: [60, -110], hR: 'fist', L: no ? [150, -40] : CLASP, hL: no ? 'open' : 'open', seed: 1 });
    atHand('f12h', 'f12k', K.hr, 40, 70, 0, 1);
  }
});

// ================= F13 sky blue: "TRICK NO. 2️⃣" =================
addScene('c20', 'c21', {
  svg: flatBG(COL.sky) + rosettes('f13r', 540, 860, .2, '#fff') + TAPE,
  html: BIG('c20', 'TRICK<br>NO. <span class="g">2</span>'),
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('f13r'), 540, 860, 1, t * 12); }
});

// ================= F14 sky blue: Komal's phone: app ("? ? ?") City → Occasion → lehenga cards "Rent" — "Rent pe lo 📲 · Daam pehle se likha ✅" =================
const PICK = { chips: ['📍 City', '🎉 Occasion', '✅ Daam'], pick: 2, mystery: true };
addScene('c21', 'c25', {
  svg: flatBG(COL.sky) + `<g transform="translate(640,850) scale(.9)"><g data-t="c21" data-k="pop">${phoneSVG('f14ph', 0, 0, 560, 1000, arPickScreen('f14a', PICK))}</g></g>` +
    stand('f14k', KS.suit, 170, feet(.62), .62) + TAPE,
  html: LBL('c21', '<span class="hl">Rent</span> pe lo 📲', 'c24-0.05') + LBL('c24', 'Daam <span class="hl">pehle se likha</span> ✅'),
  noWm: true, cam: [1, 1.04], fy: 850, capY: 1420,
  upd(t) {
    chipOnAR('f14a', 0, P(t, T('c22') + .4, .25)); chipOnAR('f14a', 1, P(t, T('c23'), .25)); chipOnAR('f14a', 2, P(t, T('c24') + .3, .25));
    for (let i = 0; i < 4; i++) op($(`f14a-r${i}`), P(t, T('c24') + .2 + i * .12, .2));
    op($('f14a-sel'), P(t, T('c23') + .6, .2));
    life('f14k', t, { mouth: 'grin', brows: 'up', look: [.8, -.2], R: [80, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= F15 yellow: "TRICK NO. 3️⃣" =================
addScene('c25', 'c26', {
  svg: flatBG(COL.yellow) + rosettes('f15r', 540, 860, .2, '#fff') + TAPE,
  html: BIG('c25', 'TRICK<br>NO. <span class="g">3</span>'),
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('f15r'), 540, 860, 1, t * 12); }
});

// ================= F16 yellow: 📅 Appointment card → Komal twirls at a mirror in the pink-gold lehenga — "Pehle TRIAL, phir faisla 🪞" =================
addScene('c26', 'c30', {
  svg: flatBG(COL.yellow) + `<g id="f16card" transform="translate(540,760)"><g data-t="c26+0.1" data-k="pop"><rect x="-300" y="-170" width="600" height="340" rx="30" fill="#fff" stroke="${OL}" stroke-width="6"/>` +
    `<text y="-50" text-anchor="middle" font-size="110">📅</text><text y="60" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="${C.text}">Appointment</text>` +
    `<g transform="translate(0,120)"><rect x="-110" y="-30" width="220" height="60" rx="30" fill="${C.emerald}"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">Booked ✓</text></g></g></g>` +
    `<g id="f16room" opacity="0"><g transform="translate(800,${FLOOR})">${standMirrorSVG('f16m')}</g><g id="f16w">${stand('f16k', KS.pink, 0, 0, .86)}</g>` + sparks([[300, 470], [600, 420], [240, 820]], 'c29') + `</g>` + TAPE,
  html: LBL('c26', 'Pehle <span class="hl">TRIAL</span>, phir faisla 🪞'),
  noWm: true, cam: [1, 1.05], fy: 800,
  upd(t) {
    const room = t > T('c28') - .1; op($('f16room'), room ? 1 : 0); op($('f16card'), room ? 0 : 1);
    const tw = P(t, T('c28'), 1.2, E.io);
    tf($('f16w'), 380, feet(.86), Math.cos(tw * Math.PI * 2) * .86, 0, 0, 0, .86);
    life('f16k', t, { mouth: t > T('c29') ? 'grin' : 'o', brows: 'up', look: [.8, 0], blush: t > T('c29') ? .5 : 0, L: t > T('c29') ? CLASP : [40, -40], R: t > T('c29') ? CLASP : [40, -40], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= F17 pink: Komal glowing at the shaadi, Chintu thumbs up, wallet still full 💰 — "Ek din ki shaadi · Ek din ka kharcha 😎" =================
addScene('c30', 'c32', {
  svg: flatBG(COL.pink) + `<g transform="translate(0,-40)">${toranSVG(W, 0)}</g>` + `<circle cx="380" cy="800" r="360" fill="url(#glow)" opacity=".8"/>` +
    stand('f17k', KS.pink, 360, feet(.84), .84) + stand('f17c', CHINTU_S, 790, feet(.84), .84) +
    `<g transform="translate(560,1210) scale(.8)"><g data-t="c31" data-k="pop"><rect x="-80" y="-80" width="70" height="90" rx="6" fill="#7FB77E" stroke="${OL}" stroke-width="4"/><rect x="-30" y="-95" width="70" height="100" rx="6" fill="#8CC48B" stroke="${OL}" stroke-width="4"/>${walletSVG('f17w')}<text x="130" y="0" font-size="80">💰</text></g></g>` +
    sparks([[200, 520], [520, 470], [360, 1000]], 'c30+0.1') + TAPE,
  html: LBL('c30', 'Ek din ki shaadi · <span class="hl">Ek din ka kharcha</span> 😎'),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1420,
  upd(t) {
    life('f17k', t, { mouth: 'grin', brows: 'up', look: [.3, -.2], tilt: 4, L: [9, -14], R: CLASP, hR: 'open', seed: 1 });
    life('f17c', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], wink: t > T('c31') + .3, R: [150, -30], hR: 'thumb', L: [9, -14], seed: 2 });
  }
});

// ================= F18 coral: the calculator with its crown gets a giant CANCEL stamp — "WEDDING TAX: CANCEL ❌😂" =================
addScene('c32', 'c33', {
  svg: flatBG(COL.coral) + `<g transform="translate(540,880) rotate(-4)">${calculatorSVG('f18k', 'TAX')}<g transform="translate(0,-240)">${crownSVG(1)}</g></g>` + `<g id="f18st">${stampSVG('CANCEL', 120)}</g>` + TAPE,
  html: LBL('c32', 'WEDDING TAX: <span class="hl">CANCEL</span> ❌😂'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) { stampIn($('f18st'), t, T('c32') + .7, 540, 900, -10); }
});

// ================= F19 the reveal: "Aur woh app?" — the ? ? ? header flips to Anokhi Reet =================
addScene('c33', 'c35', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('f19r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".5"/>` +
    `<g transform="translate(600,860) scale(.82)"><g data-t="c33" data-k="pop">${phoneSVG('f19ph', 0, 0, 560, 1000, arPickScreen('f19a', PICK))}</g></g>` +
    stand('f19k', KS.pink, 170, feet(.6), .6) + sparks([[300, 520], [880, 520], [260, 1220], [900, 1200], [600, 420]], 'c34') + flash('f19fl') + TAPE,
  html: LBL('c33', 'Woh <span class="hl">app</span>? 🤔', 'c34-0.05') + `<div class="title" style="top:340px;font-size:88px" data-t="c34">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1420,
  upd(t) {
    tf($('f19r'), 540, 860, 1, t * 8);
    op($('f19a-real'), P(t, T('c34'), .2)); op($('f19a-sel'), 1); [0, 1, 2].forEach(i => chipOnAR('f19a', i, 1)); [0, 1, 2, 3].forEach(i => op($(`f19a-r${i}`), 1));
    const fl = t - T('c34'); op($('f19fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .8 : 0);
    life('f19k', t, { mouth: t > T('c34') ? 'grin' : 'smile', brows: 'up', look: [.8, -.3], R: [80, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= F20 night venue: Chintu holds up a phone, Komal full-body in the lehenga — "Jiski shaadi aane wali hai…" → "Use ABHI bhejo! 📤"; comment box OUTFIT; small logo =================
addScene('c35', 9999, {
  svg: venueGateBG('f20') + stand('f20k', KS.pink, 330, feet(.74), .74) + stand('f20c', CHINTU_S, 770, feet(.76), .76) +
    `<g id="f20ph">${phoneSVG('f20pp', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FFF6E6"/><text y="40" text-anchor="middle" font-size="200">📤</text>`)}</g>` +
    `<g transform="translate(540,470)"><g data-t="c37" data-k="pop">${commentBoxSVG('f20cb', 700)}</g></g>` + TAPE,
  html: LBL('c35', 'Jiski shaadi <span class="hl">aane wali</span> hai…', 'c36-0.05') + LBL('c36', 'Use <span class="hl">ABHI</span> bhejo! 📤', 'c37-0.05') + LBL('c37', 'Comment <span class="hl">OUTFIT</span> 👇') +
    `<img id="f20wm" style="position:absolute;left:430px;top:1590px;width:220px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  init() { $('f20wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    const up = P(t, T('c35') + .2, .4, E.out);
    const C2 = life('f20c', t, { mouth: talkMouth(t, true), brows: 'up', look: [-.3, 0], R: [lerp(9, 150, up), lerp(-14, -150, up)], hR: 'fist', L: [9, -14], seed: 2 });
    atHand('f20ph', 'f20c', C2.hr, 0, -70, 0, .2);
    life('f20k', t, { mouth: 'grin', brows: 'up', look: [.3, -.2], tilt: 4, R: WAVE(t, T('c35')), hR: 'open', seed: 1 });
    commentType('f20cb', t, T('c37') + .2, 'OUTFIT', 700, 7);
  }
});

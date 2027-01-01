// ===== Mummy mera lehenga BARTAN-WALI ko de rahi thi 😱 (female: Kavya, one voice) =====
// Kavya (KAVYA_BW), Mummy (MUMMY_SC), bartan-wali aunty (AUNTY_BW). No rupee amounts except "plans ₹49 se shuru".
// App = "? ? ?" until the reveal (c13).
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const flashAt = (id, t, at, k = .9) => { const f = t - at; op($(id), f > 0 && f < .3 ? (1 - f / .3) * k : 0); };
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 335, fs = 54) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 52, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const LH = (L, h) => { const s = h / 365; return `<g transform="translate(0,${98 * s})">${lehengaHangerSVG('', L, s)}</g>`; };
const BG = (id, col, ros, x = 540) => `<rect width="${W}" height="${H}" fill="${col}"/>` + rosettes(id, x, 880, .15, ros);
const G = (id, s) => `<g id="${id}">${s}</g>`;
const EARH = [122, 127], UP = [118, 42], DOWN = [9, -14], PT = [80, -30], GIVE = [72, -14];
const KA = KAVYA_BW, MU = MUMMY_SC, AU = AUNTY_BW, MCL = { L: CLASP, hL: 'open', R: CLASP, hR: 'open' };
const HEADTOP = (id, sc) => { const q = PL[id]; return `translate(${q.x},${q.y - 505 * sc}) scale(${sc})`; };
// aunty with her basket on her head (head kept still)
const AUB = (id, x, sc) => { const s = stand(id, AU, x, feet(sc), sc); return s + `<g transform="${HEADTOP(id, sc)}"><g id="${id}-bk">${bartanBasketSVG()}</g></g>`; };
const ROWS = [[KAVYA_BW_WORN[0], '#CFE6F2', 'Peach 🧡'], [KAVYA_BW_WORN[1], '#FBE3C0', 'Green 💚']];

// ================= S1 hook: lehenga ⇄ dabba at the door; Kavya runs in slow motion, NAHIIII 😱 =================
addScene(0, 'c2', {
  svg: frontDoorBG('s1b') + AUB('s1a', 905, .64) + stand('s1u', MU, 515, feet(.72), .72) + G('s1l', LH(PEACH_BW, 250)) + G('s1d', `<g transform="scale(.8)">${steelDabbaSVG()}</g>`) + stand('s1k', KA, 175, feet(.72), .72) + sparks([[800, 700]], .6),
  html: `<div class="title" style="top:326px;font-size:52px" data-t="-1">Mummy mera <span class="g">LEHENGA</span><br><span class="g">BARTAN-WALI</span> ko de rahi thi 😱</div>` + BUB(215, 520, 'c1+1.9', '<b>NAHIIII!</b> 😱', 50),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1300,
  upd(t) {
    const k = clamp(t / 4.6), st = t * 5;
    const m = life('s1u', t, { mouth: 'smile', brows: 'up', look: [.8, 0], tilt: 3, R: [58, -30], hR: 'fist', L: DOWN, seed: 41 }); atHand('s1l', 's1u', m.hr, 0, -8, 0, 1);
    const a = life('s1a', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: 0, sway: 0, L: [75, -25], hL: 'open', R: DOWN, seed: 61 }); atHand('s1d', 's1a', a.hl, -6, -44, 0, 1);
    life('s1k', t, { mouth: 'big', brows: 'worry', look: [.9, 0], tilt: 6, lean: 9 + Math.sin(st) * 2, L: [32, 40 + Math.sin(st) * 20], hL: 'open', R: [95, -8], hR: 'open', seed: 7 }); tf($('s1kw'), lerp(-130, 30, k), -Math.abs(Math.sin(st)) * 26);
  }
});

// ================= S2 that morning: Mummy's rule, clothes fly out of the almari 🧹 =================
addScene('c2', 'c3', {
  svg: HOME('s2h', { noPlant: true }) + `<g transform="translate(805,${FLOOR + 10}) scale(.76)">${openAlmariSVG('s2a', [LH(PEACH_BW, 200), LH(EMERALD_BW, 200)])}</g>` + stand('s2u', MU, 290, feet(.84), .84) + G('s2d', `<g transform="scale(.8)">${featherDusterSVG()}</g>`) + ['👕', '👖', '🧣', '👚'].map((e, i) => `<g id="s2e${i}" opacity="0"><text font-size="110" text-anchor="middle">${e}</text></g>`).join(''),
  html: LBL('c2', '1 January, <span class="hl">subah</span> ☀️', 'c2+1.9') + BUB(540, 335, 'c2+1.9', 'Naya saal, nayi <b>ALMARI!</b> 🧹', 56, 'c2+3.65') + BUB(540, 335, 'c2+3.65', 'Saal bhar nahi pehna? <b>BAHAR!</b> 😤', 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    const q = t - T('c2'), h = life('s2u', t, { mouth: talkMouth(t, q > 1.9 && t < T('c3') - .3), brows: q > 3.6 ? 'angry' : 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, L: [70, 110 + Math.sin(t * 9) * 8], hL: 'fist', R: PT, hR: 'point', seed: 41 }); atHand('s2d', 's2u', h.hl, 0, 0, Math.sin(t * 9) * 14, .9);
    [0, 1, 2, 3].forEach(i => { const u = clamp((q - 3.6 - i * .28) / .95); op($('s2e' + i), u > 0 && u < 1 ? 1 : 0); tf($('s2e' + i), lerp(800, 470 + i * 60, u), 900 - Math.sin(u * Math.PI) * 330 + u * 260, 1, u * 300); });
  }
});

// ================= S3 the pile, Kavya's lehengas on top; "Mummy ki LIST 📝" =================
addScene('c3', 'c4', {
  svg: HOME('s3h', { noPlant: true }) + `<g transform="translate(715,${FLOOR + 50})">${outfitMountainSVG(620)}</g><g transform="translate(610,700) rotate(-8)">${LH(PEACH_BW, 330)}</g><g transform="translate(850,720) rotate(9)">${LH(EMERALD_BW, 330)}</g>` + stand('s3k', KA, 215, feet(.82), .82) + EMO('s3e', 400, 560, '😳', 88),
  html: LBL('c3', 'Mummy ki <span class="hl">LIST</span> 📝', 'c3+1.1', 335, 62) + LBL('c3+1.1', 'Mere <span class="hl">LEHENGE</span> bhi?! 😳', '', 335, 60),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) { const s = t > T('c3') + 1.1; popIn('s3e', t, T('c3') + 1.2); life('s3k', t, { mouth: s ? 'o' : talkMouth(t, true), brows: s ? 'worry' : 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S4 a voice from below 👂, then the aunty in the lane: "Naye BARTAN lo! 🍲" =================
addScene('c4', 'c4+1.38', {
  svg: BG('s4r', '#FCE9C8', '#EFCB8B') + stand('s4k', KA, 540, feet(.88), .88) + EMO('s4e', 820, 640, '📣', 110),
  html: LBL('c4', 'Neeche se <span class="hl">AWAAZ…</span> 👂', '', 335, 60), noWm: true, cam: [1, 1.05], fy: 860, capY: 1320,
  upd(t) { tf($('s4r'), 540, 880, 1, t * 6); popIn('s4e', t, T('c4') + .5); life('s4k', t, { mouth: 'o', brows: 'up', look: [.9, 0], tilt: 6, R: [62, 122], hR: 'open', L: DOWN, seed: 7 }); }
});
addScene('c4+1.38', 'c5', {
  svg: streetBG('s4b') + AUB('s4a', 540, .74) + sparks([[330, 480], [770, 470], [820, 620]], 'c4+1.5'),
  html: BUB(540, 300, 'c4+1.38', 'Purane kapde do, naye <b>BARTAN</b> lo! 🍲', 48), noWm: true, cam: [1, 1.05], fy: 860, capY: 1320,
  upd(t) { tf($('s4aw'), Math.sin(t * 2.4) * 14, 0); tf($('s4a-bk'), Math.sin(t * 2.4) * 14 / .74, 0); life('s4a', t, { mouth: talkMouth(t, true), brows: 'up', look: [0, 0], tilt: 0, sway: 0, L: [60, 118], hL: 'open', R: [60, 118 + Math.sin(t * 7) * 4], hR: 'open', seed: 61 }); }
});

// ================= S5 Kavya runs 🏃, then the swap: lehenga ⇄ dabba =================
addScene('c5', 'c5+1.05', {
  svg: BG('s5r', '#DDEBF2', '#BFD8E4') + [0, 1, 2, 3, 4, 5].map(i => `<path id="s5l${i}" d="M0,0 H${190 - i * 12}" stroke="#7FA9BD" stroke-width="12" stroke-linecap="round"/>`).join('') + stand('s5k', KA, 540, feet(.86), .86),
  html: LBL('c5', '<span class="hl">BHAAGO!</span> 🏃‍♀️💨', '', 335, 66), noWm: true, cam: [1, 1.03], fy: 860, capY: 1320,
  upd(t) { const s = t * 15; tf($('s5r'), 540, 880, 1, t * 6); for (let i = 0; i < 6; i++) tf($('s5l' + i), 1080 - ((t * 1900 + i * 370) % 1400), 600 + i * 95, 1); life('s5k', t, { mouth: 'big', brows: 'worry', look: [.9, 0], tilt: 5, lean: 11, L: [50, 60 + Math.sin(s) * 50], hL: 'fist', R: [50, 60 - Math.sin(s) * 50], hR: 'fist', seed: 7 }); tf($('s5kw'), 0, -Math.abs(Math.sin(s)) * 34); }
});
addScene('c5+1.05', 'c6', {
  svg: frontDoorBG('s5b') + AUB('s5a', 845, .74) + stand('s5u', MU, 250, feet(.84), .84) + G('s5lh', LH(PEACH_BW, 330)) + G('s5d', steelDabbaSVG()) + sparks([[640, 560], [690, 850]], 'c5+1.9') + flash('s5f'),
  html: LBL('c5+1.05', '<span class="hl">LEHENGA</span> do, <span class="hl">DABBA</span> lo?! 😱', '', 325, 58), noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) {
    flashAt('s5f', t, T('c5') + 1.05, .6); const m = life('s5u', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: 3, R: [62, -10], hR: 'fist', L: DOWN, seed: 41 }); atHand('s5lh', 's5u', m.hr, 0, -8, Math.sin(t * 3) * 3, 1);
    const a = life('s5a', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: 0, sway: 0, L: [72, 20], hL: 'open', R: DOWN, seed: 61 }); atHand('s5d', 's5a', a.hl, -6, -58, Math.sin(t * 3) * 4, .95);
  }
});

// ================= S6 Mummy, unbothered: "Kam se kam DABBA toh kaam aayega 😤" =================
addScene('c6', 'c7', {
  svg: HOME('s6h') + stand('s6u', MU, 330, feet(.86), .86) + G('s6d', steelDabbaSVG()) + stand('s6k', KA, 800, feet(.82), .82) + G('s6l', LH(PEACH_BW, 320)) + EMO('s6e', 965, 560, '😭', 84),
  html: BUB(540, 335, 'c6+0.8', 'Saal bhar se <b>PADA</b> hai! 😤', 58, 'c6+1.85') + BUB(540, 335, 'c6+1.85', 'Kam se kam <b>DABBA</b> kaam aayega! 😤', 50),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) {
    popIn('s6e', t, T('c6') + 1.9); const m = life('s6u', t, { mouth: talkMouth(t, t > T('c6') + .7 && t < T('c7') - .3), brows: 'angry', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: [58, 70], hR: 'open', L: CLASP, hL: 'open', seed: 41 }); atHand('s6d', 's6u', m.hr, 0, -60, Math.sin(t * 5) * 4, 1);
    const k = life('s6k', t, { mouth: 'worry', brows: 'worry', look: [-.7, 0], tilt: -5, L: [50, -20], hL: 'fist', R: DOWN, hR: 'open', seed: 7 }); atHand('s6l', 's6k', k.hl, 0, -8, 0, 1);
  }
});

// ================= S7 comments: BARTAN ke badle di? 👇 =================
addScene('c7', 'c8', {
  svg: BG('s7r', '#FBE0E6', '#F0B8C6') + stand('s7k', KA, 200, feet(.7) - 60, .7) + `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Meri jeans 😭', 'Papa ke kapde 😂', 'Har saal 🙈'])}</g>`,
  html: LBL('c7', 'Kabhi <span class="hl">BARTAN</span> ke badle di? 👇', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s7r'), 540, 880, 1, t * 6); commentChips('s7c', 3, t, T('c7') + .4, .6, -60, 1080); life('s7k', t, { mouth: talkMouth(t, t < T('c8') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S8 Kavya grabs it back, shows the phone: it goes on RENT, booking 🔔 =================
addScene('c8', 'c9', {
  svg: HOME('s8h') + stand('s8u', MU, 290, feet(.84), .84) + stand('s8k', KA, 760, feet(.84), .84) + G('s8l', LH(PEACH_BW, 330)) + `<g id="s8ph" opacity="0"><rect x="-46" y="-84" width="92" height="168" rx="16" fill="#23232B" stroke="${OL}" stroke-width="5"/><rect x="-36" y="-70" width="72" height="140" rx="8" fill="#FFF6E3"/><rect x="-36" y="-70" width="72" height="30" fill="#8B0000"/><text y="36" text-anchor="middle" font-size="52">👗</text></g>` + EMO('s8e', 300, 1040, '💨', 90),
  html: LBL('c8', 'Mera <span class="hl">LEHENGA!</span> 😤', 'c8+1.44', 335, 64) + BUB(540, 335, 'c8+1.44', 'Mummy, ye <b>DEKHO</b> 📱', 60),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) {
    const q = t - T('c8'), g = E.out(clamp((q - .25) / .4)); op($('s8e'), 0); life('s8u', t, { mouth: q > .4 ? 'o' : 'smile', brows: 'up', look: [.8, 0], tilt: -4, R: q < .5 ? [62, -10] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 41 });
    const k = life('s8k', t, { mouth: talkMouth(t, true), brows: q < 1.4 ? 'angry' : 'up', look: [-.7, 0], tilt: Math.sin(t * 4) * 4, L: q < 1.44 ? [62, -10] : [58, 60], hL: 'fist', R: [30, -30], hR: 'fist', seed: 7 });
    op($('s8ph'), q > 1.44 ? 1 : 0); atHand('s8ph', 's8k', k.hl, -4, -50, -6, 1.15);
    const a = toScene('s8k', k.hr); tf($('s8l'), lerp(500, a[0], g), lerp(930, a[1] - 8, g), 1, Math.sin(t * 3) * 4);
  }
});
addScene('c9', 'c10', {
  svg: BG('s9r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s9p', 0, 0, 560, 1000, wornRowsScreen('s9a', ROWS) + `<g transform="translate(0,340)"><g id="s9n" opacity="0"><rect x="-238" y="-106" width="476" height="212" rx="30" fill="${C.emerald}" stroke="${C.gold}" stroke-width="8"/><text x="-160" y="28" text-anchor="middle" font-size="86">🔔</text><text x="54" y="-4" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="#fff">Booking</text><text x="54" y="56" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.gold}">aa gayi!</text></g></g>`)}</g>` + stand('s9k', KA, 215, feet(.82), .82),
  html: LBL('c9', 'Ye toh <span class="hl">RENT</span> pe jaata hai 😎', 'c9+1.9', 325, 56) + LBL('c9+1.9', 'Aur <span class="hl">BOOKING</span> bhi! 🔔', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  upd(t) { tf($('s9r'), 690, 860, 1, t * 5); wornGridPose('s9a', 2); [0, 1].forEach(i => { popIn('s9a-r' + i, t, T('c9') + .05 + i * .2); popIn('s9a-b' + i, t, T('c9') + .8 + i * .3); }); popIn('s9n', t, T('c9') + 1.95); life('s9k', t, { mouth: talkMouth(t, t < T('c10') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S9 Mummy looks: dabba… lehenga… dabba 👀 "Aur main DABBE ke badle?! 😱" =================
addScene('c10', 'c12', {
  svg: HOME('s10h', { noPlant: true }) + stand('s10u', MU, 540, feet(.9), .9) + G('s10d', `<g transform="scale(1.1)">${steelDabbaSVG()}</g>`) + G('s10l', LH(PEACH_BW, 350)) + EMO('s10e', 540, 455, '💡', 1),
  html: LBL('c10', '<span class="hl">DABBA…</span> 👀', 'c10+1.3', 325, 64) + LBL('c10+1.3', '<span class="hl">LEHENGA…</span> 👀', 'c11', 325, 64) + BUB(540, 325, 'c11', '<b>BOOKING?!</b> 😱', 72, 'c11+0.9') + BUB(540, 325, 'c11+0.9', 'Aur main <b>DABBE</b> ke badle?! 😱', 54),
  noWm: true, cam: [1, 1.07], fy: 820, capY: 1320,
  upd(t) {
    const q = t - T('c10'), s = t > T('c11'), v = s ? Math.sin((t - T('c11')) * 5) : (q < 1.3 ? -1 : 1), x = clamp(v * 3, -1, 1);
    const h = life('s10u', t, { mouth: s ? talkMouth(t, t < T('c12') - .3) : 'o', brows: s ? 'worry' : 'up', look: [x, s ? 0 : .3], tilt: x * 7, L: [62, 20], hL: 'open', R: [62, 20], hR: 'fist', seed: 41 }); atHand('s10d', 's10u', h.hl, -6, -62, 0, s || q < 1.3 ? 1 + .05 * Math.sin(t * 8) : 1); atHand('s10l', 's10u', h.hr, 4, -8, Math.sin(t * 3) * 3, 1);
  }
});

// ================= S10 the aunty puts her basket down: "Meri SHAADI wali saree bhi! 🥹" =================
addScene('c12', 'c13', {
  svg: frontDoorBG('s12b') + stand('s12k', KA, 215, feet(.8), .8) + stand('s12a', AU, 690, feet(.84), .84) + `<g id="s12bk">${bartanBasketSVG()}</g>` + EMO('s12e', 905, 620, '🥹', 88),
  html: BUB(540, 335, 'c12+1.45', 'Didi… meri <b>SHAADI</b> wali saree? 🥹', 54, 'c12+2.9') + BUB(540, 335, 'c12+2.9', 'Wo bhi <b>DAAL DO</b> na! 😍', 62),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1330,
  upd(t) {
    const q = t - T('c12'), s = q > 1.4, k = E.io(clamp(q / .8)); tf($('s12bk'), lerp(690, 900, k), lerp(feet(.84) - 424, FLOOR + 110, k), .84); popIn('s12e', t, T('c12') + 1.7);
    life('s12a', t, { mouth: talkMouth(t, s && t < T('c13') - .3), brows: s ? 'worry' : 'up', look: [-.7, 0], tilt: s ? Math.sin(t * 3) * 4 : 0, lean: s ? -3 : 0, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 61 }); life('s12k', t, Object.assign({ mouth: q > 2.9 ? 'big' : 'smile', brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, seed: 7 }, MCL));
  }
});

// ================= S11 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, wornGridScreen('s13a', KOMAL_WORN.map((o, i) => [i < 2 ? KAVYA_BW_WORN[i] : o[0], o[1]])))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c13+0.93') + flash('s13fl'),
  html: LBL('c13', 'Woh <span class="hl">app</span>? 🤔', 'c13+0.93') + `<div class="title" style="top:340px;font-size:88px" data-t="c13+0.93">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('s13a-t' + i), 1); },
  upd(t) { wornGridPose('s13a', 4); tf($('s13r'), 540, 900, 1, t * 6); op($('s13a-real'), P(t, T('c13') + .93, .25)); flashAt('s13fl', t, T('c13') + .93, .6); }
});

// ================= S12 "Plans ₹49 se shuru", "Bartan ke badle MAT do! 😂" =================
addScene('c14', 'c16', {
  svg: BG('s14r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,860) scale(.76)">${phoneSVG('s14p', 0, 0, 560, 1000, wornRowsScreen('s14a', ROWS, 'Mere outfits 👗', 'Listed ✓'))}</g>` + stand('s14k', KA, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="s14f" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c14', 'Aap bhi outfits <span class="hl">LIST</span> karo! 👗', 'c15', 325, 54) + LBL('c15', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  init() { op($('s14a-real'), 1); for (let i = 0; i < 2; i++) { op($('s14a-r' + i), 1); op($('s14a-b' + i), 1); } },
  upd(t) { tf($('s14r'), 690, 860, 1, t * 5); wornGridPose('s14a', 2); popIn('s14f', t, T('c15') + .1); life('s14k', t, { mouth: talkMouth(t, t < T('c16') - .2), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});
addScene('c16', 'c17', {
  svg: BG('s16r', '#FBE0E6', '#F0B8C6') + stand('s16k', KA, 260, feet(.84), .84) + `<g transform="translate(755,820)"><g id="s16d"><g transform="scale(2.5)">${steelDabbaSVG()}</g></g><g id="s16x" opacity="0"><path d="M-170,-170 L170,170 M170,-170 L-170,170" stroke="${OL}" stroke-width="52" stroke-linecap="round"/><path d="M-170,-170 L170,170 M170,-170 L-170,170" stroke="#E0262F" stroke-width="38" stroke-linecap="round"/></g></g>`,
  html: LBL('c16', 'Bartan ke badle <span class="hl">MAT</span> do! 😂', '', 335, 60), noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  upd(t) { tf($('s16r'), 540, 880, 1, t * 6); popIn('s16x', t, T('c16') + .6); life('s16k', t, { mouth: talkMouth(t, t < T('c17') - .3), brows: 'angry', look: [.5, 0], tilt: Math.sin(t * 8) * 6, R: [62, 118], hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S13 end card: Mummy, Kavya, aunty; comment box types RENT =================
addScene('c17', 9999, {
  svg: BG('s17r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s17u', MU, 205, feet(.7), .7) + stand('s17k', KAVYA_BW_WORN[0], 540, feet(.7), .7) + stand('s17a', AU, 875, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c17+0.1" data-k="pop">${commentBoxSVG('s17cb', 700)}</g></g>`,
  html: LBL('c17', 'Comment karo <span class="hl">RENT</span> 👇', 'c18', 320, 56) + LBL('c18', 'Ye reel <span class="hl">MUMMY</span> ko bhejo! 😂', '', 320, 54) + `<img id="s17wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s17wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s17r'), 540, 880, 1, t * 6); const c = Object.assign({ brows: 'up' }, MCL);
    life('s17u', t, Object.assign({ mouth: 'grin', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, seed: 41 }, c)); life('s17k', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 7 }, c)); life('s17a', t, Object.assign({ mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, seed: 61 }, c));
    commentType('s17cb', t, T('c17') + .5, 'RENT', 700, 7);
  }
});

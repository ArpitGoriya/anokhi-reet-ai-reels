// ===== Mummy ko laga main chupke se apne kapde BECH rahi hoon 😳 (female voice, backup-model take) =====
// Krupa (KRUPA_MB) narrates; Mummy (MUMMY_MB), Papa (PAPA_MB), Harsh (HARSH_MB), renters (RENTERS_MB). No ₹ amounts (cash is
// drawn as plain notes). App = "? ? ?" on the phone; name at the reveal. Full bodies in every scene.
const KR = KRUPA_MB, MM = MUMMY_MB, PP = PAPA_MB, HS = HARSH_MB, RG = RENTERS_MB;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
const LEH = id => `<g id="${id}">${lehengaHangerSVG('', BLUE_LEH_MB, .34)}</g>`;
const CASH = id => `<g id="${id}">${cashFanSVG(3, .55)}</g>`;
// the front door (left) with a renter girl in it, Krupa, and Mummy peeking from the kitchen doorway (right)
const DOORSET = (id, girl, mummyLook = 'o') => HOME(id) + roomDoorSVG(id + 'dr', 40, FLOOR) + `<g id="${id}gw">${stand(id + 'g', RG[girl], 0, feet(.7), .7)}</g>` +
  stand(id + 'k', KR, 480, feet(.74), .74) + peekDoorSVG(820, 'back') + stand(id + 'm', MM, 935, feet(.72), .72) + peekDoorSVG(820, 'front') +
  `<g id="${id}ld">${ladleSVG(150)}</g>` + LEH(id + 'lh') + CASH(id + 'cs');
// one visit: the girl walks in (k0), swaps lehenga ↔ cash at the door (k1), walks out (k2); returns nothing
function visit(id, t, t0, o = {}) {
  const tin = t0, tswap = t0 + 1.0, tout = t0 + (o.stay || 2.6);
  doorOpen(id + 'dr', t < tin ? P(t, tin - .4, .4) : (t < tout + .9 ? 1 : 1 - P(t, tout + .9, .4)));
  const gx = t < tout ? lerp(-140, 200, P(t, tin, .7, E.out)) : lerp(200, -200, P(t, tout, .9, E.in));
  tf($(id + 'gw'), gx, 0); op($(id + 'gw'), gx > -130 ? 1 : 0);
  const G = life(id + 'g', t, { mouth: 'smile', brows: 'up', look: [.8, 0], R: [100, -50], hR: 'fist', L: [9, -14], seed: 6 });
  const K = life(id + 'k', t, { mouth: t > tswap ? 'grin' : 'smile', brows: 'up', look: [-.8, 0], R: [9, -14], L: [100, -50], hL: 'fist', seed: 3 });
  const k = P(t, tswap, .6, E.inOut);
  const gp = toScene(id + 'g', G.hr), kp = toScene(id + 'k', K.hl); gp[0] += gx;
  tf($(id + 'lh'), lerp(kp[0], gp[0], k), lerp(kp[1], gp[1], k) + 120, 1); tf($(id + 'cs'), lerp(gp[0], kp[0], k), lerp(gp[1], kp[1], k), 1);
  op($(id + 'lh'), t < tout + .8 ? 1 : 0); op($(id + 'cs'), t > tin + .3 ? 1 : 0);
  if (t > tout) tf($(id + 'lh'), gp[0], gp[1] + 120, 1);
}
const MUMMY_ACT = (id, t, o = {}) => { const A = life(id + 'm', t, { mouth: o.mouth || 'o', brows: o.brows || 'up', look: [-.8, 0], R: [100, -70], hR: 'fist', L: [9, -14], seed: 9 });
  if (o.drop) { const k = P(t, o.drop, .5, E.in); const p = toScene(id + 'm', A.hr); tf($(id + 'ld'), p[0] + k * 30, p[1] + k * (FLOOR - p[1] - 20), 1, k * 100); }
  else atHand(id + 'ld', id + 'm', A.hr, 0, 0, 10); };

// ================= S1 hook: the handover at the door; Mummy peeks from the kitchen 😳 =================
addScene(0, 'c3', {
  svg: DOORSET('s1', 0) + EMO('s1e', 790, 470, '😳', 64),
  html: `<div class="title" style="top:340px;font-size:54px" data-t="-1">Mummy ko laga main apne kapde <span class="g">BECH</span> rahi hoon 😳</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { visit('s1', t, -.3, { stay: 4.6 }); MUMMY_ACT('s1', t); popIn('s1e', t, 1.4); }
});

// ================= S2 "Sach kya tha? End tak dekho 👀" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F2F1"/>` + rosettes('s2r', 540, 900, .14, '#BFE0DE') + stand('s2k', KR, 540, feet(.82), .82),
  html: LBL('c3', 'Sach kya tha? <span class="hl">End tak</span> dekho 👀', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); life('s2k', t, { mouth: 'grin', brows: 'up', look: [0, 0], closed: t > T('c3') + .8 && t < T('c3') + 1.2, R: [150, -150], hR: 'thumb', L: [9, -14], seed: 3 }); }
});

// ================= S3 Week 1: girl 1 takes the lehenga, pays, leaves; Mummy watches from the kitchen =================
addScene('c4', 'c6', {
  svg: DOORSET('s3', 0) + `<g transform="translate(540,470)"><g id="s3wk" opacity="0">${tagPillSVG('📅 Week 1')}</g></g>` + EMO('s3b', 170, 560, '🔔', 60),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) { popIn('s3wk', t, T('c4')); popIn('s3b', t, T('c4') + .1); visit('s3', t, T('c4') + .5, { stay: 3.0 }); MUMMY_ACT('s3', t, { mouth: t > T('c5') ? 'o' : 'flat', brows: t > T('c5') ? 'up' : 'worry' }); }
});

// ================= S4 Week 2: a different girl, the same lehenga, cash again; Mummy's ladle drops 🥄 =================
addScene('c6', 'c7', {
  svg: DOORSET('s4', 1) + `<g transform="translate(540,470)"><g id="s4wk" opacity="0">${tagPillSVG('📅 Week 2')}</g></g>` + EMO('s4e', 790, 470, '😱', 64),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { popIn('s4wk', t, T('c6')); visit('s4', t, T('c6') + .3, { stay: 2.4 }); MUMMY_ACT('s4', t, { mouth: 'shock', drop: T('c6') + 2.4 }); popIn('s4e', t, T('c6') + 2.4); }
});

// ================= S5 Harsh with chips, whispering to Mummy — "Mummy, Didi kuch toh DHANDA kar rahi hai 😏" =================
addScene('c7', 'c8', {
  svg: HOME('s5') + stand('s5m', MM, 680, feet(.76), .76) + stand('s5h', HS, 360, feet(.72), .72) + `<g id="s5ch">${chipsPacketSVG(.7)}</g>`,
  html: BUB(540, 340, 'c7+1.0', 'Mummy, Didi kuch toh <b>DHANDA</b> kar rahi hai 😏', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    const A = life('s5h', t, { mouth: t > T('c7') + 1 ? talkMouth(t, t < T('c8') - .3) : 'grin', brows: 'up', look: [.8, 0], tilt: 8, R: [100, -60], hR: 'fist', L: [160, -150], hL: 'open', seed: 4 });
    atHand('s5ch', 's5h', A.hr, 0, -20);
    life('s5m', t, { mouth: 'o', brows: 'worry', look: [-.8, .1], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
  }
});

// ================= S6 Mummy pulls the newspaper from Papa — "Shaadi ke kapde BECH rahi hai! Kal ko GEHNE bhi bech degi! 😱" =================
addScene('c8', 'c9', {
  svg: HOME('s6') + stand('s6p', PP, 380, feet(.78), .78) + `<g id="s6np">${newspaperSVG(260, 190)}</g>` + stand('s6m', MM, 760, feet(.76), .76) + EMO('s6e', 190, 560, '😮‍💨', 60),
  html: BUB(540, 330, 'c8+0.9', 'Shaadi ke kapde <b>BECH</b> rahi hai! Kal ko <b>GEHNE</b> bhi bech degi! 😱', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1160,
  upd(t) {
    const P_ = life('s6p', t, { mouth: t > T('c8') + 1.2 ? 'o' : 'flat', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'fist', L: [100, -60], hL: 'fist', seed: 2 });
    const M = life('s6m', t, { mouth: t > T('c8') + .9 ? talkMouth(t, t < T('c9') - .3) : 'shock', brows: 'worry', look: [-.8, 0], R: [9, -14], L: [100, -50], hL: 'fist', seed: 9 });
    const k = P(t, T('c8') + .5, .5, E.out); const a = toScene('s6p', P_.hr), b = toScene('s6m', M.hl);
    tf($('s6np'), lerp(a[0], b[0], k), lerp(a[1], b[1], k) - 40, .9, lerp(0, -14, k)); popIn('s6e', t, T('c8') + 1.4);
  }
});

// ================= S7 Next day: Mummy, Papa and Harsh in a line at the door, arms crossed 🕵️‍♀️🕵️‍♂️🕵️ =================
addScene('c9', 'c10', {
  svg: HOME('s7') + roomDoorSVG('s7dr', 40, FLOOR) + stand('s7m', MM, 450, feet(.74), .74) + stand('s7p', PP, 690, feet(.76), .76) + stand('s7h', HS, 920, feet(.7), .7) +
    EMO('s7e0', 450, 470, '🕵️‍♀️', 56) + EMO('s7e1', 690, 450, '🕵️‍♂️', 56) + EMO('s7e2', 920, 490, '🕵️', 56),
  html: LBL('c9', 'Agle din… <span class="hl">JASOOS</span> team 🕵️', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    [['s7m', 9], ['s7p', 2], ['s7h', 4]].forEach(([id, sd], i) => { life(id, t, { mouth: 'flat', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'fist', L: CLASP, hL: 'fist', seed: sd }); popIn(`s7e${i}`, t, T('c9') + .4 + i * .25); });
  }
});

// ================= S8 comments — "Ghar ka sabse bada JASOOS kaun? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F2F1"/>` + rosettes('s8r', 540, 900, .14, '#BFE0DE') + stand('s8k', KR, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Mummy 🕵️‍♀️', 'Chhota bhai 😏', 'Saare 😂', 'Papa 👀'])}</g>`,
  html: LBL('c10', 'Ghar ka sabse bada <span class="hl">JASOOS</span> kaun? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c10') + .3, .55, -60, 1100); life('s8k', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S9 🔔 girl 1 is back and returns the lehenga, folded — Mummy "WAPAS?! 😳" =================
addScene('c11', 'c14', {
  svg: HOME('s9') + roomDoorSVG('s9dr', 40, FLOOR) + `<g id="s9gw">${stand('s9g', RG[0], 0, feet(.7), .7)}</g>` +
    stand('s9m', MM, 520, feet(.74), .74) + stand('s9p', PP, 750, feet(.76), .76) + stand('s9h', HS, 960, feet(.68), .68) +
    `<g id="s9fold">${foldedSilkSVG(BLUE_LEH_MB.c, '#C9D2E8', .7)}</g>` + EMO('s9b', 170, 560, '🔔', 60) + sparks([[330, 800]], 'c12+1.6'),
  html: BUB(540, 340, 'c13', '<b>WAPAS?!</b> 😳', 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    popIn('s9b', t, T('c11')); doorOpen('s9dr', P(t, T('c11') + .4, .4));
    const gx = lerp(-140, 230, P(t, T('c12'), .8, E.out)); tf($('s9gw'), gx, 0); op($('s9gw'), gx > -130 ? 1 : 0);
    const G = life('s9g', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [110, -40], hR: 'open', L: [9, -14], seed: 6 });
    const p = toScene('s9g', G.hr); tf($('s9fold'), p[0] + gx + 10, p[1] + 50, 1); op($('s9fold'), gx > -100 ? 1 : 0);
    const wow = t > T('c13');
    life('s9m', t, { mouth: wow ? 'shock' : 'flat', brows: wow ? 'up' : 'worry', look: [-.8, 0], R: wow ? [160, -150] : CLASP, hR: 'open', L: CLASP, hL: wow ? 'open' : 'fist', seed: 9 });
    life('s9p', t, { mouth: wow ? 'o' : 'flat', brows: wow ? 'up' : 'worry', look: [-.8, 0], R: CLASP, hR: 'fist', L: CLASP, hL: 'fist', seed: 2 });
    life('s9h', t, { mouth: wow ? 'o' : 'flat', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'fist', L: CLASP, hL: 'fist', seed: 4 });
  }
});

// ================= S10 Krupa turns her phone to the family — "BIKA nahi… RENT pe gaya tha 😎" =================
addScene('c14', 'c15', {
  svg: HOME('s10') + stand('s10k', KR, 230, feet(.72), .72) +
    `<g transform="translate(690,800) scale(.62)">${phoneSVG('s10ph', 0, 0, 560, 1000, listScreen('s10l', BLUE_LEH_MB, ['Royal Blue Lehenga', 'Rent par ✓']))}</g>` +
    `<g transform="translate(690,1130)"><g id="s10n" opacity="0"><rect x="-130" y="-40" width="260" height="80" rx="40" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">🔔 Booking ×3</text></g></g>`,
  html: LBL('c14+0.4', '<span class="hl">BIKA</span> nahi… <span class="hl">RENT</span> pe gaya tha 😎', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1250,
  init() { [0, 1, 2, 3].forEach(i => op($(`s10l-s${i}`), 1)); op($('s10l-card'), 1); },
  upd(t) { popIn('s10n', t, T('c14') + 1.4); life('s10k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 }); }
});

// ================= S11 bookings 🔔×3 — "Lehenga abhi bhi MERA ✅" =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F2F1"/>` + rosettes('s11r', 540, 900, .14, '#BFE0DE') + stand('s11k', KR, 330, feet(.8), .8) + `<g id="s11lh">${lehengaHangerSVG('', BLUE_LEH_MB, .5)}</g>` +
    [0, 1, 2].map(i => `<g transform="translate(800,${560 + i * 170})"><g id="s11b${i}" opacity="0">${toastSVG(`🔔 Booking ${i + 1} ✓`, 380)}</g></g>`).join(''),
  html: LBL('c15+1.2', 'Lehenga abhi bhi <span class="hl">MERA</span> ✅', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); [0, 1, 2].forEach(i => popIn(`s11b${i}`, t, T('c15') + .2 + i * .35));
    const A = life('s11k', t, { mouth: 'grin', brows: 'up', look: [.6, 0], R: [150, -70], hR: 'fist', L: [9, -14], seed: 3 }); atHand('s11lh', 's11k', A.hr, 0, 60);
  }
});

// ================= S12 Papa lowers his newspaper — "Bech nahi rahi… KAMA rahi hai 😄" =================
addScene('c16', 'c17', {
  svg: HOME('s12') + stand('s12p', PP, 540, feet(.8), .8) + `<g id="s12np">${newspaperSVG(300, 220)}</g>`,
  html: BUB(540, 340, 'c16+1.0', 'Bech nahi rahi… <b>KAMA</b> rahi hai 😄', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const A = life('s12p', t, { mouth: t > T('c16') + 1 ? talkMouth(t, t < T('c17') - .3) : 'flat', brows: 'up', look: [0, 0], R: [100, -60], hR: 'fist', L: [100, -60], hL: 'fist', seed: 2 });
    const p = toScene('s12p', A.hr), q = toScene('s12p', A.hl); const k = P(t, T('c16') + .3, .6, E.out);
    tf($('s12np'), (p[0] + q[0]) / 2, lerp(p[1] - 200, p[1] + 60, k), 1);
  }
});

// ================= S13 Mummy at her almari with 3 sarees — "Meri 3 sarees bhi le ja… par DHYAAN se! 😤"; Harsh laughing =================
addScene('c17', 'c19', {
  svg: HOME('s13') + almirahSVG('s13al', 300, FLOOR, 1.0) + stand('s13m', MM, 580, feet(.76), .76) + stand('s13h', HS, 975, feet(.64), .64) +
    [['#C0262D', C.gold], ['#2F8A4E', C.gold], ['#7C5CC4', '#E8C25E']].map(([c, b], i) => `<g transform="translate(620,${500 + i * 0})"><g id="s13s${i}" opacity="0">${foldedSilkSVG(c, b, .6)}</g></g>`).join('') + EMO('s13e', 975, 560, '😂', 64),
  html: BUB(540, 340, 'c18', 'Meri 3 sarees bhi le ja… par <b>DHYAAN</b> se, wapas aani chahiye! 😤', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s13al-inside').innerHTML = almirahFill(6); },
  upd(t) {
    const k = P(t, T('c17') + .2, .6, E.out); tf($('s13al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s13al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    const A = life('s13m', t, { mouth: t > T('c18') ? talkMouth(t, t < T('c19') - .3) : 'grin', brows: t > T('c18') + 1.5 ? 'worry' : 'up', look: [.4, 0], R: [150, -110], hR: 'point', L: [9, -14], seed: 9 });
    const p = toScene('s13m', A.hr); [0, 1, 2].forEach(i => { op($(`s13s${i}`), t > T('c17') + .8 + i * .3 ? 1 : 0); tf($(`s13s${i}`), 780 - 620, 860 - 500 - i * 56, 1); });
    life('s13h', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], closed: true, tilt: Math.sin(t * 9) * 4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 4 }); popIn('s13e', t, T('c18') + 1.5);
  }
});

// ================= S14 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c19', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s14p', 0, 0, 560, 1000, listScreen('s14l', BLUE_LEH_MB, ['Royal Blue Lehenga', 'Rent par ✓']))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c19+0.9') + flash('s14fl'),
  html: LBL('c19', 'Woh <span class="hl">app</span>? 🤔', 'c19+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c19+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s14l-s${i}`), 1)); op($('s14l-card'), 1); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6); op($('s14l-real'), P(t, T('c19') + .9, .3));
    const f = t - T('c19') - .9; op($('s14fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S15 end card: Krupa (blue lehenga), Mummy, Papa, Harsh; comment box types RENT; logo =================
addScene('c20', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E3F2F1"/>` + rosettes('s15r', 540, 900, .16, '#BFE0DE') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s15p', PP, 140, feet(.66), .66) + stand('s15m', MM, 380, feet(.68), .68) +
    stand('s15k', dress(KR, { top: BLUE_LEH_MB.c, topD: BLUE_LEH_MB.d, pallu: BLUE_LEH_MB.dupatta, border: '#D8DEE4', skirt: { c: BLUE_LEH_MB.c, d: BLUE_LEH_MB.d, b: '#D8DEE4', w: 210 }, pants: undefined }), 660, feet(.74), .74) +
    stand('s15h', HS, 930, feet(.64), .64) + sparks([[540, 640], [980, 640]], 'c20+0.2') +
    `<g transform="translate(540,470)"><g data-t="c20+0.3" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c20', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c20+3.2', 320, 38) + LBL('c20+3.2', '<span class="hl">Mummy</span> ko bhejo 😂', '', 320, 42) +
    `<img id="s15wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1200,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s15r'), 540, 900, 1, t * 6);
    life('s15p', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 2 });
    life('s15m', t, { mouth: 'smile', brows: 'up', look: [.3, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    life('s15k', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c20')), hR: 'open', L: [9, -14], seed: 3 });
    life('s15h', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 4 });
    commentType('s15cb', t, T('c20') + 1.2, 'RENT', 700, 7);
  }
});

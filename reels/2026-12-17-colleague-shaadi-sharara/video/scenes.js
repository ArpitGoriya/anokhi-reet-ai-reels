// ===== Colleague ki shaadi mein poora office aaya… aur sabki nazar mere SHARARA pe thi 😍 (female voice) =====
// Riya (RIYA_S .office / .sharara) narrates; Shweta (SHWETA_S .office / .heavy); Kunal (KUNAL_S), Priya (PRIYA_OS);
// Mehta sir (MEHTA_S); groom Amit (AMIT_S.office). No ₹ amounts. App = "ek app" / "usi app" / "? ? ?"; name at the reveal.
// Full bodies in every scene.
const RS = RIYA_S, SH = SHWETA_S, KU = KUNAL_S, PR = PRIYA_OS, MS = MEHTA_S;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = id => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="#BFE3F2"/></g>`;
const MINT = { c: '#A8DCC4', d: '#86C2A6', dupatta: '#E4F6EE' };
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🎉 Shaadi', 'Sharara', 'Size'], pick: 0, looks: [MINT, { c: '#C0262D', d: '#97151B', dupatta: '#E8A07A' }, { c: '#7C5CC4', d: '#5E43A0', dupatta: '#C9BEF0' }, { c: '#F2C14E', d: '#D9A52E', dupatta: '#FCE7A0' }] });
// the reception: blue hall, fairy lights, a round "office table" behind the group
const HALL = (id, table = true) => receptionBG(id) + fairyLightsSVG(300) + (table ? roundTableSVG(540, FLOOR - 120, 700) : '');

// ================= S1 hook: reception, the office table — Riya in mint sharara; colleagues point and smile =================
addScene(0, 'c3', {
  svg: HALL('s1') + stand('s1k', KU, 130, feet(.64), .64) + stand('s1p', PR, 320, feet(.64), .64) + stand('s1r', RS.sharara, 540, feet(.78), .78) +
    stand('s1m', MS, 760, feet(.66), .66) + stand('s1s', SH.heavy, 950, feet(.64), .64) + sparks([[440, 720], [640, 720], [420, 1000], [660, 1000]], '0.2') +
    EMO('s1e0', 130, 560, '😍', 56) + EMO('s1e1', 320, 560, '😍', 56) + EMO('s1e2', 950, 560, '😳', 56),
  html: `<div class="title" style="top:330px;font-size:50px" data-t="-1">Poora <span class="g">OFFICE</span> aaya…<br>sabki nazar mere <span class="g">SHARARA</span> pe 😍</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    life('s1r', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 4, R: [9, -14], L: [9, -14], seed: 3 });
    life('s1k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [150, -60], hR: 'point', L: [9, -14], seed: 5 });
    life('s1p', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 7 });
    life('s1m', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    life('s1s', t, { mouth: 'o', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 8 });
    popIn('s1e0', t, .5); popIn('s1e1', t, .8); popIn('s1e2', t, 1.1);
  }
});

// ================= S2 "Office wale dost ko TAG karoge 😂" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#E4F6EE"/>` + rosettes('s2r', 540, 900, .14, '#B5E2CE') + stand('s2r1', RS.office, 540, feet(.8), .8) + EMO('s2e', 780, 620, '😂', 90),
  html: LBL('c3', 'Office wale dost ko <span class="hl">TAG</span> karoge 😂', '', 340, 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1260,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); popIn('s2e', t, T('c3') + .4); life('s2r1', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 4, R: [150, -110], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S3 office: "Amit weds Pooja 💍" card; colleagues: "Kya pehnoge? 🤔" × 3 =================
addScene('c4', 'c5', {
  svg: officeBG('s3') + stand('s3a', AMIT_S.office, 160, feet(.68), .68) + `<g id="s3cw"><g id="s3c">${namedInviteSVG('Amit', 'Pooja', 1)}</g></g>` +
    stand('s3k', KU, 420, feet(.66), .66) + stand('s3p', PR, 650, feet(.66), .66) + stand('s3r', RS.office, 890, feet(.68), .68),
  html: LBL('c4', '💌 <span class="hl">Amit</span> ki shaadi ka card!', 'c4+2.2', 340, 42) +
    BUB(480, 470, 'c4+2.4', 'Kya pehnoge? 🤔', 30) + BUB(650, 560, 'c4+2.8', 'Kya pehnoge? 🤔', 30) + BUB(890, 470, 'c4+3.2', 'Kya pehnoge? 🤔', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    life('s3a', t, { mouth: 'grin', brows: 'up', look: [.6, -.6], R: [150, -130], hR: 'point', L: [9, -14], seed: 2 }); tf($('s3c'), 160, 430 + Math.sin(t * 2) * 6, .75 * P(t, T('c4'), .4, E.back), Math.sin(t * 1.5) * 4);
    life('s3k', t, { mouth: t > T('c4') + 2.4 ? talkMouth(t, true) : 'o', brows: 'up', look: [-.6, 0], R: [20, -170], hR: 'open', L: [9, -14], seed: 5 });
    life('s3p', t, { mouth: t > T('c4') + 2.8 ? talkMouth(t, true) : 'o', brows: 'up', look: [-.6, 0], R: CLASP, hR: 'open', L: [20, -170], hL: 'open', seed: 7 });
    life('s3r', t, { mouth: t > T('c4') + 3.2 ? talkMouth(t, true) : 'smile', brows: 'worry', look: [-.6, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S4 Shweta with a big shopping bag "💸💸💸" =================
addScene('c5', 'c6', {
  svg: officeBG('s4') + stand('s4s', SH.office, 540, feet(.8), .8) + `<g id="s4bag">${shopBagSVG('#8E1B2B', '💸', 1)}</g>` + EMO('s4e', 300, 760, '🛍️', 90),
  html: LBL('c5', 'Shweta: <span class="hl">HEAVY</span> lehenga 💸💸💸', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    const S = life('s4s', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 5, R: [40, -30], hR: 'fist', L: [150, -150], hL: 'open', seed: 8 }); atHand('s4bag', 's4s', S.hr, 0, 140, 0, .9);
    popIn('s4e', t, T('c5') + .4);
  }
});

// ================= S5 home: Riya opens the almari — office kurtis + an old suit "Sabne dekha ✓"; Riya 😩 =================
addScene('c6', 'c7', {
  svg: homeBG('s5', { noShelf: true, noClock: true }) + almirahSVG('s5al', 330, FLOOR, 1) + stand('s5r', RS.office, 780, feet(.8), .8) +
    `<g transform="translate(330,610)"><g id="s5tg" opacity="0">${tagPillSVG('Sabne dekha ✓')}</g></g>` + EMO('s5e', 950, 640, '😩', 70),
  html: LBL('c6', 'Almari: <span class="hl">office</span> ke kurte… 🥲', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() {
    $('s5al-inside').innerHTML = [[-110, '#E8A45C'], [-40, '#8FA8D8'], [30, '#F2A7B8']].map(([x, c]) => `<g transform="translate(${x},-500)">${kurtaHangerSVG(c, .55)}</g>`).join('') +
      `<g transform="translate(105,-500)">${kurtaHangerSVG('#7A8B5C', .6, '#5E6E44')}</g>`;
  },
  upd(t) {
    const k = P(t, T('c6') + .2, .5, E.out); tf($('s5al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s5al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    popIn('s5tg', t, T('c6') + 1.6); popIn('s5e', t, T('c6') + 2.2);
    life('s5r', t, { mouth: t > T('c6') + 2 ? 'sad' : 'flat', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: t > T('c6') + 2 ? [20, -175] : [9, -14], hL: 'open', seed: 3 });
  }
});

// ================= S6 card: "Ek shaadi ke liye NAYA? ❌" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s6r', 540, 900, .14, '#F5D9B5') + stand('s6r1', RS.office, 540, feet(.8), .8) +
    `<g transform="translate(840,860)"><g id="s6x" opacity="0"><circle r="80" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><path d="M-36,-36 L36,36 M36,-36 L-36,36" stroke="#fff" stroke-width="20" stroke-linecap="round"/></g></g>`,
  html: LBL('c7', 'Ek shaadi ke liye <span class="hl">NAYA</span>? 🤔', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s6r'), 540, 900, 1, t * 6); popIn('s6x', t, T('c7') + 1.1);
    const no = t > T('c7') + 1;
    life('s6r1', t, { mouth: no ? 'flat' : 'o', brows: no ? 'angry' : 'up', look: no ? [Math.sin(t * 9) * .7, 0] : [0, -.4], R: no ? [140, -60] : [20, -170], hR: 'open', L: no ? [140, -60] : CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S7 phone "? ? ?": mint sharara → Rent ✓; Riya changes into the sharara and twirls 💚 =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#E4F6EE"/>` + rosettes('s7r', 640, 900, .14, '#B5E2CE') + `<g id="s7a0">${stand('s7r1', RS.office, 190, feet(.66), .66)}</g><g id="s7a1" opacity="0">${stand('s7r2', RS.sharara, 190, feet(.66), .66)}</g>` +
    `<g transform="translate(650,860) scale(.76)">${phoneSVG('s7ph', 0, 0, 560, 1000, PICK('s7a'))}</g>` + sparks([[110, 700], [280, 760]], 'c8+2.6'),
  html: LBL('c8', 'Ek <span class="hl">app</span> pe… <span class="hl">RENT</span> ✓ 💚', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s7r'), 640, 900, 1, t * 6); chipOnAR('s7a', 0, P(t, T('c8') + .2, .15)); chipOnAR('s7a', 1, P(t, T('c8') + .6, .15)); [0, 1, 2, 3].forEach(i => op($(`s7a-r${i}`), P(t, T('c8') + .7, .2)));
    op($('s7a-sel'), P(t, T('c8') + 1.4, .2)); op($('s7a-bk'), P(t, T('c8') + 2.1, .25));
    const tw = t > T('c8') + 2.5; op($('s7a0'), tw ? 0 : 1); op($('s7a1'), tw ? 1 : 0);
    life(tw ? 's7r2' : 's7r1', t, { mouth: tw ? 'grin' : 'smile', brows: 'up', look: tw ? [0, 0] : [.8, 0], tilt: tw ? Math.sin(t * 6) * 8 : 0, R: tw ? [150, -150] : [100, -60], hR: tw ? 'open' : 'point', L: tw ? [150, -150] : [9, -14], hL: 'open', seed: 3 });
  }
});

// ================= S8 reception: Riya walks to the office table, dupatta flowing; heads turn 😍 =================
addScene('c9', 'c10', {
  svg: HALL('s8') + stand('s8k', KU, 760, feet(.66), .66) + stand('s8p', PR, 940, feet(.66), .66) + `<g id="s8w">${stand('s8r', RS.sharara, 0, feet(.8), .8)}</g>` +
    EMO('s8e0', 760, 540, '😍', 60) + EMO('s8e1', 940, 540, '😍', 60) + sparks([[260, 700], [480, 700]], 'c9+1'),
  html: LBL('c9', 'Office wali <span class="hl">TABLE</span> pe… 👀', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    const k = P(t, T('c9'), 1.2, E.out); tf($('s8w'), lerp(-200, 380, k), Math.abs(Math.sin(t * 7)) * -8 * (1 - k));
    life('s8r', t, { mouth: 'smile', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 2) * 3, R: [9, -14], L: [9, -14], seed: 3 });
    const turn = t > T('c9') + .8;
    life('s8k', t, { mouth: turn ? 'o' : 'smile', brows: 'up', look: turn ? [-.9, 0] : [.6, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 5 });
    life('s8p', t, { mouth: turn ? 'o' : 'smile', brows: 'up', look: turn ? [-.9, 0] : [-.6, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 7 });
    popIn('s8e0', t, T('c9') + 1.1); popIn('s8e1', t, T('c9') + 1.3);
  }
});

// ================= S9 Priya: "Ye KAHAN se liya?! 😍" · Kunal: "Aaj toh tu DULHAN se kam nahi! 😂" =================
addScene('c10', 'c12', {
  svg: HALL('s9') + stand('s9p', PR, 180, feet(.72), .72) + stand('s9r', RS.sharara, 540, feet(.78), .78) + stand('s9k', KU, 900, feet(.74), .74),
  html: BUB(300, 340, 'c10+0.5', 'Ye <b>KAHAN</b> se liya?! 😍', 38) + BUB(700, 440, 'c11+0.6', 'Aaj toh tu <b>DULHAN</b> se kam nahi! 😂', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    life('s9p', t, { mouth: t < T('c11') ? talkMouth(t, t > T('c10') + .5) : 'grin', brows: 'up', look: [.8, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 7 });
    life('s9k', t, { mouth: t > T('c11') ? talkMouth(t, t < T('c12') - .3) : 'smile', brows: 'up', look: [-.8, 0], R: [150, -150], hR: 'thumb', L: [9, -14], seed: 5 });
    life('s9r', t, { mouth: 'grin', brows: 'up', look: [t < T('c11') ? -.6 : .6, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: Math.sin(t * 3) > .9, seed: 3 });
  }
});

// ================= S10 Mehta sir: "Riya, very nice. OFFICE mein bhi aise aaya karo 😄" =================
addScene('c12', 'c13', {
  svg: HALL('s10') + stand('s10m', MS, 340, feet(.8), .8) + stand('s10r', RS.sharara, 760, feet(.78), .78) + EMO('s10e', 940, 600, '😊', 64),
  html: BUB(540, 340, 'c12+1', 'Riya, very nice. <b>OFFICE</b> mein bhi aise aaya karo 😄', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    life('s10m', t, { mouth: talkMouth(t, t > T('c12') + 1 && t < T('c13') - .4), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: [150, -150], hR: 'thumb', L: [9, -14], seed: 9 });
    life('s10r', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: t > T('c12') + 2.5, seed: 3 }); popIn('s10e', t, T('c12') + 2.6);
  }
});

// ================= S11 "Office mein sabse zyada kaun tayyar hoke aata hai? 👇" — comments =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#E4F6EE"/>` + rosettes('s11r', 540, 900, .14, '#B5E2CE') + stand('s11r1', RS.sharara, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s11c', ['Main 😎', 'Boss 😂', 'HR wali 💅', 'Dulhe ke dost 🕺'])}</g>`,
  html: LBL('c13', 'Sabse zyada kaun <span class="hl">TAYYAR</span> hoke aata hai? 👇', '', 340, 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); commentChips('s11c', 4, t, T('c13') + .3, .7, -60, 1100); life('s11r1', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S12 Shweta (heavy lehenga, sweating) whispers "Kitne ka hai? 👀" · Riya "RENT pe hai 😌" · Shweta 😶 =================
addScene('c14', 'c17', {
  svg: HALL('s12') + stand('s12s', SH.heavy, 320, feet(.78), .78) + stand('s12r', RS.sharara, 780, feet(.78), .78) + EMO('s12e', 120, 720, '😶', 80),
  html: BUB(320, 340, 'c14+0.6', 'Kitne ka hai? 👀', 40, 'c15-0.05') + BUB(780, 340, 'c15+0.3', '<b>RENT</b> pe hai 😌', 44) + LBL('c16', 'Shweta <span class="hl">CHUP</span> 😶', '', 460, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    life('s12s', t, { mouth: t < T('c15') ? talkMouth(t, t > T('c14') + .6) : (t > T('c16') ? 'flat' : 'shock'), brows: t > T('c16') ? 'worry' : 'up', look: [.8, 0], tilt: t < T('c15') ? 10 : 0, R: [100, -150], hR: 'open', L: [9, -14], sweat: 1, seed: 8 });
    life('s12r', t, { mouth: t > T('c15') ? talkMouth(t, t < T('c16') - .3) : 'smile', brows: 'up', look: [-.8, 0], tilt: -4, R: CLASP, hR: 'open', L: [150, -40], hL: 'open', seed: 3 });
    popIn('s12e', t, T('c16') + .1);
  }
});

// ================= S13 "Aur agle hafte… 📅" — Shweta photographs her heavy lehenga; phone "? ? ?" Listed ✓ =================
addScene('c17', 'c20', {
  svg: officeBG('s13') + `<rect width="${W}" height="${H}" fill="#fff" opacity=".3"/>` + garmentStandSVG(220, FLOOR - 560) + `<g transform="translate(220,${FLOOR - 560})">${lehengaHangerSVG('', HEAVY_S, .8)}</g>` +
    stand('s13s', SH.office, 520, feet(.76), .76) + `<g id="s13ph">${MINIPHONE('s13m')}</g>` + flash('s13fl') +
    `<g transform="translate(840,760) scale(.5)"><g id="s13big" opacity="0">${phoneSVG('s13p', 0, 0, 560, 1000, listScreen('s13l', HEAVY_S, ['Heavy Bridal', 'Lehenga']))}</g></g>`,
  html: LBL('c17', 'Aur <span class="hl">agle hafte</span>… 📅', 'c18-0.05', 340, 46) + LBL('c18', 'Shweta ne bhi <span class="hl">LIST</span> kar diya 📲', 'c19-0.05', 340, 42) +
    BUB(540, 340, 'c19+0.2', 'Ek baar pehna… ab <b>KAMAAYEGA</b> 😎', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    const A = life('s13s', t, { mouth: t > T('c19') ? talkMouth(t, t < T('c20') - .3) : 'smile', brows: 'up', look: t > T('c18') + 1.6 ? [.8, 0] : [-.8, .1], R: [60, -165], hR: 'fist', L: CLASP, hL: 'open', seed: 8 });
    atHand('s13ph', 's13s', A.hr, 0, -20);
    const f = (t - T('c17') - .4) % .8; op($('s13fl'), t < T('c18') + 1 && f > 0 && f < .2 ? .5 * (1 - f / .2) : 0);
    op($('s13big'), P(t, T('c18') + .3, .3)); [0, 1, 2, 3].forEach(i => op($(`s13l-s${i}`), P(t, T('c18') + .5 + i * .25, .15))); op($('s13l-card'), P(t, T('c18') + 1.6, .3));
  }
});

// ================= S14 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c20', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s14p', 0, 0, 560, 1000, PICK('s14a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c20+0.9') + flash('s14fl'),
  html: LBL('c20', 'Woh <span class="hl">app</span>? 🤔', 'c20+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c20+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s14a-r${i}`), 1)); op($('s14a-sel'), 1); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6); op($('s14a-real'), P(t, T('c20') + .9, .3));
    const f = t - T('c20') - .9; op($('s14fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S15 end card: Riya in mint, Shweta in her heavy lehenga (full body); comment box types RENT; logo =================
addScene('c21', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E4F6EE"/>` + rosettes('s15r', 540, 900, .16, '#B5E2CE') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s15r1', RS.sharara, 330, feet(.8), .8) + stand('s15s', SH.heavy, 760, feet(.78), .78) + sparks([[540, 640], [130, 640]], 'c21+0.2') +
    `<g transform="translate(540,470)"><g data-t="c21+0.3" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c21', 'Outfit chahiye ya <span class="hl">RENT</span> pe dena hai? 👗💰', '', 320, 34) +
    `<img id="s15wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s15r'), 540, 900, 1, t * 6);
    life('s15r1', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: WAVE(t, T('c21')), hR: 'open', L: [9, -14], seed: 3 });
    life('s15s', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [9, -14], L: [150, -40], hL: 'thumb', seed: 8 });
    commentType('s15cb', t, T('c21') + 1.2, 'RENT', 700, 7);
  }
});

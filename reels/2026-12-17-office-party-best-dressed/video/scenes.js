// ===== Office party pe sabse kam kharch… aur Best Dressed jeet liya 😎 (female voice) =====
// Riya (RIYA_O .office / .teal Indo-western with a cape) narrates; colleague Shweta (SHWETA_O .office / .party);
// boss Mr. Mehta (MEHTA_O); colleagues (OFFICE_MATES). No ₹ amounts anywhere. App = "ek app" / "? ? ?"; name at the reveal.
// Full bodies in every scene.
const RO = RIYA_O, SW = SHWETA_O, MH = MEHTA_O, OM = OFFICE_MATES;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = id => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="#BFE3F2"/></g>`;
const TEAL_IW = { c: '#0E7C7B', d: '#0A5E5D', dupatta: '#3FB3AE' };
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🎉 Party', 'Indo-western', 'Size'], pick: 0, looks: [TEAL_IW, { c: '#C0262D', d: '#97151B', dupatta: '#E8A07A' }, { c: '#7C5CC4', d: '#5E43A0', dupatta: '#C9BEF0' }, { c: '#F2C14E', d: '#D9A52E', dupatta: '#FCE7A0' }] });
const HALL = id => officePartyBG(id);
const bob = (id, t) => { tf($(`${id}-b0`), 0, Math.sin(t * 1.6) * 8, 1, Math.sin(t * 1.1) * 3); tf($(`${id}-b1`), 0, Math.sin(t * 1.6 + 2) * 8, 1, Math.sin(t * 1.1 + 1) * 3); };
const TROPHY = id => `<g id="${id}">${trophySVG(.55)}</g>`;
const MIC = id => `<g id="${id}">${micSVG(.9)}</g>`;

// ================= S1 hook: stage, balloons — Riya in teal with the trophy and a prize envelope =================
addScene(0, 'c2', {
  svg: HALL('s1') + stand('s1r', RO.teal, 540, feet(.82), .82) + TROPHY('s1t') + `<g id="s1v">${shagunEnvelopeSVG('s1e', .6)}</g>` + sparks([[300, 820], [780, 820], [250, 1100], [830, 1100]], '0.2') + confettiSVG('s1c', 40),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1">Sabse <span class="g">KAM</span> kharch…<br>aur <span class="g">PRIZE</span> jeeta 😎</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    bob('s1', t); confettiFall('s1c', t, .3);
    const A = life('s1r', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 4, R: [150, -150], hR: 'fist', L: [120, -40], hL: 'fist', seed: 3 });
    atHand('s1t', 's1r', A.hr, 0, 10, 0, 1); atHand('s1v', 's1r', A.hl, 10, 0, 0, 1);
  }
});

// ================= S2 "Kaise? End tak dekho 👀" =================
addScene('c2', 'c3', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F4F3"/>` + rosettes('s2r', 540, 900, .14, '#B8E0DD') + stand('s2r1', RO.office, 540, feet(.8), .8) + EMO('s2e', 760, 600, '🤫', 90),
  html: LBL('c2', 'Kaise? <span class="hl">End tak</span> dekho 👀', '', 340, 48),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1260,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); popIn('s2e', t, T('c2') + .3); life('s2r1', t, { mouth: 'smile', brows: 'up', look: [0, 0], closed: Math.sin(t * 4) > .8, R: [30, -170], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S3 the office mail: "Year-end Party 🎉 · Dress code: ETHNIC · Best Dressed: PRIZE 🏆" =================
addScene('c3', 'c4', {
  svg: officeBG('s3') + `<rect width="${W}" height="${H}" fill="#fff" opacity=".35"/>` + `<g transform="translate(540,760) scale(.98)">${mailWindowSVG('s3m', 'HR Team', 'Year-end Party 🎉', ['📅 Friday, 7 PM', '👗 Dress code: ETHNIC', '🏆 Best Dressed ko PRIZE!'])}</g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    [0, 1, 2].forEach(i => { const k = P(t, T('c3') + .5 + i * .9, .3, E.out); op($(`s3m-l${i}`), k); });
  }
});

// ================= S4 cubicles: everyone shopping on phones 🛍️; Shweta with a big bag "💸💸💸" =================
addScene('c4', 'c6', {
  svg: officeBG('s4') + stand('s4a', OM[0], 170, feet(.66), .66) + `<g id="s4ap">${MINIPHONE('s4am')}</g>` + stand('s4b', OM[1], 400, feet(.66), .66) + `<g id="s4bp">${MINIPHONE('s4bm')}</g>` +
    `<g id="s4sw">${stand('s4s', SW.office, 0, feet(.78), .78)}</g><g id="s4bag">${shopBagSVG('#D9A52E', '💸', 1)}</g>` +
    EMO('s4e0', 170, 500, '🛍️', 60) + EMO('s4e1', 400, 500, '🛒', 60),
  html: LBL('c4', 'Poore office mein <span class="hl">SHOPPING</span> 🛍️', 'c5-0.05', 340, 42) + LBL('c5', 'Shweta: <span class="hl">MEHENGA</span> naya outfit 💸💸💸', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    const A = life('s4a', t, { mouth: 'grin', brows: 'up', look: [.3, .5], R: [60, -165], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s4ap', 's4a', A.hr, 0, -20);
    const B = life('s4b', t, { mouth: 'o', brows: 'up', look: [.3, .5], R: [60, -165], hR: 'fist', L: [9, -14], seed: 7 }); atHand('s4bp', 's4b', B.hr, 0, -20);
    popIn('s4e0', t, T('c4') + .3); popIn('s4e1', t, T('c4') + .6);
    tf($('s4sw'), lerp(1250, 790, P(t, T('c5') - .2, .6, E.out)), 0);
    const S = life('s4s', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], tilt: -5, R: [40, -30], hR: 'fist', L: CLASP, hL: 'open', seed: 8 }); atHand('s4bag', 's4s', S.hr, lerp(1250, 790, P(t, T('c5') - .2, .6, E.out)), 130, 0, .8);
  }
});

// ================= S5 Riya at her desk — thought cloud "Ek party ke liye ITNA? NAHI 🙅‍♀️" =================
addScene('c6', 'c7', {
  svg: officeBG('s5') + stand('s5r', RO.office, 540, feet(.64), .64) +
    `<g transform="translate(540,470)"><g id="s5th" opacity="0">${thoughtCloudSVG(760, 190)}<text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">Ek party ke liye ITNA? 🤔</text></g></g>` +
    EMO('s5no', 820, 820, '🙅‍♀️', 130),
  html: BUB(820, 1000, 'c6+1.4', '<b>NAHI!</b>', 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    op($('s5th'), P(t, T('c6') + .2, .3)); popIn('s5no', t, T('c6') + 1.5);
    const no = t > T('c6') + 1.4;
    life('s5r', t, { mouth: no ? 'flat' : 'o', brows: no ? 'angry' : 'up', look: no ? [Math.sin(t * 9) * .7, 0] : [0, -.6], R: no ? [140, -60] : [20, -170], hR: 'open', L: no ? [140, -60] : CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S6 phone "? ? ?": 🎉 Party → teal Indo-western → Rent ✓; Riya twirls in the cape =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F4F3"/>` + rosettes('s6r', 640, 900, .14, '#B8E0DD') + `<g id="s6rw">${stand('s6r1', RO.office, 190, feet(.66), .66)}</g><g id="s6tw" opacity="0">${stand('s6r2', RO.teal, 190, feet(.66), .66)}</g>` +
    `<g transform="translate(650,860) scale(.76)">${phoneSVG('s6ph', 0, 0, 560, 1000, PICK('s6a'))}</g>` + sparks([[120, 700], [260, 760]], 'c7+2.4'),
  html: LBL('c7', 'Ek <span class="hl">app</span> pe… <span class="hl">RENT</span> ✓', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s6r'), 640, 900, 1, t * 6); chipOnAR('s6a', 0, P(t, T('c7') + .2, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c7') + .5, .2)));
    op($('s6a-sel'), P(t, T('c7') + 1.2, .2)); op($('s6a-bk'), P(t, T('c7') + 1.9, .25));
    const tw = t > T('c7') + 2.3; op($('s6rw'), tw ? 0 : 1); op($('s6tw'), tw ? 1 : 0);
    const sp = P(t, T('c7') + 2.3, .6);
    life(tw ? 's6r2' : 's6r1', t, { mouth: tw ? 'grin' : 'smile', brows: 'up', look: tw ? [0, 0] : [.8, 0], tilt: tw ? Math.sin(sp * Math.PI * 2) * 10 : 0, R: tw ? [150, -150] : [100, -60], hR: tw ? 'open' : 'point', L: tw ? [150, -150] : [9, -14], hL: 'open', seed: 3 });
  }
});

// ================= S7 party entry: Riya walks in, cape flowing; colleagues 😍 =================
addScene('c8', 'c9', {
  svg: HALL('s7') + stand('s7a', OM[0], 170, feet(.64), .64) + stand('s7b', SW.party, 910, feet(.66), .66) + `<g id="s7w">${stand('s7r', RO.teal, 0, feet(.8), .8)}</g>` +
    EMO('s7e0', 170, 520, '😍', 64) + EMO('s7e1', 910, 520, '😳', 64) + sparks([[400, 700], [680, 700], [360, 1000], [720, 1000]], 'c8+0.9'),
  html: LBL('c8', 'Entry li… sab <span class="hl">DEKHTE</span> reh gaye 😍', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    bob('s7', t); const k = P(t, T('c8'), 1, E.out); tf($('s7w'), lerp(-200, 540, k), Math.abs(Math.sin(t * 7)) * -8 * (1 - k));
    life('s7r', t, { mouth: 'smile', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [9, -14], L: [9, -14], seed: 3 });
    life('s7a', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 5 }); life('s7b', t, { mouth: 'shock', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 8 });
    popIn('s7e0', t, T('c8') + 1); popIn('s7e1', t, T('c8') + 1.3);
  }
});

// ================= S8 "Office mein aisi party hoti hai? 👇" — comments =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F4F3"/>` + rosettes('s8r', 540, 900, .14, '#B8E0DD') + stand('s8r1', RO.teal, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Haan 🎉', 'Kabhi nahi 😭', 'Abhi wali hai 😎', 'Dress code kya? 🤔'])}</g>`,
  html: LBL('c9', 'Office mein aisi <span class="hl">PARTY</span> hoti hai? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c9') + .3, .6, -60, 1100); life('s8r1', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S9 Mehta sir at the mic — "And the Best Dressed goes to… RIYA! 🏆" + confetti =================
addScene('c10', 'c12', {
  svg: HALL('s9') + stand('s9m', MH, 330, feet(.8), .8) + MIC('s9mic') + stand('s9r', RO.teal, 780, feet(.74), .74) + TROPHY('s9t') + confettiSVG('s9c', 40) + flash('s9fl', C.gold),
  html: BUB(540, 340, 'c10+1.4', 'And the <b>Best Dressed</b> goes to… 🥁', 36, 'c11-0.05') + `<div class="title" style="top:330px;font-size:84px" data-t="c11">RIYA! 🏆</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    bob('s9', t); confettiFall('s9c', t, T('c11'));
    const f = t - T('c11'); op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .4 : 0);
    const A = life('s9m', t, { mouth: talkMouth(t, t > T('c10') + 1.2), brows: 'up', look: [.3, 0], R: [60, -165], hR: 'fist', L: t > T('c11') ? [150, -60] : [9, -14], hL: 'open', seed: 5 }); atHand('s9mic', 's9m', A.hr, 0, 0);
    const won = t > T('c11') + .2;
    const B = life('s9r', t, { mouth: won ? 'grin' : 'o', brows: 'up', look: [-.6, 0], tilt: won ? Math.sin(t * 6) * 5 : 0, R: won ? [150, -150] : CLASP, hR: won ? 'fist' : 'open', L: won ? [9, -14] : CLASP, hL: 'open', seed: 3 });
    atHand('s9t', 's9r', B.hr, 0, 10); op($('s9t'), won ? 1 : 0);
  }
});

// ================= S10 Shweta: "Kahan se liya?! 😳" — Riya: "RENT pe 😌" =================
addScene('c12', 'c14', {
  svg: HALL('s10') + stand('s10s', SW.party, 300, feet(.76), .76) + stand('s10r', RO.teal, 780, feet(.76), .76) + EMO('s10e', 110, 720, '😳', 70),
  html: BUB(300, 340, 'c12+0.4', 'Kahan se liya?! 😳', 42, 'c13-0.05') + BUB(780, 340, 'c13+0.3', '<b>RENT</b> pe 😌', 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    bob('s10', t);
    life('s10s', t, { mouth: t < T('c13') ? talkMouth(t, t > T('c12') + .4) : 'shock', brows: 'up', look: [.8, 0], R: [140, -60], hR: 'open', L: [9, -14], seed: 8 }); popIn('s10e', t, T('c13') + .6);
    life('s10r', t, { mouth: t > T('c13') ? talkMouth(t, t < T('c14') - .4) : 'smile', brows: 'up', look: [-.8, 0], tilt: 5, R: CLASP, hR: 'open', L: [150, -40], hL: 'open', seed: 3 });
  }
});

// ================= S11 the card: "Kharcha: thoda sa 🤏 · Prize: POORA 🏆 · Outfit: WAPAS ✅" =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s11r', 540, 900, .14, '#F5D9B5') + stand('s11r1', RO.teal, 220, feet(.78), .78) + TROPHY('s11t') +
    [['Kharcha', 'thoda sa 🤏', '#F2F5F9'], ['Prize', 'POORA 🏆', '#FFF3C4'], ['Outfit', 'WAPAS ✅', '#DDF3E6']].map(([a, b, col], i) =>
      `<g transform="translate(700,${560 + i * 170})"><g id="s11k${i}" opacity="0"><rect x="-300" y="-66" width="600" height="132" rx="30" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
      `<text x="-260" y="-8" font-family="Inter" font-weight="900" font-size="32" fill="#6B7280">${a}</text><text x="-260" y="40" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">${b}</text></g></g>`).join(''),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); [0, 1, 2].forEach(i => popIn(`s11k${i}`, t, T('c14') + .2 + i * .9));
    const A = life('s11r1', t, { mouth: 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 3) * 4, R: [150, -150], hR: 'fist', L: [9, -14], seed: 3 }); atHand('s11t', 's11r1', A.hr, 0, 10);
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, PICK('s12a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s12fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s12a-r${i}`), 1)); op($('s12a-sel'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Riya in teal with the trophy, Shweta (full body); comment box types OUTFIT; logo =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E6F4F3"/>` + rosettes('s13r', 540, 900, .16, '#B8E0DD') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13s', SW.party, 300, feet(.76), .76) + stand('s13r1', RO.teal, 760, feet(.8), .8) + TROPHY('s13t') + sparks([[540, 640], [960, 640]], 'c16+0.2') +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c16', 'Party ke liye <span class="hl">OUTFIT</span>? 🎉', '', 320, 42) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13s', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 8 });
    const A = life('s13r1', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: [150, -150], hR: 'fist', L: WAVE(t, T('c16')), hL: 'open', seed: 3 }); atHand('s13t', 's13r1', A.hr, 0, 10);
    commentType('s13cb', t, T('c16') + 1.2, 'OUTFIT', 700, 7);
  }
});

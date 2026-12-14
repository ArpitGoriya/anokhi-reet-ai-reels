// ===== Guess karo… ye lehenga KHAREEDA hai ya RENT pe? 🤫 (female voice) =====
// Diya (DIYA_G, blush-pink lehenga, silver work, maang tikka) narrates; Mausi (MAUSI_G), Chachi (CHACHI_G), cousin Neel
// (NEEL_G). No rupee amounts (brand): the slot-machine price tag rolls 💸 → 💸💸 → 💸💸💸 → "RENT ✓". App = "? ? ?"
// until the reveal. New: slotTagSVG / slotTagSet, look option tikka.
const DI = DIYA_G, MA = MAUSI_G, CH = CHACHI_G, NE = NEEL_G;
const SLOT = ['? ? ?', '💸', '💸💸', '💸💸💸', 'RENT ✓'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HALL = id => receptionBG(id) + roundTableSVG(150, FLOOR - 40, 300) + roundTableSVG(930, FLOOR - 40, 300);
const MINIPHONE = id => `<g id="${id}"><rect x="-22" y="-40" width="44" height="80" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-16" y="-32" width="32" height="60" rx="4" fill="#BFE3F2"/></g>`;
// the tag: at `${id}w` (to place / bob), rolling from item a to item b between t0 and t0 + dur
const TAG = (id, x, y, sc = 1) => `<g transform="translate(${x},${y}) scale(${sc})"><g id="${id}w">${slotTagSVG(id, SLOT)}</g></g>`;
function roll(id, t, steps) { // steps: [[t0, from, to, dur]] in order
  let pos = steps.length ? steps[0][1] : 0, spin = 0;
  for (const [t0, a, b, dur] of steps) { if (t < t0) break; const k = P(t, t0, dur, E.out); pos = lerp(a, b, k); spin = k < 1 ? 1 - k : 0; }
  slotTagSet(id, SLOT, pos, spin); tf($(id + 'w'), 0, Math.sin(t * 2) * 8, 1, Math.sin(t * 1.4) * 3);
}

// ================= S1 Diya poses; a "? ? ?" price tag floats beside her — "GUESS karo: KHAREEDA ya RENT? 👇" =================
addScene(0, 'c3', {
  svg: HALL('s1') + stand('s1d', DI, 380, feet(.8), .8) + TAG('s1t', 820, 820, .9) + sparks([[180, 700], [560, 640]], '0.4'),
  html: `<div class="title" style="top:350px;font-size:50px" data-t="-1"><span class="g">GUESS</span> karo:<br>KHAREEDA ya <span class="g">RENT</span>? 👇</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    roll('s1t', t, []);
    life('s1d', t, { mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 1.5) * 4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S2 "Comment mein likho, phir end tak dekho 👀" — Diya winks =================
addScene('c3', 'c4', {
  svg: receptionBG('s2') + bust('s2d', DI, 540, FLOOR + 230, 1.08) + EMO('s2e', 840, 780, '👀', 90),
  html: LBL('c3', 'Comment mein likho, phir <span class="hl">end tak</span> dekho 👀', '', 360, 40),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1400,
  upd(t) {
    popIn('s2e', t, T('c3') + .6);
    life('s2d', t, { pivot: 0, mouth: 'smirk', brows: 'up', wink: t > T('c3') + .9, look: [0, 0], tilt: -6, R: [100, -60], hR: 'point', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S3 the entry: Diya walks in; Mausi, Chachi and Neel turn one by one 😍 =================
addScene('c4', 'c6', {
  svg: HALL('s3') + stand('s3m', MA, 160, feet(.66), .66) + stand('s3c', CH, 920, feet(.64), .64) + stand('s3n', NE, 760, feet(.68), .68) +
    `<g id="s3dw">${stand('s3d', DI, 0, 0, .84)}</g>` + sparks([[400, 620], [680, 600], [540, 1000]], 'c5'),
  html: LBL('c4', 'Cousin ki shaadi… <span class="hl">ENTRY</span> ✨', 'c5-0.05') + LBL('c5', 'Sab rishtedaar <span class="hl">ghoom gaye</span> 😍'),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1390,
  upd(t) {
    const k = P(t, T('c4'), 1.8, E.out); tf($('s3dw'), lerp(-120, 470, k), feet(.84) - Math.abs(Math.sin(t * 7)) * 6 * (k < 1 ? 1 : 0), 1);
    life('s3d', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [9, -14], L: [9, -14], seed: 5 });
    [['s3m', .8, 0, 6], ['s3c', -.8, .35, 7], ['s3n', -.8, .7, 8]].forEach(([id, lk, d, sd]) => { const on = t > T('c5') + d;
      life(id, t, { mouth: on ? 'big' : 'smile', brows: on ? 'up' : 'norm', look: on ? [lk, 0] : [-lk, 0], tilt: on ? (lk > 0 ? 4 : -4) : 0, R: on ? [40, -178] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: sd }); });
  }
});

// ================= S4 Mausi touches the dupatta — "Ye toh BAHUT mehenga hoga! 😳" — the tag rolls to 💸 =================
addScene('c6', 'c8', {
  svg: receptionBG('s4') + bust('s4d', DI, 330, FLOOR + 200, .98) + bust('s4m', MA, 790, FLOOR + 220, .98) + TAG('s4t', 560, 640, .72),
  html: BUB(640, 380, 'c7', 'Ye toh <b>BAHUT</b> mehenga hoga! 😳', 38),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    roll('s4t', t, [[T('c7') + .2, 0, 1, .6]]);
    life('s4m', t, { pivot: 0, mouth: t > T('c7') ? talkMouth(t, t < T('c8') - .2) : 'o', brows: 'up', look: [-.8, .3], tilt: -4, L: [130, -110], hL: 'open', R: CLASP, hR: 'open', seed: 6 });
    life('s4d', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.8, 0], tilt: 3, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
  }
});

// ================= S5 Chachi pushes up her specs — "Nahi nahi…" → "Pure SILVER ka kaam… ekdum DESIGNER! 🧐" — tag 💸💸 =================
addScene('c8', 'c10', {
  svg: receptionBG('s5') + bust('s5d', DI, 330, FLOOR + 200, .98) + bust('s5c', CH, 790, FLOOR + 220, .98) + TAG('s5t', 560, 640, .72),
  html: BUB(760, 380, 'c8', 'Nahi nahi… 🤚', 40, 'c9-0.05') + BUB(700, 380, 'c9', 'Pure <b>SILVER</b> ka kaam…<br>ekdum <b>DESIGNER!</b> 🧐', 38),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    roll('s5t', t, [[T('c8'), 1, 1, .1], [T('c9') + .3, 1, 2, .6]]);
    life('s5c', t, { pivot: 0, mouth: talkMouth(t, t < T('c10') - .2), brows: 'sure', look: [-.8, .2], tilt: 4, R: t < T('c9') ? [100, -60] : THINK, hR: 'point', L: CLASP, hL: 'open', seed: 7 });
    life('s5d', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.8, 0], tilt: 3, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
  }
});

// ================= S6 Neel, confident, phone in hand — "Bade DESIGNER ka hai… PAKKA! 😎" — tag 💸💸💸 =================
addScene('c10', 'c11', {
  svg: receptionBG('s6') + bust('s6d', DI, 330, FLOOR + 200, .98) + bust('s6n', NE, 790, FLOOR + 220, .98) + MINIPHONE('s6ph') + TAG('s6t', 560, 640, .72),
  html: BUB(760, 380, 'c10', 'Bade <b>DESIGNER</b> ka hai…<br><b>PAKKA!</b> 😎', 40),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    roll('s6t', t, [[T('c10') + 1, 2, 3, .6]]);
    const A = life('s6n', t, { pivot: 0, mouth: talkMouth(t, t < T('c11') - .2), brows: 'sure', look: [-.8, 0], tilt: -4, R: [100, -60], hR: 'fist', L: CLASP, hL: 'open', seed: 8 });
    atHand('s6ph', 's6n', A.hr, 0, -20, 0, 1);
    life('s6d', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, 0], tilt: 3, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
  }
});

// ================= S7 all three staring, mouths open — "Sab ko lag raha tha LOTTERY lagi hai 😂" =================
addScene('c11', 'c13', {
  svg: HALL('s7') + stand('s7d', DI, 540, feet(.84), .84) + stand('s7m', MA, 170, feet(.7), .7) + stand('s7c', CH, 330, feet(.66), .66) + stand('s7n', NE, 880, feet(.72), .72) + EMO('s7e', 880, 560, '🎰', 70),
  html: LBL('c11', 'Sab ko lag raha tha <span class="hl">LOTTERY</span> lagi hai 😂', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1390,
  upd(t) {
    life('s7d', t, { mouth: 'smirk', brows: 'up', look: [0, 0], tilt: Math.sin(t * 1.5) * 4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
    [['s7m', .8, 6], ['s7c', .7, 7], ['s7n', -.8, 8]].forEach(([id, lk, sd]) => life(id, t, { mouth: 'big', brows: 'up', look: [lk, -.1], tilt: lk > 0 ? 4 : -4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: sd }));
    popIn('s7e', t, T('c12'));
  }
});

// ================= S8 Mausi leans in, whispering — "Sach bata… KITNE ka liya? 🤫" =================
addScene('c13', 'c15', {
  svg: receptionBG('s8') + bust('s8d', DI, 380, FLOOR + 200, .98) + `<g id="s8mw">${bust('s8m', MA, 0, 0, .98)}</g>`,
  html: BUB(620, 380, 'c14', 'Sach bata… <b>KITNE</b> ka liya? 🤫', 40),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1400,
  upd(t) {
    const k = P(t, T('c13'), .9, E.inOut); tf($('s8mw'), lerp(860, 720, k), FLOOR + 220, 1);
    life('s8m', t, { pivot: 0, mouth: t > T('c14') ? talkMouth(t, t < T('c15') - .2) : 'flat', brows: 'up', look: [-.9, 0], tilt: lerp(0, -12, k), L: [130, -150], hL: 'open', R: CLASP, hR: 'open', seed: 6 });
    life('s8d', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.8, 0], tilt: 6, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
  }
});

// ================= S9 the slot machine spins 🎰 and stops at "RENT ✓ 😌" — "Liya hi NAHI… RENT pe hai 😌" =================
addScene('c15', 'c17', {
  svg: receptionBG('s9') + `<circle cx="540" cy="760" r="380" fill="url(#glow)" opacity=".5"/>` + bust('s9d', DI, 300, FLOOR + 200, 1.0) + TAG('s9t', 700, 720, 1.05) + sparks([[540, 560], [900, 560], [880, 900]], 'c16+0.6'),
  html: BUB(540, 360, 'c16', 'Liya hi <b>NAHI</b>… <b>RENT</b> pe hai 😌', 44),
  noWm: true, cam: [1, 1.05], fy: 840, capY: 1400,
  upd(t) {
    roll('s9t', t, [[T('c15'), 3, 3, .1], [T('c15') + .3, 3, 14, 2.6]]);
    life('s9d', t, { pivot: 0, mouth: t > T('c16') ? talkMouth(t, t < T('c17') - .2) : 'smirk', brows: 'up', look: [.5, -.2], tilt: -4, R: [150, -40], hR: 'thumb', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S10 Mausi, Chachi and Neel frozen; a cricket 🦗 — "Sab CHUP 😶" =================
addScene('c17', 'c18', {
  svg: HALL('s10') + stand('s10m', MA, 220, feet(.72), .72) + stand('s10c', CH, 540, feet(.7), .7) + stand('s10n', NE, 860, feet(.74), .74) + `<g id="s10k"><text font-size="80" text-anchor="middle">🦗</text></g>`,
  html: LBL('c17', 'Sab <span class="hl">CHUP</span> 😶', '', 360, 56),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1390,
  upd(t) {
    const h = P(t, T('c17'), 1.2); tf($('s10k'), lerp(80, 1000, h), FLOOR + 120 - Math.abs(Math.sin(h * Math.PI * 4)) * 60, 1);
    [['s10m', 6], ['s10c', 7], ['s10n', 8]].forEach(([id, sd]) => life(id, t, { mouth: 'o', brows: 'up', look: [0, 0], tilt: 0, R: [9, -14], L: [9, -14], closed: false, seed: sd }));
  }
});

// ================= S11 "Aapka guess kya tha? 👇" — comments =================
addScene('c18', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s11r', 540, 900, .14, '#F2B6C4') + bust('s11d', DI, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s11c', ['Kharida 💸', 'Designer 😍', 'Rent pe hi lagta tha 😎', 'Close! 😉'])}</g>`,
  html: LBL('c18', 'Aapka <span class="hl">guess</span> kya tha? 👇', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); commentChips('s11c', 4, t, T('c18') + .3, .45, -60, 1100);
    life('s11d', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S12 Chachi quietly pulls out her phone — "Beta… LINK bhejna 🙈" =================
addScene('c19', 'c22', {
  svg: receptionBG('s12') + bust('s12d', DI, 330, FLOOR + 200, .98) + bust('s12c', CH, 790, FLOOR + 220, .98) + MINIPHONE('s12ph') + EMO('s12e', 960, 600, '🙈', 70),
  html: LBL('c19', 'Thodi der… sab <span class="hl">chup</span> 😶', 'c21-0.05') + BUB(760, 380, 'c21', 'Beta… <b>LINK</b> bhejna 🙈', 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    const out = P(t, T('c20') + .2, .6, E.out);
    const A = life('s12c', t, { pivot: 0, mouth: t > T('c21') ? talkMouth(t, t < T('c22') - .2) : 'flat', brows: t > T('c21') ? 'worry' : 'norm', look: [-.7, .4], tilt: t > T('c21') ? 6 : 0, R: out > 0 ? [lerp(9, 110, out), lerp(-14, -90, out)] : [9, -14], hR: 'fist', L: CLASP, hL: 'open', seed: 7 });
    atHand('s12ph', 's12c', A.hr, 0, -20, 0, 1); op($('s12ph'), out > 0 ? 1 : 0);
    life('s12d', t, { pivot: 0, mouth: t > T('c21') + .4 ? 'grin' : 'smile', brows: 'up', look: [.8, 0], tilt: 3, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
    popIn('s12e', t, T('c21') + .4);
  }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
const PICKS = [BLUSH_G, KRUPA_G_LEH[0], KRUPA_G_LEH[2], KRUPA_G_LEH[6]];
addScene('c22', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, rentStackScreen('s13s', PICKS, ['Reception', 'Sagai', 'Mehendi', 'Sangeet']))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c22+0.9') + flash('s13fl'),
  html: LBL('c22', 'Woh <span class="hl">app</span>? 🤔', 'c22+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c22+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($(`s13s-k${i}`), 1); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6); op($('s13s-real'), P(t, T('c22') + .9, .3));
    const f = t - T('c22') - .9; op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Diya (full body) with Mausi, Chachi and Neel; comment box types LEHENGA; logo =================
addScene('c23', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s14r', 540, 900, .16, '#F2B6C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s14m', MA, 160, feet(.6), .6) + stand('s14c', CH, 330, feet(.58), .58) + stand('s14n', NE, 920, feet(.62), .62) + stand('s14d', DI, 610, feet(.8), .8) + sparks([[470, 640], [780, 640]], 'c23+0.2') +
    `<g transform="translate(540,470)"><g data-t="c23+0.4" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c23', 'Designer wala look, <span class="hl">rent pe</span> 💗', 'c24-0.05', 320, 40) + LBL('c24', 'Comment <span class="hl">LEHENGA</span> 👇', '', 320) +
    `<img id="s14wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6);
    life('s14d', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c24') + .6, R: WAVE(t, T('c23')), hR: 'open', L: [9, -14], seed: 5 });
    life('s14m', t, { mouth: 'grin', brows: 'up', look: [.6, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 6 });
    life('s14c', t, { mouth: 'grin', brows: 'up', look: [.6, 0], R: [9, -14], L: CLASP, hL: 'open', seed: 7 });
    life('s14n', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 8 });
    commentType('s14cb', t, T('c24'), 'LEHENGA', 700, 7);
  }
});

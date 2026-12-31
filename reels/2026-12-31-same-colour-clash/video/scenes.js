// ===== Dulhe ki behen bhi SAME colour pehen rahi hai 😱 (female: Mansi, one voice) =====
// Mansi (MANSI_SC.home / .maroon / .blue), the groom's sister Tanya (TANYA_SC), Mummy (MUMMY_SC, green), relatives (RELATIVES_G).
// No rupee amounts. App = "? ? ?" until the reveal (c14). App photos show the outfit being worn.
const MH = MANSI_SC.home, MB = MANSI_SC.blue, TN = TANYA_SC, MU = MUMMY_SC;
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const flashAt = (id, t, at, k = .9) => { const f = t - at; op($(id), f > 0 && f < .3 ? (1 - f / .3) * k : 0); };
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 48) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 48, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const LH = (L, h) => { const s = h / 365; return `<g transform="translate(0,${98 * s})">${lehengaHangerSVG('', L, s)}</g>`; };
const BG = (id, col, ros, x = 540) => `<rect width="${W}" height="${H}" fill="${col}"/>` + rosettes(id, x, 880, .15, ros);
const EARH = [122, 127], UP = [118, 42], DOWN = [9, -14], PT = [80, -30];
const GRID = [[KRUPA_TR.blue, '#CFE6F2'], [KRUPA_TR.pink, '#FBE3EC'], [KRUPA_TR.yellow, '#E3F1DC'], [DIDI_TR, '#FCE9C8']];
const RING = id => `<g id="${id}" opacity="0"><rect x="-250" y="-318" width="252" height="390" rx="28" fill="none" stroke="${C.emerald}" stroke-width="13"/><circle cx="-14" cy="-306" r="32" fill="${C.emerald}" stroke="#fff" stroke-width="5"/><path d="M-29,-306 l11,12 l19,-23" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// ================= S1 hook: Tanya's story on the phone, Mansi's own maroon lehenga hanging right there 😱 =================
addScene(0, 'c2', {
  svg: HOME('s1h') + `<g transform="translate(520,${FLOOR - 470})"><path d="M-60,-12 H60" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>${LH(LEH_SC.maroon, 390)}</g>` + stand('s1m', MH, 215, feet(.8), .8) +
    `<g transform="translate(830,820) scale(.72)">${phoneSVG('s1p', 0, 0, 560, 1000, socialStoryScreen('s1s', TN))}</g>` + EMO('s1e', 385, 560, '😱', 80),
  html: `<div class="title" style="top:325px;font-size:58px" data-t="-1">Dulhe ki <span class="g">BEHEN</span> bhi<br><span class="g">SAME</span> colour! 😱</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    $('s1s-bar').setAttribute('transform', `scale(${clamp(t / 4, .001, 1)},1)`); popIn('s1e', t, -.4);
    life('s1s-m', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 4, R: CLASP, hR: 'open', L: DOWN, seed: 31 });
    life('s1m', t, { mouth: t > 2.4 ? 'shock' : talkMouth(t, true), brows: t > 2.4 ? 'up' : 'worry', look: [.8, 0], tilt: Math.sin(t * 5) * 3, R: t > 2.4 ? EARH : PT, hR: 'open', L: t > 2.4 ? EARH : DOWN, hL: 'open', seed: 7 });
  }
});

// ================= S2 the two lehengas: SAME to SAME 😭 =================
addScene('c2', 'c3', {
  svg: BG('s2r', '#FBE3E3', '#EFBFC4') + `<g transform="translate(205,680)"><g id="s2a">${LH(LEH_SC.maroon, 365)}</g></g><g transform="translate(875,680)"><g id="s2b">${LH(LEH_SC.maroon, 365)}</g></g>` + stand('s2m', MH, 540, feet(.8), .8),
  html: BUB(205, 580, 'c2+0.2', '<b>MERA</b>', 42) + BUB(875, 580, 'c2+0.9', '<b>USKA</b>', 42) + LBL('c2+1.6', '<span class="hl">SAME</span> to <span class="hl">SAME</span> 😭', '', 340, 62),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { tf($('s2r'), 540, 880, 1, t * 6); popIn('s2a', t, T('c2')); popIn('s2b', t, T('c2') + .7); life('s2m', t, { mouth: talkMouth(t, t < T('c3') - .3), brows: 'worry', look: [Math.sin(t * 4) > 0 ? .8 : -.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: PT, hL: 'open', seed: 7 }); }
});

// ================= S3 the imagined photo: two maroon girls, confused relatives — "Ye KAUN, wo KAUN? 🤔" =================
addScene('c3', 'c4', {
  svg: weddingThemeBG('s3b', 'pink') + stand('s3a', RELATIVES_G[0], 135, feet(.68), .68) + stand('s3m', MANSI_SC.maroon, 405, feet(.7), .7) + stand('s3t', TN, 675, feet(.7), .7) + stand('s3c', RELATIVES_G[1], 945, feet(.68), .68) + flash('s3f'),
  html: LBL('c3', 'Photos mein <span class="hl">DONO</span> 📸', 'c3+1.6', 340, 54) + BUB(540, 340, 'c3+1.6', 'Ye <b>KAUN</b>, wo <b>KAUN?</b> 🤔', 56),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    const q = t > T('c3') + 1.6; flashAt('s3f', t, T('c3') + .8);
    life('s3a', t, { mouth: q ? talkMouth(t, t < T('c3') + 2.2) : 'o', brows: 'up', look: [.8, 0], tilt: 6, R: q ? CLASP : DOWN, hR: 'open', L: DOWN, seed: 12 });
    life('s3c', t, { mouth: q ? talkMouth(t, t > T('c3') + 2.2) : 'o', brows: 'worry', look: [-.8, 0], tilt: -6, L: q ? CLASP : DOWN, hL: 'open', R: DOWN, seed: 14 });
    life('s3m', t, { mouth: q ? 'worry' : 'smile', brows: q ? 'worry' : 'up', look: [q ? .7 : 0, 0], L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 });
    life('s3t', t, { mouth: q ? 'worry' : 'smile', brows: q ? 'worry' : 'up', look: [q ? -.7 : 0, 0], L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 31 });
  }
});

// ================= S4 wedding photos pop up, Tanya in every one 😬 =================
const S4P = [[570, 625, '#F9D9E3', -4], [870, 640, '#FCE3B8', 3], [570, 1015, '#D5E8F5', 3], [870, 1030, '#DDEFD9', -4]];
addScene('c4', 'c5', {
  svg: BG('s4r', '#E9E3F7', '#CDC0EA', 720) + S4P.map(([x, y, col, r], i) => `<g transform="translate(${x},${y}) rotate(${r})"><g id="s4w${i}" opacity="0">${wornPhotoSVG('s4p' + i, TN, 275, 365, col)}</g></g>`).join('') + stand('s4m', MH, 215, feet(.8), .8),
  html: LBL('c4', '<span class="hl">DULHE</span> ki behen hai… 🤵', 'c4+1.45', 325, 50) + LBL('c4+1.45', '<span class="hl">HAR PHOTO</span> mein! 😬', '', 325, 56),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    tf($('s4r'), 720, 880, 1, t * 6);
    S4P.forEach((_, i) => { popIn('s4w' + i, t, T('c4') + .3 + i * .45); life('s4p' + i + '-m', 1 + i, Object.assign({ mouth: 'grin', brows: 'up', look: [0, 0], tilt: i % 2 ? 5 : -5, hL: 'open', hR: 'open', sway: 0, seed: 31 }, [{ R: CLASP, L: DOWN }, { R: CLASP, L: CLASP }, { L: CLASP, R: DOWN }, { R: [12, -96], L: [12, -96] }][i])); });
    life('s4m', t, { mouth: talkMouth(t, t < T('c5') - .3), brows: 'worry', look: [.8, 0], tilt: Math.sin(t * 3) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 });
  }
});

// ================= S5 comments: "Same colour" wala scene hua hai? 👇 =================
addScene('c5', 'c6', {
  svg: BG('s5r', '#FCE9C8', '#EFCB8B') + stand('s5m', MH, 220, feet(.7) - 85, .7) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Haan 😭', 'Mummy ke saath 😂', 'Bhagwan bachaye 🙈'])}</g>`,
  html: LBL('c5', '<span class="hl">SAME COLOUR</span> wala scene? 👇', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1175,
  upd(t) { tf($('s5r'), 540, 880, 1, t * 6); commentChips('s5c', 3, t, T('c5') + .3, .8, -60, 1080); life('s5m', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S6 that night, the app "? ? ?": a royal-blue lehenga on rent ✓ =================
addScene('c6', 'c7', {
  svg: HOME('s6h', { night: true }) + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s6p', 0, 0, 560, 1000, wornGridScreen('s6a', GRID, 'Rent pe 👗').replace(/Listed ✓/g, 'Rent ✓') + RING('s6k'))}</g>` + stand('s6m', MH, 215, feet(.8), .8),
  html: LBL('c6', '🌙 Raat ko hi… ek <span class="hl">APP</span>', 'c6+1.7', 325, 52) + LBL('c6+1.7', 'Royal <span class="hl">BLUE</span> 💙 Rent ✓', '', 325, 56),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { wornGridPose('s6a', 4); for (let i = 0; i < 4; i++) popIn('s6a-t' + i, t, T('c6') + .2 + i * .2); op($('s6k'), P(t, T('c6') + 1.8, .2)); life('s6m', t, { mouth: talkMouth(t, t < T('c7') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S7 morning trial at the mirror: ekdam FIT ✅ =================
addScene('c7', 'c8', {
  svg: homeBG('s7h', { noShelf: true, noClock: true, noMirror: true }) + `<g transform="translate(320,${FLOOR + 20}) scale(1.02)">${standMirrorSVG('s7r')}</g>` + stand('s7m', MB, 740, feet(.84), .84) + sparks([[560, 620], [930, 600], [560, 980]], 'c7+1'),
  html: LBL('c7', '☀️ Subah <span class="hl">TRIAL</span>', 'c7+1.05', 340, 54) + LBL('c7+1.05', 'Ekdam <span class="hl">FIT</span> ✅', '', 340, 64),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  init() { $('s7r-ref').innerHTML = `<g transform="translate(0,-375) scale(-.55,.55)">${person('s7x', MB)}</g>`; },
  upd(t) { const o = { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 4) * 4, R: CLASP, hR: 'open', L: DOWN, hL: 'open', seed: 7 }; life('s7m', t, o); life('s7x', t, o); }
});

// ================= S8 the wedding: MAROON + BLUE side by side, cameras flashing 📸 =================
addScene('c8', 'c10', {
  svg: weddingThemeBG('s8b', 'marigold') + stand('s8t', TN, 350, feet(.88), .88) + stand('s8m', MB, 730, feet(.88), .88) + sparks([[540, 560], [120, 640], [960, 640]], 'c9') + confettiSVG('s8c', 26) + flash('s8f') + flash('s8g'),
  html: LBL('c8', '<span class="hl">MAROON</span> + <span class="hl">BLUE</span> ❤️💙', 'c9', 330, 58) + LBL('c9', '<span class="hl">PERFECT</span> combo! 📸', '', 330, 62),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) {
    flashAt('s8f', t, T('c9') + .1, 1); flashAt('s8g', t, T('c9') + 1.1, .9); confettiFall('s8c', t, T('c9'), 26, W, 1150); const p = t > T('c9');
    life('s8t', t, { mouth: 'grin', brows: 'up', look: [p ? 0 : .7, 0], tilt: 3 + Math.sin(t * 3) * 3, L: p ? UP : DOWN, hL: 'open', R: CLASP, hR: 'open', seed: 31 });
    life('s8m', t, { mouth: 'grin', brows: 'up', look: [p ? 0 : -.7, 0], tilt: -3 - Math.sin(t * 3) * 3, R: p ? UP : DOWN, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
  }
});

// ================= S9 Tanya: "Tera lehenga toh mujhse bhi SUNDAR! 😍" =================
addScene('c10', 'c11', {
  svg: weddingThemeBG('s9b', 'white') + stand('s9t', TN, 320, feet(.84), .84) + stand('s9m', MB, 765, feet(.82), .82) + EMO('s9e', 545, 600, '😍', 80),
  html: BUB(540, 345, 'c10+0.9', 'Tera lehenga toh<br><b>MUJHSE</b> bhi sundar! 😍', 48),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { popIn('s9e', t, T('c10') + 1.4); life('s9t', t, { mouth: talkMouth(t, t > T('c10') + .8 && t < T('c11') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 31 }); life('s9m', t, { mouth: 'shy', brows: 'up', look: [-.7, .2], tilt: 6 + Math.sin(t * 3) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); }
});

// ================= S10 at home: Mansi lists her own maroon lehenga — "Listed ✓" =================
addScene('c11', 'c12', {
  svg: HOME('s10h') + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s10p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g transform="translate(0,-60)"><g id="s10l" opacity="0">${wornPhotoSVG('s10f', MANSI_SC.maroon, 470, 600, '#CFE6F2')}</g></g><text y="306" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">Maroon Lehenga</text><g transform="translate(0,384)"><g id="s10b" opacity="0"><rect x="-160" y="-46" width="320" height="92" rx="46" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="17" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">Listed ✓</text></g></g>`)}</g>` + stand('s10m', MH, 215, feet(.8), .8),
  html: LBL('c11', 'Mera <span class="hl">MAROON</span> bhi… rent pe! 😎', '', 325, 52),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1220,
  upd(t) { popIn('s10l', t, T('c11') + .4); popIn('s10b', t, T('c11') + 2.1); life('s10f-m', 2, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: -4, R: CLASP, hR: 'open', L: DOWN, sway: 0, seed: 7 }); life('s10m', t, { mouth: talkMouth(t, t < T('c12') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 3) * 4, R: PT, hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S11 Tanya and her rail: "Mera MAROON bhi daal dena… aise 5 pade hain 😅" =================
const RAIL = [LEH_SC.maroon, LEH_TR.pink, LEH_DH[2], LEH_DH[6], LEH_DH[3]];
addScene('c12', 'c13', {
  svg: HOME('s11h') + `<g transform="translate(725,${FLOOR + 20})">${clothesRailSVG('s11r', RAIL.map(L => LH(L, 265)), 520, 590)}</g>` + stand('s11t', TN, 190, feet(.82), .82) + EMO('s11e', 325, 530, '😅', 76),
  html: BUB(540, 340, 'c12+0.6', 'Mera <b>MAROON</b> bhi daal dena! 🙏', 48, 'c12+1.75') + BUB(540, 340, 'c12+1.75', 'Aise <b>PAANCH</b> pade hain 😅', 54),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1220,
  upd(t) { popIn('s11e', t, T('c12') + 1.9); RAIL.forEach((_, i) => { const a = T('c12') + (i ? 1.5 + i * .16 : .3); op($('s11r-i' + i), t > a ? 1 : 0); tf($('s11r-i' + i), 0, 0, lerp(.6, 1, P(t, a, .35, E.back)), Math.sin(t * 3 + i) * 2.5); }); life('s11t', t, { mouth: talkMouth(t, t > T('c12') + .6 && t < T('c13') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 31 }); }
});

// ================= S12 Mummy: "Colour CLASH se rishta MATCH ho gaya! 😂" =================
addScene('c13', 'c14', {
  svg: weddingThemeBG('s12b', 'pink') + stand('s12t', TN, 200, feet(.74), .74) + stand('s12u', MU, 540, feet(.8), .8) + stand('s12m', MB, 880, feet(.74), .74),
  html: BUB(540, 340, 'c13+0.6', '<b>DEKHA?</b> 😄', 60, 'c13+1.35') + BUB(540, 340, 'c13+1.35', 'Colour <b>CLASH</b> se<br>rishta <b>MATCH!</b> 😂', 52),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    const g = t > T('c13') + 1.6; life('s12u', t, { mouth: talkMouth(t, t > T('c13') + .5 && t < T('c14') - .3), brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 41 });
    life('s12t', t, { mouth: g ? 'big' : 'smile', brows: 'up', look: [.7, 0], tilt: Math.sin(t * 6) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 31 }); life('s12m', t, { mouth: g ? 'big' : 'smile', brows: 'up', look: [-.7, 0], tilt: -Math.sin(t * 6) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 });
  }
});

// ================= S13 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, wornGridScreen('s13a', GRID, 'Rent pe 👗').replace(/Listed ✓/g, 'Rent ✓'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c14+0.8') + flash('s13fl'),
  html: LBL('c14', 'Woh <span class="hl">app</span>? 🤔', 'c14+0.8') + `<div class="title" style="top:340px;font-size:88px" data-t="c14+0.8">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('s13a-t' + i), 1); },
  upd(t) { wornGridPose('s13a', 4); tf($('s13r'), 540, 900, 1, t * 6); op($('s13a-real'), P(t, T('c14') + .8, .25)); flashAt('s13fl', t, T('c14') + .8, .6); }
});

// ================= S14 end card: Tanya, Mansi, Mummy; comment box types RENT =================
addScene('c15', 9999, {
  svg: BG('s14r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s14t', TN, 215, feet(.7), .7) + stand('s14m', MB, 540, feet(.7), .7) + stand('s14u', MU, 865, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c15+0.3" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c15', 'Outfit chahiye ya <span class="hl">RENT</span> pe dena hai? 💃', '', 320, 44) + `<img id="s14wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 880, 1, t * 6); const c = { L: CLASP, hL: 'open', R: CLASP, hR: 'open', brows: 'up' };
    life('s14t', t, Object.assign({ mouth: 'grin', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, seed: 31 }, c)); life('s14m', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 7 }, c)); life('s14u', t, Object.assign({ mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, seed: 41 }, c));
    commentType('s14cb', t, T('c15') + 1.2, 'RENT', 700, 7);
  }
});

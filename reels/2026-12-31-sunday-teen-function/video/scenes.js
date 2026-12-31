// ===== Sunday ko 3 functions, chhutti ek din 😩 (female: Meera, one voice) =====
// Meera (MEERA_TF .office / .haldi / .sagai / .recep), Disha (DISHA_OR, DISHA_TF_WORN), Mummy (MUMMY_SC), relatives (RELATIVES_G).
// No rupee amounts. App = "? ? ?" until the reveal (c15). Car change = parked car, closed curtain, only the car shakes.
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

const MO = MEERA_TF.office, MY = MEERA_TF.haldi, MP = MEERA_TF.sagai, MW = MEERA_TF.recep, DI = DISHA_OR, MU = MUMMY_SC;
const HEAD = [160, -170]; // hands up beside the head, face clear
const EV = [['11 AM', 'Haldi 💛', '#FCE7A0'], ['4 PM', 'Sagai 💍', '#FFD3E2'], ['8 PM', 'Reception ✨', '#E5C9E8']];
const ROWS = [[MY, '#E3F1DC', 'Haldi 💛'], [MP, '#CFE6F2', 'Sagai 💍'], [MW, '#FBE3C0', 'Party ✨']];
const DROWS = [[DISHA_TF_WORN[0], '#E3F1DC', 'Orange'], [DISHA_TF_WORN[1], '#FBE3EC', 'Green'], [DISHA_TF_WORN[2], '#FBE3C0', 'Navy']];
const INCAR = [YELLOW_LEH_R, PINK_LEH_S, WINE_LEH_E].map((L, i) => `<g transform="translate(${(i - 1) * 66},-60)">${LH(Object.assign({ b: C.gold }, L), 118)}</g>`).join('');
const CAR = (id, x, sc) => `<g transform="translate(${x},${FLOOR + 40}) scale(${sc})"><g id="${id}w">${dressingCarSVG(id, INCAR)}</g></g>`;
const clockTo = (id, h) => { tf($(id + '-h'), 0, 0, 1, h * 30); tf($(id + '-m'), 0, 0, 1, h * 360); };

// ================= S1 hook: one Sunday, three functions; Meera holds her head 😩 =================
addScene(0, 'c3', {
  svg: HOME('s1h') + `<g transform="translate(715,825) scale(.95)">${dayPlannerSVG('s1p', 'SUNDAY', EV)}</g>` + stand('s1m', MO, 215, feet(.8), .8) + EMO('s1e', 385, 560, '😩', 80),
  html: `<div class="title" style="top:338px;font-size:54px" data-t="-1">Sunday ko <span class="g">3 FUNCTIONS…</span><br>chhutti <span class="g">EK</span> din 😩</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) { [-.4, .5, 1.1].forEach((a, i) => popIn('s1p-e' + i, t, a)); popIn('s1e', t, 2.2); const g = t > 2.1; life('s1m', t, { mouth: talkMouth(t, true), brows: 'worry', look: [.7, 0], tilt: Math.sin(t * 3) * 5, R: HEAD, hR: 'open', L: HEAD, hL: 'open', seed: 5 }); }
});

// ================= S2 the clock jumps 11 → 4 → 8 =================
const A3 = [0, 1.32, 2.47];
addScene('c3', 'c4', {
  svg: BG('s2r', '#FBF1DC', '#F1E0BC') + `<g transform="translate(715,820)"><g id="s2k">${clockSVG('s2c', 0, 0, 230)}</g></g>` + stand('s2m', MO, 215, feet(.8), .8),
  html: LBL('c3', '11 AM · <span class="hl">HALDI</span> 💛', 'c3+1.32', 340, 60) + LBL('c3+1.32', '4 PM · <span class="hl">SAGAI</span> 💍', 'c3+2.47', 340, 60) + LBL('c3+2.47', '8 PM · <span class="hl">RECEPTION</span> ✨', '', 340, 58),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    tf($('s2r'), 540, 880, 1, t * 6); const a = T('c3'), h = lerp(lerp(11, 16, P(t, a + 1.2, .35, E.io)), 20, P(t, a + 2.35, .35, E.io)); clockTo('s2c', h); const j = A3.map(x => t - a - x).filter(x => x > 0 && x < .3)[0]; tf($('s2k'), 0, 0, 1 + (j ? Math.sin(j / .3 * Math.PI) * .07 : 0));
    life('s2m', t, { mouth: talkMouth(t, t < T('c4') - .3), brows: 'worry', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 5 });
  }
});

// ================= S3 three places, three looks, no time to go home ⏰ =================
addScene('c4', 'c6', {
  svg: BG('s3r', '#DDEBF2', '#BFD8E4') + `<g transform="translate(540,625)">${routeMapSVG('s3p', [['💛', 'Haldi'], ['💍', 'Sagai'], ['✨', 'Reception']])}</g>` + stand('s3a', MY, 200, feet(.45), .45) + stand('s3b', MP, 540, feet(.45), .45) + stand('s3c', MW, 880, feet(.45), .45),
  html: LBL('c4', '3 JAGAH, <span class="hl">3 LOOK</span> 😵', 'c5', 335, 56) + LBL('c5', 'Ghar jaane ka <span class="hl">TIME</span> nahi ⏰', '', 335, 54),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) { tf($('s3r'), 540, 880, 1, t * 6); routeCar('s3p', clamp((t - T('c4')) / 3.4)); ['s3a', 's3b', 's3c'].forEach((k, i) => { op($(k + 'w'), P(t, T('c4') + .1 + i * .35, .2)); life(k, t, { mouth: t > T('c5') ? 'worry' : 'smile', brows: t > T('c5') ? 'worry' : 'up', look: [0, -.3], tilt: Math.sin(t * 4 + i) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 + i }); }); }
});

// ================= S4 comments: ek din mein 3 function? 👇 =================
addScene('c6', 'c7', {
  svg: BG('s4r', '#FCE9C8', '#EFCB8B') + stand('s4m', MO, 200, feet(.7) - 60, .7) + `<g transform="translate(560,0)">${commentChipsSVG('s4c', ['Haan 😭', '4 bhi 🙈', 'Ek mein hi thak jaati 😂'])}</g>`,
  html: LBL('c6', 'Ek din mein <span class="hl">3 FUNCTION?</span> 👇', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s4r'), 540, 880, 1, t * 6); commentChips('s4c', 3, t, T('c6') + .3, .6, -60, 1080); life('s4m', t, { mouth: talkMouth(t, t < T('c7') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 5 }); }
});

// ================= S5 the app "? ? ?": three looks on rent ✓✓✓ =================
addScene('c7', 'c9', {
  svg: HOME('s5h') + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s5p', 0, 0, 560, 1000, wornRowsScreen('s5a', ROWS))}</g>` + stand('s5m', MO, 215, feet(.8), .8),
  html: LBL('c7', 'Ek <span class="hl">APP</span> pe… 📲', 'c8+1.2', 325, 56) + LBL('c8+1.2', '<span class="hl">3 LOOKS</span> ✅', '', 325, 62),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { wornGridPose('s5a', 3); [0, 1, 2].forEach(i => { popIn('s5a-r' + i, t, T('c7') + .4 + i * .35); popIn('s5a-b' + i, t, T('c8') + [0, .57, 1.2][i]); }); life('s5m', t, { mouth: talkMouth(t, t < T('c9') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 5 }); }
});

// ================= S6 the plan: the car is the dressing room 🚗😂 =================
addScene('c9', 'c10', {
  svg: streetBG('s6b') + CAR('s6c', 705, .98) + stand('s6m', MO, 185, feet(.8), .8),
  html: LBL('c9', 'Plan? 😏', 'c9+0.8', 340, 60) + LBL('c9+0.8', '<span class="hl">CAR</span> = dressing room 🚗😂', '', 340, 54),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1320,
  upd(t) { carCurtain('s6c', 1 - P(t, T('c9') + .7, .5, E.out)); life('s6m', t, { mouth: talkMouth(t, t < T('c10') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 5, R: PT, hR: 'open', L: DOWN, seed: 5 }); }
});

// ================= S7 fast montage: Haldi → car → Sagai → car → Reception =================
const LOOK = (k, from, to, theme, look, pill) => addScene(from, to, {
  svg: weddingThemeBG(k + 'b', theme) + stand(k + 'm', look, 540, feet(.87), .87) + sparks([[200, 640], [880, 640], [230, 980], [860, 980]], from) + flash(k + 'f'),
  html: LBL(from, pill, '', 325, 60), noWm: true, cam: [1.02, 1.06], fy: 860, capY: 1320,
  upd(t) { flashAt(k + 'f', t, T(from), .8); life(k + 'm', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 7) * 6, L: UP, hL: 'open', R: CLASP, hR: 'open', seed: 5 }); }
});
const CHANGE = (k, from, to, e) => addScene(from, to, {
  svg: streetBG(k + 'b') + CAR(k + 'c', 540, 1.3) + e.map((x, i) => EMO(k + 'e' + i, [180, 330, 520][i], 0, x, 84)).join(''),
  html: LBL(from, '🚗 <span class="hl">CHANGE!</span> 😂', '', 325, 62), noWm: true, cam: [1.02, 1.05], fy: 900, capY: 1320,
  upd(t) {
    const q = t - T(from); carCurtain(k + 'c', 1); tf($(k + 'cw'), Math.sin(t * 46) * 6, -Math.abs(Math.sin(t * 24)) * 9, 1, Math.sin(t * 38) * .8);
    e.forEach((_, i) => { const u = clamp((q - i * .1) / .7); op($(k + 'e' + i), u > 0 ? 1 : 0); tf($(k + 'e' + i), (i - 1) * 40 * u, 700 - Math.sin(u * Math.PI * .75) * 190, 1, u * 200 * (i - 1)); });
  }
});
LOOK('s7a', 'c10', 'c10+0.65', 'marigold', MY, '11 AM · <span class="hl">HALDI</span> 💛');
CHANGE('s7b', 'c10+0.65', 'c10+1.47', ['👡', '💄', '💛']);
LOOK('s7c', 'c10+1.47', 'c10+2.15', 'pink', MP, '4 PM · <span class="hl">SAGAI</span> 💍');
CHANGE('s7d', 'c10+2.15', 'c10+2.96', ['👠', '💍', '💗']);
LOOK('s7e', 'c10+2.96', 'c11', 'blue', MW, '8 PM · <span class="hl">RECEPTION</span> ✨');

// ================= S8 reception: "Tu din bhar kaise itni FRESH hai? 😍" =================
addScene('c11', 'c12', {
  svg: weddingThemeBG('s8b', 'blue') + stand('s8a', RELATIVES_G[0], 180, feet(.76), .76) + stand('s8c', RELATIVES_G[1], 900, feet(.76), .76) + stand('s8m', MW, 540, feet(.84), .84) + sparks([[380, 600], [700, 600]], 'c11+1.4'),
  html: BUB(540, 335, 'c11+1.3', 'Din bhar kaise itni <b>FRESH?</b> 😍', 54),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) {
    const s = t > T('c11') + 1.3; life('s8a', t, { mouth: talkMouth(t, s && t < T('c12') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 12 }); life('s8c', t, { mouth: s ? 'grin' : 'o', brows: 'up', look: [-.8, 0], tilt: -5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 14 });
    life('s8m', t, { mouth: s ? 'grin' : 'smile', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 5, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S9 Monday, office: Disha has three once-worn outfits too 😅 =================
addScene('c12', 'c13', {
  svg: officeBG('s9b') + stand('s9m', MO, 260, feet(.84), .84) + stand('s9d', DI, 790, feet(.84), .84) + EMO('s9e', 960, 590, '😅', 80),
  html: LBL('c12', '<span class="hl">MONDAY</span> · office 💻', 'c12+1.6', 335, 56) + BUB(540, 335, 'c12+1.6', 'Mere paas bhi <b>3</b> outfits hain… 😅', 50, 'c12+3.65') + BUB(540, 335, 'c12+3.65', 'Sab <b>1-1 BAAR</b> pehne! 😅', 58),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1262,
  upd(t) {
    const s = t > T('c12') + 1.6; popIn('s9e', t, T('c12') + 3.7); life('s9d', t, { mouth: talkMouth(t, s && t < T('c13') - .3), brows: s ? 'worry' : 'up', look: [-.7, 0], tilt: Math.sin(t * 4) * 5, L: s ? PT : DOWN, hL: 'open', R: DOWN, hR: 'open', seed: 33 });
    life('s9m', t, { mouth: s ? 'smile' : talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 3) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S10 Disha lists all three: Listed ✓✓✓ =================
addScene('c13', 'c14', {
  svg: BG('s10r', '#E9E3F7', '#CDC0EA') + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s10p', 0, 0, 560, 1000, wornRowsScreen('s10a', DROWS, 'Disha ke looks 👗', 'Listed ✓'))}</g>` + stand('s10d', DI, 215, feet(.8), .8),
  html: LBL('c13', 'Disha ke bhi <span class="hl">LISTED</span> ✓ 😎', '', 325, 54),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { tf($('s10r'), 540, 880, 1, t * 6); wornGridPose('s10a', 3); [0, 1, 2].forEach(i => { popIn('s10a-r' + i, t, T('c13') + .1 + i * .15); popIn('s10a-b' + i, t, T('c13') + .8 + i * .3); }); life('s10d', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: PT, hR: 'point', L: DOWN, seed: 33 }); }
});

// ================= S11 Mummy: "1 din, 3 function, ZERO tension. Wah! 😄" =================
addScene('c14', 'c15', {
  svg: HOME('s11h') + stand('s11u', MU, 330, feet(.86), .86) + stand('s11m', MO, 765, feet(.82), .82) + EMO('s11e', 555, 570, '👏', 80),
  html: BUB(540, 335, 'c14+0.9', '<b>1</b> din · <b>3</b> function 😄', 58, 'c14+2.4') + BUB(540, 335, 'c14+2.4', '<b>ZERO</b> tension. Wah! 😄', 60),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { popIn('s11e', t, T('c14') + 3.4); life('s11u', t, { mouth: talkMouth(t, t > T('c14') + .8 && t < T('c15') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: CLASP, hL: 'open', seed: 41 }); life('s11m', t, { mouth: t > T('c14') + 2.4 ? 'big' : 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 5) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 }); }
});

// ================= S12 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, wornRowsScreen('s12a', ROWS))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.8') + flash('s12fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.8') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.8">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 3; i++) { op($('s12a-r' + i), 1); op($('s12a-b' + i), 1); } },
  upd(t) { wornGridPose('s12a', 3); tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c15') + .8, .25)); flashAt('s12fl', t, T('c15') + .8, .6); }
});

// ================= S13 end card: Disha, Meera, Mummy; comment box types RENT =================
addScene('c16', 9999, {
  svg: BG('s13r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s13d', DISHA_TF_WORN[1], 215, feet(.7), .7) + stand('s13m', MW, 540, feet(.7), .7) + stand('s13u', dress(MU, LEH_LOOK_DB(ORANGE_LEH, C.gold)), 865, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c16', 'Outfit chahiye ya <span class="hl">RENT</span> pe dena hai? 💃', '', 320, 44) + `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 880, 1, t * 6); const c = { L: CLASP, hL: 'open', R: CLASP, hR: 'open', brows: 'up' };
    life('s13d', t, Object.assign({ mouth: 'grin', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, seed: 33 }, c)); life('s13m', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 5 }, c)); life('s13u', t, Object.assign({ mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, seed: 41 }, c));
    commentType('s13cb', t, T('c16') + 1.6, 'RENT', 700, 7);
  }
});

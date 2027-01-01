// ===== Sunday ko 3 functions, chhutti ek din 😩 (female: Meera, one voice) =====
// Meera (MEERA_TF .office / .haldi / .sagai / .recep), Disha (DISHA_OR, DISHA_TF_WORN), Mummy (MUMMY_SC), relatives (RELATIVES_G).
// No rupee amounts. App = "? ? ?" until the reveal (c18). Round 1: no car; a rental shop near each venue, she changes in its trial room.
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
const clockTo = (id, h) => { tf($(id + '-h'), 0, 0, 1, h * 30); tf($(id + '-m'), 0, 0, 1, h * 360); };

// ================= S1 hook: one Sunday, three functions; Meera holds her head 😩 =================
addScene(0, 'c3', {
  svg: HOME('s1h') + `<g transform="translate(715,825) scale(.95)">${dayPlannerSVG('s1p', 'SUNDAY', EV)}</g>` + stand('s1m', MO, 215, feet(.8), .8) + EMO('s1e', 385, 560, '😩', 80),
  html: `<div class="title" style="top:338px;font-size:54px" data-t="-1">Sunday ko <span class="g">3 FUNCTIONS…</span><br>chhutti <span class="g">EK</span> din 😩</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) { [-.4, .5, 1.1].forEach((a, i) => popIn('s1p-e' + i, t, a)); popIn('s1e', t, 2.2); const g = t > 2.1; life('s1m', t, { mouth: talkMouth(t, true), brows: 'worry', look: [.7, 0], tilt: Math.sin(t * 3) * 5, R: HEAD, hR: 'open', L: HEAD, hL: 'open', seed: 5 }); }
});

// ================= S2 the clock jumps 11 → 4 → 8 =================
const A3 = [0, 1.13, 2.4];
addScene('c3', 'c4', {
  svg: BG('s2r', '#FBF1DC', '#F1E0BC') + `<g transform="translate(715,820)"><g id="s2k">${clockSVG('s2c', 0, 0, 230)}</g></g>` + stand('s2m', MO, 215, feet(.8), .8),
  html: LBL('c3', '11 AM · <span class="hl">HALDI</span> 💛', 'c3+1.13', 340, 60) + LBL('c3+1.13', '4 PM · <span class="hl">SAGAI</span> 💍', 'c3+2.4', 340, 60) + LBL('c3+2.4', '8 PM · <span class="hl">RECEPTION</span> ✨', '', 340, 58),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    tf($('s2r'), 540, 880, 1, t * 6); const a = T('c3'), h = lerp(lerp(11, 16, P(t, a + 1.0, .35, E.io)), 20, P(t, a + 2.25, .35, E.io)); clockTo('s2c', h); const j = A3.map(x => t - a - x).filter(x => x > 0 && x < .3)[0]; tf($('s2k'), 0, 0, 1 + (j ? Math.sin(j / .3 * Math.PI) * .07 : 0));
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

// ================= S5 the app "? ? ?": a rental shop near every venue 🛍️ =================
addScene('c7', 'c9', {
  svg: HOME('s5h') + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s5p', 0, 0, 560, 1000, venueShopsScreen('s5a', [['💛', 'Haldi'], ['💍', 'Sagai'], ['✨', 'Reception']]))}</g>` + stand('s5m', MO, 215, feet(.8), .8),
  html: LBL('c7', 'Ek <span class="hl">APP</span> pe dekha… 👀', 'c8+0.3', 325, 56) + LBL('c8+0.3', 'Har venue ke paas <span class="hl">SHOP!</span> 😍', '', 325, 56),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { const s = t > T('c8') + .3; [0, 1, 2].forEach(i => popIn('s5a-s' + i, t, T('c8') + .3 + i * .45)); life('s5m', t, { mouth: talkMouth(t, t < T('c9') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 5 }); }
});

// ================= S6 three shops: the trial-room curtain opens on a new look each time =================
const SHOP = (k, from, to, look, col, dark, pill, e, o) => addScene(from, to, {
  svg: rentalShopBG(k + 'b', Object.assign({ noMirror: true, sign: 'RENTAL SHOP', signY: 455, rackAX: 170, rackBX: 910, rackY: 640 }, o)) + trialBackSVG(540, 545, 470) + stand(k + 'm', look, 540, feet(.74), .74) + trialFrontSVG(k + 'c', 540, 545, 470, col, dark) + EMO(k + 'e', 850, 560, e, 90) + sparks([[250, 590], [830, 1000], [250, 1010]], from + '+0.9') + flash(k + 'f'),
  html: LBL(from, pill, '', 308, 56), noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) {
    const q = t - T(from), k1 = E.out(clamp((q - .6) / .4)); flashAt(k + 'f', t, T(from), .7); trialOpen(k + 'c', 540, 470, k1 - (q < .6 ? Math.abs(Math.sin(q * 16)) * .05 : 0)); popIn(k + 'e', t, T(from) + .95);
    life(k + 'm', t, { mouth: q > .8 ? 'grin' : 'smile', brows: 'up', look: [0, 0], tilt: Math.sin(t * 5) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});
SHOP('s6a', 'c9', 'c10', MY, '#E0892B', '#A85E12', '<span class="hl">HALDI</span> ke paas wali 💛', '💛', {});
SHOP('s6b', 'c10', 'c11', MP, '#2E9C93', '#1B6A63', '<span class="hl">SAGAI</span> ke paas wali 💍', '💗', { rackA: RACK_B, rackB: RACK_A });
SHOP('s6c', 'c11', 'c12', MW, '#3F5FA8', '#28407A', '<span class="hl">RECEPTION</span> ke paas wali ✨', '😍', {});

// ================= S7 three shops, three looks: changed in the shop, straight to the function =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#CFE6EE"/><rect y="${FLOOR - 10}" width="${W}" height="${H}" fill="#C9B79C" stroke="${OL}" stroke-width="5"/>` +
    [['#F2D27A', '#C0262D'], ['#F3B6C8', '#2E9C93'], ['#C9B6E4', '#7A1F3D']].map(([wall, awn], i) => `<g transform="translate(${190 + i * 350},${FLOOR}) scale(.72)">${shopFrontSVG('RENTAL SHOP', { wall, awn })}</g>`).join('') + [MY, MP, MW].map((o, i) => stand('s7' + i, o, 190 + i * 350, feet(.5) + 15, .5)).join(''),
  html: LBL('c12', 'Har baar <span class="hl">SHOP</span> mein change 🛍️', '', 340, 54),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1320,
  upd(t) { [0, 1, 2].forEach(i => { op($('s7' + i + 'w'), P(t, T('c12') + .1 + i * .35, .2)); life('s7' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 5 + i) * 4, L: DOWN, R: i === 1 ? CLASP : UP, hR: 'open', seed: 5 + i }); }); }
});
addScene('c13', 'c14', {
  svg: weddingThemeBG('s7xb', 'blue') + stand('s7xm', MW, 540, feet(.87), .87) + sparks([[200, 640], [880, 640], [230, 980], [860, 980]], 'c13') + flash('s7xf'),
  html: LBL('c13', 'Seedha <span class="hl">FUNCTION</span> mein! 🎉', '', 325, 60), noWm: true, cam: [1.02, 1.06], fy: 860, capY: 1320,
  upd(t) { flashAt('s7xf', t, T('c13'), .8); life('s7xm', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 7) * 5, L: UP, hL: 'open', R: CLASP, hR: 'open', seed: 5 }); }
});

// ================= S8 reception: "Tu din bhar kaise itni FRESH hai? 😍" =================
addScene('c14', 'c15', {
  svg: weddingThemeBG('s8b', 'blue') + stand('s8a', RELATIVES_G[0], 180, feet(.76), .76) + stand('s8c', RELATIVES_G[1], 900, feet(.76), .76) + stand('s8m', MW, 540, feet(.84), .84) + sparks([[380, 600], [700, 600]], 'c14+1.4'),
  html: BUB(540, 335, 'c14+1.3', 'Din bhar kaise itni <b>FRESH?</b> 😍', 54),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) {
    const s = t > T('c14') + 1.3; life('s8a', t, { mouth: talkMouth(t, s && t < T('c15') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 12 }); life('s8c', t, { mouth: s ? 'grin' : 'o', brows: 'up', look: [-.8, 0], tilt: -5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 14 });
    life('s8m', t, { mouth: s ? 'grin' : 'smile', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 5, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S9 Monday, office: Disha has three once-worn outfits too 😅 =================
addScene('c15', 'c16', {
  svg: officeBG('s9b') + stand('s9m', MO, 260, feet(.84), .84) + stand('s9d', DI, 790, feet(.84), .84) + EMO('s9e', 960, 590, '😅', 80),
  html: LBL('c15', '<span class="hl">MONDAY</span> · office 💻', 'c15+1.6', 335, 56) + BUB(540, 335, 'c15+1.6', 'Mere paas bhi <b>3</b> outfits hain… 😅', 50, 'c15+3.65') + BUB(540, 335, 'c15+3.65', 'Sab <b>1-1 BAAR</b> pehne! 😅', 58),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1262,
  upd(t) {
    const s = t > T('c15') + 1.6; popIn('s9e', t, T('c15') + 3.7); life('s9d', t, { mouth: talkMouth(t, s && t < T('c16') - .3), brows: s ? 'worry' : 'up', look: [-.7, 0], tilt: Math.sin(t * 4) * 5, L: s ? PT : DOWN, hL: 'open', R: DOWN, hR: 'open', seed: 33 });
    life('s9m', t, { mouth: s ? 'smile' : talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 3) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S10 Disha lists all three: Listed ✓✓✓ =================
addScene('c16', 'c17', {
  svg: BG('s10r', '#E9E3F7', '#CDC0EA') + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s10p', 0, 0, 560, 1000, wornRowsScreen('s10a', DROWS, 'Disha ke looks 👗', 'Listed ✓'))}</g>` + stand('s10d', DI, 215, feet(.8), .8),
  html: LBL('c16', 'Disha ke bhi <span class="hl">LISTED</span> ✓ 😎', '', 325, 54),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { tf($('s10r'), 540, 880, 1, t * 6); wornGridPose('s10a', 3); [0, 1, 2].forEach(i => { popIn('s10a-r' + i, t, T('c16') + .1 + i * .15); popIn('s10a-b' + i, t, T('c16') + .8 + i * .3); }); life('s10d', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: PT, hR: 'point', L: DOWN, seed: 33 }); }
});

// ================= S11 Mummy: "1 din, 3 function, ZERO tension. Wah! 😄" =================
addScene('c17', 'c18', {
  svg: HOME('s11h') + stand('s11u', MU, 330, feet(.86), .86) + stand('s11m', MO, 765, feet(.82), .82) + EMO('s11e', 555, 570, '👏', 80),
  html: BUB(540, 335, 'c17+0.9', '<b>1</b> din · <b>3</b> function 😄', 58, 'c17+2.2') + BUB(540, 335, 'c17+2.2', '<b>ZERO</b> tension. Wah! 😄', 60),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { popIn('s11e', t, T('c17') + 3.5); life('s11u', t, { mouth: talkMouth(t, t > T('c17') + .8 && t < T('c18') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: CLASP, hL: 'open', seed: 41 }); life('s11m', t, { mouth: t > T('c17') + 2.2 ? 'big' : 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 5) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 }); }
});

// ================= S12 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c18', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, wornRowsScreen('s12a', ROWS))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c18+0.95') + flash('s12fl'),
  html: LBL('c18', 'Woh <span class="hl">app</span>? 🤔', 'c18+0.95') + `<div class="title" style="top:340px;font-size:88px" data-t="c18+0.95">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 3; i++) { op($('s12a-r' + i), 1); op($('s12a-b' + i), 1); } },
  upd(t) { wornGridPose('s12a', 3); tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c18') + .95, .25)); flashAt('s12fl', t, T('c18') + .95, .6); }
});

// ================= S13 end card: Disha, Meera, Mummy; comment box types RENT =================
addScene('c19', 9999, {
  svg: BG('s13r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s13d', DISHA_TF_WORN[1], 215, feet(.7), .7) + stand('s13m', MW, 540, feet(.7), .7) + stand('s13u', dress(MU, LEH_LOOK_DB(ORANGE_LEH, C.gold)), 865, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c19+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c19', 'Outfit chahiye ya <span class="hl">RENT</span> pe dena hai? 💃', '', 320, 44) + `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 880, 1, t * 6); const c = { L: CLASP, hL: 'open', R: CLASP, hR: 'open', brows: 'up' };
    life('s13d', t, Object.assign({ mouth: 'grin', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, seed: 33 }, c)); life('s13m', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 5 }, c)); life('s13u', t, Object.assign({ mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, seed: 41 }, c));
    commentType('s13cb', t, T('c19') + 2, 'RENT', 700, 7);
  }
});

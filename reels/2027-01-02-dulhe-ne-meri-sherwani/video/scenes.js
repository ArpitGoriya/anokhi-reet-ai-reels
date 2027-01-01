// ===== Dulhe ne meri sherwani pehni thi 😳 (male: Yash, one voice) =====
// Yash (YASH_DU), Rohan the groom (ROHAN_DU, red safa), friend with the mic (DOST_DU), Yash's brother (BHAI_DU), Mummy (MUMMY_LT).
// No amounts except "plans ₹49 se shuru". App = "? ? ?" until the reveal (c15).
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
const YA = YASH_DU, RO = ROHAN_DU, FR = DOST_DU, MU = MUMMY_LT, MCL = { L: CLASP, hL: 'open', R: CLASP, hR: 'open' };
const ROWS = [[YA.sher, '#CFE6F2', 'Sherwani 🤵'], [YA.navy, '#FBE3C0', 'Kurta set 💙']];
const SH = 100, up = sc => feet(sc) - SH - 22; // feet on the stage
const HI_W = t => [128, 52 + Math.sin(t * 9) * 16];

// ================= S1 hook: the groom on stage is in MY sherwani 😳 =================
addScene(0, 'c2', {
  svg: flowerStageBG('s1b', 760, 580, SH) + stand('s1r', RO, 655, up(.72), .72) + stand('s1d', DULHAN_BF, 890, up(.68), .68) + stand('s1y', YA.kurta, 190, feet(.82), .82) + EMO('s1e', 352, 575, '😳', 84) + sparks([[590, 760], [735, 790], [655, 920]], '1.2'),
  html: `<div class="title" style="top:326px;font-size:56px" data-t="-1"><span class="g">DULHE</span> ne <span class="g">MERI</span><br>sherwani pehni thi 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { flowerStageLights('s1b', t); popIn('s1e', t, 2.5); const o = t > 2.3; life('s1y', t, { mouth: o ? 'big' : talkMouth(t, true), brows: 'up', look: [.9, 0], tilt: o ? Math.sin(t * 20) * 1.5 - 4 : 0, R: o ? [70, 8] : DOWN, hR: o ? 'point' : 'open', L: o ? [60, 118] : DOWN, hL: 'open', seed: 31 }); life('s1r', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 3) * 4, L: HI_W(t), hL: 'open', R: DOWN, hR: 'open', seed: 11 }); life('s1d', t, Object.assign({ mouth: 'smile', look: [-.3, 0], tilt: 3, seed: 5 }, MCL)); }
});

// ================= S2 he has no idea 👀 =================
addScene('c2', 'c3', {
  svg: BG('s2r', '#F8DCE4', '#EDB7C6') + stand('s2o', RO, 650, feet(.86), .86) + stand('s2y', YA.kurta, 180, feet(.72), .72) + EMO('s2e', 400, 600, '😇', 90),
  html: LBL('c2', 'Use pata bhi <span class="hl">NAHI</span> tha! 👀', '', 325, 60),
  noWm: true, cam: [1, 1.06], fy: 880, capY: 1320,
  upd(t) { tf($('s2r'), 540, 880, 1, t * 6); popIn('s2e', t, T('c2') + .4); life('s2o', t, { mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 5) * 6, R: HI_W(t), hR: 'open', L: [70, -120], hL: 'fist', seed: 11 }); life('s2y', t, { mouth: 'o', brows: 'worry', look: [.9, 0], tilt: 4, L: DOWN, R: DOWN, seed: 31 }); }
});

// ================= S3 two years ago, his brother's wedding: worn once =================
addScene('c3', 'c4', {
  svg: functionBG('shaadi', 's3b') + stand('s3y', YA.sher, 345, feet(.9), .9) + stand('s3g', BHAI_DU, 765, feet(.84), .84) + sparks([[190, 760], [500, 720], [345, 960]], 'c3+1.2') + flash('s3x'),
  html: LBL('c3', '<span class="hl">2 SAAL</span> pehle… ⏪', 'c3+1.04', 325, 64) + LBL('c3+1.04', 'Bhai ki shaadi, <span class="hl">NAYI</span> sherwani ✨', 'c3+2.77', 325, 52) + LBL('c3+2.77', 'Bas <span class="hl">1 BAAR</span> pehni! 😅', '', 325, 64),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { flashAt('s3x', t, T('c3'), .8); life('s3y', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 5) * 5, L: [70, -120], hL: 'fist', R: [118, 42 + Math.sin(t * 8) * 10], hR: 'open', seed: 31 }); life('s3g', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], tilt: Math.sin(t * 5 + 1) * 5, L: [110, 40 + Math.sin(t * 8 + 2) * 12], hL: 'open', R: DOWN, hR: 'open', seed: 21 }); }
});

// ================= S4 Mummy: "RENT pe daal de" 😌 =================
addScene('c4', 'c5', {
  svg: HOME('s4h', { noPlant: true }) + stand('s4m', MU, 235, feet(.86), .86) + stand('s4y', YA.home, 850, feet(.88), .88) + G('s4s', sherwaniHangerSVG('s4sh', '#F6EBD0', '#D9C496', .9, false)),
  html: LBL('c4', 'Phir <span class="hl">MUMMY</span> boli… 💡', 'c4+0.77', 325, 60) + BUB(540, 325, 'c4+0.77', '<b>RENT</b> pe daal de! 😌', 64),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) { life('s4m', t, { mouth: talkMouth(t, t > T('c4') + .6 && t < T('c5') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: [46, 105], hR: 'point', L: DOWN, hL: 'open', seed: 41 }); const h = life('s4y', t, { mouth: 'o', brows: 'up', look: [-.8, 0], tilt: 4, L: [70, 0], hL: 'fist', R: DOWN, seed: 31 }); atHand('s4s', 's4y', h.hl, -6, 4, Math.sin(t * 2.4) * 3); }
});

// ================= S5 the app "? ? ?": his own photo, listed =================
addScene('c5', 'c6', {
  svg: BG('s5r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,845) scale(.76)">${phoneSVG('s5p', 0, 0, 560, 1000, wornRowsScreen('s5a', ROWS, 'Mere outfits 🤵', 'Listed ✓'))}</g>` + stand('s5y', YA.home, 205, feet(.86), .86),
  html: LBL('c5', 'Ek app pe <span class="hl">LIST</span> kar di! 📸', '', 325, 58), noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  upd(t) { tf($('s5r'), 690, 860, 1, t * 5); wornGridPose('s5a', 2); [0, 1].forEach(i => { popIn('s5a-r' + i, t, T('c5') + .1 + i * .35); popIn('s5a-b' + i, t, T('c5') + .6 + i * .3); }); life('s5y', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 31 }); }
});

// ================= S6 his biggest day, in MY sherwani: the gold buttons shine 🤵 =================
addScene('c6', 'c7', {
  svg: flowerStageBG('s6b', 540, 700, SH) + `<circle cx="540" cy="800" r="430" fill="url(#glow)" opacity=".7"/>` + stand('s6r', RO, 540, up(.76), .76) + sparks([[500, 800], [580, 850], [500, 930], [350, 640], [730, 640], [330, 960], [750, 960]], 'c6+0.9'),
  html: LBL('c6', 'Dost ka <span class="hl">SABSE BADA</span> din… 🥹', 'c6+2.77', 325, 54) + LBL('c6+2.77', '<span class="hl">MERI</span> sherwani mein! 🤵', '', 325, 60),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1330,
  upd(t) { flowerStageLights('s6b', t); life('s6r', t, { mouth: 'grin', brows: 'up', look: [Math.sin(t * 1.6) * .5, 0], tilt: Math.sin(t * 2.6) * 5, L: [70, -120], hL: 'fist', R: t > T('c6') + 2.6 ? HI_W(t) : [70, -120], hR: t > T('c6') + 2.6 ? 'open' : 'fist', seed: 11 }); }
});

// ================= S7 comments: aisa SHOCK laga hai? 👇 =================
addScene('c7', 'c8', {
  svg: BG('s7r', '#DCE9F7', '#B5CDE8') + stand('s7y', YA.kurta, 205, feet(.74) - 60, .74) + `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Haan 😂', 'Isse bada nahi 🤯', 'Ab hoga 😎'])}</g>`,
  html: LBL('c7', 'Dost ki shaadi mein aisa <span class="hl">SHOCK?</span> 👇', '', 340, 48), noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s7r'), 540, 880, 1, t * 6); commentChips('s7c', 3, t, T('c7') + .2, .5, -60, 1080); life('s7y', t, { mouth: talkMouth(t, t < T('c8') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 31 }); }
});

// ================= S8 on stage: "kaisi lag rahi hai? ONLINE rent pe li!" 😎 =================
addScene('c8', 'c10', {
  svg: flowerStageBG('s8b', 560, 940, SH) + stand('s8r', RO, 740, up(.76), .76) + G('s8w', stand('s8y', YA.kurta, 320, up(.78), .78)) + sparks([[640, 760], [840, 780], [740, 900]], 'c9+0.5'),
  html: LBL('c8', 'Main <span class="hl">STAGE</span> pe gaya… 🚶', 'c8+1.75', 325, 58) + BUB(540, 325, 'c8+1.75', 'Bhai, <b>KAISI</b> lag rahi hai? 😎', 56, 'c9+1.29') + BUB(540, 325, 'c9+1.29', '<b>ONLINE</b> rent pe li! 📱', 64),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1320,
  upd(t) { flowerStageLights('s8b', t); const k = E.out(clamp((t - T('c8')) / .9)); tf($('s8w'), lerp(-420, 0, k), -Math.abs(Math.sin(t * 11)) * 16 * (1 - k)); const s = t > T('c9'); life('s8r', t, { mouth: s ? talkMouth(t, t < T('c10') - .3) : 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 4) * 5, L: s ? [66, 30] : HI_W(t), hL: 'open', R: [70, -120], hR: 'fist', seed: 11 }); life('s8y', t, { mouth: s ? 'smirk' : talkMouth(t, true), brows: s ? 'up' : 'norm', look: [.8, 0], tilt: 4, L: DOWN, R: DOWN, hR: 'open', seed: 31 }); }
});

// ================= S10 the whisper: "Bhai… wo MERI hai" 🤫 =================
addScene('c10', 'c11', {
  svg: flowerStageBG('s10b', 560, 940, SH) + stand('s10r', RO, 745, up(.77), .77) + stand('s10y', YA.kurta, 400, up(.79), .79),
  html: LBL('c10', 'Maine <span class="hl">KAAN</span> mein bola… 🤫', 'c10+1.3', 325, 56) + BUB(540, 325, 'c10+1.3', 'Bhai… wo <b>MERI</b> hai! 🤫', 66),
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1330,
  upd(t) { flowerStageLights('s10b', t); const s = t > T('c10') + 1.95; life('s10y', t, { mouth: talkMouth(t, t < T('c11') - .3), brows: 'up', look: [.9, 0], tilt: 10, lean: 4, R: [62, 122], hR: 'open', L: DOWN, seed: 31 }); life('s10r', t, { mouth: s ? 'o' : 'smile', brows: s ? 'up' : 'norm', look: [-.9, 0], tilt: -6, L: DOWN, R: DOWN, seed: 11 }); }
});

// ================= S11 Rohan freezes… then laughs out loud 😂 =================
addScene('c11', 'c13', {
  svg: flowerStageBG('s11b', 560, 940, SH) + stand('s11r', RO, 690, up(.77), .77) + stand('s11y', YA.kurta, 310, up(.78), .78) + EMO('s11e', 940, 620, '😂', 110) + EMO('s11f', 145, 470, '😂', 80) + flash('s11x'),
  html: LBL('c11', 'Rohan <span class="hl">RUK</span> gaya… 😶', 'c11+1.17', 325, 62) + LBL('c11+1.17', 'Phir zor se <span class="hl">HASA!</span> 😂', 'c12', 325, 62) + BUB(540, 325, 'c12', 'Meri <b>SHAADI</b> mein bhi tu hi chhaa gaya?! 😂', 46),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1320,
  upd(t) { flowerStageLights('s11b', t); const q = t - T('c11'), L = q > 1.2, s = t > T('c12'); popIn('s11e', t, T('c11') + 1.4); popIn('s11f', t, T('c11') + 1.9); life('s11r', t, L ? { mouth: s ? talkMouth(t, t < T('c13') - .3) : 'big', brows: 'up', look: [-.6, 0], tilt: Math.sin(t * 11) * 8, lean: Math.sin(t * 11) * 2, L: s ? PT : [24, -60], hL: s ? 'point' : 'open', R: s ? DOWN : [24, -60], hR: 'open', seed: 11 } : { mouth: 'o', brows: 'up', look: [-.9, 0], tilt: 0, sway: 0, L: DOWN, R: DOWN, seed: 11 }); life('s11y', t, { mouth: L ? 'grin' : 'smirk', brows: 'up', look: [.8, 0], tilt: L ? Math.sin(t * 8) * 5 : 4, L: DOWN, hL: 'open', R: L ? UP : DOWN, hR: 'open', seed: 31 }); }
});

// ================= S13 the mic: "sherwani ka ASLI malik… YASH!" 🎤🎉 =================
addScene('c13', 'c15', {
  svg: flowerStageBG('s13b', 540, 1020, SH) + stand('s13r', RO, 880, up(.72), .72) + stand('s13y', YA.kurta, 580, up(.72), .72) + stand('s13f', FR, 265, up(.72), .72) + G('s13m', micSVG(.95)) + confettiSVG('s13c', 46) + flash('s13x'),
  html: LBL('c13', 'Doston ne <span class="hl">MIC</span> uthaya! 🎤', 'c14', 325, 60) + BUB(540, 325, 'c14', 'Sherwani ka <b>ASLI malik…</b> 🥁', 56, 'c14+2.37') + LBL('c14+2.37', '<span class="hl">YASH!</span> 🎉', '', 318, 78),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1320,
  upd(t) { flowerStageLights('s13b', t); const w = T('c14') + 2.37, y = t > w; confettiFall('s13c', t, w, 46); flashAt('s13x', t, w, .6); const h = life('s13f', t, { mouth: y ? 'big' : talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 5) * 5, L: [30, 122], hL: 'fist', R: PT, hR: 'open', seed: 51 }); atHand('s13m', 's13f', h.hl, 4, 20, 16); life('s13y', t, { mouth: y ? 'big' : 'worry', brows: 'up', look: [y ? 0 : -.7, 0], tilt: Math.sin(t * (y ? 8 : 3)) * 4, L: y ? [128, 40] : DOWN, hL: 'open', R: y ? [128, 40] : DOWN, hR: 'open', seed: 31 }); life('s13r', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 6) * 5, L: PT, hL: 'open', R: DOWN, hR: 'open', seed: 11 }); }
});

// ================= S15 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s15r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s15p', 0, 0, 560, 1000, wornRowsScreen('s15a', ROWS, 'Mere outfits 🤵', 'Listed ✓'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+.85') + flash('s15fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+.85') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+.85">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 2; i++) { op($('s15a-r' + i), 1); op($('s15a-b' + i), 1); } },
  upd(t) { wornGridPose('s15a', 2); tf($('s15r'), 540, 900, 1, t * 6); op($('s15a-real'), P(t, T('c15') + .85, .25)); flashAt('s15fl', t, T('c15') + .85, .6); }
});

// ================= S16 "Plans ₹49 se shuru" =================
addScene('c16', 'c18', {
  svg: BG('s16r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,860) scale(.76)">${phoneSVG('s16p', 0, 0, 560, 1000, wornRowsScreen('s16a', ROWS, 'Mere outfits 🤵', 'Listed ✓'))}</g>` + stand('s16k', YA.kurta, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="s16f" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c16', 'Bhai log, aap bhi <span class="hl">LIST</span> karo! 🤵', 'c17', 325, 54) + LBL('c17', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  init() { op($('s16a-real'), 1); for (let i = 0; i < 2; i++) { op($('s16a-r' + i), 1); op($('s16a-b' + i), 1); } },
  upd(t) { tf($('s16r'), 690, 860, 1, t * 5); wornGridPose('s16a', 2); popIn('s16f', t, T('c17') + .1); life('s16k', t, { mouth: talkMouth(t, t < T('c18') - .2), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 31 }); }
});

// ================= S18 end card: friend with the mic, Yash, Rohan; comment box types RENT =================
addScene('c18', 9999, {
  svg: BG('s18r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s18u', FR, 225, feet(.7), .7) + stand('s18k', YA.kurta, 540, feet(.7), .7) + stand('s18a', RO, 875, feet(.7), .7) + G('s18s', micSVG(.85)) + `<g transform="translate(540,470)"><g data-t="c18+0.1" data-k="pop">${commentBoxSVG('s18cb', 700)}</g></g>`,
  html: LBL('c18', 'Comment karo <span class="hl">RENT</span> 👇', 'c19', 320, 56) + LBL('c19', 'Ye reel apne <span class="hl">DOST</span> ko bhejo! 😂', '', 320, 54) + `<img id="s18wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s18wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s18r'), 540, 880, 1, t * 6); const c = Object.assign({ brows: 'up' }, MCL);
    const h = life('s18u', t, { brows: 'up', mouth: 'grin', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, L: [30, 122], hL: 'fist', R: DOWN, hR: 'open', seed: 51 }); atHand('s18s', 's18u', h.hl, 4, 20, 16); life('s18k', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 31 }, c)); life('s18a', t, { brows: 'up', mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, L: DOWN, hL: 'open', R: HI_W(t), hR: 'open', seed: 11 });
    commentType('s18cb', t, T('c18') + .5, 'RENT', 700, 7);
  }
});

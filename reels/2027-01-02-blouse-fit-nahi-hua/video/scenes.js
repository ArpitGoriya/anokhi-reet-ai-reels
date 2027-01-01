// ===== Shaadi se 1 din pehle BLOUSE fit nahi hua 😭 (female: Isha, one voice) =====
// Isha (ISHA_FT), Mummy (MUMMY_LT), relatives (GUESTS_BB). The darzi is only on the phone. App = "? ? ?" until the reveal (c10).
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
const HI_W = t => [128, 52 + Math.sin(t * 9) * 16], MCL = { L: CLASP, hL: 'open', R: CLASP, hR: 'open' };
const IS = ISHA_FT, MM = MUMMY_LT, GU = GUESTS_BB;
const ROOM = (id, x = 860) => homeBG(id, { noShelf: true, noClock: true, winX: x });
const PH = (id, sc = .15) => `<g transform="scale(${sc})">${phoneSVG(id, 0, 0, 560, 1000, callScreenSVG('Darzi ji', 'Calling…', '✂️'))}</g>`;
const noArms = id => { op($(id + '-armL'), 0); op($(id + '-armR'), 0); };

// ================= S1 hook: stuck in the blouse, Mummy pulling =================
addScene(0, 'c2', {
  svg: girlsBedroomBG('s1b', { noBed: true }) + `<g transform="translate(160,${FLOOR + 30}) scale(.95)">${standMirrorSVG('s1mi')}</g>` + `<g transform="translate(935,520) scale(.54)">${countdownClockSVG('s1c', 'Shaadi: KAL 😱', 120)}</g>` +
    G('s1w', stand('s1i', IS.home, 455, feet(.74), .74) + stuckBlouseAt('s1bl', IS.home, MAG_FT.c, MAG_FT.d, 455, feet(.74), .74)) + stand('s1m', MM, 712, feet(.74), .74),
  html: `<div class="title" style="top:318px;font-size:54px" data-t="-1"><span class="g">1 DIN</span> pehle BLOUSE<br>fit <span class="g">NAHI</span> hua 😭</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { const j = Math.sin(t * 9) * 2.6, pull = Math.sin(t * 4.5); tf($('s1w'), pull * 7, 0, 1, j, 455, 1190); tf($('s1c-m'), 0, 0, 1, t * 60); tf($('s1c-h'), 0, 0, 1, 210 + t * 5); tf($('s1bl'), 0, pull * 9); life('s1i', t, { mouth: t > 3.9 ? 'o' : talkMouth(t, true), brows: 'worry', look: [Math.sin(t * 3) * .8, 0], tilt: 0, sway: 0, L: DOWN, R: DOWN, seed: 9 }); noArms('s1i'); life('s1m', t, { mouth: 'flat', brows: 'worry', look: [-.8, -.5], tilt: -3 + pull * 2, lean: pull * 3, L: [154 + pull * 2, 10], hL: 'fist', R: [30, -60], hR: 'fist', seed: 21 }); }
});

// ================= S2 the darzi on the phone / S3 "KAL toh SHAADI hai!!" =================
addScene('c2', 'c3', {
  svg: BG('s2r', '#E4EEF8', '#BCD2EA', 690) + `<g transform="translate(725,850) scale(.74)">${phoneSVG('s2p', 0, 0, 560, 1000, callScreenSVG('Darzi ji', 'Calling… 00:12', '✂️'))}</g>` + stand('s2i', IS.home, 220, feet(.84), .84) + G('s2h', PH('s2q', .11)),
  html: LBL('c2', '<span class="hl">DARZI</span> ko phone kiya… 📞', 'c2+1.5', 325, 58) + BUB(540, 325, 'c2+1.5', '<b>KAL</b> dekhte hain 🙂', 72), noWm: true, cam: [1, 1.05], fy: 870, capY: 1320,
  upd(t) { tf($('s2r'), 690, 860, 1, t * 5); const k = t > T('c2') + 1.5; const h = life('s2i', t, { mouth: k ? 'flat' : talkMouth(t, true), brows: 'worry', look: [.7, 0], tilt: k ? 4 : Math.sin(t * 4) * 4, R: [62, 122], hR: 'fist', L: DOWN, hL: 'open', seed: 9 }); atHand('s2h', 's2i', h.hr, -4, -28, 8); }
});
addScene('c3', 'c4', {
  svg: BG('s3r', '#FAD3CF', '#EFA79F') + G('s3w', stand('s3i', IS.home, 540, feet(.87), .87)) + EMO('s3a', 215, 640, '😭', 130) + EMO('s3b', 870, 640, '⏰', 130) + flash('s3f'),
  html: BUB(540, 325, 'c3', '<b>KAL?!</b> 😳', 84, 'c3+0.58') + BUB(540, 325, 'c3+0.58', 'KAL toh <b>SHAADI</b> hai!! 😭', 66), noWm: true, cam: [1.02, 1.1], fy: 830, capY: 1330,
  upd(t) { const q = t - T('c3'); flashAt('s3f', t, T('c3'), .5); tf($('s3r'), 540, 880, 1, t * 14); tf($('s3w'), Math.sin(t * 34) * Math.max(1.5, 7 - q * 5), 0); popIn('s3a', t, T('c3') + .6); popIn('s3b', t, T('c3') + .8); life('s3i', t, { mouth: q < .5 ? 'o' : talkMouth(t, t < T('c4') - .3), brows: 'worry', look: [0, 0], tilt: Math.sin(t * 9) * 5, L: [60, 118], hL: 'open', R: [60, 118], hR: 'open', seed: 9 }); }
});

// ================= S4 Mummy: "pehle TRIAL le le!" 😤 =================
addScene('c4', 'c5', {
  svg: ROOM('s4b') + stand('s4i', IS.home, 285, feet(.86), .86) + stand('s4m', MM, 770, feet(.86), .86) + EMO('s4e', 525, 620, '😤', 96),
  html: LBL('c4', '<span class="hl">MUMMY</span> boli… 👀', 'c4+0.83', 325, 62) + BUB(540, 325, 'c4+0.83', 'Maine kaha tha, pehle <b>TRIAL</b> le le! 😤', 50), noWm: true, cam: [1, 1.06], fy: 870, capY: 1320,
  upd(t) { popIn('s4e', t, T('c4') + .9); life('s4m', t, { mouth: talkMouth(t, t < T('c5') - .3), brows: 'worry', look: [-.8, 0], tilt: Math.sin(t * 6) * 5, L: [100, -10 + Math.sin(t * 10) * 10], hL: 'point', R: [70, -120], hR: 'fist', seed: 21 }); life('s4i', t, Object.assign({ mouth: 'worry', brows: 'worry', look: [.5, .9], tilt: -8, seed: 9 }, MCL)); }
});

// ================= S5 comments =================
addScene('c5', 'c6', {
  svg: BG('s5r', '#FCE9C8', '#EFCB8B') + stand('s5n', IS.home, 200, feet(.72) - 60, .72) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Har baar 😭', 'Kal dekhte hain 😂', 'Kabhi time pe nahi 🙈'])}</g>`,
  html: LBL('c5', 'DARZI ne last minute <span class="hl">DHOKHA</span> diya? 👇', '', 340, 48), noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s5r'), 540, 880, 1, t * 6); commentChips('s5c', 3, t, T('c5') + .5, .65, -60, 1080); life('s5n', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 9 }); }
});

// ================= S6 night: the app =================
addScene('c6', 'c7', {
  svg: BG('s6r', '#2E3566', '#4A5290', 690) + [[90, 120], [330, 200], [560, 90], [800, 180], [1000, 110], [60, 460], [1010, 430]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FFF3C4"/>`).join('') + `<circle cx="170" cy="250" r="50" fill="#FFF3C4"/><circle cx="192" cy="236" r="44" fill="#2E3566"/>` +
    `<g transform="translate(720,845) scale(.78)">${phoneSVG('s6p', 0, 0, 560, 1000, rentListingScreen('s6a', IS.peach, '#DDEBF7', 'Peach Lehenga', 'Size M ✓', 'Trial: kal ✓'))}</g>` + stand('s6n', IS.home, 210, feet(.84), .84),
  html: LBL('c6', '<span class="hl">RAAT</span> ko ek app pe… 🌙', 'c6+1.78', 325, 62) + LBL('c6+1.78', '<span class="hl">PEACH</span> lehenga! 🧡', 'c6+3.06', 325, 64) + LBL('c6+3.06', '<span class="hl">MERE SIZE</span> ka! ✅', '', 325, 66), noWm: true, cam: [1, 1.05], fy: 870, capY: 1320,
  upd(t) { const q = t - T('c6'); tf($('s6r'), 690, 860, 1, t * 5); popIn('s6a-pl', t, T('c6') + 3.06); popIn('s6a-b', t, T('c6') + 3.5); life('s6a-m', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, L: DOWN, hL: 'open', R: [70, -120], hR: 'fist', sway: 0, seed: 3 }); life('s6n', t, { mouth: q > 1.7 ? 'big' : talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 9 }); }
});

// ================= S7 morning trial: PERFECT fit =================
addScene('c7', 'c8', {
  svg: BG('s7r', '#FFF3DC', '#F3D9A4') + trialBackSVG(540, 480, 540) + stand('s7i', IS.peach, 540, feet(.84), .84) + trialFrontSVG('s7c', 540, 480, 540) + sparks([[190, 620], [890, 620], [180, 1000], [900, 1000]], 'c7+1.1') + EMO('s7e', 905, 800, '✅', 110) + flash('s7f'),
  html: LBL('c7', 'Subah <span class="hl">TRIAL…</span> 🌅', 'c7+1.1', 325, 64) + LBL('c7+1.1', '<span class="hl">PERFECT</span> fit! ✨', '', 325, 72), noWm: true, cam: [1, 1.05], fy: 860, capY: 1320,
  upd(t) { const q = t - T('c7'); tf($('s7r'), 540, 880, 1, t * 6); trialOpen('s7c', 540, 540, E.out(clamp((q - .7) / .5))); flashAt('s7f', t, T('c7') + 1.1, .5); popIn('s7e', t, T('c7') + 1.2); life('s7i', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 5, L: [70, -120], hL: 'fist', R: [118, 42], hR: 'open', seed: 9 }); }
});

// ================= S8 the wedding: "kitna achha FIT hai!" and a wink =================
addScene('c8', 'c8b', {
  svg: functionBG('shaadi', 's8b') + stand('s8g', GU[0], 165, feet(.74), .74) + stand('s8h', GU[1], 915, feet(.74), .74) + G('s8w', stand('s8i', IS.peach, 540, feet(.84), .84)) + sparks([[375, 600], [705, 600]], 'c8+0.5'),
  html: LBL('c8', 'Shaadi mein <span class="hl">SAB</span> bole… 💃', 'c8+1.27', 325, 60) + BUB(540, 325, 'c8+1.27', 'Wah, kitna achha <b>FIT</b> hai! 😍', 58), noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { const k = Math.sin(t * 5), s = t > T('c8') + 1.2; tf($('s8w'), k * 14, -Math.abs(k) * 12); life('s8i', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: k * 6, L: [28, 138], hL: 'open', R: [28, 138], hR: 'open', seed: 9 }); life('s8g', t, Object.assign({ mouth: s ? talkMouth(t, true) : 'smile', brows: 'up', look: [.9, 0], tilt: 6 + Math.sin(t * 5) * 3, seed: 41 }, MCL)); life('s8h', t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.9, 0], tilt: -6, seed: 27 }, MCL)); }
});
addScene('c8b', 'c9', {
  svg: functionBG('shaadi', 's8x') + `<circle cx="540" cy="820" r="380" fill="url(#glow)" opacity=".6"/>` + stand('s8y', IS.peach, 540, feet(.87), .87) + EMO('s8e', 860, 640, '🤫', 120),
  html: LBL('c8b', 'Kahani? Sirf <span class="hl">MUJHE</span> pata 😉', '', 325, 58), noWm: true, cam: [1.02, 1.12], fy: 780, capY: 1330,
  upd(t) { const q = t - T('c8b'); popIn('s8e', t, T('c8b') + .5); life('s8y', t, { mouth: q > 1.3 ? 'smirk' : talkMouth(t, true), brows: 'up', wink: q > 1.3, look: [0, 0], tilt: 5 + Math.sin(t * 2.4) * 3, L: [70, -120], hL: 'fist', R: CLASP, hR: 'open', seed: 9 }); }
});

// ================= S9 the old lehenga: fixed, then listed =================
addScene('c9', 'c9b', {
  svg: ROOM('s9b', 870) + `<circle cx="720" cy="820" r="330" fill="url(#glow)" opacity=".7"/>` + G('s9l', LH(Object.assign({ pattern: 'border', pc: C.gold }, MAG_FT), 560)) + stand('s9i', IS.home, 235, feet(.86), .86) + `<g transform="translate(725,1120)"><g id="s9t" opacity="0"><rect x="-215" y="-46" width="430" height="92" rx="46" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">Blouse theek ✓</text></g></g>`,
  html: LBL('c9', 'Aur woh <span class="hl">PURANA</span> lehenga? 🤔', 'c9+1.29', 325, 58) + LBL('c9+1.29', 'Blouse <span class="hl">THEEK</span> karwaya! 🪡', '', 325, 60), noWm: true, cam: [1, 1.05], fy: 870, capY: 1320,
  upd(t) { tf($('s9l'), 725, 520, 1, Math.sin(t * 2.2) * 3); popIn('s9t', t, T('c9') + 1.5); life('s9i', t, { mouth: talkMouth(t, true), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 9 }); }
});
addScene('c9b', 'c10', {
  svg: BG('s9r', '#FCE4F0', '#F0B8D6', 690) + `<g transform="translate(720,845) scale(.78)">${phoneSVG('s9p', 0, 0, 560, 1000, rentListingScreen('s9a', IS.mag, '#FBE3C0', 'Magenta Lehenga', 'Size S', 'Listed ✓'))}</g>` + stand('s9n', IS.home, 210, feet(.84), .84) + EMO('s9e', 395, 600, '💛', 90),
  html: LBL('c9b', 'Aur <span class="hl">LIST</span> kar diya ✅', 'c9b+1', 325, 62) + LBL('c9b+1', 'Kisi aur ke <span class="hl">SIZE</span> ka hai… 🧵', 'c9b+2.24', 325, 56) + LBL('c9b+2.24', 'Unke <span class="hl">KAAM</span> aayega 💛', '', 325, 62), noWm: true, cam: [1, 1.05], fy: 870, capY: 1320,
  init() { op($('s9a-pl'), 1); },
  upd(t) { tf($('s9r'), 690, 860, 1, t * 5); popIn('s9a-b', t, T('c9b') + .3); popIn('s9e', t, T('c9b') + 2.3); life('s9a-m', 3, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: -3, L: DOWN, hL: 'open', R: [58, -128], hR: 'open', sway: 0, seed: 3 }); life('s9n', t, { mouth: talkMouth(t, t < T('c10') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 9 }); }
});

// ================= the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('rvr', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('rvp', 0, 0, 560, 1000, wornGridScreen('rva', [[IS.mag, '#FBE3C0'], [dress(IS.peach, LEH_LOOK_DB({ c: '#E0A92E', d: '#BD8A1C', dupatta: '#FFF1C9' }, C.gold)), '#DDEBF7'], [IS.blue, '#FAD3DC'], [IS.green, '#EADDF8']]))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c10+0.89') + flash('rvf'),
  html: LBL('c10', 'Woh <span class="hl">app</span>? 🤔', 'c10+0.89') + `<div class="title" style="top:340px;font-size:88px" data-t="c10+0.89">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('rva-t' + i), 1); },
  upd(t) { wornGridPose('rva', 4); tf($('rvr'), 540, 900, 1, t * 6); op($('rva-real'), P(t, T('c10') + 0.89, .25)); flashAt('rvf', t, T('c10') + 0.89, .6); }
});

// ================= "Plans ₹49 se shuru" =================
addScene('c11', 'c13', {
  svg: BG('plr', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,860) scale(.76)">${phoneSVG('plp', 0, 0, 560, 1000, wornGridScreen('pla', [[IS.mag, '#FBE3C0'], [dress(IS.peach, LEH_LOOK_DB({ c: '#E0A92E', d: '#BD8A1C', dupatta: '#FFF1C9' }, C.gold)), '#DDEBF7'], [IS.blue, '#FAD3DC'], [IS.green, '#EADDF8']]))}</g>` + stand('plk', IS.home, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="plc" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c11', 'Outfit chahiye? Ya <span class="hl">LIST</span> karna? 👗', 'c12', 325, 54) + LBL('c12', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  init() { op($('pla-real'), 1); for (let i = 0; i < 4; i++) op($('pla-t' + i), 1); },
  upd(t) { tf($('plr'), 690, 860, 1, t * 5); wornGridPose('pla', 4); popIn('plc', t, T('c12') + .1); life('plk', t, { mouth: talkMouth(t, t < T('c13') - .2), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});

// ================= end card; the comment box types RENT =================
addScene('c13', 9999, {
  svg: BG('ecr', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('ec0', IS.peach, 350, feet(.72), .72) + stand('ec1', MM, 740, feet(.72), .72) + `<g transform="translate(540,470)"><g data-t="c13+0.1" data-k="pop">${commentBoxSVG('ecb', 700)}</g></g>`,
  html: LBL('c13', 'Comment karo <span class="hl">RENT</span> 👇', 'c14', 320, 56) + LBL('c14', 'Jiska <span class="hl">DARZI</span> bhi aisa hai! 😂', '', 320, 52) + `<img id="ecw" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('ecw').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('ecr'), 540, 880, 1, t * 6); life('ec0', t, { mouth: talkMouth(t, t < VOICE_END), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 4, L: HI_W(t), hL: 'open', R: CLASP, hR: 'open', seed: 9 }); life('ec1', t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: Math.sin(t * 2.3) * 4, seed: 21 }, MCL)); commentType('ecb', t, T('c13') + .5, 'RENT', 700, 7); }
});

// ===== Ex ki shaadi mein dulhan ki behen ka lehenga MERA tha 😳 (female: Kavya, one voice) =====
// Kavya (KAVYA_EX), best friend Riddhi (RIDDHI_EX), the bride's sister in the story (SIS_EX). The ex is never shown. App = "? ? ?" until the reveal (c10).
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
const KE = KAVYA_EX, RE = RIDDHI_EX, SE = SIS_EX;
const RM = id => girlsBedroomBG(id, { noBed: true });
const STORY = id => socialStoryScreen(id, SE, 'shaadi.diaries', 'Dulhan ki behen 💚', '#F7D9C4');
const SPH = (id, sc = .18) => `<g transform="scale(${sc})">${phoneSVG(id, 0, 0, 560, 1000, STORY(id + 's'))}</g>`;
const SPOSE = (id, t) => { life(id + '-m', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2.4) * 5, L: [118, 42], hL: 'open', R: [70, -120], hR: 'fist', seed: 27 }); tf($(id + '-bar'), 0, 0, 1); $(id + '-bar').setAttribute('transform', `scale(${clamp((t % 8) / 8 + .02)},1)`); };
const TICK = (id, x, y, tx) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><rect x="-250" y="-36" width="500" height="72" rx="36" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">${tx}</text></g></g>`;

// ================= S1 hook: the ex's wedding story =================
addScene(0, 'c2', {
  svg: RM('s1b') + `<g transform="translate(545,830) scale(.68)">${phoneSVG('s1p', 0, 0, 560, 1000, STORY('s1s'))}</g>` + stand('s1k', KE.home, 185, feet(.8), .8) + stand('s1r', RE, 905, feet(.8), .8) + EMO('s1e', 66, 480, '😳', 80),
  html: `<div class="title" style="top:322px;font-size:54px" data-t="-1"><span class="g">EX</span> ki shaadi… dulhan ki behen<br>ka lehenga <span class="g">MERA</span> tha 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { SPOSE('s1s', t); popIn('s1e', t, 1.2); life('s1r', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 4) * 4, L: PT, hL: 'point', R: DOWN, hR: 'open', seed: 15 }); life('s1k', t, Object.assign({ mouth: t > 1.2 ? 'o' : talkMouth(t, true), brows: 'up', look: [.9, 0], tilt: 5 + Math.sin(t * 13) * 1.4, seed: 9 }, MCL)); }
});

// ================= S2 covers her eyes… then peeks 🙈 =================
addScene('c2', 'c3', {
  svg: RM('s2b') + stand('s2r', RE, 790, feet(.84), .84) + G('s2p', SPH('s2q')) + stand('s2k', KE.home, 300, feet(.86), .86) + eyesCoverSVG('s2h', KE.home, 300, feet(.86), .86) + EMO('s2e', 90, 480, '👀', 90),
  html: LBL('c2', 'Main <span class="hl">NAHI</span> dekhungi! 🙈', 'c2+1.25', 325, 62) + LBL('c2+1.25', 'Par… <span class="hl">DEKH LIYA!</span> 👀', '', 325, 66),
  noWm: true, cam: [1, 1.05], fy: 870, capY: 1320,
  upd(t) { const q = t - T('c2'), pk = q > 1.25; popIn('s2e', t, T('c2') + 1.3); SPOSE('s2qs', t); const h = life('s2r', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 4) * 4, L: [56, 60], hL: 'fist', R: DOWN, hR: 'open', seed: 15 }); atHand('s2p', 's2r', h.hl, -10, -40, -6); life('s2k', t, { mouth: pk ? 'o' : 'worry', brows: pk ? 'up' : 'worry', look: [pk ? .9 : -.4, 0], tilt: 0, sway: 0, L: DOWN, R: DOWN, seed: 9 }); op($('s2k-armL'), 0); op($('s2k-armR'), 0); eyesCover('s2h', pk); }
});

// ================= S3 zoom on the bride's sister =================
addScene('c3', 'c4', {
  svg: BG('s3r', '#DDF3EA', '#A9DCC8') + G('s3z', `<g transform="translate(540,900) scale(.84)">${phoneSVG('s3p', 0, 0, 560, 1000, STORY('s3s'))}</g>`) + EMO('s3e', 900, 700, '🔍', 120),
  html: LBL('c3', 'Ek <span class="hl">SECOND…</span> ✋', 'c3+0.88', 325, 66) + LBL('c3+0.88', 'Dulhan ki <span class="hl">BEHEN?</span> 🔍', '', 325, 64), noWm: true, cam: [1, 1.02], fy: 870, capY: 1390,
  upd(t) { tf($('s3r'), 540, 880, 1, t * 6); SPOSE('s3s', t); popIn('s3e', t, T('c3') + .9); const z = 1 + .06 * E.out(clamp((t - T('c3') - .7) / .6)); tf($('s3z'), 540 * (1 - z), 870 * (1 - z), z); }
});

// ================= S4 Riddhi: "kahin DEKHA hai" 🤔 =================
addScene('c4', 'c5', {
  svg: RM('s4b') + stand('s4k', KE.home, 275, feet(.85), .85) + stand('s4r', RE, 780, feet(.85), .85) + G('s4p', SPH('s4q')) + EMO('s4e', 530, 455, '🤔', 92),
  html: LBL('c4', '<span class="hl">RIDDHI</span> boli… 👓', 'c4+0.88', 325, 62) + BUB(540, 325, 'c4+0.88', 'Kavya… ye lehenga… 👀', 60, 'c4+2.78') + BUB(540, 325, 'c4+2.78', 'Kahin <b>DEKHA</b> hai! 🤔', 66),
  noWm: true, cam: [1, 1.06], fy: 870, capY: 1320,
  upd(t) { popIn('s4e', t, T('c4') + 2.8); SPOSE('s4qs', t); const h = life('s4r', t, { mouth: talkMouth(t, t < T('c5') - .3), brows: 'worry', look: [.5, -.2], tilt: 7 + Math.sin(t * 3) * 3, R: CLASP, hR: 'open', L: [56, 60], hL: 'fist', seed: 15 }); atHand('s4p', 's4r', h.hl, -10, -40, -6); life('s4k', t, Object.assign({ mouth: 'flat', brows: 'up', look: [.9, 0], tilt: 6, seed: 9 }, MCL)); }
});

// ================= S5 side by side: it matches =================
addScene('c5', 'c6', {
  svg: BG('s5r', '#FFE9F0', '#F4BFD2') + [[285, 's5a', KE.mint, '#FBE3C0', 'Meri photo'], [795, 's5z', SE, '#F7D9C4', 'Story']].map(([x, id, o, bg, n]) => `<g transform="translate(${x},0)">${wornBox(id, o, bg, -225, 440, 450, 510, .51, 18)}<rect x="-130" y="410" width="260" height="62" rx="31" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="453" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${n}</text></g>`).join('') +
    `<g transform="translate(540,695)"><circle r="46" fill="${C.gold}" stroke="${OL}" stroke-width="6"/><text y="21" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="${OL}">=</text></g>` + TICK('s5t0', 540, 1010, 'Mint green ✓') + TICK('s5t1', 540, 1096, 'Silver work ✓') + TICK('s5t2', 540, 1182, 'Scallop border ✓') + flash('s5f'),
  html: LBL('c5', '<span class="hl">MATCH</span> karte hain… 🧐', 'c5+3.38', 320, 60) + LBL('c5+3.38', 'Ye toh <span class="hl">MERA</span> tha! 😱', '', 320, 70), noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { const q = T('c5'); tf($('s5r'), 540, 880, 1, t * 6); popIn('s5t0', t, q + .1); popIn('s5t1', t, q + .95); popIn('s5t2', t, q + 2.2); flashAt('s5f', t, q + 3.38, .5); ['s5a-m', 's5z-m'].forEach((id, i) => life(id, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2.2) * 4, L: [118, 42], hL: 'open', R: [70, -120], hR: 'fist', seed: 9 + i * 18 })); }
});

// ================= S6 comments =================
addScene('c6', 'c7', {
  svg: BG('s6r', '#FCE9C8', '#EFCB8B') + stand('s6n', KE.home, 200, feet(.72) - 60, .72) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Best friend 🙈', 'Cousin 😂', 'Khud dekhi 😭'])}</g>`,
  html: LBL('c6', 'Ex ki story <span class="hl">KISNE</span> dikhayi? 👇', 'c6+3.02', 340, 54) + LBL('c6+3.02', '<span class="hl">NAAM</span> mat likhna! 🤫', '', 340, 62), noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 880, 1, t * 6); commentChips('s6c', 3, t, T('c6') + .5, .7, -60, 1080); life('s6n', t, { mouth: talkMouth(t, t < T('c7') - .4), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 9 }); }
});

// ================= S7 the app: the booking =================
addScene('c7', 'c8', {
  svg: BG('s7r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,845) scale(.78)">${phoneSVG('s7p', 0, 0, 560, 1000, bookingCardScreen('s7a', KE.mint, '#FBE3C0', [['📍', 'Vadodara'], ['💃', 'Sangeet'], ['📅', '14 tareekh']]))}</g>` + stand('s7n', KE.home, 210, feet(.84), .84) + EMO('s7e', 395, 600, '🤯', 90),
  html: LBL('c7', 'Maine <span class="hl">APP</span> khola… 📱', 'c7+1.16', 325, 62) + LBL('c7+1.16', '<span class="hl">BOOKING</span> mil gayi! ✅', '', 325, 64), noWm: true, cam: [1, 1.05], fy: 870, capY: 1320,
  upd(t) { const q = T('c7'); tf($('s7r'), 690, 860, 1, t * 5); popIn('s7a-ok', t, q + 1.2); popIn('s7a-r0', t, q + 2.06); popIn('s7a-r1', t, q + 2.87); popIn('s7a-r2', t, q + 3.79); popIn('s7e', t, q + 3.9); life('s7a-m', 3, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: -3, L: [118, 42], hL: 'open', R: [70, -120], hR: 'fist', sway: 0, seed: 3 }); life('s7n', t, { mouth: t > q + 3.9 ? 'big' : talkMouth(t, true), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 9 }); }
});

// ================= S8 "Tere LEHENGE ne perform kiya!" 💃 =================
addScene('c8', 'c9', {
  svg: functionBG('sangeet', 's8b') + `<circle cx="540" cy="800" r="330" fill="url(#glow)" opacity=".75"/>` + G('s8d', LH({ c: '#8FD9BE', d: '#6DBB9F', b: '#C9CED6', dupatta: '#DFF6EC', pattern: 'sequin', pc: '#fff' }, 480)) + stand('s8k', KE.home, 190, feet(.78), .78) + stand('s8r', RE, 890, feet(.78), .78) + sparks([[400, 560], [690, 580], [380, 1000], [700, 1010]], 'c8+3') + EMO('s8e', 540, 470, '👏', 80),
  html: BUB(540, 325, 'c8+0.9', 'Tere ex ki shaadi mein… 😮', 58, 'c8+3.06') + BUB(540, 325, 'c8+3.06', 'Tere <b>LEHENGE</b> ne perform kiya! 💃😂', 52) + LBL('c8', '<span class="hl">MATLAB…</span> 🤯', 'c8+0.9', 325, 66),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { const q = t - T('c8'), a = q > 3 ? 1 : .35, k = Math.sin(t * 6.5); tf($('s8d'), 540 + k * 42 * a, 585 - Math.abs(k) * 34 * a, 1, k * 13 * a); op($('s8e'), 0); life('s8r', t, { mouth: talkMouth(t, t < T('c9') - .3), brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 5) * 5, L: PT, hL: 'open', R: DOWN, hR: 'open', seed: 15 }); life('s8k', t, { mouth: q > 3 ? 'big' : 'o', brows: 'up', look: [.9, 0], tilt: q > 3 ? Math.sin(t * 9) * 6 : 5, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 9 }); }
});

// ================= S9 rent came too; sunglasses 😎 =================
addScene('c9', 'c10', {
  svg: BG('s9r', '#FFF0C9', '#F3CE74') + `<circle cx="540" cy="860" r="440" fill="url(#glow)" opacity=".6"/>` + stand('s9k', KE.cool, 480, feet(.92), .92) + `<g transform="translate(868,985)"><g id="s9c" opacity="0"><rect x="-165" y="-88" width="330" height="176" rx="44" fill="${C.emerald}" stroke="${OL}" stroke-width="6"/><text y="-12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="#fff">Rent</text><text y="50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="#fff">received ✓</text></g></g>` + sparks([[190, 600], [870, 620], [170, 960], [930, 800]], 'c9+1.8'),
  html: LBL('c9', 'Aur haan… <span class="hl">RENT</span> bhi aaya! ✅', 'c9+1.79', 325, 56) + LBL('c9+1.79', 'Kuch cheezein <span class="hl">WAPAS</span> aati hain…', 'c9+3.27', 325, 52) + LBL('c9+3.27', '<span class="hl">RENT</span> ke saath! 💅', '', 325, 66),
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1330,
  upd(t) { const q = t - T('c9'), k = E.out(clamp((q - 1.5) / .5)); tf($('s9r'), 540, 880, 1, t * 7); popIn('s9c', t, T('c9') + .7); op($('s9k-shades'), q > 1.5 ? 1 : 0); tf($('s9k-shades'), 0, (1 - k) * -170); life('s9k', t, { mouth: q > 2 ? 'smirk' : talkMouth(t, true), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2.6) * 5, L: [70, -120], hL: 'fist', R: q > 3.2 ? [118, 42] : DOWN, hR: 'open', seed: 9 }); }
});

// ================= the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('rvr', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('rvp', 0, 0, 560, 1000, wornGridScreen('rva', [[KE.mint, '#FBE3C0'], [KE.coral, '#CFE6F2'], [dress(KE.coral, LEH_LOOK_DB({ c: '#2B3F78', d: '#1E2D58', dupatta: '#F2C14E' }, C.gold)), '#FAD3DC'], [dress(KE.coral, LEH_LOOK_DB({ c: '#A8326E', d: '#842455', dupatta: '#FFD9E6' }, C.gold)), '#EADDF8']]))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c10+0.93') + flash('rvf'),
  html: LBL('c10', 'Woh <span class="hl">app</span>? 🤔', 'c10+0.93') + `<div class="title" style="top:340px;font-size:88px" data-t="c10+0.93">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('rva-t' + i), 1); },
  upd(t) { wornGridPose('rva', 4); tf($('rvr'), 540, 900, 1, t * 6); op($('rva-real'), P(t, T('c10') + 0.93, .25)); flashAt('rvf', t, T('c10') + 0.93, .6); }
});

// ================= "Plans ₹49 se shuru" =================
addScene('c11', 'c13', {
  svg: BG('plr', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,860) scale(.76)">${phoneSVG('plp', 0, 0, 560, 1000, wornGridScreen('pla', [[KE.mint, '#FBE3C0'], [KE.coral, '#CFE6F2'], [dress(KE.coral, LEH_LOOK_DB({ c: '#2B3F78', d: '#1E2D58', dupatta: '#F2C14E' }, C.gold)), '#FAD3DC'], [dress(KE.coral, LEH_LOOK_DB({ c: '#A8326E', d: '#842455', dupatta: '#FFD9E6' }, C.gold)), '#EADDF8']]))}</g>` + stand('plk', KE.home, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="plc" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c11', 'Apne <span class="hl">OUTFITS</span> list karo! 👗', 'c12', 325, 54) + LBL('c12', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  init() { op($('pla-real'), 1); for (let i = 0; i < 4; i++) op($('pla-t' + i), 1); },
  upd(t) { tf($('plr'), 690, 860, 1, t * 5); wornGridPose('pla', 4); popIn('plc', t, T('c12') + .1); life('plk', t, { mouth: talkMouth(t, t < T('c13') - .2), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});

// ================= end card; the comment box types RENT =================
addScene('c13', 9999, {
  svg: BG('ecr', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('ec0', KE.cool, 350, feet(.74), .74) + stand('ec1', RE, 735, feet(.74), .74) + `<g transform="translate(540,470)"><g data-t="c13+0.1" data-k="pop">${commentBoxSVG('ecb', 700)}</g></g>`,
  html: LBL('c13', 'Comment karo <span class="hl">RENT</span> 👇', 'c14', 320, 56) + LBL('c14', '<span class="hl">HAR STORY</span> dikhane wali ko bhejo! 😂', '', 320, 52) + `<img id="ecw" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('ecw').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('ecr'), 540, 880, 1, t * 6); life('ec0', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 4, seed: 9 }, MCL)); life('ec1', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], tilt: Math.sin(t * 2.3) * 4, L: CLASP, hL: 'open', R: HI_W(t), hR: 'open', seed: 15 }); commentType('ecb', t, T('c13') + .5, 'RENT', 700, 7); }
});

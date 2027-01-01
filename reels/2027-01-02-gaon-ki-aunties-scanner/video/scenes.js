// ===== Gaon ki shaadi… aunties ka SCANNER 👀 (female: Riya, one voice) =====
// Riya (RIYA_GA), three village aunties (AUNTIES_GA, funny and warm), Dadi (DADI_GA). App = "? ? ?" until the reveal (c11).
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
const RI = RIYA_GA, AU = AUNTIES_GA, DA = DADI_GA, sitY = sc => FLOOR + 30 - 340 * sc;
const BENCH = (x, w) => `<g transform="translate(${x},${FLOOR + 30})">${charpaiSVG('ch' + x, 0, w)}</g>`;
const THREE = (p, xs, sc, w) => BENCH(xs[1], w) + xs.map((x, i) => stand(p + i, sitSaree(AU[i]), x, sitY(sc), sc)).join('');
const VID = (id, sc = .17) => `<g transform="scale(${sc})">${phoneSVG(id, 0, 0, 560, 1000, rentListingScreen(id + 'l', RI.red, '#FBE3C0', '', ''))}</g>`;
const eyes = (p, i) => toScene(p + i, [0, -378]);
const GOOD = '#35C46A';

// ================= S1 hook: the scanner =================
addScene(0, 'c2', {
  svg: villageCourtyardBG('s1b') + `<g transform="translate(1000,${FLOOR + 40})">${suitcaseSVG('s1s', '#2F9E9A', 120)}</g>` + stand('s1r', RI.home, 860, feet(.78), .78) + [0, 1, 2].map(i => scanBeamSVG('s1l' + i)).join('') + THREE('s1a', [135, 335, 535], .62, 640) + EMO('s1e', 985, 560, '😳', 80),
  html: `<div class="title" style="top:326px;font-size:56px" data-t="-1">Gaon ki <span class="g">SHAADI…</span><br>aunties ka <span class="g">SCANNER</span> 👀</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { const k = clamp((t - .5) / .4); [0, 1, 2].forEach(i => { life('s1a' + i, t, Object.assign({ mouth: 'smirk', brows: 'up', look: [lerp(-.9, .9, k), 0], tilt: lerp(-9, 9, k) + Math.sin(t * 5) * 1.5, sway: .3, seed: 5 }, MCL)); scanBeam('s1l' + i, eyes('s1a', i), [860, 890 + Math.sin(t * 4) * 150], 60, '#FF3B30', t > 1 ? .33 : 0); }); popIn('s1e', t, 2); life('s1r', t, { mouth: t > 2 ? 'o' : talkMouth(t, true), brows: 'worry', look: [-.8, 0], tilt: Math.sin(t * 4) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 9 }); }
});

// ================= S2 SCANNING… =================
addScene('c2', 'c3', {
  svg: villageCourtyardBG('s2b') + stand('s2r', RI.home, 560, feet(.92), .92) + `<g id="s2q" fill="none" stroke="#FF3B30" stroke-width="12" stroke-linecap="round"><path d="M330,500 V430 H400 M720,430 H790 V500 M330,1200 V1270 H400 M720,1270 H790 V1200"/></g><g id="s2l"><rect x="330" y="-36" width="460" height="72" fill="#FF3B30" opacity=".22"/><rect x="330" y="-5" width="460" height="10" rx="5" fill="#FF3B30"/></g>` + EMO('s2e', 180, 700, '👀', 120) + EMO('s2f', 930, 700, '👀', 120),
  html: LBL('c2', 'SCANNING… <span class="hl">👖?</span>', '', 325, 66),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1330,
  upd(t) { const q = t - T('c2'); tf($('s2l'), 0, 850 + Math.sin(q * 3.4 - 1.5) * 370); op($('s2q'), .6 + .4 * Math.sin(t * 9)); popIn('s2e', t, T('c2') + .3); popIn('s2f', t, T('c2') + .6); life('s2r', t, { mouth: 'worry', brows: 'worry', look: [Math.sin(q * 5) * .9, 0], tilt: Math.sin(t * 6) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 9 }); }
});

// ================= S3 all three shake their heads, together ❌ =================
addScene('c3', 'c4', {
  svg: villageCourtyardBG('s3b') + THREE('s3a', [200, 540, 880], .84, 1030) + [200, 540, 880].map((x, i) => EMO('s3x' + i, x, 440, '❌', 92)).join(''),
  html: LBL('c3', 'Result: <span class="hl">JEANS!</span> 👖', 'c3+1.29', 325, 64) + LBL('c3+1.29', 'Teeno ne <span class="hl">EK SAATH…</span> 🙅‍♀️', '', 325, 60),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1320,
  upd(t) { const q = t - T('c3') - 1.25, s = q > 0; [0, 1, 2].forEach(i => { popIn('s3x' + i, t, T('c3') + 1.5); life('s3a' + i, t, Object.assign({ mouth: s ? 'flat' : 'o', brows: s ? 'worry' : 'up', look: [s ? Math.sin(q * 9) * .9 : 0, 0], tilt: s ? Math.sin(q * 9) * 10 : 0, sway: .3, seed: 5 }, MCL)); }); }
});

// ================= S4 her suitcase: a party lehenga =================
addScene('c4', 'c5', {
  svg: BG('s4r', '#EDE3F7', '#CDBBE6', 700) + `<rect y="${FLOOR}" width="${W}" height="${H}" fill="#C9B0DC"/><g transform="translate(715,${FLOOR + 40}) scale(1.35)">${openSuitcaseSVG('s4s', '#2F9E9A', LH({ c: '#4A4690', d: '#35326E', b: '#C9CED6', dupatta: '#C9CED6', pattern: 'sequin', pc: '#fff' }, 330))}</g>` + stand('s4n', RI.home, 245, feet(.86), .86) + sparks([[560, 620], [880, 600], [900, 860]], 'c4+0.9') + EMO('s4e', 440, 570, '😬', 80),
  html: LBL('c4', '<span class="hl">SHEHAR</span> ki party wala… 🪩', 'c4+2.78', 325, 58) + LBL('c4+2.78', '<span class="hl">GAON</span> ke liye nahi! 😬', '', 325, 62),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1330,
  upd(t) { const q = t - T('c4'); suitcasePop('s4s', E.back(clamp((q - .4) / .5)), 410, Math.sin(t * 4) * 3); popIn('s4e', t, T('c4') + 2.8); life('s4n', t, { mouth: q > 2.7 ? 'worry' : talkMouth(t, true), brows: 'worry', look: [.8, 0], tilt: q > 2.7 ? Math.sin(t * 9) * 7 : 3, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 9 }); }
});

// ================= S5 comments =================
addScene('c5', 'c6', {
  svg: BG('s5r', '#FCE9C8', '#EFCB8B') + stand('s5n', RI.home, 200, feet(.72) - 60, .72) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Kitni badi ho gayi! 😂', 'Shaadi kab? 🙈', 'Scanner ON 👀'])}</g>`,
  html: LBL('c5', '<span class="hl">AUNTIES</span> ne kya bola? 👇', '', 340, 56), noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s5r'), 540, 880, 1, t * 6); commentChips('s5c', 3, t, T('c5') + .2, .5, -60, 1080); life('s5n', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 9 }); }
});

// ================= S6 the app: a shop in the town nearby =================
addScene('c6', 'c7', {
  svg: BG('s6r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,845) scale(.78)">${phoneSVG('s6p', 0, 0, 560, 1000, rentListingScreen('s6a', RI.red, '#FBE3C0', 'Laal Gold Lehenga', '📍 Paas ke shehar ki dukaan'))}</g>` + stand('s6n', RI.home, 210, feet(.84), .84),
  html: LBL('c6', 'Ek app pe <span class="hl">DHOONDHA…</span> 🔍', 'c6b', 325, 58) + LBL('c6b', '<span class="hl">LAAL GOLD</span> lehenga! ❤️', '', 325, 62), noWm: true, cam: [1, 1.04], fy: 870, capY: 1320,
  upd(t) { tf($('s6r'), 690, 860, 1, t * 5); popIn('s6a-pl', t, T('c6') + 1.3); popIn('s6a-b', t, T('c6b') + 1.1); life('s6a-m', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, L: DOWN, hL: 'open', R: [58, -128], hR: 'open', sway: 0, seed: 3 }); life('s6n', t, { mouth: t > T('c6b') ? 'big' : talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 9 }); }
});

// ================= S7 entry: the scanner turns green ✅ =================
addScene('c7', 'c8', {
  svg: villageCourtyardBG('s7b', { night: true }) + `<circle cx="850" cy="850" r="330" fill="url(#glow)" opacity=".7"/>` + [0, 1, 2].map(i => scanBeamSVG('s7l' + i)).join('') + G('s7w', stand('s7r', RI.red, 850, feet(.84), .84)) + THREE('s7a', [135, 335, 535], .62, 640) + sparks([[690, 620], [1000, 640], [720, 1000], [1000, 980]], 'c7+1.4') + EMO('s7e', 335, 560, '✅', 110),
  html: LBL('c7', 'Shaadi mein <span class="hl">ENTRY…</span> 💃', 'c7+1.38', 325, 62) + LBL('c7+1.38', 'Scanner <span class="hl">GREEN!</span> ✅', '', 325, 68),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { const q = t - T('c7'), g = q > 1.38; tf($('s7w'), lerp(330, 0, E.out(clamp(q / .9))), 0); popIn('s7e', t, T('c7') + 1.38); [0, 1, 2].forEach(i => { life('s7a' + i, t, { mouth: g ? 'big' : 'smirk', brows: 'up', look: [.9, 0], tilt: g ? 4 + Math.sin(t * 6 + i) * 4 : 9, sway: .3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 }); scanBeam('s7l' + i, eyes('s7a', i), [850, 860 + Math.sin(t * 4) * 150], 70, g ? GOOD : '#FF3B30', q > .4 ? .36 : 0); }); life('s7r', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], tilt: Math.sin(t * 3) * 5, L: g ? HI_W(t) : DOWN, hL: 'open', R: DOWN, hR: 'open', seed: 9 }); }
});

// ================= S8 "SANSKAR gaon wale!" 😍 =================
addScene('c8', 'c9', {
  svg: villageCourtyardBG('s8b', { night: true }) + stand('s8a', AU[0], 320, feet(.86), .86) + stand('s8r', RI.red, 775, feet(.84), .84) + EMO('s8e', 545, 600, '😍', 84),
  html: LBL('c8', 'Ek <span class="hl">AUNTY</span> boli… 👀', 'c8+1.07', 325, 60) + BUB(540, 325, 'c8+1.07', '<b>SHEHAR</b> wali hai… 🏙️', 62, 'c8+1.99') + BUB(540, 325, 'c8+1.99', 'par <b>SANSKAR</b> gaon wale! 😍', 58),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { popIn('s8e', t, T('c8') + 2.1); life('s8a', t, { mouth: talkMouth(t, t > T('c8') + .9 && t < T('c9') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 5, R: PT, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); life('s8r', t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: -4 + Math.sin(t * 4) * 3, blush: 1, seed: 9 }, MCL)); }
});

// ================= S9 Dadi: "Meri POTI hai!" 😌 =================
addScene('c9', 'c10', {
  svg: villageCourtyardBG('s9b', { night: true }) + stand('s9r', RI.red, 810, feet(.84), .84) + stand('s9d', DA, 290, feet(.8), .8) + `<g transform="translate(545,690)">${heartBurstSVG('s9h', 8)}</g>`,
  html: LBL('c9', '<span class="hl">DADI</span> sabko bata rahi… 👵', 'c9+1.46', 325, 56) + BUB(540, 325, 'c9+1.46', 'Meri <b>POTI</b> hai! 😌', 70),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { heartBurst('s9h', 8, t, T('c9') + 1.5); life('s9d', t, { mouth: talkMouth(t, t < T('c10') - .2), brows: 'up', look: [0, 0], tilt: Math.sin(t * 5) * 5, R: PT, hR: 'open', L: HI_W(t), hL: 'open', seed: 41 }); life('s9r', t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: -7, seed: 9 }, MCL)); }
});

// ================= S10 leaving: "HUM bhi apni sarees daal sakte hain?" 🤔 =================
addScene('c10', 'c11', {
  svg: villageCourtyardBG('s10b') + `<g transform="translate(985,${FLOOR + 40})">${suitcaseSVG('s10s', '#2F9E9A', 130)}</g>` + stand('s10r', RI.home, 800, feet(.84), .84) + stand('s10a', AU[1], 330, feet(.86), .86) + G('s10p', VID('s10v')) + EMO('s10e', 565, 600, '👍', 84),
  html: LBL('c10', '<span class="hl">JAATE</span> waqt… 👋', 'c10+1.72', 325, 64) + BUB(540, 325, 'c10+1.72', '<b>HUM</b> bhi apni <b>SAREES</b> daal sakte hain? 🤔', 48),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { const s = t > T('c10') + 1.5; popIn('s10e', t, T('c11') - .9); life('s10a', t, { mouth: talkMouth(t, s && t < T('c11') - .3), brows: 'up', look: [.8, 0], tilt: 5 + Math.sin(t * 5) * 4, R: PT, hR: 'point', L: CLASP, hL: 'open', seed: 5 }); const h = life('s10r', t, { mouth: 'grin', brows: 'up', look: [-.7, s ? Math.sin(t * 12) * .25 : 0], tilt: s ? Math.sin(t * 10) * 5 : 3, L: [52, 70], hL: 'fist', R: DOWN, hR: 'open', seed: 9 }); atHand('s10p', 's10r', h.hl, -12, -30, -6); }
});

// ================= the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('rvr', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('rvp', 0, 0, 560, 1000, wornGridScreen('rva', [[AU[0], '#CFE6F2'], [AU[1], '#FBE3C0'], [AU[2], '#D9CDEE'], [RI.party, '#FAD3DC']]))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c11+0.77') + flash('rvf'),
  html: LBL('c11', 'Woh <span class="hl">app</span>? 🤔', 'c11+0.77') + `<div class="title" style="top:340px;font-size:88px" data-t="c11+0.77">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('rva-t' + i), 1); },
  upd(t) { wornGridPose('rva', 4); tf($('rvr'), 540, 900, 1, t * 6); op($('rva-real'), P(t, T('c11') + 0.77, .25)); flashAt('rvf', t, T('c11') + 0.77, .6); }
});

// ================= "Plans ₹49 se shuru" =================
addScene('c12', 'c14', {
  svg: BG('plr', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,860) scale(.76)">${phoneSVG('plp', 0, 0, 560, 1000, wornGridScreen('pla', [[AU[0], '#CFE6F2'], [AU[1], '#FBE3C0'], [AU[2], '#D9CDEE'], [RI.party, '#FAD3DC']]))}</g>` + stand('plk', RI.home, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="plc" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c12', 'Outfit chahiye? Ya <span class="hl">LIST</span> karna? 👗', 'c13', 325, 54) + LBL('c13', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  init() { op($('pla-real'), 1); for (let i = 0; i < 4; i++) op($('pla-t' + i), 1); },
  upd(t) { tf($('plr'), 690, 860, 1, t * 5); wornGridPose('pla', 4); popIn('plc', t, T('c13') + .1); life('plk', t, { mouth: talkMouth(t, t < T('c14') - .2), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});

// ================= end card; the comment box types RENT =================
addScene('c14', 9999, {
  svg: BG('ecr', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('ec0', AU[0], 205, feet(.7), .7) + stand('ec1', RI.red, 540, feet(.7), .7) + stand('ec2', DA, 875, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c14+0.1" data-k="pop">${commentBoxSVG('ecb', 700)}</g></g>`,
  html: LBL('c14', 'Comment karo <span class="hl">RENT</span> 👇', 'c15', 320, 56) + LBL('c15', 'Ye reel apni <span class="hl">COUSIN</span> ko bhejo! 😂', '', 320, 52) + `<img id="ecw" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('ecw').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('ecr'), 540, 880, 1, t * 6); life('ec0', t, Object.assign({ mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, seed: 5 }, MCL)); life('ec1', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 9 }, MCL)); life('ec2', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, L: CLASP, hL: 'open', R: HI_W(t), hR: 'open', seed: 41 }); commentType('ecb', t, T('c14') + .5, 'RENT', 700, 7); }
});

// ===== Sasural mein almari SIRF EK… outfits 20 😱 (female: Nisha, one voice) =====
// Nisha (NISHA_EA), Karan (KARAN_HN), Saas (SAAS_EA, warm and funny). No rupee amounts except "plans ₹49 se shuru".
// App = "? ? ?" until the reveal (c13).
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
const NI = NISHA_EA.home, KA = KARAN_HN, SA = SAAS_EA, MCL = { L: CLASP, hL: 'open', R: CLASP, hR: 'open' };
const BAGC = ['#D94F4F', '#2F9E9A', '#F0A93B', '#7859AD', '#2546B8', '#E0679A'];
const SHIRTC = ['#9CC3E6', '#F7F3EA', '#A9C9A0'];
const HL = (i, h) => LH(LEH_EA[i % 6], h);
// a stuffed almari: lehengas pressed together, a heap at the bottom
const STUFF = [0, 1, 2, 3, 4].map(i => `<g transform="translate(${-104 + i * 52},-488)">${HL(i, 215)}</g>`).join('') + `<g transform="translate(0,-34)">${outfitMountainSVG(285)}</g>`;
const SHIRTS = `<g id="SHI">` + SHIRTC.map((c, i) => `<g transform="translate(${(i - 1) * 74},${i === 1 ? 8 : 0}) rotate(${(1 - i) * 9})">${tinyShirtSVG(c)}</g>`).join('') + `</g>`;
const shirts = id => SHIRTS.replace('SHI', id);
const GRN = id => BG(id, '#E3F0E4', '#BFDCC2', 690);

// ================= S1 hook: ONE small almari, six suitcases up to the ceiling 😱 =================
addScene(0, 'c2', {
  svg: HOME('s1h', { noPlant: true }) + `<g transform="translate(545,${FLOOR + 20}) scale(.86)">${smallAlmariSVG('s1a', STUFF)}</g>` + BAGC.map((c, i) => `<g transform="translate(${872 + (i % 2 ? 9 : -8)},${FLOOR + 40 - i * 122})"><g id="s1b${i}">${lyingSuitcaseSVG(c, 300 - i * 6)}</g></g>`).join('') + stand('s1n', NI, 200, feet(.8), .8) + EMO('s1e', 372, 560, '😱', 84),
  html: `<div class="title" style="top:326px;font-size:54px" data-t="-1">Sasural mein almari <span class="g">SIRF EK…</span><br>outfits <span class="g">20</span> 😱</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { almariDoors('s1a', 0); popIn('s1e', t, 1.8); for (let i = 0; i < 6; i++) { const k = P(t, -.3 + i * .28, .4, E.back); tf($('s1b' + i), 0, lerp(-700, 0, k) + Math.sin(t * 5 + i) * i * .6, 1); op($('s1b' + i), k > 0 ? 1 : 0); } life('s1n', t, { mouth: t > 1.8 ? 'big' : talkMouth(t, true), brows: 'worry', look: [.8, 0], tilt: Math.sin(t * 4) * 4, L: [60, 118], hL: 'open', R: [60, 118], hR: 'open', seed: 9 }); }
});

// ================= S2 suitcases pop open, lehengas spring out 🎉 =================
addScene('c2', 'c3', {
  svg: BG('s2r', '#FCE9C8', '#EFCB8B') + `<rect y="${FLOOR}" width="${W}" height="${H}" fill="#E7CFA0"/>` + [0, 1, 2].map(i => `<g transform="translate(${470 + i * 232},${FLOOR + 10 + (i % 2) * 30}) scale(.84)">${lyingSuitcaseSVG(BAGC[i * 2 + 1], 262)}</g><g transform="translate(${470 + i * 232},${FLOOR - 92 + (i % 2) * 30}) scale(.84)">${openSuitcaseSVG('s2s' + i, BAGC[i * 2], `<g transform="translate(-52,12) rotate(-7)">${HL(i * 2 + 1, 300)}</g><g transform="translate(40,-10) rotate(7)">${HL(i * 2, 320)}</g>`)}</g>`).join('') + stand('s2n', NI, 185, feet(.78), .78) + sparks([[420, 560], [700, 500], [960, 560]], 'c2+1.3'),
  html: LBL('c2', '<span class="hl">6</span> SUITCASE 🧳', 'c2+2.69', 335, 64) + LBL('c2+2.69', '<span class="hl">20 OUTFITS!</span> 😅', '', 335, 68),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { const q = t - T('c2'); [0, 1, 2].forEach(i => suitcasePop('s2s' + i, E.back(clamp((q - .7 - i * .4) / .45)), 400 + i % 2 * 30, Math.sin(t * 6 + i) * 3)); life('s2n', t, { mouth: talkMouth(t, t < T('c3') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 5, R: PT, hR: 'open', L: DOWN, seed: 9 }); }
});

// ================= S3 Karan and his three tiny shirts 🥲 =================
addScene('c3', 'c4', {
  svg: HOME('s3h', { noPlant: true }) + stand('s3k', KA, 285, feet(.88), .88) + G('s3s', shirts('s3sh')) + stand('s3n', NI, 900, feet(.8), .8),
  html: LBL('c3', 'Karan ki <span class="hl">3 SHIRTS</span> 👔', 'c3+2.75', 335, 62) + BUB(540, 335, 'c3+2.75', 'Thodi <b>JAGAH</b> chhod dena 🥲', 58),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) { const k = life('s3k', t, { mouth: talkMouth(t, t > T('c3') + .7 && t < T('c4') - .3), brows: 'worry', look: [.7, 0], tilt: Math.sin(t * 3) * 4, R: [66, 8], hR: 'fist', L: DOWN, hL: 'open', seed: 17 }); atHand('s3s', 's3k', k.hr, 8, 6, Math.sin(t * 3) * 3, .95); life('s3n', t, Object.assign({ mouth: t > T('c3') + 2.75 ? 'worry' : 'smile', brows: 'up', look: [-.8, 0], tilt: -4, seed: 9 }, MCL)); }
});

// ================= S4 Nisha pushes the door shut… it bursts open 💥 =================
addScene('c4', 'c5', {
  svg: HOME('s4h', { noPlant: true }) + `<g transform="translate(715,${FLOOR + 20}) scale(1.16)"><g id="s4w">${smallAlmariSVG('s4a', STUFF)}</g></g>` + [0, 1, 2, 3].map(i => `<g id="s4f${i}" opacity="0">${HL(i, 210)}</g>`).join('') + stand('s4n', NI, 290, feet(.82), .82) + EMO('s4e', 715, 800, '💥', 250) + flash('s4x'),
  html: LBL('c4', 'Lehenge <span class="hl">THOONSO!</span> 😤', 'c4+2.8', 335, 62) + LBL('c4+2.8', 'Band hi <span class="hl">NAHI</span> hua! 😵', '', 335, 62),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) {
    const q = t - T('c4'), B = 2.8, b = q > B, sh = !b && q > .6 ? Math.sin(t * 40) * 4 : 0; almariDoors('s4a', b ? E.back(clamp((q - B) / .3)) : lerp(1, .32, E.out(clamp(q / .9))) + (q > .9 ? Math.abs(Math.sin(q * 7)) * .14 : 0)); tf($('s4w'), sh, 0);
    op($('s4e'), b && q < B + .5 ? 1 : 0); tf($('s4e'), 0, 0, .6 + clamp((q - B) / .3) * .6); flashAt('s4x', t, T('c4') + B, .7);
    [0, 1, 2, 3].forEach(i => { const u = clamp((q - B - i * .05) / .9); op($('s4f' + i), u > 0 ? 1 : 0); tf($('s4f' + i), lerp(715, [330, 560, 850, 980][i], u), lerp(700, 985 - (i % 2) * 20, u) - Math.sin(u * Math.PI) * 260, 1, [-40, -14, 16, 34][i] * u); });
    life('s4n', t, { mouth: b ? 'o' : 'worry', brows: b ? 'worry' : 'angry', look: [.8, 0], tilt: b ? -8 : 6, lean: b ? -8 : 9, R: b ? UP : [88, -4], hR: 'open', L: b ? UP : [20, 40], hL: 'open', seed: 9 }); tf($('s4nw'), b ? lerp(40, -60, E.out(clamp((q - B) / .3))) : 40 + sh, 0);
  }
});

// ================= S5 Saas, laughing: "Bahu, ye ALMARI hai ya GODOWN? 😂" =================
addScene('c5', 'c6', {
  svg: HOME('s5h', { noPlant: true }) + `<g transform="translate(540,${FLOOR + 10}) scale(.98)">${smallAlmariSVG('s5a', STUFF)}</g>` + stand('s5n', NI, 215, feet(.8), .8) + stand('s5s', SA, 840, feet(.84), .84) + EMO('s5e', 1000, 560, '😂', 84),
  html: LBL('c5', 'Tabhi <span class="hl">SAAS</span> aayi… 👀', 'c5+1.36', 335, 60) + BUB(540, 335, 'c5+1.36', 'Bahu, ye <b>ALMARI</b> hai ya <b>GODOWN?</b> 😂', 50),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) { const q = t - T('c5'), s = q > 1; almariDoors('s5a', 1); popIn('s5e', t, T('c5') + 1.3); tf($('s5sw'), lerp(300, 0, E.out(clamp(q / .6))), 0); life('s5s', t, { mouth: s ? talkMouth(t, t < T('c6') - .3) : 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 7) * 5, L: PT, hL: 'open', R: CLASP, hR: 'open', seed: 43 }); life('s5n', t, Object.assign({ mouth: 'grin', brows: 'worry', look: [.7, 0], tilt: 5, seed: 9 }, MCL)); }
});

// ================= S6 comments: kitne SUITCASE gaye the? 👇 =================
addScene('c6', 'c7', {
  svg: BG('s6r', '#FBE0E6', '#F0B8C6') + stand('s6n', NI, 200, feet(.7) - 60, .7) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['4 😅', '8 😭', 'Ginti nahi 🙈'])}</g>`,
  html: LBL('c6', 'Kitne <span class="hl">SUITCASE</span> gaye the? 👇', '', 340, 54), noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 880, 1, t * 6); commentChips('s6c', 3, t, T('c6') + .2, .5, -60, 1080); life('s6n', t, { mouth: talkMouth(t, t < T('c7') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 9 }); }
});

// ================= S7 she counts: 20 mein se 15, sirf 1 BAAR 😳 =================
addScene('c7', 'c8', {
  svg: HOME('s7h', { noPlant: true }) + `<g transform="translate(725,${FLOOR + 10}) scale(.94)">${taggedAlmariSVG('s7a', [0, 1, 2, 3, 4, 5].map(i => HL(i, 200)), Array(6).fill('1 BAAR'))}</g>` + stand('s7n', NI, 205, feet(.8), .8) + EMO('s7e', 368, 555, '😳', 76),
  html: LBL('c7', 'Maine <span class="hl">GINA…</span> ☝️', 'c7+1.33', 335, 64) + LBL('c7+1.33', '20 mein se <span class="hl">15…</span> 😳', 'c7+3.45', 335, 64) + LBL('c7+3.45', 'Sirf <span class="hl">EK BAAR</span> pehne!', '', 335, 62),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { popIn('s7e', t, T('c7') + 3.45); for (let i = 0; i < 6; i++) popIn('s7a-g' + i, t, T('c7') + 1.33 + i * .36); life('s7n', t, { mouth: t > T('c7') + 3.45 ? 'o' : talkMouth(t, true), brows: t > T('c7') + 2.2 ? 'worry' : 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: [80, -30 + Math.sin(t * 6) * 14], hR: 'point', L: DOWN, seed: 9 }); }
});

// ================= S8 the app "? ? ?": all listed, in her own photos =================
addScene('c8', 'c9', {
  svg: GRN('s8r') + `<g transform="translate(720,845) scale(.76)">${phoneSVG('s8p', 0, 0, 560, 1000, wornGridScreen('s8a', NISHA_EA.worn))}</g>` + stand('s8n', NI, 215, feet(.82), .82),
  html: LBL('c8', 'Ek app pe <span class="hl">LIST</span> kar diye! 📸', '', 325, 56), noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  upd(t) { tf($('s8r'), 690, 860, 1, t * 5); wornGridPose('s8a', 4); for (let i = 0; i < 4; i++) popIn('s8a-t' + i, t, T('c8') + .2 + i * .4); life('s8n', t, { mouth: talkMouth(t, t < T('c9') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 9 }); }
});

// ================= S9 + S10 the almari has space ✨, Karan hangs his three shirts 😎 =================
const NEAT = k => `<g transform="translate(-112,-488)">${HL(3, 215)}</g>` + SHIRTC.map((c, i) => `<g transform="translate(${-36 + i * 62},-488)"><g id="${k}h${i}" opacity="0"><g transform="scale(.8)">${tinyShirtSVG(c)}</g></g></g>`).join('') + [0, 1, 2].map(i => `<g transform="translate(-62,${-62 - i * 48}) scale(.82)">${foldedSareeSVG(['#F0619A', '#1F8A5B', '#F0A93B'][i])}</g>`).join('');
addScene('c9', 'c10', {
  svg: HOME('s9h', { noPlant: true }) + `<g transform="translate(700,${FLOOR + 20}) scale(1.16)">${smallAlmariSVG('s9a', NEAT('s9'))}</g>` + stand('s9n', NI, 240, feet(.84), .84) + sparks([[500, 560], [900, 560], [780, 900], [600, 760]], 'c9+1.96'),
  html: LBL('c9', 'Outfits gaye <span class="hl">RENT</span> pe… 🛍️', 'c9+1.96', 335, 60) + LBL('c9+1.96', '<span class="hl">JAGAH</span> ho gayi! ✨', '', 335, 66),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { almariDoors('s9a', E.out(clamp((t - T('c9') - .2) / .5))); life('s9n', t, { mouth: t > T('c9') + 1.96 ? 'big' : talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 5, R: t > T('c9') + 1.96 ? UP : PT, hR: 'open', L: t > T('c9') + 1.96 ? UP : DOWN, hL: 'open', seed: 9 }); }
});
addScene('c10', 'c11', {
  svg: HOME('s10h', { noPlant: true }) + `<g transform="translate(560,${FLOOR + 20}) scale(1.1)">${smallAlmariSVG('s10a', NEAT('s10'))}</g>` + stand('s10k', KA, 205, feet(.84), .84) + stand('s10n', NI, 905, feet(.76), .76) + EMO('s10e', 372, 545, '😎', 80),
  html: BUB(540, 335, 'c10+0.83', '<b>DEKHA?</b> 😎', 68, 'c10+1.4') + BUB(540, 335, 'c10+1.4', 'Meri <b>3 SHIRTS</b> ko bhi jagah! 👔', 54),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1310,
  upd(t) { almariDoors('s10a', 1); [0, 1, 2].forEach(i => popIn('s10h' + i, t, T('c10') + .83 + i * .4)); popIn('s10e', t, T('c10') + 1.5); life('s10k', t, { mouth: talkMouth(t, t > T('c10') + .83 && t < T('c11') - .3), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 5, R: [72, 20], hR: 'open', L: [70, -120], hL: 'fist', seed: 17 }); life('s10n', t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.6, 0], tilt: Math.sin(t * 5) * 4, seed: 9 }, MCL)); }
});

// ================= S11 Saas opens her own almari: a saree avalanche 😂 "Meri bhi LIST kar de!" =================
const FALL = [[620, 1222, -6], [770, 1226, 5], [920, 1220, -4], [690, 1176, 8], [850, 1174, -9], [560, 1252, 4], [985, 1250, -7], [770, 1130, 3], [660, 1262, -3], [880, 1264, 6]];
const FCOL = ['#F0619A', '#F0A93B', '#2546B8', '#7859AD', '#D94F4F', '#2F9E9A', '#F6A98C', '#8E2A5C', '#E8622A', '#1F8A5B'];
addScene('c11', 'c13', {
  svg: HOME('s11h', { noPlant: true }) + `<g transform="translate(770,${FLOOR + 10}) scale(1.16)">${smallAlmariSVG('s11a', [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<g id="s11i${i}"><g transform="translate(${i % 2 ? 72 : -72},${-66 - (i / 2 | 0) * 62}) scale(.9)">${foldedSareeSVG(FCOL[i])}</g></g>`).join(''))}</g>` + stand('s11s', SA, 400, feet(.84), .84) + stand('s11n', NI, 130, feet(.7), .7) + FALL.map((_, i) => `<g id="s11f${i}" opacity="0">${foldedSareeSVG(FCOL[i])}</g>`).join('') + `<g id="s11t" opacity="0">${foldedSareeSVG('#F0619A')}</g>` + EMO('s11e', 560, 600, '😂', 84),
  html: LBL('c11', 'Saas ki <span class="hl">ALMARI…</span> 👀', 'c11+2', 335, 62) + LBL('c11+2', 'DHADAAM! <span class="hl">SAREES!</span> 💥', 'c12', 335, 62) + BUB(540, 335, 'c12', 'Bahu… meri bhi <b>LIST</b> kar de! 😂', 56),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1345,
  upd(t) {
    const q = t - T('c11'), B = 1.35, s = t > T('c12'); almariDoors('s11a', E.back(clamp((q - .95) / .35))); for (let i = 0; i < 8; i++) op($('s11i' + i), q > B + .1 + i * .09 && i > 1 ? 0 : 1);
    FALL.forEach(([x, y, r], i) => { const u = clamp((q - B - i * .1) / .6); op($('s11f' + i), u > 0 ? 1 : 0); tf($('s11f' + i), lerp(770, x, u), lerp(760, y, u * u), 1, lerp(50 * (i % 2 ? 1 : -1), r, u)); });
    const u = clamp((q - 2) / .5), hd = toScene('s11s', [0, -560]); op($('s11t'), u > 0 ? 1 : 0); tf($('s11t'), lerp(700, hd[0], u), lerp(560, hd[1], u) - Math.sin(u * Math.PI) * 60, 1.05, s ? Math.sin(t * 5) * 4 : -6); popIn('s11e', t, T('c12') + .3);
    life('s11s', t, { mouth: s ? talkMouth(t, t < T('c13') - .3) : q > B ? 'o' : 'smile', brows: q > B && !s ? 'worry' : 'up', look: [s ? -.7 : .7, 0], tilt: 0, sway: .5, R: q < B ? PT : [60, 30], hR: 'open', L: s ? [50, -60] : DOWN, hL: 'open', seed: 43 }); life('s11n', t, Object.assign({ mouth: q > B ? 'big' : 'smile', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, seed: 9 }, MCL));
  }
});

// ================= S11 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, wornGridScreen('s13a', NISHA_EA.worn))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c13+1.02') + flash('s13fl'),
  html: LBL('c13', 'Woh <span class="hl">app</span>? 🤔', 'c13+1.02') + `<div class="title" style="top:340px;font-size:88px" data-t="c13+1.02">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('s13a-t' + i), 1); },
  upd(t) { wornGridPose('s13a', 4); tf($('s13r'), 540, 900, 1, t * 6); op($('s13a-real'), P(t, T('c13') + 1.02, .25)); flashAt('s13fl', t, T('c13') + 1.02, .6); }
});

// ================= S12 "Plans ₹49 se shuru" =================
addScene('c14', 'c16', {
  svg: BG('s14r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,860) scale(.76)">${phoneSVG('s14p', 0, 0, 560, 1000, wornGridScreen('s14a', NISHA_EA.worn))}</g>` + stand('s14k', NI, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="s14f" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c14', 'Aap bhi outfits <span class="hl">LIST</span> karo! 👗', 'c15', 325, 54) + LBL('c15', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  init() { op($('s14a-real'), 1); for (let i = 0; i < 4; i++) op($('s14a-t' + i), 1); },
  upd(t) { tf($('s14r'), 690, 860, 1, t * 5); wornGridPose('s14a', 4); popIn('s14f', t, T('c15') + .1); life('s14k', t, { mouth: talkMouth(t, t < T('c16') - .2), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});

// ================= S13 end card: Saas, Nisha, Karan with his shirts; comment box types RENT =================
addScene('c16', 9999, {
  svg: BG('s17r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s17u', SA, 205, feet(.7), .7) + stand('s17k', NISHA_EA.worn[0][0], 540, feet(.7), .7) + stand('s17a', KA, 835, feet(.7), .7) + G('s17s', shirts('s17sh')) + `<g transform="translate(540,470)"><g data-t="c16+0.1" data-k="pop">${commentBoxSVG('s17cb', 700)}</g></g>`,
  html: LBL('c16', 'Comment karo <span class="hl">RENT</span> 👇', 'c17', 320, 56) + LBL('c17', '<span class="hl">NAYI DULHAN</span> dost ko bhejo! 😂', '', 320, 54) + `<img id="s17wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s17wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s17r'), 540, 880, 1, t * 6); const c = Object.assign({ brows: 'up' }, MCL);
    life('s17u', t, Object.assign({ mouth: 'grin', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, seed: 41 }, c)); life('s17k', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 7 }, c)); const h = life('s17a', t, { brows: 'up', mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, L: DOWN, hL: 'open', R: [26, -14], hR: 'fist', seed: 17 }); atHand('s17s', 's17a', h.hr, 0, 4, Math.sin(t * 3) * 3, .54);
    commentType('s17cb', t, T('c16') + .5, 'RENT', 700, 7);
  }
});

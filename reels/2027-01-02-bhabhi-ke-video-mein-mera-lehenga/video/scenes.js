// ===== Bhabhi ke video mein mera lehenga (female: Nidhi, one voice) =====
// Nidhi (NIDHI_BV), Bhabhi (BHABHI_BV), her cousin Pinky in the video (PINKY_BV), Mummy (MUMMY_LT). App = "? ? ?" until the reveal (c11).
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
const NB = NIDHI_BV, BV = BHABHI_BV, MV = MUMMY_LT, sitY = sc => FLOOR + 30 - 340 * sc;
const SIT = o => dress(o, { pants: Object.assign({}, o.pants, { sit: true }) });
const ROOM = (id, x = 860) => homeBG(id, { noShelf: true, noClock: true, winX: x });
const SOFA = (x0, x1, sc) => loveseatSVG(x0, x1, FLOOR + 30 - 228 * sc, '#4E9C9A');
const VID = (id, sc = .2) => `<g transform="scale(${sc})">${phoneSVG(id, 0, 0, 560, 1000, weddingVideoScreen(id + 'v', PINKY_BV))}</g>`;
const DANCE = (id, t) => { const k = Math.sin(t * 5.2); life(id + '-m', t, { mouth: 'big', brows: 'up', look: [0, 0], tilt: k * 7, L: k > 0 ? [60, 128] : [118, 42], hL: 'open', R: k > 0 ? [118, 42] : [60, 128], hR: 'open', seed: 33 }); tf($(id + '-dn'), k * 22, -Math.abs(Math.sin(t * 5.2)) * 18, 1, k * 3); $(id + '-bar').setAttribute('width', 440 * ((t / 12) % 1)); };

// ================= S1 hook: Bhabhi's wedding video =================
addScene(0, 'c2', {
  svg: ROOM('s1b', 300) + SOFA(20, 650, .76) + stand('s1n', SIT(NB.home), 195, sitY(.76), .76) + stand('s1h', SIT(BV), 455, sitY(.76), .76) + `<g transform="translate(850,830) scale(.66)">${phoneSVG('s1p', 0, 0, 560, 1000, weddingVideoScreen('s1v', PINKY_BV))}</g>` + EMO('s1e', 90, 545, '😳', 88),
  html: `<div class="title" style="top:326px;font-size:56px" data-t="-1">Bhabhi ke <span class="g">MAAYKE</span> ki shaadi…<br>lehenga <span class="g">MERA</span> tha 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { const s = t > 2.97; DANCE('s1v', t); popIn('s1e', t, 3.1); life('s1h', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: CLASP, hL: 'open', seed: 15 }); life('s1n', t, { mouth: s ? 'o' : talkMouth(t, true), brows: 'up', look: [.9, 0], tilt: s ? 7 + Math.sin(t * 14) * 1.5 : Math.sin(t * 3) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 9 }); }
});

// ================= S2 the video, big =================
addScene('c2', 'c3', {
  svg: BG('s2r', '#F0E4FA', '#CDB6E8') + `<g transform="translate(540,870) scale(.92)">${phoneSVG('s2p', 0, 0, 560, 1000, weddingVideoScreen('s2v', PINKY_BV))}</g>` + sparks([[190, 560], [890, 600], [170, 1060], [905, 1100]], 'c2+0.3') + EMO('s2e', 905, 820, '👀', 110) + EMO('s2f', 175, 820, '🤫', 110),
  html: LBL('c2', 'Bhabhi ko pata bhi <span class="hl">NAHI!</span> 👀', '', 325, 60), noWm: true, cam: [1, 1.06], fy: 870, capY: 1390,
  upd(t) { tf($('s2r'), 540, 880, 1, t * 6); DANCE('s2v', t); popIn('s2e', t, T('c2') + .5); popIn('s2f', t, T('c2') + .9); }
});

// ================= S3 flashback: Nidhi wore it at her cousin's sangeet =================
addScene('c3', 'c3b', {
  svg: functionBG('sangeet', 's3b') + `<circle cx="540" cy="850" r="380" fill="url(#glow)" opacity=".6"/>` + G('s3w', stand('s3n', NB.lilac, 540, feet(.92), .92)) + sparks([[250, 620], [830, 600], [220, 980], [860, 1000]], 'c3+0.4'),
  html: LBL('c3', '<span class="hl">LILAC</span> mirror work… 💜', 'c3+2.1', 325, 62) + LBL('c3+2.1', 'Sirf <span class="hl">1 BAAR</span> pehna tha! 💃', '', 325, 62), noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { const k = Math.sin(t * 5); tf($('s3w'), k * 24, -Math.abs(k) * 14); life('s3n', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: k * 6, L: k > 0 ? [60, 128] : [118, 42], hL: 'open', R: k > 0 ? [118, 42] : [60, 128], hR: 'open', seed: 9 }); }
});
addScene('c3b', 'c4', {
  svg: BG('s3r', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,845) scale(.78)">${phoneSVG('s3p', 0, 0, 560, 1000, rentListingScreen('s3a', NB.lilac, '#EADDF8', 'Lilac Lehenga', '✨ Mirror work', 'Listed ✓'))}</g>` + stand('s3m', NB.home, 210, feet(.84), .84),
  html: LBL('c3b', 'App pe <span class="hl">LIST</span> kar diya ✅', '', 325, 62), noWm: true, cam: [1, 1.03], fy: 870, capY: 1330,
  init() { op($('s3a-pl'), 1); },
  upd(t) { tf($('s3r'), 690, 860, 1, t * 5); popIn('s3a-b', t, T('c3b') + .5); life('s3a-m', 3, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: -3, L: DOWN, hL: 'open', R: [58, -128], hR: 'open', sway: 0, seed: 3 }); life('s3m', t, { mouth: talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 9 }); }
});

// ================= S4 Bhabhi: "Meri cousin PINKY!" 😍 =================
addScene('c4', 'c5', {
  svg: ROOM('s4b') + stand('s4n', NB.home, 250, feet(.84), .84) + stand('s4h', BV, 745, feet(.84), .84) + G('s4p', VID('s4v')) + EMO('s4e', 72, 560, '😶', 84),
  html: BUB(540, 325, 'c4+0.6', 'Meri cousin <b>PINKY</b> kitni sundar! 😍', 54, 'c4+3.79') + BUB(540, 325, 'c4+3.79', '<b>RENT</b> pe liya tha usne! 🛍️', 60),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { popIn('s4e', t, T('c4') + 3.9); DANCE('s4vv', t); const h = life('s4h', t, { mouth: talkMouth(t, t < T('c5') - .4), brows: 'up', look: [-.6, 0], tilt: Math.sin(t * 5) * 5, L: [52, 70], hL: 'fist', R: CLASP, hR: 'open', seed: 15 }); atHand('s4p', 's4h', h.hl, -14, -46, -5); life('s4n', t, Object.assign({ mouth: 'flat', brows: 'up', look: [.9, 0], tilt: 3, seed: 9 }, MCL)); }
});

// ================= S5 comments =================
addScene('c5', 'c6', {
  svg: BG('s5r', '#FCE9C8', '#EFCB8B') + stand('s5n', NB.home, 200, feet(.72) - 60, .72) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Haan 😂', 'Kai baar 🤯', 'Abhi tak nahi 🙈'])}</g>`,
  html: LBL('c5', '<span class="hl">"DUNIYA GOL HAI"</span> moment? 👇', '', 340, 52), noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s5r'), 540, 880, 1, t * 6); commentChips('s5c', 3, t, T('c5') + .5, .6, -60, 1080); life('s5n', t, { mouth: talkMouth(t, t < T('c6') - .4), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 9 }); }
});

// ================= S6 softly: "wo lehenga MERA hai" / S7 "KYA?!" =================
const PAIR = p => ROOM(p + 'b') + stand(p + 'n', NB.home, 285, feet(.86), .86) + stand(p + 'h', BV, 785, feet(.86), .86);
addScene('c6', 'c7', {
  svg: PAIR('s6') + EMO('s6e', 535, 600, '🤫', 84),
  html: LBL('c6', 'Maine <span class="hl">DHEERE</span> se bola… 🤏', 'c6+1.37', 325, 58) + BUB(540, 325, 'c6+1.37', 'Bhabhi… 😅', 66, 'c6+2.2') + BUB(540, 325, 'c6+2.2', 'Wo lehenga <b>MERA</b> hai 😌', 62),
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1320,
  upd(t) { popIn('s6e', t, T('c6') + .4); life('s6n', t, { mouth: talkMouth(t, t < T('c7') - .3), brows: 'up', look: [.8, 0], tilt: 6 + Math.sin(t * 3) * 3, R: [62, 122], hR: 'open', L: CLASP, hL: 'open', seed: 9 }); life('s6h', t, Object.assign({ mouth: t > T('c6') + 2.6 ? 'o' : 'smile', brows: 'up', look: [-.8, 0], tilt: -4, seed: 15 }, MCL)); }
});
addScene('c7', 'c8', {
  svg: PAIR('s7') + G('s7p', VID('s7v', .17)) + EMO('s7e', 540, 475, '😱', 96) + flash('s7f'),
  html: BUB(540, 325, 'c7', '<b>KYA?!</b> 😱', 84, 'c7+0.7') + BUB(540, 325, 'c7+0.7', '<b>TERA</b> lehenga?! 🤯', 74),
  noWm: true, cam: [1.02, 1.09], fy: 860, capY: 1320,
  upd(t) { const q = t - T('c7'), j = Math.sin(t * 26) * Math.max(0, 6 - q * 4); flashAt('s7f', t, T('c7'), .5); popIn('s7e', t, T('c7') + .1); DANCE('s7vv', t); const h = life('s7h', t, { mouth: q < .5 ? 'big' : talkMouth(t, t < T('c8') - .3), brows: 'up', look: [-.9, 0], tilt: -5 + j, L: [52, 70], hL: 'fist', R: CLASP, hR: 'open', seed: 15 }); atHand('s7p', 's7h', h.hl, -12, -40, -6); life('s7n', t, Object.assign({ mouth: 'grin', brows: 'up', look: [.8, 0], tilt: 6, blush: 1, seed: 9 }, MCL)); }
});

// ================= S8 the maayka group =================
addScene('c8', 'c10', {
  svg: BG('s8r', '#FFE9F0', '#F4BFD2', 700) + `<g transform="translate(715,845) scale(.8)">${phoneSVG('s8p', 0, 0, 560, 1000, groupChatScreen('Maayka Family 👨‍👩‍👧', 'Pinky, Mummy, Chachi…', [{ me: true, lines: ['Pinky ka lehenga…', 'meri NANAD ka hai! 😍'], at: 'c8+2.4', fs: 36 }, { who: 'Pinky', col: '#8E4FC0', lines: ['Wah! 👏'], at: 'c9+0.9', fs: 36 }, { who: 'Chachi', col: '#C0262D', lines: ['Nanad ki CHOICE! 🔥'], at: 'c9+1.7', fs: 36 }, { who: 'Mausi', col: '#1F8A5B', lines: ['Humein bhi chahiye!', '🙋‍♀️🙋‍♀️'], at: 'c9+2.3', fs: 36 }]))}</g>` + stand('s8h', BV, 205, feet(.84), .84),
  html: LBL('c8', 'Turant <span class="hl">GROUP</span> mein message! 📲', 'c9', 325, 54) + LBL('c9', '"<span class="hl">NANAD</span> ki choice!" 🔥', '', 325, 62), noWm: true, cam: [1, 1.05], fy: 870, capY: 1320,
  upd(t) { tf($('s8r'), 700, 880, 1, t * 5); const ty = t < T('c8') + 2.4; life('s8h', t, { mouth: t > T('c9') ? 'big' : talkMouth(t, true), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: ty ? [72 + Math.sin(t * 22) * 5, -14] : PT, hR: 'point', L: CLASP, hL: 'open', seed: 15 }); }
});

// ================= S10 Mummy: "DONO gharon ko jod diya" 💕 =================
addScene('c10', 'c11', {
  svg: ROOM('s10b') + stand('s10n', NB.home, 215, feet(.8), .8) + stand('s10h', BV, 865, feet(.8), .8) + stand('s10m', MV, 540, feet(.8), .8) + ['s10i', 's10j'].map((id, i) => `<g transform="translate(${[378, 702][i]},520) scale(.55)">${heartBurstSVG(id, 7)}</g>`).join(''),
  html: LBL('c10', 'Mummy <span class="hl">MUSKURAYI…</span> 😊', 'c10+1.07', 325, 62) + BUB(540, 325, 'c10+1.07', 'Dekha? 😌', 66, 'c10+1.77') + BUB(540, 325, 'c10+1.77', '<b>DONO</b> gharon ko jod diya! 💕', 58),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1320,
  upd(t) { const q = t - T('c10'); heartBurst('s10i', 7, t, T('c10') + 2.6); heartBurst('s10j', 7, t, T('c10') + 2.9); life('s10m', t, { mouth: q > 1 ? talkMouth(t, t < T('c11') - .3) : 'smile', brows: 'up', look: [Math.sin(t * 2) * .7, 0], tilt: Math.sin(t * 3) * 4, L: [46, -20], hL: 'open', R: [46, -20], hR: 'open', seed: 21 }); life('s10n', t, Object.assign({ mouth: 'grin', brows: 'up', look: [.7, 0], tilt: 6, blush: 1, seed: 9 }, MCL)); life('s10h', t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: -6, blush: 1, seed: 15 }, MCL)); }
});

// ================= the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('rvr', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('rvp', 0, 0, 560, 1000, wornGridScreen('rva', [[NB.lilac, '#EADDF8'], [NB.navy, '#FBE3C0'], [NB.peach, '#CFE6F2'], [NB.green, '#FAD3DC']]))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c11+0.94') + flash('rvf'),
  html: LBL('c11', 'Woh <span class="hl">app</span>? 🤔', 'c11+0.94') + `<div class="title" style="top:340px;font-size:88px" data-t="c11+0.94">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('rva-t' + i), 1); },
  upd(t) { wornGridPose('rva', 4); tf($('rvr'), 540, 900, 1, t * 6); op($('rva-real'), P(t, T('c11') + 0.94, .25)); flashAt('rvf', t, T('c11') + 0.94, .6); }
});

// ================= "Plans ₹49 se shuru" =================
addScene('c12', 'c14', {
  svg: BG('plr', '#E3F0E4', '#BFDCC2', 690) + `<g transform="translate(720,860) scale(.76)">${phoneSVG('plp', 0, 0, 560, 1000, wornGridScreen('pla', [[NB.lilac, '#EADDF8'], [NB.navy, '#FBE3C0'], [NB.peach, '#CFE6F2'], [NB.green, '#FAD3DC']]))}</g>` + stand('plk', NB.home, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="plc" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c12', 'Apne <span class="hl">OUTFITS</span> list karo! 👗', 'c13', 325, 54) + LBL('c13', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1310,
  init() { op($('pla-real'), 1); for (let i = 0; i < 4; i++) op($('pla-t' + i), 1); },
  upd(t) { tf($('plr'), 690, 860, 1, t * 5); wornGridPose('pla', 4); popIn('plc', t, T('c13') + .1); life('plk', t, { mouth: talkMouth(t, t < T('c14') - .2), brows: 'up', look: [.5, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});

// ================= end card; the comment box types RENT =================
addScene('c14', 9999, {
  svg: BG('ecr', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('ec0', BV, 205, feet(.7), .7) + stand('ec1', NB.home, 540, feet(.7), .7) + stand('ec2', MV, 875, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c14+0.1" data-k="pop">${commentBoxSVG('ecb', 700)}</g></g>`,
  html: LBL('c14', 'Comment karo <span class="hl">RENT</span> 👇', 'c15', 320, 56) + LBL('c15', 'Ye reel <span class="hl">BHABHI</span> ko bhejo! 💕', '', 320, 52) + `<img id="ecw" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('ecw').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('ecr'), 540, 880, 1, t * 6); life('ec0', t, { mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, R: CLASP, hR: 'open', L: HI_W(t), hL: 'open', seed: 15 }); life('ec1', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 9 }, MCL)); life('ec2', t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, seed: 21 }, MCL)); commentType('ecb', t, T('c14') + .5, 'RENT', 700, 7); }
});

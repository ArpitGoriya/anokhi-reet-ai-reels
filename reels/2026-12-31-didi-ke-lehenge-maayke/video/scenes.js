// ===== Didi sasural gayi, lehenge maayke mein 🥹 (female: Pihu, one voice) =====
// Pihu (PIHU_DL), Didi Riya (RIYA_DL.saree / .bride / .worn), Mummy (MUMMY_SC, green). No rupee amounts or payout promises.
// App = "? ? ?" until the reveal (c15). App photos show the outfits being worn.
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

const PH = PIHU_DL, RS = RIYA_DL.saree, MU = MUMMY_SC;
const HANG = LEH_DL.map(L => LH(L, 225));
const TAGS = ['Sagai 💍', 'Haldi 💛', 'Sangeet 💃', 'Cousin 1 ✨', 'Cousin 2 ✨', 'Cousin 3 ✨'];
const ALM = (id, x, sc) => `<g transform="translate(${x},${FLOOR + 14}) scale(${sc})">${taggedAlmariSVG(id, HANG, TAGS)}</g>`;
// Didi's framed wedding photo, centred on (x, y)
const FRAME = (id, x, y, w = 140, h = 184) => framedPhotoSVG(id, x, y, w, h, `<g transform="translate(${x},${y + h * .05}) scale(${h / 1060})">${person(id + '-m', RIYA_DL.bride)}</g>`, '#F9D9E3');
const framePose = id => life(id + '-m', 1, { mouth: 'smile', brows: 'up', look: [0, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', sway: 0, seed: 21 });
// Didi in her sasural, lifted so her feet stay above the call's hang-up button
const SASURAL = (id) => `<rect y="-900" width="${W}" height="1000" fill="${C.wall || '#F6E8CF'}"/><g transform="translate(0,-235)">${homeBG(id + 'h', { noShelf: true, noClock: true, noMirror: true })}${stand(id, RS, 540, feet(1.25), 1.25)}</g>`;
const CALL = (id, x, y) => `<g transform="translate(${x},${y})">${videoCallSVG(id, 500, 780, 'Riya Didi 💕', SASURAL(id + 'd'), { sub: 'Video call' })}</g>`;

// ================= S1 hook: Pihu at Didi's almari, six lehengas glowing, Didi's framed photo on the wall 🥹 =================
addScene(0, 'c2', {
  svg: HOME('s1h') + FRAME('s1f', 408, 600, 118, 158) + ALM('s1a', 780, .84) + stand('s1p', PH, 190, feet(.8), .8),
  html: `<div class="title" style="top:315px;font-size:56px" data-t="-1">Didi <span class="g">SASURAL</span> gayi…<br>lehenge <span class="g">MAAYKE</span> mein 🥹</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { framePose('s1f'); op($('s1a-glow'), .55 + .25 * Math.sin(t * 3)); life('s1p', t, { mouth: talkMouth(t, true), brows: 'worry', look: [.8, 0], tilt: Math.sin(t * 2) * 3, R: PT, hR: 'open', L: DOWN, seed: 5 }); }
});

// ================= S2 two homes: Didi in her SASURAL, her lehengas in the MAAYKA =================
addScene('c2', 'c3', {
  svg: `<rect width="${W}" height="${H}" fill="#F9D9E3"/><rect x="430" width="650" height="${H}" fill="#F6E7CF"/><rect y="${FLOOR}" width="430" height="${H - FLOOR}" fill="#D58FA6"/><rect x="430" y="${FLOOR}" width="650" height="${H - FLOOR}" fill="#A47444"/><path d="M430,0 V${H}" stroke="${C.gold}" stroke-width="12"/>` + ALM('s2a', 758, .82) + stand('s2d', RS, 200, feet(.78), .78),
  html: BUB(215, 415, 'c2+0.2', '<b>SASURAL</b> 🏡', 46) + BUB(758, 415, 'c2+1.4', '<b>MAAYKA</b> 👗', 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1262,
  upd(t) { op($('s2a-glow'), P(t, T('c2') + 1.4, .4) * .8); life('s2d', t, { mouth: 'smile', brows: 'up', look: [t > T('c2') + 1.4 ? .8 : 0, 0], tilt: Math.sin(t * 3) * 3, R: [118 + Math.sin(t * 9) * 8, 42], hR: 'open', L: DOWN, seed: 21 }); }
});

// ================= S3 function tags on the six lehengas =================
addScene('c3', 'c5', {
  svg: HOME('s3h') + ALM('s3a', 705, 1) + stand('s3p', PH, 170, feet(.8), .8),
  html: LBL('c3', 'Har function ka <span class="hl">EK</span> 💃', 'c4', 335, 52) + LBL('c4', 'Poore <span class="hl">6 LEHENGE!</span> 😳', '', 335, 62),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    const at = [.05, .65, 1.2, 1.9, 2.15, 2.4]; at.forEach((a, i) => popIn('s3a-g' + i, t, T('c3') + a)); op($('s3a-glow'), .6);
    life('s3p', t, { mouth: talkMouth(t, t < T('c5') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S4 Mummy touches them gently: "Riya ke kapde hain… SAMBHAL ke rakhna" 🥺 =================
addScene('c5', 'c6', {
  svg: HOME('s4h') + ALM('s4a', 780, .84) + stand('s4m', MU, 225, feet(.8), .8),
  html: LBL('c5', 'Mummy… <span class="hl">ROZ</span> 🥺', 'c5+2.3', 335, 54) + BUB(540, 330, 'c5+2.3', 'Riya ke kapde hain…<br><b>SAMBHAL</b> ke rakhna 🥺', 50),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1262,
  upd(t) { op($('s4a-glow'), .5); life('s4m', t, { mouth: talkMouth(t, t > T('c5') + 2.3 && t < T('c6') - .3), brows: 'worry', look: [.7, .1], tilt: 4 + Math.sin(t * 2) * 3, R: [84 + Math.sin(t * 2.4) * 5, -26], hR: 'open', L: CLASP, hL: 'open', seed: 41 }); }
});

// ================= S5 comments: Didi ke kapde maayke mein? 👇 =================
addScene('c6', 'c7', {
  svg: BG('s5r', '#FCE9C8', '#EFCB8B') + stand('s5p', PH, 220, feet(.7) - 60, .7) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Haan 🥹', 'Mere bhi 😅', 'Didi le gayi 😂'])}</g>`,
  html: LBL('c6', 'Didi ke kapde <span class="hl">MAAYKE</span> mein? 👇', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1225,
  upd(t) { tf($('s5r'), 540, 880, 1, t * 6); commentChips('s5c', 3, t, T('c6') + .3, .6, -60, 1080); life('s5p', t, { mouth: talkMouth(t, t < T('c7') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 5 }); }
});

// ================= S6 the video call: "Didi, ye lehenge RENT pe daal dein? 🤔" =================
addScene('c7', 'c9', {
  svg: HOME('s6h') + CALL('s6c', 735, 818) + stand('s6p', PH, 215, feet(.8), .8),
  html: LBL('c7', '📹 Didi ko <span class="hl">VIDEO CALL</span>', 'c8', 325, 52) + BUB(540, 325, 'c8', 'Ye lehenge <b>RENT</b> pe daal dein? 🤔', 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    const q = t > T('c8'); life('s6cd', t, { mouth: q ? 'o' : 'grin', brows: 'up', look: [-.5, 0], tilt: Math.sin(t * 3) * 4, L: q ? CLASP : UP, hL: 'open', R: DOWN, seed: 21 });
    life('s6p', t, { mouth: talkMouth(t, t < T('c9') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 3) * 4, R: PT, hR: 'open', L: DOWN, seed: 5 });
  }
});

// ================= S7 at Didi's sasural: "Haan, DAAL de! 😄" =================
addScene('c9', 'c10', {
  svg: homeBG('s7h', { noShelf: true, noClock: true, noMirror: true, noWindow: true }) + `<rect width="${W}" height="${FLOOR}" fill="#E8709F" opacity=".12"/><g transform="translate(790,790)">${videoCallSVG('s7c', 420, 720, 'Pihu 💕', `<rect y="-900" width="${W}" height="1000" fill="${C.wall || '#F6E8CF'}"/><g transform="translate(0,-300)">${homeBG('s7g', { noShelf: true, noClock: true, noMirror: true, noWindow: true })}${stand('s7p', PH, 540, feet(1.25), 1.25)}</g>`, { sub: 'Video call' })}</g>` + stand('s7d', RS, 290, feet(.88), .88),
  html: BUB(540, 330, 'c9+0.85', 'Haan, <b>DAAL</b> de! 😄', 62),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    life('s7d', t, { mouth: talkMouth(t, t > T('c9') + .8 && t < T('c10') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 4) * 5, R: [88 + Math.sin(t * 8) * 8, -20], hR: 'open', L: DOWN, hL: 'open', seed: 21 });
    life('s7p', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], tilt: Math.sin(t * 5) * 5, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S8 the app "? ? ?": six outfits, worn in the photos, Listed ✓ =================
addScene('c10', 'c11', {
  svg: HOME('s8h') + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s8p', 0, 0, 560, 1000, wornGrid6Screen('s8a', RIYA_DL.worn, 'Riya ke outfits 👗'))}</g>` + stand('s8m', PH, 215, feet(.8), .8),
  html: LBL('c10', 'Ek <span class="hl">APP</span> pe… 📲', 'c10+1.2', 325, 54) + LBL('c10+1.2', '<span class="hl">DIDI KE NAAM</span> se 💕', '', 325, 58),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { wornGridPose('s8a', 6); for (let i = 0; i < 6; i++) popIn('s8a-t' + i, t, T('c10') + .3 + i * .42); life('s8m', t, { mouth: talkMouth(t, t < T('c11') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 5 }); }
});

// ================= S9 one month later: the phone rings, "Didi 💕" =================
addScene('c11', 'c12', {
  svg: HOME('s9h') + `<g transform="translate(160,530)"><g id="s9k" opacity="0"><g transform="scale(.8)">${calendarSVG('s9c', 'MAHINA', '+1')}</g></g></g>` + `<g transform="translate(790,850)"><g id="s9r"><g transform="scale(.7)">${phoneSVG('s9p', 0, 0, 560, 1000, incomingCallScreen('s9i', 'Didi 💕', RS))}</g></g></g>` + stand('s9m', PH, 400, feet(.72), .72),
  html: LBL('c11', '<span class="hl">1 mahina</span> baad 📅', '', 325, 58),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) { popIn('s9k', t, T('c11') + .1); life('s9i-m', t, { mouth: 'grin', brows: 'up', look: [0, 0], L: DOWN, R: DOWN, sway: 0, seed: 21 }); const g = t > T('c11') + .9; tf($('s9r'), 0, 0, 1, g ? Math.sin(t * 38) * 2.2 : 0); life('s9m', t, { mouth: g ? 'grin' : 'smile', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: g ? PT : DOWN, hR: 'open', L: DOWN, seed: 5 }); }
});

// ================= S10 Didi laughing: "Shaadi ke baad bhi MAAYKE se pocket money! 😂" =================
addScene('c12', 'c13', {
  svg: HOME('s10h') + CALL('s10c', 735, 818) + stand('s10p', PH, 215, feet(.8), .8) + EMO('s10e', 390, 560, '😂', 80),
  html: BUB(540, 325, 'c12+0.5', 'Shaadi ke baad bhi <b>MAAYKE</b> se<br><b>POCKET MONEY!</b> 😂', 46),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    popIn('s10e', t, T('c12') + 1.9); life('s10cd', t, { mouth: talkMouth(t, t < T('c13') - .4) === 'smile' ? 'big' : talkMouth(t, t < T('c13') - .4), brows: 'up', look: [-.4, 0], tilt: Math.sin(t * 6) * 6, L: UP, hL: 'open', R: CLASP, hR: 'open', seed: 21 });
    life('s10p', t, { mouth: t > T('c12') + 1.6 ? 'big' : 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 7) * 5, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S11 Mummy, happy tears, beside Didi's photo 🥹 =================
addScene('c13', 'c15', {
  svg: HOME('s11h') + FRAME('s11f', 545, 720, 220, 300) + stand('s11m', MU, 235, feet(.8), .8) + stand('s11p', PH, 860, feet(.8), .8) + EMO('s11e', 700, 540, '💕', 76),
  html: BUB(540, 330, 'c13+1.55', 'Beti <b>SASURAL</b> mein hai… 🥹', 50, 'c14') + BUB(540, 330, 'c14', '<b>MAAYKA</b> aaj bhi uska<br><b>KHAYAL</b> rakh raha hai 🥹', 50),
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1300,
  upd(t) {
    framePose('s11f'); popIn('s11e', t, T('c14') + .8); tears('s11m', t, true);
    life('s11m', t, { mouth: talkMouth(t, t > T('c13') + 1.5 && t < T('c15') - .3), brows: 'worry', look: [.7, 0], tilt: 3 + Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 41 });
    life('s11p', t, { mouth: 'smile', brows: 'worry', look: [-.7, 0], tilt: -5 + Math.sin(t * 2) * 2, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S12 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, wornGrid6Screen('s12a', RIYA_DL.worn, 'Riya ke outfits 👗'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.95') + flash('s12fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.95') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.95">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 6; i++) op($('s12a-t' + i), 1); },
  upd(t) { wornGridPose('s12a', 6); tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c15') + .95, .25)); flashAt('s12fl', t, T('c15') + .95, .6); }
});

// ================= S13 end card: Didi, Pihu, Mummy; comment box types RENT =================
addScene('c16', 9999, {
  svg: BG('s13r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s13d', RS, 215, feet(.7), .7) + stand('s13p', PH, 540, feet(.7), .7) + stand('s13u', MU, 865, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c16', 'Apne outfits <span class="hl">RENT</span> pe dene hain? 💃', 'c17+1.2', 320, 46) + LBL('c17+1.2', '<span class="hl">DIDI</span> ko bhejo 💕', '', 320, 56) + `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 880, 1, t * 6); const c = { L: CLASP, hL: 'open', R: CLASP, hR: 'open', brows: 'up' };
    life('s13d', t, Object.assign({ mouth: 'grin', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, seed: 21 }, c)); life('s13p', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 5 }, c)); life('s13u', t, Object.assign({ mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, seed: 41 }, c));
    commentType('s13cb', t, T('c16') + 1.5, 'RENT', 700, 7);
  }
});

// ===== Mummy ki DIARY mein har outfit ka HISAAB 📒😂 (female: Riya, one voice) =====
// Riya (RIYA_DI), Mummy (MUMMY_DI) with her fat red diary. OUT_DI = the same six outfits in the diary, almari and app.
// No rupee figures or booking counts. App = "? ? ?" until the reveal.
const RI = RIYA_DI, MU = MUMMY_DI;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const flashAt = (id, t, at, k = .9) => { const f = t - at; op($(id), f > 0 && f < .3 ? (1 - f / .3) * k : 0); };
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const ROWS = [[OUT_DI(0, 122), 'Peela sharara', 'Mausi ki beti ki haldi'], [OUT_DI(1, 122), 'Laal lehenga', 'Chachu ki shaadi'], [OUT_DI(2, 122), 'Peach suit', 'Bua ke bete ki sagai']];
const SIX = h => [0, 1, 2, 3, 4, 5].map(i => OUT_DI(i, h));
// Mummy on the left, a big diary page on the right (scale .76)
const PAGE = (id, inner) => `<rect width="${W}" height="${H}" fill="#F6E6CC"/>${rosettes(id + 'r', 640, 860, .13, '#E3C592')}<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#E3C69B"/><path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="5"/><g transform="translate(700,800) scale(.76)"><g id="${id}g">${inner}</g></g>`;
const write = (p, k) => tf($(p), lerp(0, 210, k), Math.sin(k * 40) * 6);

// ================= S1 hook: Mummy opens the fat red diary "Riya ke outfits"; Riya peeks, shocked 😳 =================
addScene(0, 'c2', {
  svg: HOME('s1h') + stand('s1r', RI, 800, feet(.78), .78) + stand('s1m', MU, 360, feet(.82), .82) + `<g id="s1d">${openDiarySVG()}</g>` + EMO('s1e', 975, 600, '😳', 74),
  html: `<div class="title" style="top:335px;font-size:56px" data-t="-1">Mummy ki <span class="g">DIARY</span> mein<br>har outfit ka HISAAB 📒😂</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const A = life('s1m', t, { mouth: 'grin', brows: 'up', look: [t % 3 > 1.6 ? .7 : 0, .3], tilt: Math.sin(t * 2) * 3, R: [50, -20], hR: 'fist', L: [50, -20], hL: 'fist', seed: 41 }), a = toScene('s1m', A.hr), b = toScene('s1m', A.hl); tf($('s1d'), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 24, .92, Math.sin(t * 2) * 1.5);
    life('s1r', t, { mouth: t < 1.5 ? 'shock' : talkMouth(t, t < T('c2') - .3), brows: 'worry', look: [-.9, .4], tilt: -7, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 }); popIn('s1e', t, -.4);
  }
});

// ================= S2 the diary page: three rows written in with the voice ✓ =================
addScene('c2', 'c5', {
  svg: PAGE('s2', diaryPageSVG('s2p', 'Riya ke outfits', ROWS)) + stand('s2m', MU, 180, feet(.74), .74) + `<g transform="translate(560,0)"><g id="s2n">${penSVG()}</g></g>`,
  html: LBL('c2', 'Outfit <span class="hl">+</span> Shaadi <span class="hl">✓</span>', 'c3', 340, 52) + LBL('c3', 'Sab <span class="hl">LIKHA</span> hai! 😳', 'c4', 340, 52) + LBL('c4', 'EK BHI nahi <span class="hl">BHOOLTI</span> 😂', '', 340, 52),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) {
    tf($('s2r'), 640, 860, 1, t * 4); const n = t < T('c3') ? 0 : t < T('c4') ? 1 : 2, S = [T('c2'), T('c3'), T('c4')];
    [0, 1, 2].forEach(i => { op($('s2p-r' + i), P(t, S[i], .25)); popIn('s2p-k' + i, t, S[i] + 1.35); }); const k = clamp((t - S[n] - .1) / 1.2), y = 800 + (-80 + n * 176 + (k < .5 ? 0 : 54)) * .76; tf($('s2n'), lerp(-20, 260, (k * 2) % 1.0001), y + Math.sin(t * 40) * (k < 1 ? 5 : 0), .8);
    life('s2m', t, { mouth: 'smile', brows: 'up', look: [.9, 0], tilt: Math.sin(t * 2.4) * 3, R: [66, -100 + n * 14], hR: 'point', L: [9, -14], seed: 41 });
  }
});

// ================= S3 "Taaki REPEAT na ho 🧐": Mummy taps the diary, Riya nods =================
addScene('c5', 'c6', {
  svg: HOME('s3h') + stand('s3m', MU, 370, feet(.84), .84) + `<g id="s3d">${closedDiarySVG('HISAAB')}</g><g id="s3p">${penSVG()}</g>` + stand('s3r', RI, 800, feet(.8), .8) + EMO('s3e', 590, 610, '🧐', 72),
  html: BUB(540, 380, 'c5+0.2', 'Taaki kabhi <b>REPEAT</b> na ho! 🧐', 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const A = life('s3m', t, { mouth: 'smirk', brows: 'up', look: [.8, 0], tilt: 4, L: [46, -70], hL: 'fist', R: [40, -120 + Math.abs(Math.sin(t * 6)) * 24], hR: 'fist', seed: 41 }), b = toScene('s3m', A.hl); tf($('s3d'), b[0] + 10, b[1] + 6, .72, -6); atHand('s3p', 's3m', A.hr, -16, 30, 20, .8);
    life('s3r', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'worry', look: [-.8, 0], tilt: Math.sin(t * 5) * 5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 }); popIn('s3e', t, T('c5') + .4);
  }
});

// ================= S4 comments — "Aapki Mummy bhi HISAAB rakhti hain? 👇" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>` + rosettes('s4r', 540, 900, .14, '#BFDDEE') + stand('s4y', RI, 220, feet(.76), .76) + `<g transform="translate(560,0)">${commentChipsSVG('s4c', ['Haan 😂', 'Dimaag mein 🧠', 'Photos se 📸', 'Sab yaad hai 😭'])}</g>`,
  html: LBL('c6', 'Aapki Mummy bhi <span class="hl">HISAAB</span> rakhti hain? 👇', '', 340, 41),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s4r'), 540, 900, 1, t * 6); commentChips('s4c', 4, t, T('c6') + .1, .5, -60, 1080); life('s4y', t, { mouth: talkMouth(t, t < T('c7') - .4), brows: 'up', look: [.3, 0], L: [9, -14], R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S5 the open almari: every outfit "Dekha hua" → "Ek bhi NAYA nahi bacha! 😤" =================
addScene('c7', 'c9', {
  svg: HOME('s5h') + `<g transform="translate(742,${FLOOR + 10}) scale(.92)">${openAlmariSVG('s5a', SIX(200))}</g>` + stand('s5m', MU, 232, feet(.78), .78) + `<g id="s5d">${openDiarySVG()}</g>`,
  html: LBL('c7', 'Phir <span class="hl">EK DIN</span>… 📒', 'c8', 330, 52) + BUB(540, 375, 'c8', 'Har outfit kisi na kisi ne <b>DEKH</b> liya hai!', 41, 'c8+3.6') + BUB(540, 375, 'c8+3.6', 'Ek bhi <b>NAYA</b> nahi bacha! 😤', 52),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) {
    const v = t >= T('c8'), z = t >= T('c8') + 3.6; [0, 1, 2, 3, 4, 5].forEach(i => { const a = T('c8') + .9 + i * .42, k = P(t, a, .3, E.back); op($('s5a-d' + i), t > a ? 1 : 0); tf($('s5a-d' + i), 0, 0, k, Math.sin(t * 2 + i) * 4); });
    const A = life('s5m', t, { mouth: talkMouth(t, v && t < T('c9') - .3), brows: z ? 'angry' : 'up', look: [v ? .8 : 0, v ? 0 : .5], tilt: z ? Math.sin(t * 6) * 3 : 2, R: [44, -10], hR: 'fist', L: [44, -10], hL: 'fist', seed: 41 }), a = toScene('s5m', A.hr), b = toScene('s5m', A.hl); tf($('s5d'), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 14, .62, Math.sin(t * 2) * 2);
  }
});

// ================= S6 the last page is full ✍️ =================
addScene('c9', 'c10', {
  svg: PAGE('s6', fullPageSVG('s6p')) + stand('s6m', MU, 180, feet(.74), .74) + `<g id="s6s" opacity="0">${rubberStampSVG('PAGE FULL', '#D9363E', 66)}</g>`,
  html: LBL('c9', 'Aakhri panna… <span class="hl">FULL!</span> ✍️', '', 340, 54),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1290,
  upd(t) { tf($('s6r'), 640, 860, 1, t * 4); for (let i = 0; i < 9; i++) op($('s6p-l' + i), P(t, T('c9') + .1 + i * .14, .1)); stampIn($('s6s'), t, T('c9') + 1.5, 700, 850, -4); life('s6m', t, { mouth: t > T('c9') + 1.5 ? 'shock' : 'o', brows: 'worry', look: [.9, 0], tilt: Math.sin(t * 3) * 4, R: t > T('c9') + 1.5 ? [110, -120] : [100, -80], hR: 'open', L: [9, -14], seed: 41 }); }
});

// ================= S7 Riya 💡: "KISI AUR ke liye toh NAYE hain! ✨": the tags flip =================
addScene('c10', 'c11', {
  svg: HOME('s7h') + `<g transform="translate(742,${FLOOR + 10}) scale(.92)">${openAlmariSVG('s7a', SIX(200))}</g>` + stand('s7r', RI, 220, feet(.8), .8) + EMO('s7e', 330, 560, '💡', 84),
  html: LBL('c10', 'Maine <span class="hl">SOCHA</span>… 🤔', 'c10+0.95', 330, 52) + BUB(540, 375, 'c10+0.95', 'Rishtedaaron ne <b>DEKHE</b>…', 48, 'c10+3.2') + BUB(540, 375, 'c10+3.2', '<b>KISI AUR</b> ke liye toh NAYE hain! ✨', 44),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) {
    const n = t >= T('c10') + 3.2; popIn('s7e', t, T('c10') + 3.1); [0, 1, 2, 3, 4, 5].forEach(i => { const a = T('c10') + 3.25 + i * .12, k = P(t, a, .28, E.back); op($('s7a-d' + i), t < a ? 1 : 0); op($('s7a-n' + i), t >= a ? 1 : 0); tf($('s7a-n' + i), 0, 0, Math.max(.2, k)); tf($('s7a-d' + i), 0, 0, 1, Math.sin(t * 2 + i) * 4); });
    life('s7r', t, { mouth: talkMouth(t, t < T('c11') - .2), brows: n ? 'up' : 'norm', look: [n ? .8 : .3, n ? 0 : -.6], tilt: n ? 0 : 6, R: n ? [100, -110] : [30, -150], hR: 'point', L: [60, -100], hL: 'open', seed: 7 });
  }
});

// ================= S8 the app "? ? ?": the same six outfits, Listed ✓ =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>${rosettes('s8r', 680, 880, .14, '#BFDDEE')}${stand('s8u', RI, 200, feet(.74), .74)}<g transform="translate(690,850) scale(.7)">${phoneSVG('s8ph', 0, 0, 560, 1000, outfitGridScreen('s8g', SIX(136)))}</g>`,
  html: LBL('c11', '<span class="hl">LISTED ✓</span> × 6 📱', '', 340, 58),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) { tf($('s8r'), 680, 880, 1, t * 6); life('s8u', t, { mouth: talkMouth(t, t < T('c12') - .3), brows: 'up', look: [.8, 0], R: [100, -70], hR: 'point', L: [9, -14], seed: 7 }); for (let i = 0; i < 6; i++) op($('s8g-t' + i), P(t, T('c11') + .2 + i * .22, .15)); }
});

// ================= S9 "1 mahina baad": Mummy draws a new column, KAMAAI 💰, Booked ✓ =================
addScene('c12', 'c14', {
  svg: PAGE('s9', diaryPageSVG('s9p', 'Riya ke outfits', ROWS)) + stand('s9m', MU, 180, feet(.74), .74) + `<g id="s9n">${penSVG()}</g>` + EMO('s9e', 330, 520, '💰', 76),
  html: LBL('c12', '<span class="hl">1 MAHINA</span> baad 📅', 'c12+1.4', 340, 56) + LBL('c12+1.4', 'Diary mein <span class="hl">NAYA COLUMN</span> ✍️', 'c13', 340, 48) + LBL('c13', '<span class="hl">KAMAAI!</span> 💰', '', 340, 62),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  init() { [0, 1, 2].forEach(i => { op($('s9p-r' + i), 1); op($('s9p-k' + i), 1); }); },
  upd(t) {
    tf($('s9r'), 640, 860, 1, t * 4); const c = T('c12') + 1.7, B = [T('c13') + 1.5, T('c13') + 2.85], k = clamp((t - c) / 1.2); op($('s9p-col'), P(t, c + .3, .8)); [0, 1, 2].forEach(i => op($('s9p-k' + i), 1 - P(t, c + .2, .3))); B.forEach((a, i) => popIn('s9p-b' + i, t, a)); popIn('s9e', t, T('c13') + .1);
    const q = t < c ? [960, 1110] : t < T('c13') + .2 ? [840 + k * 160, 620 + k * 420 * Math.abs(Math.sin(k * 3))] : t < B[0] + .6 ? [1000, 790] : [1000, 925]; tf($('s9n'), q[0], q[1] + Math.sin(t * 30) * (t > c && t < T('c13') ? 4 : 0), .8);
    life('s9m', t, { mouth: talkMouth(t, t > T('c13') && t < T('c14') - .3), brows: 'up', look: [.9, 0], tilt: Math.sin(t * 3) * 4, R: [66, -90 + Math.sin(t * 5) * 8], hR: 'point', L: [9, -14], seed: 41 });
  }
});

// ================= S10 Mummy shuts the diary, proud: "Ab KAMAAI ka hisaab! 😎" =================
addScene('c14', 'c15', {
  svg: HOME('s10h') + stand('s10m', MU, 380, feet(.86), .86) + `<g id="s10d">${closedDiarySVG('KAMAAI')}</g>` + stand('s10r', RI, 810, feet(.8), .8) + EMO('s10e', 600, 600, '😎', 78),
  html: BUB(540, 380, 'c14', 'Ab ye diary <b>REPEAT</b> ka nahi…', 48, 'c14+2.5') + BUB(540, 380, 'c14+2.5', '<b>KAMAAI</b> ka hisaab rakhegi! 😎', 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    const A = life('s10m', t, { mouth: talkMouth(t, t < T('c15') - .3), brows: 'up', look: [t > T('c14') + 2.5 ? 0 : .7, 0], tilt: Math.sin(t * 2.6) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 41 }), a = toScene('s10m', A.hr), b = toScene('s10m', A.hl); tf($('s10d'), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 20, .78, -4 + Math.sin(t * 2.6) * 2);
    life('s10r', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 7) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 }); popIn('s10e', t, T('c14') + 2.5);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, outfitGridScreen('s11a', SIX(136)))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.88') + flash('s11fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.88') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.88">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 6; i++) op($('s11a-t' + i), 1); },
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c15') + .88, .3)); flashAt('s11fl', t, T('c15') + .88, .6); }
});

// ================= S12 end card: Riya and Mummy with the diary; comment box types RENT; "Mummy ko bhejo 😂" =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s12r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s12s', RI, 360, feet(.72), .72) + stand('s12m', MU, 720, feet(.72), .72) + `<g id="s12d">${closedDiarySVG('KAMAAI')}</g><g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c16', 'Apne outfits <span class="hl">RENT</span> pe do, kamao 💃', 'c17', 320, 44) + LBL('c17', 'Ye reel <span class="hl">MUMMY</span> ko bhejo 😂', '', 320, 50) + `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); life('s12s', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 2) * 3, L: [120, -80], hL: 'open', R: [9, -14], seed: 7 }); const A = life('s12m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 41 }), a = toScene('s12m', A.hr), b = toScene('s12m', A.hl); tf($('s12d'), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 16, .62, -4);
    commentType('s12cb', t, T('c16') + 2.4, 'RENT', 700, 7);
  }
});

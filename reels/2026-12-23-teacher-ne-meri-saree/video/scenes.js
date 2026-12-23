// ===== Shaadi mein meri school teacher ne meri SAREE pehni thi (female voice) =====
// Komal (KOMAL_TC) narrates; Sharma ma'am (SHARMA_TC), didi (DIDI_TC), Mummy (MUMMY_LT). The royal-blue saree with a
// silver border = BLUE_TC, the same in the flashback and on ma'am. Flashbacks in full colour. App = "? ? ?" until the
// reveal. Full bodies everywhere.
const KO = KOMAL_TC, SM = SHARMA_TC, MUM = MUMMY_LT, SAR_TC = { c: BLUE_TC[0], d: BLUE_TC[1], b: BLUE_TC[2], saree: true }, NAME_TC = ['Blue Saree'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const VENUE = id => weddingThemeBG(id, 'marigold');
const PLATE = id => `<g id="${id}"><g transform="scale(.62)">${plateSVG(true)}</g></g>`;

// ================= S1 hook: Komal frozen, plate in hand 😳, Sharma ma'am walks in wearing HER royal-blue saree =================
addScene(0, 'c4', {
  svg: VENUE('s1') + stand('s1k', KO.suit, 300, feet(.8), .8) + PLATE('s1p') + stand('s1s', SM.now, 760, feet(.82), .82) + EMO('s1e', 440, 560, '😳', 64),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1" data-out="c3">School <span class="g">TEACHER</span> ne<br>meri <span class="g">SAREE</span> pehni thi 😳</div>` +
    LBL('c3', 'Unhe pata bhi <span class="hl">NAHI</span> tha 👀', '', 340, 48),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1280,
  upd(t) {
    const w = clamp(t / 3); tf($('s1sw'), lerp(130, 0, E.out(w)), w < 1 ? -Math.abs(Math.sin(t * 6)) * 8 : 0);
    const A = life('s1k', t, { mouth: t > .4 ? 'shock' : 'o', brows: 'up', look: [.9, 0], R: [60, -50], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s1p', 's1k', A.hr, 10, -14);
    life('s1s', t, { mouth: 'smile', brows: 'up', look: [t > 3 ? -.4 : .5, 0], R: [9, -14], L: [30, -20], hL: 'open', seed: 23 }); popIn('s1e', t, .4);
  }
});

// ================= S2 SCHOOL ke din 📚: ma'am points out of the classroom; schoolgirl Komal stands outside 😂 =================
addScene('c4', 'c5', {
  svg: schoolCorridorBG('s2') + stand('s2k', KO.school, 880, feet(.6), .6) + stand('s2s', SM.school, 540, feet(.78), .78) + EMO('s2e', 1000, 760, '😭', 58),
  html: LBL('c4', '<span class="hl">SCHOOL</span> ke din 📚', 'c4+1.3', 340, 48) + LBL('c4+1.3', 'Homework nahi = <span class="hl">BAHAR</span> 😂', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const out = P(t, T('c4') + 1.2, .9, E.io); tf($('s2kw'), lerp(-640, 0, out), out > 0 && out < 1 ? -Math.abs(Math.sin(t * 12)) * 8 : 0);
    life('s2s', t, { mouth: talkMouth(t, t < T('c5') - .5), brows: 'angry', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 23 });
    life('s2k', t, { mouth: out > .9 ? 'sad' : 'worry', brows: 'worry', look: [out > .9 ? 0 : -.8, out > .9 ? .8 : 0], tilt: out > .9 ? 5 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s2e', t, T('c4') + 2.2);
  }
});

// ================= S3 didi's engagement: Komal in the royal-blue saree · "1 BAAR ✓" =================
addScene('c5', 'c6', {
  svg: weddingThemeBG('s3', 'white') + stand('s3d', DIDI_TC, 770, feet(.8), .8) + stand('s3k', KO.saree, 360, feet(.86), .86) + `<g>${sparks([[190, 640], [540, 620], [180, 900]], 'c5+0.2')}</g>`,
  html: LBL('c5', 'Didi ki <span class="hl">ENGAGEMENT</span> 💍', 'c5+1.9', 340, 46) + LBL('c5+1.9', 'Pehni sirf <span class="hl">1 BAAR</span> ✓', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s3k', t, { mouth: 'big', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 2.6) * 3, R: [60, -40], hR: 'open', L: [60, -40], hL: 'open', seed: 5 });
    life('s3d', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 41 });
  }
});

// ================= S4 the app "? ? ?": Blue Saree "Rent ✓" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E6ECF8"/>` + rosettes('s4r', 640, 900, .14, '#CFDAF0') + stand('s4k', KO.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s4ph', 0, 0, 560, 1000, returnsScreen('s4a', [SAR_TC], NAME_TC))}</g>`,
  html: LBL('c6+0.4', '<span class="hl">RENT</span> ke liye list ✓', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) { tf($('s4r'), 640, 900, 1, t * 6); op($('s4a-r0'), P(t, T('c6') + .6, .25)); life('s4k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 }); }
});

// ================= S5 back at the wedding: ma'am in the saree → "Komal? Kitni BADI ho gayi!" → "aapki saree bahut SUNDAR hai" → "RENT pe li hai… online" =================
addScene('c7', 'c11', {
  svg: VENUE('s5') + stand('s5k', KO.suit, 300, feet(.8), .8) + PLATE('s5p') + stand('s5s', SM.now, 750, feet(.77), .77) + `<g id="s5sp">${sparks([[560, 640], [940, 660], [570, 960], [950, 980]], 'c7+0.4')}</g>` + EMO('s5e', 440, 560, '😳', 60) + EMO('s5e2', 440, 560, '😅', 60),
  html: LBL('c7', "Aaj… <span class=\"hl\">MERI</span> saree mein! 😳", 'c8', 340, 46) + BUB(620, 420, 'c8+1.3', 'Komal? Kitni <b>BADI</b> ho gayi! 😊', 40, 'c9') +
    BUB(460, 420, 'c9+0.8', "Ma'am, aapki saree bahut <b>SUNDAR</b> hai 😅", 36, 'c10') + BUB(600, 420, 'c10+0.9', '<b>RENT</b> pe li hai… online 📲', 42, 'c10+2.6') + BUB(620, 420, 'c10+2.6', 'Aajkal ki cheezein 😄', 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const a = t < T('c8'), b = t >= T('c8') && t < T('c9'), c = t >= T('c9') && t < T('c10'), e = t >= T('c10');
    op($('s5sp'), a || e ? 1 : 0);
    const A = life('s5k', t, { mouth: a ? 'shock' : c && t > T('c9') + .8 ? talkMouth(t, t < T('c10') - .3) : 'smile', brows: 'up', look: [.9, 0], R: [60, -50], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s5p', 's5k', A.hr, 10, -14);
    const tk = (b && t > T('c8') + 1.3 && t < T('c9') - .3) || (e && t > T('c10') + .9 && t < T('c11') - .4);
    life('s5s', t, { mouth: tk ? talkMouth(t, true) : e || c ? 'grin' : 'smile', brows: 'up', look: [a ? .4 : -.9, 0], tilt: e ? Math.sin(t * 3) * 3 : 0, R: [9, -14], L: b ? [100, -60] : e ? [120, -110] : [30, -20], hL: 'open', seed: 23 });
    op($('s5e'), a ? 1 : 0); op($('s5e2'), c ? 1 : 0);
  }
});

// ================= S6 comments — "Sabse STRICT teacher yaad hai? 👇" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#E9F1E6"/>` + rosettes('s6r', 540, 900, .14, '#D3E3CD') + stand('s6s', SM.school, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Haan 😭', 'Maths wali 📐', 'Abhi bhi darr 🙈', 'Best thi ❤️'])}</g>`,
  html: LBL('c11', 'Sabse <span class="hl">STRICT</span> teacher yaad hai? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c11') + .3, .6, -60, 1100); life('s6s', t, { mouth: 'flat', brows: 'angry', look: [.8, -.2], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 23 }); }
});

// ================= S7 "Ma'am… wo MERI hai 😌" → specs off: "SACH?! 😳" → laughing: "Pehli baar kuch diya… aur wo bhi TIME pe! 😂" =================
addScene('c12', 'c15', {
  svg: VENUE('s7') + stand('s7k', KO.suit, 300, feet(.78), .78) + stand('s7a', SM.now, 750, feet(.78), .78) + stand('s7b', SM.nowNo, 750, feet(.78), .78) + `<g id="s7sp"><g transform="scale(.78)">${faceSpecsSVG()}</g></g>` + EMO('s7e', 540, 600, '😳', 66) + EMO('s7e2', 540, 600, '😂', 70),
  html: BUB(400, 420, 'c12+1.4', "Ma'am… wo <b>MERI</b> hai 😌", 46, 'c13') + BUB(720, 420, 'c13+1.3', '<b>SACH?!</b> 😳', 56, 'c14') +
    BUB(560, 420, 'c14+1.55', '<b>Pehli baar</b> tumne mujhe kuch diya…', 38, 'c14+3.5') + BUB(620, 420, 'c14+3.5', '…aur wo bhi <b>TIME</b> pe! 😂', 46),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1220,
  upd(t) {
    const off = P(t, T('c13') + .7, .45, E.io), lol = t > T('c14') + .1;
    op($('s7a'), off > 0 ? 0 : 1); op($('s7b'), off > 0 ? 1 : 0); op($('s7sp'), off > 0 ? 1 : 0);
    life('s7k', t, { mouth: t > T('c12') + 1.4 && t < T('c13') - .2 ? talkMouth(t, true) : lol ? 'big' : 'smirk', brows: 'up', look: [.9, 0], tilt: t < T('c13') ? -4 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s7a', t, { mouth: t > T('c12') + 2 ? 'o' : 'smile', brows: 'up', look: [-.9, 0], R: off > 0 ? [9, -14] : [9, -14], L: t > T('c13') + .3 ? [120, -150] : [30, -20], hL: 'fist', seed: 23 });
    const tk = t > T('c14') + 1.55 && t < T('c15') - .5;
    const B = life('s7b', t, { mouth: tk ? talkMouth(t, true) : lol ? 'big' : 'shock', brows: 'up', closed: lol && !tk, look: [-.9, 0], tilt: lol ? Math.sin(t * 9) * 3 : 0, R: tk ? [120, -110] : [9, -14], hR: 'point', L: [70, -60], hL: 'fist', seed: 23 });
    const f = toScene('s7b', [0, -378]), h = toScene('s7b', B.hl); tf($('s7sp'), lerp(f[0], h[0], off), lerp(f[1], h[1] - 20, off), 1, -20 * off);
    popIn('s7e', t, T('c13') + 1.3); if (lol) op($('s7e'), 0); popIn('s7e2', t, T('c14') + .2);
  }
});

// ================= S8 Mummy whispers — "Ab toh HOMEWORK poora ho gaya 😂" · the copy gets a tick and 10/10 =================
addScene('c15', 'c16', {
  svg: VENUE('s8') + stand('s8m', MUM, 240, feet(.77), .77) + stand('s8k', KO.suit, 480, feet(.77), .77) + `<g transform="translate(840,790)"><g id="s8h" opacity="0">${homeworkCopySVG()}</g></g>` + EMO('s8e', 640, 560, '🤫', 56),
  html: BUB(500, 420, 'c15+1.4', 'Ab toh <b>HOMEWORK</b> poora ho gaya 😂', 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const w = t > T('c15') + 1.4;
    life('s8m', t, { mouth: talkMouth(t, w && t < T('c16') - .4), brows: 'up', look: [.9, 0], tilt: 9, R: [70, -140], hR: 'open', L: [9, -14], seed: 9 });
    life('s8k', t, { mouth: w ? 'big' : 'smile', brows: 'up', closed: t > T('c15') + 2.2, look: [-.7, 0], tilt: -4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    popIn('s8e', t, T('c15') + .4); if (w) op($('s8e'), 0); const k = P(t, T('c15') + 1.9, .35, E.back); op($('s8h'), t > T('c15') + 1.9 ? 1 : 0); tf($('s8h'), 0, 0, lerp(1.7, 1.05, k), lerp(-20, 7, k));
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s9p', 0, 0, 560, 1000, returnsScreen('s9a', [SAR_TC], NAME_TC))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.7') + flash('s9fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.7') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.7">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { op($('s9a-r0'), 1); op($('s9a-w0'), 1); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9a-real'), P(t, T('c16') + .7, .3));
    const f = t - T('c16') - .7; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 end card: Komal and Sharma ma'am; comment box types RENT; "Apni teacher ko yaad karo 📚" =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E6ECF8"/>` + rosettes('s10r', 540, 900, .16, '#CFDAF0') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s10k', KO.suit, 370, feet(.7), .7) + stand('s10s', SM.now, 720, feet(.72), .72) +
    `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s10cb', 700)}</g></g>`,
  html: LBL('c17', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c18', 320, 42) + LBL('c18', 'Apni <span class="hl">teacher</span> ko yaad karo 📚', '', 320, 44) +
    `<img id="s10wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6);
    life('s10k', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s10s', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 23 });
    commentType('s10cb', t, T('c17') + 1.0, 'RENT', 700, 7);
  }
});

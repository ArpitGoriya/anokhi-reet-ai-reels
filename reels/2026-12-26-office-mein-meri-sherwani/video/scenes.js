// ===== Office colleague ne meri SHERWANI pehen ke post kiya "New look!" (male voice) =====
// Rahul (RAHUL_OM) narrates; show-off colleague Kunal (KUNAL_OM), two colleagues (TEAM_OM), Mummy (MUMMY_LT). The navy
// sherwani = NAVY_OM, the same everywhere. ₹35,000 = what Rahul paid (a story number). App = "? ? ?" until the reveal.
const RA = RAHUL_OM, KU = KUNAL_OM, TM = TEAM_OM, MU = MUMMY_LT;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const HANG = sc => sherwaniHangerSVG('', NAVY_OM.c, NAVY_OM.d, sc, false);
// Kunal's post: a w-wide card at (x, y), him from head to toe in the navy sherwani (person id = id + 'k')
const KPOST = (id, x, y, w) => { const py = y + w * .14, sc = w / 1020; return instaPostSVG(id, x, y, w, `<rect x="${x}" y="${py}" width="${w}" height="${w}" fill="#F3D9B8"/><circle cx="${x + w / 2}" cy="${py + w * .45}" r="${w * .42}" fill="#FBEBD0"/><rect x="${x}" y="${py + w * .84}" width="${w}" height="${w * .16}" fill="#C99A6B"/>` + stand(id + 'k', KU.sher, x + w / 2, py + w * .94 - 372 * sc, sc), 'New look! 😎🔥', 'kunal.official'); };
const kpose = (id, t) => life(id + 'k', t, { mouth: 'smirk', brows: 'up', look: [0, 0], tilt: -4, R: [60, -40], hR: 'open', L: [100, -120], hL: 'open', seed: 31 });
// a small phone in someone's hand showing the post
const MINI = id => `<g id="${id}"><g transform="scale(.13)">${phoneSVG(id + 'p', 0, 0, 420, 820, `<rect x="-190" y="-390" width="380" height="780" rx="30" fill="#fff"/><rect x="-190" y="-250" width="380" height="460" fill="#F3D9B8"/><g transform="translate(0,-110) scale(1.05)">${HANG(1)}</g>`)}</g></g>`;

// ================= S1 hook: Rahul at the office, jaw dropped; Kunal's post beside him — "Colleague ne MERI SHERWANI pehen ke post kiya 😳" =================
addScene(0, 'c3', {
  svg: officeBG('s1') + stand('s1r', RA.office, 235, feet(.82), .82) + MINI('s1ph') + `<g id="s1po">${KPOST('s1p', 500, 500, 500)}</g>` + EMO('s1e', 400, 580, '😳', 66),
  html: `<div class="title" style="top:320px;font-size:52px" data-t="-1" data-out="c2">Colleague ne <span class="g">MERI SHERWANI</span><br>pehen ke post kiya 😳</div>` + LBL('c2', 'Woh sherwani… <span class="hl">MERI</span> thi! 😳', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const m = t > T('c2') + 1.1, z = 1 + .04 * P(t, T('c1') + 2.5, .3, E.back); tf($('s1po'), 750 * (1 - z), 800 * (1 - z), z); kpose('s1p', t);
    const A = life('s1r', t, { mouth: m || t < T('c1') + 1.2 ? 'shock' : 'o', brows: 'up', look: [.9, 0], tilt: m ? Math.sin(t * 13) * 3 : -3, R: [120, -100], hR: 'fist', L: [9, -14], hL: 'open', seed: 7 }); atHand('s1ph', 's1r', A.hr, 0, -36); popIn('s1e', t, .15);
  }
});

// ================= S2 Kunal poses at the next desk, no idea — "Use PATA bhi nahi 👀" =================
addScene('c3', 'c4', {
  svg: officeBG('s2') + stand('s2r', RA.office, 250, feet(.78), .78) + stand('s2k', KU.office, 740, feet(.84), .84) + MINI('s2ph') + EMO('s2e', 930, 580, '😎', 66),
  html: LBL('c3', 'Use <span class="hl">PATA</span> bhi nahi 👀', '', 340, 54),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s2r', t, { mouth: 'flat', brows: 'worry', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
    const A = life('s2k', t, { mouth: 'smirk', brows: 'up', look: [-.3, .3], tilt: Math.sin(t * 4) * 4, R: [100, -90], hR: 'fist', L: [150, -130], hL: 'open', seed: 31 }); atHand('s2ph', 's2k', A.hr, 0, -36); popIn('s2e', t, T('c3') + .2);
  }
});

// ================= S3 bhai's wedding: Rahul in the ₹35,000 navy sherwani → home, Mummy: "RENT pe daal de 😌" =================
addScene('c4', 'c6', {
  svg: `<g id="s3a">${weddingThemeBG('s3w', 'marigold')}${stand('s3p', RA.sher, 540, feet(.88), .88)}${sparks([[290, 640], [800, 620], [280, 900], [810, 900]], 'c4+0.2')}</g>` +
    `<g id="s3b">${HOME('s3h')}${stand('s3q', RA.home, 330, feet(.82), .82)}<g id="s3s">${HANG(.72)}</g>${stand('s3m', MU, 800, feet(.78), .78)}</g>`,
  html: LBL('c4', 'Bhai ki <span class="hl">SHAADI</span> 🎉', 'c4+1.5', 340, 50) + LBL('c4+1.5', '<span class="hl">₹35,000</span> ki navy sherwani 🤵', 'c5', 340, 46) + LBL('c5', 'Pehni sirf <span class="hl">1 BAAR</span> 😅', 'c5+1.5', 340, 50) + BUB(690, 420, 'c5+1.5', '<b>RENT</b> pe daal de 😌', 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const b = t >= T('c5'), s = t > T('c5') + 1.5; op($('s3a'), b ? 0 : 1); op($('s3b'), b ? 1 : 0);
    life('s3p', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2.4) * 3, R: [60, -40], hR: 'open', L: [100, -110], hL: 'open', seed: 7 });
    const A = life('s3q', t, { mouth: s ? 'o' : 'flat', brows: s ? 'up' : 'worry', look: [.8, 0], R: [9, -14], L: [110, -100], hL: 'fist', seed: 7 }); atHand('s3s', 's3q', A.hl, 10, 60);
    life('s3m', t, { mouth: talkMouth(t, s && t < T('c6') - .4), brows: 'up', look: [-.9, 0], tilt: s ? 3 : 0, L: s ? [100, -60] : CLASP, hL: 'open', R: s ? [9, -14] : CLASP, hR: 'open', seed: 41 });
  }
});

// ================= S4 the app "? ? ?": Photo ✓ Size ✓ Rent ✓ Ready ✓ (quick) =================
const LISTED = id => listScreen(id, NAVY_OM, ['Navy', 'Sherwani']);
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#EAF1F7"/>` + rosettes('s4r', 660, 900, .14, '#D3E1EC') + stand('s4n', RA.home, 210, feet(.72), .72) + `<g transform="translate(690,850) scale(.68)">${phoneSVG('s4ph', 0, 0, 560, 1000, LISTED('s4l'))}</g>`,
  html: LBL('c6', '<span class="hl">Ek app</span> pe list ✓', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1270,
  upd(t) {
    tf($('s4r'), 660, 900, 1, t * 6); [0, 1, 2, 3].forEach(i => op($('s4l-s' + i), P(t, T('c6') + .1 + i * .18, .12))); op($('s4l-card'), P(t, T('c6') + .85, .15));
    life('s4n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -70], hR: 'point', L: [9, -14], seed: 7 });
  }
});

// ================= S5 the post again; the whole office comments "Kya baat hai Kunal! 🔥" · Rahul 😑 =================
addScene('c7', 'c9', {
  svg: officeBG('s5') + stand('s5r', RA.office, 215, feet(.78), .78) + KPOST('s5p', 480, 425, 510) + EMO('s5e', 370, 600, '😑', 64) + `<g id="s5h">${floatHeartsSVG('s5fh', 8, 930, 1000)}</g>`,
  html: LBL('c7', 'Meri sherwani mein… <span class="hl">"NEW LOOK"</span> 🔥', 'c8', 335, 44) + LBL('c8', 'Poora <span class="hl">OFFICE</span> comment kar raha hai 💬', '', 335, 42) +
    BUB(560, 1160, 'c8+0.5', 'Handsome! 😍', 34) + BUB(850, 1160, 'c8+0.9', 'Hero! 😎', 34) + BUB(690, 1232, 'c8+1.5', '<b>Kya baat hai, Kunal!</b> 🔥', 40),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1320,
  upd(t) {
    kpose('s5p', t); floatHearts('s5fh', 8, t, T('c8') + .3); const c = t >= T('c8');
    life('s5r', t, { mouth: 'flat', brows: c ? 'angry' : 'worry', look: [.9, 0], tilt: c ? Math.sin(t * 20) * 1.5 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 }); popIn('s5e', t, T('c8') + .4);
  }
});

// ================= S6 comments — "Office ka SHOW-OFF kaun? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s6r', 540, 900, .14, '#F1E0BC') + stand('s6n', RA.office, 220, feet(.74), .74) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Hai ek 😂', 'Main hi hoon 😎', 'Boss 🙈', 'Tag kar diya 👇'])}</g>`,
  html: LBL('c9', 'Office ka <span class="hl">SHOW-OFF</span> kaun? 👇', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1270,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c9') + .3, .6, -60, 1100); life('s6n', t, { mouth: talkMouth(t, t < T('c10') - .3), brows: 'up', look: [.3, 0], L: [9, -14], R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S7 lunch: Kunal shows everyone the photo → Rahul "KAHAN se li? 😏" → "RENT pe, online. KISI ki thi 😎" =================
const TABLE = `<g transform="translate(540,${FLOOR + 80})">${highTableSVG(330)}</g>`;
const LUNCH = id => officeLunchBG(id) + stand(id + 'a', TM[0], 430, feet(.7) - 20, .7) + stand(id + 'b', TM[1], 645, feet(.72) - 20, .72) + TABLE + stand(id + 'r', RA.office, 180, feet(.8), .8) + stand(id + 'k', KU.office, 895, feet(.8), .8);
addScene('c10', 'c13', {
  svg: LUNCH('s7') + MINI('s7ph') + EMO('s7e', 330, 560, '😏', 60),
  html: LBL('c10', 'Lunch pe bhi <span class="hl">WAHI</span> photo 📱', 'c11', 340, 46) + BUB(480, 400, 'c11+0.6', 'Sherwani achhi hai… <b>KAHAN</b> se li? 😏', 40, 'c12') + BUB(690, 400, 'c12+0.7', '<b>RENT</b> pe, online. <b>KISI</b> ki thi 😎', 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    const q = t >= T('c11') && t < T('c12'), a = t >= T('c12');
    life('s7r', t, { mouth: q ? talkMouth(t, t > T('c11') + .5 && t < T('c12') - .3) : a ? 'smirk' : 'flat', brows: q ? 'up' : 'norm', look: [.9, 0], tilt: q ? 4 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
    const A = life('s7k', t, { mouth: a ? talkMouth(t, t > T('c12') + .6 && t < T('c13') - .3) : q ? 'smirk' : 'grin', brows: 'up', look: [-.9, 0], tilt: a ? -5 : Math.sin(t * 3) * 3, L: [95, -95], hL: 'fist', R: a ? [60, -90] : [9, -14], hR: 'open', seed: 31 }); atHand('s7ph', 's7k', A.hl, 0, -36);
    life('s7a', t, { mouth: q ? 'smile' : 'big', brows: 'up', look: [q ? -.8 : .9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 52 });
    life('s7b', t, { mouth: q ? 'smile' : 'o', brows: 'up', look: [q ? -.8 : .9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 53 }); popIn('s7e', t, T('c11') + 1.4); if (a) op($('s7e'), 0);
  }
});

// ================= S8 Rahul turns his phone round: his own listing of the same sherwani — "Kisi ki nahi, bhai… MERI 😌" · Kunal 😶 =================
addScene('c13', 'c14', {
  svg: officeLunchBG('s8') + stand('s8r', RA.office, 200, feet(.82), .82) + stand('s8k', KU.office, 895, feet(.8), .8) + `<g id="s8ph"><g transform="scale(.44)">${phoneSVG('s8p', 0, 0, 560, 1000, LISTED('s8l'))}</g></g>` + EMO('s8e', 1015, 505, '😶', 64),
  html: LBL('c13', 'Phir maine <span class="hl">PHONE</span> dikhaya… 📱', 'c13+1.2', 340, 44) + BUB(420, 390, 'c13+1.2', 'Kisi ki nahi, bhai… 😌', 44, 'c13+2.15') + BUB(420, 390, 'c13+2.15', '<b>MERI!</b> 😎', 66),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  init() { [0, 1, 2, 3].forEach(i => op($('s8l-s' + i), 1)); op($('s8l-card'), 1); },
  upd(t) {
    const k = P(t, T('c13') + .3, .6, E.back), m = t > T('c13') + 2.15;
    life('s8r', t, { mouth: m ? 'grin' : talkMouth(t, t > T('c13') + 1.1), brows: 'up', look: [.9, 0], tilt: m ? -4 : 0, L: [9, -14], R: [110, -80], hR: 'fist', seed: 7 }); tf($('s8ph'), lerp(400, 545, k), lerp(960, 800, k), lerp(.25, 1, k), lerp(-20, 0, k));
    life('s8k', t, { mouth: m ? 'shock' : k > .5 ? 'o' : 'smirk', brows: m ? 'worry' : 'up', look: [-.9, 0], tilt: m ? Math.sin(t * 22) * 2 : 0, R: m ? [60, -90] : [9, -14], hR: 'open', L: m ? [60, -90] : [9, -14], hL: 'open', seed: 31 }); popIn('s8e', t, T('c13') + 2.2);
  }
});

// ================= S9 the whole table bursts out laughing 😂 =================
addScene('c14', 'c15', {
  svg: LUNCH('s9') + EMO('s9e0', 430, 540, '😂', 64) + EMO('s9e1', 690, 530, '🤣', 64) + EMO('s9e2', 300, 560, '😂', 58) + EMO('s9e3', 1015, 505, '🙈', 60),
  html: LBL('c14', 'Poori <span class="hl">TABLE</span> lotpot! 😂😂', '', 340, 54),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    ['a', 'b', 'r'].forEach((p, i) => { const j = Math.abs(Math.sin(t * 11 + i)); tf($('s9' + p + 'w'), 0, -j * 12); life('s9' + p, t, { mouth: 'big', brows: 'up', closed: true, look: [.4, 0], tilt: Math.sin(t * 9 + i) * 7, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 52 + i }); });
    life('s9k', t, { mouth: 'worry', brows: 'worry', look: [-.6, .4], tilt: 6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 31 }); [0, 1, 2, 3].forEach(i => popIn('s9e' + i, t, T('c14') + .1 + i * .2));
  }
});

// ================= S10 Kunal, sheepish: "Bhai… DISCOUNT de de 🙏" → "Repeat CUSTOMER ✓ 😂" =================
addScene('c15', 'c17', {
  svg: officeLunchBG('s10') + stand('s10r', RA.office, 320, feet(.84), .84) + stand('s10k', KU.office, 760, feet(.82), .82) + EMO('s10e', 960, 580, '🙏', 64) + EMO('s10e2', 130, 580, '😂', 64),
  html: LBL('c15', 'Phir <span class="hl">DHEERE</span> se… 🤫', 'c15+1.2', 340, 48) + BUB(690, 410, 'c15+1.2', 'Bhai… <b>DISCOUNT</b> de de 🙏', 44, 'c15+2.55') + BUB(640, 410, 'c15+2.55', 'Agli shaadi mein <b>PHIR</b> lunga 😅', 42, 'c16') + LBL('c16', 'Lo… <span class="hl">REPEAT CUSTOMER</span> ✓ 😂', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1250,
  upd(t) {
    const c = t >= T('c16'), s = t > T('c15') + 1.2;
    life('s10k', t, { mouth: c ? 'grin' : talkMouth(t, s && t < T('c16') - .3), brows: c ? 'up' : 'worry', look: [-.9, 0], tilt: c ? 0 : -7, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 31 });
    life('s10r', t, { mouth: c ? 'big' : 'smirk', brows: 'up', look: [c ? 0 : .9, 0], tilt: c ? Math.sin(t * 5) * 3 : 0, R: c ? [120, -110] : CLASP, hR: 'open', L: c ? [120, -110] : CLASP, hL: 'open', seed: 7 });
    popIn('s10e', t, T('c15') + 1.4); if (c) op($('s10e'), 0); popIn('s10e2', t, T('c16') + .3);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, LISTED('s11a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.7') + flash('s11fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.7') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.7">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($('s11a-s' + i), 1)); op($('s11a-card'), 1); },
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c17') + .7, .3)); const f = t - T('c17') - .7; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0); }
});

// ================= S12 end card: Rahul and Kunal (in the sherwani); comment box types RENT; "Office wale dost ko tag karo 👇" =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s12r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12n', RA.home, 370, feet(.72), .72) + stand('s12k', KU.sher, 720, feet(.72), .72) + `<g transform="translate(540,470)"><g data-t="c18+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c18', '<span class="hl">LADKE</span> bhi kama sakte hain 🤵', 'c19', 320, 46) + LBL('c19', '<span class="hl">Office wale dost</span> ko tag karo 👇', '', 320, 44) + `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1270,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12n', t, { mouth: 'grin', brows: 'up', look: [.3, 0], L: [150, -60], hL: 'thumb', R: [9, -14], seed: 7 });
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], L: [9, -14], R: [150, -120], hR: 'open', seed: 31 });
    commentType('s12cb', t, T('c18') + 1.0, 'RENT', 700, 7);
  }
});

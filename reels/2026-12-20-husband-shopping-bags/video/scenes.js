// ===== Husband ko laga main roz naye lehenge KHAREED rahi hoon (female voice) =====
// Pooja (POOJA_HB) narrates; husband Karan (KARAN_HB), Mummy ji (MUMMY_DB), renters at the door (RENTERS_HB), a girl in
// Pooja's wine lehenga at a wedding (RENTER_WINE_HB). App = "? ? ?"; name at the reveal. Full bodies in every scene.
const PJ = POOJA_HB, KR = KARAN_HB;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true }, o));
const SOFA = (x, sc = .55) => `<g transform="translate(${x},${FLOOR - 30}) scale(${sc})">${sofaSVG(0, 0)}</g>`;
const MINI_PHONE = (id, inner) => `<g id="${id}"><g transform="scale(.2)">${phoneSVG(id + 'p', 0, 0, 560, 1000, inner)}</g></g>`;
const LOOKS = [WINE_LEH_HB, PEACH_LEH_HB, EMERALD_LEH_HB], NAMES = ['Wine Lehenga', 'Peach Lehenga', 'Emerald Lehenga'];
const BAG_COLS = [C.pink, '#4F86C6', C.marigold];

// ================= S1 hook: Karan next to a pile of bags, credit card on his phone, sweating =================
addScene(0, 'c3', {
  svg: HOME('s1') + roomDoorSVG('s1d', 40, FLOOR, 240, 620) + `<g transform="translate(330,${FLOOR + 20})">${bagPileSVG()}</g>` +
    stand('s1k', KR, 720, feet(.8), .8) + MINI_PHONE('s1ph', statementScreen('s1st')) + EMO('s1e', 930, 560, '😰', 72),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1">Husband ko laga main roz lehenge <span class="g">KHAREED</span> rahi hoon 😰</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { op($('s1st-q'), 1); },
  upd(t) {
    const A = life('s1k', t, { mouth: 'worry', brows: 'worry', look: [-.7, .3], tilt: Math.sin(t * 3) * 3, R: [9, -14], L: [120, -110], hL: 'fist', seed: 4 });
    atHand('s1ph', 's1k', A.hl, -10, -110); popIn('s1e', t, .6);
  }
});

// ================= S2 "Sach kya tha? End tak dekho 👀" — Pooja winks =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s2r', 540, 900, .14, '#F0DDB4') + stand('s2p', PJ.home, 540, feet(.84), .84),
  html: LBL('c3', 'Sach kya tha? <span class="hl">End tak</span> dekho 👀', '', 340, 48),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); life('s2p', t, { mouth: 'smirk', brows: 'up', look: [0, 0], closed: t > T('c3') + .9 && t < T('c3') + 1.3, R: [150, -150], hR: 'point', L: [9, -14], seed: 5 }); }
});

// ================= S3 Mon · Wed · Fri: a girl at the door hands Pooja a bag each time; Karan more worried each day =================
const S3_DAYS = ['📅 MONDAY', '📅 WEDNESDAY', '📅 FRIDAY'];
addScene('c4', 'c6', {
  svg: HOME('s3', { noWindow: true }) + roomDoorSVG('s3d', 30, FLOOR, 240, 620) + SOFA(990) +
    RENTERS_HB.map((r, i) => `<g id="s3rw${i}" opacity="0">${stand('s3r' + i, r, 0, feet(.74), .74)}</g>`).join('') +
    POOJA_HB_DAYS.map((o, i) => `<g id="s3pw${i}">${stand('s3p' + i, o, 530, feet(.76), .76)}</g>`).join('') + KARAN_HB_DAYS.map((o, i) => `<g id="s3kw${i}">${stand('s3k' + i, o, 880, feet(.78), .78)}</g>`).join('') +
    BAG_COLS.map((c, i) => `<g id="s3b${i}" opacity="0">${shopBagSVG(c, '🛍️', .5)}</g>`).join('') +
    BAG_COLS.map((c, i) => `<g transform="translate(${640 + i * 60},${FLOOR + 30})"><g id="s3f${i}" opacity="0">${shopBagSVG(c, '🛍️', .42)}</g></g>`).join('') +
    S3_DAYS.map((d, i) => TAG('s3t' + i, 540, 470, d)).join('') + EMO('s3e', 1010, 520, '😰', 64),
  html: LBL('c5', 'Har bag mein <span class="hl">EK lehenga</span> 👗', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const t0 = T('c4'), dur = (T('c6') - t0) / 3, i = clamp(Math.floor((t - t0) / dur), 0, 2), u = (t - t0 - i * dur) / dur;
    doorOpen('s3d', i < 3 ? (u < .85 ? P(u, 0, .15) : 1 - P(u, .85, .15)) : 0);
    RENTERS_HB.forEach((_, j) => { op($('s3rw' + j), j === i && u < .9 ? 1 : 0); tf($('s3rw' + j), lerp(120, 200, P(u, 0, .2, E.out)), 0); });
    S3_DAYS.forEach((_, j) => op($('s3t' + j), j === i ? 1 : 0));
    const got = u > .45;
    const R = life('s3r' + i, t, { mouth: 'smile', brows: 'up', look: [.8, 0], R: got ? [9, -14] : [95, -40], hR: 'fist', L: [9, -14], seed: 7 + i });
    [0, 1, 2].forEach(j => { op($('s3pw' + j), j === i ? 1 : 0); op($('s3kw' + j), j === i ? 1 : 0); });
    const A = life('s3p' + i, t, { mouth: 'smile', brows: 'up', look: [-.8, 0], R: [9, -14], L: got ? [95, -40] : [9, -14], hL: 'fist', seed: 5 });
    BAG_COLS.forEach((_, j) => { op($('s3b' + j), j === i && u < .9 ? 1 : 0); op($('s3f' + j), j < i || (j === i && u >= .9) ? 1 : 0); });
    if (got) atHand('s3b' + i, 's3p' + i, A.hl, 0, 90); else atHand('s3b' + i, 's3r' + i, R.hr, 0, 90);
    life('s3k' + i, t, { mouth: i === 0 ? 'o' : (i === 1 ? 'flat' : 'worry'), brows: i === 0 ? 'up' : 'worry', look: [-.8, 0], tilt: i === 2 ? Math.sin(t * 6) * 3 : 0,
      R: i === 0 ? [9, -14] : CLASP, hR: 'open', L: i === 0 ? [9, -14] : CLASP, hL: 'open', seed: 4 });
    op($('s3e'), i === 2 ? 1 : 0);
  }
});

// ================= S4 Karan checks the statement twice — the scan bar runs down, then a big "?" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E8ECF5"/>` + rosettes('s4r', 640, 900, .14, '#CFD7E8') + stand('s4k', KR, 190, feet(.68), .68) +
    `<g transform="translate(680,880) scale(.66)">${phoneSVG('s4ph', 0, 0, 560, 1000, statementScreen('s4st'))}</g>`,
  html: LBL('c6', 'Statement… <span class="hl">DO baar</span> check kiya 😰', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s4r'), 640, 900, 1, t * 6);
    const d = T('c7') - T('c6'), k = ((t - T('c6')) / (d * .42)) % 1, pass = Math.floor((t - T('c6')) / (d * .42));
    $('s4st-scan').setAttribute('y', pass < 2 ? (k * 290).toFixed(1) : '0'); op($('s4st-scan'), pass < 2 ? 1 : 0);
    popIn('s4st-q', t, T('c6') + d * .84);
    life('s4k', t, { mouth: 'worry', brows: 'worry', look: [.8, Math.sin(t * 4) * .4], tilt: Math.sin(t * 3) * 3, R: [100, -60], hR: 'point', L: [9, -14], seed: 4 });
  }
});

// ================= S5 kitchen: Karan whispers to Mummy ji — "ghar ka BUDGET doob jayega 😭" =================
addScene('c7', 'c8', {
  svg: kitchenBG('s5') + stand('s5m', MUMMY_DB, 330, feet(.76), .76) + stand('s5k', KR, 720, feet(.78), .78),
  html: BUB(540, 330, 'c7+0.9', 'Mummy, ghar ka <b>BUDGET</b> doob jayega 😭', 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const talk = t > T('c7') + 1;
    life('s5k', t, { mouth: talk ? talkMouth(t, t < T('c8') - .3) : 'worry', brows: 'worry', look: [-.8, 0], tilt: -5, R: [9, -14], L: [100, -100], hL: 'open', seed: 4 });
    life('s5m', t, { mouth: t > T('c8') - 1.2 ? 'o' : 'flat', brows: t > T('c8') - 1.2 ? 'up' : 'angry', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
  }
});

// ================= S6 night: Karan finally asks — "Pooja… ye sab KITNE ka hai? 😬" =================
addScene('c8', 'c9', {
  svg: HOME('s6', { night: true }) + SOFA(880) + stand('s6p', PJ.home, 360, feet(.76), .76) + stand('s6k', KR, 720, feet(.78), .78),
  html: LBL('c8', '🌙 Ek raat…', '', 340, 42) + BUB(540, 450, 'c8+1.6', 'Pooja… ye sab <b>KITNE</b> ka hai? 😬', 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const ask = t > T('c8') + 1.6;
    life('s6k', t, { mouth: ask ? talkMouth(t, t < T('c9') - .3) : 'grit', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 4 });
    life('s6p', t, { mouth: ask ? 'smirk' : 'smile', brows: 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 5 });
  }
});

// ================= S7 comments — "Bag dekh ke kaun darta hai? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s7r', 540, 900, .14, '#F0DDB4') + stand('s7k', KR, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Husband 😂', 'Papa 😅', 'Main khud 🙈', 'Ghar mein sab 😭'])}</g>`,
  html: LBL('c9', 'Bag dekh ke <span class="hl">kaun darta</span> hai? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c9') + .3, .8, -60, 1100); life('s7k', t, { mouth: 'worry', brows: 'worry', look: [.8, 0], tilt: 4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 4 }); }
});

// ================= S8 Pooja opens a bag: her own wine wedding lehenga =================
addScene('c10', 'c12', {
  svg: HOME('s8', { night: true }) + SOFA(900) + stand('s8p', PJ.home, 420, feet(.78), .78) + stand('s8k', KR, 800, feet(.78), .78) +
    `<g transform="translate(250,${FLOOR + 30})">${shopBagSVG(C.pink, '🛍️', .7)}</g>` + `<g id="s8l" opacity="0">${lehengaHangerSVG('', WINE_LEH_HB, .5)}</g>` +
    sparks([[240, 560], [560, 520]], 'c11') + TAG('s8t', 540, 470, 'Mera HI lehenga 😎'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const up = t > T('c11') - .3;
    const A = life('s8p', t, { mouth: up ? 'grin' : 'smile', brows: 'up', look: [-.6, up ? -.3 : .5], R: [9, -14], L: up ? [150, -100] : [60, -20], hL: 'fist', seed: 5 });
    op($('s8l'), up ? 1 : 0); if (up) atHand('s8l', 's8p', A.hl, 0, 0, 0, 1);
    popIn('s8t', t, T('c11') + .4);
    life('s8k', t, { mouth: up ? 'shock' : 'worry', brows: up ? 'up' : 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 4 });
  }
});

// ================= S9 the app "? ? ?": her lehengas, each Rent ✓ and "Wapas aaya ✓" =================
addScene('c12', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#F5E6EE"/>` + rosettes('s9r', 640, 900, .14, '#E8CCDA') + stand('s9p', PJ.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s9ph', 0, 0, 560, 1000, returnsScreen('s9a', LOOKS, NAMES))}</g>`,
  html: LBL('c12', 'Khareede <span class="hl">NAHI</span>… <span class="hl">WAPAS</span> aa rahe the 😂', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s9r'), 640, 900, 1, t * 6);
    [0, 1, 2].forEach(i => { op($(`s9a-r${i}`), P(t, T('c12') + .3 + i * .35, .25)); op($(`s9a-w${i}`), P(t, T('c13') + .6 + i * .6, .25)); });
    life('s9p', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S10 someone else's wedding in her lehenga; the coin jar fills (no number) =================
addScene('c14', 'c15', {
  svg: weddingThemeBG('s10', 'marigold') + stand('s10g', RENTER_WINE_HB, 330, feet(.8), .8) + `<g transform="translate(780,${FLOOR - 150}) scale(.95)">${coinJarSVG('s10j', 12)}</g>` +
    sparks([[180, 560], [470, 560]], 'c14+0.3'),
  html: LBL('c14', 'Shaadi kisi aur ki… <span class="hl">kamaai meri</span> 💰', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { jarFill('s10j', 12, t, T('c14') + .5, 2.4); life('s10g', t, { mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 2) * 3, R: [150, -60], hR: 'open', L: [9, -14], seed: 8 }); }
});

// ================= S11 Karan pockets the phone — a huge sigh 😮‍💨 =================
addScene('c15', 'c16', {
  svg: HOME('s11') + SOFA(880) + stand('s11k', KR, 540, feet(.8), .8) + MINI_PHONE('s11ph', statementScreen('s11st')) + EMO('s11e', 780, 560, '😮‍💨', 72),
  html: LBL('c15', 'Lambi <span class="hl">saans</span>… 😮‍💨', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const k = P(t, T('c15') + .4, .8, E.io), calm = t > T('c15') + 1.4;
    const A = life('s11k', t, { mouth: calm ? 'o' : 'flat', brows: calm ? 'up' : 'worry', closed: calm && t < T('c15') + 2.6, look: [0, 0], tilt: calm ? -4 : 0,
      R: [9, -14], L: [lerp(120, 15, k), lerp(-110, -20, k)], hL: 'fist', seed: 4 });
    atHand('s11ph', 's11k', A.hl, -10, lerp(-110, 0, k)); op($('s11ph'), k < 1 ? 1 : 0); popIn('s11e', t, T('c15') + 1.4);
  }
});

// ================= S12 Karan holds up his kurta — "ab doosron ke husband darein! 😂" =================
addScene('c16', 'c17', {
  svg: HOME('s12') + SOFA(900) + stand('s12p', PJ.home, 300, feet(.76), .76) + stand('s12k', KR, 690, feet(.78), .78) +
    `<g id="s12h">${kurtaHangerSVG('#2F5FA8', .85, '#244A85')}</g>`,
  html: BUB(540, 340, 'c16+0.5', 'Toh mera <b>KURTA</b> bhi daal de…<br>ab doosron ke husband <b>darein!</b> 😂', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    const A = life('s12k', t, { mouth: t > T('c16') + .5 ? talkMouth(t, t < T('c17') - .3) : 'grin', brows: 'up', look: [-.5, 0], R: [150, -100], hR: 'fist', L: [9, -14], seed: 4 });
    atHand('s12h', 's12k', A.hr, 0, 0);
    life('s12p', t, { mouth: 'big', brows: 'up', look: [.8, 0], closed: true, tilt: Math.sin(t * 8) * 4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, returnsScreen('s13a', LOOKS, NAMES))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.9') + flash('s13fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => { op($(`s13a-r${i}`), 1); op($(`s13a-w${i}`), 1); }); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6); op($('s13a-real'), P(t, T('c17') + .9, .3));
    const f = t - T('c17') - .9; op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Pooja (wine lehenga) and Karan; comment box types RENT; "Husband ko tag karo 😂" =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F5E6EE"/>` + rosettes('s14r', 540, 900, .16, '#E8CCDA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s14p', PJ.wine, 370, feet(.74), .74) + stand('s14k', KR, 720, feet(.76), .76) +
    `<g transform="translate(540,470)"><g data-t="c18+0.3" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c18', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', '', 320, 42) +
    `<div class="pill" style="left:540px;top:1450px;font-size:36px" data-t="c19">Husband ko <b>tag</b> karo 😂</div>` +
    `<img id="s14wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6);
    life('s14p', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: WAVE(t, T('c18')), hL: 'open', seed: 5 });
    life('s14k', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 4 });
    commentType('s14cb', t, T('c18') + 1.0, 'RENT', 700, 7);
  }
});

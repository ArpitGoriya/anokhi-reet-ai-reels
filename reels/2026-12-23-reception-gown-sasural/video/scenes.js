// ===== Reception pe GOWN pehna tha… ab sasural mein kahan pehnu? (female voice) =====
// Nidhi (NIDHI_RG) narrates; saas (SAAS_RG), Dadi saas (DADI_RG), nanand (MAUSI_RG), brides who rent it (BRIDES_RG).
// The champagne gown with a long trail = GOWN_RG, the same everywhere. App = "? ? ?" until the reveal. Full bodies.
const ND = NIDHI_RG, SA = SAAS_RG, DS = DADI_RG, GLOOK = { c: GOWN_RG[0], d: GOWN_RG[1], b: C.gold, pattern: 'sequin', pc: '#fff', dupatta: '#F8EED8', gown: true };
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); };
// a person in the gown with its trail behind her
const INGOWN = (id, look, x, sc, dir = -1) => `<g transform="translate(${x},${FLOOR + 30}) scale(${sc * 1.05})">${gownTrailSVG(...GOWN_RG, dir)}</g>` + stand(id, look, x, feet(sc), sc);
const CROSS = (id, x, y) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><g transform="scale(.62)">${crossSVG(120)}</g></g></g>`;

// ================= S1 hook: Nidhi holds up the huge gown, trail across the floor; Dadi saas horrified 😱 → flashback: a princess at her reception ✨ "1 din ✓" =================
const FB = 'c1+2.7';
addScene(0, 'c3', {
  svg: `<g id="s1a">${HOME('s1h')}${sofaSVG(800, FLOOR)}${stand('s1d', DS, 850, feet(.76), .76)}<g id="s1g">${gownHangerSVG(...GOWN_RG, 1.02, true)}</g>${stand('s1n', ND.home, 250, feet(.8), .8)}</g>` +
    `<g id="s1b">${weddingThemeBG('s1w', 'white')}${INGOWN('s1p', ND.gown, 580, .88)}${sparks([[300, 620], [860, 640], [250, 900], [900, 920]], 'c1')}</g>` + flash('s1fl') + EMO('s1e', 990, 600, '😱', 64) + EMO('s1e2', 400, 560, '🤔', 64),
  html: `<div class="title" style="top:330px;font-size:52px" data-t="-1" data-out="${FB}">Reception ka <span class="g">GOWN</span>…<br>ab sasural mein <span class="g">KAHAN</span> pehnu? 😅</div>` +
    LBL(FB, 'Ekdum <span class="hl">PRINCESS</span> 👑 · 1 din ✓', 'c2', 340, 46) + LBL('c2', 'Ab <span class="hl">KAHAN</span> pehnu? 🤔', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const f = T(FB), b = t >= f && t < T('c2'); op($('s1a'), b ? 0 : 1); op($('s1b'), b ? 1 : 0);
    const A = life('s1n', t, { mouth: t > T('c2') ? 'worry' : 'smile', brows: t > T('c2') ? 'worry' : 'up', look: [.8, 0], R: [120, -110], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s1g', 's1n', A.hr, 60, -130);
    life('s1d', t, { mouth: 'shock', brows: 'up', look: [-.9, 0], tilt: 4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 19 });
    life('s1p', t, { mouth: 'big', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2.4) * 3, R: [60, -40], hR: 'open', L: [60, -40], hL: 'open', seed: 5 });
    const u = t < T('c2') ? t - f : t - T('c2'); op($('s1fl'), u > 0 && u < .25 ? (1 - u / .25) * .8 : 0);
    popIn('s1e', t, .3); if (t >= f) op($('s1e'), 0); popIn('s1e2', t, T('c2') + .3);
  }
});

// ================= S2 imagined: the gown at a katha 🪔 ❌ · at the nanand's godh bharai ❌ · at Diwali pooja, Dadi saas swooning "Hai Ram! 😵" ❌ =================
addScene('c3', 'c5', {
  svg: `<g id="s2a">${HOME('s2h')}<g transform="translate(790,${FLOOR + 10}) scale(1.05)">${kathaSetSVG()}</g>${INGOWN('s2n', ND.gown, 400, .8)}</g>` +
    `<g id="s2b">${HOME('s2i')}${buntingSVG(470)}<g transform="translate(985,790)">${balloonBunchSVG('s2bl')}</g>${INGOWN('s2p', ND.gown, 400, .8)}${stand('s2m', MAUSI_RG, 800, feet(.8), .8)}</g>` + CROSS('s2x0', 400, 1040) + CROSS('s2x1', 400, 1040),
  html: LBL('c3', '<span class="hl">Katha</span> mein? 🪔', 'c4', 340, 50) + LBL('c4', '<span class="hl">Godh bharai</span> mein? 👶', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const b = t >= T('c4'), n0 = t > T('c3') + 1.35, n1 = t > T('c4') + 1.35; op($('s2a'), b ? 0 : 1); op($('s2b'), b ? 1 : 0);
    life('s2n', t, { mouth: n0 ? 'worry' : 'smile', brows: n0 ? 'worry' : 'up', look: [.8, 0], tilt: n0 ? Math.sin(t * 14) * 4 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s2p', t, { mouth: n1 ? 'worry' : 'smile', brows: n1 ? 'worry' : 'up', look: [.8, 0], tilt: n1 ? Math.sin(t * 14) * 4 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s2m', t, { mouth: 'o', brows: 'up', look: [-.9, .2], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 27 });
    popIn('s2x0', t, T('c3') + 1.35); if (b) op($('s2x0'), 0); popIn('s2x1', t, T('c4') + 1.35);
  }
});
addScene('c5', 'c6', {
  svg: HOME('s3', { night: true }) + `<g transform="translate(540,${FLOOR + 6}) scale(.8)">${kathaSetSVG()}</g>` + INGOWN('s3n', ND.gown, 330, .8) + stand('s3d', DS, 740, feet(.78), .78) +
    [90, 540, 660, 960].map(x => `<g transform="translate(${x},${FLOOR + 60}) scale(.8)">${diyaSVG()}</g>`).join('') + CROSS('s3x', 330, 1040),
  html: LBL('c5', '<span class="hl">Diwali pooja?</span> 🪔', 'c5+1.3', 340, 50) + BUB(720, 420, 'c5+1.5', '<b>Hai Ram!</b> 😵', 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const k = P(t, T('c5') + 1.5, .7, E.io); tf($('s3dw'), 0, 0, 1, 13 * k + (k >= 1 ? Math.sin(t * 5) * 1.2 : 0), 740, FLOOR + 40);
    life('s3d', t, { mouth: k > 0 ? 'shock' : 'o', brows: 'up', closed: k > .5, look: [-.9, 0], tilt: 8 * k, R: k > 0 ? [150, -150] : CLASP, hR: 'open', L: k > 0 ? [60, -20] : CLASP, hL: 'open', seed: 19 });
    life('s3n', t, { mouth: k > 0 ? 'shock' : 'smile', brows: k > 0 ? 'worry' : 'up', look: [.9, 0], R: k > 0 ? [100, -60] : CLASP, hR: 'open', L: k > 0 ? [9, -14] : CLASP, hL: 'open', seed: 5 });
    popIn('s3x', t, T('c5') + 2.3);
  }
});

// ================= S4 the almari: the gown bulges over half of it · "Aadhi ALMARI 😩" =================
addScene('c6', 'c7', {
  svg: HOME('s4') + almirahSVG('s4a', 680, FLOOR, 1.25) + stand('s4n', ND.home, 230, feet(.8), .8) + EMO('s4e', 380, 580, '😩', 64),
  html: LBL('c6', '<span class="hl">1 din</span> pehna… 👑', 'c6+1.7', 340, 50) + LBL('c6+1.7', 'Aadhi <span class="hl">ALMARI</span> gher li 😩', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { $('s4a-inside').innerHTML = [90, 125].map((x, i) => `<g transform="translate(${x},-480)">${sareeHangerSVG(...[['#2E8B57', '#1F6B42'], ['#C0262D', '#97151B']][i], C.gold, .4)}</g>`).join('') + `<g transform="translate(-45,-490)"><g id="s4g">${gownHangerSVG(...GOWN_RG, .98, false)}</g></g>`; },
  upd(t) {
    doors('s4a', 1); const k = 1 + Math.sin(t * 3) * .012; tf($('s4g'), 0, 0, k, Math.sin(t * 2) * 1);
    life('s4n', t, { mouth: 'worry', brows: 'worry', look: [.9, 0], R: [100, -60], hR: 'open', L: [9, -14], seed: 5 }); popIn('s4e', t, T('c6') + 1.7);
  }
});

// ================= S5 comments — "Kuch aisa liya jo dobara nahi pehen sakte? 👇" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s5r', 540, 900, .14, '#F1E0BC') + stand('s5n', ND.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Gown 😂', 'Lehenga 😭', 'Cocktail dress 🙈', 'Heels bhi 👠'])}</g>`,
  html: LBL('c7', 'Kuch aisa jo <span class="hl">DOBARA</span> nahi pehen sakte? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); commentChips('s5c', 4, t, T('c7') + .3, .7, -60, 1100); life('s5n', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); }
});

// ================= S6 saas, kindly — "BECH kyun nahi deti? 🤔" → Nidhi: "Bechne pe kya milega… RENT pe dungi 😎" =================
addScene('c8', 'c10', {
  svg: HOME('s6') + `<g transform="translate(545,640)">${gownHangerSVG(...GOWN_RG, .92, true)}</g><path d="M420,628 H670" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>` + stand('s6s', SA, 190, feet(.78), .78) + stand('s6n', ND.home, 890, feet(.78), .78) + EMO('s6e', 1000, 570, '💡', 60),
  html: BUB(400, 420, 'c8+1.0', 'Ise <b>BECH</b> kyun nahi deti? 🤔', 42, 'c9') + BUB(640, 420, 'c9+0.7', 'Bechne pe kya milega…', 42, 'c9+2.0') + BUB(680, 420, 'c9+2.0', '<b>RENT</b> pe dungi! 😎', 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const n = t > T('c9');
    life('s6s', t, { mouth: talkMouth(t, t > T('c8') + 1 && t < T('c9') - .3), brows: 'up', look: [.9, 0], R: n ? CLASP : [100, -60], hR: 'open', L: n ? CLASP : [9, -14], hL: 'open', seed: 29 });
    life('s6n', t, { mouth: talkMouth(t, n && t > T('c9') + .7 && t < T('c10') - .3), brows: 'up', look: [-.9, 0], tilt: t > T('c9') + 2 ? -4 : 0, R: t > T('c9') + 2 ? [150, -150] : CLASP, hR: t > T('c9') + 2 ? 'point' : 'open', L: t > T('c9') + 2 ? [9, -14] : CLASP, hL: 'open', seed: 5 });
    popIn('s6e', t, T('c9') + 2);
  }
});

// ================= S7 the app "? ? ?": Photo ✓ Size ✓ Rent ✓ Ready ✓ (quick) =================
const listGown = (id) => listScreen(id, GLOOK, ['Champagne', 'Gown']);
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s7r', 640, 900, .14, '#F1E0BC') + stand('s7n', ND.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s7ph', 0, 0, 560, 1000, listGown('s7l'))}</g>`,
  html: LBL('c10', '<span class="hl">RENT</span> pe list ✓', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s7r'), 640, 900, 1, t * 6); [0, 1, 2, 3].forEach(i => op($('s7l-s' + i), P(t, T('c10') + .05 + i * .16, .12))); op($('s7l-card'), P(t, T('c10') + .7, .15));
    life('s7n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S8 two other brides in the same gown 👰✨ · "Mera gown… NAYI princess 👑" =================
addScene('c11', 'c12', {
  svg: ['white', 'pink'].map((th, i) => `<g id="s8g${i}">${weddingThemeBG('s8b' + i, th)}${INGOWN('s8f' + i, BRIDES_RG[i], i ? 500 : 580, .88, i ? 1 : -1)}</g>`).join('') + sparks([[250, 640], [850, 620], [230, 900], [880, 900]], 'c11+0.2') + flash('s8fl'),
  html: LBL('c11', 'Kisi aur <span class="hl">DULHAN</span> ka reception 👰', 'c11+1.9', 340, 44) + LBL('c11+1.9', 'Mera gown… <span class="hl">NAYI</span> princess 👑', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const u = t - T('c11'), k = u < 1.9 ? 0 : 1; [0, 1].forEach(i => op($('s8g' + i), i === k ? 1 : 0));
    life('s8f' + k, t, { mouth: 'big', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 4, R: k ? [150, -120] : [60, -40], hR: 'open', L: k ? [60, -40] : [150, -120], hL: 'open', seed: 70 + k });
    op($('s8fl'), k && u < 2.1 ? (1 - (u - 1.9) / .2) * .7 : 0);
  }
});

// ================= S9 Dadi saas, satisfied; the almari now full of her sarees — "Ab MERI sarees ke liye jagah 😌" =================
const DADI_SAREES = [['#C0262D', '#97151B'], ['#2E8B57', '#1F6B42'], ['#E0A82E', '#C08C1C'], ['#5B2A86', '#421E63'], ['#2F7F7A', '#226460']];
addScene('c12', 'c13', {
  svg: HOME('s9') + almirahSVG('s9a', 250, FLOOR, 1.1) + stand('s9d', DS, 600, feet(.8), .8) + stand('s9n', ND.home, 890, feet(.74), .74) + EMO('s9e', 890, 540, '😂', 60),
  html: BUB(540, 420, 'c12+1.1', 'Achha hua… 😌', 46, 'c12+2.0') + BUB(540, 420, 'c12+2.0', 'Ab <b>MERI</b> sarees ke liye jagah ban gayi 😌', 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  init() { $('s9a-inside').innerHTML = DADI_SAREES.map(([c, dd], i) => `<g transform="translate(${-104 + i * 52},-470)"><g id="s9s${i}">${sareeHangerSVG(c, dd, C.gold, .42)}</g></g>`).join(''); },
  upd(t) {
    doors('s9a', 1); DADI_SAREES.forEach((_, i) => popIn('s9s' + i, t, T('c12') + .3 + i * .3));
    life('s9d', t, { mouth: talkMouth(t, t > T('c12') + 1.1 && t < T('c13') - .4), brows: 'up', closed: t > T('c13') - .5, look: [-.6, 0], tilt: Math.sin(t * 3) * 3, R: [9, -14], L: [100, -60], hL: 'open', seed: 19 });
    life('s9n', t, { mouth: 'big', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s9e', t, T('c12') + 2.8);
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10p', 0, 0, 560, 1000, listGown('s10a'))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c13+0.7') + flash('s10fl'),
  html: LBL('c13', 'Woh <span class="hl">app</span>? 🤔', 'c13+0.7') + `<div class="title" style="top:340px;font-size:88px" data-t="c13+0.7">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($('s10a-s' + i), 1)); op($('s10a-card'), 1); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10a-real'), P(t, T('c13') + .7, .3));
    const f = t - T('c13') - .7; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Nidhi (in the gown) and Dadi saas; comment box types RENT; "Dulhan dost ko tag karo 👰" =================
addScene('c14', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s11r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11n', ND.home, 370, feet(.72), .72) + stand('s11d', DS, 720, feet(.7), .7) +
    `<g transform="translate(540,470)"><g data-t="c14+0.3" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>`,
  html: LBL('c14', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c15', 320, 42) + LBL('c15', '<span class="hl">Dulhan dost</span> ko tag karo 👰', '', 320, 46) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11n', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s11d', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 19 });
    commentType('s11cb', t, T('c14') + 1.0, 'RENT', 700, 7);
  }
});

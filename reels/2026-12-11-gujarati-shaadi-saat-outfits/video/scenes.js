// ===== Gujarati shaadi = 7 functions = kitne outfits? 🤯 (female voice) =====
// Krupa (KRUPA_G, a new Krupa) counts the functions; fast cuts, one function per beat, each on a bright marigold-border
// backdrop in its own colour, with an "OUTFITS" scoreboard (counterBadgeSVG) in the same spot: 0 → 7.
// App = "ek app" / "? ? ?" until the reveal. No amounts (brand). New: marigoldBorderBG, rentStackScreen.
const KG = KRUPA_G;
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BADGE = (sid, at = '-1') => `<g transform="translate(880,650) scale(.78)"><g data-t="${at}" data-k="pop">${counterBadgeSVG(sid, 'OUTFITS')}</g></g>`;
const flashAt = (id, t, at) => { const f = t - at; op($(id), f > 0 && f < .25 ? (1 - f / .25) * .8 : 0); };

const FUNCS = [
  ['Sagai', '💍', 'sagai', '#F49AB8', '#FBD3E1', '😊'],
  ['Mameru', '🎁', 'mameru', '#E86A5E', '#F7B8A8', '😊'],
  ['Mandvo', '🌿', 'mandvo', '#7CC07A', '#C9E9B8', '😊'],
  ['Pithi', '💛', 'pithi', '#F7C548', '#FFEBA6', '😅'],
  ['Garba', '💃', 'garba', '#F28C1E', '#FFC985', '😅'],
  ['Lagan', '❤️', 'lagan', '#C0262D', '#EC7E84', '😳'],
  ['Reception', '✨', 'reception', '#4B3F8F', '#8F82D2', '🤯'],
];
const POSE = [
  t => ({ mouth: 'grin', R: [40, -178], hR: 'open', L: [9, -14] }),
  t => ({ mouth: 'smile', L: CLASP, R: CLASP, hL: 'open', hR: 'open' }),
  t => ({ mouth: 'grin', R: [150, -40], hR: 'thumb', L: [9, -14] }),
  t => ({ mouth: 'grin', L: [150, -150], R: [150, -150], hL: 'open', hR: 'open' }),
  t => ({ mouth: 'grin', tilt: Math.sin(t * 6) * 7, L: [150, -150 + Math.sin(t * 9) * 16], R: [150, -150 - Math.sin(t * 9) * 16], hL: 'open', hR: 'open' }),
  t => ({ mouth: 'shy', L: CLASP, R: CLASP, hL: 'open', hR: 'open', tilt: 5 }),
  t => ({ mouth: 'grin', L: WAVE(t, 0), hL: 'open', R: [9, -14] }),
];

// ================= S1 Krupa points at an empty counter "0" — "Gujarati shaadi = KITNE outfits? 🤯" =================
addScene(0, 'c3', {
  svg: marigoldBorderBG('s1', '#F7C548', '#FFEBA6') + stand('s1k', KG.home, 420, feet(.74), .74) + BADGE('s1b'),
  html: `<div class="title" style="top:400px;font-size:70px" data-t="-1">Gujarati shaadi =<br><span class="g">KITNE</span> outfits? 🤯</div>` +
    LBL('c2', 'Ginna shuru karo! 👇', '', 330, 40),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1340,
  init() { counterSet('s1b', 0, '🤔'); },
  upd(t) { life('s1k', t, { mouth: t > T('c2') ? 'grin' : 'o', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: [9, -14], seed: 2 }); }
});

// ================= S2–S8 fast cuts: one function per beat, Krupa in its look, the counter ticks 1 → 7 =================
FUNCS.forEach(([name, ico, look, col, col2, emo], i) => {
  const id = `f${i}`, from = `c${i + 3}`, to = i === 6 ? 'c10' : `c${i + 4}`;
  addScene(from, to, {
    svg: marigoldBorderBG(id, col, col2) + stand(`${id}k`, KG[look], 440, feet(.9), .9) + BADGE(`${id}b`, `${from}+0.1`) +
      sparks([[180, 800], [760, 760], [200, 1180]], `${from}+0.15`) + flash(`${id}fl`),
    html: `<div class="pill gold" style="left:540px;top:330px;font-size:64px" data-t="${from}">${name} ${ico}</div>`,
    noWm: true, cam: [1.06, 1], fy: 900, capY: 1420,
    init() { counterSet(`${id}b`, i + 1, emo); },
    upd(t) {
      flashAt(`${id}fl`, t, T(from));
      life(`${id}k`, t, Object.assign({ brows: 'up', look: [.3, 0], seed: 2 }, POSE[i](t)));
    }
  });
});

// ================= S9 all 7 outfits on a rail; a long bill rolls out — "Budget? 😱" · "Sab 1-1 baar ✓" =================
addScene('c10', 'c14', {
  svg: marigoldBorderBG('s9', '#F7C548', '#FFEBA6') + `<path d="M80,520 H1000" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>` +
    KRUPA_G_LEH.map((lk, k) => `<g transform="translate(${130 + k * 137},${600})"><g data-t="c10+${(k * .1).toFixed(1)}" data-k="pop">${lehengaHangerSVG('', lk, .4)}</g></g>`).join('') +
    bust('s9k', KG.home, 300, FLOOR + 200, 1) + `<g transform="translate(780,820)"><g id="s9r">${receiptSVG('s9rc', ['💍', '🎁', '🌿', '💛', '💃', '❤️', '✨'], 'Budget? 😱', 560, 280)}</g></g>`,
  html: LBL('c10', '7 functions = <span class="hl">7 outfits</span> 🤯', 'c11-0.05', 330) + LBL('c11', 'Sab khareedo? <span class="hl">Budget?</span> 😱', 'c13-0.05', 330) +
    LBL('c13', 'Sab <span class="hl">1-1 baar</span> ✓ 😩', '', 330),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    receiptUnroll('s9rc', P(t, T('c11') + .2, 1.4, E.out), 560);
    const shock = t > T('c12');
    life('s9k', t, { pivot: 0, mouth: shock ? 'shock' : 'o', brows: shock ? 'worry' : 'up', look: [.8, -.2], tilt: shock ? 6 : 0, R: shock ? [40, -178] : CLASP, hR: 'open', L: shock ? [40, -178] : CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S10 "Aapke ghar ki shaadi mein kitne functions? 👇" — comments float up =================
addScene('c14', 'c16', {
  svg: marigoldBorderBG('s10', '#F7C548', '#FFEBA6') + bust('s10k', KG.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s10c', ['7 😅', '9 🙈', 'Gin nahi sakte 😂', '11! 🤯'])}</g>`,
  html: LBL('c14', 'Aapke ghar ki shaadi mein<br><span class="hl">kitne functions</span>? 👇', '', 320, 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    commentChips('s10c', 4, t, T('c14') + .3, .55, -40, 1100);
    life('s10k', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S11 the app ("? ? ?"): 7 cards stack up, each "Rent ✓" — "7 looks · 0 khareede 😌" =================
const STACK = id => rentStackScreen(id, KRUPA_G_LEH, FUNCS.map(f => f[0]));
addScene('c16', 'c19', {
  svg: marigoldBorderBG('s11', '#F7C548', '#FFEBA6') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s11ph', 0, 0, 560, 1000, STACK('s11s'))}</g>`,
  html: LBL('c16', 'Saaton looks <span class="hl">ek app</span> se 📲', 'c18-0.05', 320, 42) + LBL('c18', '7 looks · <span class="hl">0 khareede</span> 😌', '', 320, 46),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { for (let k = 0; k < 7; k++) { const kk = P(t, T('c16') + .3 + k * .28, .3, E.back); op($(`s11s-k${k}`), kk > 0 ? 1 : 0); } }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c19', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12ph', 0, 0, 560, 1000, STACK('s12s'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c19+0.9') + flash('s12fl'),
  html: LBL('c19', 'Woh <span class="hl">app</span>? 🤔', 'c19+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c19+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { for (let k = 0; k < 7; k++) op($(`s12s-k${k}`), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12s-real'), P(t, T('c19') + .9, .3));
    flashAt('s12fl', t, T('c19') + .9);
  }
});

// ================= S13 end card: Krupa in the reception look (full body) with her other looks around; share + OUTFIT =================
addScene('c20', 9999, {
  svg: marigoldBorderBG('s13', '#F7C548', '#FFEBA6') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    KRUPA_G_LEH.slice(0, 6).map((lk, k) => { const x = k < 3 ? 170 : 910, y = 640 + (k % 3) * 260;
      return `<g transform="translate(${x},${y})"><g data-t="c20+${(k * .1).toFixed(1)}" data-k="pop"><circle cy="40" r="105" fill="#fff" stroke="${OL}" stroke-width="4"/><g transform="translate(0,-20)">${lehengaHangerSVG('', lk, .3)}</g></g></g>`; }).join('') +
    stand('s13k', KG.reception, 540, feet(.82), .82) + `<g transform="translate(540,470)"><g data-t="c22" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c20', 'Jiski shaadi aane wali hai,<br>use <span class="hl">ABHI bhejo</span> 📤', 'c21-0.05', 330, 36) +
    LBL('c21', '7 functions · 7 looks · <span class="hl">1 SMART</span> decision 😎', 'c22-0.05', 300, 34) + LBL('c22', 'Comment <span class="hl">OUTFIT</span> 👇', '', 300) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s13k', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c22') + .5, L: WAVE(t, T('c20')), hL: 'open', R: [150, -40], hR: 'thumb', seed: 2 });
    commentType('s13cb', t, T('c22') + .1, 'OUTFIT', 700, 7);
  }
});

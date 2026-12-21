// ===== Mehendi mein 4 ghante ZAMEEN pe baithna… aur mera lehenga 6 kilo ka (female voice) =====
// Ankita (ANKITA_MK) narrates; cousin bride Riya (RIYA_MK), mehendi didi (DIDI_MK), cousins (COUSINS_MK), Mummy (MUMMY_DN).
// Sitting on the floor in a lehenga = the look stood lower + lehengaPoolSVG; in pants = sit: true on a floor-cushion seat.
// App = "? ? ?"; name at the reveal. Full bodies everywhere.
const AK = ANKITA_MK, RY = RIYA_MK, MM = MUMMY_DN;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const sitY = sc => FLOOR + 30 - 340 * sc;              // a sit: true look with its feet on the floor
const DROP = sc => 170 * sc;                           // how far a lehenga look sinks when sitting on the floor
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true }, o));
// a floor-cushion seat (two stacked cushions) for a sit: true look at x, drawn BEFORE her so her shins are in front
const SEAT = (x, sc, c = '#C0262D') => `<g transform="translate(${x},${FLOOR + 30})"><rect x="${-120 * sc}" y="${-250 * sc}" width="${240 * sc}" height="${250 * sc}" rx="${30 * sc}" fill="${c}" stroke="${OL}" stroke-width="5"/>` +
  `<path d="M${-104 * sc},${-125 * sc} H${104 * sc}" stroke="${C.gold}" stroke-width="6" stroke-dasharray="12 8"/></g>`;
// the pool sits low enough to cover the sunk skirt's hem (hem = FLOOR + 40 + DROP)
const POOL = (id, x, look, sc) => `<g id="${id}" transform="translate(${x},${FLOOR + 40 + DROP(sc) - 60 * sc})">${lehengaPoolSVG(look, sc)}</g>`;
const SWEAT = id => `<g id="${id}" opacity="0">${[[0, 0], [26, 30]].map(([x, y]) => `<path d="M${x},${y - 18} Q${x + 12},${y + 4} ${x},${y + 12} Q${x - 12},${y + 4} ${x},${y - 18} Z" fill="#8FD3F4" stroke="${OL}" stroke-width="3"/>`).join('')}</g>`;
const HSC = .8, HX = 380;                              // Ankita in the heavy lehenga on the floor

// ================= S1 hook: mehendi set; Ankita stuck on the floor in a huge stiff lehenga, arms out, sweating 😩 · "6 KG" =================
addScene(0, 'c4', {
  svg: mehendiSetBG('s1') + SEAT(790, .72, '#2F7F7A') + stand('s1d', DIDI_MK, 790, sitY(.72), .72) + `<g id="s1cone">${mehendiConeSVG()}</g>` +
    stand('s1a', AK.heavy, HX, feet(HSC) + DROP(HSC), HSC) + POOL('s1pool', HX, HEAVY_MK, HSC) +
    `<g transform="translate(${HX + 150},${FLOOR - 120})"><g id="s1kg" opacity="0"><g transform="scale(.8)">${kiloWeightSVG('6 KG')}</g></g></g>` +
    `<g transform="translate(${HX + 70},${FLOOR - 470})">${SWEAT('s1sw')}</g>` + EMO('s1e', HX - 120, FLOOR - 520, '😩', 60),
  html: `<div class="title" style="top:330px;font-size:52px" data-t="-1" data-out="c2">Mehendi mein <span class="g">4 GHANTE</span> zameen pe… lehenga <span class="g">6 KILO</span> 😩</div>` +
    LBL('c2', 'Pichli baar ka <span class="hl">DISASTER</span> 😂', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1340,
  upd(t) {
    const wob = t > T('c3') ? Math.sin(t * 9) * 4 : Math.sin(t * 3) * 1.5;
    life('s1a', t, { mouth: t > T('c3') ? 'grit' : 'worry', brows: 'worry', look: [.5, 0], tilt: wob, R: [70, -30], hR: 'open', L: [70, -30], hL: 'open', seed: 5 });
    const D = life('s1d', t, { mouth: 'smile', brows: 'up', look: [-.8, .3], R: [9, -14], L: [60, -30], hL: 'fist', seed: 12 }); atHand('s1cone', 's1d', D.hl, 0, -20, 0, .8);
    popIn('s1kg', t, T('c2') + 1.3); op($('s1sw'), Math.abs(Math.sin(t * 3))); popIn('s1e', t, T('c3'));
  }
});

// ================= S2 hands out for mehendi… the dupatta slides off 🙈 =================
addScene('c4', 'c5', {
  svg: mehendiSetBG('s2') + SEAT(790, .72, '#2F7F7A') + stand('s2d', DIDI_MK, 790, sitY(.72), .72) + `<g id="s2cone">${mehendiConeSVG()}</g>` +
    stand('s2a', AK.heavy, HX, feet(HSC) + DROP(HSC), HSC) + POOL('s2pool', HX, HEAVY_MK, HSC) +
    `<g id="s2dup"><g transform="scale(.8)">${fallingDupattaSVG(HEAVY_MK.dupatta)}</g></g>` + EMO('s2e', HX - 190, FLOOR - 560, '🙈', 64),
  html: LBL('c4+2.2', 'Dupatta <span class="hl">GIRA</span> 🙈', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1340,
  upd(t) {
    const fall = P(t, T('c4') + 2.2, .7, E.in);
    life('s2a', t, { mouth: fall > 0 ? 'shock' : 'smile', brows: fall > 0 ? 'worry' : 'up', look: [.8, .2], R: [100, -60], hR: 'open', L: [9, -14], seed: 5 });
    const sy = feet(HSC) + DROP(HSC) - 250 * HSC; tf($('s2dup'), HX - 40 - 60 * fall, sy + 330 * fall, 1, -70 * fall);
    const D = life('s2d', t, { mouth: 'smile', brows: 'up', look: [-.8, .3], R: [9, -14], L: [60, -30], hL: 'fist', seed: 12 }); atHand('s2cone', 's2d', D.hl, 0, -20, 0, .8);
    popIn('s2e', t, T('c4') + 2.5);
  }
});

// ================= S3 trying to get up: two cousins pull her up by the arms — "Uthaane ke liye 2 LOG 😭" =================
addScene('c5', 'c6', {
  svg: mehendiSetBG('s3') + stand('s3c0', COUSINS_MK[0], 160, feet(.74), .74) + stand('s3c1', COUSINS_MK[1], 640, feet(.74), .74) +
    stand('s3a', AK.heavy, 400, feet(HSC) + DROP(HSC), HSC) + POOL('s3pool', 400, HEAVY_MK, HSC) + EMO('s3e', 860, 560, '😭', 64) +
    `<g transform="translate(470,${FLOOR - 470})">${SWEAT('s3sw')}</g>`,
  html: LBL('c5+1.5', 'Uthaane ke liye <span class="hl">2 LOG</span> 😭', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1340,
  upd(t) {
    const up = P(t, T('c5') + 1.6, 1.2, E.io), tries = t < T('c5') + 1.5;
    tf($('s3aw'), 0, -DROP(HSC) * up + (tries ? Math.abs(Math.sin(t * 7)) * -14 : 0)); op($('s3pool'), 1 - up);
    life('s3a', t, { mouth: up > .9 ? 'worry' : 'grit', brows: 'worry', look: [0, -.2], tilt: tries ? Math.sin(t * 9) * 3 : 0, R: [70, -40], hR: 'open', L: [70, -40], hL: 'open', seed: 5 });
    const pull = t > T('c5') + 1.3;
    life('s3c0', t, { mouth: pull ? 'grit' : 'o', brows: 'up', look: [.9, 0], tilt: pull ? -6 : 0, R: pull ? [100, -60] : [9, -14], hR: 'fist', L: [9, -14], seed: 31 });
    life('s3c1', t, { mouth: pull ? 'grit' : 'o', brows: 'up', look: [-.9, 0], tilt: pull ? 6 : 0, R: [9, -14], L: pull ? [100, -60] : [9, -14], hL: 'fist', seed: 32 });
    op($('s3sw'), Math.abs(Math.sin(t * 3))); popIn('s3e', t, T('c5') + 2.6);
  }
});

// ================= S4 home: Riya's mehendi invite — thought "Is baar NAHI 🙅‍♀️" =================
addScene('c6', 'c7', {
  svg: HOME('s4') + stand('s4a', AK.home, 540, feet(.8), .8) +
    `<g id="s4inv"><rect x="-60" y="-80" width="120" height="160" rx="10" fill="#F7C548" stroke="${OL}" stroke-width="5"/><text y="-20" text-anchor="middle" font-size="44">🌿</text><text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="${C.text}">RIYA</text></g>`,
  html: BUB(540, 440, 'c6+2.4', '💭 Is baar <b>NAHI</b> 🙅‍♀️', 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const no = t > T('c6') + 2.4;
    const A = life('s4a', t, { mouth: no ? 'flat' : 'smile', brows: no ? 'angry' : 'up', look: [no ? 0 : -.6, .2], R: no ? [150, -150] : [9, -14], hR: 'open', L: [100, -60], hL: 'fist', seed: 5 });
    atHand('s4inv', 's4a', A.hl, -20, -40, -8, .9);
  }
});

// ================= S5 the app "? ? ?": filter "Mehendi 🌿" → light green anarkali "Rent ✓" · "HALKA ✓ COMFY ✓" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#EEF6E6"/>` + rosettes('s5r', 640, 900, .14, '#D8EBC8') + stand('s5a', AK.home, 170, feet(.62), .62) +
    `<g transform="translate(660,860) scale(.62)">${phoneSVG('s5ph', 0, 0, 560, 1000, filterRentScreen('s5f', ANAR_MK, ['Green', 'Anarkali'], ['Mehendi 🌿', 'Halka ✓']))}</g>`,
  html: LBL('c7+2.4', '<span class="hl">HALKA</span> ✓ <span class="hl">COMFY</span> ✓', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s5r'), 640, 900, 1, t * 6); op($('s5f-f0'), P(t, T('c7') + .8, .2)); op($('s5f-f1'), P(t, T('c7') + 1.3, .2)); op($('s5f-card'), P(t, T('c7') + 1.9, .3));
    life('s5a', t, { mouth: t > T('c7') + 1.9 ? 'grin' : 'o', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S6 Riya's mehendi: Ankita in the anarkali sits easily → stands up alone → both hands full of mehendi 🌿 · "AARAM se 😌" =================
addScene('c8', 'c9', {
  svg: mehendiSetBG('s6') + stand('s6a', AK.anar, 300, feet(.8) + DROP(.8), .8) + POOL('s6ap', 300, ANAR_MK, .8) +
    stand('s6r', RY, 780, feet(.72) + DROP(.72), .72) + POOL('s6rp', 780, { c: '#F7C548', d: '#D9A52E', b: '#7FB069' }, .72) +
    // close-up circle of her two mehendi hands (instead of drawing them on her small hands)
    `<g transform="translate(560,600)"><g id="s6zoom" opacity="0"><circle r="150" fill="#FFF4DE" stroke="${OL}" stroke-width="8"/><circle r="138" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="12 8"/>` +
    `<g transform="translate(-50,95) rotate(-12) scale(.62)">${mehendiHandSVG('#C98B62', 1, { bangles: true })}</g><g transform="translate(50,95) rotate(12) scale(-.62,.62)">${mehendiHandSVG('#C98B62', 1, { bangles: true })}</g></g></g>` +
    sparks([[180, 600], [430, 580]], 'c8+2.5'),
  html: LBL('c8+0.2', '<span class="hl">AARAM</span> se 😌', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1340,
  upd(t) {
    const up = P(t, T('c8') + 1.5, .8, E.io), hands = t > T('c8') + 2.5;
    tf($('s6aw'), 0, -DROP(.8) * up); op($('s6ap'), 1 - up);
    life('s6a', t, { mouth: up > 0 && up < 1 ? 'smile' : 'grin', brows: 'up', closed: up === 0, look: [.3, 0], R: hands ? [120, -110] : CLASP, hR: 'open', L: hands ? [120, -110] : CLASP, hL: 'open', seed: 5 });
    popIn('s6zoom', t, T('c8') + 2.5);
    life('s6r', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [9, -14], L: [9, -14], seed: 22 });
  }
});

// ================= S7 comments — "Mehendi mein aisa hua hai? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#EEF6E6"/>` + rosettes('s7r', 540, 900, .14, '#D8EBC8') + stand('s7a', AK.anar, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Haan 😭', 'Uth hi nahi paayi 😂', 'Dupatta gira 🙈', 'Har baar 🥲'])}</g>`,
  html: LBL('c9', 'Mehendi mein <span class="hl">aisa</span> hua hai? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c9') + .3, .8, -60, 1100); life('s7a', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); }
});

// ================= S8 Riya — "Tu toh sabse COMFORTABLE aur sabse SUNDAR! 😍" =================
addScene('c10', 'c11', {
  svg: mehendiSetBG('s8') + stand('s8a', AK.anar, 330, feet(.8), .8) + stand('s8r', RY, 730, feet(.78), .78) + EMO('s8e', 330, 500, '🥰', 60) + sparks([[230, 620], [440, 600]], 'c10+1'),
  html: BUB(560, 440, 'c10+0.9', 'Tu toh sabse <b>COMFORTABLE</b> aur sabse <b>SUNDAR!</b> 😍', 32),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s8r', t, { mouth: t > T('c10') + .9 && t < T('c11') - .3 ? talkMouth(t, true) : 'grin', brows: 'up', look: [-.8, 0], R: [9, -14], L: [100, -60], hL: 'open', seed: 22 });
    life('s8a', t, { mouth: 'shy', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s8e', t, T('c10') + 2.4);
  }
});

// ================= S9 home: the 6-kilo lehenga on a hanger → listed on the app · "STAGE ke liye 💃, ZAMEEN ke liye nahi 😂" =================
addScene('c11', 'c13', {
  svg: HOME('s9') + `<g transform="translate(250,560)">${lehengaHangerSVG('', HEAVY_MK, .62)}</g><g transform="translate(250,980)"><g transform="scale(.6)">${kiloWeightSVG('6 KG')}</g></g>` +
    stand('s9a', AK.home, 560, feet(.78), .78) + `<g transform="translate(860,860) scale(.42)">${phoneSVG('s9ph', 0, 0, 560, 1000, returnsScreen('s9l', [HEAVY_MK], ['Heavy Lehenga']))}</g>`,
  html: LBL('c12+1.6', '<span class="hl">STAGE</span> ke liye 💃, <span class="hl">ZAMEEN</span> ke liye nahi 😂', '', 340, 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    op($('s9l-r0'), P(t, T('c12') + .5, .25));
    life('s9a', t, { mouth: t > T('c12') + 1.6 ? 'grin' : 'flat', brows: 'up', look: [t > T('c12') ? .8 : -.8, 0], R: t > T('c12') ? [100, -60] : [9, -14], hR: 'point', L: t > T('c12') ? [9, -14] : [100, -60], hL: 'point', seed: 5 });
  }
});

// ================= S10 Mummy — "Achha kiya… ab uthaane ke liye 2 LOG nahi chahiye 😂" =================
addScene('c13', 'c14', {
  svg: HOME('s10') + stand('s10m', MM, 330, feet(.78), .78) + stand('s10a', AK.home, 740, feet(.76), .76) + EMO('s10e', 860, 520, '😂', 60),
  html: BUB(540, 440, 'c13+0.6', 'Achha kiya… ab uthaane ke liye <b>2 LOG</b> nahi chahiye 😂', 30),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    life('s10m', t, { mouth: t > T('c13') + .6 && t < T('c14') - .3 ? talkMouth(t, true) : 'smirk', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    life('s10a', t, { mouth: 'big', brows: 'up', closed: t > T('c13') + 2.4, look: [-.8, 0], tilt: Math.sin(t * 10) * 2, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s10e', t, T('c13') + 2.4);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, returnsScreen('s11a', [ANAR_MK, HEAVY_MK], ['Green Anarkali', 'Heavy Lehenga']))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c14+0.9') + flash('s11fl'),
  html: LBL('c14', 'Woh <span class="hl">app</span>? 🤔', 'c14+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c14+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1].forEach(i => op($(`s11a-r${i}`), 1)); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c14') + .9, .3));
    const f = t - T('c14') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Ankita (anarkali) and Riya; comment box types RENT; "Cousin ko tag karo 👯‍♀️" =================
addScene('c15', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#EEF6E6"/>` + rosettes('s12r', 540, 900, .16, '#D8EBC8') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12a', AK.anar, 380, feet(.72), .72) + stand('s12r2', RY, 720, feet(.72), .72) +
    `<g transform="translate(540,470)"><g data-t="c15+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c15', 'Outfit chahiye ya <span class="hl">rent</span> pe dena hai? ✨', 'c16', 320, 40) +
    LBL('c16', '<span class="hl">Cousin</span> ko tag karo 👯‍♀️', '', 320, 46) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s12r2', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 22 });
    commentType('s12cb', t, T('c15') + 1.0, 'RENT', 700, 7);
  }
});

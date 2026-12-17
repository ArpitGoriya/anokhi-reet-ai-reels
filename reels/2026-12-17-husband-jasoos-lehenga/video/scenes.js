// ===== Husband ko laga main DOOSRI shaadi ki planning kar rahi hoon… lehenga dekhkar! 😳 (female voice) =====
// Nisha (NISHA_J .home / .bridal) narrates; husband Karan (KARAN_J, Aman's face from the sherwani reel); Saas ji
// (SAAS_J, SAAS_J.up = specs pushed up). The bedroom door (roomDoorSVG at x 800) is where they spy from.
// Frame 0: Karan at the door + the big title. Full bodies in every scene. App = "ek app" / "? ? ?"; name at the reveal.
const NJ = NISHA_J, KR = KARAN_J, SJ = SAAS_J;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = id => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="#BFE3F2"/></g>`;
const NIGHT = id => homeBG(id, { night: true, noShelf: true, noClock: true, lampX: 360 });
const DAY = id => homeBG(id, { noShelf: true, noClock: true });
const DOOR_X = 800, DOOR_C = DOOR_X + 115;
const LEH = id => `<g id="${id}">${lehengaHangerSVG('', BRIDAL_J, .62)}</g>`;
// someone peeking in the doorway: back, the person (drawn by the caller), front
const door = (who) => roomDoorSVG(DOOR_X, 'back') + who + roomDoorSVG(DOOR_X, 'front');

// ================= S1 night: Nisha at the mirror with her red bridal lehenga; Karan peeking at the door (frame 0) =================
addScene(0, 'c3', {
  svg: NIGHT('s1') + standMirrorSVG('s1m') + door(stand('s1k', KR, DOOR_C, feet(.72), .72)) +
    stand('s1n', NJ.home, 470, feet(.78), .78) + LEH('s1l') + EMO('s1e', DOOR_C, 560, '😳', 70),
  html: `<div class="title" style="top:330px;font-size:44px" data-t="-1">Husband ko laga main <span class="g">DOOSRI</span><br>shaadi ki planning kar rahi hoon 😳</div>` +
    LBL('c2', 'Baar baar <span class="hl">SHAADI</span> wala lehenga 👰', '', 470, 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { tf($('s1m'), 210, FLOOR); },
  upd(t) {
    const A = life('s1n', t, { mouth: 'smile', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 2) * 4, R: [150, -110], hR: 'fist', L: CLASP, hL: 'open', seed: 3 }); atHand('s1l', 's1n', A.hr, -20, 80, 0, 1);
    life('s1k', t, { mouth: 'o', brows: 'up', look: [-.9, 0], tilt: -8, R: [100, -100], hR: 'open', L: [9, -14], seed: 5 }); op($('s1e'), 1); tf($('s1e'), 0, 0, 1 + Math.sin(t * 6) * .05);
  }
});

// ================= S2 "Sach kya tha? End tak dekho 👀" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s2r', 540, 900, .14, '#F2B6C4') + stand('s2n', NJ.home, 540, feet(.8), .8) + EMO('s2e', 760, 600, '🤫', 90),
  html: LBL('c3', 'Sach kya tha? <span class="hl">End tak</span> dekho 👀', '', 340, 46),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); popIn('s2e', t, T('c3') + .3); life('s2n', t, { mouth: 'smile', brows: 'up', look: [0, 0], closed: Math.sin(t * 4) > .8, R: [30, -170], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S3 night: almari → lehenga → mirror; Karan's head slides in at the door 👀 =================
addScene('c4', 'c6', {
  svg: NIGHT('s3') + almirahSVG('s3al', 190, FLOOR, .95) + door(`<g id="s3kw">${stand('s3k', KR, 0, feet(.72), .72)}</g>`) +
    stand('s3n', NJ.home, 520, feet(.78), .78) + LEH('s3l') + EMO('s3e', DOOR_C, 560, '👀', 70),
  html: LBL('c4', '🌙 Raat ko… <span class="hl">lehenga</span> bahar', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { $('s3al-inside').innerHTML = `<g transform="translate(-60,-470)">${lehengaHangerSVG('', { c: C.emerald, d: C.emeraldDark }, .42)}</g><g transform="translate(40,-470)">${lehengaHangerSVG('', { c: C.pink, d: C.pinkDark }, .42)}</g>`; tf($('s3al-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s3al-dR'), 0, 0, .13, 0, 150, 0, 1); },
  upd(t) {
    const A = life('s3n', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], tilt: Math.sin(t * 2) * 5, R: [150, -110], hR: 'fist', L: CLASP, hL: 'open', seed: 3 }); atHand('s3l', 's3n', A.hr, -20, 80, 0, 1);
    tf($('s3kw'), lerp(DOOR_C + 260, DOOR_C, P(t, T('c5'), .6, E.out)), 0);
    life('s3k', t, { mouth: 'o', brows: 'up', look: [-.9, 0], tilt: -10, R: [100, -100], hR: 'open', L: [9, -14], seed: 5 }); popIn('s3e', t, T('c5') + .5);
  }
});

// ================= S4 three days: Day 1 lehenga by the window · Day 2 photos 📸 · Day 3 smiling at her phone; Karan more suspicious =================
addScene('c6', 'c7', {
  svg: DAY('s4') + garmentStandSVG(200, FLOOR - 560) + `<g transform="translate(200,${FLOOR - 560})">${lehengaHangerSVG('', BRIDAL_J, .8)}</g>` +
    door(stand('s4k', KR, DOOR_C, feet(.72), .72)) + stand('s4n', NJ.home, 500, feet(.78), .78) + `<g id="s4ph">${MINIPHONE('s4m')}</g>` + flash('s4fl') + EMO('s4e', DOOR_C + 70, 560, '😰', 60),
  html: LBL('c6', '📅 Day 1', 'c6+1.2', 340, 46) + LBL('c6+1.2', '📅 Day 2 · 📸', 'c6+2.4', 340, 46) + LBL('c6+2.4', '📅 Day 3 · 😊📱', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const d = t - T('c6'), ph = d < 1.2 ? 0 : d < 2.4 ? 1 : 2;
    const A = life('s4n', t, { mouth: ph === 2 ? 'grin' : 'smile', brows: 'up', look: ph === 0 ? [-.8, 0] : ph === 1 ? [-.8, .1] : [.3, .5], R: ph === 0 ? [100, -100] : [60, -165], hR: ph === 0 ? 'point' : 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s4ph', 's4n', A.hr, 0, -20, 0, 1); op($('s4ph'), ph ? 1 : 0);
    const f = (d - 1.4) % .6; op($('s4fl'), ph === 1 && f < .2 ? .5 * (1 - f / .2) : 0);
    life('s4k', t, { mouth: ph === 2 ? 'worry' : 'flat', brows: ph === 0 ? 'up' : 'angry', look: [-.9, 0], tilt: -8, R: ph ? CLASP : [100, -100], hR: 'open', L: ph ? CLASP : [9, -14], hL: 'open', sweat: ph === 2 ? 1 : 0, seed: 5 });
    popIn('s4e', t, T('c6') + 2.5);
  }
});

// ================= S5 kitchen: Karan whispers to Saas ji — "Mummy, ye kuch toh CHHUPA rahi hai! 😰"; Saas ji lowers her specs 🧐 =================
addScene('c7', 'c8', {
  svg: kitchenBG('s5') + stand('s5k', KR, 380, feet(.8), .8) + stand('s5s', SJ, 720, feet(.78), .78),
  html: BUB(540, 340, 'c7+0.6', 'Mummy, ye kuch toh <b>CHHUPA</b> rahi hai! 😰', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    life('s5k', t, { mouth: talkMouth(t, t > T('c7') + .6), brows: 'worry', look: [.8, 0], tilt: 8, R: [100, -150], hR: 'open', L: CLASP, hL: 'open', sweat: 1, seed: 5 });
    life('s5s', t, { mouth: 'flat', brows: 'angry', look: [-.8, .3], tilt: -4, R: CLASP, hR: 'open', L: [9, -14], seed: 8 });
  }
});

// ================= S6 next night: Karan and Saas ji at the door, one head above the other 😂; Nisha photographs the border =================
addScene('c8', 'c9', {
  svg: NIGHT('s6') + garmentStandSVG(200, FLOOR - 560) + `<g transform="translate(200,${FLOOR - 560})">${lehengaHangerSVG('', BRIDAL_J, .8)}</g>` +
    door(stand('s6k', KR, DOOR_C + 30, feet(.76), .76) + stand('s6s', SJ, DOOR_C - 30, feet(.56), .56)) + stand('s6n', NJ.home, 470, feet(.76), .76) + `<g id="s6ph">${MINIPHONE('s6m')}</g>` + flash('s6fl'),
  html: LBL('c8', '🌙 Agli raat… <span class="hl">DO</span> jasoos 🕵️‍♀️😂', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const A = life('s6n', t, { mouth: 'smile', brows: 'up', look: [-.8, .3], R: [60, -165], hR: 'fist', L: CLASP, hL: 'open', seed: 3 }); atHand('s6ph', 's6n', A.hr, 0, -20, 0, 1);
    const f = (t - T('c8') - .5) % 1; op($('s6fl'), f > 0 && f < .2 ? .5 * (1 - f / .2) : 0);
    life('s6k', t, { mouth: 'o', brows: 'up', look: [-.9, 0], tilt: -10, R: [100, -100], hR: 'open', L: [9, -14], seed: 5 });
    life('s6s', t, { mouth: 'o', brows: 'up', look: [-.9, 0], tilt: -6, R: CLASP, hR: 'open', L: [9, -14], seed: 8 });
  }
});

// ================= S7 "Aapke ghar ka JASOOS kaun hai? 👇" — comments =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s7r', 540, 900, .14, '#F2B6C4') + stand('s7n', NJ.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Husband 😂', 'Saas 🧐', 'Mummy 🕵️‍♀️', 'Main khud 🙈'])}</g>`,
  html: LBL('c9', 'Aapke ghar ka <span class="hl">JASOOS</span> kaun hai? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c9') + .3, .6, -60, 1100); life('s7n', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S8 Karan bursts in, Saas ji right behind — "Ye sab KYA hai?! 😤" =================
addScene('c10', 'c11', {
  svg: DAY('s8') + stand('s8n', NJ.home, 270, feet(.78), .78) + `<g id="s8kw">${stand('s8k', KR, 0, feet(.8), .8)}</g>` + `<g id="s8sw">${stand('s8s', SJ, 0, feet(.72), .72)}</g>`,
  html: BUB(640, 340, 'c10+1.2', 'Ye sab <b>KYA</b> hai?! 😤', 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    tf($('s8kw'), lerp(1250, 640, P(t, T('c10') + .6, .5, E.out)), 0); tf($('s8sw'), lerp(1400, 900, P(t, T('c10') + .8, .5, E.out)), 0);
    life('s8k', t, { mouth: t > T('c10') + 1.2 ? 'shock' : 'flat', brows: 'angry', look: [-.9, 0], R: [150, -150], hR: 'open', L: [100, -60], hL: 'open', seed: 5 });
    life('s8s', t, { mouth: 'flat', brows: 'angry', look: [-.9, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 8 });
    life('s8n', t, { mouth: 'smile', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S9 Nisha turns her phone: "? ? ?" listing "Red Bridal Lehenga · Rent par ✓" + 3 bookings; Karan's jaw drops =================
addScene('c11', 'c13', {
  svg: DAY('s9') + `<rect width="${W}" height="${H}" fill="#FFF8EC" opacity=".5"/>` + stand('s9n', NJ.home, 170, feet(.66), .66) + stand('s9k', KR, 940, feet(.68), .68) +
    `<g transform="translate(560,740) scale(.6)">${phoneSVG('s9ph', 0, 0, 560, 1000, listScreen('s9l', BRIDAL_J, ['Red Bridal', 'Lehenga']))}</g>` +
    [0, 1, 2].map(i => `<g transform="translate(560,${1070 + i * 0})"><g id="s9b${i}" opacity="0">${toastSVG('🔔 Booking ✓  ×' + (i + 1), 420)}</g></g>`).join('') + EMO('s9e', 940, 560, '😳', 70),
  html: LBL('c11', 'Maine <span class="hl">phone</span> dikhaya… 📱', 'c12-0.05', 340, 42) + LBL('c12', 'Ek <span class="hl">app</span> pe… aur <span class="hl">3 bookings</span> 🔔', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { [0, 1, 2, 3].forEach(i => op($(`s9l-s${i}`), 1)); },
  upd(t) {
    op($('s9l-card'), P(t, T('c11') + .3, .3));
    [0, 1, 2].forEach(i => { const at = T('c12') + .4 + i * .6; op($(`s9b${i}`), t > at && (i === 2 || t < at + .6) ? 1 : 0); });
    life('s9n', t, { mouth: 'smile', brows: 'up', look: [.8, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
    life('s9k', t, { mouth: t > T('c12') + .8 ? 'shock' : 'o', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 5 }); popIn('s9e', t, T('c12') + 1);
  }
});

// ================= S10 a coin jar fills — "1 baar pehna → har mahine SHAADI mein 💃" =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s10r', 540, 900, .14, '#F5D9B5') + stand('s10n', NJ.bridal, 250, feet(.8), .8) +
    `<g transform="translate(740,820) scale(1.3)">${coinJarSVG('s10j', 10, '')}</g>` + sparks([[600, 560], [900, 600]], 'c13+0.6'),
  html: LBL('c13', '1 baar pehna → har mahine <span class="hl">SHAADI</span> mein 💃', '', 340, 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { tf($('s10r'), 540, 900, 1, t * 6); jarFill('s10j', 10, t, T('c13') + .2, 2.4); life('s10n', t, { mouth: 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 3) * 5, R: [150, -150], hR: 'open', L: [9, -14], seed: 3 }); }
});

// ================= S11 Karan quiet; Saas ji pushes her specs up — "Bahu… MERA wala bhi daal de 🙈" =================
addScene('c14', 'c16', {
  svg: DAY('s11') + stand('s11n', NJ.home, 230, feet(.76), .76) + stand('s11k', KR, 520, feet(.8), .8) + `<g id="s11a">${stand('s11s', SJ, 820, feet(.76), .76)}</g><g id="s11b" opacity="0">${stand('s11s2', SJ.up, 820, feet(.76), .76)}</g>`,
  html: LBL('c14', 'Karan <span class="hl">chup</span>… 😶', 'c15-0.05', 340, 44) + BUB(740, 340, 'c15', 'Bahu… <b>MERA</b> wala bhi daal de 🙈', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const up = t > T('c14') + 1.6; op($('s11a'), up ? 0 : 1); op($('s11b'), up ? 1 : 0);
    life(up ? 's11s2' : 's11s', t, { mouth: up ? (t > T('c15') ? talkMouth(t, t < T('c16') - .3) : 'grin') : 'o', brows: 'up', look: [-.6, 0], tilt: up ? 5 : 0, R: up ? [150, -170] : CLASP, hR: 'open', L: [9, -14], seed: 8 });
    life('s11k', t, { mouth: 'flat', brows: 'worry', look: [-.4, .3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s11n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S12 Nisha smirks at Karan — "Pichli baar SHERWANI se daraya tha… ab hisaab BARABAR 😏"; Karan facepalms =================
addScene('c16', 'c17', {
  svg: DAY('s12') + stand('s12n', NJ.home, 330, feet(.8), .8) + stand('s12k', KR, 740, feet(.8), .8) + EMO('s12e', 740, 540, '🤦‍♂️', 70),
  html: BUB(540, 340, 'c16+0.4', 'Pichli baar <b>SHERWANI</b> se daraya tha… ab hisaab <b>BARABAR</b> 😏', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    life('s12n', t, { mouth: talkMouth(t, t < T('c17') - .4), brows: 'up', look: [.9, 0], tilt: 6, R: CLASP, hR: 'open', L: [150, -40], hL: 'open', seed: 3 });
    const fp = t > T('c16') + 2.2;
    life('s12k', t, { mouth: fp ? 'grin' : 'o', brows: 'worry', closed: fp, look: [-.8, 0], R: fp ? [20, -178] : CLASP, hR: 'open', L: [9, -14], seed: 5 }); popIn('s12e', t, T('c16') + 2.3);
  }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, listScreen('s13l', BRIDAL_J, ['Red Bridal', 'Lehenga']))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.9') + flash('s13fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s13l-s${i}`), 1)); op($('s13l-card'), 1); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6); op($('s13l-real'), P(t, T('c17') + .9, .3));
    const f = t - T('c17') - .9; op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Nisha in her red lehenga, Karan, Saas ji (full body); comment box types RENT; logo =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s14r', 540, 900, .16, '#F2B6C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s14k', KR, 190, feet(.74), .74) + stand('s14n', NJ.bridal, 540, feet(.8), .8) + stand('s14s', SJ.up, 890, feet(.72), .72) + sparks([[330, 640], [750, 640]], 'c18+0.2') +
    `<g transform="translate(540,470)"><g data-t="c18+0.3" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c18', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', '', 320, 38) +
    `<img id="s14wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6);
    life('s14k', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 5 });
    life('s14n', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c18')), hR: 'open', L: [9, -14], seed: 3 });
    life('s14s', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: CLASP, hR: 'open', L: [150, -40], hL: 'thumb', seed: 8 });
    commentType('s14cb', t, T('c18') + 1.2, 'RENT', 700, 7);
  }
});

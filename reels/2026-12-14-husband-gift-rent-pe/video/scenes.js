// ===== Husband ne lehenga gift kiya… aur maine use RENT pe de diya 😳 (female voice) =====
// Payal (PAYAL_A .home lilac kurti / .leh rose-gold lehenga) narrates; husband Vivek (VIVEK_A, blue shirt).
// App = "ek app" / "? ? ?" until the reveal. New: balloonBunchSVG, anniversaryBannerSVG, watchSVG.
const PA = PAYAL_A, VI = VIVEK_A, RG = ROSEGOLD_A;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const LISTING = id => listScreen(id, RG, ['Rose-gold', 'Lehenga']);
const LEH_IN = sc => `<g transform="translate(0,-360)">${lehengaHangerSVG('', RG, sc)}</g>`;
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); };
const WRIST = id => `<g id="${id}"><g transform="rotate(90)">${watchSVG(.2)}</g></g>`;
const PARTY = id => `<rect width="${W}" height="${H}" fill="#FBE0E6"/>` + rosettes(id + 'r', 540, 760, .16, '#F2B6C4') +
  `<g transform="translate(540,380)">${anniversaryBannerSVG()}</g><g transform="translate(130,${FLOOR - 60})">${balloonBunchSVG(id + 'b1')}</g><g transform="translate(950,${FLOOR - 60})">${balloonBunchSVG(id + 'b2', ['#C9BEF0', '#F06A9A', '#F2C14E', '#E2384D', '#E7A79A'])}</g>` + floorSVG('#C99A86');
const bob = (id, x, y, t, ph = 0) => tf($(id), 0, Math.sin(t * 1.6 + ph) * 8, 1, Math.sin(t * 1.2 + ph) * 3);

// ================= S1 Payal holds up the rose-gold lehenga; Vivek behind her, shocked =================
addScene(0, 'c4', {
  svg: homeBG('s1h', { noShelf: true, noClock: true }) + stand('s1v', VI, 790, feet(.78), .78) + stand('s1p', PA.home, 330, feet(.84), .84) +
    `<g id="s1l"><g transform="translate(0,-190)">${lehengaHangerSVG('', RG, .62)}</g></g>` + EMO('s1e', 930, 560, '😳', 70),
  html: `<div class="title" style="top:340px;font-size:48px" data-t="-1">Husband ka <span class="g">GIFT</span>…<br>maine <span class="g">RENT</span> pe de diya 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    const A = life('s1p', t, { mouth: t > T('c3') ? 'smirk' : 'grin', brows: 'up', look: [.3, 0], tilt: -4, R: [150, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s1l', 's1p', A.hr, 0, 20, Math.sin(t * 2) * 4, 1);
    const shock = t > T('c3') + .2;
    life('s1v', t, { mouth: shock ? 'shock' : 'smile', brows: shock ? 'up' : 'norm', look: [-.8, 0], tilt: shock ? 6 : 0, L: shock ? [40, -178] : CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 9 });
    popIn('s1e', t, T('c3') + .4);
  }
});

// ================= S2 "Unka reaction? End tak dekho 👀" — Payal winks =================
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#F1EAFB"/>` + rosettes('s2r', 540, 900, .16, '#CFC0EC') + bust('s2p', PA.home, 540, FLOOR + 220, 1.1) + EMO('s2e', 830, 760, '👀', 90),
  html: LBL('c4', 'Unka <span class="hl">reaction</span>? End tak dekho 👀', '', 360, 44),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1400,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 6); popIn('s2e', t, T('c4') + .6);
    life('s2p', t, { pivot: 0, mouth: 'smirk', brows: 'up', wink: t > T('c4') + .8, look: [0, 0], tilt: -6, R: [100, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S3 the anniversary party: balloons, Payal in rose-gold with Vivek — guests "Kitna sundar! 😍" =================
addScene('c5', 'c7', {
  svg: PARTY('s3') + stand('s3g1', HANSA_B.home, 150, feet(.56), .56) + stand('s3g2', NISHA_B, 930, feet(.56), .56) +
    stand('s3v', VI, 640, feet(.72), .72) + stand('s3p', PA.leh, 420, feet(.74), .74) + sparks([[300, 760], [780, 700]], 'c5+0.4'),
  html: BUB(540, 560, 'c6', '<b>Kitna sundar!</b> 😍', 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1390,
  upd(t) {
    bob('s3b1', 0, 0, t); bob('s3b2', 0, 0, t, 1.3);
    life('s3p', t, { mouth: 'grin', brows: 'up', look: [.2, 0], tilt: Math.sin(t * 1.5) * 4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 3 });
    life('s3v', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], tilt: 3, R: [150, -40], hR: 'thumb', L: [9, -14], seed: 9 });
    const g = t > T('c6'); [['s3g1', .8, 4], ['s3g2', -.8, 5]].forEach(([id, lk, sd]) => life(id, t, { mouth: g ? 'big' : 'smile', brows: 'up', look: [lk, 0], R: g ? [40, -178] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: sd }));
  }
});

// ================= S4 "Phir lehenga ALMARI mein 🔒" =================
addScene('c7', 'c8', {
  svg: homeBG('s4h', { noShelf: true, noClock: true }) + almirahSVG('s4al', 540, FLOOR, 1.35) + EMO('s4lk', 540, 640, '🔒', 120),
  html: LBL('c7', 'Phir lehenga <span class="hl">ALMARI</span> mein 🔒'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1400,
  init() { $('s4al-inside').innerHTML = LEH_IN(.95); },
  upd(t) { doors('s4al', 1 - P(t, T('c7') + .5, .45, E.in)); popIn('s4lk', t, T('c7') + 1); }
});

// ================= S5 the app ("? ? ?"): Photo → Size → Rent → Ready ✓ — "Rose-gold Lehenga · Rent par ✓" =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#F1EAFB"/>` + rosettes('s5r', 540, 900, .14, '#CFC0EC') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s5p', 0, 0, 560, 1000, LISTING('s5l'))}</g>`,
  html: LBL('c8', 'Agle hafte… ek <span class="hl">app</span> pe list ✓ 📲'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); [0, 1, 2, 3].forEach(i => op($(`s5l-s${i}`), P(t, T('c8') + .2 + i * .3, .15))); op($('s5l-card'), P(t, T('c8') + 1.5, .25)); }
});

// ================= S6 Vivek sees the listing — "Mera GIFT? Rent pe?! 😤" =================
addScene('c9', 'c11', {
  svg: homeBG('s6h', { noShelf: true }) + stand('s6p', PA.home, 300, feet(.8), .8) + stand('s6v', VI, 740, feet(.82), .82) +
    `<g id="s6ph"><g transform="scale(.2)">${phoneSVG('s6pp', 0, 0, 560, 1000, LISTING('s6l'))}</g></g>` + EMO('s6e', 920, 540, '😤', 80),
  html: BUB(700, 360, 'c10', 'Mera <b>GIFT</b>? Rent pe?! 😤', 46),
  noWm: true, cam: [1, 1.05], fy: 840, capY: 1390,
  init() { [0, 1, 2, 3].forEach(i => op($(`s6l-s${i}`), 1)); op($('s6l-card'), 1); },
  upd(t) {
    const ang = t > T('c9') + 1;
    const A = life('s6v', t, { mouth: t > T('c10') ? talkMouth(t, t < T('c11') - .2) : (ang ? 'shock' : 'flat'), brows: ang ? 'angry' : 'norm', look: [-.6, .4], tilt: ang ? -4 : 0, R: [130, -110], hR: 'open', L: t > T('c10') ? [100, -60] : CLASP, hL: 'open', seed: 9 });
    atHand('s6ph', 's6v', A.hr, -10, -40, -8, 1);
    life('s6p', t, { mouth: ang ? 'worry' : 'smile', brows: ang ? 'worry' : 'norm', look: [.8, 0], tilt: ang ? 4 : 0, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 3 });
    popIn('s6e', t, T('c10') + .2);
  }
});

// ================= S7 Vivek on the sofa, arms crossed, turned away — "2 din baat nahi 😶" =================
addScene('c11', 'c12', {
  svg: homeBG('s7h', { noShelf: true }) + sofaSVG(640, FLOOR - 40) + bust('s7v', VI, 700, FLOOR + 10, .85) + stand('s7p', PA.home, 220, feet(.78), .78) + EMO('s7e', 880, 560, '😶', 80),
  html: LBL('c11', '<span class="hl">2 din</span> baat nahi 😶', '', 360, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    life('s7v', t, { pivot: 0, mouth: 'flat', brows: 'angry', look: [1, -.2], tilt: 8, R: ARMS_X, L: ARMS_X, hL: 'fist', hR: 'fist', seed: 9 });
    life('s7p', t, { mouth: 'worry', brows: 'worry', look: [.8, 0], tilt: 4, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 3 });
    popIn('s7e', t, T('c11') + .4);
  }
});

// ================= S8 "1 mahina baad… 📅" 🔔🔔🔔 — the gift box opens on a watch ⌚ — "Ye tumhare LEHENGE ki bookings se 😌" =================
addScene('c12', 'c17', {
  svg: homeBG('s8h', { noShelf: true }) + sofaSVG(700, FLOOR - 40) + bust('s8v', VI, 760, FLOOR + 10, .85) + stand('s8p', PA.home, 290, feet(.8), .8) +
    `<g id="s8gw"><g transform="scale(.75)">${giftBoxSVG('s8g', '#C9BEF0', C.gold)}</g><g id="s8w" opacity="0"><g transform="translate(0,-170)">${watchSVG(.9)}</g></g></g>` +
    EMO('s8b1', 180, 520, '🔔', 70) + EMO('s8b2', 540, 480, '🔔', 70) + EMO('s8b3', 900, 520, '🔔', 70) + EMO('s8e', 940, 600, '😳', 70),
  html: LBL('c12', '<span class="hl">1 mahina</span> baad… 📅', 'c13-0.05') + LBL('c13', 'Wahi <span class="hl">WATCH</span> ⌚😳', 'c15-0.05') +
    BUB(330, 360, 'c15', 'Ye tumhare <b>LEHENGE</b> ki<br><b>bookings</b> se 😌', 40),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    ['s8b1', 's8b2', 's8b3'].forEach((id, i) => { popIn(id, t, T('c12') + .1 + i * .3); op($(id), t > T('c12') + .1 + i * .3 && t < T('c13') ? 1 : 0); });
    const give = P(t, T('c12') + 1, .8, E.inOut);
    tf($('s8gw'), lerp(420, 490, give), lerp(FLOOR - 200, FLOOR - 150, give), 1);
    const open = P(t, T('c13') + .1, .5, E.out); tf($('s8g-lid'), lerp(0, -60, open), lerp(0, -140, open), 1, lerp(0, -30, open));
    op($('s8g-pop'), open > 0 && open < 1 ? 1 : 0); op($('s8w'), open); tf($('s8w'), 0, lerp(80, 0, open), lerp(.4, 1, open));
    const wow = t > T('c13') + .4;
    life('s8v', t, { pivot: 0, mouth: wow ? (t > T('c15') + .4 ? 'grin' : 'shock') : 'flat', brows: wow ? 'up' : 'angry', look: [-.7, .3], tilt: wow ? -4 : 6, R: wow ? [40, -178] : ARMS_X, L: wow ? CLASP : ARMS_X, hR: 'open', hL: 'open', seed: 9 });
    life('s8p', t, { mouth: t > T('c15') ? talkMouth(t, t < T('c17') - .2) : 'smile', brows: 'up', look: [.8, .2], tilt: -4, R: give < 1 && t > T('c12') + .8 ? [100, -60] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    popIn('s8e', t, T('c13') + .5);
  }
});

// ================= S9 "Sabse KHAAS gift kya mila? 👇" — comments =================
addScene('c17', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#F1EAFB"/>` + rosettes('s9r', 540, 900, .14, '#CFC0EC') + bust('s9p', PA.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s9c', ['Phone 📱', 'Gold 💍', 'Kuch nahi 😭', 'Surprise trip ✈️'])}</g>`,
  html: LBL('c17', 'Sabse <span class="hl">KHAAS</span> gift kya mila? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); commentChips('s9c', 4, t, T('c17') + .5, .6, -60, 1100);
    life('s9p', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S10 Vivek hugs Payal, then grins — "Agli anniversary pe DO lehenge… ek tumhare liye, ek BUSINESS ke liye 😂" =================
addScene('c19', 'c22', {
  svg: homeBG('s10h', { noShelf: true }) + `<g id="s10pw">${stand('s10p', PA.home, 0, 0, .82)}</g><g id="s10vw">${stand('s10v', VI.watch, 0, 0, .84)}</g>` + WRIST('s10wr') +
    `<g transform="translate(540,420)">${heartBurstSVG('s10hb', 10)}</g>`,
  html: BUB(540, 340, 'c20', 'Agli anniversary pe <b>DO</b> lehenge… 😏', 38, 'c21-0.05') + BUB(540, 340, 'c21', 'Ek tumhare liye… ek <b>BUSINESS</b> ke liye 😂', 38),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    const hug = t < T('c20') - .1, k = P(t, T('c19') + .1, .5, E.out), back = P(t, T('c20') - .3, .4, E.out);
    const gap = hug ? lerp(220, 80, k) : lerp(80, 200, back);
    tf($('s10pw'), 540 - gap, feet(.82), 1); tf($('s10vw'), 540 + gap, feet(.84), 1);
    heartBurst('s10hb', 10, t, T('c19') + .5);
    life('s10p', t, { mouth: hug ? 'grin' : (t > T('c21') + .5 ? 'big' : 'grin'), brows: 'up', closed: hug && k > .8, look: [.8, 0], tilt: hug ? 8 : -4, R: hug ? [150, -120] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    const A = life('s10v', t, { mouth: hug ? 'smile' : talkMouth(t, t < T('c22') - .2), brows: 'up', closed: hug && k > .8, look: [-.8, 0], tilt: hug ? -8 : 4, R: hug ? [150, -120] : [100, -60], hR: hug ? 'open' : 'point', L: CLASP, hL: 'open', seed: 9 });
    atHand('s10wr', 's10v', A.hr, 0, 34, 0, 1);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c22', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, LISTING('s11l'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c22+0.9') + flash('s11fl'),
  html: LBL('c22', 'Woh <span class="hl">app</span>? 🤔', 'c22+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c22+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11l-s${i}`), 1)); op($('s11l-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11l-real'), P(t, T('c22') + .9, .3));
    const f = t - T('c22') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Payal in rose-gold and Vivek with his watch (full body); comment box types RENT; logo =================
addScene('c23', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE0E6"/>` + rosettes('s12r', 540, 900, .16, '#F2B6C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12p', PA.leh, 380, feet(.8), .8) + stand('s12v', VI.watch, 720, feet(.82), .82) + WRIST('s12wr') + sparks([[130, 640], [950, 640]], 'c23+0.2') +
    `<g transform="translate(540,470)"><g data-t="c23+0.4" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c23', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', 'c24-0.05', 320, 38) + LBL('c24', 'Comment <span class="hl">RENT</span> 👇', '', 320) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12p', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c24') + .6, R: WAVE(t, T('c23')), hR: 'open', L: [9, -14], seed: 3 });
    const A = life('s12v', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 9 });
    atHand('s12wr', 's12v', A.hr, 0, 34, 0, 1);
    commentType('s12cb', t, T('c24'), 'RENT', 700, 7);
  }
});

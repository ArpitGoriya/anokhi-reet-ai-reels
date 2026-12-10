// ===== Biwi boli sherwani bech do… aaj wahi sherwani uski shopping karwa rahi hai! (male voice) =====
// Aman (AMAN_S) narrates; Priya (PRIYA_S) his wife, Mummy (MUMMY_SH), the shopkeeper (SETH_SB), three grooms
// (GROOMS_SB) in Aman's cream sherwani. No amounts anywhere (brand). App = "ek app" / "? ? ?" until the reveal.
// New: versusBoardSVG (AMAN vs PRIYA bookings), shopBagSVG, listScreen sherwani card, rentalsScreen o.tag.
const AM = AMAN_S, PR = PRIYA_S, MU = MUMMY_SH;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const SHERW = (id, sc) => sherwaniHangerSVG(id, '#F2E3C0', '#D6B97A', sc);
const SHERW_LOOK = { sherwani: true, c: '#F2E3C0', d: '#D6B97A' };
const PL5 = [{ c: C.lehenga, d: C.lehengaDark }, { c: C.pink, d: C.pinkDark }, { c: C.emerald, d: C.emeraldDark }, { c: '#7A4FA0', d: '#5D3A7E' }, { c: C.marigold, d: '#C9821E' }];

// ================= S1 split: Priya pointing at the sherwani (cross) | Priya with shopping bags (happy) =================
addScene(0, 'c4', {
  svg: splitPanel(-1, 's1L', homeBG('s1hL', { noClock: true, noPlant: true }) + `<g transform="translate(680,620)">${SHERW('s1sh', .9)}</g>` + stand('s1pa', PR, 440, feet(.74), .74)) +
    splitPanel(1, 's1R', `<rect width="${W}" height="${H}" fill="#FBE3EC"/>` + rosettes('s1ro', 540, 800, .16, '#F2A0BD') + stand('s1pb', PR, 540, feet(.74), .74) +
      [[350, '#D9577A', '👗'], [720, '#F2A33A', '✨'], [440, '#7A4FA0', '💄'], [650, '#1F7A4D', '🛍️']].map(([x, c, l], i) => `<g transform="translate(${x},${FLOOR + 40 - (i > 1 ? 0 : 10)})"><g data-t="c2+${(i * .15).toFixed(2)}" data-k="pop">${shopBagSVG(c, l, i > 1 ? .9 : 1)}</g></g>`).join('')) +
    splitLineSVG('s1ln') + EMO('s1x', 270, 1110, '❌', 80) + EMO('s1ok', 810, 1110, '😍', 80),
  html: `<div class="title" style="top:430px;font-size:52px" data-t="-1">Biwi boli <span class="g">BECH DO</span>…<br>ab wahi <span class="g">shopping</span><br>karwa rahi hai! 😂</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) {
    life('s1pa', t, { mouth: talkMouth(t, t < T('c2')), brows: 'angry', look: [.8, 0], tilt: 4, R: [100, -60], hR: 'point', L: ARMS_X, hL: 'open', seed: 2 });
    const happy = t > T('c2');
    life('s1pb', t, { mouth: happy ? 'grin' : 'smile', brows: 'up', look: [0, 0], tilt: happy ? Math.sin(t * 5) * 5 : 0, L: happy ? [150, -150] : [9, -14], R: happy ? [150, -150] : [9, -14], hL: 'open', hR: 'open', seed: 3 });
    popIn('s1x', t, .4); popIn('s1ok', t, T('c3'));
  }
});

// ================= S2 Aman winks — "End mein aur mazedaar twist hai 👀" =================
addScene('c4', 'c6', {
  svg: homeBG('s2h') + bust('s2a', AM.home, 540, FLOOR + 200, 1.15),
  html: LBL('c4', 'End mein aur <span class="hl">mazedaar twist</span> hai 👀'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  upd(t) { life('s2a', t, { pivot: 0, mouth: t > T('c5') ? 'grin' : talkMouth(t, true), brows: 'up', wink: t > T('c5') + .2, look: [0, 0], tilt: -6, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 }); }
});

// ================= S3 flashback (full colour): Aman the groom in the cream sherwani, proud — "Shaadi ki sherwani 💕" =================
addScene('c6', 'c8', {
  svg: weddingThemeBG('s3', 'marigold') + stand('s3a', AM.groom, 540, feet(.88), .88) + sparks([[230, 640], [850, 620], [300, 1000]], 'c6+0.3') + flashbackFrameSVG(),
  html: LBL('c6', '⏪ Shaadi ke din…', 'c7-0.05') + LBL('c7', 'Shaadi ki <span class="hl">sherwani</span> 💕'),
  noWm: true, cam: [1, 1.05], fy: 780, capY: 1420,
  upd(t) { life('s3a', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, L: [9, -14], R: [9, -14], hL: 'fist', hR: 'fist', chest: 1, seed: 1 }); }
});

// ================= S4 one day… then the almari: the doors close on it — "1 baar ✓ · Almari mein band 🔒" =================
addScene('c8', 'c10', {
  svg: homeBG('s4h', { noShelf: true }) + almirahSVG('s4al', 540, FLOOR, 1.35) + EMO('s4lk', 540, 640, '🔒', 120) + flashbackFrameSVG(),
  html: LBL('c8', 'Ek din pehni… 👔', 'c9-0.05') + LBL('c9', '1 baar ✓ · Almari mein <span class="hl">BAND</span> 🔒'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  init() { $('s4al-inside').innerHTML = `<g transform="translate(0,-380)">${SHERW('s4sh', .95)}</g>`; },
  upd(t) {
    const c = P(t, T('c9'), .45, E.in); tf($('s4al-dL'), 0, 0, lerp(.13, 1, c), 0, -150, 0, 1); tf($('s4al-dR'), 0, 0, lerp(.13, 1, c), 0, 150, 0, 1);
    popIn('s4lk', t, T('c9') + .5);
  }
});

// ================= S5 bedroom: Priya at the almari, arms crossed — "Aadhi jagah kha rahi hai! Bech do ise! 😤" · Aman 😬 =================
addScene('c10', 'c13', {
  svg: homeBG('s5h', { noShelf: true, noPlant: true }) + almirahSVG('s5al', 540, FLOOR - 40, 1.0) + stand('s5a', AM.home, 850, feet(.78), .78) + stand('s5p', PR, 250, feet(.78), .78),
  html: BUB(400, 380, 'c11', '<b>Aadhi jagah</b> kha rahi hai! 😤', 38, 'c12-0.05') + `<div class="pill" style="left:400px;top:380px;font-size:46px" data-t="c12"><b>BECH DO</b> ise! 😤</div>`,
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  init() { $('s5al-inside').innerHTML = `<g transform="translate(0,-380)">${SHERW('', .95)}</g>`; tf($('s5al-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s5al-dR'), 0, 0, .13, 0, 150, 0, 1); },
  upd(t) {
    const yell = t > T('c11');
    life('s5p', t, { mouth: yell ? talkMouth(t, true) : 'flat', brows: 'angry', look: [.6, 0], tilt: yell ? 5 : 0, R: t > T('c12') ? [100, -60] : ARMS_X, hR: 'point', L: ARMS_X, hL: 'open', seed: 2 });
    life('s5a', t, { mouth: yell ? 'worry' : 'smile', brows: yell ? 'worry' : 'norm', look: [-.8, 0], tilt: yell ? -6 : 0, L: CLASP, R: yell ? [40, -178] : [9, -14], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S6 shop counter: "Purani hai… bas ITNA doonga 🤏" — Aman's BIG jaw drop 💔 =================
addScene('c13', 'c17', {
  svg: shopBG('s6h', { sign: 'KAPDA BAZAAR' }) + bust('s6s', SETH_SB, 760, FLOOR + 40, .95) + counterSVG(FLOOR - 50) +
    `<g transform="translate(600,${FLOOR - 120}) rotate(-80)">${SHERW('', .55)}</g>` + `<g id="s6aw">${stand('s6a', AM.home, 270, feet(.86), .86)}</g>` +
    EMO('s6pin', 840, 600, '🪙', 70) + EMO('s6ht', 470, 640, '💔', 130) + flash('s6fl', '#C0262D'),
  html: BUB(640, 400, 'c14', 'Purani hai… bas <b>ITNA</b> doonga 😏', 38, 'c15-0.05') + `<div class="title" style="top:400px;font-size:96px" data-t="c15">Bas <span class="g">ITNA?!</span> 💔</div>`,
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    const offer = t > T('c14');
    life('s6s', t, { pivot: 0, mouth: offer && t < T('c15') ? talkMouth(t, true) : 'smirk', brows: 'sure', look: [-.8, 0], tilt: -3, R: offer ? [100, -110] : [60, -40], hR: offer ? 'point' : 'open', L: [60, -40], hL: 'open', seed: 5 });
    popIn('s6pin', t, T('c14') + .3, 1 + .08 * Math.sin(t * 8));
    const drop = t > T('c15'), k = t - T('c15');
    life('s6a', t, { mouth: drop ? 'shock' : 'smile', brows: drop ? 'worry' : 'up', look: [.8, 0], tilt: drop ? -8 : 0, L: drop ? [150, -150] : [9, -14], R: drop ? [150, -150] : [100, -60], hL: 'open', hR: 'open', seed: 1 });
    tf($('s6aw'), drop && k < .6 ? Math.sin(k * 60) * 10 * (1 - k / .6) : 0, 0, 1);
    op($('s6fl'), k > 0 && k < .3 ? (1 - k / .3) * .35 : 0);
    popIn('s6ht', t, T('c16'), 1 + (t > T('c16') + .4 ? .06 * Math.sin(t * 14) : 0));
  }
});

// ================= S7 Aman walks out; a bulb 💡 — "Bechunga nahi… RENT pe dunga! 💡" =================
addScene('c17', 'c19', {
  svg: streetBG('s7') + `<g id="s7aw">${stand('s7a', AM.home, 0, 0, .86)}</g>` + `<g id="s7bw" opacity="0">${'<g transform="scale(.55)">' + ideaBulbSVG() + '</g>'}</g>`,
  html: LBL('c17', 'Phir maine socha… 🤔', 'c18-0.05') + LBL('c18', 'Bechunga nahi… <span class="hl">RENT</span> pe dunga! 💡'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const x = lerp(240, 560, P(t, T('c17'), 1.4, E.lin)), walking = t < T('c17') + 1.4;
    tf($('s7aw'), x, feet(.86) - (walking ? Math.abs(Math.sin(t * 9)) * 8 : 0), 1);
    const idea = t > T('c18');
    life('s7a', t, { mouth: idea ? 'grin' : 'sad', brows: idea ? 'up' : 'worry', look: [idea ? 0 : .5, idea ? -.4 : .3], tilt: idea ? -4 : 6, R: idea ? IDEA : [9, -14], hR: idea ? 'point' : 'open', L: [9, -14], hL: 'open', seed: 1 });
    op($('s7bw'), idea ? 1 : 0); tf($('s7bw'), x + 20, 360 + (1 - P(t, T('c18'), .35, E.back)) * 60, lerp(.4, 1, P(t, T('c18'), .35, E.back)));
  }
});

// ================= S8 the app ("? ? ?"): list steps, then the card "Cream Sherwani · Rent par ✓" =================
addScene('c19', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s8r', 540, 900, .14, C.goldTan) + `<g transform="translate(540,880) scale(.9)">${phoneSVG('s8ph', 0, 0, 560, 1000, listScreen('s8l', SHERW_LOOK, ['Cream', 'Sherwani']))}</g>`,
  html: LBL('c19', 'Ek <span class="hl">app</span> pe list kar diya 📲'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s8l-s${i}`), P(t, T('c19') + .15 + i * .2, .15)));
    op($('s8l-card'), P(t, T('c19') + 1.1, .25));
  }
});

// ================= S9 bookings: three grooms in the same sherwani at three weddings — "🔔 Booking ✓" ×3 =================
const S9X = [190, 540, 890], S9TH = ['marigold', 'pink', 'blue'];
addScene('c20', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` +
    gridPanelsSVG('s9g', S9X.map((x, i) => [x - 165, 470, 330, 740, '#fff', `<g transform="translate(${x - 540},0)">${weddingThemeBG(`s9w${i}`, S9TH[i])}</g>` + stand(`s9a${i}`, GROOMS_SB[i], x, 820, .6)])) +
    S9X.map((x, i) => `<g transform="translate(${x},1150)"><g id="s9n${i}" opacity="0"><rect x="-150" y="-36" width="300" height="72" rx="36" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">🔔 Booking ✓</text></g></g>`).join(''),
  html: LBL('c20', 'Booking <span class="hl">1</span> 🔔', 'c21-0.05') + LBL('c21', 'Booking <span class="hl">2</span> 🔔🔔', 'c22-0.05') + LBL('c22', 'Booking <span class="hl">3</span> 🔔🔔🔔'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1420,
  upd(t) {
    [0, 1, 2].forEach(i => {
      const at = T(`c${20 + i}`);
      op($(`s9g-p${i}`), t > at ? 1 : .0); tf($(`s9g-p${i}`), 0, (1 - P(t, at, .35, E.back)) * 60, 1);
      popIn(`s9n${i}`, t, at + .25);
      life(`s9a${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3 + i) * 3, L: [9, -14], R: i === 1 ? [150, -150] : [100, -60], hR: i === 1 ? 'thumb' : 'open', seed: i + 3 });
    });
  }
});

// ================= S10 every booking earns… and the sherwani flies back home — "Sherwani abhi bhi MERI 😎" =================
addScene('c23', 'c25', {
  svg: homeBG('s10h', { noShelf: true }) + almirahSVG('s10al', 760, FLOOR, 1.0) + bust('s10a', AM.home, 280, FLOOR + 160, 1.0) +
    `<g id="s10sw">${SHERW('', .6)}</g>` + [[180, 560], [400, 500], [300, 680], [520, 640], [140, 760]].map(([x, y], i) => EMO(`s10c${i}`, x, y, '💰', 80)).join(''),
  html: LBL('c23', 'Har booking = <span class="hl">kamaai</span> 💰', 'c24-0.05') + LBL('c24', 'Sherwani abhi bhi <span class="hl">MERI</span> 😎'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  init() { tf($('s10al-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s10al-dR'), 0, 0, .13, 0, 150, 0, 1); },
  upd(t) {
    [0, 1, 2, 3, 4].forEach(i => { const at = T('c23') + .1 + i * .18; popIn(`s10c${i}`, t, at); const el = $(`s10c${i}`); if (t > at) tf(el, 0, -Math.abs(Math.sin((t - at) * 4)) * 14, 1); });
    const f = P(t, T('c24'), .9, E.io); tf($('s10sw'), lerp(-120, 760, f), lerp(900, FLOOR - 380, f) - Math.sin(f * Math.PI) * 260, 1, (1 - f) * -30);
    life('s10a', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [t > T('c24') ? .8 : 0, 0], tilt: -4, L: [150, -150], R: [150, -150], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S11 sofa: Priya peeks at Aman's phone; shopping bags pop — "Toh is paise se meri shopping hogi 😏" =================
addScene('c25', 'c28', {
  svg: homeBG('s11h', { noShelf: true }) + sofaBackSVG(540, 1040, 900, '#2F7F7A') + bust('s11a', AM.home, 330, 1040, .9) + bust('s11p', PR, 740, 1040, .9) + sofaFrontSVG(540, 1040, 900, '#2F7F7A') +
    `<g id="s11ph"><rect x="-38" y="-66" width="76" height="132" rx="12" fill="#2A2A2A" stroke="${OL}" stroke-width="4"/><rect x="-30" y="-56" width="60" height="104" rx="6" fill="#BFE3D8"/></g>` +
    [[860, 700, C.pink, '👗'], [960, 880, '#7A4FA0', '💄'], [620, 640, C.marigold, '👠'], [1000, 560, C.emerald, '✨']].map(([x, y, c, l], i) => `<g transform="translate(${x},${y})"><g data-t="c27+${(i * .15).toFixed(2)}" data-k="pop">${shopBagSVG(c, l, .62)}</g></g>`).join(''),
  html: BUB(560, 400, 'c26', 'Achha… toh is paise se<br>meri <b>shopping</b> hogi 😏', 38),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const A = life('s11a', t, { pivot: 0, mouth: t > T('c27') ? 'worry' : 'smile', brows: t > T('c27') ? 'worry' : 'up', look: [t > T('c26') ? .8 : 0, .3], tilt: 0, R: [100, -60], hR: 'open', L: [9, -14], seed: 1 });
    atHand('s11ph', 's11a', A.hr, 0, -50, 10, .9);
    const peek = P(t, T('c25'), .5);
    life('s11p', t, { pivot: 0, mouth: t > T('c26') ? (t < T('c28') - .2 ? talkMouth(t, true) : 'smirk') : 'o', brows: t > T('c26') ? 'up' : 'norm', wink: t > T('c27') + .6, look: [-.8, .4], tilt: -10 * peek, L: CLASP, R: [9, -14], hL: 'open', seed: 2 });
  }
});

// ================= S12 dark red card: "Asli TWIST! 🔥" =================
addScene('c28', 'c29', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .2, '#C0262D') + `<g transform="translate(540,900)"><g data-t="c28" data-k="pop">${burstStickerSVG('TWIST!', C.gold, 110)}</g></g>` + flash('s12fl'),
  html: `<div class="title" style="top:500px;font-size:100px" data-t="c28">Asli <span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1, 1.08], fy: 900, capY: 1420,
  upd(t) { tf($('s12r'), 540, 900, 1, t * 20); const f = t - T('c28'); op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .7 : 0); }
});

// ================= S13 next day: Aman opens the almari — Priya's side EMPTY — "Priya ke 5 lehenge… GAYAB! 😳" =================
addScene('c29', 'c31', {
  svg: homeBG('s13h', { noShelf: true }) + almirahSVG('s13al', 680, FLOOR, 1.2) + stand('s13a', AM.home, 250, feet(.82), .82) + EMO('s13q', 830, 700, '❓', 100),
  html: LBL('c29', 'Agle din… almari kholi 🚪', 'c30-0.05') + LBL('c30', 'Priya ke <span class="hl">5 lehenge</span>… GAYAB! 😳'),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1420,
  init() { $('s13al-inside').innerHTML = emptyAlmirahInside('s13e', 6) + `<g transform="translate(-95,-380)">${SHERW('', .5)}</g>`; },
  upd(t) {
    const o = P(t, T('c29') + .4, .5, E.out); tf($('s13al-dL'), 0, 0, lerp(1, .13, o), 0, -150, 0, 1); tf($('s13al-dR'), 0, 0, lerp(1, .13, o), 0, 150, 0, 1);
    swingHangers('s13e', t, 6, t > T('c30') ? 14 : 4);
    const shock = t > T('c30');
    life('s13a', t, { mouth: shock ? 'shock' : 'smile', brows: shock ? 'worry' : 'norm', look: [.8, 0], tilt: shock ? -8 : 0, L: shock ? [150, -150] : [9, -14], R: shock ? [150, -150] : [100, -60], hL: 'open', hR: 'open', seed: 1 });
    popIn('s13q', t, T('c30') + .3, 1 + .08 * Math.sin(t * 6));
  }
});

// ================= S14 Priya on the sofa, her phone: 5 lehengas "Rent par ✓"; eyebrows wiggle — "Competition shuru! 😎" =================
addScene('c31', 'c32', {
  svg: homeBG('s14h', { noShelf: true, noWindow: true }) + sofaBackSVG(300, 1060, 560, '#2F7F7A') + bust('s14p', PR, 300, 1060, .95) + sofaFrontSVG(300, 1060, 560, '#2F7F7A') +
    `<g transform="translate(770,820) scale(.62)">${phoneSVG('s14ph', 0, 0, 560, 1000, rentalsScreen('s14r', PL5, ['Red Lehenga', 'Pink Lehenga', 'Green Lehenga', 'Purple Lehenga', 'Peela Lehenga'], { mystery: true, tag: 'Rent par ✓' }))}</g>`,
  html: LBL('c31', 'Priya ne <span class="hl">usi app</span> pe list kar diye 📲', 'c31+1.6') + LBL('c31+1.6', 'Competition <span class="hl">shuru!</span> 😎'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    [0, 1, 2, 3, 4].forEach(i => op($(`s14r-r${i}`), P(t, T('c31') + .2 + i * .22, .2)));
    life('s14p', t, { pivot: 0, mouth: 'smirk', brows: Math.floor(t * 5) % 2 ? 'up' : 'norm', look: [.8, 0], tilt: -6, R: [100, -60], hR: 'point', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S15 VS scoreboard: AMAN 3 bookings vs PRIYA 5… 6… 7… 📈 — Aman facepalms =================
addScene('c32', 'c34', {
  svg: homeBG('s15h', { noShelf: true, noWindow: true, noClock: true }) + bust('s15a', AM.home, 270, FLOOR + 150, .95) + bust('s15p', PR, 810, FLOOR + 150, .95) +
    `<g transform="translate(540,560)"><g data-t="c32" data-k="pop">${versusBoardSVG('s15v', 'AMAN', 'PRIYA', 940)}</g></g>`,
  html: LBL('c32', 'Ghar mein <span class="hl">COMPETITION</span> 🏆', 'c33-0.05') + LBL('c33', 'Kiski almari <span class="hl">zyada kamaati</span> hai? 👀'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    versusSet('s15v', 'l', '3 bookings');
    const n = 5 + Math.min(2, Math.floor(Math.max(0, t - T('c32') - .8) / .8)); versusSet('s15v', 'r', `${n} bookings 📈`);
    const palm = t > T('c33');
    life('s15a', t, { pivot: 0, mouth: palm ? 'flat' : 'o', brows: 'worry', closed: palm, look: [.6, -.4], tilt: palm ? 10 : 0, R: palm ? [40, -178] : [9, -14], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    life('s15p', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.6, -.3], tilt: -5, R: [150, -150], hR: 'thumb', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S16 Mummy in the doorway dragging her old steel trunk — "Mera trunk bhi khol do 😅" =================
addScene('c34', 'c36', {
  svg: homeBG('s16h', { noShelf: true }) + stand('s16a', AM.home, 200, feet(.74), .74) + stand('s16p', PR, 400, feet(.74), .74) +
    `<g id="s16mw">${stand('s16m', MU, 0, 0, .8)}</g><g id="s16tw">${steelTrunkSVG('s16t', 400)}</g>`,
  html: BUB(640, 400, 'c35', 'Mera <b>trunk</b> bhi khol do 😅', 42),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    const w = P(t, T('c34'), 1.1, E.out), mx = lerp(1250, 720, w), moving = w > 0 && w < 1;
    tf($('s16mw'), mx, feet(.8) - (moving ? Math.abs(Math.sin(t * 8)) * 6 : 0), 1);
    tf($('s16tw'), mx + 250, FLOOR + 36, .62, moving ? Math.sin(t * 16) * 2 : 0);
    trunkOpen('s16t', P(t, T('c35') + .6, .5));
    life('s16m', t, { mouth: t > T('c35') && t < T('c36') - .2 ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.8, 0], tilt: moving ? 6 : -3, R: moving ? [40, -20] : [100, -60], hR: 'open', L: CLASP, hL: 'open', seed: 6 });
    const surprised = t > T('c35');
    life('s16a', t, { mouth: surprised ? 'shock' : 'o', brows: 'up', look: [.8, 0], L: [9, -14], R: surprised ? [40, -178] : [9, -14], hR: 'open', seed: 1 });
    life('s16p', t, { mouth: surprised ? 'grin' : 'o', brows: 'up', look: [.8, 0], L: [9, -14], R: surprised ? [150, -150] : [9, -14], hR: 'open', seed: 2 });
  }
});

// ================= S17 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet (sherwani + lehenga cards) =================
addScene('c36', 'c37', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s17r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(290,900) scale(.8) rotate(-4)">${phoneSVG('s17a', 0, 0, 560, 1000, listScreen('s17la', SHERW_LOOK, ['Cream', 'Sherwani']))}</g>` +
    `<g transform="translate(790,900) scale(.8) rotate(4)">${phoneSVG('s17b', 0, 0, 560, 1000, listScreen('s17lb', PL5[1], ['Pink', 'Lehenga']))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c36+0.9') + flash('s17fl'),
  html: LBL('c36', 'Woh <span class="hl">app</span>? 🤔', 'c36+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c36+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { ['s17la', 's17lb'].forEach(id => { [0, 1, 2, 3].forEach(i => op($(`${id}-s${i}`), 1)); op($(`${id}-card`), 1); }); },
  upd(t) {
    tf($('s17r'), 540, 900, 1, t * 6); const r = P(t, T('c36') + .9, .3); op($('s17la-real'), r); op($('s17lb-real'), r);
    const f = t - T('c36') - .9; op($('s17fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S18 pink end card: Aman, Priya and Mummy (full body); comment box types RENT; logo =================
addScene('c37', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EC"/>` + rosettes('s18r', 540, 900, .16, '#F2A0BD') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s18a', AM.home, 250, feet(.74), .74) + stand('s18m', MU, 540, feet(.74), .74) + stand('s18p', PR, 830, feet(.74), .74) +
    sparks([[160, 760], [540, 690], [920, 760]], 'c37+0.2') + `<g transform="translate(540,450)"><g data-t="c38" data-k="pop">${commentBoxSVG('s18cb', 700)}</g></g>`,
  html: LBL('c37', 'Bechne ki jagah <span class="hl">RENT</span> par do, aur kamao ✨', 'c39-0.05', 300, 40) + LBL('c39', 'Comment <span class="hl">RENT</span> 👇', '', 300) +
    `<img id="s18wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s18wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s18r'), 540, 900, 1, t * 6);
    life('s18a', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c37')), hR: 'open', L: [9, -14], seed: 1 });
    life('s18m', t, { mouth: 'smile', brows: 'up', look: [0, 0], R: [150, -40], hR: 'thumb', L: CLASP, hL: 'open', seed: 6 });
    life('s18p', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c40'), L: WAVE(t, T('c37') + .3), hL: 'open', R: [9, -14], seed: 2 });
    commentType('s18cb', t, T('c40') - .1, 'RENT', 700, 7);
  }
});

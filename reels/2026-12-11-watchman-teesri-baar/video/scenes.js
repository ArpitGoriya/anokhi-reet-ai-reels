// ===== Gate pe watchman bola: "Madam, ye lehenga is hafte TEESRI baar andar aa raha hai!" (female voice) =====
// Avni (AVNI_W .home mustard top / .leh wine lehenga) narrates; watchman Mohanbhai (MOHAN_W). No amounts (brand).
// App = "ek app" / "? ? ?" until the reveal. New: partyGateBG, gateRegisterSVG / gateRegisterMark.
const AV = AVNI_W, MO = MOHAN_W, WL = WINE_LEH_E;
const MOB = MO;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const LISTING = id => listScreen(id, WL, ['Wine', 'Lehenga']);
const LEH_IN = sc => `<g transform="translate(0,-360)">${lehengaHangerSVG('', WL, sc)}</g>`;
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); };
const smsAt = (x, y, id, title, text, kind, w) => `<g transform="translate(${x},${y})">${smsCardSVG(id, title, text, kind, w)}</g>`;
const smsIn = (id, t, at) => { const k = P(t, at, .3, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, (1 - k) * -60, lerp(.8, 1, k)); };
const REG_ROWS = [['Mon', 'Wine lehenga 👗'], ['Thu', 'Wine lehenga 👗'], ['Aaj', 'Wine lehenga 👗 ?!']];

// ================= S1 the gate: Mohanbhai stops Avni — "Madam, is hafte TEESRI baar?! 😳" =================
addScene(0, 'c4', {
  svg: partyGateBG('s1') + stand('s1a', AV.leh, 330, feet(.8), .8) + stand('s1m', MO, 760, feet(.84), .84) + EMO('s1w', 940, 700, '✋', 70),
  html: `<div class="title" style="top:360px;font-size:52px" data-t="-1" data-out="c2-0.05">Watchman ne <span class="g">ROKA…</span><br>TEESRI baar? 🚪</div>` +
    BUB(540, 360, 'c2', 'Madam, ye lehenga is hafte<br><b>TEESRI baar</b> andar aa raha hai! 😳', 36),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1300,
  upd(t) {
    const stop = t > .4, talk = t > T('c2') && t < T('c4') - .2;
    life('s1m', t, { mouth: talk ? talkMouth(t, true) : (stop ? 'o' : 'flat'), brows: talk ? 'up' : 'angry', look: [-.8, 0], tilt: 0, L: stop ? [150, -40] : [9, -14], hL: 'open', R: [9, -14], seed: 7 });
    life('s1a', t, { mouth: t > T('c3') ? 'shock' : 'smile', brows: t > T('c2') ? 'up' : 'norm', look: [.8, 0], tilt: t > T('c3') ? -6 : 0, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 });
    popIn('s1w', t, .4, 1 + .08 * Math.sin(t * 12));
  }
});

// ================= S2 "Kyun? End mein TWIST hai 👀" — Avni winks =================
addScene('c4', 'c5', {
  svg: partyGateBG('s2') + bust('s2a', AV.leh, 540, FLOOR + 220, 1.1),
  html: LBL('c4', 'Kyun? End mein <span class="hl">TWIST</span> hai 👀', '', 360, 46),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1400,
  upd(t) { life('s2a', t, { pivot: 0, mouth: 'smirk', brows: 'up', wink: t > T('c4') + .6, look: [0, 0], tilt: -6, R: [100, -60], hR: 'point', L: CLASP, hL: 'open', seed: 2 }); }
});

// ================= S3 flashback "⏪ Pichle saal… sagai 💍" — Avni in the wine lehenga =================
addScene('c5', 'c7', {
  svg: weddingThemeBG('s3w', 'pink') + stand('s3a', AV.leh, 540, feet(.86), .86) + `<g transform="translate(800,720)"><g data-t="c5+0.4" data-k="pop" data-bob="6">${ringSVG(1.2)}</g></g>` + sparks([[220, 640], [880, 980]], 'c6'),
  html: LBL('c5', '⏪ Pichle saal… <span class="hl">sagai</span> 💍', 'c6-0.05') + LBL('c6', 'Bade <span class="hl">shauk</span> se liya ✨'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) { life('s3a', t, { mouth: 'grin', brows: 'up', look: [.3, -.2], tilt: Math.sin(t * 1.5) * 4, R: [12, -110], hR: 'open', L: CLASP, hL: 'open', seed: 2 }); }
});

// ================= S4 photo flash 📸 "1 baar ✓" — then the almari closes 🔒 =================
addScene('c7', 'c9', {
  svg: homeBG('s4h', { noShelf: true, noClock: true }) + almirahSVG('s4al', 540, FLOOR, 1.35) + EMO('s4lk', 540, 640, '🔒', 120) + EMO('s4c', 820, 600, '📸', 90) + flash('s4fl'),
  html: LBL('c7', '<span class="hl">1 baar</span> ✓ 📸', 'c8-0.05') + LBL('c8', 'Phir… <span class="hl">ALMARI</span> mein 🔒'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1400,
  init() { $('s4al-inside').innerHTML = LEH_IN(.95); },
  upd(t) {
    doors('s4al', 1 - P(t, T('c8') + .2, .45, E.in)); popIn('s4lk', t, T('c8') + .7); popIn('s4c', t, T('c7') + .1);
    const f = t - T('c7') - .3; op($('s4fl'), f > 0 && f < .25 ? (1 - f / .25) * .7 : 0);
  }
});

// ================= S5 home: 💡 "Kyun na RENT par de doon?" → the app: Photo → Size → Rent → Ready ✓ =================
addScene('c9', 'c11', {
  svg: homeBG('s5h', { noShelf: true }) + bust('s5a', AV.home, 540, FLOOR + 220, 1.05) + `<g transform="translate(540,560)"><g data-t="c9+0.3" data-k="pop">${bulbSVG(80)}</g></g>` +
    `<g id="s5app" opacity="0"><rect width="${W}" height="${H}" fill="#FBE6EC"/>` + rosettes('s5r', 540, 900, .14, '#E9B3C3') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s5p', 0, 0, 560, 1000, LISTING('s5l'))}</g></g>`,
  html: LBL('c9', 'Kyun na <span class="hl">RENT</span> par de doon? 💡', 'c10-0.05') + LBL('c10', 'Photo 📸 · <span class="hl">ek app</span> pe ✓'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    life('s5a', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, -.6], tilt: -4, R: IDEA, hR: 'point', L: CLASP, hL: 'open', seed: 2 });
    op($('s5app'), t > T('c10') ? 1 : 0); tf($('s5r'), 540, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s5l-s${i}`), P(t, T('c10') + .2 + i * .25, .15))); op($('s5l-card'), P(t, T('c10') + 1.2, .25));
  }
});

// ================= S6 "Asli TWIST! 🔥" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#7A1B2A"/>` + rosettes('s6r', 540, 900, .2, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".4"/>`,
  html: `<div class="title" style="top:760px;font-size:110px" data-t="c11">Asli <span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1, 1.08], fy: 900, capY: 1380,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 12); }
});

// ================= S7 Mohanbhai's register: Mon · Thu · Aaj — all "Wine lehenga 👗" =================
addScene('c12', 'c15', {
  svg: partyGateBG('s7') + bust('s7m', MO, 880, FLOOR + 200, .8) + `<g transform="translate(470,800) scale(.95)">${gateRegisterSVG('s7g', REG_ROWS)}</g>` + EMO('s7e', 880, 640, '😳', 70),
  html: LBL('c12', 'Mohanbhai ka <span class="hl">register</span> 📒', 'c14-0.05', 340, 44) + LBL('c14', 'Dono ne <span class="hl">MERA hi</span> lehenga 😳', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1400,
  upd(t) {
    const ts = [T('c13') + .1, T('c13') + 1.2, T('c14') + .6];
    ts.forEach((at, i) => gateRegisterMark('s7g', i, t, at));
    const n = ts.filter(a => t > a).length;
    life('s7m', t, { pivot: 0, mouth: 'o', brows: 'up', look: [-.8, .4], tilt: 4, L: [100, -60 + n * 10], hL: 'point', R: CLASP, hR: 'open', seed: 7 });
    popIn('s7e', t, ts[2] + .4);
  }
});

// ================= S8 Avni's phone: 🔔 Booking ✓ Mon · 🔔 Booking ✓ Thu — "Dono MERI bookings 😳" =================
addScene('c15', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE6EC"/>` + rosettes('s8r', 540, 900, .14, '#E9B3C3') + bust('s8a', AV.leh, 540, FLOOR + 240, .95) +
    smsAt(540, 620, 's8m0', 'Booking 🔔', 'Wine Lehenga · Mon ✓', 'booking', 640) + smsAt(540, 770, 's8m1', 'Booking 🔔', 'Wine Lehenga · Thu ✓', 'booking', 640),
  html: LBL('c15', 'Tab maine <span class="hl">phone</span> dekha… 📱', 'c16-0.05') + LBL('c16', 'Dono <span class="hl">MERI</span> bookings 😳'),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1400,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); smsIn('s8m0', t, T('c15') + .5); smsIn('s8m1', t, T('c15') + 1.0);
    const k = t > T('c16');
    life('s8a', t, { pivot: 0, mouth: k ? 'shock' : 'o', brows: 'up', look: [0, -.6], tilt: k ? -6 : 0, R: k ? [40, -178] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S9 at the gate, Avni laughing — "Aaj main KHUD pehenke aayi 😂" =================
addScene('c17', 'c18', {
  svg: partyGateBG('s9') + stand('s9a', AV.leh, 400, feet(.86), .86) + stand('s9m', MO, 820, feet(.8), .8) + EMO('s9e', 160, 620, '😂', 90),
  html: LBL('c17', 'Aaj main <span class="hl">KHUD</span> pehenke aayi 😂', '', 340, 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    life('s9a', t, { mouth: 'grin', brows: 'up', closed: t > T('c17') + .3 && t < T('c17') + 1, look: [.6, 0], tilt: Math.sin(t * 14) * 4, R: [12, -110], hR: 'open', L: [40, -40], hL: 'open', seed: 2 });
    life('s9m', t, { mouth: 'o', brows: 'up', look: [-.8, 0], R: [9, -14], L: [9, -14], seed: 7 });
    popIn('s9e', t, T('c17') + .3);
  }
});

// ================= S10 coin jar: "Is hafte: 2 bookings 💰" — "Har booking = kamaai ✨" =================
addScene('c18', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s10r', 540, 900, .16, C.goldTan) + `<g transform="translate(540,920) scale(1.4)">${coinJarSVG('s10j', 8, '2 bookings')}</g>`,
  html: LBL('c18', 'Is hafte: <span class="hl">2 bookings</span> 💰', 'c19-0.05') + LBL('c19', 'Har booking = <span class="hl">kamaai</span> ✨'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { tf($('s10r'), 540, 900, 1, t * 6); jarFill('s10j', 8, t, T('c18') + .2, 1.6); }
});

// ================= S11 Mohanbhai scratches his head under the cap — "Toh madam… ORIGINAL aap ho? 🤔😂" =================
addScene('c20', 'c22', {
  svg: partyGateBG('s11') + stand('s11a', AV.leh, 300, feet(.8), .8) + stand('s11m', MO, 760, feet(.86), .86) + EMO('s11q', 900, 560, '🤔', 80),
  html: `<div class="title" style="top:370px;font-size:58px" data-t="c21">Toh madam…<br><span class="g">ORIGINAL</span> aap ho? 🤔😂</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1380,
  upd(t) {
    const talk = t > T('c21') && t < T('c22') - .2;
    life('s11m', t, { mouth: talk ? talkMouth(t, true) : 'flat', brows: 'worry', look: [Math.sin(t * 2.2) > 0 ? -.8 : .2, Math.sin(t * 2.2) > 0 ? 0 : .5], tilt: 6,
      R: [40, -178 + Math.sin(t * 16) * 8], hR: 'open', L: [9, -14], seed: 7 });
    life('s11a', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: -4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 2 });
    popIn('s11q', t, T('c20') + .5, 1 + .06 * Math.sin(t * 8));
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c22', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, LISTING('s12l'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c22+0.9') + flash('s12fl'),
  html: LBL('c22', 'Woh <span class="hl">app</span>? 🤔', 'c22+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c22+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s12l-s${i}`), 1)); op($('s12l-card'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12l-real'), P(t, T('c22') + .9, .3));
    const f = t - T('c22') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Avni in the wine lehenga and Mohanbhai saluting (full body); comment box types RENT; logo =================
addScene('c23', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE6EC"/>` + rosettes('s13r', 540, 900, .16, '#E9B3C3') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13a', AV.leh, 360, feet(.8), .8) + stand('s13m', MO, 740, feet(.8), .8) + sparks([[130, 640], [950, 640]], 'c23+0.2') +
    `<g transform="translate(540,470)"><g data-t="c23+0.4" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c23', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', 'c24+0.4', 320, 40) + LBL('c24+0.4', 'Comment <span class="hl">RENT</span> 👇', '', 320) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13a', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c24') + 1, R: WAVE(t, T('c23')), hR: 'open', L: [9, -14], seed: 2 });
    life('s13m', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [40, -178], hR: 'open', L: [9, -14], seed: 7 });
    commentType('s13cb', t, T('c24') + .4, 'RENT', 700, 7);
  }
});

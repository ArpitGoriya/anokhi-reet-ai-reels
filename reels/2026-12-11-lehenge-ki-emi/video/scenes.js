// ===== Lehenge ki EMI abhi bhi chal rahi hai… aur lehenga almari mein 😩 (female voice) =====
// Nirali (NIRALI_E: .home blue kurti, .leh wine-red lehenga) narrates. Light, not money advice; no amounts, no bank
// names (brand + brief). App = "ek app" / "? ? ?" until the reveal. New: smsCardSVG (generic EMI / booking message),
// dustSVG.
const NI = NIRALI_E, WL = WINE_LEH_E;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const LEH_IN = sc => `<g transform="translate(0,-360)">${lehengaHangerSVG('', WL, sc)}</g>`;
const LISTING = id => listScreen(id, WL, ['Wine', 'Lehenga']);
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); }; // k 1 = open
const smsAt = (x, y, id, title, text, kind, w) => `<g transform="translate(${x},${y})">${smsCardSVG(id, title, text, kind, w)}</g>`;
const smsIn = (id, t, at) => { const k = P(t, at, .3, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, (1 - k) * -60, lerp(.8, 1, k)); };

// ================= S1 the SMS "EMI ✓ · 4/12" — Nirali sighs at the lehenga in the open almari =================
addScene(0, 'c3', {
  svg: homeBG('s1h', { noShelf: true, noClock: true }) + almirahSVG('s1al', 720, FLOOR, 1.2) + stand('s1n', NI.home, 280, feet(.8), .8) +
    smsAt(740, 560, 's1m', 'Message 📩', 'EMI ✓ · 4/12', 'emi', 440) + EMO('s1e', 470, 860, '😩', 80),
  html: `<div class="title" style="top:370px;font-size:54px" data-t="-1">EMI chal rahi hai…<br>lehenga <span class="g">ALMARI</span> mein 😩</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1380,
  init() { $('s1al-inside').innerHTML = LEH_IN(.95); },
  upd(t) {
    doors('s1al', P(t, .2, .5, E.out)); smsIn('s1m', t, .7);
    life('s1n', t, { mouth: t > T('c2') ? 'sad' : 'flat', brows: 'worry', look: [.8, 0], tilt: t > T('c2') ? 6 : 0, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 });
    popIn('s1e', t, T('c2') + .2);
  }
});

// ================= S2 flashback "⏪ Sangeet": the new lehenga — "12 mahine EMI 🗓️" =================
addScene('c3', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE6EC"/>` + rosettes('s2r', 540, 900, .16, '#E9B3C3') + `<g transform="translate(700,1000)">${lehengaHangerSVG('s2l', WL, 1.25)}</g>` +
    bust('s2n', NI.home, 280, FLOOR + 220, .95) + sparks([[560, 600], [900, 640], [880, 1260]], 'c3+0.3'),
  html: LBL('c3', '⏪ <span class="hl">Sangeet</span> ke liye… 💃', 'c4-0.05') + LBL('c4', '<span class="hl">12 mahine</span> EMI 🗓️', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1300,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 6); // s2
    life('s2n', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -6, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S3 one night at the sangeet: Nirali dances, photo flashes 📸 — "1 raat ✓" =================
addScene('c5', 'c6', {
  svg: sangeetStageBG('s3') + `<g id="s3nw">${stand('s3n', NI.leh, 0, 0, .86)}</g>` + `<g transform="translate(220,700)"><g id="s3f" opacity="0">${flashSVG(120)}</g></g>` +
    `<g transform="translate(870,760)"><g id="s3f2" opacity="0">${flashSVG(100)}</g></g>` + EMO('s3c', 880, 620, '📸', 80),
  html: LBL('c5', '<span class="hl">1 raat</span> ✓ 📸'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    stageSway('s3', t); tf($('s3nw'), 540 + Math.sin(t * 4) * 30, feet(.86) - Math.abs(Math.sin(t * 8)) * 10, 1);
    life('s3n', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 4) * 8, L: [150, -150 + Math.sin(t * 8) * 20], R: [150, -150 - Math.sin(t * 8) * 20], hL: 'open', hR: 'open', seed: 2 });
    const f = (t - T('c5')) % .9; op($('s3f'), f < .15 ? 1 - f / .15 : 0); const g = (t - T('c5') + .45) % .9; op($('s3f2'), g < .15 ? 1 - g / .15 : 0);
    popIn('s3c', t, T('c5') + .2);
  }
});

// ================= S4 "…aur almari mein 🔒" — the doors close on the lehenga =================
addScene('c6', 'c7', {
  svg: homeBG('s4h', { noShelf: true, noClock: true }) + almirahSVG('s4al', 540, FLOOR, 1.35) + EMO('s4lk', 540, 640, '🔒', 120),
  html: LBL('c6', 'Phir… <span class="hl">ALMARI</span> mein 🔒'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1400,
  init() { $('s4al-inside').innerHTML = LEH_IN(.95); },
  upd(t) { doors('s4al', 1 - P(t, T('c6') + .2, .45, E.in)); popIn('s4lk', t, T('c6') + .7); }
});

// ================= S5 every month the EMI message — the almari gathers dust =================
addScene('c7', 'c10', {
  svg: homeBG('s5h', { noShelf: true, noClock: true }) + almirahSVG('s5al', 540, FLOOR, 1.2) + `<g transform="translate(540,${FLOOR - 400})">${dustSVG('s5d', 420)}</g>` +
    smsAt(540, 560, 's5m0', 'Message 📩', 'EMI ✓ · 5/12', 'emi', 620) + smsAt(540, 700, 's5m1', 'Message 📩', 'EMI ✓ · 6/12', 'emi', 620) + smsAt(540, 840, 's5m2', 'Message 📩', 'EMI ✓ · 7/12', 'emi', 620),
  html: LBL('c7', 'Har mahine… <span class="hl">EMI</span> 📩', 'c9-0.05') + LBL('c9', '"Aapki EMI <span class="hl">kat gayi</span>" 📩'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    [0, 1, 2].forEach(i => smsIn(`s5m${i}`, t, T('c7') + .4 + i * .9));
    op($('s5d'), P(t, T('c8'), 1.2));
  }
});

// ================= S6 Nirali talks to the lehenga — "Tu KAB kaam aayega? 😩" =================
addScene('c10', 'c12', {
  svg: homeBG('s6h', { noShelf: true }) + almirahSVG('s6al', 760, FLOOR, 1.2) + stand('s6n', NI.home, 300, feet(.82), .82),
  html: `<div class="title" style="top:370px;font-size:64px" data-t="c11">Tu <span class="g">KAB</span> kaam aayega? 😩</div>`,
  noWm: true, cam: [1, 1.05], fy: 840, capY: 1380,
  init() { $('s6al-inside').innerHTML = LEH_IN(.95); },
  upd(t) {
    doors('s6al', P(t, T('c10') + .3, .5, E.out));
    const talk = t > T('c11') && t < T('c12') - .2;
    life('s6n', t, { mouth: talk ? talkMouth(t, true) : 'sad', brows: 'worry', look: [.8, 0], tilt: talk ? 6 : 0, R: talk ? [100, -60] : CLASP, hR: 'open', L: talk ? [40, -178] : CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S7 the app ("? ? ?"): Photo → Size → Rent → Ready ✓ — "Wine Lehenga · Rent par ✓" =================
addScene('c12', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#E8F0FA"/>` + rosettes('s7r', 540, 900, .14, '#AFC3E0') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s7p', 0, 0, 560, 1000, LISTING('s7l'))}</g>`,
  html: LBL('c12', 'Ek <span class="hl">app</span> pe… 📲', 'c13-0.05') + LBL('c13', '<span class="hl">Rent</span> par list ✓'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s7l-s${i}`), P(t, T('c12') + .3 + i * .3, .15)));
    op($('s7l-card'), P(t, T('c13') + .2, .25));
  }
});

// ================= S8 MAHINA 1: 2 bookings 🔔🔔 — the EMI message comes… with a booking message! =================
addScene('c14', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s8r', 540, 900, .14, C.goldTan) + `<g transform="translate(540,760) scale(.72)">${monthPagesSVG('s8c', [['MAHINA 1', 2]])}</g>` +
    smsAt(430, 1060, 's8m0', 'Message 📩', 'EMI ✓ · 8/12', 'emi', 560) + smsAt(430, 1200, 's8m1', 'Booking 🔔', 'Wine Lehenga · Booked ✓', 'booking', 560) +
    bust('s8n', NI.home, 920, FLOOR + 330, .62) + sparks([[120, 940], [760, 940]], 'c16+0.3'),
  html: LBL('c14', 'Pehle mahine… <span class="hl">2 bookings</span> 🔔🔔', 'c15-0.05', 340, 42) + LBL('c15', '<span class="hl">EMI</span> 📩 + <span class="hl">Booking</span> 🔔', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1360,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); monthPages('s8c', 1, t, [T('c14')], .4);
    smsIn('s8m0', t, T('c15') + .3); smsIn('s8m1', t, T('c16') + .1);
    const yay = t > T('c16') + .1;
    life('s8n', t, { pivot: 0, mouth: yay ? 'grin' : (t > T('c15') ? 'o' : 'smile'), brows: 'up', look: [-.8, .3], tilt: yay ? -6 : 0, R: yay ? [150, -150] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S9 MAHINA 2 ✓ · MAHINA 3 ✓ — each with EMI 📩 + Booking 🔔 =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s9r', 540, 900, .14, C.goldTan) + `<g transform="translate(540,820) scale(.8)">${monthPagesSVG('s9c', [['MAHINA 2', 3], ['MAHINA 3', 2]])}</g>`,
  html: LBL('c17', 'Har mahine: <span class="hl">EMI</span> 📩 + <span class="hl">Booking</span> 🔔', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1360,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); monthPages('s9c', 2, t, [T('c17'), T('c17') + 1.1], .22); }
});

// ================= S10 "Kapde EMI pe liye hain? 👇" — comments =================
addScene('c18', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="#E8F0FA"/>` + rosettes('s10r', 540, 900, .14, '#AFC3E0') + bust('s10n', NI.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s10c', ['Haan 🙈', 'Phone bhi 😂', 'Kabhi nahi 😅', 'Fridge bhi 🤣'])}</g>`,
  html: LBL('c18', 'Kapde <span class="hl">EMI</span> pe liye hain? 👇', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); commentChips('s10c', 4, t, T('c18') + .4, .55, -60, 1100);
    life('s10n', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S11 Nirali on the sofa, relaxed; the lehenga winks 😉 — "EMI bhi LEHENGE ki… kamaai bhi LEHENGE ki 😎" =================
addScene('c20', 'c22', {
  svg: homeBG('s11h', { noShelf: true, noClock: true }) + sofaSVG(380, FLOOR - 40) + bust('s11n', NI.home, 380, FLOOR + 20, .85) +
    `<g transform="translate(850,1020)"><g id="s11l">${lehengaHangerSVG('', WL, .95)}</g></g>` + EMO('s11w', 850, 620, '😉', 90) + sparks([[700, 640], [1000, 760]], 'c21+0.2'),
  html: `<div class="title" style="top:360px;font-size:54px" data-t="c20">EMI bhi <span class="g">LEHENGE</span> ki…</div>` +
    `<div class="title" style="top:470px;font-size:54px" data-t="c21">kamaai bhi <span class="g">LEHENGE</span> ki 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    tf($('s11l'), 0, 0, 1, Math.sin(t * 2) * 4);
    life('s11n', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, 0], tilt: -6, R: [150, -40], hR: 'thumb', L: [40, -178], hL: 'open', seed: 2 });
    popIn('s11w', t, T('c21') + .3, 1 + .05 * Math.sin(t * 8));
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

// ================= S13 end card: Nirali in the wine-red lehenga (full body); comment box types RENT; logo =================
addScene('c23', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE6EC"/>` + rosettes('s13r', 540, 900, .16, '#E9B3C3') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13n', NI.leh, 540, feet(.84), .84) + sparks([[170, 640], [910, 640], [200, 1100], [880, 1100]], 'c23+0.2') +
    `<g transform="translate(540,470)"><g data-t="c23+0.4" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c23', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', 'c24-0.05', 320, 40) + LBL('c24', 'Comment <span class="hl">RENT</span> 👇', '', 320) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13n', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c24') + .6, R: WAVE(t, T('c23')), hR: 'open', L: [150, -40], hL: 'thumb', seed: 2 });
    commentType('s13cb', t, T('c24'), 'RENT', 700, 7);
  }
});

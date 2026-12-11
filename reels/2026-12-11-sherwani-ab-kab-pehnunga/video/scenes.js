// ===== Shaadi ki sherwani… husband bola "Ab kab pehnunga?" 🥲 (female voice) =====
// Pooja (POOJA_S) narrates; husband Nikhil (NIKHIL_S) and his ivory-gold wedding sherwani (IVORY_SH_K); three grooms
// (GROOMS_SB) wear it. No amounts anywhere (brand). App = "ek app" / "? ? ?" until the reveal.
// New: monthPagesSVG / monthPages (month calendar pages that flip, with booking ticks).
const NK = NIKHIL_S, PJ = POOJA_S;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const SHERW = (id, sc) => sherwaniHangerSVG(id, IVORY_SH_K.c, IVORY_SH_K.d, sc);
const SHERW_LOOK = { sherwani: true, c: IVORY_SH_K.c, d: IVORY_SH_K.d };

// ================= S1 Nikhil holds the sherwani up to the mirror, sad — "Ek din… ab KAB pehnunga? 🥲" =================
addScene(0, 'c4', {
  svg: homeBG('s1h', { noShelf: true, noClock: true }) + `<g transform="translate(800,${FLOOR + 30})">${standMirrorSVG('s1m')}</g>` +
    stand('s1n', NK, 380, feet(.84), .84) + `<g id="s1sw">${SHERW('', .62)}</g>`,
  html: `<div class="title" style="top:370px;font-size:52px" data-t="-1" data-out="c2-0.05">Shaadi ki <span class="g">sherwani</span>…<br>ab <span class="g">KAB?</span> 🤵</div>` +
    BUB(540, 360, 'c2', 'Itni mehengi… <b>ek din</b>…<br>ab <b>KAB</b> pehnunga? 🥲', 40),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1340,
  init() { $('s1m-ref').innerHTML = `<g transform="translate(-20,-500)">${SHERW('', .62)}</g>`; },
  upd(t) {
    const A = life('s1n', t, { mouth: t > T('c2') ? talkMouth(t, t < T('c4') - .2) : 'sad', brows: 'worry', look: [.8, -.2], tilt: 6 + Math.sin(t * 2) * 2, R: [100, -60], hR: 'fist', L: [9, -14], hL: 'open', seed: 1 });
    atHand('s1sw', 's1n', A.hr, 10, 70, Math.sin(t * 2.5) * 3, 1);
  }
});

// ================= S2 Pooja smirks: "Doosri shaadi ka plan hai kya? 😏" — Nikhil panics: "NAHI NAHI! 😱" =================
addScene('c4', 'c6', {
  svg: homeBG('s2h', { noShelf: true }) + stand('s2p', PJ, 270, feet(.8), .8) + `<g id="s2nw">${stand('s2n', NK, 0, 0, .8)}</g>` + EMO('s2e', 960, 760, '😱', 100),
  html: BUB(420, 350, 'c4', '<b>Doosri shaadi</b> ka plan hai kya? 😏', 40, 'c5-0.05') + `<div class="title" style="top:360px;font-size:80px" data-t="c5"><span class="g">NAHI NAHI!</span> 😱</div>`,
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1340,
  upd(t) {
    const tease = t > T('c4') && t < T('c5');
    life('s2p', t, { mouth: tease ? talkMouth(t, true) : 'smirk', brows: 'sure', wink: t > T('c5') + .3, look: [.8, 0], tilt: -5, R: [100, -60], hR: 'point', L: ARMS_X, hL: 'open', seed: 2 });
    const pan = t > T('c5'), k = t - T('c5');
    tf($('s2nw'), 790 + (pan && k < 1 ? Math.sin(k * 50) * 10 * (1 - k) : 0), feet(.8), 1);
    life('s2n', t, { mouth: pan ? 'shock' : 'o', brows: 'worry', look: [-.8, 0], tilt: pan ? 8 : 0, L: pan ? [150, -150] : [9, -14], R: pan ? [150, -150] : [100, -60], hL: 'open', hR: 'open', seed: 1 });
    popIn('s2e', t, T('c5') + .2, 1 + .06 * Math.sin(t * 12));
  }
});

// ================= S3 "Baat toh SAHI thi": tags "Bahut mehengi 💸" "1 din ✓" — the almari closes 🔒 =================
addScene('c6', 'c9', {
  svg: homeBG('s3h', { noShelf: true }) + almirahSVG('s3al', 540, FLOOR, 1.35) + EMO('s3lk', 540, 640, '🔒', 120),
  html: LBL('c6', 'Baat toh <span class="hl">SAHI</span> thi 🤔', 'c7-0.05') + BUB(270, 520, 'c7', 'Bahut <b>mehengi</b> 💸', 40) + BUB(810, 520, 'c7+0.5', '<b>1 din</b> ✓', 40) +
    LBL('c8', 'Phir… <span class="hl">ALMARI</span> mein 🔒'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1400,
  init() { $('s3al-inside').innerHTML = `<g transform="translate(0,-380)">${SHERW('', .95)}</g>`; },
  upd(t) {
    const c = P(t, T('c8') + .2, .45, E.in); tf($('s3al-dL'), 0, 0, lerp(.13, 1, c), 0, -150, 0, 1); tf($('s3al-dR'), 0, 0, lerp(.13, 1, c), 0, 150, 0, 1);
    popIn('s3lk', t, T('c8') + .7);
  }
});

// ================= S4 Pooja, idea: "Ek app pe daal do 📲" =================
addScene('c9', 'c10', {
  svg: homeBG('s4h') + bust('s4p', PJ, 540, FLOOR + 200, 1.15),
  html: LBL('c9', 'Ek <span class="hl">app</span> pe daal do 📲'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1400,
  upd(t) { life('s4p', t, { pivot: 0, mouth: talkMouth(t, t < T('c10') - .2), brows: 'up', look: [0, 0], tilt: -5, R: IDEA, hR: 'point', L: CLASP, hL: 'open', seed: 2 }); }
});

// ================= S5 the app ("? ? ?"): Photo · Size 40 · Rent · Ready, then "Ivory Sherwani · Rent par ✓" =================
addScene('c10', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF6DC"/>` + rosettes('s5r', 540, 900, .14, C.goldTan) + `<g transform="translate(540,880) scale(.9)">${phoneSVG('s5ph', 0, 0, 560, 1000, listScreen('s5l', SHERW_LOOK, ['Ivory', 'Sherwani']))}</g>`,
  html: LBL('c10', 'Photo 📷 · Size <span class="hl">40</span> 📏 · Rent 🏷️', 'c11-0.05', 320, 42) + LBL('c11', 'List kar di ✓ 📲'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1400,
  upd(t) {
    tf($('s5r'), 540, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s5l-s${i}`), P(t, T('c10') + .2 + i * .45, .15)));
    op($('s5l-card'), P(t, T('c11'), .25));
  }
});

// ================= S6 calendar: MAHINA 1 → 2 bookings 🔔🔔, flips to MAHINA 2 → 3 bookings 🔔🔔🔔 =================
addScene('c12', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF6DC"/>` + rosettes('s6r', 540, 900, .14, C.goldTan) + `<g transform="translate(540,900)">${monthPagesSVG('s6c', [['MAHINA 1', 2], ['MAHINA 2', 3]])}</g>`,
  html: LBL('c12', 'Mahina 1 · <span class="hl">2 bookings</span> 🔔🔔', 'c13-0.05') + LBL('c13', 'Mahina 2 · <span class="hl">3 bookings</span> 🔔🔔🔔'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1400,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); monthPages('s6c', 2, t, [T('c12'), T('c13')], .35); }
});

// ================= S7 three grooms in the same sherwani at three mandaps — "Har mahine koi na koi DULHA 🤵" =================
const S7X = [190, 540, 890], S7TH = ['marigold', 'pink', 'blue'];
addScene('c14', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF6DC"/>` +
    gridPanelsSVG('s7g', S7X.map((x, i) => [x - 165, 470, 330, 740, '#fff', `<g transform="translate(${x - 540},0)">${weddingThemeBG(`s7w${i}`, S7TH[i])}</g>` + stand(`s7a${i}`, GROOMS_SB[i], x, 820, .6)])) +
    `<g transform="translate(540,1150)"><g id="s7n" opacity="0"><rect x="-210" y="-40" width="420" height="80" rx="40" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">5 bookings ✓</text></g></g>`,
  html: LBL('c14', 'Har mahine koi na koi <span class="hl">DULHA</span> 🤵', 'c15-0.05', 320, 42) + LBL('c15', 'Ek hi <span class="hl">sherwani</span> 😎'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1400,
  upd(t) {
    [0, 1, 2].forEach(i => {
      const at = T('c14') + i * .45;
      op($(`s7g-p${i}`), t > at ? 1 : 0); tf($(`s7g-p${i}`), 0, (1 - P(t, at, .35, E.back)) * 60, 1);
      life(`s7a${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3 + i) * 3, L: [9, -14], R: i === 1 ? [150, -150] : [100, -60], hR: i === 1 ? 'thumb' : 'open', seed: i + 3 });
    });
    popIn('s7n', t, T('c15') + .1);
  }
});

// ================= S8 "Husband ki sherwani abhi kahan hai? 👇" — comments float up; Nikhil sheepish =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF1C9"/>` + rosettes('s8r', 540, 900, .14, '#F2C94C') + bust('s8n', NK, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s8c', ['Almari mein 😂', 'Plastic mein 🙈', 'Pata nahi 🤷‍♀️', 'Mummy ke paas 😅'])}</g>`,
  html: LBL('c16', 'Husband ki sherwani<br><span class="hl">abhi kahan</span> hai? 👇', '', 320, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c16') + .3, .55, -60, 1100);
    life('s8n', t, { pivot: 0, mouth: 'smile', brows: 'worry', look: [.8, -.3], tilt: 6, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c18', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.85)">${phoneSVG('s9ph', 0, 0, 560, 1000, listScreen('s9l', SHERW_LOOK, ['Ivory', 'Sherwani']))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c18+0.9') + flash('s9fl'),
  html: LBL('c18', 'Woh <span class="hl">app</span>? 🤔', 'c18+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c18+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1400,
  init() { [0, 1, 2, 3].forEach(i => op($(`s9l-s${i}`), 1)); op($('s9l-card'), 1); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9l-real'), P(t, T('c18') + .9, .3));
    const f = t - T('c18') - .9; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 Pooja teases: "Tumhari sherwani har mahine shaadi karti hai… TUM nahi 😂" — Nikhil laughs =================
addScene('c19', 'c22', {
  svg: homeBG('s10h', { noShelf: true }) + `<g transform="translate(900,${FLOOR + 30}) scale(.8)">${standMirrorSVG('s10m')}</g>` +
    stand('s10p', PJ, 300, feet(.82), .82) + stand('s10n', NK, 700, feet(.82), .82) + EMO('s10e', 820, 560, '😂', 90),
  html: BUB(540, 350, 'c20', 'Tumhari sherwani <b>har mahine</b><br>shaadi karti hai…', 40, 'c21-0.05') + `<div class="title" style="top:360px;font-size:76px" data-t="c21">…<span class="g">TUM nahi</span> 😂</div>`,
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1400,
  upd(t) {
    const talk = t > T('c19') && t < T('c22') - .2;
    life('s10p', t, { mouth: talk ? talkMouth(t, true) : 'grin', brows: 'up', wink: t > T('c21') + .3, look: [t > T('c21') ? .8 : 0, 0], tilt: -5, R: t > T('c21') ? [100, -60] : CLASP, hR: 'point', L: ARMS_X, hL: 'open', seed: 2 });
    const laugh = t > T('c21');
    life('s10n', t, { mouth: laugh ? 'grin' : 'o', brows: laugh ? 'up' : 'worry', closed: laugh, look: [-.8, 0], tilt: laugh ? Math.sin(t * 10) * 5 : 0, L: laugh ? CLASP : [9, -14], R: laugh ? [40, -178] : [9, -14], hL: 'open', hR: 'open', seed: 1 });
    popIn('s10e', t, T('c21') + .3, 1 + .06 * Math.sin(t * 10));
  }
});

// ================= S11 end card: Nikhil and Pooja (full body); comment box types RENT; logo =================
addScene('c22', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FFF1C9"/>` + rosettes('s11r', 540, 900, .16, '#F2C94C') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11n', NK, 330, feet(.8), .8) + stand('s11p', PJ, 750, feet(.8), .8) +
    sparks([[130, 640], [950, 640]], 'c22+0.2') + `<g transform="translate(540,470)"><g data-t="c22+0.4" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>`,
  html: LBL('c22', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', 'c23-0.05', 300, 40) + LBL('c23', 'Comment <span class="hl">RENT</span> 👇', '', 300) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11n', t, { mouth: 'grin', brows: 'up', look: [0, 0], L: WAVE(t, T('c22')), hL: 'open', R: [9, -14], seed: 1 });
    life('s11p', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c23') + .6, R: [150, -40], hR: 'thumb', L: [9, -14], seed: 2 });
    commentType('s11cb', t, T('c23'), 'RENT', 700, 7);
  }
});

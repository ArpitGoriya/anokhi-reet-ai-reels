// ===== Rickshaw wala bola: "Bhai, aaj CHHATHA customer aapki dukaan pe chhod raha hoon!" 🛺 (male voice) =====
// Rameshbhai (RAMESHBHAI_G) narrates; Sanjaybhai the rickshaw driver (SANJAY_R); customers (CUST_RC). His galli shop
// "Shree Ram Dresses" in Rajkot. The app is "ek app" / "? ? ?" until the reveal. No number claims (brand).
const RB = RAMESHBHAI_G, BK = SANJAY_R;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:44px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const SHOP_LEH_R = { c: C.red, d: C.lehengaDark, dupatta: '#F3D58A' };
const AREAS_R = [['Kalawad Road', -250, -330], ['Race Course', 120, -420], ['Mavdi', -260, 300], ['Raiya Road', 280, 60]];

// ================= S1 the galli: the auto pulls up, a girl gets out, Sanjaybhai points — "Bhai, aaj CHHATHA customer! 😳" =================
addScene(0, 'c5', {
  svg: galliBG('s1') + stand('s1r', RB, 190, feet(.8), .8) + `<g id="s1gw">${stand('s1g', CUST_RC[0], 0, 0, .72)}</g>` + `<g id="s1bw">${stand('s1b', BK.cap, 0, 0, .78)}</g>` + `<g id="s1au">${autoSVG()}</g>`,
  html: `<div class="title" style="top:390px;font-size:62px" data-t="-1">Rickshaw wala bola…<br><span class="g">CHHATHA</span> customer?! 🛺</div>` +
    BUB(640, 515, 'c3', 'Bhai, aaj <b>CHHATHA</b> customer! 😳', 34),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) {
    const a = P(t, 0, 1.3, E.out); tf($('s1au'), lerp(1450, 790, a), FLOOR + 210, 1.5); tf($('s1bw'), lerp(1440, 900, a), feet(.78), 1);
    const g = P(t, 1.4, 1.0, E.out); tf($('s1gw'), lerp(620, 470, g), feet(.72), 1); op($('s1gw'), g > 0 ? 1 : 0);
    life('s1g', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], L: [9, -14], R: [9, -14], seed: 1 });
    life('s1b', t, { mouth: t > T('c3') ? talkMouth(t, true) : 'grin', brows: 'up', look: [-.8, 0], L: t > T('c2') ? [150, -60] : [9, -14], hL: 'point', R: [9, -14], seed: 2 });
    life('s1r', t, { mouth: t > T('c3') ? 'o' : 'smile', brows: 'up', look: [.8, 0], L: [9, -14], R: CLASP, hR: 'open', seed: 3 });
  }
});

// ================= S2 Rameshbhai puzzled — "Kyun? End mein twist hai 👀" =================
addScene('c5', 'c7', {
  svg: galliBG('s2') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + bust('s2r', RB, 540, FLOOR + 330, 1.4),
  html: LBL('c5', 'Kyun? <span class="hl">End mein twist</span> hai 👀'),
  noWm: true, cam: [1.02, 1.08], fy: 820, capY: 1420,
  upd(t) { life('s2r', t, { pivot: 0, mouth: 'flat', brows: 'up', look: [.6, -.6], tilt: 6, R: [150, -130], hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S3 flashback: the narrow galli, dim and empty — "⏪ Pehle…" → "Galli mein dukaan 😔" =================
addScene('c7', 'c8', {
  svg: galliBG('s3', { dim: true }) + stand('s3r', RB, 300, feet(.62) - 30, .62) + flashbackFrameSVG(),
  html: LBL('c7', '⏪ Pehle…', 'c7+0.9') + LBL('c7+0.95', '<span class="hl">Galli</span> mein dukaan 😔'),
  noWm: true, cam: [1, 1.12], fy: 820, capY: 1420,
  upd(t) { life('s3r', t, { mouth: 'flat', brows: 'worry', look: [.8, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 3 }); }
});

// ================= S4 flashback: the main road, big shops, crowds — "Main road pe BHEED 🛍️" =================
addScene('c8', 'c9', {
  svg: bazaarBG('s4', { noSun: true }) + [0, 1, 2, 3, 4].map(i => `<g id="s4w${i}">${stand('s4c' + i, SHOPPERS[i % SHOPPERS.length], 0, 0, .58)}</g>`).join('') + flashbackFrameSVG(),
  html: LBL('c8', 'Main road pe <span class="hl">BHEED</span> 🛍️'),
  noWm: true, cam: [1.1, 1], fy: 820, capY: 1420,
  upd(t) {
    bazaarScroll('s4', t * 140, t);
    for (let i = 0; i < 5; i++) { const x = ((i * 240 + (t - T('c8')) * (i % 2 ? 120 : -100)) % 1300 + 1300) % 1300 - 110;
      tf($('s4w' + i), x, feet(.58) + (i % 2) * 40 - Math.abs(Math.sin(t * 7 + i)) * 8, 1);
      life('s4c' + i, t, { mouth: 'grin', brows: 'up', look: [i % 2 ? .8 : -.8, 0], L: [9, -14], R: [9, -14], seed: i + 1 }); }
  }
});

// ================= S5 the shop, empty: chin on his hand, the clock ticking — "Koi aata hi nahi tha 😩" =================
addScene('c9', 'c11', {
  svg: shopBG('s5', { noSign: true }) + clockSVG('s5k', 860, 470, 70) + bust('s5r', RB, 540, FLOOR + 160, 1.15) + counterSVG(FLOOR + 40) + `<rect width="${W}" height="${H}" fill="#2A1E3A" opacity=".2"/>` + flashbackFrameSVG(),
  html: LBL('c9', 'Koi <span class="hl">aata hi nahi</span> tha 😩', 'c10-0.05') + LBL('c10', 'Bas <span class="hl">jaan-pehchaan</span> wale 🙏'),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1420,
  upd(t) {
    tf($('s5k-m'), 0, 0, 1, (t * 360) % 360); tf($('s5k-h'), 0, 0, 1, (t * 30) % 360);
    life('s5r', t, { pivot: 0, mouth: 'flat', brows: 'worry', closed: Math.sin(t * 1.3) > .85, look: [.3, .3], tilt: 10, R: [155, -105], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S6 calendar card: "Off days = 0 customer", a fly buzzing 🪰 =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE3D0"/>` + `<g transform="translate(540,800)"><g data-t="c11" data-k="pop"><rect x="-300" y="-220" width="600" height="440" rx="30" fill="#fff" stroke="${OL}" stroke-width="6"/>` +
    `<path d="M-300,-190 Q-300,-220 -270,-220 L270,-220 Q300,-220 300,-190 L300,-120 L-300,-120 Z" fill="${C.red}" stroke="${OL}" stroke-width="6"/><text y="-152" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">📅 OFF DAYS</text>` +
    `<text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="${C.text}">0</text><text y="140" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#8A8178">customer</text></g></g>` +
    `<g id="s6fly">${flySVG()}</g>` + bust('s6r', RB, 820, FLOOR + 300, .8),
  html: LBL('c11', 'Din bhar <span class="hl">khaali</span> 🥱'),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1420,
  upd(t) { flyBuzz($('s6fly'), t, 540, 560, 160); life('s6r', t, { pivot: 0, mouth: t % 2 < 1 ? 'o' : 'flat', brows: 'worry', closed: t % 2 < 1, look: [-.5, 0], tilt: -6, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 3 }); }
});

// ================= S7 he lists his outfits: phone photos → the app ("? ? ?"): Photo · Size · Rent · Ready → "Shree Ram Dresses · Listed ✓" =================
addScene('c12', 'c13', {
  svg: shopBG('s7', { noSign: true }) + `<g transform="translate(650,860) scale(.9)">${phoneSVG('s7ph', 0, 0, 560, 1000, listScreen('s7a', SHOP_LEH_R, ['Shree Ram', 'Dresses']))}</g>` + bust('s7r', RB, 190, FLOOR + 260, .9) + flash('s7fl'),
  html: LBL('c12', 'Outfits <span class="hl">list</span> kar diye 📲'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) {
    [0, 1, 2, 3].forEach(i => op($(`s7a-s${i}`), P(t, T('c12') + .1 + i * .3, .15))); op($('s7a-card'), P(t, T('c12') + 1.4, .25));
    const f = t - T('c12') - .1; op($('s7fl'), f > 0 && f < .2 ? (1 - f / .2) * .6 : 0);
    life('s7r', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.8, -.3], tilt: 4, R: [80, -40], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S8 dark red card — "Asli TWIST! 🔥" =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s8r', 540, 900, .2, C.gold) + sparks([[250, 700], [830, 680], [300, 1150], [800, 1160]], 'c13+0.2') + flash('s8fl', '#FFD27A'),
  html: `<div class="title" style="top:760px;font-size:150px" data-t="c13">Asli <span class="g">TWIST!</span><br>🔥</div>`,
  noWm: true, cam: [1.1, 1], fy: 900, capY: 1420,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 20); const f = t - T('c13'); op($('s8fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0); }
});

// ================= S9 back to today: Sanjaybhai holds out his phone — "Sanjaybhai ka phone 📱" =================
addScene('c14', 'c16', {
  svg: galliBG('s9') + `<g transform="translate(800,${FLOOR + 200}) scale(1.45)">${autoSVG()}</g>` + stand('s9b', BK.cap, 380, feet(.86), .86) + `<g id="s9ph"><g transform="scale(.36)">${phoneSVG('s9pp', 0, 0, 560, 1000, customerShotsScreen('s9c', 'Shree Ram Dresses', ['Kalawad Road', 'Race Course', 'Mavdi', 'Raiya Road']))}</g></g>`,
  html: LBL('c14', '<span class="hl">Sanjaybhai</span> ka phone 📱'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  init() { for (let i = 0; i < 4; i++) op($(`s9c-m${i}`), 1); },
  upd(t) {
    const B = life('s9b', t, { mouth: talkMouth(t, t > T('c15')), brows: 'up', look: [.6, 0], R: [95, -60], hR: 'fist', L: [9, -14], seed: 2 });
    atHand('s9ph', 's9b', B.hr, 60, -120, 0);
  }
});

// ================= S10 his phone: customers' screenshots stack up, each "Is app pe ye dukaan dekhi 📲" with a pin =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/>` + rosettes('s10r', 540, 860, .14, C.gold) + `<g transform="translate(540,860) scale(1.0)">${phoneSVG('s10ph', 0, 0, 560, 1000, customerShotsScreen('s10c', 'Shree Ram Dresses', ['Kalawad Road', 'Race Course', 'Mavdi', 'Raiya Road']))}</g>`,
  html: LBL('c16', '"Wahan <span class="hl">le chalo</span>" 📲', '', 300),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) { tf($('s10r'), 540, 860, 1, t * 6); for (let i = 0; i < 4; i++) { const k = P(t, T('c16') + .1 + i * .4, .25, E.out); op($(`s10c-m${i}`), k); } }
});

// ================= S11 the Rajkot map: pins light up across the city, arrows to his small galli shop — "POORE sheher se customer 🗺️" =================
addScene('c18', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><g transform="translate(540,880) scale(.82)">${cityMapSVG('s11m', [['RAJKOT', 0, -500]])}${pinArrowsSVG('s11p', AREAS_R.map(([n, x, y]) => [x, y, n]), [20, 120])}</g>` + sparks([[540, 980]], 'c21'),
  html: LBL('c18', '📍 Kalawad Road…', 'c19-0.05') + LBL('c19', '📍 Race Course…', 'c20-0.05') + LBL('c20', '📍 Mavdi…', 'c21-0.05') + LBL('c21', '<span class="hl">POORE</span> sheher se customer 🗺️'),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1400,
  upd(t) {
    pinArrows('s11p', 4, t, [T('c18'), T('c19'), T('c20'), T('c21') - .1]);
    const g = 1 + Math.max(0, Math.sin((t - T('c21')) * 6)) * .15 * (t > T('c21') ? 1 : 0); tf($('s11p-t'), 20 * (1 - g), 120 * (1 - g), g);
  }
});

// ================= S12 Sanjaybhai takes off his cap, hands folded, shy — "Bhai… meri behen ki shaadi hai, discount milega? 🙏😂" =================
addScene('c22', 'c25', {
  svg: galliBG('s12') + stand('s12r', RB, 230, feet(.8), .8) + stand('s12a', BK.cap, 700, feet(.86), .86) + stand('s12b', BK.nocap, 700, feet(.86), .86),
  html: LBL('c22', 'Aur jaate jaate… 🛺') + BUB(640, 440, 'c23', 'Bhai… meri behen ki shaadi hai,<br><b>discount milega?</b> 🙏😂', 34),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const off = t > T('c22') + .8; op($('s12a'), off ? 0 : 1); op($('s12b'), off ? 1 : 0);
    const o = { mouth: t > T('c23') ? talkMouth(t, true) : 'shy', brows: 'worry', blush: .6, look: [-.7, .1], tilt: -5, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 };
    life('s12a', t, Object.assign({}, o, { L: [150, -165], hL: 'open', mouth: 'smile' })); life('s12b', t, o);
    life('s12r', t, { mouth: t > T('c24') ? 'o' : 'smile', brows: 'up', look: [.8, 0], L: [9, -14], R: CLASP, hR: 'open', seed: 3 });
  }
});

// ================= S13 Rameshbhai laughs, a hand on Sanjaybhai's shoulder — "Rickshaw wala bhi CUSTOMER 😂🛺" =================
addScene('c25', 'c26', {
  svg: galliBG('s13') + stand('s13b', BK.nocap, 660, feet(.86), .86) + stand('s13r', RB, 400, feet(.84), .84) + sparks([[300, 520], [800, 500]], 'c25'),
  html: LBL('c25', 'Rickshaw wala bhi <span class="hl">CUSTOMER</span> 😂🛺'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    life('s13r', t, { mouth: 'grin', brows: 'up', closed: true, tilt: Math.sin(t * 14) * 4, look: [.5, 0], R: [120, -70], hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s13b', t, { mouth: 'grin', brows: 'up', blush: .5, look: [-.6, 0], tilt: -4, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 });
  }
});

// ================= S14 the reveal: "Aur woh app?" — the phone's "? ? ?" turns into Anokhi Reet =================
addScene('c26', 'c28', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,880) scale(.85)">${phoneSVG('s14ph', 0, 0, 560, 1000, listScreen('s14a', SHOP_LEH_R, ['Shree Ram', 'Dresses']))}</g>` + sparks([[220, 560], [880, 520], [220, 1200], [880, 1220]], 'c27') + flash('s14fl'),
  html: LBL('c26', 'Woh <span class="hl">app</span>? 🤔', 'c27-0.05') + `<div class="title" style="top:320px;font-size:88px" data-t="c27">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1420,
  upd(t) {
    tf($('s14r'), 540, 860, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s14a-s${i}`), 1)); op($('s14a-card'), 1); op($('s14a-real'), P(t, T('c27'), .3));
    const f = t - T('c27'); op($('s14fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S15 end card: his shop, Rameshbhai waving at the door, Sanjaybhai thumbs up; comment box SHOP; logo =================
addScene('c28', 9999, {
  svg: galliBG('s15') + `<circle cx="310" cy="900" r="420" fill="url(#glow)" opacity=".6"/>` + stand('s15r', RB, 310, feet(.8), .8) + stand('s15b', BK.cap, 790, feet(.8), .8) + stand('s15g', CUST_RC[1], 560, feet(.7), .7) +
    sparks([[200, 760], [520, 700], [900, 760]], 'c28+0.2') + `<g transform="translate(540,470)"><g data-t="c29" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c28', 'Aap bhi <span class="hl">rental shop</span> chalate ho? 🏪', 'c29-0.05', 300) + LBL('c29', 'Comment <span class="hl">SHOP</span> 👇', '', 300) +
    `<img id="s15wm" style="position:absolute;left:430px;top:1590px;width:220px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1400,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s15r', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c28')), hR: 'open', L: [9, -14], seed: 3 });
    life('s15b', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c29'), R: [150, -30], hR: 'thumb', L: [9, -14], seed: 2 });
    life('s15g', t, { mouth: 'smile', brows: 'up', look: [-.3, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    commentType('s15cb', t, T('c29') + .2, 'SHOP', 700, 7);
  }
});

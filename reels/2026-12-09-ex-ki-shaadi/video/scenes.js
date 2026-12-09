// ===== Ex ki shaadi ka invite aaya… aur maine jaane ka decide kiya 😏 (bedroom → app → white-flower venue; female voice) =====
// Tanvi (TANVI_X) narrates; bestie Simran (SIMRAN_X), Neha (NEHA_X), the ex Rohan (ROHAN_X, cameo), his Mummy (ROHAN_MOM),
// the dulhan Priya (PRIYA_X, kind and neutral; she isn't the joke). The app stays "ye app" / "? ? ?" until the reveal.
// No prices or amounts (brand). The punchline is Tanvi's confidence, not revenge.
const TX = TANVI_X;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 38) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const seenTag = (x, y, at) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><rect x="-120" y="-26" width="240" height="52" rx="26" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
  `<text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.red}">Rohan ne dekha ✓</text></g></g>`;
const PICK = { chips: ['📍 City', '🎉 Shaadi', '📅 Trial'], pick: 2, mystery: true };

// ================= S1 phone close-up: "Rohan weds Priya 💍" → Tanvi's eyes narrow, a slow smirk 😏 =================
addScene(0, 'c3', {
  svg: girlsBedroomBG('s1', { noBed: true }) + `<rect width="${W}" height="${H}" fill="#2A1A14" opacity=".25"/>` +
    bust('s1p', TX.hoodie, 540, FLOOR + 200, 1.35) + `<g id="s1ph">${phoneSVG('s1pp', 0, 0, 560, 1000, inviteScreen('Rohan', 'Priya'))}</g>`,
  html: `<div class="title" style="top:400px;font-size:62px;-webkit-text-stroke-color:#4a0002" data-t="c2">EX ki shaadi ka invite…<br>aur main <span class="g">JAA</span> rahi hoon 😏</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1400,
  upd(t) {
    const k = P(t, T('c2') - .3, .7, E.io);             // the phone moves from filling the screen down into her hand
    tf($('s1ph'), lerp(540, 800, k), lerp(900, 1180, k), lerp(.95, .42, k), lerp(0, -8, k));
    const sq = P(t, T('c2') + .3, .8);
    life('s1p', t, { pivot: 0, mouth: sq > .5 ? 'smirk' : 'flat', brows: sq > .5 ? 'sure' : 'norm', squint: sq, look: [.6, .4 - sq * .5], tilt: 4 * sq, R: [40, -60], hR: 'fist', seed: 1 });
  }
});

// ================= S2 "Bestie ko tag karoge 👀" — the three girls on the bed, Tanvi looks at us =================
addScene('c3', 'c5', {
  svg: girlsBedroomBG('s2') + stand('s2s', SIMRAN_X.home, 230, feet(.78) - 40, .78) + stand('s2n', NEHA_X, 820, feet(.78), .78) + stand('s2t', TX.hoodie, 520, feet(.84), .84),
  html: pillH(540, 330, 'c3+0.2', 'Bestie ko <span class="hl">tag</span> karoge 👀', 'gold') +
    `<div class="pill" style="left:540px;top:470px;font-size:40px" data-t="c4+0.3">@bestie 🏷️</div>`,
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    life('s2t', t, { mouth: 'smirk', brows: 'sure', squint: .4, look: [0, 0], tilt: 5, wink: t > T('c4') + .4 && t < T('c4') + 1, R: CLASP, hR: 'open', L: [9, -14], seed: 1 });
    life('s2s', t, { mouth: 'o', brows: 'up', look: [.8, 0], L: [9, -14], R: [9, -14], seed: 3 });
    life('s2n', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 5 });
  }
});

// ================= S3 Simran jumps off the bed: "Tu PAGAL hai? Tu jayegi?! 😱" =================
addScene('c5', 'c7', {
  svg: girlsBedroomBG('s3') + `<g id="s3sw">${stand('s3s', SIMRAN_X.home, 0, 0, .8)}</g>` + stand('s3t', TX.hoodie, 790, feet(.8), .8) + `<g id="s3cup">${coffeeCupSVG()}</g>`,
  html: bub(540, 330, 820, 'c6-0.1', '', '"Tu <span class="hl">PAGAL</span> hai? Tu jayegi?!" 😱', 42),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const j = P(t, T('c5') + .2, .55);                    // off the bed in an arc
    tf($('s3sw'), lerp(230, 380, j), feet(.8) - 60 * (1 - j) - Math.sin(j * Math.PI) * 120, 1);
    life('s3s', t, { mouth: t > T('c6') - .1 ? talkMouth(t, true) : 'shock', brows: 'worry', look: [.8, 0], L: [150, -100], R: [150, -100], hL: 'open', hR: 'open', seed: 3 });
    const T3 = life('s3t', t, { mouth: 'flat', brows: 'norm', look: [-.8, 0], R: [60, -110], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s3cup', 's3t', T3.hr, 0, 10, 0, .8);
  }
});

// ================= S4 Tanvi, calm, sips her coffee: "Haan. Aur sabse SUNDAR dikhungi 💅" =================
addScene('c7', 'c9', {
  svg: girlsBedroomBG('s4') + stand('s4s', SIMRAN_X.home, 260, feet(.8), .8) + stand('s4t', TX.hoodie, 720, feet(.86), .86) + `<g id="s4cup">${coffeeCupSVG()}</g>` + sparks([[720, 420], [900, 500]], 'c8'),
  html: bub(540, 330, 820, 'c7', '', '"Haan. Aur sabse <span class="hl">SUNDAR</span> dikhungi" 💅', 42),
  noWm: true, cam: [1.02, 1.08], fy: 760,
  upd(t) {
    const sip = t < T('c8') - .2 ? P(t, T('c7'), .4) * (1 - P(t, T('c8') - .6, .4)) : 0;
    const T4 = life('s4t', t, { mouth: sip > .5 ? 'flat' : t > T('c8') ? 'smirk' : 'smile', brows: 'sure', squint: .3, closed: sip > .5, look: [-.8, 0], tilt: 4, R: [lerp(60, 110, sip), lerp(-110, -150, sip)], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s4cup', 's4t', T4.hr, 0, 10, 0, .8);
    life('s4s', t, { mouth: 'shock', brows: 'worry', look: [.8, 0], L: [150, -100], R: [9, -14], hL: 'open', seed: 3 });
  }
});

// ================= S5 the almari opens: every outfit tagged "Rohan ne dekha ✓" — Tanvi 🙄 =================
const ALMARI = [[C.pink, C.pinkDark], ['#7A4FA0', '#5D3A7E'], [C.marigold, '#C9821E']];
addScene('c9', 'c12', {
  svg: girlsBedroomBG('s5', { noBed: true }) + almirahSVG('a5', 690, FLOOR + 62, 1.05) + stand('s5t', TX.hoodie, 240, feet(.82), .82) +
    seenTag(690, 1040, 'c10+0.2') + seenTag(690, 1110, 'c11') + seenTag(690, 1180, 'c11+0.4'),
  html: pillH(540, 330, 'c11', '<span class="hl">Sab</span> purane 🙄', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820,
  init() { $('a5-inside').innerHTML = ALMARI.map(([c, d], i) => `<g transform="translate(${-90 + i * 90},-360)">${lehengaHangerSVG('', { c, d, dupatta: '#FFF0F5' }, .4)}</g>`).join(''); },
  upd(t) {
    const open = P(t, T('c9') + .1, .5, E.out);
    tf($('a5-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($('a5-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1);
    const roll = t > T('c11') + .3;
    life('s5t', t, { mouth: roll ? 'flat' : 'o', brows: roll ? 'sure' : 'up', look: roll ? [0, -1] : [.8, 0], tilt: roll ? -4 : 0, L: roll ? [9, -14] : [9, -14], R: roll ? CLASP : [9, -14], hR: 'open', seed: 1 });
  }
});

// ================= S6 "Naya lehenga, 1 shaadi ke liye? 💸" — "Bilkul NAHI 🙅‍♀️" =================
addScene('c12', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF1E6"/>` + rosettes('s6r', 540, 820, .12, C.red) +
    `<g transform="translate(540,640)"><g data-t="c12" data-k="pop"><rect x="-340" y="-170" width="680" height="340" rx="34" fill="#fff" stroke="${OL}" stroke-width="6"/>` +
    `<g transform="translate(-200,40)">${lehengaHangerSVG('', { c: C.lehenga, d: C.lehengaDark, dupatta: '#F2C14E' }, .6)}</g>` +
    `<text x="60" y="-30" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">Naya lehenga</text>` +
    `<text x="60" y="40" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="${C.red}">1 shaadi ke liye? 💸</text></g></g>` +
    `<g transform="translate(540,640)"><g data-t="c13" data-k="pop"><path d="M-300,-150 L300,150 M300,-150 L-300,150" stroke="${C.red}" stroke-width="34" stroke-linecap="round" opacity=".85"/></g></g>` +
    bust('s6t', TX.hoodie, 540, FLOOR + 230, 1.1),
  html: pillH(540, 330, 'c13', 'Bilkul <span class="hl">NAHI</span> 🙅‍♀️', 'maroon'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1420,
  upd(t) {
    tf($('s6r'), 540, 820, 1, t * 6);
    const no = t > T('c13');
    life('s6t', t, { pivot: 0, mouth: no ? 'flat' : 'o', brows: no ? 'angry' : 'up', look: [0, 0], tilt: no ? Math.sin(t * 9) * 6 : 0, L: no ? [150, -150] : [9, -14], R: no ? [150, -150] : [9, -14], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S7 Neha holds up her phone: "Ye app dekh 📲" =================
addScene('c14', 'c15', {
  svg: girlsBedroomBG('s7') + stand('s7t', TX.hoodie, 260, feet(.82), .82) + stand('s7n', NEHA_X, 760, feet(.82), .82) +
    `<g id="s7ph">${phoneSVG('s7pp', 0, 0, 560, 1000, arPickScreen('s7a', PICK))}</g>`,
  html: bub(540, 330, 640, 'c14', '', '"Ye <span class="hl">app</span> dekh" 📲', 44),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    const up = P(t, T('c14'), .4, E.out);
    const N = life('s7n', t, { mouth: talkMouth(t, true), brows: 'up', look: [-.8, 0], R: [lerp(9, 120, up), lerp(-14, -120, up)], hR: 'fist', L: [9, -14], seed: 5 });
    atHand('s7ph', 's7n', N.hr, -10, -80, 0, .22);
    life('s7t', t, { mouth: 'o', brows: 'up', look: [.8, -.2], L: [9, -14], R: [9, -14], seed: 1 });
  }
});

// ================= S8 the app: 📍 City → 🎉 Shaadi → EMERALD lehenga → 📅 Trial booked =================
addScene('c15', 'c19', {
  svg: bokehBG('s8') + `<g transform="translate(540,860) scale(.95)"><g data-t="c15" data-k="pop">${phoneSVG('s8ph', 0, 0, 560, 1000, arPickScreen('s8a', PICK))}</g></g>`,
  html: pillH(540, 300, 'c17', '<span class="hl">EMERALD</span> 💚', 'green', 'c18-0.05') + pillH(540, 300, 'c18', 'Appointment <span class="hl">booked</span> 📅', 'green'),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1420,
  upd(t) {
    bokehUpd('s8', t);
    chipOnAR('s8a', 0, P(t, T('c15') + .3, .25)); chipOnAR('s8a', 1, P(t, T('c16') + .2, .25)); chipOnAR('s8a', 2, P(t, T('c18') + .2, .25));
    for (let i = 0; i < 4; i++) op($(`s8a-r${i}`), P(t, T('c16') + .6 + i * .12, .2));
    op($('s8a-sel'), P(t, T('c17') + .3, .2)); op($('s8a-bk'), P(t, T('c18') + .6, .2));
  }
});

// ================= S9 trial room: Tanvi in emerald turns slowly in front of the mirror — "Bas. Ye wala. 😮‍💨" =================
addScene('c19', 'c22', {
  svg: trialRoomBG('s9') + `<g transform="translate(800,${FLOOR})">${standMirrorSVG('s9m')}</g>` + `<g id="s9w">${stand('s9t', TX.emerald, 0, 0, .9)}</g>` +
    sparks([[380, 470], [700, 430], [300, 800]], 'c21'),
  html: pillH(540, 330, 'c19', '<span class="hl">Trial</span> 🪞', 'gold', 'c21-0.05') + pillH(540, 330, 'c21', 'Bas. <span class="hl">Ye wala.</span> 😮‍💨', 'gold'),
  noWm: true, cam: [1, 1.08], fy: 760,
  upd(t) {
    const tw = P(t, T('c20') - .2, 1.6, E.io);            // one slow turn
    tf($('s9w'), 420, feet(.9), Math.cos(tw * Math.PI * 2) * .9, 0, 0, 0, .9);
    life('s9t', t, { mouth: t > T('c21') ? 'big' : 'o', brows: 'up', look: [.8, 0], blush: t > T('c21') ? .5 : 0, L: t > T('c21') ? CLASP : [40, -40], R: t > T('c21') ? CLASP : [40, -40], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S10 "Kabhi ex ki shaadi attend ki hai? 👇" — comment chips =================
addScene('c22', 'c25', {
  svg: bokehBG('s10') + bust('s10p', TX.emerald, 760, FLOOR + 160, 1.2) + `<g transform="translate(300,940)">${commentChipsSVG('s10k', ['Haan 😭', 'Kabhi nahi jaungi 🙅‍♀️', 'Next month 😏'])}</g>`,
  html: pillH(540, 330, 'c22', 'Kabhi <span class="hl">ex ki shaadi</span> attend ki hai? 👇', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    bokehUpd('s10', t); commentChips('s10k', 3, t, T('c23'), .5, -240, 120);
    life('s10p', t, { pivot: 0, mouth: talkMouth(t, true), brows: 'up', look: [-.5, 0], tilt: Math.sin(t * 2) * 3, R: [9, -14], L: t > T('c24') ? [150, -60] : [9, -14], hL: 'point', seed: 1 });
  }
});

// ================= S11 the venue: SLOW-MO entry in emerald with sparkles; guests turn one by one 😍; Rohan freezes mid-garland 😶 =================
const GX = [130, 330, 540, 750, 950];
addScene('c25', 'c27', {
  svg: flowerVenueBG('s11', { stage: true }) +
    stand('s11b', PRIYA_X, 470, FLOOR - 70 + 40 - 372 * .42, .42) + stand('s11r', ROHAN_X, 620, FLOOR - 70 + 40 - 372 * .42, .42) + `<g id="s11jm">${jaimalaSVG(70, 60)}</g>` +
    guestRowSVG('s11g', GX, FLOOR + 40, .62) + `<g id="s11w">${stand('s11t', TX.emerald, 0, 0, .74)}</g>` + sparkleTrailSVG('s11k', 12),
  html: pillH(540, 330, 'c25+0.3', '<span class="hl">Entry</span> ✨', 'gold', 'c26-0.05') + pillH(540, 330, 'c26', 'Sab <span class="hl">mud ke</span> dekhne lage 😍', 'gold'),
  noWm: true, cam: [1, 1.06], fy: 900, capY: 1420,
  upd(t) {
    const [x, b] = glide(t, T('c25') - .1, 2.0, -60, 230, 4);    // slow-mo: a long, gentle glide
    tf($('s11w'), x, feet(.74) + 200 + b, 1);
    sparkleTrail('s11k', 12, t, x, feet(.74) + 200 + 400, 210);
    life('s11t', t, { mouth: 'smile', brows: 'sure', look: [.6, 0], tilt: 3, sway: .6, L: [20, -20], R: [20, -20], hL: 'open', hR: 'open', seed: 1 });
    guestRowTurn('s11g', 5, t, T('c26') - .3, .25);
    const frz = t > T('c26') + .2;
    const R = life('s11r', t, { mouth: frz ? 'o' : 'smile', brows: frz ? 'up' : 'norm', look: frz ? [-.8, .3] : [-.8, 0], sway: frz ? 0 : 1, L: [120, -120], R: [9, -14], hL: 'fist', seed: 7 });
    atHand('s11jm', 's11r', R.hl, -30, 0, 0, 1);
    life('s11b', t, { mouth: 'smile', brows: 'up', look: [.8, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 9 });
  }
});

// ================= S12 Rohan's Mummy whispers to a relative: "Ye ladki haath se kaise nikal gayi? 😩" =================
addScene('c27', 'c31', {
  svg: flowerVenueBG('s12') + stand('s12m', ROHAN_MOM, 360, feet(.86), .86) + stand('s12r', MUMMY_S, 720, feet(.84), .84) + `<g transform="translate(150,0)">${stand('s12t', TX.emerald, 0, feet(.5) - 60, .5)}</g>`,
  html: bub(540, 330, 860, 'c29', '', '"Ye ladki <span class="hl">haath se</span> kaise nikal gayi?" 😩', 40) + pillH(540, 330, 'c27+0.2', 'Rohan ki <span class="hl">Mummy</span> 🤫', 'gold', 'c29-0.05'),
  noWm: true, cam: [1, 1.06], fy: 760,
  upd(t) {
    const lean = P(t, T('c28'), .5, E.io);
    life('s12m', t, { mouth: t > T('c29') ? talkMouth(t, true) : 'worry', brows: 'worry', look: [.8, 0], lean: 6 * lean, tilt: 6 * lean, L: [9, -14], R: [lerp(9, 70, lean), lerp(-14, -150, lean)], hR: 'open', seed: 2 });
    life('s12r', t, { mouth: t > T('c30') ? 'o' : 'flat', brows: 'up', look: [-.8, 0], lean: -3 * lean, L: [9, -14], R: [9, -14], seed: 4 });
    life('s12t', t, { mouth: 'smile', brows: 'sure', look: [.3, 0], L: [9, -14], R: [9, -14], seed: 1 });
  }
});

// ================= S13 outside the venue: "Kitne ka pada? 👀" — Tanvi winks: "Ex se KAM mehenga 😌" =================
addScene('c31', 'c34', {
  svg: venueGateBG('s13') + stand('s13s', SIMRAN_X.wed, 290, feet(.82), .82) + stand('s13t', TX.emerald, 760, feet(.86), .86) + sparks([[760, 430], [930, 520]], 'c33+0.4'),
  html: bub(540, 330, 640, 'c32-0.1', 'c33-0.05', '"<span class="hl">Kitne ka</span> pada?" 👀', 44) + bub(540, 330, 760, 'c33', '', '"Ex se <span class="hl">KAM</span> mehenga" 😌', 46),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const ans = t > T('c33');
    life('s13s', t, { mouth: ans ? 'big' : (t > T('c32') ? talkMouth(t, true) : 'smile'), brows: 'up', look: [.8, 0], L: ans ? [150, -100] : [9, -14], R: ans ? [150, -100] : [60, -110], hL: 'open', hR: 'open', seed: 3 });
    life('s13t', t, { mouth: ans ? 'smirk' : 'smile', brows: 'sure', look: ans ? [0, 0] : [-.8, 0], wink: ans && t > T('c33') + .5, tilt: ans ? 6 : 0, R: ans ? CLASP : [9, -14], hR: 'open', L: [9, -14], seed: 1 });
  }
});

// ================= S14 the reveal: "Aur woh app?" — the ? ? ? header flips to Anokhi Reet =================
addScene('c34', 'c35+0.8', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".5"/>` +
    `<g transform="translate(600,860) scale(.82)"><g data-t="c34" data-k="pop">${phoneSVG('s14ph', 0, 0, 560, 1000, arPickScreen('s14a', PICK))}</g></g>` +
    stand('s14p', TX.emerald, 170, feet(.6), .6) + sparks([[300, 520], [880, 520], [260, 1220], [900, 1200], [600, 420]], 'c35') + flash('s14fl'),
  html: pillH(540, 340, 'c34', 'Woh <span class="hl">app</span>? 🤔', 'gold', 'c35-0.05') +
    `<div class="title" style="top:340px;font-size:88px" data-t="c35">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1420,
  upd(t) {
    tf($('s14r'), 540, 860, 1, t * 8);
    const rv = t > T('c35');
    op($('s14a-real'), P(t, T('c35'), .2)); op($('s14a-sel'), 1); op($('s14a-bk'), 1);
    [0, 1, 2].forEach(i => chipOnAR('s14a', i, 1)); [0, 1, 2, 3].forEach(i => op($(`s14a-r${i}`), 1));
    const fl = t - T('c35'); op($('s14fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .8 : 0);
    life('s14p', t, { mouth: rv ? 'grin' : 'smile', brows: 'up', look: [.8, -.3], wink: rv && t > T('c35') + .5, R: [80, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S15 end card: logo, "Aisa look chahiye? 💚", comment box typing LOOK; Tanvi full-body in emerald =================
addScene('c35+0.8', 9999, {
  svg: `<defs><linearGradient id="s15g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9F6EE"/><stop offset="1" stop-color="#B6E0C6"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s15g)"/>` +
    rosettes('s15r', 540, 760, .16, C.emerald) + `<g transform="translate(540,676)"><g data-t="c37" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>` +
    sparks([[150, 560], [930, 560]], 'c35+0.9') + stand('s15p', TX.emerald, 540, feet(.56), .56),
  html: `<img id="s15wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:540px;width:760px;font-size:44px" data-t="c36">Aisa <span class="hl">look</span> chahiye? 💚</div>` +
    pillH(540, 1275, 'c37+0.3', 'Comment <span class="hl">LOOK</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1385,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s15r'), 540, 760, 1, t * 5);
    commentType('s15cb', t, T('c37') + .2, 'LOOK', 700, 6);
    life('s15p', t, { speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c36')), hR: 'open', seed: 1 });
  }
});

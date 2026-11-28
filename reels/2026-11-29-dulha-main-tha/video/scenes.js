// ===== Dulha main tha… par saari tareef mere bhai ki (comic book: blue dots, black-bordered panels, bursts; white-box captions) =====
// Open loops: "kyun… hasoge", the hidden clue (tiny "Rent ₹1,800" tag in frame 1), "asli twist". App name only at the CTA.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '', col = '#D9363E') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs, col)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;border-color:#1A1A1A;border-width:6px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
// a comic tag: black-bordered box with bold caps
const tag = (x, y, at, txt, bg = '#fff', col = '#1A1A1A', out = '', rot = -2) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%) rotate(${rot}deg);background:${bg};color:${col};border:6px solid #1A1A1A;box-shadow:8px 8px 0 #1A1A1A;padding:10px 26px;font-weight:900;font-size:48px;white-space:nowrap" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${txt}</div>`;
const emo = (pts, at) => pts.map(([x, y, e], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .15).toFixed(2)}" data-k="pop" data-bob="10" data-ph="${i}"><text text-anchor="middle" font-size="64">${e}</text></g></g>`).join('');
const K = KARAN.blue, KH = KARAN.home, D = DULHA_D;

// ================= S1 hook: top panel the dulha (sulking), bottom pink panel Karan (WOW!, 😍) + the tiny clue "Rent ₹1,800" =================
addScene(0, 'c8', {
  svg: blueDotsBG('s1') +
    comicPanel('s1a', 50, 380, 980, 450, '#FFE7A8', bust('s1d', D, 540, 1040, 1.25)) +
    comicPanel('s1b', 50, 860, 980, 440, '#F9B8CF', bust('s1k', K, 540, 1510, 1.25) ) +
    emo([[180, 960, '😍'], [900, 980, '😍'], [170, 1220, '💖'], [930, 1150, '🔥']], '0.3') + burst(860, 920, '0.5', 'WOW!', '#F7D23A', 70, 36, 8) +
    burst(240, 560, 'c4', 'HA HA!', '#fff', 80, 38, -8) +
    `<g id="s1mag" opacity="0">${magnifierSVG(60)}</g>`,
  html: CAPS_COMIC + tag(540, 300, '-1', 'DULHA MAIN THA… 🤵', '#fff', '#1A1A1A', 'c6') + tag(220, 450, '0.2', 'DULHA 👑', '#F7D23A') +
    tag(540, 300, 'c6', '🔍 CLUE ISI REEL MEIN!', '#D9363E', '#fff'),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1350,
  upd(t) {
    life('s1d', t, { pivot: 0, mouth: t > T('c4') && t < T('c6') ? 'big' : 'worry', brows: 'worry', look: [.2, .6], tilt: -4, seed: 1 });
    life('s1k', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], tilt: 5, wink: t > 2 && t < 2.4, seed: 2 });
    const k = P(t, T('c6') + .3, 1.2, E.io); op($('s1mag'), t > T('c6') + .3 ? 1 : 0); tf($('s1mag'), lerp(200, 620, k), lerp(1150, 1220, k), lerp(1, 1.3, k), -20);
  }
});

// ================= S2 the dulha's bill: ₹60,000, stitched three months before =================
addScene('c8', 'c10', {
  svg: blueDotsBG('s2') + comicPanel('s2p', 50, 380, 980, 900, '#FFE7A8', stand('s2d', D, 330, 1280 - 372 * .9 - 10, .9)) +
    `<g id="s2bill"><rect x="-210" y="-170" width="420" height="340" rx="12" fill="#fff" stroke="#1A1A1A" stroke-width="7"/><rect x="-210" y="-170" width="420" height="80" fill="#D9363E" stroke="#1A1A1A" stroke-width="7"/>` +
    `<text y="-114" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">BILL 🧾</text><text x="-180" y="-20" font-family="Inter" font-weight="800" font-size="36" fill="${C.text}">Sherwani</text>` +
    `<text x="180" y="-20" text-anchor="end" font-family="Inter" font-weight="900" font-size="40" fill="#D9363E">₹60,000</text><path d="M-180,20 H180" stroke="#1A1A1A" stroke-width="4" stroke-dasharray="10 8"/>` +
    `<text y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">📅 3 mahine pehle</text></g>`,
  html: CAPS_COMIC + UDA(760, 1050, 'c8+0.5'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  upd(t) {
    const k = P(t, T('c8'), .5, E.out); tf($('s2bill'), lerp(1300, 760, k), 760, 1, lerp(20, -4, k));
    life('s2d', t, { mouth: talkMouth(t, true), brows: 'up', look: [.8, 0], tilt: 4, R: [150, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S3 "Aur Karan?" — nothing a day before: shrug by an empty hanger =================
addScene('c10', 'c13', {
  svg: blueDotsBG('s3') + comicPanel('s3p', 50, 380, 980, 900, '#D5D8DC', `<g transform="translate(300,620) scale(1.2)">${emptyHangerSVG()}</g>` + stand('s3k', KH, 640, 1280 - 372 * .9 - 10, .9)) +
    `<g transform="translate(300,800)"><g data-t="c11+0.3" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="120" fill="#8A8178">?</text></g></g>`,
  html: CAPS_COMIC + tag(540, 300, 'c10', 'AUR KARAN? 🤔', '#F7D23A') + bub(330, 470, 400, 'c12', '', '"<span class="hl">Kuch nahi tha!</span>" 🤷', 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  upd(t) {
    const shrug = t > T('c12');
    life('s3k', t, { mouth: shrug ? 'grin' : 'flat', brows: 'up', look: [-.6, 0], tilt: shrug ? 6 : 0, R: shrug ? [70, -60] : [9, -14], L: shrug ? [70, -60] : [9, -14], hR: 'open', hL: 'open', seed: 2 });
  }
});

// ================= S4 10 pm: the phone search "sherwani on rent near me" → morning, royal blue =================
addScene('c13', 'c16', {
  svg: blueDotsBG('s4') + comicPanel('s4p', 50, 380, 980, 900, '#1F2A4A', `<circle cx="860" cy="520" r="60" fill="#F7E7A8"/>` + bust('s4k', KH, 540, 1380, .95) + `<g id="s4ph">${phoneBackSVG(.7)}</g>`, 'rgba(255,255,255,.08)') +
    `<g transform="translate(540,620)"><g data-t="c14" data-k="pop">${searchBarSVG('s4sb', 800)}</g></g>` +
    `<g id="s4morn" opacity="0">${comicPanel('s4m', 50, 380, 980, 900, '#FFF1B8', `<circle cx="540" cy="720" r="320" fill="url(#glow)"/>` + stand('s4b', K, 540, 1280 - 372 * .9 - 10, .9))}</g>` +
    burst(830, 560, 'c15+0.6', 'SUBAH! ☀️', '#F7D23A', 80, 34, 8),
  html: CAPS_COMIC + tag(540, 300, 'c13', 'RAAT 10 BAJE… 🌙', '#1A1A1A', '#F7D23A', 'c15+0.4') + tag(540, 300, 'c15+0.4', 'ROYAL BLUE 💙', '#2F4FB0', '#fff'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  upd(t) {
    const B = life('s4k', t, { pivot: 0, mouth: 'flat', brows: 'up', look: [0, -.4], R: [100, -100], hR: 'fist', seed: 2 });
    atHand('s4ph', 's4k', B.hr, 0, -70, 0);
    searchType('s4sb', t, T('c14') + .2, 'sherwani on rent near me', 800);
    op($('s4morn'), P(t, T('c15') + .3, .3));
    life('s4b', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: 5, R: [150, -30], hR: 'thumb', L: [9, -14], seed: 2 });
  }
});

// ================= S5 SWAG! — the photographer clicks only Karan (CLICK! CLICK!) =================
addScene('c16', 'c18', {
  svg: blueDotsBG('s5') + comicPanel('s5p', 50, 380, 980, 900, '#F9B8CF', stand('s5k', K, 380, 1280 - 372 * .9 - 10, .9) + `<g id="s5pg">${stand('s5ph', PHOTOGRAPHER, 0, 0, .78)}</g><g id="s5cam">${cameraSVG()}</g>`) +
    burst(360, 520, 'c16+0.1', 'SWAG! 😎', '#F7D23A', 90, 40, -8) + burst(780, 560, 'c16+0.9', 'CLICK!', '#fff', 70, 34, 8, 'c17') + burst(800, 520, 'c17+0.3', 'CLICK!', '#fff', 70, 34, -6) + flash('s5fl'),
  html: CAPS_COMIC,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1350,
  upd(t) {
    life('s5k', t, { mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 3) * 4, R: [130, -80], hR: 'fist', L: [60, -20], hL: 'open', seed: 2 });
    const px = lerp(1200, 790, P(t, T('c16'), .7, E.out)), py = 1280 - 372 * .78 - 10;
    tf($('s5pg'), px, py, 1); PL['s5ph'] = { x: px, y: py, sc: .78 };
    const A = life('s5ph', t, { mouth: 'flat', brows: 'up', look: [-.9, 0], closed: true, R: THINK, L: THINK, hR: 'fist', hL: 'fist', seed: 5 });
    atHand('s5cam', 's5ph', A.hr, -30, -10, 0, .75);
    const f1 = t - T('c16') - .9, f2 = t - T('c17') - .3; op($('s5fl'), (f1 > 0 && f1 < .2 ? (1 - f1 / .2) * .6 : 0) + (f2 > 0 && f2 < .2 ? (1 - f2 / .2) * .6 : 0));
  }
});

// ================= S6-S7 the guess: "Karan ne kitne kharche? ₹ ???" → ₹1,800 · RENT PAR! =================
addScene('c18', 'c23', {
  svg: blueDotsBG('s6') + comicPanel('s6p', 50, 380, 980, 900, '#FFFFFF', bust('s6k', K, 540, 1400, 1.05)) +
    burst(540, 640, 'c21', '₹1,800', '#F7D23A', 150, 80, -6) + burst(560, 880, 'c22', 'RENT PAR!', '#D9363E', 130, 56, 6, '', '#fff'),
  html: CAPS_COMIC + `<div style="position:absolute;left:540px;top:620px;transform:translate(-50%,-50%);width:900px;text-align:center;font-weight:900;font-size:76px;line-height:1.1;color:#1A1A1A" data-t="c18" data-out="c21-0.05">KARAN NE KITNE KHARCHE?<br><span style="color:#D9363E">₹ ???</span></div>` +
    tag(540, 300, 'c19', 'Comment mein likho 👇', '#F7D23A', '#1A1A1A', 'c21-0.05') + UDA(540, 1060, 'c21+0.4'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1350,
  upd(t) {
    life('s6k', t, { pivot: 0, mouth: t > T('c21') ? 'big' : 'smile', brows: 'up', look: [0, 0], wink: t > T('c20') && t < T('c20') + .5, tilt: 4, seed: 2 });
  }
});

// ================= S8 TWIST! =================
addScene('c23', 'c25', {
  svg: blueDotsBG('s8', '#1F6FC0') + burst(540, 860, 'c23', 'TWIST!', '#D9363E', 260, 150, -8, '', '#fff') + emo([[200, 560, '⚡'], [880, 600, '⚡'], [240, 1180, '😱'], [860, 1160, '👀']], 'c23+0.2'),
  html: CAPS_COMIC + tag(540, 330, 'c23', 'Asli twist abhi baaki hai…', '#fff'),
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1350,
  upd(t) {}
});

// ================= S9 the ₹60,000 sherwani locked in the almari — Karan: "Bhai, ise bhi rent par daal de!" 💡 =================
addScene('c25', 'c30', {
  svg: blueDotsBG('s9') + comicPanel('s9p', 50, 380, 980, 900, '#D5D8DC', almirahSVG('s9a', 300, 1270, 1.1) + `<g id="s9lock" opacity="0">${lockSVG()}</g>` +
    stand('s9d', DULHA_D_HOME, 640, 1280 - 372 * .82 - 10, .82) + `<g id="s9kw">${stand('s9k', KH, 0, 0, .8)}</g>`) +
    `<g transform="translate(640,440)"><g data-t="c29+0.3" data-k="pop" data-bob="6">${bulbSVG(50)}</g></g>`,
  html: CAPS_COMIC + tag(540, 300, 'c25', 'ALMARI MEIN BAND… 😩', '#fff') + UDA(300, 560, 'c26+0.3', 'c28') +
    bub(560, 420, 560, 'c29', '', '"Bhai, <span class="hl">ise bhi rent par</span> daal de!" 💡', 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s9a-inside').innerHTML = `<g transform="translate(0,-300)">${sherwaniHangerSVG('', '#F2E2C4', '#C9A24A', 1)}</g>`; },
  upd(t) {
    const g = glide(t, T('c28') - .3, 1, 1240, 900, 8), ky = 1280 - 372 * .8 - 10;
    const shut = P(t, T('c27') - .1, .5, E.io); tf($('s9a-dL'), 0, 0, lerp(.13, 1, shut), 0, -150, 0, 1); tf($('s9a-dR'), 0, 0, lerp(.13, 1, shut), 0, 150, 0, 1);
    const lk = P(t, T('c27') + .4, .35, E.out); op($('s9lock'), lk); tf($('s9lock'), 300, lerp(820, 900, lk), lerp(1.3, 1, lk), Math.sin(t * 7) * 6 * (1 - P(t, T('c27') + 1.2, .6)));
    tf($('s9kw'), g[0], ky + g[1], 1); PL['s9k'] = { x: g[0], y: ky + g[1], sc: .8 };
    life('s9k', t, { mouth: t > T('c29') ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.8, 0], L: t > T('c29') ? [60, -60] : [9, -14], hL: 'point', R: [9, -14], seed: 2 });
    life('s9d', t, { mouth: t > T('c29') + .5 ? 'o' : 'worry', brows: t > T('c29') + .5 ? 'up' : 'worry', look: t > T('c28') ? [.8, 0] : [-.8, .2], sweat: t > T('c27') && t < T('c28') ? .6 : 0, R: [9, -14], L: t < T('c27') ? [110, -40] : [9, -14], hL: 'open', seed: 1 });
  }
});

// ================= S10 every month a wedding: JAN…JUN "Shaadi ✓" — KA-CHING! — coins =================
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
const mcard = (m, i) => { const x = 230 + (i % 3) * 310, y = 560 + (i / 3 | 0) * 230; return `<g transform="translate(${x},${y})"><g data-t="c31+${(i * .3).toFixed(1)}" data-k="pop"><rect x="-130" y="-90" width="260" height="180" rx="16" fill="#fff" stroke="#1A1A1A" stroke-width="6"/><rect x="-130" y="-90" width="260" height="60" fill="#D9363E" stroke="#1A1A1A" stroke-width="6"/><text y="-48" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">${m}</text><text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#1F7A4D">Shaadi ✓</text></g></g>`; };
addScene('c30', 'c33', {
  svg: blueDotsBG('s10') + MONTHS.map(mcard).join('') + bust('s10d', DULHA_D_HOME, 540, 1960, 1) + burst(830, 1060, 'c32', 'KA-CHING!', '#F7D23A', 90, 36, 8) +
    [...Array(6)].map((_, i) => `<g id="s10c${i}">${coinSVG(0, 0, 30)}</g>`).join(''),
  html: CAPS_COMIC + tag(540, 300, 'c30', 'Har mahine ek shaadi 💃', '#F7D23A'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1240,
  upd(t) {
    life('s10d', t, { pivot: 0, mouth: 'big', brows: 'up', look: [0, -.5], tilt: Math.sin(t * 6) * 4, seed: 1 });
    for (let i = 0; i < 6; i++) { const t0 = T('c32') + i * .25, k = clamp((t - t0) / .9); tf($(`s10c${i}`), 160 + i * 150, lerp(320, 1300, E.in(k)), 1, k * 220); op($(`s10c${i}`), k > 0 && k < 1 ? 1 : 0); }
  }
});

// ================= S11 the CTA card (white): logo, OUTFIT RENT KARO 👗 · APNA RENT PAR DO 💰, comment box typing LOOK =================
addScene('c33', 'c37', {
  svg: blueDotsBG('s11') + `<rect x="70" y="250" width="940" height="1100" rx="30" fill="#fff" stroke="#1A1A1A" stroke-width="8"/>` +
    `<g transform="translate(540,1080)"><g data-t="c35" data-k="pop">${commentBoxSVG('s11cb', 760)}</g></g>`,
  html: CAPS_COMIC + `<img id="s11wm" style="position:absolute;left:290px;top:300px;width:500px" src="">` +
    tag(540, 730, 'c34', 'OUTFIT RENT KARO 👗', '#F7D23A') + tag(540, 870, 'c35', 'APNA RENT PAR DO 💰', '#F7D23A', '#1A1A1A', '', 2) + tag(540, 1240, 'c36', 'Comment LOOK 👇', '#D9363E', '#fff'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.02], fy: 760, capY: 1350,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { commentType('s11cb', t, T('c36') + .3, 'LOOK', 760, 6); }
});

// ================= S12 tag line: "Dulha koi bhi ho… tareef Karan ki!" =================
addScene('c37', 9999, {
  svg: blueDotsBG('s12') + comicPanel('s12p', 50, 380, 980, 900, '#F9B8CF', bust('s12d', DULHA_D_HOME, 300, 1330, 1.2) + bust('s12k', K, 780, 1330, 1.2)) +
    emo([[580, 640, '😍'], [990, 640, '💖'], [600, 900, '🔥'], [990, 900, '😍']], 'c38') + burst(540, 500, 'c39', 'TAREEF KARAN KI! 😂', '#D9363E', 120, 40, -4, '', '#fff'),
  html: CAPS_COMIC + tag(540, 300, 'c37', 'DULHA KOI BHI HO…', '#fff'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  upd(t) {
    life('s12d', t, { pivot: 0, mouth: t > T('c39') ? 'flat' : 'smile', brows: 'worry', look: [.7, 0], tilt: -4, sweat: t > T('c39') ? .7 : 0, seed: 1 });
    life('s12k', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], tilt: 6, wink: t > T('c39') + .3 && t < T('c39') + .8, seed: 2 });
  }
});

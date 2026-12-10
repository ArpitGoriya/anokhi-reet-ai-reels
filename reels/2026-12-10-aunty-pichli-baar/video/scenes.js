// ===== Har shaadi mein ek hi sawaal: "Ye wala pichli baar bhi pehna tha na?" 🙄 (female voice) =====
// Shreya (SHREYA_H) narrates; Hansa aunty (HANSA_A) with her plate. Four weddings (weddingThemeBG: marigold, pink, blue,
// white) and a "PAKDI GAYI" scoreboard (counterBadgeSVG) in the same top-right spot: 1 → 2 → 0. App = "ek app" / "? ? ?"
// until the reveal.
const SH = SHREYA_H, HA = HANSA_A;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const plate = id => `<g id="${id}">${plateSVG(true)}</g>`;
// the PAKDI GAYI scoreboard, always top right; `${sid}` wrapper is pulsed when the number changes
const BADGE = (sid, at = '-1') => `<g transform="translate(895,505) scale(.82)"><g data-t="${at}" data-k="pop"><g id="${sid}w">${counterBadgeSVG(sid, 'PAKDI GAYI')}</g></g></g>`;
function badgeTo(sid, t, at, from, to) {
  const on = t >= at; counterSet(sid, on ? to[0] : from[0], on ? to[1] : from[1]);
  const k = t - at; tf($(sid + 'w'), 0, 0, k > 0 && k < .35 ? 1 + Math.sin(k / .35 * Math.PI) * .3 : 1);
}
const EMER = { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' };

// ================= S1 Hansa aunty close-up: squinting, finger up, plate in hand — "Ye wala PICHLI baar bhi pehna tha na? 🙄" =================
addScene(0, 'c4', {
  svg: weddingThemeBG('s1', 'marigold') + `<rect width="${W}" height="${H}" fill="#F7E1C6" opacity=".35"/>` + bust('s1a', HA, 560, FLOOR + 210, 1.2) + plate('s1p'),
  html: `<div class="title" style="top:390px;font-size:66px" data-t="-1">Har shaadi mein<br>ek <span class="g">AUNTY</span> 🙄</div>` +
    BUB(540, 600, 'c3', 'Ye wala <b>PICHLI baar</b> bhi pehna tha na? 🙄', 36),
  noWm: true, cam: [1, 1.07], fy: 860, capY: 1420,
  upd(t) {
    const A = life('s1a', t, { pivot: 0, mouth: t > T('c3') ? talkMouth(t, true) : 'flat', brows: 'angry', look: [.2, 0], tilt: t > T('c3') ? -6 : 3, R: [150, -150], hR: 'point', L: [60, -40], hL: 'open', seed: 4 });
    atHand('s1p', 's1a', A.hl, 0, -10, 0, 1.1);
  }
});

// ================= S2 Shreya winks at us; tag chips float — "Aunty ko tag karoge 😂" =================
addScene('c4', 'c6', {
  svg: weddingThemeBG('s2', 'marigold') + `<rect width="${W}" height="${H}" fill="#F7E1C6" opacity=".35"/>` + bust('s2s', SH.blue, 330, FLOOR + 220, 1.1) +
    `<g transform="translate(560,860) scale(1.35)">${commentChipsSVG('s2c', ['@HansaAunty 😂', '@mummy 🙈', '@bua 😅'])}</g>`,
  html: LBL('c4', 'Aunty ko <span class="hl">tag</span> karoge 😂'),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1420,
  upd(t) {
    commentChips('s2c', 3, t, T('c4') + .4, .55, -20, 260);
    life('s2s', t, { pivot: 0, mouth: 'grin', brows: 'up', wink: t > T('c5'), look: [.2, 0], tilt: -6, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S3 SHAADI 1 (yellow marigold): Shreya in the blue lehenga, happy — "Sab theek ✅" =================
addScene('c6', 'c8', {
  svg: weddingThemeBG('s3', 'marigold') + stand('s3s', SH.blue, 480, feet(.86), .86) + sparks([[250, 620], [760, 600]], 'c6+0.2'),
  html: LBL('c6', 'SHAADI 1 💛 · <span class="hl">Blue</span> lehenga') + LBL('c7', 'Sab theek ✅', '', 420, 40),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) { life('s3s', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 4) * 4, L: [150, -150 + Math.sin(t * 8) * 15], R: [150, -150 - Math.sin(t * 8) * 15], hL: 'open', hR: 'open', seed: 1 }); }
});

// ================= S4 SHAADI 2 (pink floral): the same blue lehenga; aunty walks straight up — "Mehta ji ki shaadi mein pehna tha na? 👀" · PAKDI GAYI 1 😩 =================
addScene('c8', 'c13', {
  svg: weddingThemeBG('s4', 'pink') + stand('s4s', SH.blue, 300, feet(.82), .82) + `<g id="s4aw">${stand('s4a', HA, 0, 0, .84)}</g>` + plate('s4p') + BADGE('s4b', 'c9'),
  html: LBL('c8', 'SHAADI 2 🌸 · phir wahi <span class="hl">BLUE</span> 😬', 'c11-0.05') +
    BUB(470, 420, 'c11', 'Ye toh <b>Mehta ji</b> ki shaadi mein<br>pehna tha na? 👀', 34),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const w = P(t, T('c10'), 1.0, E.out); tf($('s4aw'), lerp(1300, 690, w), feet(.84) - (w > 0 && w < 1 ? Math.abs(Math.sin(t * 10)) * 10 : 0), 1);
    const A = life('s4a', t, { mouth: t > T('c11') && t < T('c13') ? talkMouth(t, true) : 'flat', brows: 'angry', look: [-.8, 0], R: t > T('c11') ? [150, -120] : [9, -14], hR: 'point', L: [100, -60], hL: 'open', seed: 4 });
    atHand('s4p', 's4a', A.hl, 0, -10, 0, .8);
    const caught = t > T('c11');
    life('s4s', t, { mouth: caught ? 'o' : 'smile', brows: caught ? 'worry' : 'up', look: [.8, 0], tilt: caught ? 6 : 0, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    badgeTo('s4b', t, T('c12'), [0, '😊'], [1, '😩']);
  }
});

// ================= S5 SHAADI 3 (blue lights): pink saree, relieved; aunty peeks out from behind a pillar — "Ye toh DIWALI mein pehni thi! 🪔" · 2 😭 =================
addScene('c13', 'c16', {
  svg: weddingThemeBG('s5', 'blue') + stand('s5s', SH.pink, 300, feet(.82), .82) + `<g id="s5aw">${stand('s5a', HA, 0, 0, .84)}</g>` + plate('s5p') + pillarSVG(800, '#E9E2D6') + BADGE('s5b'),
  html: LBL('c13', 'SHAADI 3 💙 · <span class="hl">PINK</span> saree 😌', 'c15-0.05') +
    BUB(470, 420, 'c15', 'Ye toh <b>DIWALI</b> mein pehni thi! 🪔', 36),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const pk = P(t, T('c14'), .5, E.out); tf($('s5aw'), lerp(820, 640, pk), feet(.84), 1, -6 * pk * (1 - P(t, T('c15'), .3)));
    const A = life('s5a', t, { mouth: t > T('c15') ? talkMouth(t, true) : 'smile', brows: 'angry', look: [-.8, 0], R: t > T('c15') ? [150, -120] : [9, -14], hR: 'point', L: [100, -60], hL: 'open', seed: 4 });
    atHand('s5p', 's5a', A.hl, 0, -10, 0, .8);
    const caught = t > T('c15') + .2;
    life('s5s', t, { mouth: caught ? 'o' : 'smile', brows: caught ? 'worry' : 'up', closed: !caught && t < T('c14'), look: [.8, 0], tilt: caught ? 8 : -3, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    badgeTo('s5b', t, T('c15') + .8, [1, '😩'], [2, '😭']);
  }
});

// ================= S6 home: she opens the almari — every outfit tagged "Aunty ne dekha ✓" — facepalm 🤦‍♀️ =================
const S6T = [[600, 690], [790, 740], [610, 880], [800, 930], [700, 1060]];
addScene('c16', 'c18', {
  svg: girlsBedroomBG('s6', { noBed: true }) + almirahSVG('s6al', 700, FLOOR, 1.1) + S6T.map(([x, y], i) => `<g id="s6t${i}" opacity="0" transform="translate(${x},${y}) scale(.72)">${seenTagSVG()}</g>`).join('') +
    stand('s6s', SH.home, 250, feet(.82), .82),
  html: LBL('c16', 'Ghar aake <span class="hl">almari</span> kholi… 🚪', 'c17-0.05') + LBL('c17', 'Sab <span class="hl">AUNTY</span> ne dekh liye 🤦‍♀️'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  init() { const r = almirahOutfitsInside('s6al'); if (typeof r === 'string') $('s6al-inside').innerHTML = r; },
  upd(t) {
    const o = P(t, T('c16') + .3, .5, E.out); tf($('s6al-dL'), 0, 0, lerp(1, .13, o), 0, -150, 0, 1); tf($('s6al-dR'), 0, 0, lerp(1, .13, o), 0, 150, 0, 1);
    S6T.forEach((_, i) => { const k = P(t, T('c17') - .3 + i * .22, .2, E.out); op($(`s6t${i}`), k); });
    const palm = t > T('c17') + .6;
    life('s6s', t, { mouth: palm ? 'flat' : 'smile', brows: palm ? 'worry' : 'up', closed: palm, look: [.8, 0], tilt: palm ? 10 : 0, R: palm ? [40, -178] : [150, -60], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S7 the question: "Aapke ghar mein aisi aunty hai? 👇" · "Har function mein 😭" "2-3 hain 🙈" "Main hi hoon 😂" =================
addScene('c18', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3F0"/>` + rosettes('s7r', 540, 860, .16, '#C9A6E4') + bust('s7a', HA, 790, FLOOR + 300, 1.0) + plate('s7p') +
    `<g transform="translate(360,820) scale(1.4)">${commentChipsSVG('s7c', ['Har function mein 😭', '2-3 hain 🙈', 'Main hi hoon 😂'])}</g>`,
  html: LBL('c18', 'Aapke ghar mein <span class="hl">aisi aunty</span> hai? 👇', '', 320, 40),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) {
    tf($('s7r'), 540, 860, 1, t * 6); commentChips('s7c', 3, t, T('c18') + .3, .5, -180, 300);
    const A = life('s7a', t, { pivot: 0, mouth: 'flat', brows: 'angry', look: [-.5, 0], tilt: Math.sin(t * 2) * 4, L: [100, -60], hL: 'open', R: CLASP, hR: 'open', seed: 4 });
    atHand('s7p', 's7a', A.hl, 0, -10, 0, 1);
  }
});

// ================= S8 the app ("? ? ?"): 🎉 Wedding → emerald lehenga → Rent → Booked ✓ — "Shaadi 4 ki taiyari 😎" =================
addScene('c20', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F2EA"/>` + rosettes('s8r', 540, 900, .14, C.emerald) + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s8ph', 0, 0, 560, 1000, arPickScreen('s8a', { mystery: true, chips: ['🎉 Wedding', 'Lehenga', 'Size'], pick: 2 }))}</g>`,
  html: LBL('c20', 'Shaadi 4 ke liye… 📲', 'c22-0.05') + LBL('c22', 'Shaadi 4 ki <span class="hl">taiyari</span> 😎'),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6);
    chipOnAR('s8a', 0, P(t, T('c20') + .3, .15)); [0, 1, 2, 3].forEach(i => op($(`s8a-r${i}`), P(t, T('c21') - .2, .2)));
    op($('s8a-sel'), P(t, T('c21') + .4, .2)); op($('s8a-bk'), P(t, T('c22') + .5, .25));
  }
});

// ================= S9 SHAADI 4 (white-gold chandelier): her entry in emerald; aunty puts her plate down, cracks her knuckles — "Aunty READY 🥊" =================
addScene('c23', 'c25', {
  svg: weddingThemeBG('s9', 'white') + `<g id="s9sw">${stand('s9s', SH.emerald, 0, 0, .82)}</g>` + stand('s9a', HA, 760, feet(.84), .84) + plate('s9p') +
    `<g id="s9k" opacity="0"><text font-size="70" text-anchor="middle">💥</text></g>` + BADGE('s9b') + sparks([[200, 560], [420, 520]], 'c23+0.4'),
  html: LBL('c23', 'SHAADI 4 ✨ · <span class="hl">Emerald</span>', 'c24-0.05') + LBL('c24', 'Aunty <span class="hl">READY</span> 🥊'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  init() { counterSet('s9b', 2, '😭'); },
  upd(t) {
    const w = P(t, T('c23'), 1.0, E.out); tf($('s9sw'), lerp(-200, 300, w), feet(.82) - (w < 1 ? Math.abs(Math.sin(t * 9)) * 8 : 0), 1);
    life('s9s', t, { mouth: 'grin', brows: 'up', look: [.6, 0], tilt: -3, L: [9, -14], R: [150, -40], hR: 'open', seed: 1 });
    const ready = t > T('c24');
    const A = life('s9a', t, { mouth: ready ? 'flat' : 'o', brows: 'angry', look: [-.8, 0], L: ready ? CLASP : [100, -60], R: ready ? CLASP : [9, -14], hL: ready ? 'fist' : 'open', hR: ready ? 'fist' : 'open', seed: 4 });
    if (!ready) atHand('s9p', 's9a', A.hl, 0, -10, 0, .8); else tf($('s9p'), 960, FLOOR - 10, .8);
    const p = toScene('s9a', A.hr); const ck = ((t - T('c24') - .3) % .6) / .6; op($('s9k'), ready && t > T('c24') + .3 && ck < .3 ? 1 : 0); tf($('s9k'), p[0] - 40, p[1] - 30, .9 + ck);
  }
});

// ================= S10 she scans her head to toe; mouth opens… closes… — PAKDI GAYI 0 😎 =================
addScene('c25', 'c27', {
  svg: weddingThemeBG('s10', 'white') + stand('s10s', SH.emerald, 330, feet(.86), .86) + `<g id="s10aw">${stand('s10a', HA, 0, 0, .86)}</g>` + BADGE('s10b'),
  html: LBL('c25', 'Upar se <span class="hl">neeche</span> tak… 👀', 'c26-0.05') + LBL('c26', 'Kuch bol hi nahi paayi 😶'),
  noWm: true, cam: [1, 1.08], fy: 780, capY: 1420,
  upd(t) {
    tf($('s10aw'), lerp(820, 660, P(t, T('c25'), .6, E.out)), feet(.86), 1);
    const scan = Math.sin((t - T('c25')) * 5);
    life('s10a', t, { mouth: t > T('c26') ? (Math.floor((t - T('c26')) * 3) % 2 ? 'o' : 'flat') : 'flat', brows: t > T('c26') ? 'worry' : 'angry', look: [-.7, t < T('c26') ? scan * .9 : 0], tilt: t < T('c26') ? scan * 4 : 0, L: CLASP, R: CLASP, hL: 'fist', hR: 'fist', seed: 4 });
    life('s10s', t, { mouth: 'smile', brows: 'up', look: [.8, 0], tilt: -4, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    badgeTo('s10b', t, T('c26') + .6, [2, '😭'], [0, '😎']);
  }
});

// ================= S11 aunty, defeated — "Achha hai… naya liya? 😐" · Shreya — "Har baar NAYA, aunty 😌" =================
addScene('c27', 'c31', {
  svg: weddingThemeBG('s11', 'white') + stand('s11s', SH.emerald, 330, feet(.86), .86) + stand('s11a', HA, 680, feet(.86), .86) + plate('s11p') + BADGE('s11b'),
  html: BUB(450, 330, 'c28', 'Achha hai… <b>naya liya?</b> 😐', 38, 'c30-0.05') + `<div class="pill gold" style="left:450px;top:330px;font-size:40px" data-t="c30">Har baar <b>NAYA</b>, aunty 😌</div>`,
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  init() { counterSet('s11b', 0, '😎'); },
  upd(t) {
    const A = life('s11a', t, { mouth: t > T('c28') && t < T('c29') ? talkMouth(t, true) : 'flat', brows: 'worry', look: [-.8, .2], tilt: -5, R: [100, -60], hR: 'open', L: [9, -14], seed: 4 });
    atHand('s11p', 's11a', A.hr, 0, -10, 0, .8);
    life('s11s', t, { mouth: t > T('c30') ? talkMouth(t, t < T('c31')) : 'smile', brows: 'up', closed: t > T('c30') + .9, look: [.8, 0], tilt: -5, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c31', 'c33', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12ph', 0, 0, 560, 1000, arPickScreen('s12a', { mystery: true, chips: ['🎉 Wedding', 'Lehenga', 'Size'], pick: 2 }))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c32') + flash('s12fl'),
  html: LBL('c31', 'Woh <span class="hl">app</span>? 🤔', 'c32-0.05') + `<div class="title" style="top:320px;font-size:88px" data-t="c32">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { chipOnAR('s12a', 0, 1); [0, 1, 2, 3].forEach(i => op($(`s12a-r${i}`), 1)); op($('s12a-sel'), 1); op($('s12a-bk'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c32'), .3));
    const f = t - T('c32'); op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Shreya in emerald and Hansa aunty, full body; comment box types OUTFIT; logo =================
addScene('c33', 9999, {
  svg: weddingThemeBG('s13', 'white') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` + stand('s13s', SH.emerald, 380, feet(.8), .8) + stand('s13a', HA, 720, feet(.8), .8) + plate('s13p') +
    sparks([[200, 760], [540, 690], [900, 760]], 'c33+0.2') + `<g transform="translate(540,440)"><g data-t="c34" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c33', 'Har shaadi mein <span class="hl">NAYA</span> outfit 👗', 'c34-0.05', 300) + LBL('c34', 'Comment <span class="hl">OUTFIT</span> 👇', '', 300) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s13s', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c33')), hR: 'open', L: [9, -14], seed: 1 });
    const A = life('s13a', t, { mouth: 'smile', brows: 'up', look: [-.3, 0], wink: t > T('c34'), R: [100, -60], hR: 'open', L: [150, -30], hL: 'thumb', seed: 4 });
    atHand('s13p', 's13a', A.hr, 0, -10, 0, .8);
    commentType('s13cb', t, T('c34') + .2, 'OUTFIT', 700, 7);
  }
});

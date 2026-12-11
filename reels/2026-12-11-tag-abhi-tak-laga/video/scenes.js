// ===== Ek lehenge ka TAG abhi tak laga hai 😅 (female voice) =====
// Shruti (SHRUTI_T .home lavender suit / .sangeet teal lehenga) narrates; Didi the bride (DIDI_T); the first renter
// (RENTER_T). The backup lehenga is peach-gold (PEACH_LEH_T) with a tag that says "NEW" (no price, brand).
// App = "ek app" / "? ? ?" until the reveal. New: taggedLehengaSVG + tagSwing, garmentBagSVG.
const SH = SHRUTI_T, RT = RENTER_T;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const openAl = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); };
const LISTING = id => listScreen(id, PEACH_LEH_T, ['Peach Gold', 'Lehenga']);

// ================= S1 close-up: the tag swinging on the peach lehenga in the almari — "Tag ABHI TAK laga hai 😅🏷️" =================
addScene(0, 'c3', {
  svg: homeBG('s1', { noShelf: true, noClock: true, noWindow: true }) + almirahSVG('s1al', 540, FLOOR + 380, 1.9),
  html: `<div class="title" style="top:400px;font-size:76px" data-t="-1">Tag <span class="g">ABHI TAK</span><br>laga hai 😅🏷️</div>`,
  noWm: true, cam: [1, 1.08], fy: 900, capY: 1420,
  init() { $('s1al-inside').innerHTML = `<g transform="translate(-20,-470)">${taggedLehengaSVG('s1tl', PEACH_LEH_T, .8)}</g>`; },
  upd(t) { openAl('s1al', P(t, .1, .5, E.out)); tagSwing('s1tl', t, 14); }
});

// ================= S2 Shruti grinning — "Kahaani sunke hans padoge 😂" =================
addScene('c3', 'c5', {
  svg: homeBG('s2') + bust('s2s', SH.home, 540, FLOOR + 200, 1.15),
  html: LBL('c3', 'Kahaani sunke <span class="hl">hans padoge</span> 😂'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  upd(t) { life('s2s', t, { pivot: 0, mouth: 'grin', brows: 'up', closed: t > T('c4') && t < T('c4') + .8, wink: t > T('c4') + .8, look: [0, 0], tilt: -5, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 1 }); }
});

// ================= S3 flashback (full colour) at a shop: two lehengas — "Pehenne ke liye ✓" / "JUST IN CASE 🤷‍♀️" =================
addScene('c5', 'c10', {
  svg: boutiqueBG('s3', 'Lehenga House') + stand('s3s', SH.home, 540, feet(.86), .86) +
    `<g id="s3a">${lehengaHangerSVG('', TEAL_LEH_T, .62)}</g><g id="s3b">${taggedLehengaSVG('s3bt', PEACH_LEH_T, .62)}</g>` + EMO('s3q', 760, 640, '🤔', 80) + flashbackFrameSVG(),
  html: LBL('c5', '⏪ <span class="hl">Didi ki sangeet</span>', 'c9-0.05') + BUB(250, 560, 'c7', 'Pehenne ke liye ✓', 34) + BUB(830, 560, 'c8', 'JUST IN CASE 🤷‍♀️', 34) +
    LBL('c9', 'Agar pasand <span class="hl">nahi</span> aaya toh? 🤔'),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  upd(t) {
    const up = P(t, T('c6'), .5, E.out);
    const K = life('s3s', t, { mouth: t > T('c9') ? 'o' : 'grin', brows: 'up', look: [t > T('c8') ? .6 : -.6, 0], tilt: t > T('c9') ? 6 : 0, L: [lerp(30, 120, up), lerp(-20, -90, up)], R: [lerp(30, 120, up), lerp(-20, -90, up)], hL: 'fist', hR: 'fist', seed: 1 });
    atHand('s3a', 's3s', K.hl, 0, 70, 0, 1); atHand('s3b', 's3s', K.hr, 0, 70, 0, 1); tagSwing('s3bt', t, 10);
    popIn('s3q', t, T('c9') + .3);
  }
});

// ================= S4 the sangeet: Shruti in the teal lehenga dances with Didi — "Pehla pasand aa gaya ✓" =================
addScene('c10', 'c11', {
  svg: sangeetStageBG('s4') + stand('s4d', DIDI_T, 360, feet(.8), .8) + stand('s4s', SH.sangeet, 720, feet(.8), .8) + sparks([[540, 620], [200, 700], [900, 700]], 'c10+0.2') + flashbackFrameSVG(),
  html: LBL('c10', 'Pehla <span class="hl">pasand aa gaya</span> ✓💃'),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  upd(t) {
    stageSway('s4', t);
    life('s4d', t, { mouth: 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 4) * 5, L: [150, -150 + Math.sin(t * 7) * 12], R: [150, -150 - Math.sin(t * 7) * 12], hL: 'open', hR: 'open', seed: 3 });
    life('s4s', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], tilt: -Math.sin(t * 4) * 5, L: [150, -150 - Math.sin(t * 7) * 12], R: [150, -150 + Math.sin(t * 7) * 12], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S5 home: the second one still in its garment bag — "Doosra? Kabhi bahar nahi nikla 😂" =================
addScene('c11', 'c12', {
  svg: homeBG('s5', { noShelf: true }) + almirahSVG('s5al', 330, FLOOR, 1.05) + `<g transform="translate(330,${FLOOR - 640})"><path d="M-120,0 H120" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/></g>` +
    `<g transform="translate(760,${FLOOR - 600})"><g id="s5bag">${garmentBagSVG(PEACH_LEH_T)}</g></g>` + `<path d="M640,${FLOOR - 610} H880" stroke="${C.woodDark}" stroke-width="12" stroke-linecap="round"/>` + EMO('s5z', 900, 700, '💤', 80) + flashbackFrameSVG(),
  html: LBL('c11', 'Doosra? Kabhi <span class="hl">bahar nahi</span> nikla 😂'),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1420,
  upd(t) { tf($('s5bag'), 0, 0, 1, Math.sin(t * 1.5) * 2); popIn('s5z', t, T('c11') + .6, 1 + .06 * Math.sin(t * 3)); }
});

// ================= S6 the almari: the peach lehenga with its tag; "Return: EXPIRED ❌" =================
addScene('c12', 'c15', {
  svg: homeBG('s6', { noShelf: true, noClock: true }) + almirahSVG('s6al', 540, FLOOR, 1.35),
  html: LBL('c12', 'Bade shauk se liya… <span class="hl">tag ke saath</span> 🏷️', 'c14-0.05', 320, 40) +
    `<div class="pill" style="left:540px;top:320px;font-size:48px;background:#C0262D;color:#fff" data-t="c14">Return: <b>EXPIRED</b> ❌</div>`,
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1420,
  init() { $('s6al-inside').innerHTML = `<g transform="translate(-20,-400)">${taggedLehengaSVG('s6tl', PEACH_LEH_T, .72)}</g>`; },
  upd(t) { openAl('s6al', P(t, T('c12') + .1, .5, E.out)); tagSwing('s6tl', t, 10); }
});

// ================= S7 the app ("? ? ?"): Photo → Size → Rent → Ready ✓ · "Condition: New with tags ✓" =================
addScene('c15', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#EEE6FA"/>` + rosettes('s7r', 540, 900, .14, '#C9B8EC') + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s7ph', 0, 0, 560, 1000, LISTING('s7l'))}</g>`,
  html: LBL('c15', '<span class="hl">Ek app</span> pe list kiya 📲', 'c16-0.05') + LBL('c16', 'Condition: <span class="hl">New with tags</span> ✓ 🏷️', '', 320, 40),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s7l-s${i}`), P(t, T('c15') + .3 + i * .3, .15)));
    op($('s7l-card'), P(t, T('c16'), .25));
  }
});

// ================= S8 🔔 booking; the renter opens the lehenga, eyes wide — "Didi, ye toh BILKUL naya hai! 😍" =================
addScene('c17', 'c20', {
  svg: homeBG('s8', { noShelf: true }) + stand('s8r', RT.home, 700, feet(.84), .84) + `<g id="s8l">${taggedLehengaSVG('s8tl', PEACH_LEH_T, .55)}</g>` +
    `<g transform="translate(540,560)"><g id="s8n" opacity="0">${notifSVG('Booking 🔔', 'Peach Gold Lehenga · Booked ✓', 680)}</g></g>` + sparks([[420, 860], [560, 760], [360, 1060]], 'c19'),
  html: BUB(540, 400, 'c19', 'Didi, ye toh <b>BILKUL naya</b> hai! 😍', 40),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  upd(t) {
    popIn('s8n', t, T('c17') + .1); if (t > T('c18') + .4) op($('s8n'), 0);
    const wow = t > T('c18') + .5;
    const K = life('s8r', t, { mouth: wow ? (t > T('c19') ? talkMouth(t, true) : 'o') : 'smile', brows: 'up', look: [-.8, -.2], tilt: wow ? -6 : 0, R: [130, -110], hR: 'fist', L: wow ? [40, -178] : CLASP, hL: 'open', seed: 6 });
    atHand('s8l', 's8r', K.hr, -10, 60, 0, 1); tagSwing('s8tl', t, 12);
  }
});

// ================= S9 Shruti laughing — "Haan… maine bhi nahi pehna tha 😂" → "Tag wala lehenga… ab KAAM pe 😎" =================
addScene('c20', 'c22', {
  svg: homeBG('s9') + bust('s9s', SH.home, 540, FLOOR + 200, 1.12) + EMO('s9x', 800, 720, '😂', 84),
  html: BUB(540, 400, 'c20', 'Haan… maine bhi <b>nahi pehna</b> tha 😂', 40, 'c21+0.9') + LBL('c21+0.9', 'Tag wala lehenga… ab <span class="hl">KAAM</span> pe 😎'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    life('s9s', t, { pivot: 0, mouth: 'grin', brows: 'up', closed: t < T('c21') + .9, look: [0, 0], tilt: Math.sin(t * 8) * 4 + 4, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    popIn('s9x', t, T('c20') + .4);
  }
});

// ================= S10 "Aapki almari mein 'just in case' outfit hai? 👇" — comments float up =================
addScene('c22', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="#EEE6FA"/>` + rosettes('s10r', 540, 900, .14, '#C9B8EC') + bust('s10s', SH.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s10c', ['2-3 hain 🙈', 'Tag wale bhi 😂', 'Haan 😭', 'Poori almari 🤣'])}</g>`,
  html: LBL('c22', "Aapki almari mein <span class=\"hl\">'just in case'</span> outfit hai? 👇", '', 320, 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); commentChips('s10c', 4, t, T('c22') + .3, .55, -40, 1100);
    life('s10s', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c24', 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11ph', 0, 0, 560, 1000, LISTING('s11l'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c24+0.9') + flash('s11fl'),
  html: LBL('c24', 'Woh <span class="hl">app</span>? 🤔', 'c24+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c24+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11l-s${i}`), 1)); op($('s11l-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11l-real'), P(t, T('c24') + .9, .3));
    const f = t - T('c24') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Shruti and the renter in the peach lehenga, full body; comment box types RENT; logo =================
addScene('c25', 9999, {
  svg: homeBG('s12', { noShelf: true, noClock: true }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s12s', SH.home, 380, feet(.78), .78) + stand('s12r', RT.peach, 710, feet(.78), .78) +
    sparks([[160, 720], [930, 720]], 'c25+0.2') + `<g transform="translate(540,450)"><g data-t="c25+0.5" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c25', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c26-0.05', 300, 40) + LBL('c26', 'Comment <span class="hl">RENT</span> 👇', '', 300) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s12s', t, { mouth: 'grin', brows: 'up', look: [.2, 0], L: WAVE(t, T('c25')), hL: 'open', R: [9, -14], seed: 1 });
    life('s12r', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], wink: t > T('c26'), R: [150, -40], hR: 'thumb', L: [9, -14], seed: 6 });
    commentType('s12cb', t, T('c26') + .1, 'RENT', 700, 7);
  }
});

// ===== REPOST: Photographer: "Ye lehenga main CHAUTHI baar…" (lavender wall + white-pink flower arch + gold carpet, sky-blue home with string lights; two voices) =====
// Recoloured looks for this reel only: Pooja's dusty pink lehenga + gold dupatta, lavender kurti; the photographer in a navy cap + maroon shirt.
const PINK_LEH = { c: '#D99BA6', d: '#BC7B87', dupatta: '#E8C25E' };
const PL_ = dress(POOJA_BASE, { top: PINK_LEH.c, topD: PINK_LEH.d, pallu: PINK_LEH.dupatta, border: C.gold, embroidery: true, necklace: true, skirt: { c: PINK_LEH.c, d: PINK_LEH.d, b: C.gold, w: 195, pattern: 'border', pc: '#E8C25E' } });
const PS = dress(POOJA_BASE, { top: '#B9A2DB', topD: '#9C84C2', pallu: '#E6DBF4', border: C.gold, pants: { c: '#E6DBF4', d: '#CFC0E6', hem: 150 } });
const PH = Object.assign({}, PHOTOG_CAP, { cap: '#1F3260', top: '#7A1F2B', topD: '#5E1520' });
const BRIDES_P = BRIDES_T.map(b => Object.assign({}, PL_, { hairStyle: b.hairStyle, skin: b.skin, skin2: b.skin2, sindoor: true, necklace: true }));
const ARCH = { wall: '#ECE3F6', low: '#DDD0EF', arch: '#FBF7F4', flowers: ['#F4A6C0', '#FFFFFF'], carpet: '#D9A93E', floor: '#CDBADF', lights: 150 };
// Open loops: "aisa kyun… end mein" and "asli twist". App name only at the end; phone cards show "? ? ?".
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const cream = id => homeBG(id, { noClock: true, noShelf: true, noWindow: true }).replace(`fill="${C.wall}"`, 'fill="#D6ECF8"').replace(`fill="${C.wallLow}"`, 'fill="#BDDCEF"').replace('stroke="#E2CBA6"', 'stroke="#A9CBE0"') + fairyLightsSVG(240);
const greenBtn = (txt, at, y = 310, fill = C.emerald) => `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-210" y="-56" width="420" height="112" rx="56" fill="${fill}" stroke="${OL}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">${txt}</text></g></g>`;
const listCard = (at, y = 310) => `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-130)">${lehengaHangerSVG('', PINK_LEH, .62)}</g>` +
  `<text y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">Pink Lehenga</text>` + greenBtn('Rent par ✓', at, y);

// ================= S1-S2 hook at the arch: the photographer lowers his camera, shocked, points at Pooja — "CHAUTHI baar?!" =================
addScene(0, 'c7', {
  svg: archStageBG('s1', ARCH) + `<circle cx="320" cy="800" r="340" fill="url(#glow)" opacity=".7"/>` + stand('s1p', PL_, 330, feet(.8), .8) + stand('s1h', PH, 790, feet(.8), .8) +
    `<g id="s1cam">${cameraSVG()}</g>` + sparks([[200, 560], [460, 540]], '0.3'),
  html: `<div class="title" style="top:330px;font-size:64px;-webkit-text-stroke-color:#4a0002" data-t="-1" data-out="c5">Ye lehenga… <span class="g">CHAUTHI</span> baar?! 📸😳</div>` +
    pillH(540, 340, 'c5', 'Kyun? <span class="hl">End mein twist hai</span> 👀', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const down = clamp((t - .4) / .5), talk = t > T('c3') && t < T('c5'), us = t > T('c5');
    const H_ = life('s1h', t, { mouth: talk ? talkMouth(t, true) : (down > .5 ? 'shock' : 'flat'), brows: 'up', look: [-.9, 0], R: [lerp(150, 60, down), lerp(-170, -40, down)], hR: 'fist',
      L: down > .5 ? [150, -40] : [150, -170], hL: down > .5 ? 'point' : 'fist', seed: 3 });
    atHand('s1cam', 's1h', H_.hr, -20, -10, 0, .8);
    life('s1p', t, { mouth: us ? talkMouth(t, true) : (t > T('c3') ? 'o' : 'smile'), brows: us ? 'worry' : 'up', look: us ? [0, 0] : [.9, 0], R: us ? THINK : [9, -14], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S3 flashback (sky-blue, string lights): last year — engagement lehenga — 📸 1 baar =================
addScene('c7', 'c10', {
  svg: cream('s3') + `<circle cx="540" cy="780" r="380" fill="url(#glow)" opacity=".7"/>` + stand('s3p', PL_, 520, feet(.84), .84) +
    `<g transform="translate(830,600)"><g data-t="c8" data-swing="9">${priceTagSVG('s3tag', 'Engagement 💍', 0, 0, { fs: 34 })}</g></g>` +
    `<g transform="translate(250,560)"><g data-t="c9+0.1" data-k="pop" data-out="c9+0.7">${flashSVG(90)}</g></g>` + flash('s3fl') + flashbackFrameSVG(),
  html: pillH(540, 330, 'c7', '⏪ <span class="hl">Pichle saal…</span> engagement 💍', 'gold') + pillH(540, 1200, 'c9+0.4', '📸 1 baar ✓', 'green'),
  noWm: true, cam: [1.05, 1], fy: 800,
  upd(t) {
    const pose = t > T('c9');
    life('s3p', t, { mouth: pose ? 'grin' : 'smile', brows: 'up', look: pose ? [-.7, 0] : [0, 0], tilt: pose ? -5 : 0, R: pose ? [150, -30] : [9, -14], hR: 'two', L: [9, -14], seed: 1 });
    const fl = t - T('c9') - .1; op($('s3fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .7 : 0);
  }
});

// ================= S4 "…aur lehenga almari mein" — Pooja hangs it in, the doors shut — "Almari mein… 📦" =================
addScene('c10', 'c12', {
  svg: cream('s4') + almirahSVG('s4a', 300, FLOOR + 20, 1.15) + stand('s4p', PS, 760, feet(.8), .8) + `<g id="s4l">${lehengaHangerSVG('', PINK_LEH, .62)}</g>`,
  html: pillH(300, 470, 'c11', 'Almari mein… 🔒', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const k = P(t, T('c10') + .2, .7, E.io), shut = P(t, T('c11') + .2, .4, E.io);
    tf($('s4a-dL'), 0, 0, lerp(.13, 1, shut), 0, -150, 0, 1); tf($('s4a-dR'), 0, 0, lerp(.13, 1, shut), 0, 150, 0, 1);
    const A = life('s4p', t, { mouth: 'flat', brows: 'worry', look: [-.8, 0], R: [9, -14], L: [120, -60], hL: 'fist', seed: 1 });
    const p = toScene('s4p', A.hl); tf($('s4l'), lerp(p[0] - 40, 300, k), lerp(p[1] + 120, 650, k), lerp(1, .8, k)); op($('s4l'), 1 - P(t, T('c11') + .3, .3));
  }
});

// ================= S5 the idea: 💡 "Kyun na ise rent par de doon?" — a photo — phone card "Pink Lehenga · Rent par ✓" =================
addScene('c12', 'c16', {
  svg: cream('s5') + `<g transform="translate(220,560)">${lehengaHangerSVG('', PINK_LEH, .66)}</g>` + stand('s5p', PS, 330, feet(.76), .76) + `<g id="s5ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(330,330)"><g data-t="c12+0.2" data-k="pop" data-bob="6" data-out="c14">${bulbSVG(55)}</g></g>` +
    `<g transform="translate(220,600)"><g data-t="c14+0.1" data-k="pop" data-out="c14+0.6">${flashSVG(90)}</g></g>` +
    `<g transform="translate(770,820) scale(.66)"><g data-t="c15-0.1" data-k="pop">${phoneSVG('s5pp', 0, 0, 560, 1000, listCard('c15+0.3'))}</g></g>`,
  html: bub(700, 460, 520, 'c12+0.3', 'c14-0.05', '"Kyun na ise <span class="hl">rent par</span> de doon?" 💡', 38),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    const shoot = t > T('c14') - .2;
    const B = life('s5p', t, { mouth: shoot ? 'smile' : talkMouth(t, true), brows: 'up', look: shoot ? [-.6, -.2] : [.5, -.4], R: shoot ? [60, -170] : THINK, hR: shoot ? 'fist' : 'point', L: [9, -14], seed: 1 });
    atHand('s5ph', 's5p', B.hr, 0, -50, 0); op($('s5ph'), shoot ? 1 : 0);
  }
});

// ================= S6 "Lekin asli twist toh ab aaya" =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s6r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c16+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c16">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 860, 1, t * 8); }
});

// ================= S7 the photographer's camera: 3 weddings, 3 brides, the same teal lehenga — Shaadi 1 · 2 · 3 =================
const SH_BG = ['#F7D9A8', '#F4B9C8', '#CFE6EE'];
const bridePhoto = i => `<rect x="-200" y="-150" width="400" height="300" fill="${SH_BG[i]}"/>` + `<g transform="translate(-200,-150) scale(.37)">${toranSVG(W, 0)}</g>` +
  bust('s7b' + i, BRIDES_P[i], 0, 175, .5) + `<rect x="-190" y="96" width="150" height="44" rx="22" fill="${C.red}"/><text x="-115" y="127" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">Shaadi ${i + 1}</text>`;
const SHOTS = ['c19', 'c20', 'c21'];
addScene('c18', 'c22', {
  svg: archStageBG('s7', ARCH) + `<rect width="${W}" height="${H}" fill="#2A1A14" opacity=".25"/>` + stand('s7h', PH, 900, feet(.74), .74) + stand('s7p', PL_, 170, feet(.74), .74) +
    `<g transform="translate(540,780)"><g data-t="c18+0.2" data-k="pop">${dslrBackSVG('s7d', [0, 1, 2].map(bridePhoto), 520)}</g></g>`,
  html: SHOTS.map((a, i) => pillH(540, 340, a, `<span class="hl">Shaadi ${i + 1}</span> · pink lehenga ${i + 1}/3`, 'gold', i < 2 ? `${SHOTS[i + 1]}-0.05` : '')).join('') +
    pillH(540, 1200, 'c21+0.3', 'Teeno ne <span class="hl">MERA</span> lehenga pehna! 😳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) {
    let cur = -1; SHOTS.forEach((a, i) => { if (t >= T(a)) cur = i; });
    dslrShow('s7d', 3, cur, cur >= 0 ? (t - T(SHOTS[cur])) / .35 : 1);
    [0, 1, 2].forEach(i => life('s7b' + i, t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], seed: 5 + i }));
    life('s7h', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [150, -60], hR: 'open', L: [9, -14], seed: 3 });
    life('s7p', t, { mouth: cur >= 2 ? 'shock' : 'o', brows: 'up', look: [.9, 0], sweat: cur >= 2 ? .6 : 0, R: cur >= 2 ? THINK : [9, -14], hR: 'open', L: cur >= 2 ? THINK : [9, -14], hL: 'open', seed: 1 });
  }
});

// ================= S8 Pooja's phone: 3 notifications stack — "🔔 Booking ✓ Pink Lehenga" — 😳 → 😎 =================
const NOTE_AT = ['c22+0.5', 'c22+0.9', 'c23'];
addScene('c22', 'c24', {
  svg: archStageBG('s8', ARCH) + stand('s8p', PL_, 260, feet(.8), .8) +
    NOTE_AT.map((a, i) => `<g transform="translate(720,${560 + i * 140})"><g data-t="${a}" data-k="pop">${notifSVG('🔔 Booking ✓', 'Pink Lehenga · Shaadi ' + (i + 1), 540)}</g></g>`).join('') + sparks([[200, 900], [880, 900]], 'c23+0.4'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1420,
  upd(t) {
    const cool = t > T('c23') + .3;
    life('s8p', t, { R: [60, -110], hR: 'fist', L: [9, -14], mouth: cool ? 'grin' : 'shock', brows: 'up', look: cool ? [0, 0] : [.8, -.4], wink: cool && t > T('c23') + .8, tilt: cool ? 6 : 0, seed: 1 });
  }
});

// ================= S9 "Is season: 3 bookings ✓ · Kamaai shuru 💰" — the coin jar fills =================
addScene('c24', 'c26', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3DA"/><circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` +
    [0, 1, 2].map(i => `<g transform="translate(${260 + i * 280},640)"><g data-t="c24+${(i * .3).toFixed(1)}" data-k="pop"><g transform="scale(1.7)">${bookedTagSVG(26)}</g></g></g>`).join('') +
    `<g transform="translate(540,1000) scale(1.2)">${coinJarSVG('s9j', 12)}</g>`,
  html: `<div class="pill maroon" style="left:540px;top:400px;font-size:44px" data-t="c24">Is season: <span class="hl">3 bookings ✓</span></div>` + pillH(540, 1330, 'c25', 'Kamaai <span class="hl">shuru</span> 💰', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1440,
  upd(t) { jarFill('s9j', 12, t, T('c25'), 1.2); }
});

// ================= S10 the photographer, hands folded: "Didi, meri behen ki shaadi hai… ye book ho sakta hai? 🙏" =================
addScene('c26', 'c29', {
  svg: archStageBG('s10', ARCH) + `<circle cx="700" cy="800" r="340" fill="url(#glow)" opacity=".6"/>` + stand('s10p', PL_, 280, feet(.8), .8) + stand('s10h', PH, 740, feet(.82), .82) + `<g id="s10cam">${cameraSVG()}</g>`,
  html: bub(560, 420, 820, 'c27', '', '"<span class="hl">Didi,</span> meri behen ki shaadi hai… ye <span class="hl">book</span> ho sakta hai?" 🙏', 38),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const ask = t > T('c27');
    const H_ = life('s10h', t, { mouth: ask ? talkMouth(t, true) : 'smile', brows: ask ? 'worry' : 'up', look: [-.8, 0], R: ask ? CLASP : [9, -14], L: ask ? CLASP : [9, -14], hR: 'open', hL: 'open', tilt: ask ? -4 : 0, seed: 3 });
    atHand('s10cam', 's10h', [30, 120], 0, 0, 0, .6);
    life('s10p', t, { mouth: ask ? 'o' : 'smile', brows: 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 1 });
  }
});

// ================= S11 "Photographer bhi CUSTOMER 😂" — Pooja laughs; the drawn listing card (no price) =================
addScene('c29', 'c30', {
  svg: archStageBG('s11', ARCH) + stand('s11p', PL_, 260, feet(.8), .8) + stand('s11h', PH, 820, feet(.74), .74) +
    `<g transform="translate(540,900) scale(.4)"><g data-t="c29" data-k="pop">${phoneSVG('s11ph', 0, 0, 560, 1000, listCard('-1'))}</g></g>` + sparks([[540, 520], [180, 600]], 'c29+0.3'),
  html: `<div class="title" style="top:380px;font-size:76px;-webkit-text-stroke-color:#4a0002" data-t="c29">Photographer bhi <span class="g">CUSTOMER</span> 😂</div>`,
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    life('s11p', t, { mouth: 'big', brows: 'up', closed: Math.floor(t * 2.5) % 3 === 0, look: [.6, 0], tilt: Math.sin(t * 8) * 4, R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 1 });
    life('s11h', t, { mouth: 'grin', brows: 'worry', blush: .6, look: [-.6, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 3 });
  }
});

// ================= S12 pink end card: logo, "Apne outfits rent par do, aur kamao ✨", comment box typing RENT; Pooja waves =================
addScene('c30', 9999, {
  svg: `<defs><linearGradient id="s12pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE4EC"/><stop offset="1" stop-color="#F6B4C8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s12pk)"/>` +
    rosettes('s12r', 540, 760, .16, C.red) + `<g transform="translate(620,1030)"><g data-t="c32" data-k="pop">${commentBoxSVG('s12cb', 640)}</g></g>` +
    sparks([[150, 600], [930, 600]], 'c30') + stand('s12p', PS, 135, feet(.56), .56),
  html: `<img id="s12wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:620px;top:790px;width:700px;font-size:42px" data-t="c30+0.2">Apne outfits <span class="hl">rent par do,</span> aur kamao ✨</div>` +
    pillH(620, 1170, 'c33', 'Comment <span class="hl">RENT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1320,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 5);
    commentType('s12cb', t, T('c33') + .3, 'RENT', 640, 5);
    life('s12p', t, { speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c30')), hR: 'open', seed: 1 });
  }
});

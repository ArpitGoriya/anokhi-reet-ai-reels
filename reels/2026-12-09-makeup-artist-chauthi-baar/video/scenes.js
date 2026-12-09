// ===== Makeup artist: "Is lehenge ke saath main CHAUTHI baar makeup kar rahi hoon!" (bridal getting-ready room, cream home flashback; female voice) =====
// Mansi (MANSI.wine / .mint) narrates; Komal the make-up artist (KOMAL_MUA). Sister reel of the photographer "chauthi baar".
// Open loops: "aisa kyun… end mein" and "asli twist". App name only at the end. No prices (brand "Never say").
const WINE = { c: '#7A1F3D', d: '#5C1730', dupatta: '#E8C25E' };
const MW = MANSI.wine, MM = MANSI.mint, KM = KOMAL_MUA;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const home = id => homeBG(id, { noClock: true, noShelf: true, noWindow: true }) + fairyLightsSVG(240);
const greenBtn = (txt, at, y = 310, fill = C.emerald) => `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-210" y="-56" width="420" height="112" rx="56" fill="${fill}" stroke="${OL}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">${txt}</text></g></g>`;
const listCard = (at, y = 310) => `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-130)">${lehengaHangerSVG('', WINE, .62)}</g>` +
  `<text y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">Wine Lehenga</text>` + greenBtn('Rent par ✓', at, y);
const glowBulbs = (id, t) => op($(id + '-m-glow'), .75 + Math.sin(t * 3) * .15);

// ================= S1-S2 hook at the bulb mirror: Komal freezes mid-stroke, points at the lehenga — "CHAUTHI baar?!" =================
addScene(0, 'c7', {
  svg: bridalRoomBG('s1', { mx: 330 }) + stand('s1p', MW, 330, feet(.8), .8) + stand('s1k', KM, 770, feet(.8), .8) +
    `<g id="s1br">${makeupBrushSVG(120)}</g>` + sparks([[180, 560], [500, 520]], '0.3'),
  html: `<div class="title" style="top:330px;font-size:62px;-webkit-text-stroke-color:#4a0002" data-t="-1" data-out="c5">Is lehenge ke saath… <span class="g">CHAUTHI</span> baar?! 💄😳</div>` +
    pillH(540, 340, 'c5', 'Kyun? <span class="hl">End mein twist hai</span> 👀', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    glowBulbs('s1', t);
    const freeze = t > T('c3') - .2, talk = t > T('c3') && t < T('c5'), us = t > T('c5');
    const dab = freeze ? 0 : Math.sin(t * 9) * 8;
    const K = life('s1k', t, { mouth: talk ? talkMouth(t, true) : (freeze ? 'shock' : 'smile'), brows: 'up', look: [-.9, freeze ? .2 : -.3],
      L: freeze ? [70, -10] : [9, -14], hL: freeze ? 'point' : 'open', R: freeze ? [150, -30] : [110 + dab, -90], hR: 'fist', seed: 3 });
    atHand('s1br', 's1k', K.hr, 0, 10, freeze ? -10 : -40 + dab, .9);
    life('s1p', t, { mouth: us ? talkMouth(t, true) : (t > T('c3') ? 'o' : 'smile'), brows: us ? 'worry' : 'up', look: us ? [0, 0] : [.9, 0], closed: !freeze && t > .4, R: us ? THINK : [9, -14], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S3 flashback (cream home): last year — sangeet — Mansi twirls in the wine lehenga — 1 baar ✓ =================
addScene('c7', 'c11', {
  svg: home('s3') + almirahSVG('s3a', 170, FLOOR + 20, .9) + `<circle cx="560" cy="780" r="380" fill="url(#glow)" opacity=".7"/>` + `<g id="s3tw">${stand('s3p', MW, 0, feet(.84), .84)}</g>` +
    `<g transform="translate(700,375)"><g data-t="c8" data-swing="9">${priceTagSVG('s3tag', 'Sangeet ka lehenga 💃', 0, 0, { fs: 30 })}</g></g>` +
    `<g transform="translate(300,560)"><g data-t="c10+0.1" data-k="pop" data-out="c10+0.7">${flashSVG(90)}</g></g>` + flash('s3fl') +
    sparks([[420, 520], [700, 560], [560, 470]], 'c9') + flashbackFrameSVG(),
  html: pillH(540, 330, 'c7', '⏪ <span class="hl">Pichle saal…</span> sangeet 💃', 'gold') + pillH(540, 1200, 'c9+0.3', '✨ Ek baar pehna · 1 baar ✓', 'green'),
  noWm: true, cam: [1.05, 1], fy: 800,
  upd(t) {
    const tw = P(t, T('c9'), 1.0, E.io), sx = Math.cos(tw * Math.PI * 2);
    tf($('s3tw'), 560, 0, Math.abs(sx) < .15 ? .15 * Math.sign(sx || 1) : sx, 0, 0, 0, 1);
    const pose = t > T('c10');
    life('s3p', t, { mouth: pose ? 'grin' : 'smile', brows: 'up', look: pose ? [-.7, 0] : [0, 0], tilt: pose ? -5 : Math.sin(t * 3) * 3, R: pose ? [150, -30] : [120, -40], hR: pose ? 'two' : 'open', L: tw > 0 && tw < 1 ? [120, -40] : [9, -14], hL: 'open', seed: 1 });
    const fl = t - T('c10') - .1; op($('s3fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .7 : 0);
  }
});

// ================= S4 "…aur lehenga almari mein" — Mansi (mint kurti) hangs it in, the doors shut — "Almari mein… 🔒" =================
addScene('c11', 'c12', {
  svg: home('s4') + almirahSVG('s4a', 300, FLOOR + 20, 1.15) + stand('s4p', MM, 760, feet(.8), .8) + `<g id="s4l">${lehengaHangerSVG('', WINE, .62)}</g>` + flashbackFrameSVG(),
  html: pillH(300, 470, 'c11+0.2', 'Almari mein… 🔒', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const k = P(t, T('c11'), .6, E.io), shut = P(t, T('c11') + .7, .4, E.io);
    tf($('s4a-dL'), 0, 0, lerp(.13, 1, shut), 0, -150, 0, 1); tf($('s4a-dR'), 0, 0, lerp(.13, 1, shut), 0, 150, 0, 1);
    const A = life('s4p', t, { mouth: 'flat', brows: 'worry', look: [-.8, 0], R: [9, -14], L: [120, -60], hL: 'fist', seed: 1 });
    const p = toScene('s4p', A.hl); tf($('s4l'), lerp(p[0] - 40, 300, k), lerp(p[1] + 120, 650, k), lerp(1, .8, k)); op($('s4l'), 1 - P(t, T('c11') + .8, .3));
  }
});

// ================= S5 the idea: 💡 "Kyun na ise rent par de doon?" — a photo — phone card "Wine Lehenga · Rent par ✓" =================
addScene('c12', 'c16', {
  svg: home('s5') + `<g transform="translate(220,560)">${lehengaHangerSVG('', WINE, .66)}</g>` + stand('s5p', MM, 330, feet(.76), .76) + `<g id="s5ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(330,330)"><g data-t="c12+0.2" data-k="pop" data-bob="6" data-out="c14">${bulbSVG(55)}</g></g>` +
    `<g transform="translate(220,600)"><g data-t="c14+0.1" data-k="pop" data-out="c14+0.6">${flashSVG(90)}</g></g>` +
    `<g transform="translate(770,820) scale(.66)"><g data-t="c15-0.1" data-k="pop">${phoneSVG('s5pp', 0, 0, 560, 1000, listCard('c15+0.3'))}</g></g>`,
  html: bub(700, 460, 520, 'c12+0.3', 'c14-0.05', '"Kyun na ise <span class="hl">rent par</span> de doon?" 💡', 38) +
    pillH(770, 400, 'c14+0.2', 'Photo 📸 → <span class="hl">Rent ✓</span>', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    const shoot = t > T('c14') - .2;
    const B = life('s5p', t, { mouth: shoot ? 'smile' : talkMouth(t, true), brows: 'up', look: shoot ? [-.6, -.2] : [.5, -.4], R: shoot ? [60, -170] : THINK, hR: shoot ? 'fist' : 'point', L: [9, -14], seed: 1 });
    atHand('s5ph', 's5p', B.hr, 0, -50, 0); op($('s5ph'), shoot ? 1 : 0);
  }
});

// ================= S6 "Lekin asli twist toh ab aaya" =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s6r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c16+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c16">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 860, 1, t * 8); }
});

// ================= S7 Komal's phone: her make-up portfolio — 3 weddings, 3 girls, 3 looks, the same wine lehenga =================
const PF_BG = ['#F7D9A8', '#F4B9C8', '#CFE6EE'];
const LOOKS = ['Soft glam', 'Bold red lips', 'Dewy look'];
const girlPhoto = i => `<rect x="-200" y="-250" width="400" height="500" fill="${PF_BG[i]}"/>` + `<g transform="translate(-200,-250) scale(.37)">${toranSVG(W, 0)}</g>` +
  `<circle cx="0" cy="-20" r="190" fill="url(#glow)" opacity=".8"/>` + bust('s7g' + i, MUA_GIRLS[i], 0, 300, .78) +
  `<rect x="-185" y="180" width="220" height="50" rx="25" fill="${C.pinkDark}"/><text x="-75" y="215" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">Shaadi ${i + 1}</text>`;
const PF_AT = ['c19', 'c20', 'c21'];
addScene('c17', 'c23', {
  svg: bridalRoomBG('s7', { mx: 330 }) + `<rect width="${W}" height="${H}" fill="#2A1A14" opacity=".28"/>` + stand('s7p', MW, 150, feet(.74), .74) + stand('s7k', KM, 930, feet(.74), .74) +
    `<g transform="translate(540,800) scale(.86)"><g data-t="c17+0.2" data-k="pop">${portfolioPhoneSVG('s7d', [0, 1, 2].map(girlPhoto))}</g></g>`,
  html: PF_AT.map((a, i) => pillH(540, 330, a, `<span class="hl">Look ${i + 1}/3</span> · ${LOOKS[i]}`, 'gold', i < 2 ? `${PF_AT[i + 1]}-0.05` : 'c22')).join('') +
    pillH(540, 330, 'c22', 'Teeno ne <span class="hl">MERA</span> lehenga pehna! 😳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1390,
  upd(t) {
    let cur = -1; PF_AT.forEach((a, i) => { if (t >= T(a)) cur = i; });
    dslrShow('s7d', 3, cur, cur >= 0 ? (t - T(PF_AT[cur])) / .35 : 1);
    if (cur < 0) { const t0 = $('s7d-n'); if (t0) t0.textContent = ''; }
    [0, 1, 2].forEach(i => life('s7g' + i, t, { pivot: 0, mouth: i === 1 ? 'smile' : 'grin', brows: 'up', look: [0, 0], blush: i === 0 ? .8 : .4, tilt: [-4, 0, 4][i], seed: 5 + i }));
    life('s7k', t, { mouth: t < T('c18') ? talkMouth(t, true) : 'grin', brows: 'up', look: [-.8, 0], R: [9, -14], L: [150, -60], hL: 'open', seed: 3 });
    const shock = t > T('c22');
    life('s7p', t, { mouth: shock ? 'shock' : 'o', brows: 'up', look: [.9, 0], sweat: shock ? .6 : 0, R: shock ? THINK : [9, -14], hR: 'open', L: shock ? THINK : [9, -14], hL: 'open', seed: 1 });
  }
});

// ================= S8 Mansi's phone: 3 notifications stack — "🔔 Booking ✓ Wine Lehenga" — 😳 → 😉 =================
const NOTE_AT = ['c23+0.6', 'c23+1.0', 'c24'];
addScene('c23', 'c25', {
  svg: bridalRoomBG('s8', { mx: 330 }) + `<rect width="${W}" height="${H}" fill="#FFF3E8" opacity=".35"/>` + stand('s8p', MW, 230, feet(.8), .8) +
    NOTE_AT.map((a, i) => `<g transform="translate(720,${560 + i * 140})"><g data-t="${a}" data-k="pop">${notifSVG('🔔 Booking ✓', 'Wine Lehenga · Shaadi ' + (i + 1), 540)}</g></g>`).join('') + sparks([[180, 900], [880, 980]], 'c24+0.4'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1420,
  upd(t) {
    glowBulbs('s8', t);
    const cool = t > T('c24') + .3;
    life('s8p', t, { R: [60, -110], hR: 'fist', L: [9, -14], mouth: cool ? 'grin' : 'shock', brows: 'up', look: cool ? [0, 0] : [.8, -.4], wink: cool && t > T('c24') + .8, tilt: cool ? 6 : 0, seed: 1 });
  }
});

// ================= S9 "Is season: 3 bookings ✓ · Kamaai shuru 💰" — the coin jar fills =================
addScene('c25', 'c27', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE8EC"/><circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` +
    [0, 1, 2].map(i => `<g transform="translate(${260 + i * 280},640)"><g data-t="c25+${(i * .3).toFixed(1)}" data-k="pop"><g transform="scale(1.7)">${bookedTagSVG(26)}</g></g></g>`).join('') +
    `<g transform="translate(540,1000) scale(1.2)">${coinJarSVG('s9j', 12)}</g>`,
  html: `<div class="pill maroon" style="left:540px;top:400px;font-size:44px" data-t="c25">Is season: <span class="hl">3 bookings ✓</span></div>` + pillH(540, 1330, 'c26', 'Kamaai <span class="hl">shuru</span> 💰', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1440,
  upd(t) { jarFill('s9j', 12, t, T('c26'), 1.2); }
});

// ================= S10 makeup done — Komal puts the brush down, hands folded: "Didi, mera portfolio shoot hai… book ho sakta hai? 🙏" =================
addScene('c27', 'c32', {
  svg: bridalRoomBG('s10', { mx: 330 }) + `<circle cx="760" cy="800" r="340" fill="url(#glow)" opacity=".6"/>` + stand('s10p', MW, 300, feet(.8), .8) + stand('s10k', KM, 760, feet(.82), .82) +
    `<g id="s10br">${makeupBrushSVG(120, '#B3202A')}</g>` + sparks([[230, 560], [420, 600]], 'c27+0.8'),
  html: bub(560, 420, 840, 'c29', '', '"<span class="hl">Didi,</span> agle hafte mera portfolio shoot hai… ye lehenga <span class="hl">book</span> ho sakta hai?" 🙏', 36),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    glowBulbs('s10', t);
    const done = t > T('c28'), ask = t > T('c29');
    const dab = done ? 0 : Math.sin(t * 9) * 8;
    const K = life('s10k', t, { mouth: ask ? talkMouth(t, true) : 'smile', brows: ask ? 'worry' : 'up', look: [-.8, done ? 0 : -.3], L: ask ? CLASP : (done ? [9, -14] : [110 + dab, -90]), hL: done ? 'open' : 'fist', R: ask ? CLASP : [9, -14], hR: 'open', tilt: ask ? -4 : 0, seed: 3 });
    atHand('s10br', 's10k', K.hl, 0, 10, -30 + dab, .9); op($('s10br'), 1 - P(t, T('c28'), .3));
    life('s10p', t, { mouth: ask ? 'o' : 'smile', brows: 'up', look: [.8, 0], closed: !done, R: [9, -14], L: [9, -14], seed: 1 });
  }
});

// ================= S11 "Makeup artist bhi CUSTOMER 😂" — Mansi laughs; the listing card (no price) =================
addScene('c32', 'c34', {
  svg: bridalRoomBG('s11', { mx: 330 }) + stand('s11p', MW, 230, feet(.8), .8) + stand('s11k', KM, 850, feet(.74), .74) +
    `<g transform="translate(540,900) scale(.4)"><g data-t="c32" data-k="pop">${phoneSVG('s11ph', 0, 0, 560, 1000, listCard('-1'))}</g></g>` + sparks([[540, 520], [180, 600]], 'c32+0.3'),
  html: `<div class="title" style="top:380px;font-size:72px;-webkit-text-stroke-color:#4a0002" data-t="c32">Makeup artist bhi <span class="g">CUSTOMER</span> 😂</div>`,
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    glowBulbs('s11', t);
    life('s11p', t, { mouth: 'big', brows: 'up', closed: Math.floor(t * 2.5) % 3 === 0, look: [.6, 0], tilt: Math.sin(t * 8) * 4, R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 1 });
    life('s11k', t, { mouth: 'grin', brows: 'worry', blush: .6, look: [-.6, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 3 });
  }
});

// ================= S12 blush end card: logo, "Apne outfits rent par do, aur kamao ✨", comment box typing RENT; Mansi + Komal wave =================
addScene('c34', 9999, {
  svg: `<defs><linearGradient id="s12pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE4EC"/><stop offset="1" stop-color="#F6B4C8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s12pk)"/>` +
    rosettes('s12r', 540, 760, .16, C.red) + `<g transform="translate(540,676)"><g data-t="c36" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>` +
    sparks([[150, 560], [930, 560]], 'c34') + stand('s12p', MW, 330, feet(.56), .56) + stand('s12k', KM, 750, feet(.56), .56),
  html: `<img id="s12wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:540px;width:840px;font-size:42px" data-t="c34+0.2">Apne outfits <span class="hl">rent par do,</span> aur kamao ✨</div>` +
    pillH(540, 1275, 'c37', 'Comment <span class="hl">RENT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1385,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 5);
    commentType('s12cb', t, T('c37') + .2, 'RENT', 700, 5);
    life('s12p', t, { speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c34')), hR: 'open', seed: 1 });
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [-.3, -.3], tilt: -5, L: WAVE(t, T('c34') + .3), hL: 'open', seed: 3 });
  }
});

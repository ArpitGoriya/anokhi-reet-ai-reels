// ===== Mehendi artist ne poochha: "Ye sharara aapka hai na?" (mehendi set, cream flashback, pink end card; female voice) =====
// Open loops: "end mein jo pata chala" and "asli twist". App name only at the end; phone cards show "? ? ?".
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const SIT = o => dress(o, { pants: Object.assign({}, o.pants, { sit: true }) });
const KS = KRUPA_M.suit, KSH = KRUPA_M.sharara, SB = SHABNAM;
const SEAT_Y = FLOOR - 60, SEAT_SC = .8;
const cream = id => homeBG(id, { noClock: true, noShelf: true, noWindow: true }) + buntingSVG(250);
const listCard = at => `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-130)">${shararaHangerSVG('#3E9A5E', '#2E7A48', '#F8D36A', .62)}</g>` +
  `<text y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">Green Sharara</text>` +
  `<g transform="translate(0,310)"><g data-t="${at}" data-k="pop"><rect x="-210" y="-56" width="420" height="112" rx="56" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">Rent par ✓</text></g></g>`;
const DAYS = [['SOMVAAR', 'c17', '#F7D9A8'], ['BUDHVAAR', 'c18', '#CDEBD6'], ['SHUKRAVAAR', 'c19', '#F4B9C8']];
const bridePhoto = i => `<rect x="-200" y="-150" width="400" height="300" fill="${DAYS[i][2]}"/><g transform="translate(-200,-150) scale(.37)">${toranSVG(W, 0)}</g>` +
  `<g transform="translate(-150,60)">${mehendiCushionSVG('#C0262D')}</g>` + bust('s7b' + i, BRIDES_S[i], 0, 175, .5) +
  `<rect x="-190" y="96" width="${DAYS[i][0].length * 17 + 30}" height="44" rx="22" fill="${C.red}"/><text x="-175" y="127" font-family="Inter" font-weight="900" font-size="26" fill="#fff">${DAYS[i][0]}</text>`;

// ================= S1-S2 hook: the mehendi set — Shabnam, cone in hand, stops and looks up — "KAL BHI dekha tha?!" =================
addScene(0, 'c6', {
  svg: mehendiSetBG('s1') + stand('s1k', SIT(KS), 330, SEAT_Y, SEAT_SC) + stand('s1a', SIT(SB), 760, SEAT_Y, SEAT_SC) + gaddiFrontSVG() + `<g id="s1cone">${mehendiConeSVG()}</g>` +
    `<g transform="translate(150,${FLOOR + 30})">${mehendiCushionSVG(C.pink)}</g><g transform="translate(940,${FLOOR + 40})">${mehendiCushionSVG('#7A4FA0')}</g>` + sparks([[560, 560], [900, 540]], '0.4'),
  html: `<div class="title" style="top:420px;font-size:72px;-webkit-text-stroke-color:#4a0002" data-t="-1" data-out="c4">Ye sharara… <span class="g">KAL BHI</span> dekha tha?! 🌿😳</div>` +
    pillH(540, 340, 'c4', '<span class="hl">End mein</span> twist hai 👀', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    const stop = t > T('c2') - .3, us = t > T('c4');
    life('s1k', t, { mouth: us ? talkMouth(t, true) : (stop ? 'o' : 'smile'), brows: 'up', look: us ? [0, 0] : [.8, .2], R: [110, -30], hR: 'open', L: [9, -14], seed: 1 });
    const A = life('s1a', t, { mouth: t > T('c2') && t < T('c4') ? talkMouth(t, true) : (stop ? 'shock' : 'smile'), brows: 'up', look: stop ? [-.7, -.4] : [-.6, .6], tilt: stop ? -4 : 0,
      L: [110, -30], hL: 'open', R: stop ? [70, -100] : [100, -40], hR: 'fist', seed: 3 });
    atHand('s1cone', 's1a', A.hr, 0, -20, 0, .8);
  }
});

// ================= S3 flashback (cream): last month — cousin's mehendi — ₹20,000 — 1 baar — "dobara kab pehnungi? 🤔" =================
addScene('c6', 'c11', {
  svg: cream('s3') + `<circle cx="540" cy="780" r="380" fill="url(#glow)" opacity=".7"/>` + stand('s3k', KSH, 520, feet(.84), .84) +
    `<g transform="translate(830,600)"><g data-t="c7" data-swing="9">${priceTagSVG('s3tag', '₹20,000', 0, 0, { fs: 40 })}</g></g>` +
    `<g transform="translate(250,560)"><g data-t="c8+0.1" data-k="pop" data-out="c8+0.7">${flashSVG(90)}</g></g>` + flash('s3fl') + flashbackFrameSVG(),
  html: pillH(540, 330, 'c6', '⏪ <span class="hl">Pichle mahine…</span> cousin ki mehendi 🌿', 'gold') + UDA(830, 760, 'c7+0.3') + pillH(540, 1200, 'c8+0.3', '📸 1 baar ✓', 'green', 'c9+0.3') +
    bub(540, 460, 640, 'c9+0.3', '', '"Mehendi ka outfit <span class="hl">dobara kab</span> pehnungi?" 🤔', 38),
  noWm: true, cam: [1.05, 1], fy: 800,
  upd(t) {
    const pose = t > T('c8') && t < T('c9'), think = t > T('c9');
    life('s3k', t, { mouth: think ? 'flat' : (pose ? 'grin' : 'smile'), brows: think ? 'worry' : 'up', look: think ? [.4, -.6] : (pose ? [-.7, 0] : [0, 0]), tilt: pose ? -5 : 0,
      R: think ? THINK : (pose ? [150, -30] : [9, -14]), hR: think ? 'point' : 'two', L: [9, -14], seed: 1 });
    const fl = t - T('c8') - .1; op($('s3fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .7 : 0);
  }
});

// ================= S4 she lists it: phone card "Green Sharara · Rent par ✓" (app name hidden) =================
addScene('c11', 'c13', {
  svg: cream('s4') + `<g transform="translate(220,560)">${shararaHangerSVG('#3E9A5E', '#2E7A48', '#F8D36A', .66)}</g>` + stand('s4k', KS, 330, feet(.76), .76) + `<g id="s4ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(770,820) scale(.66)"><g data-t="c11" data-k="pop">${phoneSVG('s4pp', 0, 0, 560, 1000, listCard('c12+0.2'))}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    const B = life('s4k', t, { speak: true, brows: 'up', look: [.6, -.2], R: [120, -60], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s4ph', 's4k', B.hr, 0, -50, 8);
  }
});

// ================= S5 "Lekin asli twist toh ab aaya" =================
addScene('c13', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s5r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c13+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c13">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s5r'), 540, 860, 1, t * 8); }
});

// ================= S6 back at the mehendi: Shabnam holds up her phone — "Har din nayi mehendi 🌿" =================
addScene('c15', 'c17', {
  svg: mehendiSetBG('s6') + stand('s6k', SIT(KS), 300, SEAT_Y, SEAT_SC) + stand('s6a', SIT(SB), 760, SEAT_Y, SEAT_SC) + gaddiFrontSVG() + `<g id="s6ph">${phoneBackSVG(.6)}</g>` +
    `<g transform="translate(940,${FLOOR + 40})">${mehendiCushionSVG('#7A4FA0')}</g>`,
  html: pillH(540, 340, 'c16', 'Har din <span class="hl">nayi mehendi</span> 🌿', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    const A = life('s6a', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], L: [150, -90], hL: 'fist', R: [9, -14], seed: 3 });
    atHand('s6ph', 's6a', A.hl, 0, -60, -8);
    life('s6k', t, { mouth: 'o', brows: 'up', look: [.8, -.3], R: [9, -14], L: [9, -14], seed: 1 });
  }
});

// ================= S7 the photos swipe: SOMVAAR · BUDHVAAR · SHUKRAVAAR — three brides in Krupa's green sharara =================
addScene('c17', 'c20', {
  svg: mehendiSetBG('s7') + `<rect width="${W}" height="${H}" fill="#2A1A14" opacity=".25"/>` +
    `<g transform="translate(600,800) scale(.86)">${phoneSVG('s7p', 0, 0, 560, 1000, phoneGalleryScreen('s7g', [0, 1, 2].map(bridePhoto), 'Mehendi 📸'))}</g>` +
    bust('s7k', KS, 150, 1600, .9),
  html: DAYS.map(([d, a], i) => pillH(560, 330, a, `<span class="hl">${d}</span> · mera sharara 💚`, 'gold', i < 2 ? `${DAYS[i + 1][1]}-0.05` : '')).join(''),
  noWm: true, cam: [1, 1.02], fy: 820, capY: 1420,
  upd(t) {
    let cur = -1; DAYS.forEach(([, a], i) => { if (t >= T(a)) cur = i; });
    dslrShow('s7g', 3, cur, cur >= 0 ? (t - T(DAYS[cur][1])) / .35 : 1);
    [0, 1, 2].forEach(i => life('s7b' + i, t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], seed: 5 + i }));
    const wide = cur >= 0 && (t - T(DAYS[cur][1])) < .7;
    life('s7k', t, { pivot: 0, mouth: cur >= 2 ? 'shock' : (wide ? 'o' : 'flat'), brows: 'up', look: [.8, -.4], sweat: cur >= 2 ? .6 : 0, tilt: wide ? 5 : 0, seed: 1 });
  }
});

// ================= S8 Krupa's app: three bookings this week — coins =================
const histScr = bookingHistoryScreen([['Green Sharara', 'Somvaar · is hafte'], ['Green Sharara', 'Budhvaar · is hafte'], ['Green Sharara', 'Shukravaar · is hafte']], 2, 'c21');
addScene('c20', 'c22', {
  svg: mehendiSetBG('s8') + stand('s8k', SIT(KS), 250, SEAT_Y, SEAT_SC) + gaddiFrontSVG() + `<g id="s8ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(740,820) scale(.7)"><g data-t="c20" data-k="pop">${phoneSVG('s8pp', 0, 0, 560, 1000, histScr)}</g></g>` +
    [...Array(6)].map((_, i) => `<g id="s8c${i}">${coinSVG(0, 0, 28)}</g>`).join(''),
  html: pillH(560, 1270, 'c21', '🔔 Booking ✓ ×3 · <span class="hl">Is hafte</span>', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1420,
  upd(t) {
    const B = life('s8k', t, { mouth: t > T('c21') ? 'shock' : 'o', brows: 'up', look: [.8, .2], R: [120, -60], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s8ph', 's8k', B.hr, 0, -50, 8);
    for (let i = 0; i < 6; i++) { const k = clamp((t - T('c21') - .3 - i * .15) / .9), x = 160 + i * 150; op($('s8c' + i), k > 0 && k < 1 ? 1 : 0); tf($('s8c' + i), x, lerp(260, 1300, E.in(k)), 1, k * 360); }
  }
});

// ================= S9 "Main 1 mehendi mein… mera sharara 3 mein 😎" =================
addScene('c22', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3DA"/><circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".6"/>` +
    `<g data-t="c22" data-k="pop">${stand('s9k', KS, 200, feet(.7), .7)}</g>` +
    `<g transform="translate(350,1010)"><g data-t="c23" data-k="pop"><text text-anchor="middle" font-size="80">➜</text></g></g>` +
    [0, 1, 2].map(i => `<g data-t="c23+${(.2 + i * .25).toFixed(2)}" data-k="pop">${stand('s9b' + i, BRIDES_S[i], 450 + i * 180, feet(.52), .52)}</g>`).join(''),
  html: `<div class="title" style="top:420px;font-size:64px;-webkit-text-stroke-color:#4a0002" data-t="c22">Main <span class="g">1</span> mehendi mein… mera sharara <span class="g">3</span> mein 😎</div>` +
    [0, 1, 2].map(i => pillH(450 + i * 180, 1260, `c23+${(.2 + i * .25).toFixed(2)}`, DAYS[i][0].slice(0, 4) + '…', 'green')).join(''),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1420,
  upd(t) {
    life('s9k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: 5, R: [120, -40], hR: 'point', L: [9, -14], seed: 1 });
    [0, 1, 2].forEach(i => life('s9b' + i, t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [9, -14], L: [9, -14], seed: 5 + i }));
  }
});

// ================= S10 "Is hafte: ₹4,500 💰" (Udaharan) — Shabnam laughs: "Didi, aapka sharara mujhse zyada busy hai! 😂" =================
addScene('c24', 'c27', {
  svg: mehendiSetBG('s10') + stand('s10a', SIT(SB), 330, SEAT_Y, SEAT_SC) + gaddiFrontSVG() + `<g transform="translate(160,${FLOOR + 30})">${mehendiCushionSVG(C.pink)}</g>` +
    `<g transform="translate(800,1000) scale(.42)"><g data-t="c26" data-k="pop">${phoneSVG('s10pp', 0, 0, 560, 1000, listCard('-1'))}</g></g>` +
    `<g transform="translate(800,520) scale(.7)"><g data-t="c24+0.2" data-k="pop">${coinJarSVG('s10j', 8)}</g></g>`,
  html: pillH(540, 340, 'c24', 'Is hafte: <span class="hl">₹4,500</span> 💰', 'gold') + UDA(560, 1270, 'c25+0.2') +
    bub(400, 460, 560, 'c25+0.8', '', 'Shabnam: "Didi, aapka sharara <span class="hl">mujhse zyada busy</span> hai!" 😂', 34),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1400,
  upd(t) {
    const laugh = t > T('c25') + .6;
    life('s10a', t, { mouth: laugh ? 'big' : 'grin', brows: 'up', closed: laugh && Math.floor(t * 2.5) % 3 === 0, look: [.6, 0], tilt: laugh ? Math.sin(t * 8) * 4 : 0, R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 3 });
    jarFill('s10j', 8, t, T('c24') + .4, 1);
  }
});

// ================= S11 pink end card: logo, "Apne outfits rent par do, aur kamao ✨", comment box typing RENT; Krupa waves =================
addScene('c27', 9999, {
  svg: `<defs><linearGradient id="s11pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE4EC"/><stop offset="1" stop-color="#F6B4C8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s11pk)"/>` +
    rosettes('s11r', 540, 760, .16, C.red) + `<g transform="translate(540,1030)"><g data-t="c28" data-k="pop">${commentBoxSVG('s11cb', 760)}</g></g>` +
    sparks([[150, 600], [930, 600]], 'c27') + bust('s11k', KS, 230, 1960, .95),
  html: `<img id="s11wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:790px;width:860px;font-size:46px" data-t="c27+0.2">Apne outfits <span class="hl">rent par do,</span> aur kamao ✨</div>` +
    pillH(540, 1170, 'c29', 'Comment <span class="hl">RENT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1320,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 5);
    commentType('s11cb', t, T('c29') + .3, 'RENT', 760, 5);
    life('s11k', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c27')), hR: 'open', seed: 1 });
  }
});

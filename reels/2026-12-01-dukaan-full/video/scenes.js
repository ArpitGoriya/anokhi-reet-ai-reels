// ===== Season mein dukaan full… phir bhi customer wapas (rental shop interior; two voices) =====
// Open loops: "aage jo hua" and "asli twist". Story numbers carry "Udaharan"; no result claims (teammate's note).
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const banner = (id, x, y, at, txt, fill = '#C0262D', col = '#fff', w = 940, rot = -3, out = '', fs = 50) => `<g transform="translate(${x},${y}) rotate(${rot})"><g id="${id}" data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>` +
  `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="8" fill="${fill}" stroke="${OL}" stroke-width="6"/>` +
  `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${col === '#fff' ? 8 : 0}" paint-order="stroke">${txt}</text></g></g>`;
const shop = id => rentalShopBG(id) + clockSVG(id + '-clk', 170, 330, 50) + shopDoorSVG(id + '-door', 960, FLOOR, 200, 520);
const RS = RAMESH_SHOP;
// a crowd of 6 customers at the counter; ids `${p}0..5`
const CX = [95, 220, 345, 735, 860, 985];
const crowd = (p, sc = .6) => SHOPPERS.map((o, i) => stand(p + i, o, CX[i], feet(sc) + 30 + (i % 2) * 24, sc)).join('');
const crowdLife = (p, t, f) => SHOPPERS.forEach((_, i) => life(p + i, t, Object.assign({ mouth: 'flat', brows: 'worry', look: [i < 3 ? .6 : -.6, -.3], R: [9, -14], L: [9, -14], seed: i + 2 }, f ? f(i) : {})));

// ================= S1 hook: the crowded shop — customers walk out — "DUKAAN FULL… CUSTOMER WAPAS?! 😩" =================
addScene(0, 'c5', {
  svg: shop('s1') + bust('s1r', RS, 540, FLOOR + 120, .95) + counterSVG(FLOOR + 40) + crowd('s1c', .56) + `<g id="s1out">${stand('s1o', SHOPPERS[3], 0, 0, .6)}</g>` +
    banner('s1b', 540, 440, 'c2', 'DUKAAN FULL… CUSTOMER WAPAS?! 😩', '#C0262D', '#fff', 960, -3, '', 46),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1370,
  upd(t) {
    life('s1r', t, { pivot: 0, mouth: 'worry', brows: 'worry', look: [Math.sin(t * 3) * .8, 0], sweat: .9, tilt: Math.sin(t * 4) * 4, seed: 5 });
    crowdLife('s1c', t, i => ({ mouth: i % 2 ? 'o' : 'flat', R: i % 3 === 0 ? [150, -30] : [9, -14], hR: 'point', y: Math.sin(t * 6 + i) * 4 }));
    const g = glide(t, T('c3'), 1.6, 760, 1060, 8), y = feet(.6); tf($('s1out'), g[0], y + g[1], 1); PL['s1o'] = { x: g[0], y: y + g[1], sc: .6 }; op($('s1out'), t > T('c3') - .2 ? 1 : 0);
    life('s1o', t, { mouth: 'flat', brows: 'angry', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 9 });
    tf($('s1-door-bell'), 0, 0, 1, t > T('c3') + 1 ? Math.sin(t * 14) * 18 : 0);
  }
});

// ================= S2 Rameshbhai wipes his forehead: "Dukaan wale dost ko bhejoge 😄" =================
addScene('c5', 'c8', {
  svg: shop('s2') + bust('s2r', RS, 540, 1960, 1.15),
  html: pillH(540, 340, 'c5', '<span class="hl">Dukaan wale dost</span> ko bhejoge 😄', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 1000, capY: 1200,
  upd(t) { life('s2r', t, { pivot: 0, speak: true, brows: 'worry', look: [0, 0], sweat: .7, R: t < T('c6') ? THINK : [100, -170], hR: t < T('c6') ? 'open' : 'point', seed: 5 }); }
});

// ================= S3 "Customers: 20 😰" — 50 outfits each, 1 hour each — the pile grows, the clock spins =================
addScene('c8', 'c11', {
  svg: shop('s3') + bust('s3r', RS, 420, FLOOR + 120, .95) + counterSVG(FLOOR + 40) + `<g transform="translate(660,${FLOOR + 20})">${outfitPileSVG('s3p', 10)}</g>` + crowd('s3c', .5) +
    `<g transform="translate(560,470)"><g data-t="c8" data-k="pop"><rect x="-180" y="-60" width="360" height="120" rx="18" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="${C.red}">Customers: 20 😰</text></g></g>`,
  html: UDA(560, 590, 'c8+0.3') + pillH(540, 250 + 90, 'c10', '1 customer = <span class="hl">1 ghanta</span> ⏰', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1370,
  init() { for (let k = 0; k < 10; k++) op($(`s3p-i${k}`), 0); },
  upd(t) {
    clockTick('s3-clk', t * 8, 0);
    for (let k = 0; k < 10; k++) op($(`s3p-i${k}`), t > T('c9') + k * .25 ? 1 : 0);
    life('s3r', t, { pivot: 0, mouth: talkMouth(t, true), brows: 'worry', look: [.6, 0], sweat: .8, tilt: Math.sin(t * 5) * 4, seed: 5 });
    crowdLife('s3c', t, i => ({ y: Math.sin(t * 7 + i) * 5, mouth: i % 2 ? 'o' : 'flat' }));
  }
});

// ================= S4 they leave: "Chalo, doosri dukaan chalte hain 🙄" — the door bell swings =================
addScene('c11', 'c13', {
  svg: shop('s4') + `<g id="s4w1">${stand('s4a', SHOPPERS[0], 0, 0, .64)}</g><g id="s4w2">${stand('s4b', SHOPPERS[2], 0, 0, .66)}</g>` + burst(960, 300, 'c12', '🔔 DING!', '#fff', 70, 30, 8),
  html: bub(420, 480, 520, 'c11+0.2', '', '"Chalo, <span class="hl">doosri dukaan</span> chalte hain" 🙄', 36),
  noWm: true, cam: [1, 1.03], fy: 800,
  upd(t) {
    [['s4w1', 's4a', 0, .64], ['s4w2', 's4b', .4, .66]].forEach(([w, id, d, sc]) => { const g = glide(t, T('c11') + d, 2, 360 - d * 300, 1050, 8), y = feet(sc); tf($(w), g[0], y + g[1], 1); PL[id] = { x: g[0], y: y + g[1], sc }; });
    life('s4a', t, { mouth: talkMouth(t, t < T('c12')), brows: 'angry', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 2 });
    life('s4b', t, { mouth: 'flat', brows: 'angry', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 4 });
    tf($('s4-door-bell'), 0, 0, 1, Math.sin(t * 14) * 18 * P(t, T('c12') - .3, .2));
  }
});

// ================= S5 "Season ka sabse bada time = Sabse zyada NUKSAAN 📉" =================
addScene('c13', 'c15', {
  svg: shop('s5') + `<rect width="${W}" height="${H}" fill="${C.wall}" opacity=".55"/>` + `<g transform="translate(540,780)"><rect x="-430" y="-230" width="860" height="460" rx="34" fill="#fff" stroke="${OL}" stroke-width="6"/>` +
    `<text y="-110" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.text}">Season ka sabse bada time</text><text y="-20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="70" fill="${C.text}">=</text>` +
    `<g data-t="c14" data-k="pop"><text y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="${C.red}">Sabse zyada NUKSAAN 📉</text></g>` +
    `<g data-t="c14+0.3" data-k="pop"><path d="M-300,190 L-150,150 L-30,175 L120,110 L300,40" fill="none" stroke="${C.red}" stroke-width="10" stroke-linecap="round" transform="scale(1,-1) translate(0,-330)"/></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 780, capY: 1300,
  upd(t) {}
});

// ================= S6 ask: "Aapke saath bhi hota hai? HAAN likho 👇" =================
const HAAN = [['HAAN 😭', 230, 720, 'c16+0.3'], ['Har season! 😩', 830, 680, 'c17'], ['HAAN 🙋', 240, 960, 'c17+0.5']];
addScene('c15', 'c18', {
  svg: shop('s6') + `<rect width="${W}" height="${H}" fill="${C.wall}" opacity=".5"/>` + bust('s6r', RS, 560, 1960, 1.15),
  html: `<div class="pill maroon" style="left:540px;top:380px;font-size:44px" data-t="c15">Aapke saath bhi hota hai? <span class="hl">HAAN</span> likho 👇</div>` +
    HAAN.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:46px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.05], fy: 1100, capY: 1180,
  upd(t) { life('s6r', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], R: t > T('c16') ? [100, -170] : [9, -14], hR: 'point', tilt: Math.sin(t * 3) * 3, seed: 5 }); }
});

// ================= S7 "Lekin asli twist abhi baaki hai" =================
addScene('c18', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s7r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c18+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c18">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s7r'), 540, 860, 1, t * 8); }
});

// ================= S8 Kartik lists the shop on Anokhi Reet — "Rameshbhai Rental · Shop Listed ✓" — 💡 =================
const listScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arHeader() +
  `<g transform="translate(0,-170) scale(.9)">${shopBoardSVG('RAMESHBHAI RENTAL', 'open', 460)}</g>` +
  `<g transform="translate(0,40)">${[0, 1, 2].map(i => `<g transform="translate(${-150 + i * 150},0)">${lehengaHangerSVG('', [{ c: C.red, d: C.redDark }, { c: C.pink, d: C.pinkDark }, { c: C.emerald, d: C.emeraldDark }][i], .38)}</g>`).join('')}</g>` +
  `<g transform="translate(0,300)"><g data-t="c21+0.4" data-k="pop"><rect x="-200" y="-50" width="400" height="100" rx="50" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">Shop Listed ✓</text></g></g>`;
addScene('c20', 'c22', {
  svg: shop('s8') + stand('s8k', KARTIK, 300, feet(.8), .8) + stand('s8r', RS, 120, feet(.74), .74) + `<g id="s8ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(750,800) scale(.64)"><g data-t="c20+0.2" data-k="pop">${phoneSVG('s8p', 0, 0, 560, 1000, listScr)}</g></g>` +
    `<g transform="translate(300,360)"><g data-t="c20" data-k="pop" data-bob="6">${bulbSVG(50)}</g></g>`,
  html: pillH(540, 290 + 50, 'c21', '<span class="hl">Rameshbhai Rental</span> · Shop Listed ✓', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) {
    const B = life('s8k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [120, -60], hR: 'fist', L: [9, -14], seed: 6 });
    atHand('s8ph', 's8k', B.hr, 0, -50, 0);
    life('s8r', t, { mouth: t > T('c21') ? 'o' : 'smile', brows: 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 5 });
  }
});

// ================= S9 at home: the customer sees outfit · Size M · ₹ Rent · Photos =================
const seeScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arHeader() +
  `<g transform="translate(0,-170)">${lehengaHangerSVG('', { c: C.pink, d: C.pinkDark, dupatta: '#FFE3EC' }, .62)}</g>` +
  ['📏 Size M', '₹ Rent', '📸 Photos'].map((tx, i) => `<g transform="translate(0,${110 + i * 100})"><g data-t="c23+${(i * .35).toFixed(2)}" data-k="pop"><rect x="-220" y="-40" width="440" height="80" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><text x="-190" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${tx}</text><circle cx="180" cy="0" r="24" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M168,0 L177,9 L192,-9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g>`).join('');
addScene('c22', 'c24', {
  svg: homeBG('s9', { noClock: true }) + sofaSVG(300, FLOOR - 40) + stand('s9g', SHOPPER_F, 260, feet(.78), .78) + `<g id="s9ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(750,800) scale(.64)"><g data-t="c22" data-k="pop">${phoneSVG('s9p', 0, 0, 560, 1000, seeScr)}</g></g>`,
  html: pillH(540, 340, 'c22', '<span class="hl">Ghar baithe</span> 📱', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) {
    const B = life('s9g', t, { mouth: 'grin', brows: 'up', look: [.8, -.2], R: [120, -60], hR: 'fist', L: [9, -14], seed: 7 });
    atHand('s9ph', 's9g', B.hr, 0, -50, 0);
  }
});

// ================= S10 she walks in: "Uncle, ye wala trial karna hai! 😊" — Rameshbhai hands it over =================
addScene('c24', 'c27', {
  svg: shop('s10') + stand('s10r', RS, 300, feet(.82), .82) + `<g id="s10gw">${stand('s10g', SHOPPER_F, 0, 0, .78)}</g><g id="s10ph">${phoneBackSVG(.5)}</g><g id="s10l">${lehengaHangerSVG('', { c: C.pink, d: C.pinkDark, dupatta: '#FFE3EC' }, .5)}</g>`,
  html: bub(680, 450, 520, 'c26', '', '"Uncle, <span class="hl">ye wala trial</span> karna hai!" 😊', 36),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1400,
  upd(t) {
    const g = glide(t, T('c24'), 1.6, 1060, 700, 8), y = feet(.78); tf($('s10gw'), g[0], y + g[1], 1); PL['s10g'] = { x: g[0], y: y + g[1], sc: .78 };
    const G = life('s10g', t, { mouth: t > T('c26') ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.9, 0], L: t > T('c26') ? [120, -60] : [9, -14], hL: 'fist', R: [9, -14], seed: 7 });
    atHand('s10ph', 's10g', G.hl, 0, -50, 0);
    const give = t > T('c26') + 1.2;
    const B = life('s10r', t, { mouth: give ? 'big' : 'smile', brows: 'up', look: [.8, 0], R: give ? [100, -30] : [9, -14], hR: 'fist', L: [9, -14], seed: 5 });
    atHand('s10l', 's10r', B.hr, 60, 0, 0); op($('s10l'), give ? 1 : 0);
  }
});

// ================= S11 "1 customer = 15 minute ✅" — the clock moves slowly =================
addScene('c27', 'c29', {
  svg: shop('s11') + `<rect width="${W}" height="${H}" fill="${C.wall}" opacity=".5"/>` + `<g transform="translate(540,760)">${countdownClockSVG('s11cc', '15 MINUTE ✅', 170)}</g>`,
  html: pillH(540, 340, 'c27', '1 customer = <span class="hl">15 minute</span> ✅', 'gold') + UDA(540, 1120, 'c28'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1300,
  upd(t) { const k = clamp((t - T('c27')) / 2.5); tf($('s11cc-m'), 0, 0, 1, k * 90); }
});

// ================= S12 the crowd is the same — everyone leaves with a bag — "BHEED WAHI… KOI KHAALI HAATH NAHI 😎" =================
addScene('c29', 'c31', {
  svg: shop('s12') + bust('s12r', RS, 540, FLOOR + 120, .95) + counterSVG(FLOOR + 40) + crowd('s12c', .56) + SHOPPERS.map((_, i) => `<g id="s12bag${i}">${bagSVG()}</g>`).join('') +
    banner('s12b', 540, 440, 'c29', 'BHEED WAHI… KOI KHAALI HAATH NAHI 😎', '#C0262D', '#fff', 980, -3, '', 42),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1370,
  upd(t) {
    life('s12r', t, { pivot: 0, mouth: 'big', brows: 'up', look: [Math.sin(t * 2) * .6, 0], seed: 5 });
    SHOPPERS.forEach((_, i) => { const B = life('s12c' + i, t, { mouth: 'grin', brows: 'up', look: [i < 3 ? .6 : -.6, 0], R: [40, -20], hR: 'fist', L: [9, -14], seed: i + 2 }); atHand('s12bag' + i, 's12c' + i, B.hr, 0, 40, 0, .4); });
  }
});

// ================= S13 end card: logo, "DUKAAN ONLINE LAO 🏪", comment box typing SHOP → Post =================
addScene('c31', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,960)"><g data-t="c32" data-k="pop">${commentBoxSVG('s13cb', 760)}</g></g>` + sparks([[150, 560], [930, 560]], 'c31') + bust('s13r2', RS, 260, 1960, .95),
  html: `<img id="s13wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` + pillH(540, 680, 'c31+0.3', 'DUKAAN ONLINE LAO 🏪', 'gold big') + pillH(540, 1090, 'c33+0.4', 'Comment <span class="hl">SHOP</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s13r'), 540, 760, 1, t * 5);
    commentType('s13cb', t, T('c33') + .3, 'SHOP', 760, 5);
    life('s13r2', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c31')), hR: 'open', seed: 5 });
  }
});

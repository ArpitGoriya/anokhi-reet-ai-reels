// ===== Bhaiya ki girlfriend ne mera lehenga pehna tha (peach arch, cream flashback, pink end card; two voices) =====
// Open loops: "aage jo hua… bhai ko tag" and "asli twist". App name only at the end; phone cards show "? ? ?".
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const SS = SNEHA.suit, SL = SNEHA.lehenga, RO = ROHAN, KG = KAVYA_G;
const cream = id => homeBG(id, { noClock: true, noShelf: true, noWindow: true }) + buntingSVG(250);
const listCard = at => `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-130)">${lehengaHangerSVG('', PINK_LEH_S, .62)}</g>` +
  `<text y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">Pink Lehenga</text>` +
  `<g transform="translate(0,310)"><g data-t="${at}" data-k="pop"><rect x="-210" y="-56" width="420" height="112" rx="56" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">Rent par ✓</text></g></g>`;

// ================= S1-S2 hook at the arch: Bhaiya introduces Kavya — in Sneha's pink lehenga — "MERA lehenga?! 😳" =================
addScene(0, 'c5', {
  svg: archStageBG('s1') + `<circle cx="620" cy="800" r="340" fill="url(#glow)" opacity=".7"/>` + stand('s1s', SS, 200, feet(.78), .78) + stand('s1k', KG, 560, feet(.78), .78) + stand('s1r', RO, 900, feet(.8), .8) +
    sparks([[470, 540], [660, 520]], '0.3'),
  html: `<div class="title" style="top:420px;font-size:70px;-webkit-text-stroke-color:#4a0002" data-t="-1" data-out="c3">Bhaiya ki girlfriend… <span class="g">MERA</span> lehenga?! 😳</div>` +
    pillH(540, 340, 'c3', '<span class="hl">Bhai ko tag</span> karoge 😂', 'gold') +
    [['Wahi rang ✓', 330, 'c3+0.5'], ['Wahi kaam ✓', 750, 'c4']].map(([t, x, at]) => pillH(x, 460, at, `<span style="font-size:34px">${t}</span>`, 'green')).join(''),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1300,
  upd(t) {
    const us = t > T('c3');
    life('s1r', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [9, -14], L: [110, 70], hL: 'open', seed: 3 });
    life('s1k', t, { mouth: 'smile', brows: 'up', blush: .5, look: [-.3, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 2 });
    life('s1s', t, { mouth: us ? talkMouth(t, true) : 'shock', brows: 'up', look: us ? [0, 0] : [.9, 0], sweat: us ? 0 : .6, R: us ? [9, -14] : THINK, hR: 'open', L: us ? [9, -14] : THINK, hL: 'open', seed: 1 });
  }
});

// ================= S3 flashback (cream): last year — cousin's sangeet — ₹30,000 — 1 baar — "mauka hi nahi mila" =================
addScene('c5', 'c10', {
  svg: cream('s3') + `<circle cx="540" cy="780" r="380" fill="url(#glow)" opacity=".7"/>` + stand('s3s', SL, 520, feet(.84), .84) +
    `<g transform="translate(830,600)"><g data-t="c6" data-swing="9">${priceTagSVG('s3tag', '₹30,000', 0, 0, { fs: 40 })}</g></g>` +
    `<g transform="translate(250,560)"><g data-t="c7+0.1" data-k="pop" data-out="c7+0.7">${flashSVG(90)}</g></g>` + flash('s3fl') + flashbackFrameSVG(),
  html: pillH(540, 330, 'c5', '⏪ <span class="hl">Pichle saal…</span> cousin ki sangeet 💃', 'gold') + UDA(830, 760, 'c6+0.3') + pillH(540, 1200, 'c7+0.4', '📸 1 baar ✓', 'green', 'c8+0.3') +
    bub(540, 460, 640, 'c8+0.4', '', '"Dobara pehnne ka <span class="hl">mauka hi nahi</span> mila…" 😩', 38),
  noWm: true, cam: [1.05, 1], fy: 800,
  upd(t) {
    const pose = t > T('c7') && t < T('c8'), sad = t > T('c8');
    life('s3s', t, { mouth: sad ? 'worry' : (pose ? 'grin' : 'smile'), brows: sad ? 'worry' : 'up', look: pose ? [-.7, 0] : [0, 0], tilt: pose ? -5 : 0, R: pose ? [150, -30] : [9, -14], hR: 'two', L: [9, -14], seed: 1 });
    const fl = t - T('c7') - .1; op($('s3fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .7 : 0);
  }
});

// ================= S4 Sneha lists it: phone card "Pink Lehenga · Rent par ✓" (app name hidden) =================
addScene('c10', 'c12', {
  svg: cream('s4') + `<g transform="translate(220,560)">${lehengaHangerSVG('', PINK_LEH_S, .66)}</g>` + stand('s4s', SS, 330, feet(.76), .76) + `<g id="s4ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(770,820) scale(.66)"><g data-t="c10" data-k="pop">${phoneSVG('s4pp', 0, 0, 560, 1000, listCard('c11+0.2'))}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    const B = life('s4s', t, { speak: true, brows: 'up', look: [.6, -.2], R: [120, -60], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s4ph', 's4s', B.hr, 0, -50, 8);
  }
});

// ================= S5 "Lekin asli twist toh ab aaya" =================
addScene('c12', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s5r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c12+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c12">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s5r'), 540, 860, 1, t * 8); }
});

// ================= S6 the arch: Kavya, a shy smile — "Online rent pe liya… sabse pyaara laga 🥰" =================
addScene('c14', 'c17', {
  svg: archStageBG('s6') + `<circle cx="620" cy="800" r="340" fill="url(#glow)" opacity=".7"/>` + stand('s6s', SS, 220, feet(.78), .78) + stand('s6k', KG, 640, feet(.84), .84) + floatHeartsSVG('s6h', 5, 900, 1000),
  html: bub(620, 420, 640, 'c15', '', 'Kavya: "<span class="hl">Online rent pe liya…</span> sabse pyaara laga" 🥰', 38),
  noWm: true, cam: [1, 1.05], fy: 780,
  upd(t) {
    const talk = t > T('c15');
    life('s6k', t, { mouth: talk ? talkMouth(t, true) : 'shy', brows: 'up', blush: .9, closed: !talk && Math.floor(t * 1.5) % 2 === 0, look: [-.3, .4], tilt: -6 + Math.sin(t * 3) * 3, R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 2 });
    life('s6s', t, { mouth: talk ? 'o' : 'flat', brows: 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 1 });
    floatHearts('s6h', 5, t, T('c15') + .3);
  }
});

// ================= S7 Sneha's phone: booking history — "Pink Lehenga · pichle hafte" lights up — 😳 + 💡 =================
const histScr = bookingHistoryScreen([['Blue Kurti', '2 mahine pehle'], ['Pink Lehenga', 'pichle hafte'], ['Yellow Saree', '3 mahine pehle']], 1, 'c18');
addScene('c17', 'c20', {
  svg: archStageBG('s7') + stand('s7s', SS, 250, feet(.8), .8) + `<g id="s7ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(740,820) scale(.7)"><g data-t="c17" data-k="pop">${phoneSVG('s7pp', 0, 0, 560, 1000, histScr)}</g></g>` +
    `<g transform="translate(250,380)"><g data-t="c19" data-k="pop" data-bob="6">${bulbSVG(50)}</g></g>`,
  html: pillH(560, 1270, 'c19', '<span class="hl">Wahi lehenga!</span> 😳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1420,
  upd(t) {
    const shock = t > T('c18') + .3;
    const B = life('s7s', t, { mouth: shock ? 'shock' : 'flat', brows: 'up', look: [.8, .2], sweat: shock && t < T('c19') ? .6 : 0, R: [120, -60], hR: 'fist', L: shock ? THINK : [9, -14], hL: 'open', y: hop(t, T('c18') + .3), seed: 1 });
    atHand('s7ph', 's7s', B.hr, 0, -50, 8);
  }
});

// ================= S8 Bhaiya laughs: "Isliye toh pasand aayi… bilkul teri jaisi choice hai! 😂" =================
addScene('c20', 'c23', {
  svg: archStageBG('s8') + stand('s8s', SS, 220, feet(.78), .78) + stand('s8k', KG, 520, feet(.78), .78) + stand('s8r', RO, 880, feet(.82), .82),
  html: bub(620, 420, 700, 'c21', '', 'Bhaiya: "<span class="hl">Isliye toh pasand aayi…</span> bilkul teri jaisi choice hai!" 😂', 36),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const talk = t > T('c21');
    life('s8r', t, { mouth: talk ? talkMouth(t, true) : 'big', brows: 'up', closed: !talk, look: [-.8, 0], tilt: Math.sin(t * 8) * 4, R: [60, -100], hR: 'fist', L: [110, 70], hL: 'point', seed: 3 });
    life('s8k', t, { mouth: 'shy', brows: 'up', blush: .9, look: [-.6, .3], R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 2 });
    life('s8s', t, { mouth: talk ? 'big' : 'grin', brows: 'up', look: [.8, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 1 });
  }
});

// ================= S9 Mummy walks in and hugs Kavya — hearts — "Mummy ko bahu mili 💕" =================
addScene('c23', 'c24', {
  svg: archStageBG('s9') + stand('s9s', SS, 180, feet(.76), .76) + stand('s9k', KG, 620, feet(.8), .8) + `<g id="s9mw">${stand('s9m', MUMMY_S, 0, 0, .8)}</g>` +
    `<g transform="translate(700,600)">${heartBurstSVG('s9hb', 10)}</g>`,
  html: pillH(540, 340, 'c23+0.3', 'Mummy ko <span class="hl">bahu</span> mili 💕', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const g = glide(t, T('c23'), .9, 1240, 830, 10), y = feet(.8); tf($('s9mw'), g[0], y + g[1], 1); PL['s9m'] = { x: g[0], y: y + g[1], sc: .8 };
    const hug = t > T('c23') + .9;
    life('s9m', t, { mouth: 'big', brows: 'up', closed: hug, look: [-.8, 0], tilt: hug ? -6 : 0, L: hug ? [140, 10] : [9, -14], hL: 'open', R: [9, -14], seed: 4 });
    life('s9k', t, { mouth: hug ? 'grin' : 'o', brows: 'up', blush: .9, closed: hug, look: [.8, 0], tilt: hug ? 6 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 2 });
    life('s9s', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 1 });
    heartBurst('s9hb', 10, t, T('c23') + 1);
  }
});

// ================= S10 Sneha winks — "Sneha ko kamaai ₹3,000 💰" (Udaharan) — drawn listing card — "bhabhi bhi meri choice ki 😎" =================
addScene('c24', 'c25', {
  svg: cream('s10') + `<circle cx="300" cy="800" r="360" fill="url(#glow)" opacity=".7"/>` + stand('s10s', SS, 300, feet(.76), .76) +
    `<g transform="translate(790,860) scale(.56)"><g data-t="c24+0.2" data-k="pop">${phoneSVG('s10pp', 0, 0, 560, 1000, listCard('-1'))}</g></g>` + sparks([[560, 540], [980, 560]], 'c24+0.4'),
  html: pillH(540, 340, 'c24', 'Sneha ko kamaai <span class="hl">₹3,000</span> 💰', 'gold') + UDA(790, 1220, 'c24+0.5') +
    `<div class="title" style="top:480px;font-size:58px;-webkit-text-stroke-color:#4a0002" data-t="c24+1.0">Lehenga mera… <span class="g">bhabhi bhi</span> meri choice ki 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1400,
  upd(t) { life('s10s', t, { mouth: 'grin', brows: 'up', wink: t > T('c24') + 1, look: [0, 0], tilt: 6, R: [60, -110], hR: 'two', L: [9, -14], seed: 1 }); }
});

// ================= S11 pink end card: logo, "Apne outfits rent par do, aur kamao ✨", comment box typing RENT; Sneha waves =================
addScene('c25', 9999, {
  svg: `<defs><linearGradient id="s11pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE4EC"/><stop offset="1" stop-color="#F6B4C8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s11pk)"/>` +
    rosettes('s11r', 540, 760, .16, C.red) + `<g transform="translate(540,1030)"><g data-t="c27" data-k="pop">${commentBoxSVG('s11cb', 760)}</g></g>` +
    sparks([[150, 600], [930, 600]], 'c25') + bust('s11s', SS, 230, 1960, .95),
  html: `<img id="s11wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:790px;width:860px;font-size:46px" data-t="c25+0.2">Apne outfits <span class="hl">rent par do,</span> aur kamao ✨</div>` +
    pillH(540, 1170, 'c28', 'Comment <span class="hl">RENT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1320,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 5);
    commentType('s11cb', t, T('c28') + .3, 'RENT', 760, 5);
    life('s11s', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c25')), hR: 'open', seed: 1 });
  }
});

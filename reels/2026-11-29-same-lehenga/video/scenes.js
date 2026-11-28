// ===== Aapko mera lehenga pasand aaya? Rent par liya hai! (peach arch, cream flashback with bunting, purple "Asli baat") =====
// Open loops: "kyun hua… has padoge" and "asli twist". App name only at the end.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const NSUIT = NEHA_L.suit, NLH = NEHA_L.lehenga;
const PINK_LEH = { c: '#F06A9A', d: '#D04F80', dupatta: '#FFD3E2' };
const cream = id => homeBG(id, { noClock: true, noShelf: true, noWindow: true }) + buntingSVG(250);
const twirl = (t, t0) => Math.sin((t - t0) * 7) * 6;

// ================= S1 hook: the arch — Neha shocked, the girl twirls in Neha's pink lehenga; Wahi rang ✓ kaam ✓ dupatta ✓ =================
addScene(0, 'c8', {
  svg: archStageBG('s1') + `<circle cx="700" cy="800" r="340" fill="url(#glow)" opacity=".7"/>` + stand('s1n', NSUIT, 270, feet(.8), .8) + stand('s1g', PINK_GIRL, 740, feet(.8), .8) +
    sparks([[620, 520], [880, 560]], '0.3'),
  html: `<div class="title" style="top:330px;font-size:84px;-webkit-text-stroke-color:#4a0002" data-t="-1" data-out="c6"><span class="g">MERA</span> lehenga?! 😳</div>` +
    [['Wahi rang ✓', 200, 'c3'], ['Wahi kaam ✓', 520, 'c4'], ['Wahi dupatta ✓', 840, 'c5']].map(([t, x, at]) => pillH(x, 450, at, `<span style="font-size:32px">${t}</span>`, 'green', 'c6')).join('') +
    pillH(540, 330, 'c6', 'Kyun? <span class="hl">End mein has padoge</span> 😂', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const us = t > T('c6');
    life('s1n', t, { mouth: us ? talkMouth(t, true) : 'shock', brows: 'up', look: us ? [0, 0] : [.9, 0], sweat: us ? 0 : .6, R: us ? [9, -14] : THINK, hR: 'open', L: us ? [9, -14] : THINK, hL: 'open', seed: 1 });
    life('s1g', t, { mouth: 'big', brows: 'up', look: [-.2, 0], tilt: twirl(t, 0), R: [150, 40], L: [150, 40], hR: 'open', hL: 'open', y: hop(t % 1.6, .2, 14), seed: 2 });
  }
});

// ================= S2 flashback (cream, bunting): last year — ₹18,000 lehenga, worn once, photos =================
addScene('c8', 'c13', {
  svg: cream('s2') + `<circle cx="540" cy="780" r="380" fill="url(#glow)" opacity=".7"/>` + stand('s2n', NLH, 520, feet(.84), .84) +
    `<g transform="translate(820,600)"><g data-t="c10" data-swing="9">${priceTagSVG('s2tag', '₹18,000', 0, 0, { fs: 40 })}</g></g>` +
    `<g transform="translate(250,560)"><g data-t="c11+0.1" data-k="pop" data-out="c11+0.7">${flashSVG(90)}</g></g>` + flash('s2fl') +
    `<g transform="translate(220,860) rotate(-6) scale(.46)"><g data-t="c12" data-k="pop">${polaroidSVG(700, 820, '1 baar 📸')}${bust('s2np', NLH, 0, 300, .8)}</g></g>` + flashbackFrameSVG(),
  html: pillH(540, 330, 'c8', '⏪ <span class="hl">Pichle saal…</span>', 'gold') + UDA(820, 760, 'c10+0.3') + pillH(540, 1200, 'c11+0.4', '📸 1 baar ✓', 'green'),
  noWm: true, cam: [1.05, 1], fy: 800,
  upd(t) {
    life('s2n', t, { mouth: t > T('c11') ? 'grin' : 'smile', brows: 'up', look: t > T('c11') ? [-.7, 0] : [0, 0], tilt: t > T('c11') ? -5 : 0, R: t > T('c11') ? [150, -30] : [9, -14], hR: 'two', L: [9, -14], seed: 1 });
    life('s2np', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], seed: 1 });
    const fl = t - T('c11') - .1; op($('s2fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .7 : 0);
  }
});

// ================= S3 "Ab dobara kaise pehnu?" — into the almari =================
addScene('c13', 'c16', {
  svg: cream('s3') + almirahSVG('s3a', 300, FLOOR + 20, 1.15) + stand('s3n', NSUIT, 760, feet(.8), .8) + `<g id="s3l">${lehengaHangerSVG('', PINK_LEH, .62)}</g>`,
  html: bub(620, 420, 640, 'c13', 'c15-0.05', '"<span class="hl">Ab dobara kaise pehnu?</span> Sabne photos mein dekh liya hai!" 😩', 36) +
    pillH(300, 470, 'c15+0.4', 'Almari mein… 📦', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const k = P(t, T('c15'), .7, E.io), shut = P(t, T('c15') + .6, .4, E.io);
    tf($('s3a-dL'), 0, 0, lerp(.13, 1, shut), 0, -150, 0, 1); tf($('s3a-dR'), 0, 0, lerp(.13, 1, shut), 0, 150, 0, 1);
    const A = life('s3n', t, { mouth: t < T('c15') ? talkMouth(t, true) : 'worry', brows: 'worry', look: t < T('c15') ? [0, .2] : [-.8, 0], R: [9, -14], L: [120, -60], hL: 'fist', seed: 1 });
    const p = toScene('s3n', A.hl); tf($('s3l'), lerp(p[0] - 40, 300, k), lerp(p[1] + 120, 650, k), lerp(1, .8, k)); op($('s3l'), 1 - P(t, T('c15') + .7, .3));
  }
});

// ================= S4 the idea: 💡 "Kyun na ise rent par de doon?" — photo — phone card (app name hidden) =================
const rentScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-130)">${lehengaHangerSVG('', PINK_LEH, .62)}</g>` +
  `<text y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">Pink Lehenga</text>` +
  `<g transform="translate(0,310)"><g data-t="c19+0.3" data-k="pop"><rect x="-200" y="-56" width="400" height="112" rx="56" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">Rent par ✓</text></g></g>`;
addScene('c16', 'c20', {
  svg: cream('s4') + `<g transform="translate(220,560)">${lehengaHangerSVG('', PINK_LEH, .66)}</g>` + stand('s4n', NSUIT, 330, feet(.76), .76) + `<g id="s4ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(330,330)"><g data-t="c16+0.2" data-k="pop" data-bob="6" data-out="c18">${bulbSVG(55)}</g></g>` +
    `<g transform="translate(220,600)"><g data-t="c18+0.1" data-k="pop" data-out="c18+0.6">${flashSVG(90)}</g></g>` +
    `<g transform="translate(770,820) scale(.66)"><g data-t="c19-0.1" data-k="pop">${phoneSVG('s4p', 0, 0, 560, 1000, rentScr)}</g></g>`,
  html: bub(700, 460, 520, 'c16+0.3', 'c18-0.05', '"Kyun na ise <span class="hl">rent par</span> de doon?" 💡', 38),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    const shoot = t > T('c18') - .2;
    const B = life('s4n', t, { mouth: shoot ? 'smile' : talkMouth(t, true), brows: 'up', look: shoot ? [-.6, -.2] : [.5, -.4], R: shoot ? [60, -170] : THINK, hR: shoot ? 'fist' : 'point', L: [9, -14], seed: 1 });
    atHand('s4ph', 's4n', B.hr, 0, -50, 0); op($('s4ph'), shoot ? 1 : 0);
  }
});

// ================= S5 "Lekin asli twist toh ab aaya" =================
addScene('c20', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s5r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c20+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c20">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s5r'), 540, 860, 1, t * 8); }
});

// ================= S6-S8 the arch: the girl walks up — "Rent par liya hai!" — the booking message — both laugh =================
addScene('c22', 'c32', {
  svg: archStageBG('s6') + `<circle cx="540" cy="800" r="380" fill="url(#glow)" opacity=".6"/>` + stand('s6n', NSUIT, 300, feet(.8), .8) + `<g id="s6gw">${stand('s6g', PINK_GIRL, 0, 0, .8)}</g>` +
    `<g transform="translate(540,460) scale(.85)"><g data-t="c26" data-k="pop" data-out="c29">${notifSVG('Booking · pichle hafte', '🔔 Nayi booking! Pink Lehenga', 720)}</g></g>` +
    `<g transform="translate(160,640)"><g data-t="c27+0.6" data-k="pop" data-bob="6" data-out="c29">${bulbSVG(50)}</g></g>` + floatHeartsSVG('s6h', 8, 540, 1000) + sparks([[540, 470], [180, 600], [900, 600]], 'c30'),
  html: bub(690, 420, 560, 'c23+0.4', 'c26-0.05', '"<span class="hl">Aapko mera lehenga pasand aaya?</span> Rent par liya hai!" 😍', 36) +
    `<div class="bubble" style="left:540px;top:400px;width:860px;font-size:40px" data-t="c30">Lehenga wahi, tareef wahi… <span class="hl">kamaai Neha ki</span> 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const g = glide(t, T('c22'), 1.8, 1240, 730, 10), gy = feet(.8);
    tf($('s6gw'), g[0], gy + g[1], 1); PL['s6g'] = { x: g[0], y: gy + g[1], sc: .8 };
    const girlTalk = t > T('c24') && t < T('c26'), laugh = t > T('c29');
    life('s6g', t, { mouth: girlTalk ? talkMouth(t, true) : (laugh ? 'big' : 'grin'), brows: 'up', look: [-.8, 0], tilt: girlTalk ? twirl(t, T('c24')) : 0, closed: laugh && t > T('c30'),
      R: girlTalk ? [150, 40] : [9, -14], L: girlTalk ? [150, 40] : [9, -14], hR: 'open', hL: 'open', y: laugh ? hop(t, T('c30'), 16) : 0, seed: 2 });
    const remember = t > T('c26') && t < T('c29');
    life('s6n', t, { mouth: remember ? (t > T('c27') + .6 ? 'o' : 'shock') : (t > T('c28') ? 'big' : 'flat'), brows: 'up', look: remember ? [-.3, -.5] : [.8, 0], closed: laugh && t > T('c30') + .3,
      R: laugh ? CLASP : [9, -14], L: remember ? THINK : (laugh ? CLASP : [9, -14]), hL: 'point', hR: 'open', blush: laugh ? .6 : 0, seed: 1 });
    floatHearts('s6h', 8, t, T('c29'));
  }
});

// ================= S9 purple "Asli baat 👇": almari = sirf jagah · rent par = khushi + kamaai =================
const scard = (y, txt, at, fill) => `<g transform="translate(540,${y})"><g data-t="${at}" data-k="pop"><rect x="-420" y="-80" width="840" height="160" rx="30" fill="${fill}" stroke="${OL}" stroke-width="6"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.text}">${txt}</text></g></g>`;
addScene('c32', 'c37', {
  svg: `<defs><linearGradient id="s9pu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4B2A6E"/><stop offset="1" stop-color="#2A1640"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s9pu)"/>` +
    rosettes('s9r', 540, 860, .1, '#C9A6E8') + scard(720, 'Almari mein = sirf jagah 📦', 'c32+0.2', '#EDE6F5') + scard(960, 'Rent par = khushi + kamaai 💰', 'c34', C.gold) +
    `<g transform="translate(540,840)"><g data-t="c34" data-k="pop"><text text-anchor="middle" font-size="60">⬇️</text></g></g>`,
  html: `<div class="title" style="top:430px;font-size:110px" data-t="c32">Asli <span class="g">baat</span> 👇</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { tf($('s9r'), 540, 860, 1, t * 5); }
});

// ================= S10 pink end card: logo, "Apne outfits rent par do, aur kamao ✨", comment box typing OUTFIT; Neha waves =================
addScene('c37', 9999, {
  svg: `<defs><linearGradient id="s10pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE4EC"/><stop offset="1" stop-color="#F6B4C8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s10pk)"/>` +
    rosettes('s10r', 540, 760, .16, C.red) + `<g transform="translate(540,960)"><g data-t="c39" data-k="pop">${commentBoxSVG('s10cb', 760)}</g></g>` +
    sparks([[150, 600], [930, 600]], 'c37') + bust('s10n', NSUIT, 230, 1960, .95),
  html: `<img id="s10wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:690px;width:860px;font-size:46px" data-t="c37+0.2">Apne outfits <span class="hl">rent par do,</span> aur kamao ✨</div>` +
    pillH(540, 1100, 'c40', 'Comment <span class="hl">OUTFIT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s10r'), 540, 760, 1, t * 5);
    commentType('s10cb', t, T('c40') + .4, 'OUTFIT', 760, 6);
    life('s10n', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c37')), hR: 'open', seed: 1 });
  }
});

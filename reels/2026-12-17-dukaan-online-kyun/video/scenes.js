// ===== Rental dukaan hai? Online aana kyun zaroori hai 🏪📲 (male voice) =====
// Shop owner Rakeshbhai (RAKESH_S) narrates, calm business advice; customer Disha (DISHA_S); walk-ins (SHOP_WALKINS).
// The SAME shop "Rakesh Dresses" empty (S1, S4) and busy (S9). A small "Rental shop owners 🏪" strip stays on top.
// Full bodies in every scene. App = "ek app" / "? ? ?"; the name only at the reveal. Brand-safe offer line, no amounts.
const RK = RAKESH_S, DS = DISHA_S;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const STRIP = '';
const LBL = (at, html, out = '', top = 350, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = id => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="#BFE3F2"/></g>`;
const SHOP = id => rentalShopBG(id, { sign: 'Rakesh Dresses', signY: 520, rackY: 640, mirrorY: 830 });
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🏪 Rakesh Dresses', 'Lehenga', 'Size'], pick: 0, looks: [{ c: C.lehenga, d: C.lehengaDark, dupatta: '#F2A08F' }, { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, { c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, { c: '#7A4FA0', d: '#5D3A7E', dupatta: '#C9BEF0' }] });

// ================= S1 Rakesh Dresses, empty: Rakeshbhai raises a hand — "Rental dukaan hai? 🏪 Ye ZAROOR suno 👂" =================
addScene(0, 'c2', {
  svg: SHOP('s1') + stand('s1a', RK, 760, feet(.8), .8) + `<g id="s1fly">${flySVG()}</g>`,
  html: STRIP + `<div class="title" style="top:350px;font-size:48px" data-t="-1">Rental dukaan hai? 🏪<br>Ye <span class="g">ZAROOR</span> suno 👂</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    flyBuzz($('s1fly'), t, 330, 900, 70);
    life('s1a', t, { mouth: talkMouth(t, true), brows: 'up', look: [0, 0], R: [150, -150], hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S2 Disha at home: the search bar types "lehenga on rent near me"; chips Outfit · Size · Rent =================
addScene('c2', 'c4', {
  svg: HOME('s2h') + sofaSVG(560, FLOOR - 30) + stand('s2d', DS, 250, feet(.72), .72) + `<g id="s2ph">${MINIPHONE('s2m')}</g>` +
    `<g transform="translate(540,480)"><g data-t="c2+0.1" data-k="pop">${searchBarSVG('s2sb', 820)}</g></g>` +
    ['Outfit 👗', 'Size 📏', 'Rent 🏷️'].map((c, i) => `<g transform="translate(780,${620 + i * 90})"><g data-t="c3+${(.3 + i * .3).toFixed(2)}" data-k="pop">${tagPillSVG(c, '#FFF2DF')}</g></g>`).join(''),
  html: STRIP + LBL('c2', 'Customer pehle <span class="hl">PHONE</span> pe dhoondhta hai 📱', '', 350, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    searchType('s2sb', t, T('c2') + .3, 'lehenga on rent near me', 820);
    const A = life('s2d', t, { mouth: 'smile', brows: 'up', look: [.5, .4], R: [60, -165], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s2ph', 's2d', A.hr, 0, -20, 0, 1);
  }
});

// ================= S3 her screen: three shop cards; she taps one and heads out — "Jo DIKHTA hai, wahi BIKTA hai 👀" =================
addScene('c4', 'c5', {
  svg: HOME('s3h') + `<g id="s3dw">${stand('s3d', DS, 0, feet(.7), .7)}</g>` + `<g transform="translate(700,800) scale(.66)">${phoneSVG('s3ph', 0, 0, 560, 1000, shopListScreen('s3l', ['Shree Fashion', 'Navrang Rentals', 'Krishna Dresses']))}</g>`,
  html: STRIP + LBL('c4', 'Jo <span class="hl">DIKHTA</span> hai, wahi <span class="hl">BIKTA</span> hai 👀', '', 350, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    [0, 1, 2].forEach(i => op($(`s3l-k${i}`), P(t, T('c4') + .2 + i * .3, .2)));
    const tk = t - T('c4') - 1.4; op($('s3l-tap'), tk > 0 && tk < .5 ? 1 - tk / .5 : 0);
    const go = P(t, T('c4') + 2, 1, E.in); tf($('s3dw'), lerp(230, -260, go), -Math.abs(Math.sin(t * 7)) * 10 * (go > 0 && go < 1 ? 1 : 0));
    life('s3d', t, { mouth: 'grin', brows: 'up', look: [go > 0 ? -.8 : .8, 0], R: [150, -60], hR: 'point', L: [9, -14], seed: 3 });
  }
});

// ================= S4 the street: Rakesh Dresses full but empty (a fly 🪰); Disha walks past it, eyes on her phone =================
addScene('c5', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="${C.sky}"/><path d="M70,150 q30,-30 70,-10 q30,-20 60,6 q20,4 14,22 h-150 z" fill="#fff" opacity=".9"/>` +
    `<g transform="translate(270,${FLOOR})">${shopFrontSVG('Rakesh Dresses', { wall: '#E8C38A' })}</g><g transform="translate(810,${FLOOR})">${shopFrontSVG('Shree Fashion', { wall: '#8FB7D6', awn: '#3D5A80' })}</g>` +
    `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#BDB4A8"/><rect y="${FLOOR + 60}" width="${W}" height="${H - FLOOR}" fill="#6E6A66"/>` +
    stand('s4a', RK, 200, feet(.6), .6) + `<g id="s4fly">${flySVG()}</g>` + `<g id="s4dw">${stand('s4d', DS, 0, feet(.62), .62)}</g>` + `<g id="s4ph">${MINIPHONE('s4m')}</g>` + EMO('s4e', 200, 860, '😩', 60),
  html: STRIP + LBL('c5', 'Maal achha ✅ · Online nahi ❌', 'c6-0.05', 350, 42) + LBL('c6', '= Customer <span class="hl">NAHI</span> 😩', '', 350, 46),
  noWm: true, cam: [1, 1.02], fy: 860, capY: 1300,
  upd(t) {
    flyBuzz($('s4fly'), t, 300, 820, 60);
    const w = P(t, T('c5') + .3, 3.6); tf($('s4dw'), lerp(-120, 860, w), -Math.abs(Math.sin(t * 7)) * 8 * (w < 1 ? 1 : 0));
    const D = life('s4d', t, { mouth: 'smile', brows: 'up', look: [.4, .5], R: [60, -165], hR: 'fist', L: [9, -14], seed: 3 }); atHand('s4ph', 's4d', D.hr, 0, -20, 0, 1);
    life('s4a', t, { mouth: t > T('c6') ? 'worry' : 'smile', brows: t > T('c6') ? 'worry' : 'up', look: [w * 1.6 - .8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 5 });
    popIn('s4e', t, T('c6') + .4);
  }
});

// ================= S5 Rakeshbhai takes out his phone: "? ? ?" app with "Rakesh Dresses" and his outfits =================
addScene('c7', 'c8', {
  svg: SHOP('s5') + `<rect width="${W}" height="${H}" fill="#FFF8EC" opacity=".55"/>` + stand('s5a', RK, 220, feet(.7), .7) + `<g transform="translate(680,830) scale(.66)">${phoneSVG('s5ph', 0, 0, 560, 1000, PICK('s5p'))}</g>`,
  html: STRIP + LBL('c7', 'Ek <span class="hl">app</span> pe apni dukaan list karo 📲', '', 350, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    chipOnAR('s5p', 0, P(t, T('c7') + .2, .15)); [0, 1, 2, 3].forEach(i => op($(`s5p-r${i}`), P(t, T('c7') + .3 + i * .2, .2)));
    life('s5a', t, { mouth: talkMouth(t, t < T('c8') - .3), brows: 'up', look: [.7, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S6 Disha at home: his outfits → taps a lehenga → "📅 Appointment Booked ✓" =================
addScene('c8', 'c10', {
  svg: HOME('s6h') + sofaSVG(560, FLOOR - 30) + stand('s6d', DS, 220, feet(.7), .7) + `<g transform="translate(680,830) scale(.66)">${phoneSVG('s6ph', 0, 0, 560, 1000, PICK('s6p'))}</g>` +
    `<g transform="translate(680,1110)"><g data-t="c9+0.2" data-k="pop">${toastSVG('📅 Appointment Booked ✓', 560)}</g></g>`,
  html: STRIP + LBL('c8', '📲 Customer <span class="hl">dekhta</span> hai', 'c9-0.05', 350, 42) + LBL('c9', '📅 <span class="hl">Appointment</span> ✓', '', 350, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  init() { chipOnAR('s6p', 0, 1); [0, 1, 2, 3].forEach(i => op($(`s6p-r${i}`), 1)); },
  upd(t) {
    op($('s6p-sel'), P(t, T('c8') + 1.6, .2)); op($('s6p-bk'), P(t, T('c9'), .25));
    life('s6d', t, { mouth: 'grin', brows: 'up', look: [.7, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S7 she walks into Rakesh Dresses holding up her phone; he pulls the same lehenga off the rack =================
addScene('c10', 'c11', {
  svg: SHOP('s7') + stand('s7a', RK, 760, feet(.8), .8) + `<g id="s7l">${lehengaHangerSVG('', { c: C.lehenga, d: C.lehengaDark, dupatta: '#F2A08F' }, .6)}</g>` +
    `<g id="s7dw">${stand('s7d', DS, 0, feet(.76), .76)}</g>` + `<g id="s7ph">${MINIPHONE('s7m')}</g>` + sparks([[560, 700], [900, 640]], 'c10+1'),
  html: STRIP + LBL('c10', '🏪 Seedha <span class="hl">AAPKI</span> dukaan', '', 350, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    tf($('s7dw'), lerp(-150, 330, P(t, T('c10'), .9, E.out)), 0);
    const D = life('s7d', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [150, -150], hR: 'fist', L: [9, -14], seed: 3 }); atHand('s7ph', 's7d', D.hr, 0, -30, 0, 1.3);
    const A = life('s7a', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: [150, -110], hL: 'fist', seed: 5 }); atHand('s7l', 's7a', A.hl, -10, 70, 0, 1);
  }
});

// ================= S8 "Shuru karna aasaan": Rakeshbhai counts; a plain green chat sends photos ✓✓; three badges =================
addScene('c11', 'c12', {
  svg: SHOP('s8') + `<rect width="${W}" height="${H}" fill="#FFF8EC" opacity=".6"/>` + stand('s8a', RK, 230, feet(.74), .74) +
    `<g transform="translate(720,660) scale(.5)">${phoneSVG('s8ph', 0, 0, 560, 1000, waChatScreen(['c11+0.3', 'c11+0.9', 'c11+1.6'], '? ? ?'))}</g>` +
    ['✅ WhatsApp se shuru', '✅ Apni city ke customers', '✅ Aasaan setup'].map((b, i) => `<g transform="translate(720,${950 + i * 70})"><g data-t="c11+${(1.2 + i * .5).toFixed(2)}" data-k="pop">${tagPillSVG(b, '#E8F6EC')}</g></g>`).join(''),
  html: STRIP + LBL('c11', 'Shuru karna <span class="hl">AASAAN</span> 👍', '', 350, 44),
  noWm: true, cam: [1, 1.02], fy: 860, capY: 1230,
  upd(t) {
    const n = clamp(Math.floor((t - T('c11') - 1) / .5), 0, 3);
    life('s8a', t, { mouth: talkMouth(t, t < T('c12') - .3), brows: 'up', look: [0, 0], R: [150, -150], hR: n >= 3 ? 'open' : 'point', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s9p', 0, 0, 560, 1000, PICK('s9a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c12+0.9') + flash('s9fl'),
  html: LBL('c12', 'Woh <span class="hl">app</span>? 🤔', 'c12+0.9', 340) + `<div class="title" style="top:340px;font-size:88px" data-t="c12+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { chipOnAR('s9a', 0, 1); [0, 1, 2, 3].forEach(i => op($(`s9a-r${i}`), 1)); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9a-real'), P(t, T('c12') + .9, .3));
    const f = t - T('c12') - .9; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 the SAME shop, now busy: customers with phones, one at the mirror; Rakeshbhai points down; SHOP =================
addScene('c13', 9999, {
  svg: SHOP('s10') + stand('s10w0', SHOP_WALKINS[0], 140, feet(.66), .66) + stand('s10d', DS, 540, feet(.68), .68) + stand('s10w1', SHOP_WALKINS[1], 330, feet(.7), .7) +
    stand('s10w2', SHOP_WALKINS[2], 730, feet(.66), .66) + stand('s10a', RK, 930, feet(.72), .72) +
    [0, 1, 2].map(i => `<g id="s10p${i}">${MINIPHONE('s10m' + i)}</g>`).join('') +
    `<g transform="translate(540,370)"><g data-t="c13+0.3" data-k="pop">${commentBoxSVG('s10cb', 700)}</g></g>`,
  html: STRIP +
    `<img id="s10wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.02], fy: 860, capY: 1300,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    [['s10w0', 0, .6], ['s10w1', 1, -.6], ['s10w2', 2, .5]].forEach(([w, i, lk]) => { const A = life(w, t, { mouth: 'grin', brows: 'up', look: [lk, .3], R: [60, -165], hR: 'fist', L: [9, -14], seed: 7 + i }); atHand('s10p' + i, w, A.hr, 0, -20, 0, 1); });
    life('s10d', t, { mouth: 'grin', brows: 'up', look: [.2, 0], tilt: Math.sin(t * 3) * 4, R: [150, -150], hR: 'open', L: [9, -14], seed: 3 });
    life('s10a', t, { mouth: 'grin', brows: 'up', look: [-.3, .4], R: [150, 40], hR: 'point', L: CLASP, hL: 'open', seed: 5 });
    commentType('s10cb', t, T('c13') + 1, 'SHOP', 700, 7);
  }
});

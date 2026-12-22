// ===== 6 baje office khatam… 8 baje reception… aur outfit GHAR pe (female voice) =====
// Meera (MEERA_OR) narrates; Disha (DISHA_OR), Mummy (MUMMY_LT, on a call), friends (FRIENDS_OR). The rented wine
// saree = WINE_OR; her own sarees = EMERG_OR. App = "? ? ?"; name at the reveal. Full bodies everywhere.
const ME = MEERA_OR, DI = DISHA_OR, MUM = MUMMY_LT, NAMES_OR = ['Teal Saree', 'Mustard Saree', 'Purple Saree'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true }, o));
const PHN = id => `<g id="${id}"><g transform="scale(.12)">${phoneSVG(id + 'p', 0, 0, 420, 820, '')}</g></g>`;
const setClock = (id, h, m) => { $(id + '-m').setAttribute('transform', `rotate(${m * 6})`); $(id + '-h').setAttribute('transform', `rotate(${h * 30 + m * .5})`); };
const DESK = x => deskSVG(x, FLOOR - 190, 380) + `<g transform="translate(${x},${FLOOR - 192})">${laptopSVG(.85)}</g>`;

// ================= S1 hook: office, clock at 6:00, laptop "Reception · 8 PM 💍", Meera panicking 😩 =================
addScene(0, 'c3', {
  svg: officeBG('s1') + clockSVG('s1c', 860, 520, 78) + DESK(800) + stand('s1m', ME.office, 370, feet(.82), .82) + EMO('s1e', 570, 560, '😩', 68) + EMO('s1e2', 570, 560, '🏠', 68),
  html: `<div class="title" style="top:330px;font-size:50px" data-t="-1" data-out="c2">6 baje <span class="g">OFFICE</span>… 8 baje <span class="g">RECEPTION</span>… outfit <span class="g">GHAR</span> pe 😩</div>` +
    BUB(800, 720, -1, '💍 Reception · <b>8:00 PM</b>', 32) + LBL('c2', 'Outfit <span class="hl">GHAR</span> pe… 1 ghanta door 🏠', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    setClock('s1c', 6, 0);
    life('s1m', t, { mouth: 'worry', brows: 'worry', look: [Math.sin(t * 3) * .9, -.2], tilt: Math.sin(t * 4) * 3, R: [160, -170], hR: 'open', L: [160, -170], hL: 'open', seed: 5 });
    popIn('s1e', t, .3); if (t > T('c2')) op($('s1e'), 0); popIn('s1e2', t, T('c2') + .2);
  }
});

// ================= S2 the route: Office → Ghar "1 ghanta" → Venue, stuck in traffic · "Reception KHATAM 😭" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEBDD"/>` + rosettes('s2r', 540, 900, .12, '#F3D8C2') + `<g transform="translate(540,600)">${routeMapSVG('s2p', [['🏢', 'Office'], ['🏠', 'Ghar'], ['💐', 'Venue']])}` +
    [215, 262, 305].map((x, i) => `<g id="s2j${i}" opacity="0"><text x="${x}" y="${-52 + i * 18}" text-anchor="middle" font-size="42">${['🚕', '🚙', '🚌'][i]}</text></g>`).join('') + `</g>` +
    stand('s2m', ME.office, 540, feet(.5), .5) + EMO('s2e', 700, 900, '😭', 64),
  html: LBL('c3', 'Ghar jao, <span class="hl">1 GHANTA</span> ⏰', 'c3+2.3', 340, 46) + LBL('c3+2.3', 'Reception <span class="hl">KHATAM</span> 😭', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const u = t - T('c3'); routeCar('s2p', u < 1.9 ? .5 * E.io(clamp(u / 1.7)) : .5 + .22 * clamp((u - 1.9) / 1.2));
    [0, 1, 2].forEach(i => op($('s2j' + i), u > 2 + i * .15 ? 1 : 0));
    life('s2m', t, { mouth: u > 2.3 ? 'shock' : 'worry', brows: 'worry', look: [0, -.8], R: u > 2.3 ? [160, -170] : CLASP, hR: 'open', L: u > 2.3 ? [160, -170] : CLASP, hL: 'open', seed: 5 }); popIn('s2e', t, T('c3') + 2.4);
  }
});

// ================= S3 her office kurta — "Isme? NAHI 🙅‍♀️" =================
addScene('c4', 'c5', {
  svg: officeBG('s3') + stand('s3m', ME.office, 540, feet(.9), .9) + EMO('s3e', 760, 560, '🙅‍♀️', 80),
  html: BUB(540, 400, 'c4+0.3', 'Isme? 🤔', 48, 'c4+1.5') + LBL('c4+1.5', 'Bilkul <span class="hl">NAHI</span> 🙅‍♀️', '', 360, 52),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1280,
  upd(t) {
    const no = t > T('c4') + 1.5;
    life('s3m', t, { mouth: no ? 'flat' : 'o', brows: no ? 'angry' : 'worry', look: [0, no ? 0 : .9], tilt: no ? Math.sin(t * 14) * 5 : 4, R: no ? [150, -150] : [40, -30], hR: 'open', L: [40, -30], hL: 'open', seed: 5 }); popIn('s3e', t, T('c4') + 1.6);
  }
});

// ================= S4 Disha — "Venue ke PAAS hi koi dukaan hogi! 📲" =================
addScene('c5', 'c6', {
  svg: officeBG('s4') + stand('s4m', ME.office, 310, feet(.8), .8) + stand('s4d', DI, 760, feet(.8), .8) + PHN('s4ph') + EMO('s4e', 500, 560, '💡', 66),
  html: BUB(640, 440, 'c5+0.9', '<b>Ek app</b> dekh! 📲', 42, 'c5+1.7') + BUB(560, 440, 'c5+1.7', 'Venue ke <b>PAAS</b> hi koi dukaan hogi! 📍', 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const A = life('s4d', t, { mouth: talkMouth(t, t > T('c5') + .9 && t < T('c6') - .3), brows: 'up', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'fist', seed: 14 }); atHand('s4ph', 's4d', A.hl, 0, -36);
    life('s4m', t, { mouth: t > T('c5') + 1.7 ? 'grin' : 'worry', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s4e', t, T('c5') + 2);
  }
});

// ================= S5 the app "? ? ?": 📍 near the venue → wine saree "Rent ✓" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#F8E8EB"/>` + rosettes('s5r', 640, 900, .14, '#EFD2D8') + stand('s5m', ME.office, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s5ph', 0, 0, 560, 1000, nearbyRentScreen('s5a', WINE_OR))}</g>`,
  html: LBL('c6+0.4', '📍 <span class="hl">Venue</span> ke area mein', 'c6+1.7', 340, 44) + LBL('c6+1.7', '<span class="hl">Wine saree</span>, rent pe ✓', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s5r'), 640, 900, 1, t * 6); op($('s5a-pin'), P(t, T('c6') + .8, .3)); op($('s5a-card'), P(t, T('c6') + 1.7, .3));
    life('s5m', t, { mouth: t > T('c6') + 1.7 ? 'grin' : 'o', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S6 the shop: 6:30 TRIAL → 7:00 READY ✨ (clock hands move, she is in the saree) =================
addScene('c7', 'c8', {
  svg: shopBG('s6', { noSign: true }) + clockSVG('s6c', 900, 470, 70) + stand('s6a', ME.office, 540, feet(.86), .86) + stand('s6b', ME.saree, 540, feet(.86), .86) + `<g id="s6sr">${sareeHangerSVG(...WINE_OR, .75)}</g>` +
    `<g id="s6sp" opacity="0">${sparks([[330, 640], [760, 660], [320, 900], [770, 900]], 'c7')}</g>` + flash('s6fl'),
  html: LBL('c7', '<span class="hl">6:30</span> TRIAL 👗', 'c7+1.35', 340, 50) + LBL('c7+1.35', '<span class="hl">7:00</span> READY ✨', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1280,
  upd(t) {
    const u = t - T('c7'), r = u > 1.35; setClock('s6c', 6, 30 + 30 * E.io(clamp((u - .8) / .6)));
    op($('s6a'), r ? 0 : 1); op($('s6b'), r ? 1 : 0); op($('s6sr'), r ? 0 : 1); op($('s6sp'), r ? 1 : 0);
    const A = life('s6a', t, { mouth: 'grin', brows: 'up', look: [.7, 0], R: [120, -110], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s6sr', 's6a', A.hr, 0, -20);
    life('s6b', t, { mouth: 'big', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 3, R: [60, -40], hR: 'open', L: [60, -40], hL: 'open', seed: 5 });
    op($('s6fl'), r && u < 1.6 ? (1 - (u - 1.35) / .25) * .8 : 0);
  }
});

// ================= S7 comments — "Office se seedha shaadi gaye ho? 👇" =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#E8EEF5"/>` + rosettes('s7r', 540, 900, .14, '#D2DDEA') + stand('s7m', ME.office, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Har baar 😭', 'Kurta mein hi 🙈', 'Ab nahi 😎', 'Bag mein saree 😂'])}</g>`,
  html: LBL('c8', 'Office se seedha <span class="hl">SHAADI</span> gaye ho? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c8') + .3, .7, -60, 1100); life('s7m', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); }
});

// ================= S8 reception: friends — "GHAR se tayyar hoke aayi lag rahi hai! 😍" =================
addScene('c9', 'c10', {
  svg: weddingThemeBG('s8', 'white') + stand('s8f0', FRIENDS_OR[0], 190, feet(.74), .74) + stand('s8f1', FRIENDS_OR[1], 890, feet(.74), .74) + stand('s8m', ME.saree, 540, feet(.84), .84) + EMO('s8e', 330, 560, '😍', 58),
  html: BUB(540, 420, 'c9+1.2', '<b>GHAR</b> se tayyar hoke aayi lag rahi hai! 😍', 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const k = t > T('c9') + 1.2;
    life('s8f0', t, { mouth: k ? talkMouth(t, t < T('c10') - .3) : 'o', brows: 'up', look: [.9, 0], R: [9, -14], L: CLASP, hL: 'open', seed: 31 });
    life('s8f1', t, { mouth: 'big', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 32 });
    life('s8m', t, { mouth: 'grin', brows: 'up', closed: k && Math.sin(t * 2) > .6, look: [0, 0], tilt: Math.sin(t * 2.4) * 3, R: [40, -30], hR: 'open', L: [40, -30], hL: 'open', seed: 5 }); popIn('s8e', t, T('c9') + 1.4);
  }
});

// ================= S9 Mummy calls — "TAYYAR kaise hui? 🤔" → "Almari GHAR pe… par dukaan RAASTE mein 😎" =================
addScene('c10', 'c12', {
  svg: weddingThemeBG('s9', 'white') + stand('s9m', ME.saree, 300, feet(.82), .82) + PHN('s9ph') +
    `<g transform="translate(790,820)"><g id="s9c" opacity="0"><g transform="scale(.72)">${videoCallSVG('s9v', 560, 860, 'Mummy ❤️', `<g transform="translate(0,-170)">` + HOME('s9h') + stand('s9u', MUM, 540, feet(1.35), 1.35) + '</g>', { sub: 'Video call' })}</g></g></g>`,
  html: BUB(620, 420, 'c10+1.2', 'Ghar nahi aayi? Toh <b>TAYYAR</b> kaise hui? 🤔', 32, 'c11') + BUB(540, 420, 'c11+1.1', 'Almari <b>GHAR</b> pe… par dukaan <b>RAASTE</b> mein 😎', 34),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    popIn('s9c', t, T('c10') + .3); const me = t > T('c11') + 1;
    life('s9u', t, { mouth: t > T('c10') + 1.2 && t < T('c11') - .2 ? talkMouth(t, true) : t > T('c11') + 2.2 ? 'big' : 'o', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [120, -110], hR: 'open', L: [9, -14], seed: 9 });
    const A = life('s9m', t, { mouth: me ? talkMouth(t, t < T('c12') - .4) : 'smile', brows: 'up', look: [.9, 0], tilt: me ? -4 : 0, R: [70, -80], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s9ph', 's9m', A.hr, 0, -34);
  }
});

// ================= S10 next day, home: her "emergency" sarees on a rail → listed · "Kisi aur ke KAAM aayengi 💕" =================
addScene('c12', 'c13', {
  svg: HOME('s10', { noMirror: true }) + `<path d="M50,470 H610" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>` + EMERG_OR.map((l, i) => `<g transform="translate(${140 + i * 190},482)"><g id="s10s${i}">${sareeHangerSVG(l.c, l.d, l.b, .62)}</g></g>`).join('') +
    stand('s10m', ME.home, 330, feet(.64), .64) + `<g transform="translate(820,850) scale(.5)">${phoneSVG('s10ph', 0, 0, 560, 1000, returnsScreen('s10a', EMERG_OR, NAMES_OR))}</g>`,
  html: LBL('c12', '"<span class="hl">Emergency</span>" wali sarees 👜', 'c12+3.2', 320, 44) + LBL('c12+3.2', 'Kisi aur ke <span class="hl">KAAM</span> aayengi 💕', '', 320, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    [0, 1, 2].forEach(i => { op($('s10a-r' + i), P(t, T('c12') + 1.6 + i * .45, .2)); });
    life('s10m', t, { mouth: 'grin', brows: 'up', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, nearbyRentScreen('s11a', WINE_OR))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c13+0.7') + flash('s11fl'),
  html: LBL('c13', 'Woh <span class="hl">app</span>? 🤔', 'c13+0.7') + `<div class="title" style="top:340px;font-size:88px" data-t="c13+0.7">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { op($('s11a-pin'), 1); op($('s11a-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c13') + .7, .3));
    const f = t - T('c13') - .7; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Meera (wine saree) and Disha; comment box types RENT; "Office wale dost ko tag karo" =================
addScene('c14', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F8E8EB"/>` + rosettes('s12r', 540, 900, .16, '#EFD2D8') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12m', ME.saree, 370, feet(.72), .72) + stand('s12d', DI, 720, feet(.7), .7) +
    `<g transform="translate(540,470)"><g data-t="c14+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c14', 'Outfit chahiye ya <span class="hl">rent</span> pe dena hai? ✨', 'c15', 320, 40) + LBL('c15', '<span class="hl">Office wale dost</span> ko tag karo 👯‍♀️', '', 320, 42) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12m', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s12d', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 14 });
    commentType('s12cb', t, T('c14') + 1.0, 'RENT', 700, 7);
  }
});

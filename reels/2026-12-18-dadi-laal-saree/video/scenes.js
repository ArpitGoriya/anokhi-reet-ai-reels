// ===== Dadi ka ek hi sapna: poti ko unki jaisi LAAL SAREE mein dekhna 🥹 (female voice, backup-model take, trimmed) =====
// Hetal (HETAL_L .home / .saree) narrates; Dadi (DADI_G, DADI_L_YOUNG in the old photo); Dadaji (DADAJI_G, walking stick);
// relatives (RELATIVES_G); the owner Krupa only in a chat. App = "ek app" / "? ? ?"; name at the reveal. Full bodies in every scene (Dadi sits on the
// jhoola as a full seated figure). No music.
const HG = { home: HETAL_L.home, gharchola: HETAL_L.saree }, DG = DADI_G, DJ = DADAJI_G, RL = RELATIVES_G;
const SIT = o => dress(o, { pants: Object.assign({}, o.pants || { c: o.skirt ? o.skirt.c : '#fff', d: o.skirt ? o.skirt.d : '#ddd', hem: 150 }, { sit: true }), skirt: undefined });
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const OLDHOME = id => homeBG(id, { noShelf: true, noClock: true }) + `<rect width="${W}" height="${FLOOR - 300}" fill="#E9D7B5" opacity=".45"/>`;
// the old wedding photo: young Dadi in her gharchola under a marigold arch
const BRIDE_SCENE = (id, who) => weddingThemeBG(id + 'bg', 'marigold') + stand(id + 'yd', who || DADI_L_YOUNG, 540, feet(.95), .95);
const OLDPHOTO = (id, w = 300, h = 380, who) => sepiaPhotoSVG(id, w, h, BRIDE_SCENE(id + 's', who));
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🥻 Saree', 'Silk', 'Red'], pick: 0, looks: [{ c: SILK_RED.c, d: SILK_RED.d, dupatta: SILK_RED.b }, { c: '#C0262D', d: '#97151B', dupatta: '#E8A07A' }, { c: '#F2C14E', d: '#D9A52E', dupatta: '#FCE7A0' }, { c: '#7C5CC4', d: '#5E43A0', dupatta: '#C9BEF0' }] });
// Dadi seated on the jhoola (seat at (x, y)); returns svg
const JHOOLA = (id, x, y, who) => { const j = jhoolaSVG(id, 460, 700); return `<g transform="translate(${x},${y})">${j.back}</g>` + who + `<g transform="translate(${x},${y})">${j.front.replace('</g>', '')}</g></g>`; };

const STICK = (sid, who, h, dx = 0) => { const p = toScene(who, h); p[0] += dx; const len = FLOOR + 36 - p[1]; $(sid).setAttribute('transform', `translate(${p[0]},${p[1]}) scale(1,${(len / 330).toFixed(3)})`); };
const KRUPA_PIC = `<rect x="-40" y="-40" width="80" height="80" fill="#F4C6D2"/><circle cy="-4" r="16" fill="#C98B62"/><path d="M-18,-8 q18,-26 36,0 q0,-22 -18,-22 q-18,0 -18,22 Z" fill="#2A1A12"/><path d="M-28,40 q28,-36 56,0 Z" fill="#7C5CC4"/>`;
const KRUPA_NANI = dress({ hairStyle: 'bun', bindi: true, bangles: true, necklace: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' },
  { top: SILK_RED.c, topD: SILK_RED.d, pallu: SILK_RED.c, border: SILK_RED.b, skirt: { c: SILK_RED.c, d: SILK_RED.d, b: SILK_RED.b, w: 210, saree: true, pattern: 'border', pc: SILK_RED.b }, drape: { c: SILK_RED.c, b: SILK_RED.b } });
// a colour photo of Hetal (red saree) with Dadi at the wedding, in a 280 x 280 white print centred on (0,0)
let DUO_N = 0;
const DUOPHOTO = id => { const sc = 240 / W, n = id + (DUO_N++); return `<g><rect x="-140" y="-140" width="280" height="280" fill="#fff" stroke="${OL}" stroke-width="4"/><clipPath id="${n}-cp"><rect x="-120" y="-120" width="240" height="240"/></clipPath>` +
  `<g clip-path="url(#${n}-cp)"><g transform="translate(-120,${-120 + 240 - (FLOOR + 70) * sc}) scale(${sc})">${weddingThemeBG(n + 'bg', 'marigold')}${stand(n + 'd', DADI_G, 380, feet(1.1), 1.1)}${stand(n + 'h', HETAL_L.saree, 700, feet(1.1), 1.1)}</g></g></g>`; };

// ================= S1 hook: Dadi on the jhoola with the old photo; Hetal beside her =================
addScene(0, 'c3', {
  svg: OLDHOME('s1') + `<g id="s1jw">${JHOOLA('s1j', 380, 1000, '')}</g>${stand('s1d', DG, 400, feet(.76), .76)}<g></g>` + `<g id="s1ph">${OLDPHOTO('s1op', 200, 250)}</g>` + stand('s1h', HG.home, 820, feet(.76), .76),
  html: `<div class="title" style="top:330px;font-size:60px" data-t="-1">Dadi ka <span class="g">EK</span> hi sapna 🥹</div>` +
    BUB(540, 450, 'c2', 'Tujhe <b>AISI</b> hi saree mein dekhna hai 🥹', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    
    const A = life('s1d', t, { mouth: t > T('c2') ? talkMouth(t, t < T('c3') - .3) : 'smile', brows: 'up', look: [.7, 0], R: [60, -110], hR: 'fist', L: [9, -14], seed: 9 });
    atHand('s1ph', 's1d', A.hr, 40, -110, -6);
    life('s1h', t, { mouth: 'o', brows: 'up', look: [-.8, .2], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S2 the photo fills the screen: young Dadi as a bride — "Laal-safed GHARCHOLA ❤️🤍" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#3A2A1E"/>` + `<g id="s2p" transform="translate(540,820)">${OLDPHOTO('s2op', 760, 960)}</g>`,
  html: LBL('c3+0.4', 'Laal <span class="hl">RESHMI</span> saree ❤️✨', '', 340, 44),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1330,
  upd(t) { tf($('s2p'), 540, 820, lerp(.6, .92, E.out(P(t, T('c3'), .8))), -3 + 3 * P(t, T('c3'), .8)); }
});

// ================= S3 "Cousin ki shaadi 💍" — Dadi on the jhoola, Hetal with the card =================
addScene('c4', 'c5', {
  svg: OLDHOME('s3') + `<g id="s3jw">${JHOOLA('s3j', 380, 1000, '')}</g>${stand('s3d', DG, 400, feet(.76), .76)}<g></g>` + stand('s3h', HG.home, 820, feet(.76), .76) +
    `<g transform="translate(610,700)"><g id="s3c" opacity="0">${namedInviteSVG('Kavya', 'Rohan', .5)}</g></g>`,
  html: LBL('c4', 'Cousin ki <span class="hl">SHAADI</span> 💍', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
     popIn('s3c', t, T('c4') + .3);
    life('s3d', t, { mouth: 'smile', brows: 'up', look: [.6, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: Math.sin(t * 2) > .9, seed: 9 });
    life('s3h', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], R: [20, -175], hR: 'point', L: [9, -14], seed: 3 });
  }
});

// ================= S4 Dadi opens her trunk: the old gharchola, torn and faded — "Phat gaya 😔" · "Rang ud gaya 😢" =================
addScene('c5', 'c6', {
  svg: OLDHOME('s4') + `<g transform="translate(380,${FLOOR})">${steelTrunkSVG('s4t', 460)}</g>` +
    `<g transform="translate(380,${FLOOR - 330})"><g id="s4g" opacity="0"><g transform="translate(0,230)">${foldedSilkSVG('#C99A92', '#C9B48A', 1.5)}<g transform="translate(70,-10)">${tearSVG(1)}</g><g transform="translate(-80,20)">${tearSVG(.8)}</g></g></g></g>` +
    stand('s4d', DG, 820, feet(.76), .76),
  html: LBL('c5+0.8', '<span class="hl">Phat</span> gayi 😔', 'c5+2.4', 340, 46) + LBL('c5+2.4', 'Rang <span class="hl">ud</span> gaya 😢', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    trunkOpen('s4t', P(t, T('c5') + .1, .6, E.out)); op($('s4g'), P(t, T('c5') + .6, .4));
    life('s4d', t, { mouth: 'flat', brows: 'worry', look: [-.8, .3], R: [100, -40], hR: 'open', L: [9, -14], seed: 9 });
  }
});

// ================= S5 Hetal thinking — "Naya gharchola: bahut MEHENGA 😩" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s5r', 540, 900, .14, '#F5D9B5') + stand('s5h', HG.home, 300, feet(.8), .8) +
    `<g transform="translate(760,760)"><g id="s5k" opacity="0"><rect x="-230" y="-140" width="460" height="280" rx="36" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="-40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Nayi silk saree?</text><text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.red}">Bahut MEHENGI</text><text y="104" text-anchor="middle" font-size="50">😩</text></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); popIn('s5k', t, T('c6') + .3); life('s5h', t, { mouth: 'flat', brows: 'worry', look: [.6, -.4], tilt: -6, R: [20, -170], hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S6 phone "? ? ?": search "Gharchola" → red-white gharchola ✓ — "Bilkul WAISA hi ✨" =================
addScene('c7', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3E3"/>` + rosettes('s6r', 640, 900, .14, '#F2C1C1') + stand('s6h', HG.home, 180, feet(.66), .66) +
    `<g transform="translate(660,820) scale(.64)">${phoneSVG('s6ph', 0, 0, 560, 1000, PICK('s6a'))}</g>` + `<g transform="translate(660,450) scale(.66)">${searchBarSVG('s6sb', 620)}</g>` +
    `<g transform="translate(330,1010) scale(.45)"><g id="s6op" opacity="0">${OLDPHOTO('s6o', 300, 380)}</g></g>`,
  html: LBL('c8+0.6', 'Bilkul <span class="hl">WAISI</span> hi ✨', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1250,
  upd(t) {
    tf($('s6r'), 640, 900, 1, t * 6); searchType('s6sb', t, T('c7') + .2, 'Laal silk saree', 620, 12);
    chipOnAR('s6a', 0, P(t, T('c7') + 1.2, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c7') + 1.4, .2)));
    op($('s6a-sel'), P(t, T('c8') + .3, .2)); op($('s6a-bk'), P(t, T('c8') + 1.4, .25)); popIn('s6op', t, T('c8') + .6);
    life('s6h', t, { mouth: t > T('c8') ? 'grin' : 'o', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 });
  }
});

// ================= S7 trial mirror: Hetal in the gharchola; the old photo fades in beside the reflection — "Photo ZINDA ho gayi 🥹" =================
addScene('c9', 'c10', {
  svg: OLDHOME('s7') + `<g transform="translate(330,${FLOOR})">${standMirrorSVG('s7m')}</g>` + stand('s7h', HG.gharchola, 730, feet(.8), .8) +
    `<g transform="translate(150,560) rotate(-6)"><g id="s7op" opacity="0">${OLDPHOTO('s7o', 220, 280)}</g></g>` + sparks([[330, 560], [520, 700]], 'c9+1.6'),
  html: LBL('c9+1.4', 'Photo <span class="hl">ZINDA</span> ho gayi 🥹', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s7m-ref').innerHTML = `<g transform="translate(0,-60) scale(-1,1)">${bust('s7hr', HG.gharchola, 0, 0, .62)}</g>`; },
  upd(t) {
    life('s7h', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 1.5) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: t > T('c9') + 2.6 && t < T('c9') + 3.1, seed: 3 });
    op($('s7op'), P(t, T('c9') + 1.4, .8));
  }
});

// ================= S8 "Dadi/Nani ka koi sapna? 👇" — comments =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3E3"/>` + rosettes('s8r', 540, 900, .14, '#F2C1C1') + stand('s8h', HG.gharchola, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Shaadi dekhna 🥹', 'Unka gehna pehnu 💛', 'Bahut saare ❤️', 'Nani ki saree 🥻'])}</g>`,
  html: LBL('c10', 'Dadi/Nani ka koi <span class="hl">SAPNA</span>? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c10') + .3, .7, -60, 1100); life('s8h', t, { mouth: 'smile', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S9 wedding: Hetal walks slowly to Dadi; Dadi's eyes fill up, her hand on Hetal's head 🙏 =================
addScene('c11', 'c13', {
  svg: weddingThemeBG('s9', 'marigold') + stand('s9d', DG, 330, feet(.76), .76) + `<g id="s9w">${stand('s9h', HG.gharchola, 0, feet(.72), .72)}</g>` +
    `<g id="s9tr" opacity="0"><path d="M0,0 q-8,16 0,24 q8,-8 0,-24 Z" fill="#9BD3EA" stroke="${OL}" stroke-width="3"/></g>` + EMO('s9e', 140, 620, '🙏', 70),
  html: LBL('c11', 'Shaadi ke <span class="hl">din</span>… 💛', 'c12-0.05', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const k = P(t, T('c11'), 1.8, E.out); tf($('s9w'), lerp(1150, 610, k), Math.abs(Math.sin(t * 5)) * -6 * (1 - k));
    const bless = t > T('c12') + .8;
    const A = life('s9d', t, { mouth: t > T('c12') ? 'smile' : 'o', brows: 'worry', look: [.8, 0], R: bless ? [150, -110] : CLASP, hR: 'open', L: [9, -14], closed: t > T('c12') + .3 && Math.sin(t * 2) > .7, seed: 9 });
    life('s9h', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], tilt: bless ? -8 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    const tr = P(t, T('c12') + .2, 1.2); const p = toScene('s9d', [26, -400]); tf($('s9tr'), p[0], p[1] + tr * 40, 1); op($('s9tr'), t > T('c12') + .2 && tr < 1 ? 1 : 0);
    popIn('s9e', t, T('c12') + 1);
  }
});

// ================= S10 Dadi to the relatives, proud — "Dekho… bilkul meri JAWANI jaisi 😌" =================
addScene('c13', 'c14', {
  svg: weddingThemeBG('s10', 'marigold') + stand('s10a', RL[0], 140, feet(.66), .66) + stand('s10d', DG, 400, feet(.76), .76) + stand('s10h', HG.gharchola, 680, feet(.74), .74) + stand('s10b', RL[1], 940, feet(.66), .66) +
    EMO('s10e0', 140, 560, '😍', 56) + EMO('s10e1', 940, 560, '😍', 56),
  html: BUB(540, 340, 'c13+0.1', 'Dekho… bilkul meri <b>JAWANI</b> jaisi 😌', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s10d', t, { mouth: talkMouth(t, t > T('c13') && t < T('c14') - .3), brows: 'up', look: [-.6, 0], tilt: 4, R: [150, -60], hR: 'point', L: [9, -14], seed: 9 });
    life('s10h', t, { mouth: 'smile', brows: 'up', look: [-.8, .1], R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: Math.sin(t * 2) > .9, seed: 3 });
    life('s10a', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 5 }); life('s10b', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 7 });
    popIn('s10e0', t, T('c13') + 1.4); popIn('s10e1', t, T('c13') + 1.6);
  }
});

// ================= S11 Dadaji from behind, smiling — "Tum isse zyada sundar thi 😏❤️"; Dadi blushes =================
addScene('c14', 'c15', {
  svg: weddingThemeBG('s11', 'marigold') + stand('s11h', HG.gharchola, 180, feet(.7), .7) + stand('s11d', DG, 520, feet(.76), .76) + `<g id="s11jw">${stand('s11j', DJ, 0, feet(.8), .8)}</g><g id="s11st">${walkingStickSVG(330)}</g>` +
    EMO('s11e', 520, 560, '☺️', 64) + `<g transform="translate(680,600)"><g id="s11hrt" opacity="0"><text font-size="60" text-anchor="middle">❤️</text></g></g>`,
  html: BUB(700, 340, 'c14+1.2', 'Tum isse <b>zyada sundar</b> thi 😏❤️', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const jx = lerp(1200, 840, P(t, T('c14'), .9, E.out)); tf($('s11jw'), jx, 0);
    const J = life('s11j', t, { mouth: t > T('c14') + 1.2 ? talkMouth(t, t < T('c15') - .3) : 'smile', brows: 'up', look: [-.8, 0], tilt: 5, R: CLASP, hR: 'open', L: [30, -20], hL: 'fist', seed: 2 }); STICK('s11st', 's11j', J.hl, jx);
    const blush = t > T('c14') + 2.2;
    life('s11d', t, { mouth: blush ? 'grin' : 'smile', brows: 'up', look: blush ? [-.6, .5] : [.8, 0], tilt: blush ? -8 : 0, R: blush ? [20, -175] : CLASP, hR: 'open', L: [9, -14], closed: blush, seed: 9 });
    life('s11h', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    popIn('s11e', t, T('c14') + 2.3); popIn('s11hrt', t, T('c14') + 2.5);
  }
});

// ================= S12 after the wedding: Hetal sends the owner a photo with Dadi — "Saree lautaate waqt… ek photo bheji 📸" =================
addScene('c15', 'c16', {
  svg: OLDHOME('s12') + stand('s12h', HG.home, 300, feet(.78), .78) +
    `<g transform="translate(750,800) scale(.6)">${phoneSVG('s12ph', 0, 0, 560, 1000, personChatScreen('Krupa', KRUPA_PIC, DUOPHOTO('s12dp'), 'Ye saree meri DADI ki hai.|Aaj wo bhi bahut|khush hongi 🥹', ['c15+1.6', '99']))}</g>` +
    `<g id="s12fly" opacity="0">${DUOPHOTO('s12f')}</g>`,
  html: LBL('c15', 'Saree <span class="hl">lautaate</span> waqt… ek photo bheji 📸', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1230,
  upd(t) {
    const A = life('s12h', t, { mouth: 'smile', brows: 'up', look: [.8, .2], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 });
    const k = P(t, T('c15') + .6, 1, E.inOut); const p = toScene('s12h', A.hr);
    tf($('s12fly'), lerp(p[0], 790, k), lerp(p[1], 700, k), lerp(.4, .7, k), 0); op($('s12fly'), t > T('c15') + .6 && k < 1 ? 1 : 0);
  }
});

// ================= S13 the reply from Krupa; Hetal holds the phone to her heart =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3EA"/>` + rosettes('s13r0', 540, 900, .14, '#E8C9D6') +
    `<g transform="translate(540,880) scale(.74)">${phoneSVG('s13ph', 0, 0, 560, 1000, personChatScreen('Krupa', KRUPA_PIC, DUOPHOTO('s13dp'), 'Ye saree meri <tspan font-weight="900" fill="#B3141C">DADI</tspan> ki hai.|Aaj wo bhi bahut|khush hongi 🥹', ['-1', 'c17']))}</g>` +
    EMO('s13e', 880, 700, '🥹', 80),
  html: BUB(540, 330, 'c17+0.2', 'Ye saree meri <b>DADI</b> ki hai 🥹', 40) + BUB(540, 420, 'c17+1.3', 'Aaj wo bhi bahut <b>khush</b> hongi 💕', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    tf($('s13r0'), 540, 900, 1, t * 6);
    popIn('s13e', t, T('c17') + 1.8);
  }
});

// ================= S14 "Ek saree… do DADIYON ki yaad 💕" — two old photos side by side =================
addScene('c18', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#3A2A1E"/>` +
    `<g transform="translate(300,860) rotate(-5)"><g id="s14a" opacity="0">${OLDPHOTO('s14p0', 420, 540)}</g></g>` +
    `<g transform="translate(780,880) rotate(5)"><g id="s14b" opacity="0">${OLDPHOTO('s14p1', 420, 540, KRUPA_NANI)}</g></g>` +
    `<g transform="translate(540,700)"><g id="s14h" opacity="0"><text font-size="90" text-anchor="middle">💕</text></g></g>`,
  html: LBL('c18+0.3', 'Ek saree… do <span class="hl">DADIYON</span> ki yaad 💕', '', 340, 42),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1330,
  upd(t) { popIn('s14a', t, T('c18')); popIn('s14b', t, T('c18') + .6); popIn('s14h', t, T('c18') + 1.2); }
});

addScene('c19', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, PICK('s12a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c19+0.9') + flash('s12fl'),
  html: LBL('c19', 'Woh <span class="hl">app</span>? 🤔', 'c19+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c19+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s12a-r${i}`), 1)); op($('s12a-sel'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c19') + .9, .3));
    const f = t - T('c19') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S16 end card: Hetal in the gharchola, Dadi and Dadaji (full body); comment box types OUTFIT; logo =================
addScene('c20', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3E3"/>` + rosettes('s13r', 540, 900, .16, '#F2C1C1') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13j', DJ, 190, feet(.74), .74) + `<g id="s13st">${walkingStickSVG(330)}</g>` + stand('s13h', HG.gharchola, 540, feet(.8), .8) + stand('s13d', DG, 890, feet(.72), .72) + sparks([[360, 640], [720, 640]], 'c20+0.2') +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c20', 'Aapki saree bhi kisi ki <span class="hl">YAAD</span> ban sakti hai 💕', '', 320, 40) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    const J = life('s13j', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [30, -20], hR: 'fist', L: [9, -14], seed: 2 }); STICK('s13st', 's13j', J.hr);
    life('s13h', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c20')), hR: 'open', L: [9, -14], seed: 3 });
    life('s13d', t, { mouth: 'smile', brows: 'up', look: [-.4, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: Math.sin(t * 2) > .9, seed: 9 });
    commentType('s13cb', t, T('c20') + 1.2, 'RENT', 700, 7);
  }
});

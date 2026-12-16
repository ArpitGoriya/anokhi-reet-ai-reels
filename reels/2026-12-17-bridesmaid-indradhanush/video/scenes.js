// ===== Bridesmaid theme ke 4 outfits… ab almari mein INDRADHANUSH 🌈 (female voice) =====
// Pihu (PIHU_B .home / .lilac / .peach / .mint / .yellow) narrates; four squad photos (BM_FRIENDS in bmDress per theme).
// Full bodies in every scene. App = "ek app" / "? ? ?"; the name only at the reveal. No amounts.
const PH = PIHU_B;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
const HANG = { lilac: { c: '#B9A2E3', d: '#9A82C9', b: C.gold, dupatta: '#E3D7F7' }, peach: { c: '#F6B08E', d: '#E08F6D', b: C.gold, dupatta: '#FBD9C8' }, mint: { c: '#A8E2CB', d: '#82C8AE', b: '#82C8AE', dupatta: '#E2F6EE' } };
// the four theme outfits inside a wardrobe
const fillWardrobe = id => { $(id + '-inside').innerHTML = ['lilac', 'peach', 'mint'].map((k, i) => `<g transform="translate(${-105 + i * 70},-470)">${lehengaHangerSVG('', HANG[k], .44)}</g>`).join('') + `<g transform="translate(105,-470)">${kurtaHangerSVG('#F5C531', .6, '#E0457B')}</g>`; };
const openDoors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); };
const glowUp = (id, t, at) => { const k = P(t, at, .6, E.back); op($(id), Math.min(.9, k)); tf($(id), 0, 0, lerp(.3, 1, k) * (1 + Math.sin(t * 3) * .02)); };
const PICK = id => arPickScreen(id, { mystery: true, chips: ['📋 Meri listings', 'Rent par ✓', '4'], pick: 0, looks: [HANG.lilac, HANG.peach, HANG.mint, { c: '#F5C531', d: '#D9A61C', dupatta: '#FFE8A3' }] });

// ================= S1 the wardrobe opens and a rainbow bursts out 🌈 =================
addScene(0, 'c2', {
  svg: HOME('s1h') + `<g transform="translate(330,${FLOOR - 250})">${rainbowGlowSVG('s1rb', 310)}</g>` + almirahSVG('s1al', 330, FLOOR, 1.1) + stand('s1a', PH.home, 800, feet(.76), .76) + sparks([[150, 640], [520, 600], [600, 900]], '0.9'),
  html: `<div class="title" style="top:330px;font-size:46px" data-t="-1">Bridesmaid <span class="g">THEME</span> ke 4 outfits…<br>ab almari mein 🌈</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  init() { fillWardrobe('s1al'); },
  upd(t) { openDoors('s1al', P(t, .4, .5)); glowUp('s1rb', t, .7); life('s1a', t, { mouth: t > .9 ? 'o' : 'smile', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: [100, -100], hL: 'open', seed: 3 }); }
});

// ================= S2–S5 four squad photos: Riya LILAC · Sneha PEACH · Krupa MINT · Isha YELLOW =================
const BGT = { lilac: 'blue', peach: 'pink', mint: 'white', yellow: 'marigold' };
BM_THEMES.forEach(([key, bride, label, col, bg], i) => {
  const id = 'sq' + i, c0 = 'c' + (i + 2), c1 = 'c' + (i + 3);
  addScene(c0, c1, {
    svg: weddingThemeBG(id, BGT[key]) + `<rect width="${W}" height="${H}" fill="${col}" opacity=".18"/>` +
      stand(id + 'f0', bmDress(BM_FRIENDS[0], key), 170, feet(.66), .66) + stand(id + 'p', PH[key], 420, feet(.7), .7) +
      stand(id + 'f1', bmDress(BM_FRIENDS[1], key), 670, feet(.66), .66) + stand(id + 'f2', bmDress(BM_FRIENDS[2], key), 910, feet(.66), .66) + flash(id + 'fl'),
    html: LBL(c0, `${bride} ki shaadi · <span class="hl">${label}</span>`, '', 330, 44),
    noWm: true, cam: [1, 1.02], fy: 860, capY: 1300,
    upd(t) {
      const f = t - T(c0) - .15; op($(id + 'fl'), f > 0 && f < .35 ? (1 - f / .35) * .8 : 0);
      ['f0', 'p', 'f1', 'f2'].forEach((w, j) => life(id + w, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: (j % 2 ? 4 : -4), R: j === 1 ? [150, -150] : CLASP, hR: 'open', L: j === 3 ? [100, -100] : [9, -14], hL: 'open', seed: 3 + j }));
    }
  });
});

// ================= S6 "4 shaadi · 4 theme · 4 outfits 😩" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s6r', 540, 900, .14, '#F5D9B5') + stand('s6a', PH.home, 210, feet(.68), .68) +
    ['lilac', 'peach', 'mint'].map((k, i) => `<g transform="translate(${430 + i * 160},640)"><g data-t="c6+${(i * .25).toFixed(2)}" data-k="pop">${lehengaHangerSVG('', HANG[k], .62)}</g></g>`).join('') +
    `<g transform="translate(910,560)"><g data-t="c6+0.75" data-k="pop">${kurtaHangerSVG('#F5C531', .9, '#E0457B')}</g></g>`,
  html: LBL('c6', '<span class="hl">4</span> shaadi · <span class="hl">4</span> theme · <span class="hl">4</span> outfits 😩', '', 330, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); life('s6a', t, { mouth: 'worry', brows: 'worry', look: [.8, 0], tilt: -4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S7 the wardrobe glowing rainbow; Pihu stares — "Almari mein INDRADHANUSH 🌈" =================
addScene('c7', 'c8', {
  svg: HOME('s7h') + `<g transform="translate(330,${FLOOR - 250})">${rainbowGlowSVG('s7rb', 310)}</g>` + almirahSVG('s7al', 330, FLOOR, 1.1) + stand('s7a', PH.home, 800, feet(.76), .76) + EMO('s7e', 800, 500, '😅', 76),
  html: LBL('c7', 'Almari mein <span class="hl">INDRADHANUSH</span> 🌈', '', 330, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { fillWardrobe('s7al'); },
  upd(t) { openDoors('s7al', P(t, T('c7') + .1, .5)); glowUp('s7rb', t, T('c7') + .4); popIn('s7e', t, T('c7') + 1.2); life('s7a', t, { mouth: 'o', brows: 'up', look: [-.8, 0], R: [20, -175], hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S8 Pihu holds up the lilac lehenga — thought cloud "Lilac phir KAB? 🤷‍♀️" =================
addScene('c8', 'c9', {
  svg: HOME('s8h') + stand('s8a', PH.home, 300, feet(.76), .76) + `<g id="s8l">${lehengaHangerSVG('', HANG.lilac, .6)}</g>` +
    `<g transform="translate(760,560)"><g data-t="c8+0.4" data-k="pop">${thoughtCloudSVG(500, 220)}<text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Lilac phir KAB? 🤷‍♀️</text></g></g>`,
  html: LBL('c8', 'Par <span class="hl">pehnungi</span> kab? 🤔', '', 330, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { const A = life('s8a', t, { mouth: 'worry', brows: 'worry', look: [.6, -.3], tilt: 5, R: [150, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 3 }); atHand('s8l', 's8a', A.hr, 10, 60, 0, 1); }
});

// ================= S9 💡 — "Mere jaise aur bhi BRIDE SQUADS hain 👯‍♀️" — little squads in colour =================
addScene('c9', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s9r', 540, 900, .14, '#F5D9B5') + stand('s9a', PH.home, 210, feet(.74), .74) +
    `<g transform="translate(370,600)"><g data-t="c9+0.2" data-k="pop">${ideaBulbSVG()}</g></g>` +
    ['lilac', 'peach', 'mint'].map((k, i) => `<g data-t="c10+${(i * .3).toFixed(2)}" data-k="pop">` + [0, 1, 2].map(j => stand(`s9q${i}${j}`, bmDress(BM_FRIENDS[j], k), 470 + j * 80 + (i % 2) * 160, feet(.42) - i * 0, .42)).join('') + `</g>`).join(''),
  html: LBL('c9', 'Mere jaise aur bhi <span class="hl">BRIDE SQUADS</span> 👯‍♀️', '', 330, 40) + LBL('c10', 'Unhe bhi <span class="hl">theme</span> outfits chahiye 💜🍑💚', '', 420, 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() {
    // three little squads on three rows (back to front)
    [0, 1, 2].forEach(i => [0, 1, 2].forEach(j => { const el = $(`s9q${i}${j}`); if (el) el.setAttribute('transform', `translate(${560 + j * 110 + (i - 1) * 40},${-(2 - i) * 170 + 40}) scale(.42)`); }));
  },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); life('s9a', t, { mouth: 'grin', brows: 'up', look: [.8, -.2], R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
    [0, 1, 2].forEach(i => [0, 1, 2].forEach(j => life(`s9q${i}${j}`, t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: CLASP, hR: 'open', L: [9, -14], seed: i * 3 + j })));
  }
});

// ================= S10 phone ("? ? ?"): the four listings — "Lilac ✓ Peach ✓ Mint ✓ Yellow ✓" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE8FB"/>` + rosettes('s10r', 640, 900, .14, '#D8CBF2') + stand('s10a', PH.home, 170, feet(.62), .62) + `<g transform="translate(650,800) scale(.66)">${phoneSVG('s10ph', 0, 0, 560, 1000, PICK('s10p'))}</g>`,
  html: LBL('c11', 'Lilac ✓ Peach ✓ Mint ✓ Yellow ✓', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) {
    tf($('s10r'), 640, 900, 1, t * 6); chipOnAR('s10p', 1, P(t, T('c11') + .2, .15)); [0, 1, 2, 3].forEach(i => op($(`s10p-r${i}`), P(t, T('c11') + .3 + i * .35, .2)));
    life('s10a', t, { mouth: 'grin', brows: 'up', look: [.7, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S11 bookings: "🔔 Lilac lehenga · Squad 💜 ✓" … =================
const BK = [['Lilac lehenga · Squad 💜', '#B9A2E3'], ['Peach lehenga · Squad 🍑', '#F6B08E'], ['Mint gown · Squad 💚', '#9FDCC4']];
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E2F6EE"/>` + rosettes('s11r', 540, 900, .14, '#BFE6D6') + stand('s11a', PH.home, 210, feet(.7), .7) +
    BK.map(([txt], i) => `<g transform="translate(660,${560 + i * 140})"><g data-t="c12+${(.4 + i * .9).toFixed(2)}" data-k="pop">${toastSVG('🔔 ' + txt + ' ✓', 620)}</g></g>`).join('') + sparks([[930, 520], [930, 900]], 'c12+0.6'),
  html: LBL('c12', '<span class="hl">Bookings</span> aane lagi 🔔', '', 330, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); life('s11a', t, { mouth: 'grin', brows: 'up', look: [.8, -.2], tilt: Math.sin(t * 5) * 4, R: [20, -175], hR: 'open', L: [150, -40], hL: 'open', seed: 3 }); }
});

// ================= S12 "Kitni saheliyon ki shaadi mein theme outfit? 👇" — comments =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#FDEBE2"/>` + rosettes('s12r', 540, 900, .14, '#F5CDB8') + stand('s12a', PH.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s12c', ['3 😅', '5 🙈', 'Har ek 😭', 'Abhi 2 baaki 😂'])}</g>`,
  html: LBL('c13', 'Kitni shaadiyon mein <span class="hl">theme outfit</span>? 👇', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) { tf($('s12r'), 540, 900, 1, t * 6); commentChips('s12c', 4, t, T('c13') + .3, .6, -60, 1100); life('s12a', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S13 the wardrobe with a sign "🌈 Theme Wardrobe"; Pihu proud =================
addScene('c14', 'c16', {
  svg: HOME('s13h') + `<g transform="translate(330,${FLOOR - 250})">${rainbowGlowSVG('s13rb', 310)}</g>` + almirahSVG('s13al', 330, FLOOR, 1.1) +
    `<g transform="translate(330,${FLOOR - 700})"><g data-t="c15" data-k="pop">${hangSignSVG('🌈 Theme Wardrobe', 400)}</g></g>` + stand('s13a', PH.lilac, 800, feet(.78), .78) + sparks([[150, 700], [520, 640]], 'c15+0.2'),
  html: LBL('c14', 'Ab meri <span class="hl">almari</span>…', 'c15-0.05', 330, 44) + LBL('c15', 'Poore <span class="hl">SHEHER</span> ki theme wardrobe 😎', '', 330, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { fillWardrobe('s13al'); },
  upd(t) { openDoors('s13al', P(t, T('c14') + .1, .5)); glowUp('s13rb', t, T('c14') + .3); life('s13a', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], R: [150, -40], hR: 'thumb', L: [100, -100], hL: 'open', seed: 3 }); }
});

// ================= S14 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s14p', 0, 0, 560, 1000, PICK('s14a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.9') + flash('s14fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s14a-r${i}`), 1)); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6); op($('s14a-real'), P(t, T('c16') + .9, .3));
    const f = t - T('c16') - .9; op($('s14fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S15 end card: Pihu in lilac by a rack of the four outfits; comment box types RENT; logo =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#EFE8FB"/>` + rosettes('s15r', 540, 900, .16, '#D8CBF2') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    rackSVG('s15rk', 720, FLOOR - 520, [{ k: 'l', c: '#B9A2E3', d: '#9A82C9', p: '#E3D7F7' }, { k: 'l', c: '#F6B08E', d: '#E08F6D', p: '#FBD9C8' }, { k: 'l', c: '#A8E2CB', d: '#82C8AE', p: '#E2F6EE' }, { k: 'l', c: '#F5C531', d: '#D9A61C', p: '#FFE8A3' }], 440) +
    stand('s15a', PH.lilac, 290, feet(.8), .8) + sparks([[130, 640], [950, 640]], 'c17+0.2') +
    `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c17', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', '', 320, 38) +
    `<img id="s15wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s15r'), 540, 900, 1, t * 6);
    life('s15a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: WAVE(t, T('c17')), hR: 'open', L: [9, -14], seed: 3 });
    commentType('s15cb', t, T('c17') + 1.2, 'RENT', 700, 7);
  }
});

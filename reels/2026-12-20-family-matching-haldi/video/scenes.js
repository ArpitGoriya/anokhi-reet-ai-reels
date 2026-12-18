// ===== Bhai ki haldi mein poori family ne MATCHING pehna… ab 8 matching kurte almari mein (female voice) =====
// Meera (MEERA_FM) narrates; the family FAMILY_FM (8, matching yellow-and-white), Papa / Mummy (PAPA_FM / MUMMY_FM .home),
// the renting family RENT_FAM_FM (8). App = "? ? ?"; name at the reveal. Full bodies in every scene.
const MR = MEERA_FM;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true }, o));
const MINI_PHONE = (id, inner) => `<g id="${id}"><g transform="scale(.2)">${phoneSVG(id + 'p', 0, 0, 560, 1000, inner)}</g></g>`;
const ROW_X = [80, 210, 340, 470, 600, 730, 860, 990];
// a family of 8 in one row, full body, small
const LINEUP = (id, fam, sc = .44) => fam.map((f, i) => stand(id + i, f, ROW_X[i], feet(sc), sc)).join('');
const LINEUP_LIFE = (id, t, o = {}) => ROW_X.forEach((_, i) => life(id + i, t, Object.assign({ mouth: 'grin', brows: 'up', look: [i < 4 ? .4 : -.4, 0], tilt: Math.sin(t * 2 + i) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 20 + i }, typeof o === 'function' ? o(i) : o)));
const SPLASH = (id, x, y, sc = 1) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${haldiSplashSVG(sc)}</g></g>`;
const SET_SCREEN = id => outfitSetScreen(id, HALDI_KURTA_FM, 8, 'Family Haldi Set');

// ================= S1 hook: the haldi family photo — 8 in matching yellow, a camera flash 📸 =================
addScene(0, 'c2', {
  svg: weddingThemeBG('s1', 'marigold') + LINEUP('s1f', FAMILY_FM) + SPLASH('s1s0', 160, 640, .8) + SPLASH('s1s1', 920, 600, .7) + flash('s1fl'),
  html: `<div class="title" style="top:330px;font-size:58px" data-t="-1">Poori family <span class="g">MATCHING</span>… ab? 😂</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1280,
  upd(t) {
    LINEUP_LIFE('s1f', t, i => (i === 5 ? { R: [150, -60], hR: 'thumb' } : {}));
    popIn('s1s0', t, .4); popIn('s1s1', t, .7); const f = t - 1.4; op($('s1fl'), f > 0 && f < .35 ? (1 - f / .35) * .8 : 0);
  }
});

// ================= S2 the photo freezes into a frame — "8 log · 8 PEELE outfits 💛" =================
addScene('c2', 'c3', {
  svg: weddingThemeBG('s2', 'marigold') + LINEUP('s2f', FAMILY_FM) +
    `<rect id="s2fr" x="34" y="480" width="1012" height="${FLOOR - 400}" rx="10" fill="none" stroke="#fff" stroke-width="22" opacity="0"/>` + TAG('s2t', 540, 470, '8 log · 8 PEELE outfits 💛'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1280,
  upd(t) { LINEUP_LIFE('s2f', t); op($('s2fr'), P(t, T('c2') + .2, .3)); popIn('s2t', t, T('c2') + .5); }
});

// ================= S3 home: the almari full of matching kurtas — "8 matching… ALMARI mein 😂" =================
addScene('c3', 'c4', {
  svg: HOME('s3') + almirahSVG('s3al', 300, FLOOR, 1.05) + stand('s3m', MR.home, 760, feet(.8), .8) + TAG('s3t', 540, 470, '8 matching… ALMARI mein 😂'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s3al-inside').innerHTML = matchingRailSVG(8); },
  upd(t) {
    const k = P(t, T('c3') + .2, .5, E.out); tf($('s3al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s3al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    life('s3m', t, { mouth: 'grit', brows: 'worry', look: [-.8, 0], R: [9, -14], L: [100, -60], hL: 'point', seed: 5 }); popIn('s3t', t, T('c3') + .8);
  }
});

// ================= S4 Meera holds one kurti — "Saath pehno? AJEEB 🙈" / "Akele pehno? 'HALDI wala' 😂" =================
addScene('c4', 'c6', {
  svg: HOME('s4') + stand('s4m', MR.home, 540, feet(.82), .82) + `<g id="s4h">${kurtaHangerSVG('#F2C94C', .9, '#D9A92E')}</g>` +
    TAG('s4a', 540, 470, 'Saath pehno? AJEEB 🙈') + TAG('s4b', 540, 470, "Akele pehno? 'HALDI wala' 😂"),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const A = life('s4m', t, { mouth: t > T('c5') ? 'grin' : 'grit', brows: t > T('c5') ? 'up' : 'worry', look: [.5, .2], R: [150, -100], hR: 'fist', L: [9, -14], seed: 5 });
    atHand('s4h', 's4m', A.hr, 0, 0);
    popIn('s4a', t, T('c4') + .3); op($('s4a'), t > T('c4') + .3 && t < T('c5') ? 1 : 0); popIn('s4b', t, T('c5') + .2);
  }
});

// ================= S5 Papa "Inka karna KYA hai? 🤔" · Mummy "Rakh do, kabhi kaam aayenge 🙂" =================
addScene('c6', 'c8', {
  svg: HOME('s5') + stand('s5p', PAPA_FM.home, 330, feet(.8), .8) + stand('s5mm', MUMMY_FM.home, 750, feet(.78), .78),
  html: BUB(330, 450, 'c6+0.3', 'Inka karna <b>KYA</b> hai? 🤔', 36, 'c7') + BUB(700, 450, 'c7+0.3', 'Rakh do, kabhi <b>kaam</b> aayenge 🙂', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const p = t < T('c7');
    life('s5p', t, { mouth: p ? talkMouth(t, t < T('c7') - .3) : 'flat', brows: 'worry', look: [.8, 0], R: [9, -14], L: p ? [100, -60] : [9, -14], hL: 'open', seed: 2 });
    life('s5mm', t, { mouth: !p ? talkMouth(t, t < T('c8') - .3) : 'smile', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
  }
});

// ================= S6 Meera — "Kabhi… KAB? 🤷‍♀️" =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s6r', 540, 900, .14, '#F0DDB4') + stand('s6m', MR.home, 540, feet(.84), .84) + EMO('s6e', 820, 600, '🤷‍♀️', 80),
  html: LBL('c8+0.6', 'Kabhi… <span class="hl">KAB?</span> 🤔', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); popIn('s6e', t, T('c8') + 1); life('s6m', t, { mouth: 'flat', brows: 'worry', look: [0, -.4], tilt: 6, R: [60, -60], hR: 'open', L: [60, -60], hL: 'open', seed: 5 }); }
});

// ================= S7 💡 idea: another family in matching yellow — "Har family ko MATCHING chahiye 💛" =================
addScene('c9', 'c11', {
  svg: HOME('s7') + `<g id="s7pn" opacity="0">` + gridPanelsSVG('s7g', [[360, 440, 660, 520, '#FFF3D6',
      `<g transform="translate(360,${(960 - (FLOOR + 40) * .6).toFixed(1)}) scale(.6)">${weddingThemeBG('s7w', 'marigold')}${[150, 400, 650, 900].map((x, i) => stand('s7o' + i, RENT_FAM_FM[i * 2], x, feet(.72), .72)).join('')}</g>`]]) + `</g>` +
    stand('s7m', MR.home, 180, feet(.7), .7) + EMO('s7e', 180, 470, '💡', 90),
  html: LBL('c10', 'Har family ko <span class="hl">MATCHING</span> chahiye 💛', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    popIn('s7e', t, T('c9') + .2); op($('s7pn'), P(t, T('c9') + .8, .4));
    [0, 1, 2, 3].forEach(i => life('s7o' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 30 + i }));
    life('s7m', t, { mouth: 'grin', brows: 'up', look: [.8, -.2], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S8 the app "? ? ?": 8 tiles "Family Haldi Set · Rent ✓" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3D6"/>` + rosettes('s8r', 640, 900, .14, '#F5DFA8') + stand('s8m', MR.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s8ph', 0, 0, 560, 1000, SET_SCREEN('s8a'))}</g>`,
  html: LBL('c11+2.4', '"<span class="hl">Family Haldi Set</span>" 💛', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s8r'), 640, 900, 1, t * 6); [...Array(8)].forEach((_, i) => op($(`s8a-t${i}`), P(t, T('c11') + .3 + i * .3, .2)));
    life('s8m', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S9 comments — "Poori family ne matching pehna hai? 👇" =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s9r', 540, 900, .14, '#F0DDB4') + stand('s9m', MR.haldi, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s9c', ['Haan, haldi mein 💛', 'Sangeet mein 💃', 'Kabhi nahi 😂', 'Har function mein 🙈'])}</g>`,
  html: LBL('c12', 'Poori family ne <span class="hl">matching</span> pehna? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); commentChips('s9c', 4, t, T('c12') + .3, .8, -60, 1100); life('s9m', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], R: [150, -150], hR: 'point', L: [9, -14], seed: 5 }); }
});

// ================= S10 the first booking: another family of 8 at their haldi in the same outfits, haldi splashes =================
addScene('c13', 'c14', {
  svg: weddingThemeBG('s10', 'marigold') + LINEUP('s10f', RENT_FAM_FM) + SPLASH('s10s0', 200, 700) + SPLASH('s10s1', 540, 640, .8) + SPLASH('s10s2', 880, 700) +
    `<g transform="translate(540,470)"><g data-t="c13+0.2" data-k="pop">${notifSVG('🔔 Booking ✓', 'Family Haldi Set (8)', 640)}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1280,
  upd(t) { LINEUP_LIFE('s10f', t, i => ({ mouth: 'big', closed: (i % 3) === 0 })); popIn('s10s0', t, T('c13') + 1.2); popIn('s10s1', t, T('c13') + 1.6); popIn('s10s2', t, T('c13') + 2); }
});

// ================= S11 Papa sees their photo — "Hamare kurte… UNKI family photo mein. Wah! 😂" =================
addScene('c14', 'c16', {
  svg: HOME('s11') + stand('s11p', PAPA_FM.home, 400, feet(.8), .8) + stand('s11mm', MUMMY_FM.home, 780, feet(.76), .76) +
    MINI_PHONE('s11ph', `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FFF3D6"/><text y="-60" text-anchor="middle" font-size="150">👨‍👩‍👧‍👦</text><text y="120" text-anchor="middle" font-size="110">💛💛💛</text>`),
  html: BUB(540, 400, 'c15', 'Hamare kurte… <b>UNKI</b> family photo mein. <b>Wah!</b> 😂', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const talk = t > T('c15');
    const A = life('s11p', t, { mouth: talk ? talkMouth(t, t < T('c16') - .3) : 'o', brows: 'up', look: [.6, .2], R: [120, -110], hR: 'fist', L: [9, -14], seed: 2 }); atHand('s11ph', 's11p', A.hr, 10, -110);
    life('s11mm', t, { mouth: talk ? 'big' : 'smile', brows: 'up', closed: talk, look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, SET_SCREEN('s12a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.9') + flash('s12fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [...Array(8)].forEach((_, i) => op($(`s12a-t${i}`), 1)); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c16') + .9, .3));
    const f = t - T('c16') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Meera, Papa and Mummy; comment box types RENT =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3D6"/>` + rosettes('s13r', 540, 900, .16, '#F5DFA8') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13p', PAPA_FM.haldi, 260, feet(.68), .68) + stand('s13m', MR.haldi, 540, feet(.7), .7) + stand('s13mm', MUMMY_FM.haldi, 820, feet(.66), .66) +
    `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c17', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', '', 320, 42) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13p', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -60], hL: 'thumb', seed: 2 });
    life('s13m', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s13mm', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'open', L: [9, -14], seed: 9 });
    commentType('s13cb', t, T('c17') + 1.0, 'RENT', 700, 7);
  }
});

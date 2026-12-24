// ===== Papa ki PEHLI online kamaai… aur poore mohalle ko bata diya (female voice) =====
// Hetal (HETAL_PK) narrates; Papa Rameshbhai (PAPA_PK), neighbours (NEIGH_PK), uncles (UNCLES_PK). The cream bandhgala
// = BANDH_PK. ₹40,000 = what Papa paid (a story number); no earnings amount. App = "? ? ?" until the reveal.
const HE = HETAL_PK, PA = PAPA_PK, NB = NEIGH_PK, UN = UNCLES_PK, NAMES_PK = ['Bandhgala'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
// Papa's phone with a big, readable "Pehli BOOKING ✓" (no app name)
const bookScreen = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>${arMysteryHeader()}<text y="-130" text-anchor="middle" font-size="150">🔔</text><rect x="-240" y="-60" width="480" height="270" rx="30" fill="${C.emerald}" stroke="${OL}" stroke-width="6"/><text y="50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="84" fill="#fff">Pehli</text><text y="150" text-anchor="middle" font-family="Inter" font-weight="900" font-size="78" fill="#fff">BOOKING ✓</text>`;
const PPH = (id, sc = .27) => `<g id="${id}"><g transform="scale(${sc})">${phoneSVG(id + 'p', 0, 0, 560, 1000, bookScreen)}</g></g>`;

// ================= S1 hook: Papa, phone at arm's length, squinting at "Pehli BOOKING ✓" → both arms up 🙌 =================
const WIN = 'c1+2.2';
addScene(0, 'c2', {
  svg: HOME('s1') + sofaSVG(300, FLOOR) + stand('s1p', PA.kurta, 420, feet(.84), .84) + PPH('s1ph', .3) + `<g id="s1sp" opacity="0">${sparks([[180, 620], [690, 600], [160, 880], [720, 860]], 'c1')}</g>` + stand('s1h', HE, 945, feet(.7), .7) + EMO('s1e', 250, 560, '🤓', 62),
  html: `<div class="title" style="top:330px;font-size:58px" data-t="-1">Papa ki <span class="g">PEHLI</span><br>online <span class="g">KAMAAI</span> 😂</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const w = t > T(WIN); if (w) tf($('s1pw'), 0, -Math.abs(Math.sin((t - T(WIN)) * 7)) * 34);
    const A = life('s1p', t, { mouth: w ? 'big' : 'flat', brows: w ? 'up' : 'worry', look: [w ? 0 : .9, 0], tilt: w ? 0 : -9, R: w ? [150, -130] : [100, -70], hR: 'fist', L: w ? [150, -130] : [9, -14], hL: w ? 'fist' : 'open', seed: 4 });
    atHand('s1ph', 's1p', A.hr, w ? 20 : 26, w ? -90 - Math.abs(Math.sin((t - T(WIN)) * 7)) * 34 : -100, w ? 10 : 0, w ? .8 : 1); op($('s1sp'), w ? 1 : 0);
    life('s1h', t, { mouth: w ? 'big' : 'smile', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s1e', t, .3); if (w) op($('s1e'), 0);
  }
});

// ================= S2 didi's wedding: Papa in the ₹40,000 bandhgala, "1 baar pehna" → "SAMBHAL ke rakhna! ☝️" =================
addScene('c2', 'c4', {
  svg: `<g id="s2a">${weddingThemeBG('s2w', 'marigold')}${stand('s2p', PA.bandh, 540, feet(.88), .88)}${sparks([[290, 640], [800, 620], [280, 900], [810, 900]], 'c2+0.2')}</g>` +
    `<g id="s2b">${HOME('s2h')}${almirahSVG('s2al', 760, FLOOR, 1.1)}${stand('s2q', PA.kurta, 340, feet(.82), .82)}<g id="s2bh">${bandhgalaHangerSVG(BANDH_PK.c, BANDH_PK.d, .8)}</g></g>`,
  html: LBL('c2+0.6', 'Papa ka <span class="hl">₹40,000</span> ka bandhgala 😎', 'c3', 340, 42) + LBL('c3', 'Pehna sirf <span class="hl">1 BAAR</span>', 'c3+1.6', 340, 48) + BUB(480, 420, 'c3+1.6', 'Bhaari hai… <b>SAMBHAL</b> ke rakhna! ☝️', 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const b = t > T('c3') + .95; op($('s2a'), b ? 0 : 1); op($('s2b'), b ? 1 : 0);
    life('s2p', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [50, -36], hR: 'open', L: [50, -36], hL: 'open', seed: 4 });
    tf($('s2al-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s2al-dR'), 0, 0, .13, 0, 150, 0, 1);
    const A = life('s2q', t, { mouth: talkMouth(t, t > T('c3') + 1.6 && t < T('c4') - .3), brows: 'up', look: [.2, 0], tilt: 3, R: [120, -110], hR: 'fist', L: [100, -110], hL: 'point', seed: 4 }); atHand('s2bh', 's2q', A.hr, 10, -14);
  }
});

// ================= S3 Hetal "Ek app pe daal dete hain 📲" → Papa "Ye app-VAPP mujhse nahi hoga 😤" =================
addScene('c4', 'c6', {
  svg: HOME('s3') + sofaSVG(540, FLOOR) + stand('s3h', HE, 290, feet(.8), .8) + stand('s3p', PA.kurta, 780, feet(.82), .82) + `<g id="s3ph"><g transform="scale(.12)">${phoneSVG('s3pp', 0, 0, 420, 820, '')}</g></g>` + EMO('s3e', 970, 560, '😤', 60),
  html: BUB(450, 420, 'c4+1.0', 'Papa, <b>ek app</b> pe rent ke liye daal dete hain 📲', 34, 'c5') + BUB(620, 420, 'c5+0.75', 'Ye <b>app-VAPP</b> mujhse nahi hoga! 😤', 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const p = t >= T('c5'), A = life('s3h', t, { mouth: talkMouth(t, !p && t > T('c4') + 1), brows: 'up', look: [.9, 0], R: [100, -60], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s3ph', 's3h', A.hr, 0, -36);
    life('s3p', t, { mouth: talkMouth(t, p && t > T('c5') + .75 && t < T('c6') - .3), brows: p ? 'angry' : 'up', look: [p ? -.5 : -.9, 0], tilt: p ? Math.sin(t * 11) * 5 : 0, R: p ? [120, -110] : [9, -14], hR: 'open', L: p ? [120, -110] : [9, -14], hL: 'open', seed: 4 }); popIn('s3e', t, T('c5') + 1);
  }
});

// ================= S4 the photo lesson: upside down 🙃 → flash 💥 → thumb 👍 → one good one ✅ "20 photo mein se 1 THEEK 😂" =================
const FAIL = [['flip', 'c7+0.5'], ['flash', 'c7+1.75'], ['thumb', 'c8+0.35'], ['ok', 'c8+1.15']], FX = [170, 415, 665, 910];
addScene('c6', 'c9', {
  svg: HOME('s4') + `<path d="M770,770 H990" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/><g transform="translate(880,782)">${bandhgalaHangerSVG(BANDH_PK.c, BANDH_PK.d, 1)}</g>` + stand('s4h', HE, 190, feet(.62), .62) + stand('s4p', PA.kurta, 480, feet(.65), .65) + `<g id="s4ph"><g transform="scale(.13)">${phoneSVG('s4pp', 0, 0, 420, 820, '')}</g></g>` +
    FAIL.map(([k], i) => `<g transform="translate(${FX[i]},505) scale(.8)"><g id="s4f${i}" opacity="0">${photoFailSVG(k, bandhgalaHangerSVG(BANDH_PK.c, BANDH_PK.d, .56).replace('<g ', '<g data-x="' + i + '" '))}</g></g>`).join('') + flash('s4fl'),
  html: LBL('c6', 'Photo <span class="hl">LESSON</span> 📸', 'c7', 330, 48) + LBL('c7', 'Papa, phone <span class="hl">SEEDHA!</span> 🙃', 'c7+1.45', 330, 46) + LBL('c7+1.45', 'Papa, <span class="hl">FLASH</span> band! 💥', 'c8', 330, 46) + LBL('c8', '20 photo mein se <span class="hl">1 THEEK</span> 😂', 'c8+2.1', 330, 46) + LBL('c8+2.1', '<span class="hl">LIST</span> ho gaya ✓', '', 330, 50),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1290,
  upd(t) {
    FAIL.forEach(([, at], i) => { const a = T(at), k = P(t, a, .35, E.back); op($('s4f' + i), t > a ? 1 : 0); tf($('s4f' + i), 0, 0, lerp(.3, 1, k), [-6, 4, -3, 5][i]); });
    const fl = t - T('c7') - 1.75; op($('s4fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .9 : 0); const flip = t < T('c7') + 1.3, ok = t > T('c8') + 1.15;
    const A = life('s4p', t, { mouth: ok ? 'grin' : 'flat', brows: ok ? 'up' : 'worry', look: [.9, 0], tilt: ok ? 0 : -6, R: [100, -80], hR: 'fist', L: [9, -14], hL: 'open', seed: 4 }); atHand('s4ph', 's4p', A.hr, 6, -40, flip ? 180 : 0);
    life('s4h', t, { mouth: ok ? 'big' : talkMouth(t, t < T('c8')), brows: ok ? 'up' : 'worry', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S5 comments — "Papa phone chalate waqt aise hi? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#EAF1F7"/>` + rosettes('s5r', 540, 900, .14, '#D3E1EC') + stand('s5p', PA.kurta, 220, feet(.7), .7) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Bilkul 😂', 'Font size 100 🔍', 'Mujhe bulate hain 😭', 'Speaker pe baat 📢'])}</g>`,
  html: LBL('c9', '<span class="hl">PAPA</span> phone chalate waqt aise hi? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); commentChips('s5c', 4, t, T('c9') + .3, .55, -60, 1100); life('s5p', t, { mouth: 'flat', brows: 'worry', look: [.8, -.3], tilt: -6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 4 }); }
});

// ================= S6 the phone rings 🔔 "Pehli BOOKING ✓"; Papa reads it at arm's length… twice 🤓 =================
addScene('c10', 'c12', {
  svg: HOME('s6') + sofaSVG(300, FLOOR) + stand('s6p', PA.kurta, 370, feet(.84), .84) + PPH('s6ph', .42) + EMO('s6e', 190, 560, '🔔', 70) + EMO('s6e2', 190, 560, '🤓', 66) + EMO('s6x', 190, 560, '😳', 70),
  html: LBL('c10', '<span class="hl">Kuch din</span> baad… 📅', 'c10+2.2', 340, 46) + LBL('c10+2.2', 'Pehli <span class="hl">BOOKING!</span> 🔔', 'c11', 340, 54) + LBL('c11+2.1', 'Padha… 🤓', 'c11+2.76', 340, 46) + LBL('c11+2.76', '<span class="hl">2 baar</span> padha 🤓🤓', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1280,
  upd(t) {
    const rd = t >= T('c11'), far = P(t, T('c11') + .3, 1.1, E.io), ring = t > T('c10') + 1.2 && !rd, sh = ring ? Math.sin(t * 40) * 5 : 0, wow = t > T('c11') + 3.35;
    const A = life('s6p', t, { mouth: wow ? 'shock' : rd ? 'flat' : 'o', brows: wow ? 'up' : rd ? 'worry' : 'up', look: [.9, 0], tilt: -12 * far + (t > T('c11') + 2.1 && !wow ? Math.sin(t * 6) * 4 : 0), R: [lerp(60, 100, far), lerp(-60, -72, far)], hR: 'fist', L: [9, -14], seed: 4 });
    atHand('s6ph', 's6p', A.hr, lerp(80, 104, far) + sh, lerp(-120, -70, far), sh * .5); popIn('s6e', t, T('c10') + 1.3); if (rd) op($('s6e'), 0); popIn('s6e2', t, T('c11') + 2.1); if (wow) op($('s6e2'), 0); popIn('s6x', t, T('c11') + 3.35);
  }
});

// ================= S7 the society gate: "SHARMA ji! Mera BANDHGALA kamaa raha hai! 😎" · neighbours 😳 =================
addScene('c12', 'c14', {
  svg: societyGateBG('s7') + stand('s7a', NB[0], 660, feet(.76), .76) + stand('s7b', NB[1], 830, feet(.7), .7) + stand('s7c', NB[2], 985, feet(.7), .7) + stand('s7p', PA.kurta, 320, feet(.82), .82) + PPH('s7ph', .2),
  html: LBL('c12', 'Seedha <span class="hl">SOCIETY GATE</span> 🏃‍♂️', 'c13', 330, 46) + BUB(540, 390, 'c13', '<b>SHARMA ji!</b> 📢', 48, 'c13+0.6') + BUB(540, 390, 'c13+0.6', 'Mera <b>BANDHGALA</b> kamaa raha hai! 😎', 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const w = P(t, T('c12'), 1.6, E.out), dx = lerp(-420, 0, w), dy = w < 1 ? -Math.abs(Math.sin(t * 9)) * 12 : 0, s = t >= T('c13') - .1; tf($('s7pw'), dx, dy);
    const A = life('s7p', t, { mouth: s ? talkMouth(t, t < T('c14') - .3) : 'grin', brows: 'up', look: [.9, 0], tilt: s ? Math.sin(t * 5) * 3 : 4, R: [120, -120], hR: 'fist', L: s ? [150, -120] : [40, -40], hL: 'open', seed: 4 }); atHand('s7ph', 's7p', A.hr, dx + 14, dy - 70, 6);
    ['a', 'b', 'c'].forEach((i, n) => life('s7' + i, t, { mouth: s ? (n === 1 ? 'shock' : 'o') : 'smile', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 95 + n }));
  }
});

// ================= S8 evening: three uncles with sherwanis — "HAMARA bhi daal do 🙏" → "Mohalle ke LISTING EXPERT 😎📲" =================
const UX = [540, 750, 955];
addScene('c14', 'c17', {
  svg: HOME('s8', { night: true, lampX: 200 }) + UX.map((x, i) => stand('s8u' + i, UN[i], x, feet(.7), .7) + `<g id="s8s${i}">${sherwaniHangerSVG('', ...UNCLE_SHER_PK[i], .46)}</g>`).join('') + stand('s8p', PA.kurta, 220, feet(.8), .8) + `<g id="s8ph"><g transform="scale(.13)">${phoneSVG('s8pp', 0, 0, 420, 820, '')}</g></g>` + EMO('s8e', 360, 560, '😎', 64),
  html: LBL('c14', 'Shaam tak… <span class="hl">3 UNCLE</span> 😂', 'c15', 340, 48) + BUB(640, 410, 'c15', 'Rameshbhai, <b>HAMARA</b> bhi daal do! 🙏', 40, 'c16') + LBL('c16', 'Mohalle ke <span class="hl">LISTING EXPERT</span> 😎📲', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const pro = t >= T('c16');
    UX.forEach((_, i) => {
      const k = P(t, T('c14') + .15 + i * .5, .7, E.out), dx = lerp(560, 0, k), dy = k < 1 ? -Math.abs(Math.sin(t * 9 + i)) * 10 : 0; tf($('s8u' + i + 'w'), dx, dy);
      const A = life('s8u' + i, t, { mouth: t >= T('c15') && !pro ? talkMouth(t + i * .2, t < T('c16') - .3) : 'smile', brows: 'up', look: [-.9, 0], R: [9, -14], L: [100, -90], hL: 'fist', seed: 101 + i }); atHand('s8s' + i, 's8u' + i, A.hl, dx, dy - 10);
    });
    const Q = life('s8p', t, { mouth: pro ? talkMouth(t, t < T('c17') - .4) : t > T('c14') + 1 ? 'grin' : 'o', brows: 'up', look: [.9, 0], tilt: pro ? -4 : 0, R: pro ? [100, -90] : [60, -70], hR: 'fist', L: pro ? [100, -110] : [9, -14], hL: pro ? 'point' : 'open', seed: 4 }); atHand('s8ph', 's8p', Q.hr, 0, -40); popIn('s8e', t, T('c16') + .3);
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s9p', 0, 0, 560, 1000, returnsScreen('s9a', [BANDH_PK, { sherwani: true, c: UNCLE_SHER_PK[0][0], d: UNCLE_SHER_PK[0][1] }, { sherwani: true, c: UNCLE_SHER_PK[1][0], d: UNCLE_SHER_PK[1][1] }], ['Bandhgala', 'Sherwani', 'Sherwani']))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.7') + flash('s9fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.7') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.7">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => op($('s9a-r' + i), 1)); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9a-real'), P(t, T('c17') + .7, .3));
    const f = t - T('c17') - .7; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 end card: Hetal and Papa (in the bandhgala); comment box types RENT; "Papa ko bhejo 😂" =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s10r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s10h', HE, 370, feet(.7), .7) + stand('s10p', PA.bandh, 720, feet(.74), .74) + `<g transform="translate(540,470)"><g data-t="c18+0.3" data-k="pop">${commentBoxSVG('s10cb', 700)}</g></g>`,
  html: LBL('c18', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c19', 320, 42) + LBL('c19', '<span class="hl">Papa</span> ko bhejo 😂', '', 320, 48) + `<img id="s10wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6);
    life('s10h', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s10p', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 4 });
    commentType('s10cb', t, T('c18') + 1.0, 'RENT', 700, 7);
  }
});

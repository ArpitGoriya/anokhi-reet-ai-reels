// ===== Shaadi mein sabne dulhan ki behen ke lehenge ki tareef ki… wo lehenga meri MUMMY ka tha (female voice) =====
// Hetal (HETAL_ML) narrates; Mummy (MUMMY_ML, young bride MUMMY_ML_BRIDE), Riya (RIYA_ML), aunties (AUNTIES_ML).
// App = "? ? ?"; name at the reveal. Full bodies in every scene.
const HT = HETAL_ML, MM = MUMMY_ML, RY = RIYA_ML, AU = AUNTIES_ML;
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
const CAM_SCREEN = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#1E1715"/><rect x="-230" y="-380" width="460" height="640" rx="16" fill="#F2C9A8"/><text y="-30" text-anchor="middle" font-size="160">👑</text><circle cy="380" r="60" fill="#fff" stroke="#999" stroke-width="8"/>`;
const TITLE_LEH = ['Gold-Red Vintage', 'Lehenga'];
// the wedding crowd around Riya (S1, S6, S8 share it)
const CROWD = (id, hetal = true) => weddingThemeBG(id, 'marigold') +
  (hetal ? stand(id + 'h', HT.suit, 120, feet(.62), .62) : '') + stand(id + 'a0', AU[0], 330, feet(.64), .64) + stand(id + 'r', RY, 560, feet(.66), .66) +
  stand(id + 'a1', AU[1], 790, feet(.64), .64) + stand(id + 'a2', AU[2], 985, feet(.6), .6);
const AUNT = (id, t, o = {}) => [0, 1, 2].forEach(i => life(id + 'a' + i, t, Object.assign({ mouth: 'grin', brows: 'up', look: [i === 0 ? .8 : -.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 10 + i }, o[i] || {})));

// ================= S1 hook: everyone praising Riya's lehenga; Hetal at the edge, hand on mouth 😳 =================
addScene(0, 'c3', {
  svg: CROWD('s1') + sparks([[560, 520], [430, 640], [690, 640]], '0.3') + EMO('s1e', 120, 500, '😳', 60),
  html: `<div class="title" style="top:320px;font-size:50px" data-t="-1">Sab tareef kar rahe the… lehenga meri <span class="g">MUMMY</span> ka tha 😳</div>` +
    BUB(330, 470, 'c2', 'Kitna <b>ROYAL</b> hai! 😍', 32) + BUB(780, 470, 'c2+1.2', 'Aisa kaam aajkal <b>KAHAN?</b> ✨', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s1r', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    AUNT('s1', t, { 0: { mouth: t > T('c2') && t < T('c2') + 1.2 ? talkMouth(t, true) : 'grin' }, 1: { mouth: t > T('c2') + 1.2 ? talkMouth(t, true) : 'grin' }, 2: { mouth: 'o' } });
    life('s1h', t, { mouth: 'shock', brows: 'up', look: [.8, 0], R: [160, -170], hR: 'open', L: [9, -14], seed: 5 });
    popIn('s1e', t, .8);
  }
});

// ================= S2 Hetal shocked — "Wo lehenga… MERI Mummy ka 😳" =================
addScene('c3', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s2r', 540, 900, .14, '#F0DDB4') + stand('s2h', HT.suit, 540, feet(.84), .84) +
    TAG('s2t', 540, 470, 'Wo lehenga… MERI Mummy ka 😳'),
  html: LBL('c3', 'Main dekh ke <span class="hl">SHOCK</span> 😱', '', 340, 46),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1280,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 8); popIn('s2t', t, T('c4') + .2);
    life('s2h', t, { mouth: 'shock', brows: 'up', look: [0, 0], tilt: Math.sin(t * 7) * 2, R: [160, -170], hR: 'open', L: [160, -170], hL: 'open', seed: 5 });
  }
});

// ================= S3 sepia flashback: young Mummy as a bride in the same lehenga, a camera flash 📸 =================
addScene('c5', 'c6', {
  svg: `<rect width="${W}" height="${H}" fill="#E9DCC4"/>` + rosettes('s3r', 540, 900, .14, '#D9C7A6') +
    `<g transform="translate(540,830) rotate(-3)">${sepiaPhotoSVG('s3ph', 680, 860, weddingThemeBG('s3w', 'marigold') + stand('s3m', MUMMY_ML_BRIDE, 540, feet(.82), .82))}</g>` +
    TAG('s3t', 540, 470, '25 saal pehle 💍') + flash('s3fl'),
  html: LBL('c5', '⏪ Mummy ki <span class="hl">shaadi</span>', '', 300, 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1310,
  upd(t) {
    life('s3m', t, { mouth: 'shy', brows: 'up', look: [0, .3], tilt: -4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 6 });
    popIn('s3t', t, T('c5') + .5); const f = t - T('c5') - 1.2; op($('s3fl'), f > 0 && f < .35 ? (1 - f / .35) * .8 : 0);
  }
});

// ================= S4 home: the lehenga folded in the steel trunk — "Ab kaun pehnega aise PURANE design? 🙄" =================
addScene('c6', 'c7', {
  svg: HOME('s4') + `<g transform="translate(330,${FLOOR + 10})">${steelTrunkSVG('s4tr', 460, ['#A8192A', '#E3B341', '#A8192A', '#C9B8A6'])}</g>` +
    stand('s4m', MM, 760, feet(.8), .8),
  html: LBL('c6', 'Saalon se <span class="hl">trunk</span> mein 🔒', '', 340, 44) + BUB(600, 470, 'c6+1.6', 'Ab kaun pehnega aise <b>PURANE</b> design? 🙄', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { trunkOpen('s4tr', 1); },
  upd(t) {
    const talk = t > T('c6') + 1.6;
    life('s4m', t, { mouth: talk ? talkMouth(t, t < T('c7') - .3) : 'flat', brows: talk ? 'angry' : 'up', look: [-.8, .3], tilt: talk ? Math.sin(t * 3) * 3 : 0,
      R: [9, -14], L: talk ? [100, -40 + Math.sin(t * 6) * 15] : [9, -14], hL: 'open', seed: 9 });
  }
});

// ================= S5 the app "? ? ?": listing it — "Pichle mahine list kiya 📲" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#F5E6EE"/>` + rosettes('s5r', 640, 900, .14, '#E8CCDA') + stand('s5h', HT.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s5ph', 0, 0, 560, 1000, listScreen('s5a', VINTAGE_LEH_ML, TITLE_LEH))}</g>`,
  html: LBL('c7', '📅 Pichle mahine <span class="hl">list</span> kiya 📲', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s5r'), 640, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s5a-s${i}`), P(t, T('c7') + .4 + i * .45, .2))); op($('s5a-card'), P(t, T('c7') + 2.4, .25));
    life('s5h', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S6 the wedding again: Riya twirls — "Sabse ROYAL look 👑" =================
addScene('c8', 'c9', {
  svg: CROWD('s6', false) + sparks([[400, 560], [720, 560], [560, 470]], 'c8+0.3'),
  html: LBL('c8', 'Aaj ki shaadi ka sabse <span class="hl">ROYAL</span> look 👑', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s6r', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 4) * 5, R: [9, -14], L: [9, -14], seed: 3 });
    AUNT('s6', t, { 0: { mouth: 'big', closed: true }, 1: { mouth: 'grin' }, 2: { mouth: 'o' } });
  }
});

// ================= S7 comments — "Mummy ka purana lehenga ya saree hai? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s7r', 540, 900, .14, '#F0DDB4') + stand('s7m', MM, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Haan, trunk mein 🥹', 'Bahut saare 😅', 'Shaadi wala ❤️', 'Nani ka bhi 👵'])}</g>`,
  html: LBL('c9', 'Mummy ka <span class="hl">purana</span> lehenga ya saree? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c9') + .3, .8, -60, 1100); life('s7m', t, { mouth: 'smile', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 }); }
});

// ================= S8 Hetal secretly clicks Riya and sends it to "Mummy ❤️" =================
addScene('c10', 'c11', {
  svg: weddingThemeBG('s8', 'marigold') + stand('s8h', HT.suit, 300, feet(.74), .74) + stand('s8r', RY, 770, feet(.74), .74) + MINI_PHONE('s8ph', CAM_SCREEN) +
    TAG('s8t', 540, 470, 'Sent to Mummy ❤️ ✓✓') + flash('s8fl') + EMO('s8e', 140, 560, '🤫', 60),
  html: LBL('c10', '<span class="hl">Chupke</span> se 📸', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const A = life('s8h', t, { mouth: 'smirk', brows: 'up', look: [.8, 0], R: [120, -110], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s8ph', 's8h', A.hr, 10, -110);
    life('s8r', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: 4, R: [150, -60], hR: 'open', L: [9, -14], seed: 3 });
    const f = t - T('c10') - .9; op($('s8fl'), f > 0 && f < .3 ? (1 - f / .3) * .7 : 0); popIn('s8t', t, T('c10') + 1.6); popIn('s8e', t, T('c10') + .3);
  }
});

// ================= S9 Mummy's voice note plays — "Kaun bolta tha PURANA design? Ab DEKHO! 😎" =================
addScene('c11', 'c13', {
  svg: HOME('s9') + stand('s9m', MM, 540, feet(.72), .72) + MINI_PHONE('s9ph', groupChatScreen('Mummy ❤️', 'online', [{ me: true, lines: ['📸 Photo'] }])) +
    `<g transform="translate(540,440)"><g data-t="c11+0.4" data-k="pop">${voiceNoteSVG('s9vn')}</g></g>`,
  html: LBL('c11', 'Mummy ka <span class="hl">voice note</span> 🎤', '', 300, 44) + BUB(540, 545, 'c12', 'Kaun bolta tha <b>PURANA</b> design? Ab <b>DEKHO!</b> 😎', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    voiceNotePlay('s9vn', t, T('c12'), T('c13') - .2);
    const laugh = t > T('c11') + .6 && t < T('c12');
    const A = life('s9m', t, { mouth: laugh ? 'big' : (t > T('c12') ? talkMouth(t, t < T('c13') - .3) : 'smile'), brows: 'up', closed: laugh, look: [.6, .2], tilt: laugh ? Math.sin(t * 9) * 4 : 0,
      R: [120, -110], hR: 'fist', L: [9, -14], seed: 9 });
    atHand('s9ph', 's9m', A.hr, 10, -110);
  }
});

// ================= S10 the message — "Meri 3 aur sarees bhi trunk mein hain. Sab DAAL de 😤"; Mummy opens the trunk =================
addScene('c13', 'c14', {
  svg: HOME('s10') + `<g transform="translate(320,${FLOOR + 10})">${steelTrunkSVG('s10tr', 460, ['#2F8A4E', '#E3B341', '#7A4FA0', '#C0262D'])}</g>` +
    stand('s10m', MM, 770, feet(.8), .8) + sparks([[320, 640]], 'c13+1.4'),
  html: BUB(540, 330, 'c13+0.3', '💬 Meri <b>3 aur sarees</b> bhi trunk mein hain.<br>Sab <b>DAAL</b> de 😤', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    trunkOpen('s10tr', P(t, T('c13') + 1, .8, E.out));
    life('s10m', t, { mouth: 'grin', brows: 'angry', look: [-.8, .3], R: [9, -14], L: [110, -50], hL: 'point', seed: 9 });
  }
});

// ================= S11 "PURANA lehenga… NAYA rutba 👑" — then and now, side by side =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s11r', 540, 900, .14, '#F0DDB4') +
    `<g transform="translate(300,900) rotate(-4)">${sepiaPhotoSVG('s11ph', 460, 640, weddingThemeBG('s11w', 'marigold') + stand('s11m', MUMMY_ML_BRIDE, 540, feet(.84), .84))}</g>` +
    stand('s11ry', RY, 800, feet(.74), .74) + `<g transform="translate(800,520)"><g data-t="c14+0.6" data-k="pop">${crownSVG ? crownSVG() : ''}</g></g>` + sparks([[680, 620], [920, 620]], 'c14+0.4'),
  html: LBL('c14', '<span class="hl">PURANA</span> lehenga… <span class="hl">NAYA</span> rutba 👑', '', 340, 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11m', t, { mouth: 'shy', brows: 'up', look: [0, .3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 6 });
    life('s11ry', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [9, -14], L: [9, -14], seed: 3 });
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, listScreen('s12a', VINTAGE_LEH_ML, TITLE_LEH))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s12fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s12a-s${i}`), 1)); op($('s12a-card'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Hetal and Mummy; comment box types RENT; "Mummy ko bhejo 🥹" =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F5E6EE"/>` + rosettes('s13r', 540, 900, .16, '#E8CCDA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13h', HT.home, 370, feet(.74), .74) + stand('s13m', MM, 720, feet(.76), .76) +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c16', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', '', 320, 42) +
    `<div class="pill" style="left:540px;top:1450px;font-size:36px" data-t="c17">Mummy ko <b>bhejo</b> 🥹</div>` +
    `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13h', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: WAVE(t, T('c16')), hL: 'open', seed: 5 });
    life('s13m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    commentType('s13cb', t, T('c16') + 1.0, 'RENT', 700, 7);
  }
});

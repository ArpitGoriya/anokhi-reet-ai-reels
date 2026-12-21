// ===== Har function mein ek hi sawaal: "Shaadi wala lehenga kyun nahi pehna?" (female voice) =====
// Nisha (NISHA_SW) narrates; Mausi saas (MAUSI_SW), Chachi (CHACHI_SW), Saas ji (SAAS_SW), Karan (KARAN_SW), new brides
// (BRIDES_SW), guests (GUESTS_BB). The red bridal lehenga RED_BRIDAL_SW everywhere. App = "? ? ?"; name at the reveal.
const NSW = NISHA_SW;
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
const TITLE_SW = ['Red Bridal', 'Lehenga'];
const COVERED = id => { $(id + '-inside').innerHTML = `<g transform="translate(0,-470)">${coverBagSVG(RED_BRIDAL_SW, .62)}</g>`; };
const openAl = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); };
const auntyTalk = (t, from, to) => (t > from && t < to ? talkMouth(t, t < to - .3) : 'smirk');

// ================= S1 hook: Nisha squeezed between Mausi saas and Chachi, both pointing =================
addScene(0, 'c5', {
  svg: weddingThemeBG('s1', 'pink') + stand('s1a', MAUSI_SW, 200, feet(.74), .74) + stand('s1n', NSW.suit, 540, feet(.74), .74) + stand('s1c', CHACHI_SW, 880, feet(.74), .74) +
    EMO('s1e', 540, 470, '😩', 64),
  html: `<div class="title" style="top:330px;font-size:56px" data-t="-1" data-out="c2">Pehno toh <span class="g">PROBLEM</span>… na pehno toh <span class="g">PROBLEM</span> 😩</div>` +
    BUB(420, 440, 'c2+0.1', 'Shaadi wala lehenga <b>KYUN</b> nahi pehna? 🤨', 34, 'c3') + BUB(660, 440, 'c3+0.1', '<b>PHIR</b> se wahi lehenga? 🙄', 38, 'c4') +
    LBL('c4', 'Pehno toh <span class="hl">PROBLEM</span> ❌ · Na pehno toh <span class="hl">PROBLEM</span> ❌', '', 340, 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    life('s1a', t, { mouth: auntyTalk(t, T('c2'), T('c3')), brows: 'up', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 11 });
    life('s1c', t, { mouth: auntyTalk(t, T('c3'), T('c4')), brows: 'up', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'point', seed: 12 });
    life('s1n', t, { mouth: 'grit', brows: 'worry', look: [t < T('c3') ? -.8 : .8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s1e', t, T('c4'));
  }
});

// ================= S2 home: the bridal lehenga in its cover in the almari — "Shaadi ko 1 SAAL · Almari mein 🔒" =================
addScene('c5', 'c6', {
  svg: HOME('s2') + almirahSVG('s2al', 330, FLOOR, 1.05) + stand('s2n', NSW.home, 760, feet(.8), .8) + TAG('s2t', 540, 470, 'Shaadi ko 1 SAAL · Almari mein 🔒'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { COVERED('s2al'); },
  upd(t) { openAl('s2al', P(t, T('c5'), .5, E.out)); popIn('s2t', t, T('c5') + .4); life('s2n', t, { mouth: 'flat', brows: 'worry', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'point', seed: 5 }); }
});

// ================= S3 function 1: Nisha in a blue suit · Mausi — "pehna kyun NAHI? 🤨" · "Na pehna = PROBLEM ❌" =================
addScene('c6', 'c7', {
  svg: weddingThemeBG('s3', 'marigold') + stand('s3a', MAUSI_SW, 300, feet(.8), .8) + stand('s3n', NSW.suit, 720, feet(.78), .78) + TAG('s3t', 540, 300, 'Na pehna = PROBLEM ❌'),
  html: BUB(540, 440, 'c6+1.3', 'Itna mehenga lehenga… pehna kyun <b>NAHI?</b> 🤨', 34),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s3a', t, { mouth: auntyTalk(t, T('c6') + 1.3, T('c7')), brows: 'up', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 11 });
    life('s3n', t, { mouth: 'grit', brows: 'worry', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s3t', t, T('c6') + .2);
  }
});

// ================= S4 function 2: Nisha in the bridal lehenga · Chachi — "Shaadi wala hi PHIR se? 🙄" · "Pehna = PROBLEM ❌" =================
addScene('c7', 'c8', {
  svg: weddingThemeBG('s4', 'white') + stand('s4n', NSW.bridal, 340, feet(.8), .8) + stand('s4c', CHACHI_SW, 780, feet(.8), .8) + TAG('s4t', 540, 300, 'Pehna = PROBLEM ❌'),
  html: BUB(560, 440, 'c7+1', 'Shaadi wala hi <b>PHIR</b> se? 🙄', 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s4c', t, { mouth: auntyTalk(t, T('c7') + 1, T('c8')), brows: 'up', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'point', seed: 12 });
    life('s4n', t, { mouth: 'grit', brows: 'worry', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s4t', t, T('c7') + .2);
  }
});

// ================= S5 Nisha stuck inside a giant "?" — "Beech mein PHAS gayi 😵" =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FCEFD9"/>` + rosettes('s5r', 540, 900, .14, '#F2DDB4') + `<g id="s5q" transform="translate(540,760)">${bigQuestionSVG(1.25)}</g>` +
    stand('s5n', NSW.suit, 540, feet(.66), .66) + TAG('s5t', 540, 300, 'Beech mein PHAS gayi 😵'),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) {
    tf($('s5r'), 540, 900, 1, t * 6); tf($('s5q'), 540, 760, lerp(.6, 1, P(t, T('c8'), .4, E.back)), Math.sin(t * 3) * 3);
    life('s5n', t, { mouth: 'shock', brows: 'worry', look: [0, -.3], tilt: Math.sin(t * 4) * 5, R: [160, -170], hR: 'open', L: [160, -170], hL: 'open', seed: 5 }); popIn('s5t', t, T('c8') + .2);
  }
});

// ================= S6 comments — "Pehno toh problem, na pehno toh problem? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEAF0"/>` + rosettes('s6r', 540, 900, .14, '#F2D2DE') + stand('s6n', NSW.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Haan 😭', 'Har function 😩', 'Mere saath bhi 🙈', 'Mausi saas 😂'])}</g>`,
  html: LBL('c9', 'Pehno toh problem, na pehno toh <span class="hl">problem?</span> 👇', '', 340, 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1190,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c9') + .4, .8, -60, 1100); life('s6n', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], R: [150, -150], hR: 'point', L: [9, -14], seed: 5 }); }
});

// ================= S7 Nisha at home, 💡 — "Aisi jagah bhejo jahan koi SAWAAL na ho 🤔" =================
addScene('c10', 'c11', {
  svg: HOME('s7') + almirahSVG('s7al', 300, FLOOR, 1.05) + stand('s7n', NSW.home, 760, feet(.8), .8) + EMO('s7e', 900, 520, '💡', 80),
  html: LBL('c10+1', 'Aisi jagah bhejo jahan koi <span class="hl">SAWAAL</span> na ho 🤔', '', 340, 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { COVERED('s7al'); },
  upd(t) { openAl('s7al', 1); popIn('s7e', t, T('c10') + .6); life('s7n', t, { mouth: t > T('c10') + .6 ? 'grin' : 'flat', brows: 'up', look: [-.6, -.3], R: [9, -14], L: [100, -60], hL: 'point', seed: 5 }); }
});

// ================= S8 the app "? ? ?": Photo → Size → Rent → Ready, "Red Bridal Lehenga · Rent par ✓" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEAF0"/>` + rosettes('s8r', 640, 900, .14, '#F2D2DE') + stand('s8n', NSW.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s8ph', 0, 0, 560, 1000, listScreen('s8a', RED_BRIDAL_SW, TITLE_SW))}</g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s8r'), 640, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s8a-s${i}`), P(t, T('c11') + .3 + i * .35, .2))); op($('s8a-card'), P(t, T('c11') + 1.9, .25));
    life('s8n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S9 two new brides in the red lehenga at their mandaps; guests smile — "Wahan sirf TAREEF hoti hai 💕" =================
const BRIDE_SWAP = 38.8;
addScene('c12', 'c13', {
  svg: mandapBG('s9', { noFire: true }) + [0, 1].map(i => `<g id="s9b${i}">` + stand('s9br' + i, BRIDES_SW[i], 540, feet(.8), .8) +
      stand('s9g' + i, GUESTS_BB[i], i ? 860 : 210, feet(.68), .68) + `</g>`).join('') + EMO('s9e', 980, 470, '😍', 60) + sparks([[400, 620], [680, 600], [540, 500]], 'c12+0.2'),
  html: LBL('c12+1.2', 'Wahan sirf <span class="hl">TAREEF</span> hoti hai 💕', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const k = t < BRIDE_SWAP ? 0 : 1; op($('s9b0'), k ? 0 : 1); op($('s9b1'), k);
    life('s9br' + k, t, { mouth: 'shy', brows: 'up', closed: true, look: [0, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 20 + k });
    life('s9g' + k, t, { mouth: 'big', brows: 'up', look: [k ? -.9 : .9, 0], R: k ? [9, -14] : [150, -60], hR: 'thumb', L: k ? [150, -60] : [9, -14], hL: 'thumb', seed: 11 + k });
    popIn('s9e', t, BRIDE_SWAP + .3);
  }
});

// ================= S10 next function: Mausi "Lehenga KAHAN hai? 🤨" · Saas ji steps in: "Meri bahu ka lehenga KAMAATA hai! 😎" =================
addScene('c13', 'c15', {
  svg: weddingThemeBG('s10', 'marigold') + stand('s10a', MAUSI_SW, 220, feet(.74), .74) + stand('s10n', NSW.suit, 520, feet(.72), .72) + stand('s10s', SAAS_SW, 840, feet(.76), .76) +
    EMO('s10e', 220, 480, '😶', 60),
  html: BUB(380, 440, 'c13+0.9', 'Lehenga <b>KAHAN</b> hai? 🤨', 38, 'c14') +
    BUB(560, 440, 'c14+1.2', 'Wo <b>KAAM</b> pe gaya hai. Meri bahu ka lehenga <b>KAMAATA</b> hai! 😎', 30),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const x = lerp(1060, 840, P(t, T('c14'), .7, E.out)); tf($('s10sw'), x - 840, 0);
    life('s10a', t, { mouth: t > T('c14') + 2.5 ? 'o' : auntyTalk(t, T('c13') + .9, T('c14')), brows: 'up', look: [.9, 0], R: t < T('c14') ? [100, -60] : [9, -14], hR: 'point', L: [9, -14], seed: 11 });
    life('s10s', t, { mouth: auntyTalk(t, T('c14') + 1.2, T('c15')), brows: 'up', look: [-.9, 0], tilt: -4, R: [9, -14], L: [100, -60], hL: 'open', seed: 3 });
    life('s10n', t, { mouth: t > T('c14') + 2 ? 'shy' : 'grit', brows: t > T('c14') + 2 ? 'up' : 'worry', closed: t > T('c14') + 3, look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    popIn('s10e', t, T('c14') + 3);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, listScreen('s11a', RED_BRIDAL_SW, TITLE_SW))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s11fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11a-s${i}`), 1)); op($('s11a-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Nisha, Saas ji and Karan; comment box types RENT; "Saas ko bhejo 😂" =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBEAF0"/>` + rosettes('s12r', 540, 900, .16, '#F2D2DE') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12s', SAAS_SW, 250, feet(.66), .66) + stand('s12n', NSW.home, 540, feet(.7), .7) + stand('s12k', KARAN_SW, 830, feet(.7), .7) +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c16', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c17', 320, 42) +
    LBL('c17', '<span class="hl">Saas</span> ko bhejo 😂', '', 320, 46) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12s', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [9, -14], L: [150, -60], hL: 'thumb', seed: 3 });
    life('s12n', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 2 });
    commentType('s12cb', t, T('c16') + 1.0, 'RENT', 700, 7);
  }
});

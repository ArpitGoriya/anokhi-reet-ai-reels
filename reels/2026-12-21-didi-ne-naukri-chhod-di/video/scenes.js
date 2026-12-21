// ===== Bhai ko laga Didi ne NAUKRI chhod di… kyunki roz ghar pe photo shoot karti hai (female voice) =====
// Riya (RIYA_DN) narrates; her brother Harsh (HARSH_DN, t-shirt and shorts, chips), Mummy (MUMMY_DN), Papa (PAPA_DN).
// Outfits shot for listing: PEACH_LEH_DN, GREEN_SAREE_DN, CREAM_SHER_DN. App = "? ? ?"; name at the reveal. Full bodies.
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
const SOFA = (x, sc = .6) => `<g transform="translate(${x},${FLOOR}) scale(${sc})">${sofaSVG(0, 0)}</g>`;
const TRIPOD = (id, x) => `<g id="${id}" transform="translate(${x},${FLOOR}) scale(-1,1)">${tripodPhoneSVG(.9)}</g>`;
const LEH_H = (id, x, y = 760) => `<g id="${id}" transform="translate(${x},${y})">${lehengaHangerSVG('', PEACH_LEH_DN, .62)}</g>`;
const SAREE_H = (id, x, y = 470) => `<g id="${id}" transform="translate(${x},${y})">${sareeHangerSVG(...GREEN_SAREE_DN, 1)}</g>`;
const SHER_H = (id, x, y = 720) => `<g id="${id}" transform="translate(${x},${y})">${sherwaniHangerSVG('', ...CREAM_SHER_DN, .62)}</g>`;
const LOOKS = [PEACH_LEH_DN, { saree: true, c: GREEN_SAREE_DN[0], d: GREEN_SAREE_DN[1], b: GREEN_SAREE_DN[2] }, { sherwani: true, c: CREAM_SHER_DN[0], d: CREAM_SHER_DN[1] }];
const NAMES = ['Peach Lehenga', 'Green Saree', 'Cream Sherwani'];
const CHIPS = id => `<g id="${id}">${chipsPacketSVG(.8)}</g>` + [0, 1, 2].map(i => `<g id="${id}c${i}">${chipSVG()}</g>`).join('');
const chipsFall = (id, who, h, t, t0) => { const p = toScene(who, h); tf($(id), p[0], p[1] - 30); [0, 1, 2].forEach(i => { const u = Math.max(0, t - t0 - i * .25); tf($(`${id}c${i}`), p[0] - 20 + i * 20, p[1] + 10 + Math.min(u * 600, FLOOR - p[1])); op($(`${id}c${i}`), t > t0 + i * .25 ? 1 : 0); }); };
// the photo-shoot set: window, hanger, tripod, Riya behind it
const SHOOT = (id, hanger) => HOME(id) + SOFA(880) + hanger + TRIPOD(id + 'tp', 480) + stand(id + 'r', RIYA_DN, 640, feet(.78), .78);
const shootRiya = (id, t) => life(id + 'r', t, { mouth: 'smile', brows: 'up', look: [-.9, 0], tilt: -4, R: [9, -14], L: [100, -60], hL: 'point', seed: 5 });

// ================= S1 hook: Riya shoots a lehenga by the window; Harsh by the sofa, jaw dropped, chips falling =================
addScene(0, 'c4', {
  svg: SHOOT('s1', LEH_H('s1h', 300)) + stand('s1b', HARSH_DN, 980, feet(.74), .74) + CHIPS('s1ch') + EMO('s1e', 980, 520, '😳', 70) + flash('s1fl'),
  html: `<div class="title" style="top:330px;font-size:58px" data-t="-1" data-out="c3">Bhai ko laga Didi ne <span class="g">NAUKRI</span> chhod di 😳</div>` +
    LBL('c3', 'Sach kya tha? <span class="hl">End tak</span> dekho 👀', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    shootRiya('s1', t);
    const B = life('s1b', t, { mouth: 'shock', brows: 'up', look: [-.9, 0], tilt: -10, R: [9, -14], L: [60, -40], hL: 'fist', seed: 12 });
    chipsFall('s1ch', 's1b', B.hl, t, .8); popIn('s1e', t, .5);
    const f = (t - T('c2') - .4) % 1.4; op($('s1fl'), t > T('c2') && f > 0 && f < .25 ? (1 - f / .25) * .7 : 0);
  }
});

// ================= S2 the days: SUBAH lehenga · DOPAHAR saree · SHAAM sherwani — Harsh peeks from a new spot each time =================
const DAY_SPOTS = [[980, -10, '👀'], [790, 8, '🫣'], [150, 10, '😳']];
addScene('c4', 'c7', {
  svg: SHOOT('s2', LEH_H('s2h0', 300) + SAREE_H('s2h1', 300) + SHER_H('s2h2', 300)) +
    DAY_SPOTS.map(([x], i) => stand('s2b' + i, HARSH_DN, x, feet(.6), .6)).join('') + DAY_SPOTS.map(([x, , e], i) => EMO('s2e' + i, x, 600, e, 56)).join('') +
    `<rect id="s2tint" width="${W}" height="${H}" fill="#1E2A5A" opacity="0"/>` +
    TAG('s2t0', 540, 470, 'SUBAH ☀️ · lehenga') + TAG('s2t1', 540, 470, 'DOPAHAR 🌤️ · saree') + TAG('s2t2', 540, 470, 'SHAAM 🌙 · sherwani'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const k = t < T('c5') ? 0 : t < T('c6') ? 1 : 2, at = T(['c4', 'c5', 'c6'][k]);
    [0, 1, 2].forEach(i => { op($('s2h' + i), i === k ? 1 : 0); op($('s2b' + i), i === k ? 1 : 0); op($('s2t' + i), 0); op($('s2e' + i), 0); });
    popIn('s2t' + k, t, at + .1); popIn('s2e' + k, t, at + .5); op($('s2tint'), k === 2 ? .18 : 0);
    shootRiya('s2', t);
    life('s2b' + k, t, { mouth: 'o', brows: 'up', look: [k === 2 ? .9 : -.9, 0], tilt: DAY_SPOTS[k][1], R: [9, -14], L: [9, -14], seed: 12 });
  }
});

// ================= S3 Harsh points at the calendar — "Office? JAATI hi nahi 🤨" =================
addScene('c7', 'c8', {
  svg: HOME('s3', { noWindow: true }) + `<g transform="translate(300,560)">${calendarSVG('s3cal', 'MON – FRI', '🏢❌')}</g>` + stand('s3b', HARSH_DN, 700, feet(.82), .82),
  html: LBL('c7', 'Office? <span class="hl">JAATI</span> hi nahi 🤨', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { life('s3b', t, { mouth: 'smirk', brows: 'angry', look: [-.9, -.2], R: [9, -14], L: [100, -60], hL: 'point', seed: 12 }); }
});

// ================= S4 the family MEETING: Harsh the news anchor; Papa lowers his newspaper 😳, Mummy pushes her specs up 🧐 =================
addScene('c8', 'c11', {
  svg: HOME('s4') + SOFA(760, .75) + stand('s4b', HARSH_DN, 220, feet(.8), .8) + stand('s4m', MUMMY_DN, 620, feet(.74), .74) + stand('s4p', PAPA_DN, 880, feet(.76), .76) +
    `<g id="s4np">${newspaperSVG(170, 120)}</g>` + EMO('s4e0', 790, 480, '😳', 60) + EMO('s4e1', 480, 480, '🧐', 60),
  html: LBL('c8', '🚨 Family <span class="hl">MEETING</span>', 'c9', 340, 46) +
    BUB(540, 450, 'c9', 'Didi ne <b>NAUKRI</b> chhod di hai… ab <b>INFLUENCER</b> banegi! 😱', 32, 'c10'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const talk = t > T('c9') && t < T('c10');
    life('s4b', t, { mouth: talk ? talkMouth(t, true) : 'grit', brows: talk ? 'up' : 'angry', look: [.9, 0], R: talk ? [150, -60] : [100, -60], hR: talk ? 'open' : 'point', L: [9, -14], seed: 12 });
    const down = P(t, T('c10') + .1, .4, E.out);
    const A = life('s4p', t, { mouth: down > .5 ? 'shock' : 'flat', brows: down > .5 ? 'up' : 'worry', look: [-.8, .2], R: CLASP, hR: 'fist', L: CLASP, hL: 'fist', seed: 2 });
    tf($('s4np'), 880, FLOOR - 300 + down * 80);
    life('s4m', t, { mouth: t > T('c10') + 1.6 ? 'flat' : 'o', brows: t > T('c10') + 1.6 ? 'angry' : 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    popIn('s4e0', t, T('c10') + .4); popIn('s4e1', t, T('c10') + 1.7);
  }
});

// ================= S5 comments — "Ghar mein sabse zyada DRAMA kaun karta hai? 👇" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3D6"/>` + rosettes('s5r', 540, 900, .14, '#F5DFA8') + stand('s5b', HARSH_DN, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Chhota bhai 😂', 'Main 🙈', 'Mummy 😅', 'Papa ka newspaper 📰'])}</g>`,
  html: LBL('c11', 'Ghar mein sabse zyada <span class="hl">DRAMA</span> kaun? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); commentChips('s5c', 4, t, T('c11') + .3, .7, -60, 1100); life('s5b', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: Math.sin(t * 4) * 4, R: [150, -150], hR: 'open', L: [150, -150], hL: 'open', seed: 12 }); }
});

// ================= S6 all three round Riya at the dining table — Mummy "Sach batao… NAUKRI ka kya hua? 🤨" =================
const TABLE = id => deskSVG(320, FLOOR - 170, 240) + `<g id="${id}" transform="translate(320,${FLOOR - 170})">${laptopSVG(.8)}</g>`;
addScene('c12', 'c13', {
  svg: HOME('s6', { noWindow: true }) + TABLE('s6l') + stand('s6r', RIYA_DN, 100, feet(.62), .62) + stand('s6b', HARSH_DN, 540, feet(.66), .66) +
    stand('s6m', MUMMY_DN, 740, feet(.68), .68) + stand('s6p', PAPA_DN, 950, feet(.68), .68),
  html: BUB(700, 450, 'c12+1', 'Sach batao… <b>NAUKRI</b> ka kya hua? 🤨', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s6r', t, { mouth: 'flat', brows: 'up', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 5 });
    life('s6b', t, { mouth: 'smirk', brows: 'angry', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'point', seed: 12 });
    life('s6m', t, { mouth: t > T('c12') + 1 ? talkMouth(t, t < T('c13') - .3) : 'flat', brows: 'angry', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    life('s6p', t, { mouth: 'flat', brows: 'angry', look: [-.9, 0], R: [9, -14], L: [9, -14], seed: 2 });
  }
});

// ================= S7 the laptop: an office call — "Work from HOME hai, Harsh 😑" · Harsh 🙈 =================
addScene('c13', 'c14', {
  svg: HOME('s7', { noWindow: true }) + `<g transform="translate(540,880)">${laptopCallSVG(1.35)}</g>` + stand('s7r', RIYA_DN, 130, feet(.66), .66) + stand('s7b', HARSH_DN, 950, feet(.66), .66) + EMO('s7e', 950, 560, '🙈', 64),
  html: BUB(540, 400, 'c13+1.2', 'Work from <b>HOME</b> hai, Harsh 😑', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    life('s7r', t, { mouth: t > T('c13') + 1.2 ? talkMouth(t, t < T('c14') - .3) : 'flat', brows: 'up', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
    life('s7b', t, { mouth: t > T('c13') + 2 ? 'shy' : 'o', brows: 'worry', look: [-.9, .3], tilt: 6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 12 }); popIn('s7e', t, T('c13') + 2.2);
  }
});

// ================= S8 the phone "? ? ?": the three outfits, each "Rent ✓" — "Photo shoot = LISTING ke liye 📸😎" =================
addScene('c14', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3D6"/>` + rosettes('s8r', 640, 900, .14, '#F5DFA8') + stand('s8n', RIYA_DN, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s8ph', 0, 0, 560, 1000, returnsScreen('s8a', LOOKS, NAMES))}</g>`,
  html: LBL('c15+1.2', 'Photo shoot = <span class="hl">LISTING</span> ke liye 📸😎', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    tf($('s8r'), 640, 900, 1, t * 6); [0, 1, 2].forEach(i => op($(`s8a-r${i}`), P(t, T('c14') + .8 + i * .5, .2)));
    life('s8n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S9 Harsh at his almari with his farewell sherwani · Papa "Meri bhi 🙋‍♂️" =================
addScene('c16', 'c19', {
  svg: HOME('s9') + almirahSVG('s9al', 270, FLOOR, 1) + stand('s9b', HARSH_DN, 560, feet(.76), .76) + `<g id="s9sh">${sherwaniHangerSVG('', '#1F2E5A', '#142042', .62)}</g>` +
    stand('s9p', PAPA_DN, 910, feet(.76), .76),
  html: BUB(540, 450, 'c17', 'Didi, meri <b>FAREWELL</b> wali sherwani bhi kheench de! 😅', 32, 'c18') + BUB(800, 450, 'c18', 'Meri bhi 🙋‍♂️', 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s9al-inside').innerHTML = [0, 1, 2].map(i => `<g transform="translate(${-80 + i * 80},-470)">${kurtaHangerSVG(['#3E7CB1', '#E8504A', '#8A9A5B'][i], .46)}</g>`).join(''); },
  upd(t) {
    const k = P(t, T('c16') + .3, .5, E.out); tf($('s9al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s9al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    const up = t > T('c16') + 1.2;
    const B = life('s9b', t, { mouth: t > T('c17') && t < T('c18') ? talkMouth(t, true) : 'grin', brows: 'up', look: [.6, 0], R: up ? [120, -110] : [9, -14], hR: 'fist', L: [9, -14], seed: 12 });
    op($('s9sh'), up ? 1 : 0); atHand('s9sh', 's9b', B.hr, 0, -20);
    op($('s9p'), t > T('c18') - .3 ? 1 : 0);
    life('s9p', t, { mouth: t > T('c18') ? talkMouth(t, t < T('c19') - .3) : 'smile', brows: 'up', look: [-.9, 0], R: [150, -170], hR: 'open', L: [9, -14], seed: 2 });
  }
});

// ================= S10 Mummy pushes past with 3 sarees — "PEHLE meri sarees. Unki photo achhi aati hai 💅" =================
addScene('c19', 'c20', {
  svg: HOME('s10') + stand('s10r', RIYA_DN, 110, feet(.66), .66) + stand('s10b', HARSH_DN, 330, feet(.66), .66) + stand('s10p', PAPA_DN, 950, feet(.66), .66) +
    stand('s10m', MUMMY_DN, 650, feet(.76), .76) +
    `<g id="s10s">${['#8E1B2B', '#2E8B57', '#E0A82E'].map((c, i) => `<g transform="translate(${(i - 1) * 40},${i * 10})">${sareeHangerSVG(c, c, C.gold, .5)}</g>`).join('')}</g>` + EMO('s10e', 220, 470, '😂', 60),
  html: BUB(620, 450, 'c19+1', '<b>PEHLE</b> meri sarees. Unki photo achhi aati hai 💅', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const x = lerp(820, 650, P(t, T('c19'), .6, E.out)); tf($('s10mw'), x - 650, 0);
    const M = life('s10m', t, { mouth: t > T('c19') + 1 ? talkMouth(t, t < T('c20') - .3) : 'smirk', brows: 'up', look: [-.6, 0], R: [50, -110], hR: 'fist', L: [9, -14], seed: 9 });
    atHand('s10s', 's10m', M.hr, x - 650, -20);
    life('s10r', t, { mouth: 'big', brows: 'up', closed: true, look: [.6, 0], tilt: Math.sin(t * 12) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s10e', t, T('c19') + 1.6);
    life('s10b', t, { mouth: 'o', brows: 'up', look: [.9, 0], tilt: -8, R: [9, -14], L: [9, -14], seed: 12 });
    life('s10p', t, { mouth: 'o', brows: 'up', look: [-.9, 0], tilt: 8, R: [9, -14], L: [9, -14], seed: 2 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c20', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, returnsScreen('s11a', LOOKS, NAMES))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c20+0.9') + flash('s11fl'),
  html: LBL('c20', 'Woh <span class="hl">app</span>? 🤔', 'c20+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c20+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => op($(`s11a-r${i}`), 1)); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c20') + .9, .3));
    const f = t - T('c20') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Riya and Harsh; comment box types RENT; "Bhai ko tag karo 😂" =================
addScene('c21', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3D6"/>` + rosettes('s12r', 540, 900, .16, '#F5DFA8') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12n', RIYA_DN, 360, feet(.72), .72) + stand('s12b', HARSH_DN, 720, feet(.72), .72) +
    `<g transform="translate(540,470)"><g data-t="c21+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c21', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c22', 320, 42) +
    LBL('c22', '<span class="hl">Bhai</span> ko tag karo 😂', '', 320, 44) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12n', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s12b', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 12 });
    commentType('s12cb', t, T('c21') + 1.0, 'RENT', 700, 7);
  }
});

// ===== Naani ne poore khandaan ko bol diya "Iski SHAADI pakki ho gayi!" (female voice) =====
// Tanvi (TANVI_NS) narrates; Naani (NAANI_NS), Mummy (MUMMY_LT), callers (CALLERS_NS), girls renting (FRIENDS_NS).
// Lehengas LEHS_NS (red, blue, pink). App = "? ? ?"; name at the reveal. Full bodies everywhere (faces in call cards).
const TV = TANVI_NS, NA = NAANI_NS, MUM = MUMMY_LT, NAMES_NS = ['Red Lehenga', 'Blue Lehenga', 'Pink Lehenga'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const MIR = (id, x) => `<g transform="translate(${x},${FLOOR + 20}) scale(.95)">${standMirrorSVG(id)}</g>`;
const PHN = id => `<g id="${id}"><g transform="scale(.12)">${phoneSVG(id + 'p', 0, 0, 420, 820, '')}</g></g>`;
// Naani on the phone (R hand at her ear), L arm free
const onPhone = (id, ph, t, o = {}) => { const A = life(id, t, Object.assign({ mouth: 'grin', brows: 'up', look: [-.7, 0], R: [150, -150], hR: 'fist', L: [9, -14], seed: 9 }, o)); atHand(ph, id, A.hr, 0, -10, 10); };

// ================= S1 hook: Tanvi in red at the mirror; Naani on the phone, pointing — "Iski SHAADI pakki ho gayi! 🎉" =================
addScene(0, 'c4', {
  svg: HOME('s1') + MIR('s1m', 170) + stand('s1t', TV.looks[0], 440, feet(.78), .78) + stand('s1n', NA, 830, feet(.76), .76) + PHN('s1ph') + EMO('s1e', 440, 500, '😳', 60),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1" data-out="c2">Naani ne sabko bol diya… <span class="g">SHAADI pakki</span> 😳</div>` +
    BUB(720, 470, -1, 'Iski <b>SHAADI</b> pakki ho gayi! 🎉', 34, 'c2') + LBL('c2', 'Mujhe <span class="hl">pata bhi nahi</span> tha 😂', 'c3', 340, 46) + LBL('c3', 'Ye hua <span class="hl">KAISE?</span> End tak dekho 👀', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    onPhone('s1n', 's1ph', t, { mouth: t < T('c2') ? talkMouth(t, true) : 'grin', L: [100, -60], hL: 'point' });
    const k = t > T('c2'); life('s1t', t, { mouth: k ? 'shock' : 'smile', brows: 'up', look: [k ? .9 : -.8, 0], R: [9, -14], L: [9, -14], seed: 5 }); popIn('s1e', t, T('c2') + .2);
  }
});

// ================= S2 Naani arrives with her bag =================
addScene('c4', 'c5', {
  svg: HOME('s2') + roomDoorSVG('s2d', 740, FLOOR, 250, 620) + stand('s2t', TV.home, 330, feet(.78), .78) + stand('s2n', NA, 800, feet(.76), .76) + `<g id="s2b">${travelBagSVG()}</g>`,
  html: LBL('c4', '<span class="hl">Naani</span> aa gayin! 👵❤️', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    doorOpen('s2d', 1); tf($('s2nw'), lerp(120, 0, P(t, T('c4'), .7, E.out)), 0);
    const A = life('s2n', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [9, -14], hR: 'fist', L: [100, -60], hL: 'open', seed: 9 }); atHand('s2b', 's2n', A.hr, 0, -6, 0, .7);
    life('s2t', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'open', L: [9, -14], seed: 5 });
  }
});

// ================= S3 DAY 1: red lehenga at the mirror, Naani peeks 👀 · DAY 2: blue lehenga, phone photo 📸 =================
addScene('c5', 'c7', {
  svg: HOME('s3') + MIR('s3m', 190) + [0, 1].map(i => stand('s3t' + i, TV.looks[i], 480, feet(.78), .78)).join('') + PHN('s3ph') + stand('s3n', NA, 880, feet(.74), .74) +
    EMO('s3e0', 880, 500, '👀', 60) + EMO('s3e1', 880, 500, '🤔', 60) + flash('s3fl'),
  html: LBL('c5', '<span class="hl">DAY 1</span> 👗', 'c6', 320, 52) + LBL('c6', '<span class="hl">DAY 2</span> 📸', '', 320, 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const two = t > T('c6'), snap = T('c6') + 1.6;
    op($('s3t0'), two ? 0 : 1); op($('s3t1'), two ? 1 : 0); op($('s3ph'), two ? 1 : 0);
    life('s3t0', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: [60, -30], hL: 'open', seed: 5 });
    const A = life('s3t1', t, { mouth: 'grin', brows: 'up', look: [-.7, -.2], R: [9, -14], L: [120, -110], hL: 'fist', seed: 5 }); if (two) atHand('s3ph', 's3t1', A.hl, 0, -30);
    life('s3n', t, { mouth: two ? 'o' : 'smile', brows: 'up', look: [-.9, 0], tilt: -8, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    popIn('s3e0', t, T('c5') + 1); if (two) op($('s3e0'), 0); popIn('s3e1', t, T('c6') + .8);
    const f = t - snap; op($('s3fl'), f > 0 && f < .3 ? (1 - f / .3) * .7 : 0);
  }
});

// ================= S4 DAY 3: three lehengas in a row, Tanvi smiling at her phone 😊 · Naani: "Pakka SHAADI hai! 🧐" =================
addScene('c7', 'c9', {
  svg: HOME('s4') + `<path d="M60,440 H600" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>` + LEHS_NS.map((l, i) => `<g transform="translate(${140 + i * 190},452)"><g id="s4l${i}">${lehengaHangerSVG('', l, .5)}</g></g>`).join('') +
    stand('s4t', TV.home, 380, feet(.66), .66) + PHN('s4ph') + stand('s4n', NA, 860, feet(.78), .78) + EMO('s4e', 230, 800, '😊', 54),
  html: LBL('c7', '<span class="hl">DAY 3</span> 👗👗👗', 'c8', 320, 52) + BUB(800, 340, 'c8+0.5', 'Pakka <b>SHAADI</b> hai! 🧐', 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    [0, 1, 2].forEach(i => popIn('s4l' + i, t, T('c7') + .3 + i * .3));
    const A = life('s4t', t, { mouth: 'grin', brows: 'up', look: [.4, .4], R: [60, -70], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s4ph', 's4t', A.hr, 0, -30);
    const k = t > T('c8'); life('s4n', t, { mouth: k ? talkMouth(t, t < T('c9') - .4) : 'o', brows: 'up', look: [-.9, 0], tilt: k ? Math.sin(t * 7) * 4 : -4, R: k ? [9, -14] : CLASP, hR: 'open', L: k ? [100, -60] : CLASP, hL: k ? 'point' : 'open', seed: 9 });
    popIn('s4e', t, T('c7') + 1.8);
  }
});

// ================= S5 phone chaos: video calls from Mausi, Mama, Chachi — "BADHAI ho!" · Tanvi confused 😵 =================
const CALLX = [[185, 610], [540, 560], [895, 610]], CALLN = ['Mausi 💐', 'Mama 🎊', 'Chachi 💍'], CALLBG = ['#F9DCE4', '#DCE8F6', '#FCE8CF'], CALLT = [.55, 1.35, 1.85];
addScene('c9', 'c10', {
  svg: HOME('s5') + stand('s5t', TV.home, 540, feet(.54), .54) +
    CALLX.map(([x, y], i) => `<g transform="translate(${x},${y})"><g id="s5c${i}" opacity="0"><g transform="scale(.56)">${videoCallSVG('s5v' + i, 540, 640, CALLN[i], `<rect width="${W}" height="${H}" fill="${CALLBG[i]}"/>` + stand('s5p' + i, CALLERS_NS[i], 540, feet(.95), .95), { sub: 'Video call' })}</g></g></g>`).join('') +
    EMO('s5e', 720, 860, '😵', 64),
  html: BUB(185, 850, 'c9+3.35', '<b>BADHAI ho!</b>', 32) + BUB(895, 850, 'c9+3.55', '<b>BADHAI ho!</b>', 32) + LBL('c9+3.3', '<span class="hl">BADHAI</span> ho! 🎉🎉', '', 310, 48),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1280,
  upd(t) {
    CALLT.forEach((a, i) => { popIn('s5c' + i, t, T('c9') + a); life('s5p' + i, t, { mouth: talkMouth(t + i * .3, t > T('c9') + a), brows: 'up', look: [0, 0], R: [120, -110], hR: 'open', L: [9, -14], seed: 40 + i }); });
    life('s5t', t, { mouth: 'worry', brows: 'worry', look: [Math.sin(t * 5) * .9, -.4], tilt: Math.sin(t * 5) * 4, R: [160, -170], hR: 'open', L: [160, -170], hL: 'open', seed: 5 }); popIn('s5e', t, T('c9') + 2.4);
  }
});

// ================= S6 comments — "BREAKING NEWS expert kaun? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE9DC"/>` + rosettes('s6r', 540, 900, .14, '#F3D5BF') + `<g transform="translate(540,400)">${breakingNewsSVG('Expert kaun hai? 👇')}</g>` + stand('s6n', NA, 220, feet(.7), .7) + PHN('s6ph') +
    `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Naani 😂', 'Mausi 🙈', 'Family group 😭', 'Main khud 😎'])}</g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c10') + .3, .7, -60, 1100); onPhone('s6n', 's6ph', t, { mouth: talkMouth(t, true), look: [.8, -.2] }); }
});

// ================= S7 Mummy — "Ye sab KYA hai?! 😤" =================
addScene('c11', 'c12', {
  svg: HOME('s7') + stand('s7m', MUM, 250, feet(.8), .8) + stand('s7t', TV.home, 600, feet(.76), .76) + stand('s7n', NA, 890, feet(.74), .74),
  html: BUB(400, 440, 'c11+0.9', 'Ye sab <b>KYA</b> hai?! 😤', 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s7m', t, { mouth: talkMouth(t, t > T('c11') + .9), brows: 'angry', look: [.9, 0], R: [70, -90], hR: 'open', L: [70, -90], hL: 'open', seed: 12 });
    life('s7t', t, { mouth: 'worry', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s7n', t, { mouth: 'smile', brows: 'up', look: [-.6, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
  }
});

// ================= S8 the app "? ? ?": the three lehengas, each "Rent ✓" · "Rent ke liye LIST ✓" =================
addScene('c12', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#FDF1DC"/>` + rosettes('s8r', 640, 900, .14, '#F6E2BC') + stand('s8t', TV.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s8ph', 0, 0, 560, 1000, returnsScreen('s8a', LEHS_NS, NAMES_NS))}</g>`,
  html: LBL('c13', 'Didi ki shaadi mein <span class="hl">pehne</span> lehenge 👗', 'c13+1.6', 340, 40) + LBL('c13+1.6', '<span class="hl">RENT</span> ke liye list ✓', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s8r'), 640, 900, 1, t * 6); [0, 1, 2].forEach(i => op($(`s8a-r${i}`), P(t, T('c12') + 1.4 + i * .5, .2)));
    life('s8t', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S9 "Shaadi MERI nahi… LEHENGON ki 😂": quick cuts, each lehenga on another girl at a different wedding 💃 =================
const CUTS = [0, 1.25, 2.4];
addScene('c14', 'c15', {
  svg: ['marigold', 'white', 'pink'].map((th, i) => `<g id="s9g${i}">${weddingThemeBG('s9b' + i, th)}${stand('s9f' + i, FRIENDS_NS[i], 540, feet(.86), .86)}</g>`).join('') + sparks([[300, 640], [780, 620], [260, 880], [820, 880]], 'c14+0.3') + flash('s9fl'),
  html: LBL('c14', 'Shaadi <span class="hl">MERI</span> nahi… <span class="hl">LEHENGON</span> ki 😂', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const u = t - T('c14'), k = u < CUTS[1] ? 0 : u < CUTS[2] ? 1 : 2; [0, 1, 2].forEach(i => op($('s9g' + i), i === k ? 1 : 0));
    life('s9f' + k, t, { mouth: 'big', brows: 'up', look: [0, 0], tilt: Math.sin(t * 5) * 4, R: k === 1 ? [150, -120] : [120, -110], hR: 'open', L: k === 0 ? [150, -120] : [120, -110], hL: 'open', seed: 50 + k });
    const f = u - CUTS[k]; op($('s9fl'), k > 0 && f < .2 ? (1 - f / .2) * .7 : 0);
  }
});

// ================= S10 Naani quiet 🤐 → sly smile → opens her steel trunk of silk sarees ✨ "Mere SANDOOK ki sarees ki bhi shaadi karwa de 😏" =================
addScene('c15', 'c17', {
  svg: HOME('s10') + stand('s10t', TV.home, 170, feet(.72), .72) + stand('s10n', NA, 460, feet(.8), .8) +
    `<g transform="translate(810,${FLOOR + 30})"><circle id="s10gl" cy="-200" r="260" fill="url(#glow)" opacity="0"/>${steelTrunkSVG('s10k', 420, ['#C0262D', '#2E8B57', '#7A4FA0', '#E0A82E'])}</g>` +
    EMO('s10e', 610, 540, '🤐', 60) + `<g id="s10sp" opacity="0">${sparks([[680, 780], [810, 720], [940, 780]], 'c15')}</g>`,
  html: BUB(540, 440, 'c16+0.2', 'Mere <b>SANDOOK</b> ki sarees ki bhi shaadi karwa de 😏', 34),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const k = t > T('c16'), o = P(t, T('c16') + .7, .6, E.io); trunkOpen('s10k', o); op($('s10gl'), o * .9); op($('s10sp'), o);
    life('s10n', t, { mouth: k ? talkMouth(t, t < T('c17') - .4) : t > T('c15') + 1.5 ? 'smirk' : 'flat', brows: 'up', look: [k ? .8 : 0, k ? .2 : -.3], R: k ? [100, -60] : CLASP, hR: 'open', L: k ? [9, -14] : CLASP, hL: 'open', seed: 9 });
    life('s10t', t, { mouth: k ? 'big' : 'o', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    popIn('s10e', t, T('c15') + .3); if (t > T('c15') + 1.6) op($('s10e'), 0);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, returnsScreen('s11a', LEHS_NS, NAMES_NS))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.9') + flash('s11fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => op($(`s11a-r${i}`), 1)); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c17') + .9, .3));
    const f = t - T('c17') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Tanvi and Naani; comment box types RENT; "Naani ko bhejo 😂" =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FDF1DC"/>` + rosettes('s12r', 540, 900, .16, '#F6E2BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12t', TV.looks[0], 370, feet(.72), .72) + stand('s12n', NA, 720, feet(.7), .7) +
    `<g transform="translate(540,470)"><g data-t="c18+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c18', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c19', 320, 42) + LBL('c19', '<span class="hl">Naani</span> ko bhejo 😂', '', 320, 46) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12t', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s12n', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    commentType('s12cb', t, T('c18') + 1.0, 'RENT', 700, 7);
  }
});

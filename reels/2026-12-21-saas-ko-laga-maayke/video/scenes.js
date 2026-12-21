// ===== Saas ko laga bahu chupke se saamaan MAAYKE bhej rahi hai (female voice; video 2: a puzzled, kind saas) =====
// Nisha (NISHA_SW .home) narrates; Saas ji (SAAS_SW), Karan (KARAN_SM), Priya (PRIYA_SM), renters (RENT_GIRLS_SM).
// Nisha's lehengas NISHA_LEH_SM (peach = the bag reveal). App = "? ? ?"; name at the reveal. Full bodies everywhere.
const NIS = NISHA_SW.home, SJ = SAAS_SW, PEACH_SM = NISHA_LEH_SM[1];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true }, o));
const CURTAIN = x => `<g transform="translate(${x},${FLOOR - 720})">${curtainPanelSVG(700)}</g>`;
const DOOR = id => roomDoorSVG(id, 740, FLOOR, 250, 620);
const BAG = (id, look = PEACH_SM) => `<g id="${id}"><g transform="scale(.42)">${bagRevealSVG(id + 'b', look)}</g></g>`;
const NAMES_SM = ['Red Lehenga', 'Peach Lehenga', 'Emerald Lehenga'];
// Nisha handing a bag over to a renter at the door; the renter takes it at `give`
const handover = (pre, t, i, give) => {
  const k = t > give;
  const A = life(pre + 'n', t, { mouth: 'smile', brows: 'up', look: [.8, 0], R: k ? [9, -14] : [60, -30], hR: 'fist', L: [9, -14], seed: 5 });
  const G = life(pre + 'g' + i, t, { mouth: 'smile', brows: 'up', look: [-.8, 0], R: [9, -14], L: k ? [20, -10] : [60, -30], hL: 'fist', seed: 30 + i });
  const h = k ? toScene(pre + 'g' + i, G.hl) : toScene(pre + 'n', A.hr); tf($(pre + 'bag'), h[0], h[1] + 10);
};
const peek = (id, t, lean, o = {}) => life(id, t, Object.assign({ mouth: 'o', brows: 'up', look: [.9, 0], tilt: lean, R: [9, -14], L: [160, -150], hL: 'open', seed: 3 }, o));

// ================= S1 hook: Nisha hands a big bag to a girl at the door; Saas by the curtain, puzzled 🤔 =================
addScene(0, 'c4', {
  svg: HOME('s1') + CURTAIN(150) + DOOR('s1d') + stand('s1s', SJ, 300, feet(.74), .74) + stand('s1g0', RENT_GIRLS_SM[0], 880, feet(.72), .72) +
    stand('s1n', NIS, 620, feet(.76), .76) + BAG('s1bag') + EMO('s1e', 190, 470, '🤔', 64),
  html: `<div class="title" style="top:320px;font-size:54px" data-t="-1" data-out="c3">Saas soch mein: bahu saamaan <span class="g">MAAYKE</span> bhej rahi hai? 🤔</div>` +
    LBL('c3', 'Sach kya tha? <span class="hl">End tak</span> dekho 👀', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1160,
  upd(t) { doorOpen('s1d', 1); handover('s1', t, 0, 2.4); peek('s1s', t, -6, { brows: 'worry', mouth: 'o' }); popIn('s1e', t, .7); }
});

// ================= S2 WEEK 1 · 2 · 3 in step with the voice: each girl walks in, Nisha hands her a bag; Saas watches, puzzled =================
// girl i arrives at ARR[i] and takes the bag at GIVE[i] (seconds from the voice)
const ARR = ['c4', 'c5', 'c5+1.85'], GIVE = ['c4+2.4', 'c5+1.1', 'c5+2.6'];
addScene('c4', 'c7', {
  svg: HOME('s2') + CURTAIN(150) + DOOR('s2d') + stand('s2s', SJ, 300, feet(.74), .74) + [0, 1, 2].map(i => stand('s2g' + i, RENT_GIRLS_SM[i], 880, feet(.72), .72)).join('') +
    stand('s2n', NIS, 620, feet(.76), .76) + BAG('s2bag') + EMO('s2e0', 190, 470, '👀', 60) + EMO('s2e1', 190, 470, '🤔', 64),
  html: LBL('c4', '<span class="hl">WEEK 1</span> 📅', 'c5', 340, 52) + LBL('c5', '<span class="hl">WEEK 2</span> 📅', 'c5+1.85', 340, 52) + LBL('c5+1.85', '<span class="hl">WEEK 3</span> 📅', 'c6', 340, 52) +
    LBL('c6', 'Saas <span class="hl">soch</span> mein pad gayin 🤔', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    doorOpen('s2d', 1);
    const a = ARR.map(T), g = GIVE.map(T); let i = 0; if (t >= a[1]) i = 1; if (t >= a[2]) i = 2;
    [0, 1, 2].forEach(j => op($('s2g' + j), j === i ? 1 : 0));
    tf($('s2g' + i + 'w'), lerp(220, 0, P(t, a[i], .45, E.out)), 0);
    handover('s2', t, i, g[i]);
    const think = t > T('c6');
    peek('s2s', t, think ? -2 : -6 - i * 5, { brows: think ? 'worry' : 'up', mouth: think ? 'flat' : 'o', look: [.9, .1] });
    popIn('s2e0', t, T('c4') + .5); op($('s2e0'), t > T('c4') + .5 && !think ? 1 : 0); popIn('s2e1', t, T('c6') + .3);
  }
});

// ================= S3 Priya goes to Mummy ji — "Mummy, Bhabhi roz BAGS kisko de rahi hai? 🤔" · both puzzled =================
addScene('c7', 'c8', {
  svg: HOME('s4') + sofaSVG(700, FLOOR) + stand('s4s', SJ, 300, feet(.76), .76) + stand('s4p', PRIYA_SM, 740, feet(.72), .72) + EMO('s4e', 300, 470, '🤔', 60),
  html: BUB(540, 440, 'c7+2.2', 'Mummy, Bhabhi roz <b>BAGS</b> kisko de rahi hai? 🤔', 32),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    tf($('s4pw'), lerp(260, 0, P(t, T('c7'), 1.2, E.out)), 0);
    life('s4p', t, { mouth: t > T('c7') + 2.2 ? talkMouth(t, t < T('c8') - .3) : 'flat', brows: 'worry', look: [-.8, 0], R: [9, -14], L: t > T('c7') + 2.2 ? [100, -60] : [9, -14], hL: 'open', seed: 14 });
    life('s4s', t, { mouth: 'o', brows: 'worry', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 }); popIn('s4e', t, T('c7') + 3.4);
  }
});

// ================= S4 kitchen: Saas asks Karan gently — "Beta… bahu ye bags KAHAN bhejti hai? 🤔" · Karan shrugs "mujhe bhi NAHI pata 🤷‍♂️" =================
addScene('c8', 'c10', {
  svg: kitchenBG('s5') + stand('s5s', SJ, 320, feet(.78), .78) + stand('s5k', KARAN_SM, 760, feet(.8), .8) + EMO('s5e', 900, 500, '🤷‍♂️', 60),
  html: BUB(540, 440, 'c8+1.7', 'Beta… bahu ye bags <b>KAHAN</b> bhejti hai? 🤔', 34, 'c9') + BUB(560, 440, 'c9+1.3', 'Mummy… mujhe bhi <b>NAHI</b> pata 😅', 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    life('s5s', t, { mouth: t > T('c8') + 1.7 && t < T('c9') - .2 ? talkMouth(t, true) : 'o', brows: 'worry', look: [.9, 0], tilt: 4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    const k = t > T('c9') + 1.1;
    life('s5k', t, { mouth: k && t < T('c10') - .3 ? talkMouth(t, true) : 'worry', brows: 'worry', look: [-.9, 0], R: k ? [70, -30] : [9, -14], hR: 'open', L: k ? [70, -30] : [9, -14], hL: 'open', seed: 2 });
    popIn('s5e', t, T('c9') + 1.3);
  }
});

// ================= S5 comments — "Ghar mein 'maayke bhej rahi hai' wala shak? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#EAF4EC"/>` + rosettes('s6r', 540, 900, .14, '#D2E7D6') + stand('s6s', SJ, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Classic 😂', 'Har saas ka 🙈', 'Humare ghar bhi 😭', 'Nanad ne hi poocha 👀'])}</g>`,
  html: LBL('c10', '"Maayke bhej rahi hai" wala <span class="hl">shak?</span> 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c10') + .3, .8, -60, 1100); life('s6s', t, { mouth: 'smile', brows: 'worry', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S6 at the door: Saas opens it herself → the girl brings the same bag back → "Beta, ismein KYA hai? 🤔" → the peach lehenga ✨ → "RENT par liya tha… SANGEET ke liye 😊" =================
addScene('c11', 'c17', {
  svg: HOME('s7') + DOOR('s7d') + stand('s7s', SJ, 520, feet(.8), .8) + stand('s7g', RENT_GIRLS_SM[3], 880, feet(.74), .74) +
    `<g transform="translate(700,${FLOOR + 30})">${`<g id="s7bag">${bagRevealSVG('s7bg', PEACH_SM)}</g>`}</g>` +
    EMO('s7e1', 380, 520, '😳', 64) + sparks([[600, 620], [820, 600], [700, 520]], 'c14+0.6'),
  html: BUB(540, 440, 'c13+1.55', 'Beta, ismein <b>KYA</b> hai? 🤔', 38, 'c14') + LBL('c14', 'Andar… shaadi ka <span class="hl">PEACH</span> lehenga ✨', 'c15', 340, 42) +
    BUB(540, 440, 'c15+0.9', 'Aunty, <b>RENT</b> par liya tha… <b>SANGEET</b> ke liye 😊', 34),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    doorOpen('s7d', P(t, T('c11') + .6, .5));
    const arrived = t > T('c12'), slide = lerp(160, 0, P(t, T('c12'), .6, E.out));
    op($('s7g'), arrived ? 1 : 0); op($('s7bag'), arrived ? 1 : 0); tf($('s7gw'), slide, 0); tf($('s7bag'), slide, 0);
    const open = P(t, T('c14') + .1, .5, E.out); $('s7bg-lid').setAttribute('transform', `rotate(${-70 * open} -128 -168)`);
    const rise = P(t, T('c14') + .5, .5, E.back);
    op($('s7bg-in'), open); tf($('s7bg-in'), 0, -open * 80 - rise * 60, 1 + rise * .4);
    const asking = t > T('c13') + 1.55 && t < T('c14') - .2;
    life('s7s', t, { mouth: asking ? talkMouth(t, true) : t > T('c16') ? 'shock' : t > T('c14') ? 'o' : 'smile', brows: 'up', look: [.6, t > T('c12') ? .3 : 0], tilt: t < T('c12') ? 4 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s7g', t, { mouth: t > T('c15') + .9 && t < T('c16') - .2 ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 33 });
    popIn('s7e1', t, T('c16'));
  }
});

// ================= S10 the app "? ? ?": Red · Peach · Emerald, each "Rent ✓" → "Wapas aaya ✓" · "MAAYKE nahi… SHAADIYON mein 😎" =================
addScene('c17', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#FDEFE6"/>` + rosettes('s10r', 640, 900, .14, '#F6D9C6') + stand('s10n', NIS, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s10ph', 0, 0, 560, 1000, returnsScreen('s10a', NISHA_LEH_SM, NAMES_SM))}</g>`,
  html: LBL('c18', '<span class="hl">MAAYKE</span> nahi… <span class="hl">SHAADIYON</span> mein 😎', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s10r'), 640, 900, 1, t * 6);
    [0, 1, 2].forEach(i => { op($(`s10a-r${i}`), P(t, T('c17') + .8 + i * .5, .2)); op($(`s10a-w${i}`), P(t, T('c18') + 1.6 + i * .4, .2)); });
    life('s10n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S11 Saas ji lowers her specs 🤔, opens her almari — "Toh MERE bhi bhej de… SHAADIYON mein 😌" · Karan 😮‍💨, Priya 😂 =================
addScene('c19', 'c21', {
  svg: HOME('s11') + almirahSVG('s11al', 230, FLOOR, 1) + stand('s11s', SJ, 520, feet(.78), .78) + stand('s11k', KARAN_SM, 780, feet(.72), .72) + stand('s11p', PRIYA_SM, 970, feet(.66), .66) +
    EMO('s11e0', 380, 470, '🤔', 60) + EMO('s11e1', 780, 520, '😮‍💨', 56) + EMO('s11e2', 970, 560, '😂', 56),
  html: BUB(540, 440, 'c20', 'Toh <b>MERE</b> bhi bhej de… maayke nahi, <b>SHAADIYON</b> mein 😌', 30),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { $('s11al-inside').innerHTML = [['#2E7D4F', '#215C3A'], ['#C0262D', '#97151B'], ['#E0A82E', '#C08C1C']].map(([c, d], i) => `<g transform="translate(${-90 + i * 90},-470)">${sareeHangerSVG(c, d, C.gold, .45)}</g>`).join(''); },
  upd(t) {
    const k = P(t, T('c19') + 1.6, .5, E.out); tf($('s11al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s11al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    life('s11s', t, { mouth: t > T('c20') ? talkMouth(t, t < T('c21') - .3) : 'flat', brows: 'up', look: [-.6, .2], R: [9, -14], L: t > T('c19') + 1.6 ? [100, -60] : [9, -14], hL: 'open', seed: 3 });
    life('s11k', t, { mouth: t > T('c20') + 1 ? 'grin' : 'o', brows: 'up', look: [-.9, 0], R: [9, -14], L: [9, -14], seed: 2 });
    life('s11p', t, { mouth: 'big', brows: 'up', closed: t > T('c20') + 1, look: [-.9, 0], tilt: Math.sin(t * 12) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 14 });
    popIn('s11e0', t, T('c19') + .3); op($('s11e0'), t > T('c19') + .3 && t < T('c20') ? 1 : 0); popIn('s11e1', t, T('c20') + 1.2); popIn('s11e2', t, T('c20') + 1.5);
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c21', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, returnsScreen('s12a', NISHA_LEH_SM, NAMES_SM))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c21+0.9') + flash('s12fl'),
  html: LBL('c21', 'Woh <span class="hl">app</span>? 🤔', 'c21+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c21+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => { op($(`s12a-r${i}`), 1); op($(`s12a-w${i}`), 1); }); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c21') + .9, .3));
    const f = t - T('c21') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Nisha and Saas ji; comment box types RENT; "Saas ko bhejo 😂" =================
addScene('c22', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#EAF4EC"/>` + rosettes('s13r', 540, 900, .16, '#D2E7D6') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13n', NIS, 380, feet(.72), .72) + stand('s13s', SJ, 720, feet(.72), .72) +
    `<g transform="translate(540,470)"><g data-t="c22+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c22', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c23', 320, 42) +
    LBL('c23', '<span class="hl">Saas</span> ko bhejo 😂', '', 320, 46) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13n', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s13s', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 3 });
    commentType('s13cb', t, T('c22') + 1.0, 'RENT', 700, 7);
  }
});

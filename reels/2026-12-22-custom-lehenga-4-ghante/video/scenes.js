// ===== 2 mahine mein banwaya… 3 fittings… aur pehna sirf 4 GHANTE (female voice) =====
// Krupa (KRUPA_CL) narrates; tailor master ji (DARZI_V), Mummy (MUMMY_DN), girls who rent it (RENTERS_CL). The custom
// blush lehenga = LEH_CL, the same everywhere. App = "? ? ?"; name at the reveal. Full bodies everywhere.
const KR = KRUPA_CL, MJ = DARZI_V, MUM = MUMMY_DN;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true }, o));
const setClock = (id, h, m) => { $(id + '-m').setAttribute('transform', `rotate(${m * 6})`); $(id + '-h').setAttribute('transform', `rotate(${h * 30 + m * .5})`); };
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); };

// ================= S1 hook: "2 MAHINE" card with three fittings ticked, clock "4 GHANTE", Krupa staring at the lehenga 😩 =================
addScene(0, 'c2', {
  svg: HOME('s1', { noMirror: true }) + `<g transform="translate(195,640)">${fittingCardSVG('s1f')}</g>` + clockSVG('s1c', 885, 515, 78) + `<g transform="translate(860,725)">${lehengaHangerSVG('', LEH_CL, 1)}</g>` +
    stand('s1k', KR.home, 530, feet(.74), .74) + EMO('s1e', 660, 610, '😩', 60),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1"><span class="g">2 MAHINE</span> banwaya…<br>pehna <span class="g">4 GHANTE</span> 😩</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1220,
  upd(t) {
    [0, 1, 2].forEach(i => op($('s1f-t' + i), t < .15 || t > 2.0 + i * .3 ? 1 : 0)); setClock('s1c', 7 + 4 * E.io(clamp((t - 3.2) / 1.2)), 0);
    life('s1k', t, { mouth: t > 3.2 ? 'worry' : 'flat', brows: 'worry', look: [.9, 0], tilt: 3, R: [100, -60], hR: 'open', L: [9, -14], seed: 5 }); popIn('s1e', t, .3);
  }
});

// ================= S2 her own design: the sketch ✏️ "Mera DESIGN 😍" =================
addScene('c2', 'c3', {
  svg: HOME('s2', { noMirror: true }) + stand('s2k', KR.home, 320, feet(.82), .82) + `<g transform="translate(770,740)"><g id="s2s">${lehengaSketchSVG(LEH_CL)}</g></g>` + `<g id="s2sp" opacity="0">${sparks([[570, 540], [970, 540], [980, 930]], 'c2')}</g>`,
  html: LBL('c2+0.3', 'Mera apna <span class="hl">DESIGN</span> ✏️😍', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const k = P(t, T('c2') + .2, .5, E.back); tf($('s2s'), 0, 0, lerp(.5, 1.15, k), lerp(-14, 3, k)); op($('s2sp'), t > T('c2') + .8 ? 1 : 0);
    life('s2k', t, { mouth: 'grin', brows: 'up', look: [.9, 0], tilt: Math.sin(t * 2.4) * 3, R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S3 tailor's shop: fabric 🧵 → FITTING 1 · 2 · 3, the lehenga more finished each time, master ji measuring =================
const FIT = ['c3+1.93', 'c3+2.8', 'c3+3.35'];
addScene('c3', 'c4', {
  svg: tailorShopBG('s3') + `<g transform="translate(935,${FLOOR + 10})">${sewingTableSVG()}</g>` + stand('s3k', KR.home, 300, feet(.8), .8) + [0, 1, 2].map(i => stand('s3f' + i, KR.fit[i], 300, feet(.8), .8)).join('') +
    `<g id="s3cl"><path d="M-70,-10 Q0,-34 70,-10 L84,170 Q0,196 -84,170 Z" fill="${LEH_CL.c}" stroke="${OL}" stroke-width="5"/><path d="M-30,-18 L-36,178 M30,-18 L36,178" stroke="${LEH_CL.d}" stroke-width="4"/></g>` +
    stand('s3m', MJ, 720, feet(.8), .8) + `<g id="s3tp"><g transform="scale(.8)">${measureTapeSVG(1)}</g></g>` + flash('s3fl'),
  html: LBL('c3', '<span class="hl">Kapda</span> chuna 🧵', FIT[0], 340, 50) + [0, 1, 2].map(i => LBL(FIT[i], `<span class="hl">FITTING ${i + 1}</span> 📏`, FIT[i + 1] || '', 340, 52)).join(''),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const f = FIT.map(T), k = t >= f[2] ? 2 : t >= f[1] ? 1 : t >= f[0] ? 0 : -1;
    op($('s3k'), k < 0 ? 1 : 0); op($('s3cl'), k < 0 ? 1 : 0); [0, 1, 2].forEach(i => op($('s3f' + i), i === k ? 1 : 0));
    if (k < 0) { const A = life('s3k', t, { mouth: 'grin', brows: 'up', look: [.6, .2], R: [100, -60], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s3cl', 's3k', A.hr, 0, 10, 0, .8); }
    else life('s3f' + k, t, { mouth: ['flat', 'smile', 'big'][k], brows: 'up', look: [.6, 0], R: [50, -30], hR: 'open', L: [50, -30], hL: 'open', seed: 5 });
    const M = life('s3m', t, { mouth: 'smile', brows: 'up', look: [-.9, .2], R: [9, -14], L: k < 0 ? [9, -14] : [62, -28], hL: 'fist', seed: 17 }); atHand('s3tp', 's3m', M.hl, 0, 6); op($('s3tp'), k < 0 ? 0 : 1);
    const u = k < 0 ? 9 : t - f[k]; op($('s3fl'), u < .18 ? (1 - u / .18) * .6 : 0);
  }
});

// ================= S4 trips, traffic, waiting: cars nose to tail, a clock spinning, Krupa waiting 😮‍💨 =================
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#CFE6F2"/>` + [[0, 300, 220], [200, 380, 190], [390, 260, 230], [640, 350, 200], [850, 290, 240]].map(([x, h, w], i) => `<rect x="${x}" y="${FLOOR - 160 - h}" width="${w}" height="${h}" fill="${['#D9C9B4', '#C7D2DB', '#E3D3BE', '#CBBFD2', '#D6CDB8'][i]}" stroke="#B8AC9A" stroke-width="4"/>` + [0, 1, 2].map(r => [0, 1].map(c => `<rect x="${x + 34 + c * (w / 2 - 6)}" y="${FLOOR - 130 - h + r * 72}" width="40" height="42" fill="#F7F1E2"/>`).join('')).join('')).join('') +
    `<rect y="${FLOOR - 160}" width="${W}" height="150" fill="#6C6F77"/><path d="M0,${FLOOR - 85} H${W}" stroke="#fff" stroke-width="8" stroke-dasharray="60 40"/><rect y="${FLOOR - 10}" width="${W}" height="${H - FLOOR + 10}" fill="#CDBfA8"/><rect y="${FLOOR - 14}" width="${W}" height="18" fill="#A89B85"/>` +
    `<g id="s4cars">${['#C0392B', '#E0A82E', '#4F86C6', '#7A8B5A'].map((c, i) => `<g transform="translate(${120 + i * 300},${FLOOR - 40}) scale(.66)">${carSVG(c)}</g>`).join('')}</g>` +
    clockSVG('s4c', 830, 560, 88) + stand('s4k', KR.home, 340, feet(.8), .8) + EMO('s4e', 530, 590, '😮‍💨', 66),
  html: LBL('c4', 'Traffic… <span class="hl">INTEZAAR</span>… 😮‍💨', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const u = t - T('c4'); tf($('s4cars'), -40 + Math.floor(u * 1.4) * 14 + Math.min(1, (u * 1.4 % 1) * 3) * 14, 0); setClock('s4c', 2 + u * 1.2, u * 72);
    life('s4k', t, { mouth: 'flat', brows: 'worry', look: [.8, -.3], tilt: Math.sin(t * 1.6) * 4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s4e', t, T('c4') + .8);
  }
});

// ================= S5 the engagement: Krupa glowing in the lehenga ✨; the clock runs 7 → 11 · "Sirf 4 GHANTE ⏰" =================
addScene('c5', 'c6', {
  svg: weddingThemeBG('s5', 'white') + clockSVG('s5c', 890, 560, 84) + stand('s5k', KR.leh, 500, feet(.88), .88) + `<g>${sparks([[270, 620], [740, 700], [260, 900], [760, 940]], 'c5+0.2')}</g>`,
  html: LBL('c5+0.9', '<span class="hl">7 PM</span> → <span class="hl">11 PM</span>', 'c5+2.26', 340, 50) + LBL('c5+2.26', 'Sirf <span class="hl">4 GHANTE</span> ⏰', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const u = t - T('c5'), k = E.io(clamp((u - .9) / 1.3)); setClock('s5c', 7 + Math.floor(k * 4), (k * 240) % 60);
    life('s5k', t, { mouth: u > 2.4 ? 'o' : 'big', brows: 'up', look: [u > .9 ? .8 : 0, u > .9 ? -.3 : 0], tilt: Math.sin(t * 3) * 3, R: [60, -40], hR: 'open', L: [60, -40], hL: 'open', seed: 5 });
  }
});

// ================= S6 into a plastic cover → into the almari, doors shut 🔒 =================
addScene('c6', 'c7', {
  svg: HOME('s6', { noMirror: true }) + almirahSVG('s6a', 740, FLOOR, 1.1) + stand('s6k', KR.home, 320, feet(.8), .8) + `<g id="s6b">${coverBagSVG(LEH_CL, .72)}</g>` + EMO('s6e', 740, 740, '🔒', 90),
  html: LBL('c6', '<span class="hl">PLASTIC</span> mein…', 'c6+1.5', 340, 50) + LBL('c6+1.5', '<span class="hl">ALMARI</span> mein 🔒', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { $('s6a-inside').innerHTML = `<g id="s6in" opacity="0" transform="translate(0,-480)">${coverBagSVG(LEH_CL, .72)}</g>`; },
  upd(t) {
    const u = t - T('c6'), put = u > 1.1; op($('s6b'), put ? 0 : 1); op($('s6in'), put ? 1 : 0); doors('s6a', u < 1.5 ? 1 : 1 - E.io(clamp((u - 1.5) / .4)));
    const A = life('s6k', t, { mouth: 'worry', brows: 'worry', look: [.9, 0], R: u < 1.3 ? [120, -110] : CLASP, hR: u < 1.3 ? 'fist' : 'open', L: u < 1.3 ? [9, -14] : CLASP, hL: 'open', seed: 5 }); if (!put) atHand('s6b', 's6k', A.hr, 0, -10);
    popIn('s6e', t, T('c6') + 1.9);
  }
});

// ================= S7 comments — "Kuch BANWAYA jo 1 baar pehna? 👇" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE9EC"/>` + rosettes('s7r', 540, 900, .14, '#F6D3DA') + stand('s7k', KR.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Haan, lehenga 😭', 'Blouse bhi 🙈', 'Sherwani 😂', 'Suit 🥲'])}</g>`,
  html: LBL('c7', 'Kuch <span class="hl">BANWAYA</span> jo 1 baar pehna? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c7') + .3, .7, -60, 1100); life('s7k', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); }
});

// ================= S8 Mummy — "Itni MEHNAT ka lehenga… aise pada rahega? 😔" → Krupa: "4 ghante ke liye? NAHI 🙅‍♀️" =================
addScene('c8', 'c10', {
  svg: HOME('s8', { noMirror: true }) + almirahSVG('s8a', 540, FLOOR, 1) + stand('s8m', MUM, 210, feet(.78), .78) + stand('s8k', KR.home, 860, feet(.78), .78) + EMO('s8e', 1000, 590, '🤔', 56),
  html: BUB(500, 420, 'c8+0.6', 'Itni <b>MEHNAT</b> ka lehenga… aise pada rahega? 😔', 34, 'c9') + BUB(600, 420, 'c9+1.0', 'Sirf <b>4 GHANTE</b> ke liye? 🤔', 42, 'c9+3.1') + LBL('c9+3.1', '<span class="hl">NAHI!</span> 🙅‍♀️', '', 400, 60),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { $('s8a-inside').innerHTML = `<g transform="translate(0,-480)">${coverBagSVG(LEH_CL, .68)}</g>`; doors('s8a', 1); },
  upd(t) {
    doors('s8a', 1); const s = t > T('c9'), no = t > T('c9') + 3.1;
    life('s8m', t, { mouth: !s && t > T('c8') + .6 ? talkMouth(t, t < T('c9') - .3) : no ? 'grin' : 'worry', brows: no ? 'up' : 'worry', look: [.9, 0], R: s ? CLASP : [100, -60], hR: 'open', L: s ? CLASP : [9, -14], hL: 'open', seed: 9 });
    life('s8k', t, { mouth: no ? 'grin' : 'flat', brows: no ? 'up' : 'worry', look: no ? [-.6, 0] : [-.8, -.3], tilt: s && !no ? 5 : 0, R: no ? [150, -150] : CLASP, hR: no ? 'point' : 'open', L: no ? [9, -14] : CLASP, hL: 'open', seed: 5 });
    popIn('s8e', t, T('c9') + .3); if (no) op($('s8e'), 0);
  }
});

// ================= S9 the app "? ? ?": Photo ✓ Size ✓ Rent ✓ Ready ✓ → "Blush Custom · Rent par ✓" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE9EC"/>` + rosettes('s9r', 640, 900, .14, '#F6D3DA') + stand('s9k', KR.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s9ph', 0, 0, 560, 1000, listScreen('s9l', LEH_CL, ['Blush', 'Lehenga']))}</g>`,
  html: LBL('c10+0.4', '<span class="hl">RENT</span> ke liye list ✓', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s9r'), 640, 900, 1, t * 6); [0, 1, 2, 3].forEach(i => op($('s9l-s' + i), P(t, T('c10') + .3 + i * .3, .15))); op($('s9l-card'), P(t, T('c10') + 1.6, .25));
    life('s9k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S10 the same lehenga on different girls at different functions — "Ye kisne DESIGN kiya? 😍" → Krupa: "MAINE 😌" =================
const GCUT = ['c11', 'c11+1.2', 'c11+2.4', 'c12+1.6'];
addScene('c11', 'c13', {
  svg: ['marigold', 'white', 'pink'].map((th, i) => `<g id="s10g${i}">${weddingThemeBG('s10b' + i, th)}${stand('s10f' + i, RENTERS_CL[i], 540, feet(.88), .88)}</g>`).join('') +
    `<g id="s10g3">${HOME('s10h', { noMirror: true })}${stand('s10k', KR.home, 540, feet(.88), .88)}<g>${sparks([[290, 640], [790, 640]], 'c12')}</g></g>` + flash('s10fl'),
  html: LBL('c11', 'Alag-alag <span class="hl">LADKIYAN</span>, wahi lehenga 💃', 'c12', 340, 42) + BUB(540, 400, 'c12', 'Ye kisne <b>DESIGN</b> kiya? 😍', 46, GCUT[3]) + LBL('c12+2.1', '<span class="hl">MAINE</span> 😌', '', 380, 64),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const c = GCUT.map(T); let k = 0; c.forEach((a, i) => { if (t >= a) k = i; }); [0, 1, 2, 3].forEach(i => op($('s10g' + i), i === k ? 1 : 0));
    if (k < 3) life('s10f' + k, t, { mouth: t > T('c12') ? talkMouth(t, true) : 'big', brows: 'up', look: [0, 0], tilt: Math.sin(t * 4) * 4, R: k === 1 ? [150, -120] : [60, -40], hR: 'open', L: k === 0 ? [150, -120] : [60, -40], hL: 'open', seed: 60 + k });
    else life('s10k', t, { mouth: t > T('c12') + 2 ? 'smirk' : 'smile', brows: 'up', closed: t > T('c12') + 2.3, look: [0, 0], tilt: -4, R: [60, -110], hR: 'open', L: [9, -14], seed: 5 });
    const f = t - c[k]; op($('s10fl'), k > 0 && f < .2 ? (1 - f / .2) * .7 : 0);
  }
});

// ================= S11 Mummy, proud — "2 mahine ki MEHNAT… ab sabke KAAM aa rahi hai 🥹" =================
addScene('c13', 'c14', {
  svg: HOME('s11') + stand('s11m', MUM, 330, feet(.82), .82) + stand('s11k', KR.home, 750, feet(.8), .8) + EMO('s11e', 540, 620, '💕', 66),
  html: BUB(540, 420, 'c13+1.1', '2 mahine ki <b>MEHNAT</b>… ab sabke <b>KAAM</b> aa rahi hai 🥹', 33),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    life('s11m', t, { mouth: talkMouth(t, t > T('c13') + 1.1 && t < T('c14') - .3), brows: 'up', look: [.8, 0], tilt: 3, R: [100, -60], hR: 'open', L: [9, -14], seed: 9 });
    life('s11k', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s11e', t, T('c13') + 1.8);
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, listScreen('s12a', LEH_CL, ['Blush', 'Lehenga']))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c14+0.7') + flash('s12fl'),
  html: LBL('c14', 'Woh <span class="hl">app</span>? 🤔', 'c14+0.7') + `<div class="title" style="top:340px;font-size:88px" data-t="c14+0.7">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($('s12a-s' + i), 1)); op($('s12a-card'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c14') + .7, .3));
    const f = t - T('c14') - .7; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Krupa (in the lehenga) and Mummy; comment box types RENT =================
addScene('c15', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FCE9EC"/>` + rosettes('s13r', 540, 900, .16, '#F6D3DA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13k', KR.leh, 370, feet(.72), .72) + stand('s13m', MUM, 725, feet(.7), .7) +
    `<g transform="translate(540,470)"><g data-t="c15+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c15', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', '', 320, 42) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13k', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s13m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    commentType('s13cb', t, T('c15') + 1.0, 'RENT', 700, 7);
  }
});

// ===== Roka mein sasur ji bole: "Sherwani dekho… khandani lagta hai!" (male voice) =====
// Yash (YASH_RS) narrates; Parth (PARTH_RS), Rameshbhai (RAMESH_RS), Khushi (KHUSHI_RS). App = "? ? ?"; name at the
// reveal. Full bodies in every scene.
const YS = YASH_RS, PT = PARTH_RS, RM = RAMESH_RS, KH = KHUSHI_RS;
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
const ROKA = id => HOME(id) + `<g transform="translate(960,${FLOOR - 95}) scale(.6)">${rokaTableSVG(520)}</g>` +
  `<path d="M0,250 Q270,300 540,250 T1080,250" fill="none" stroke="#F27A2C" stroke-width="10" stroke-dasharray="2 22" stroke-linecap="round"/>`;
const PICK = id => arPickScreen(id, { mystery: true, chips: ['👔 Men', 'Sherwani', 'Navy'], pick: 0, looks: [NAVY_SHER_RS, { sherwani: true, c: '#F2E2C4', d: '#C9A24A' }, { sherwani: true, c: '#7A1F2B', d: '#5C1520' }, { sherwani: true, c: '#2F8A4E', d: '#22693A' }] });
const BLAZER = id => `<g id="${id}">${oldBlazerSVG(.5)}</g>`;

// ================= S1 hook: Rameshbhai looks Yash up and down, then nods — "Sherwani dekho… KHANDANI lagta hai 👌" =================
addScene(0, 'c3', {
  svg: ROKA('s1') + stand('s1y', YS.sherwani, 330, feet(.78), .78) + stand('s1r', RM, 700, feet(.8), .8),
  html: `<div class="title" style="top:340px;font-size:56px" data-t="-1">Sasur ji <span class="g">IMPRESSED</span>… par sach? 😅</div>` +
    BUB(540, 470, 'c2', 'Sherwani dekho… <b>KHANDANI</b> lagta hai 👌', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const nod = t > T('c2');
    life('s1r', t, { mouth: nod ? (t > T('c2') + .3 ? talkMouth(t, t < T('c3') - .3) : 'flat') : 'flat', brows: nod ? 'up' : 'angry', look: [-.8, nod ? 0 : Math.sin(t * 2.6) * .6], tilt: nod ? Math.sin(t * 8) * 4 : 0,
      R: nod ? [150, -60] : CLASP, hR: nod ? 'thumb' : 'fist', L: CLASP, hL: 'fist', seed: 2 });
    life('s1y', t, { mouth: nod ? 'grin' : 'flat', brows: nod ? 'up' : 'worry', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S2 "Sach end mein 👀" — Yash winks at us =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EAF6"/>` + rosettes('s2r', 540, 900, .14, '#C9D3EA') + stand('s2y', YS.sherwani, 540, feet(.84), .84),
  html: LBL('c3', 'Sach <span class="hl">end mein</span> 👀', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); life('s2y', t, { mouth: 'grin', brows: 'up', look: [0, 0], closed: t > T('c3') + .8 && t < T('c3') + 1.3, R: [150, -150], hR: 'point', L: [9, -14], seed: 3 }); }
});

// ================= S3 the night before: only an old blazer; a moth flies out 🦋 =================
addScene('c4', 'c5', {
  svg: HOME('s3', { night: true }) + almirahSVG('s3al', 230, FLOOR, .95) + stand('s3y', YS.home, 560, feet(.8), .8) + BLAZER('s3b') +
    `<g id="s3mo" opacity="0">${mothSVG()}</g>` + TAG('s3t', 560, 470, 'Bas EK purana blazer 😩'),
  html: LBL('c4', '🌙 Roka se <span class="hl">ek raat</span> pehle', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s3al-inside').innerHTML = ''; },
  upd(t) {
    const k = P(t, T('c4'), .4, E.out); tf($('s3al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s3al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    const A = life('s3y', t, { mouth: t > T('c4') + 1.4 ? 'o' : 'flat', brows: 'worry', look: [.6, -.2], R: [150, -110], hR: 'fist', L: [9, -14], seed: 3 }); atHand('s3b', 's3y', A.hr, 0, 0);
    const m = P(t, T('c4') + 1.2, 1.6); const p = toScene('s3y', A.hr);
    tf($('s3mo'), p[0] + 30 + m * 260, p[1] + 160 - m * 420 + Math.sin(t * 9) * 20, 1, Math.sin(t * 30) * 20); op($('s3mo'), m > 0 && m < 1 ? 1 : 0);
    popIn('s3t', t, T('c4') + 1.8);
  }
});

// ================= S4 Parth laughing — "Bhai, isme jayega? Rishta TOOT jayega 😂" =================
addScene('c5', 'c6', {
  svg: HOME('s4', { night: true }) + stand('s4y', YS.home, 330, feet(.78), .78) + BLAZER('s4b') + stand('s4p', PT, 760, feet(.78), .78),
  html: BUB(540, 340, 'c5+0.3', 'Bhai, isme jayega? Rishta <b>TOOT</b> jayega 😂', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const A = life('s4y', t, { mouth: 'flat', brows: 'worry', look: [.8, 0], R: [120, -90], hR: 'fist', L: [9, -14], seed: 3 }); atHand('s4b', 's4y', A.hr, 0, 0);
    life('s4p', t, { mouth: 'big', brows: 'up', look: [-.8, 0], closed: true, tilt: Math.sin(t * 9) * 5, R: CLASP, hR: 'open', L: [150, -100], hL: 'point', seed: 6 });
  }
});

// ================= S5 "Time ❌ · Budget ❌" — Yash panics =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#2B2F45"/>` + rosettes('s5r', 540, 900, .14, '#3A3F5C') + stand('s5y', YS.home, 540, feet(.82), .82) +
    TAG('s5a', 300, 560, '⏰ Time ❌') + TAG('s5b', 780, 560, '💸 Budget ❌') + EMO('s5e', 830, 760, '😱', 64),
  html: LBL('c6', 'Naya? <span class="hl">EK raat</span> mein? 😩', '', 340, 46),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) {
    tf($('s5r'), 540, 900, 1, t * 6); popIn('s5a', t, T('c6') + .9); popIn('s5b', t, T('c6') + 1.6); popIn('s5e', t, T('c6') + .4);
    life('s5y', t, { mouth: 'shock', brows: 'worry', look: [Math.sin(t * 5) * .8, 0], tilt: Math.sin(t * 7) * 4, R: [168, -168], hR: 'open', L: [168, -168], hL: 'open', seed: 3 });
  }
});

// ================= S6 Parth's phone "? ? ?": Men · Sherwani · Navy → navy sherwani ✓ =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EAF6"/>` + rosettes('s6r', 640, 900, .14, '#C9D3EA') + stand('s6p', PT, 180, feet(.66), .66) +
    `<g transform="translate(660,840) scale(.66)">${phoneSVG('s6ph', 0, 0, 560, 1000, PICK('s6a'))}</g>`,
  html: LBL('c7+0.6', 'Royal <span class="hl">NAVY</span> sherwani 🤵', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s6r'), 640, 900, 1, t * 6);
    chipOnAR('s6a', 0, P(t, T('c7') + .3, .15)); chipOnAR('s6a', 1, P(t, T('c7') + .8, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c7') + 1.1, .2)));
    op($('s6a-sel'), P(t, T('c7') + 1.8, .2)); op($('s6a-bk'), P(t, T('c7') + 2.6, .25));
    life('s6p', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 6 });
  }
});

// ================= S7 morning trial at the mirror — "Ekdam FIT ✅" =================
addScene('c8', 'c9', {
  svg: HOME('s7') + `<g transform="translate(330,${FLOOR})">${standMirrorSVG('s7mr')}</g>` + stand('s7y', YS.sherwani, 720, feet(.8), .8) + sparks([[330, 560], [540, 700]], 'c8+0.6'),
  html: LBL('c8', '☀️ Subah trial… <span class="hl">ekdam FIT</span> ✅', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s7mr-ref').innerHTML = `<g transform="translate(0,-60) scale(-1,1)">${bust('s7yr', YS.sherwani, 0, 0, .62)}</g>`; },
  upd(t) { life('s7y', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 2) * 3, R: [150, -60], hR: 'thumb', L: [9, -14], seed: 3 }); }
});

// ================= S8 the roka: mithai, coconut; Khushi smiles shyly — "Rishta PAKKA 💍" =================
addScene('c9', 'c10', {
  svg: ROKA('s8') + stand('s8y', YS.sherwani, 260, feet(.76), .76) + stand('s8k', KH, 500, feet(.72), .72) + stand('s8r', RM, 740, feet(.78), .78) + sparks([[380, 560], [640, 560]], 'c9+1.4'),
  html: LBL('c9+1.2', 'Rishta <span class="hl">PAKKA</span> 💍', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s8y', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s8k', t, { mouth: 'shy', brows: 'up', look: [-.8, .4], tilt: -6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 8 });
    life('s8r', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 2 });
  }
});

// ================= S9 comments — "Important din ke liye outfit rent kiya? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EAF6"/>` + rosettes('s9r', 540, 900, .14, '#C9D3EA') + stand('s9y', YS.sherwani, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s9c', ['Haan 😎', 'Interview ke liye 😂', 'Abhi karunga 💪', 'Shaadi pe pakka 🤵'])}</g>`,
  html: LBL('c10', 'Important din ke liye <span class="hl">rent</span> kiya? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); commentChips('s9c', 4, t, T('c10') + .3, .8, -60, 1100); life('s9y', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S10 the confession, the silence 🦗, then Uncle laughs and hugs him =================
addScene('c11', 'c16', {
  svg: ROKA('s10') + stand('s10y', YS.sherwani, 330, feet(.78), .78) + `<g id="s10rw">${stand('s10r', RM, 0, feet(.8), .8)}</g>` + stand('s10k', KH, 960, feet(.66), .66) +
    EMO('s10c', 540, 470, '🦗', 64) + EMO('s10e', 960, 520, '😳', 56) + sparks([[200, 560], [900, 560]], 'c15+0.4'),
  html: BUB(540, 340, 'c12', 'Uncle… sherwani <b>RENT</b> pe hai 😅', 40, 'c13') + LBL('c13', 'Sab <span class="hl">CHUP</span> 😶', 'c14', 340, 48) +
    BUB(540, 330, 'c15', '<b>SMART</b> ladka hai… faltu kharcha nahi karta!<br>Rishta <b>AUR</b> pakka! 😂', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const conf = t > T('c12') && t < T('c13'), quiet = t > T('c13') && t < T('c14'), laugh = t > T('c14');
    const rx = laugh ? lerp(680, 570, P(t, T('c14') + .6, .6, E.out)) : 680; tf($('s10rw'), rx, 0);
    life('s10y', t, { mouth: conf ? talkMouth(t, true) : (quiet ? 'grit' : (laugh ? 'big' : 'flat')), brows: laugh ? 'up' : 'worry', look: [.8, 0], tilt: laugh ? 0 : 3,
      R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s10r', t, { mouth: laugh ? (t > T('c15') ? talkMouth(t, t < T('c16') - .4) : 'big') : (quiet ? 'flat' : 'smile'), brows: quiet ? 'angry' : 'up', look: [-.8, 0], closed: laugh && t < T('c15'),
      tilt: laugh ? Math.sin(t * 8) * 4 : 0, R: laugh ? [150, -60] : [9, -14], hR: 'thumb', L: [9, -14], seed: 2 });
    life('s10k', t, { mouth: quiet ? 'shock' : (laugh ? 'grin' : 'shy'), brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 8 });
    popIn('s10c', t, T('c13') + .1); op($('s10c'), quiet ? 1 : 0); popIn('s10e', t, T('c13') + .2); op($('s10e'), quiet ? 1 : 0);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, PICK('s11a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.9') + flash('s11fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11a-r${i}`), 1)); op($('s11a-sel'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c16') + .9, .3));
    const f = t - T('c16') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Parth, Yash, Khushi, Rameshbhai; comment box types LOOK; logo =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E4EAF6"/>` + rosettes('s12r', 540, 900, .16, '#C9D3EA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12p', PT, 140, feet(.62), .62) + stand('s12y', YS.sherwani, 390, feet(.7), .7) + stand('s12k', KH, 650, feet(.64), .64) + stand('s12r', RM, 900, feet(.68), .68) +
    `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c17', 'Important din ka <span class="hl">look</span> 🤵', '', 320, 44) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12p', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [9, -14], L: [150, -60], hL: 'thumb', seed: 6 });
    life('s12y', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s12k', t, { mouth: 'shy', brows: 'up', look: [-.3, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 8 });
    life('s12r', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 2 });
    commentType('s12cb', t, T('c17') + 1.0, 'LOOK', 700, 7);
  }
});

// ===== Mummy ki pasand vs MERI pasand… shaadi ke outfit pe JUNG (female voice) =====
// Pihu (PIHU_MP) narrates; Mummy (MUMMY_DN), relatives (GUESTS_BB). Mummy's pick HEAVY_RED_MP, Pihu's pick IW_MP, the
// rented PEACH_LEH_MP, Mummy's three heavy lehengas MUMMY_HEAVY_MP. App = "? ? ?"; name at the reveal. Full bodies.
const PH = PIHU_MP, MM = MUMMY_DN;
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
const RED_H = id => `<g id="${id}">${lehengaHangerSVG('', HEAVY_RED_MP, .55)}</g>`;
const IW_H = id => `<g id="${id}">${indoWesternHangerSVG(...IW_MP, .62)}</g>`;
const VS = `<g transform="translate(540,760)"><circle r="62" fill="${C.red}" stroke="${OL}" stroke-width="6"/><text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="#fff">VS</text></g>`;
// Mummy (left) and Pihu (right) each holding her pick up, towards the middle
const holdUp = (pre, t, mMouth, pMouth, mBrows = 'angry', pBrows = 'angry') => {
  const M = life(pre + 'm', t, { mouth: mMouth, brows: mBrows, look: [.9, 0], R: [120, -110], hR: 'fist', L: [9, -14], seed: 9 });
  const Q = life(pre + 'p', t, { mouth: pMouth, brows: pBrows, look: [-.9, 0], R: [9, -14], L: [120, -110], hL: 'fist', seed: 5 });
  atHand(pre + 'rh', pre + 'm', M.hr, 0, -20); atHand(pre + 'iw', pre + 'p', Q.hl, 0, -20);
};

// ================= S1 hook: split screen, Mummy with a huge red lehenga vs Pihu with a pastel Indo-western, glaring =================
addScene(0, 'c4', {
  svg: `<rect width="540" height="${H}" fill="#F6D9D3"/><rect x="540" width="540" height="${H}" fill="#DDF0E6"/><rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#B98A5E"/>` +
    `<path d="M540,0 V${H}" stroke="${OL}" stroke-width="8" stroke-dasharray="26 18"/>` +
    stand('s1m', MM, 230, feet(.78), .78) + stand('s1p', PH.home, 850, feet(.78), .78) + RED_H('s1rh') + IW_H('s1iw') + VS,
  html: `<div class="title" style="top:330px;font-size:58px" data-t="-1" data-out="c2">Mummy ki <span class="g">PASAND</span> vs <span class="g">MERI</span> pasand 😤</div>` +
    BUB(280, 440, 'c2', '<b>HEAVY</b> pehen, shaadi hai! 💪', 30, 'c3') + BUB(800, 440, 'c2+1.9', '<b>LIGHT</b> pehnungi, trend hai! ✨', 30, 'c3') +
    LBL('c3', 'Har function se pehle ye <span class="hl">JUNG?</span> 😂', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const mt = t > T('c2') && t < T('c2') + 1.8, pt = t > T('c2') + 1.9 && t < T('c3') - .2;
    holdUp('s1', t, mt ? talkMouth(t, true) : 'flat', pt ? talkMouth(t, true) : 'flat');
  }
});

// ================= S2 home: both hold them up again, ⚡ · "NIGHTIE jaisa? 🙄" / "PARDE jaisa? 😩" · scoreboard 1–1 =================
addScene('c4', 'c6', {
  svg: HOME('s2') + stand('s2m', MM, 250, feet(.78), .78) + stand('s2p', PH.home, 830, feet(.78), .78) + RED_H('s2rh') + IW_H('s2iw') +
    EMO('s2z', 540, 700, '⚡', 110) + `<g transform="translate(540,290) scale(.8)"><g id="s2sb" opacity="0">${scoreboardSVG('s2sc', ['MUMMY', 0], ['PIHU', 0])}</g></g>`,
  html: BUB(300, 440, 'c5', 'Ye kya <b>NIGHTIE</b> jaisa? 🙄', 34, 'c5+1.8') + BUB(780, 440, 'c5+1.8', 'Ye kya <b>PARDE</b> jaisa? 😩', 34),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const m = t > T('c5') && t < T('c5') + 1.7, p = t > T('c5') + 1.8 && t < T('c6') - .2;
    holdUp('s2', t, m ? talkMouth(t, true) : 'flat', p ? talkMouth(t, true) : 'flat');
    popIn('s2z', t, T('c4') + .8); op($('s2sb'), P(t, T('c5') + .3, .3));
    $('s2sc-a').textContent = t > T('c5') + 1.2 ? 1 : 0; $('s2sc-b').textContent = t > T('c5') + 3 ? 1 : 0;
  }
});

// ================= S3 the empty wallet "Dono khareedo? ❌" · back to back "Sehmat? KABHI nahi 😂" =================
addScene('c6', 'c7', {
  svg: HOME('s3') + stand('s3m', MM, 300, feet(.76), .76) + stand('s3p', PH.home, 780, feet(.76), .76) +
    `<g transform="translate(540,720)"><g id="s3w">${walletSVG('s3wl')}</g></g>` + TAG('s3t0', 540, 470, 'Dono khareedo? BUDGET nahi ❌') + TAG('s3t1', 540, 470, 'Sehmat? KABHI nahi 😂'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const half = T('c6') + 1.6; popIn('s3t0', t, T('c6') + .1); op($('s3t0'), t > T('c6') + .1 && t < half ? 1 : 0); popIn('s3t1', t, half);
    tf($('s3wl-moth'), Math.sin(t * 6) * 30, -50 - Math.max(0, t - T('c6') - .5) * 60);
    life('s3m', t, { mouth: 'flat', brows: 'angry', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    life('s3p', t, { mouth: 'flat', brows: 'angry', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S4 sofa: side by side with the phone — "Tum apni pasand dhoondho, main apni 📲" =================
addScene('c7', 'c9', {
  svg: HOME('s4') + sofaBackSVG(540, FLOOR - 90, 860, '#B5532E') + sofaFrontSVG(540, FLOOR - 90, 860, '#B5532E') +
    stand('s4p', PH.home, 360, feet(.78), .78) + stand('s4m', MM, 740, feet(.78), .78) +
    `<g id="s4ph"><g transform="scale(.2)">${phoneSVG('s4pp', 0, 0, 560, 1000, filterRentScreen('s4a', PEACH_LEH_MP))}</g></g>`,
  html: BUB(540, 440, 'c8', 'Mummy, tum <b>apni</b> pasand dhoondho, main <b>apni</b> 📲', 32),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const A = life('s4p', t, { mouth: t > T('c8') ? talkMouth(t, t < T('c9') - .3) : 'smile', brows: 'up', look: [.6, .3], R: [70, -50], hR: 'fist', L: [9, -14], seed: 5 });
    atHand('s4ph', 's4p', A.hr, 10, -60);
    life('s4m', t, { mouth: 'flat', brows: 'up', look: [-.6, .3], tilt: -6, R: [9, -14], L: CLASP, hL: 'open', seed: 9 });
  }
});

// ================= S5 the app "? ? ?": filters Traditional ✓ Light ✓ → peach lehenga Rent ✓ · both point · "DONO ki pasand ✅" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FDEFE6"/>` + rosettes('s5r', 540, 900, .14, '#F6D9C6') + stand('s5p', PH.home, 140, feet(.62), .62) + stand('s5m', MM, 940, feet(.62), .62) +
    `<g transform="translate(540,860) scale(.62)">${phoneSVG('s5ph', 0, 0, 560, 1000, filterRentScreen('s5a', PEACH_LEH_MP))}</g>`,
  html: LBL('c9+3.2', '<span class="hl">DONO</span> ki pasand ✅', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s5r'), 540, 900, 1, t * 6); op($('s5a-f0'), P(t, T('c9') + .4, .2)); op($('s5a-f1'), P(t, T('c9') + .9, .2)); op($('s5a-card'), P(t, T('c9') + 1.7, .3));
    const both = t > T('c9') + 2.2;
    life('s5p', t, { mouth: both ? 'grin' : 'o', brows: 'up', look: [.8, 0], R: both ? [100, -60] : [9, -14], hR: 'point', L: [9, -14], seed: 5 });
    life('s5m', t, { mouth: both ? 'grin' : 'o', brows: 'up', look: [-.8, 0], R: [9, -14], L: both ? [100, -60] : [9, -14], hL: 'point', seed: 9 });
  }
});

// ================= S6 comments — "Aapke ghar mein kiski chalti hai? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#F6D9D3"/>` + rosettes('s6r', 540, 900, .14, '#EEC5BD') + stand('s6m', MM, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Mummy ki 😭', 'Meri 😎', 'Papa ki 😂', 'Kisi ki nahi 🙈'])}</g>`,
  html: LBL('c10', 'Aapke ghar mein <span class="hl">kiski</span> chalti hai? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c10') + .3, .8, -60, 1100); life('s6m', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: [150, -150], hR: 'point', L: [9, -14], seed: 9 }); }
});

// ================= S7 wedding: "Kitna sundar BALANCE hai! 😍" · Mummy "MAINE choose kiya tha 😌" · Pihu 😏 =================
addScene('c11', 'c14', {
  svg: weddingThemeBG('s7', 'marigold') + stand('s7g', GUESTS_BB[0], 170, feet(.7), .7) + stand('s7p', PH.peach, 480, feet(.78), .78) + stand('s7m', MM, 830, feet(.76), .76) +
    EMO('s7e', 600, 480, '😏', 60) + sparks([[380, 640], [600, 620]], 'c11+0.2'),
  html: BUB(320, 440, 'c11+0.4', 'Kitna sundar <b>BALANCE</b> hai! 😍', 36, 'c12') + BUB(760, 440, 'c12+1.2', '<b>MAINE</b> choose kiya tha 😌', 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s7g', t, { mouth: t > T('c11') + .4 && t < T('c12') - .3 ? talkMouth(t, true) : 'big', brows: 'up', look: [.9, 0], R: [70, -40], hR: 'point', L: [9, -14], seed: 11 });
    life('s7p', t, { mouth: t > T('c13') ? 'smirk' : 'shy', brows: 'up', closed: t < T('c12'), look: [t > T('c12') ? .7 : 0, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s7m', t, { mouth: t > T('c12') + 1.2 && t < T('c13') - .2 ? talkMouth(t, true) : 'grin', brows: 'up', look: [-.6, -.2], tilt: -4, R: [9, -14], L: [50, -60], hL: 'open', seed: 9 });
    popIn('s7e', t, T('c13') + .4);
  }
});

// ================= S8 home: Mummy's three heavy lehengas — "Ye bhi daal de app pe… kisi aur ki MUMMY ko pasand aayenge 😄" =================
addScene('c14', 'c16', {
  svg: HOME('s8') + almirahSVG('s8al', 300, FLOOR, 1.05) + stand('s8m', MM, 680, feet(.78), .78) + stand('s8p', PH.home, 940, feet(.7), .7),
  html: BUB(560, 440, 'c15', 'Ye bhi daal de app pe… kisi aur ki <b>MUMMY</b> ko pasand aayenge 😄', 30),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { $('s8al-inside').innerHTML = MUMMY_HEAVY_MP.map((lk, i) => `<g transform="translate(${-90 + i * 90},-470)">${lehengaHangerSVG('', lk, .32)}</g>`).join(''); },
  upd(t) {
    const k = P(t, T('c14') + .2, .5, E.out); tf($('s8al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s8al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    life('s8m', t, { mouth: t > T('c15') ? talkMouth(t, t < T('c16') - .3) : 'smile', brows: 'up', look: [-.7, 0], R: [9, -14], L: [100, -60], hL: 'open', seed: 9 });
    life('s8p', t, { mouth: t > T('c15') + 1.5 ? 'big' : 'o', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet (Mummy's 3 lehengas, Rent ✓) =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s9p', 0, 0, 560, 1000, returnsScreen('s9a', MUMMY_HEAVY_MP, ['Red Heavy', 'Green Heavy', 'Purple Heavy']))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.9') + flash('s9fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => op($(`s9a-r${i}`), 1)); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9a-real'), P(t, T('c16') + .9, .3));
    const f = t - T('c16') - .9; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 end card: Pihu (peach) and Mummy; comment box types RENT; "Mummy ko bhejo 😂" =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FDEFE6"/>` + rosettes('s10r', 540, 900, .16, '#F6D9C6') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s10p', PH.peach, 380, feet(.72), .72) + stand('s10m', MM, 720, feet(.7), .7) +
    `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s10cb', 700)}</g></g>`,
  html: LBL('c17', 'Outfit chahiye ya <span class="hl">rent</span> pe dena hai? ✨', 'c18', 320, 40) +
    LBL('c18', '<span class="hl">Mummy</span> ko bhejo 😂', '', 320, 46) +
    `<img id="s10wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6);
    life('s10p', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s10m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    commentType('s10cb', t, T('c17') + 1.0, 'RENT', 700, 7);
  }
});

// ===== Packers wale bhaiya bole: "Madam, 3 dabbe SIRF lehengon ke?!" 📦 (female voice) =====
// Nidhi (NIDHI_P) narrates; packer Sonu bhaiya (SONU_P). No ₹ amounts. App = "ek app" / "? ? ?"; name at the reveal.
// Full bodies in every scene. Same-city move.
const ND = NIDHI_P, SN = SONU_P;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
// the half-packed flat: bare wall (no shelf/clock), a rolled-up rug and a few boxes at the back
const OLDFLAT = id => homeBG(id, { noShelf: true, noClock: true }) + `<rect width="${W}" height="${FLOOR}" fill="#fff" opacity=".18"/>`;
const NEWFLAT = id => homeBG(id, { noClock: true }) + `<rect width="${W}" height="${FLOOR}" fill="#E8F1F7" opacity=".35"/>`;
const BOX = (x, label, o = {}, sc = .9) => `<g transform="translate(${x},${FLOOR + 30})">${movingBoxSVG(label, sc, o)}</g>`;
const LOOK9 = [[C.lehenga, C.lehengaDark], [C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C9821E'], [C.teal, C.tealDark], ['#7A4FA0', '#5D3A7E']].map(([c, d]) => ({ c, d, dupatta: '#F8E7C8' }));

// ================= S1 hook: Sonu stares at three LEHENGA boxes =================
addScene(0, 'c3', {
  svg: OLDFLAT('s1') + BOX(330, 'LEHENGA 1', { red: true, emo: '👗' }, .8) + BOX(560, 'LEHENGA 2', { red: true, emo: '👗' }, .8) +
    `<g transform="translate(445,${FLOOR + 30 - 160})">${movingBoxSVG('LEHENGA 3', .8, { red: true, emo: '👗' })}</g>` +
    stand('s1s', SN, 850, feet(.76), .76) + `<g id="s1tp">${tapeRollSVG(.8)}</g>` + stand('s1n', ND, 120, feet(.7), .7) + EMO('s1e', 1000, 600, '😳', 64),
  html: `<div class="title" style="top:300px;font-size:62px" data-t="-1">3 <span class="g">DABBE</span> sirf lehenge 📦😂</div>` +
    BUB(540, 420, 'c2', 'Madam, 3 dabbe <b>SIRF</b> lehengon ke?! 😳', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const A = life('s1s', t, { mouth: t > T('c2') ? talkMouth(t, t < T('c3') - .3) : 'o', brows: 'up', look: [-.8, .4], R: [100, -60], hR: 'fist', L: [9, -14], seed: 2 });
    atHand('s1tp', 's1s', A.hr, 0, 0, 0, .8); popIn('s1e', t, T('c2') + .2);
    life('s1n', t, { mouth: t > T('c2') ? 'grit' : 'smile', brows: t > T('c2') ? 'worry' : 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S2 "Aage jo bola, socho 👀" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF0DC"/>` + rosettes('s2r', 540, 900, .14, '#F3D9B3') + stand('s2n', ND, 380, feet(.8), .8) + stand('s2s', SN, 760, feet(.72), .72),
  html: LBL('c3', 'Aage jo bola, <span class="hl">socho</span> 👀', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 6);
    life('s2n', t, { mouth: 'flat', brows: 'worry', look: [.6, -.3], tilt: -6, R: [20, -170], hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s2s', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [150, -150], hR: 'point', L: [9, -14], seed: 2 });
  }
});

// ================= S3 boxes line up: Kitchen 1 · Books 1 · LEHENGA 3 — Nidhi hides her face 🙈 =================
addScene('c4', 'c6', {
  svg: OLDFLAT('s3') +
    `<g id="s3b0" opacity="0">${BOX(110, 'KITCHEN', { emo: '🍽️' }, .62)}</g><g id="s3b1" opacity="0">${BOX(280, 'BOOKS', { emo: '📚' }, .62)}</g>` +
    [0, 1, 2].map(i => `<g id="s3b${2 + i}" opacity="0">${BOX(450 + i * 170, 'LEHENGA ' + (i + 1), { red: true, emo: '👗' }, .62)}</g>`).join('') +
    stand('s3n', ND, 945, feet(.6), .6) +
    `<g transform="translate(175,1010)"><g id="s3t0" opacity="0">${tagPillSVG('Kitchen 1 🍽️')}</g></g><g transform="translate(300,940)"><g id="s3t1" opacity="0">${tagPillSVG('Books 1 📚')}</g></g>` +
    `<g transform="translate(620,1010)"><g id="s3t2" opacity="0">${tagPillSVG('LEHENGA 3 👗👗👗')}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const at = [T('c4') + .1, T('c4') + 1.2, T('c5') + .3, T('c5') + .5, T('c5') + .7];
    at.forEach((a, i) => { const k = P(t, a, .35, E.back); op($(`s3b${i}`), t > a ? 1 : 0); tf($(`s3b${i}`), 0, lerp(-200, 0, k)); });
    popIn('s3t0', t, at[0] + .2); popIn('s3t1', t, at[1] + .2); popIn('s3t2', t, at[4] + .3);
    const hide = t > T('c5') + .9;
    life('s3n', t, { mouth: hide ? 'grit' : 'o', brows: 'worry', look: [-.8, 0], closed: hide, R: hide ? [160, -165] : CLASP, hR: 'open', L: hide ? [160, -165] : CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S4 Sonu with a bill — "Per dabba CHARGE hai… aur ye sab PEHENTE ho? 🤔" =================
addScene('c6', 'c7', {
  svg: OLDFLAT('s4') + BOX(150, 'LEHENGA 1', { red: true, emo: '👗' }, .62) + BOX(330, 'LEHENGA 2', { red: true, emo: '👗' }, .62) + BOX(240, 'LEHENGA 3', { red: true, emo: '👗' }, .62).replace(`translate(240,${FLOOR + 30})`, `translate(240,${FLOOR + 30 - 124})`) +
    stand('s4s', SN, 620, feet(.76), .76) + `<g transform="translate(370,640)">${receiptSVG('s4r', ['Kitchen 1 📦', 'Books 1 📦', 'Lehenga 3 📦📦📦'], 'Per dabba 💸', 340, 260)}</g>` + stand('s4n', ND, 920, feet(.7), .7),
  html: BUB(540, 340, 'c6+0.4', 'Per dabba <b>CHARGE</b> hai… aur ye sab <b>PEHENTE</b> ho? 🤔', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const A = life('s4s', t, { mouth: talkMouth(t, t > T('c6') + .3 && t < T('c7') - .3), brows: 'up', look: [.8, 0], R: [150, -150], hR: 'point', L: [9, -14], seed: 2 });
    receiptUnroll('s4r', P(t, T('c6') + .3, .8), 340);
    life('s4n', t, { mouth: 'flat', brows: 'worry', look: [-.8, .2], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S5 Nidhi thinking — "Pichle saal kitne pehne? → 0 😶" =================
addScene('c7', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF0DC"/>` + rosettes('s5r', 540, 900, .14, '#F3D9B3') + stand('s5n', ND, 300, feet(.8), .8) +
    `<g transform="translate(760,760)"><g id="s5k" opacity="0"><rect x="-230" y="-160" width="460" height="320" rx="36" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="-70" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">Pichle saal</text><text y="-20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">kitne pehne?</text>` +
    `<g id="s5z" opacity="0"><text y="110" text-anchor="middle" font-family="Inter" font-weight="900" font-size="110" fill="${C.red}">0 😶</text></g></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    tf($('s5r'), 540, 900, 1, t * 6); popIn('s5k', t, T('c7') + .3); popIn('s5z', t, T('c8'));
    const z = t > T('c8');
    life('s5n', t, { mouth: z ? 'o' : 'flat', brows: z ? 'up' : 'worry', look: [.6, -.4], tilt: z ? 0 : -6, R: [20, -170], hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S6 phone "? ? ?": Photo → Rent → Ready ✓, counter — "Shift hone se PEHLE list ✅" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F0F7"/>` + rosettes('s6r', 540, 900, .14, '#C9DCEA') + stand('s6n', ND, 230, feet(.7), .7) +
    `<g transform="translate(700,820) scale(.64)">${phoneSVG('s6ph', 0, 0, 560, 1000, listScreen('s6l', LOOK9[0], ['Lehenga', 'Rent par ✓']))}</g>` +
    `<g transform="translate(700,1150)"><g id="s6n0" opacity="0"><rect x="-90" y="-40" width="180" height="80" rx="40" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text id="s6nt" y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">×1 ✓</text></g></g>`,
  html: LBL('c9+0.6', 'Shift hone se <span class="hl">PEHLE</span> list ✅', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s6r'), 540, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s6l-s${i}`), P(t, T('c9') + .3 + i * .3, .15))); op($('s6l-card'), P(t, T('c9') + 1.6, .3));
    const n = Math.max(1, Math.min(9, Math.floor((t - T('c9') - 1.6) / .2) + 1)); op($('s6n0'), t > T('c9') + 1.6 ? 1 : 0); const el = $('s6nt'); if (el && el.textContent !== `×${n} ✓`) el.textContent = `×${n} ✓`;
    life('s6n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 });
  }
});

// ================= S7 split: "Almari mein 📦" vs "Shaadiyon mein SHIFT 💃" =================
addScene('c10', 'c11', {
  svg: `<rect width="540" height="${H}" fill="#E9E1D6"/>` + `<clipPath id="s7cp"><rect x="540" y="0" width="540" height="${H}"/></clipPath><g clip-path="url(#s7cp)">${weddingThemeBG('s7w', 'marigold')}</g>` +
    `<rect x="534" y="0" width="12" height="${H}" fill="${OL}"/>` +
    `<g transform="translate(270,${FLOOR + 30})">${movingBoxSVG('LEHENGE', 1.1, { emo: '🔒' })}</g>` +
    `<g id="s7girls">${[0, 1].map(i => stand('s7g' + i, dress(ND, { hairStyle: i ? 'long' : 'bun', top: LOOK9[i + 1].c, topD: LOOK9[i + 1].d, pallu: LOOK9[i + 1].dupatta, border: C.gold, skirt: { c: LOOK9[i + 1].c, d: LOOK9[i + 1].d, b: C.gold, w: 200 }, pants: undefined }), 700 + i * 220, feet(.62), .62)).join('')}</g>`,
  html: `<div class="pill" style="left:270px;top:560px;font-size:38px" data-t="c10">Almari mein 📦</div>` + `<div class="pill gold" style="left:810px;top:460px;font-size:34px" data-t="c10+1.0">Shaadiyon mein <b>SHIFT</b> 💃</div>`,
  noWm: true, cam: [1, 1.02], fy: 860, capY: 1280,
  upd(t) {
    [0, 1].forEach(i => life('s7g' + i, t, { mouth: 'grin', brows: 'up', look: [i ? -.4 : .4, 0], tilt: Math.sin(t * 3 + i) * 5, R: [150, -150], hR: 'open', L: [150, -40], hL: 'open', seed: 4 + i }));
  }
});

// ================= S8 comments — "Shifting mein sabse zyada dabbe kiske? 👇" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF0DC"/>` + rosettes('s8r', 540, 900, .14, '#F3D9B3') + stand('s8n', ND, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Kapde 😂', 'Shoes 👠', 'Mummy ke bartan 🍽️', 'Books 📚'])}</g>`,
  html: LBL('c11', 'Shifting mein sabse zyada <span class="hl">DABBE</span> kiske? 👇', '', 340, 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c11') + .3, .6, -60, 1100); life('s8n', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S9 the new flat, same city: one neat almari with space ✨, 🔔 bookings =================
addScene('c12', 'c13', {
  svg: NEWFLAT('s9') + almirahSVG('s9al', 330, FLOOR, 1.05) + stand('s9n', ND, 780, feet(.76), .76) + sparks([[200, 700], [460, 700], [330, 1000]], 'c12+0.6') +
    `<g transform="translate(780,540)"><g id="s9b" opacity="0">${toastSVG('🔔 Lehenga booked · Shaadi 💃', 460)}</g></g>`,
  html: LBL('c12', 'Same city 📍 · Naya ghar · <span class="hl">JAGAH</span> hi jagah ✨', '', 340, 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s9al-inside').innerHTML = almirahFill(3); },
  upd(t) {
    const k = P(t, T('c12') + .1, .6, E.out); tf($('s9al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s9al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    popIn('s9b', t, T('c12') + 1.4);
    life('s9n', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [150, -150], hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S10 Sonu at the door, shy — "Madam… meri WIFE ke liye ek dekh lena? 😅" =================
addScene('c13', 'c15', {
  svg: NEWFLAT('s10') + roomDoorSVG(140, 'back') + stand('s10s', SN, 260, feet(.76), .76) + roomDoorSVG(140, 'front') + stand('s10n', ND, 760, feet(.76), .76) + EMO('s10e', 560, 760, '😅', 64),
  html: BUB(540, 340, 'c14', 'Madam… meri <b>WIFE</b> ke liye ek dekh lena? 😅', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const talk = t > T('c14') && t < T('c15') - .3;
    life('s10s', t, { mouth: talk ? talkMouth(t, true) : 'smile', brows: 'worry', look: [.8, .3], tilt: t > T('c14') ? 6 : 0, R: [160, -165], hR: 'open', L: [9, -14], seed: 2 });
    life('s10n', t, { mouth: t > T('c14') + 1.5 ? 'grin' : 'o', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    popIn('s10e', t, T('c14') + .4);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, listScreen('s11l', LOOK9[0], ['Lehenga', 'Rent par ✓']))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s11fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11l-s${i}`), 1)); op($('s11l-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11l-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Nidhi and Sonu by the neat almari; comment box types RENT; logo =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E6F0F7"/>` + rosettes('s12r', 540, 900, .16, '#C9DCEA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    almirahSVG('s12al', 540, FLOOR, .95) + stand('s12s', SN, 200, feet(.72), .72) + stand('s12n', ND, 880, feet(.74), .74) + sparks([[540, 640], [960, 640]], 'c16+0.2') +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c16', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', '', 320, 38) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); $('s12al-inside').innerHTML = almirahFill(3); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12s', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 2 });
    life('s12n', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: WAVE(t, T('c16')), hR: 'open', L: [9, -14], seed: 3 });
    commentType('s12cb', t, T('c16') + 1.2, 'RENT', 700, 7);
  }
});

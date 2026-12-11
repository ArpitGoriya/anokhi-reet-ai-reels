// ===== 6 shaadiyon ka buffet khaya… aur 7th shaadi ka kurta fit hi nahi ho raha 😭 (male voice) =====
// Rohan (ROHAN_F: .home vest, .tight last month's maroon kurta, .navy rented Indo-western) narrates; roommate Kunal
// (KUNAL_F, hoodie). Self-joking and light (brief): Rohan laughs at himself, nobody mocks his body.
// App = "ek app" / "? ? ?" until the reveal. New: buffetCounterSVG, kurtaButtonSVG / buttonFly, sherwaniSizeScreen
// options (filters, banner).
const RO = ROHAN_F, KU = KUNAL_F;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const PHONE_S = `<rect x="-38" y="-66" width="76" height="132" rx="12" fill="#2A2A2A" stroke="${OL}" stroke-width="4"/><rect x="-30" y="-56" width="60" height="104" rx="6" fill="#BFE3D8"/>`;
// the boys' room: a pale green wall, a poster, a bed with a stack of invite cards, floor
const boysRoom = (id, o = {}) => homeBG(id, { noShelf: true, noClock: !!o.noClock }) +
  `<rect x="760" y="430" width="200" height="260" rx="10" fill="#2E5E8C" stroke="${OL}" stroke-width="${OW}"/><text x="860" y="575" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#F2C14E">🏏</text>` +
  (o.bed ? bedSVG(o.bedX || 760, FLOOR - 120, 560, '#3D7CC9') : '');
const SIZE_SCR = id => sherwaniSizeScreen(id, NAVY_IW_F, ['S', 'M', 'L', 'XL', 'XXL'], { filters: ['👔 Men', '📏 Size: L'], banner: 'Navy Indo-western ✓' });
const mirrorWith = (id, look) => standMirrorSVG(id).replace(`<g id="${id}-ref" opacity=".7"></g>`, `<g id="${id}-ref" opacity=".7"><g transform="translate(0,-400) scale(-.5,.5)">${person(id + 'r', look)}</g></g>`);

// ================= S1 six weddings, six full plates — SHAADI counter 1 → 6 🍽️ =================
const WED_COLS = ['#F2C14E', '#F4B9C8', '#A9C9EE', '#F2E6C9', '#BFE3C8', '#F6C7A6'];
addScene(0, 'c2', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s1r', 540, 900, .14, C.goldTan) +
    WED_COLS.map((c, i) => { const x = 220 + (i % 3) * 320, y = 640 + (i / 3 | 0) * 300; return `<g transform="translate(${x},${y})"><g data-t="${(.15 + i * .3).toFixed(2)}" data-k="pop"><circle r="130" fill="${c}" stroke="${OL}" stroke-width="${OW}"/><text y="-62" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">Shaadi ${i + 1}</text><g transform="translate(0,40)">${plateSVG(true)}</g></g></g>`; }).join('') +
    bust('s1ro', RO.home, 540, FLOOR + 330, .9) + `<g transform="translate(880,1180) scale(.7)"><g id="s1bw">${counterBadgeSVG('s1b', 'SHAADI')}</g></g>`,
  html: `<div class="title" style="top:360px;font-size:56px" data-t="-1"><span class="g">6 shaadi</span> ka BUFFET… 🍛</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1390,
  upd(t) {
    tf($('s1r'), 540, 900, 1, t * 6);
    const n = Math.min(6, 1 + Math.floor(Math.max(0, t - .15) / .3)); counterSet('s1b', n, '🍽️');
    life('s1ro', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, -.5], tilt: Math.sin(t * 3) * 4, L: CLASP, R: [150, -150], hR: 'thumb', hL: 'open', seed: 3 });
  }
});

// ================= S2 the mirror: last month's maroon kurta won't close; a button pops 😭 =================
addScene('c2', 'c4', {
  svg: boysRoom('s2', { noClock: true }) + `<g transform="translate(820,${FLOOR + 30})">${mirrorWith('s2m', RO.tight)}</g>` + stand('s2ro', RO.tight, 340, feet(.86), .86) +
    kurtaButtonSVG('s2bt') + EMO('s2e', 560, 560, '😭', 90),
  html: `<div class="title" style="top:360px;font-size:58px" data-t="c2">Ab kurta <span class="g">FIT</span> nahi 😭</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1360,
  upd(t) {
    const pop = T('c3') + .1;
    life('s2ro', t, { mouth: t > pop ? 'shock' : 'flat', brows: t > pop ? 'up' : 'worry', look: [.8, 0], tilt: t > pop ? -4 : 2, L: [12, -60], R: [-12, -60], hL: 'fist', hR: 'fist', seed: 3 });
    buttonFly('s2bt', t, pop, [340, 860], [620, FLOOR + 20]); popIn('s2e', t, pop + .5);
  }
});

// ================= S3 "Shaadi no. 7: 3 din 📅" =================
addScene('c4', 'c5', {
  svg: boysRoom('s3', { noClock: true }) + `<g transform="translate(540,820) scale(.9)">${bookingCalendarSVG('s3c', 'SHAADI NO. 7', 0)}</g>` +
    `<g transform="translate(540,880)"><g data-t="c4+0.3" data-k="pop"><circle r="120" fill="none" stroke="${C.red}" stroke-width="16"/><text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="110" fill="${C.red}">3</text></g></g>`,
  html: LBL('c4', 'Shaadi no. 7: <span class="hl">3 din</span> 📅', '', 340, 50),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1380,
  upd(t) {}
});

// ================= S4 kurta on… buttons won't close; breath in… phir bhi nahi; a button flies 😭 =================
addScene('c5', 'c9', {
  svg: boysRoom('s4', { noClock: true }) + `<g transform="translate(820,${FLOOR + 30})">${mirrorWith('s4m', RO.tight)}</g>` + `<g id="s4w">${stand('s4ro', RO.tight, 0, 0, .9)}</g>` +
    `<g id="s4ch"><circle cx="-34" cy="-332" r="22" fill="#E59A8A" opacity=".8"/><circle cx="34" cy="-332" r="22" fill="#E59A8A" opacity=".8"/></g>` +
    kurtaButtonSVG('s4bt') + EMO('s4e', 600, 600, '😤', 90),
  html: LBL('c5', 'Pichle mahine wala <span class="hl">maroon</span> 👕', 'c7-0.05', 340, 42) + LBL('c7', '<span class="hl">Button:</span> NAHI 😭', 'c8-0.05', 340, 52) +
    LBL('c8', 'Saans andar… 😤 <span class="hl">phir bhi NAHI</span>', '', 340, 44),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1360,
  upd(t) {
    const hold = t > T('c8') && t < T('c8') + 1.4, fly = T('c8') + 1.1;
    const sc = hold ? .9 * (1 + .02 * Math.sin(t * 30)) : .9;
    tf($('s4w'), 360, feet(.9), 1);
    life('s4ro', t, { mouth: hold ? 'flat' : (t > fly ? 'grin' : 'worry'), closed: hold, brows: hold ? 'angry' : 'worry', look: [.8, 0], tilt: t > fly ? -6 : 0,
      L: t > T('c7') ? [12, -60] : CLASP, R: t > T('c7') ? [-12, -60] : CLASP, hL: 'fist', hR: 'fist', seed: 3 });
    const h = toScene('s4ro', [0, 0]); tf($('s4ch'), 360, feet(.9), .9); op($('s4ch'), hold ? 1 : 0);
    buttonFly('s4bt', t, fly, [360, 860], [700, FLOOR + 20]); popIn('s4e', t, T('c8') + .1);
  }
});

// ================= S5 Kunal on the bed with the invite cards, laughing — "Gulab jamun aur paneer ne dhokha de diya 😂" =================
addScene('c9', 'c11', {
  svg: boysRoom('s5', { bed: true, bedX: 760 }) + `<g transform="translate(600,${FLOOR - 190})">` + [0, 1, 2].map(i => `<g transform="translate(${i * 26},${-i * 10}) scale(.5)">${inviteCardSVG()}</g>`).join('') + `</g>` +
    bust('s5ku', KU, 820, FLOOR + 40, .9) + stand('s5ro', RO.tight, 280, feet(.84), .84) + EMO('s5e1', 690, 640, '🍡', 70) + EMO('s5e2', 960, 640, '🧀', 70),
  html: BUB(700, 380, 'c9', 'Bhai, <b>gulab jamun</b> aur <b>paneer</b><br>ne dhokha de diya 😂', 36),
  noWm: true, cam: [1, 1.04], fy: 840, capY: 1360,
  upd(t) {
    const laugh = Math.sin(t * 16) * 3;
    life('s5ku', t, { pivot: 0, mouth: 'grin', brows: 'up', closed: t > T('c10') && t < T('c10') + .8, look: [-.8, 0], tilt: 6 + laugh, R: [40, -178], hR: 'point', L: CLASP, hL: 'open', seed: 8 });
    life('s5ro', t, { mouth: t > T('c10') ? 'grin' : 'worry', brows: t > T('c10') ? 'up' : 'worry', look: [.8, 0], tilt: t > T('c10') ? -4 + laugh : 0, L: [12, -60], R: [9, -14], hL: 'fist', hR: 'open', seed: 3 });
    popIn('s5e1', t, T('c9') + .5, 1 + .06 * Math.sin(t * 8)); popIn('s5e2', t, T('c10') + .2, 1 + .06 * Math.sin(t * 8 + 1));
  }
});

// ================= S6 "Darzi: time nahi ❌" · "Naya: budget nahi ❌" — facepalm =================
addScene('c11', 'c14', {
  svg: boysRoom('s6', { noClock: true }) + bust('s6ro', RO.tight, 540, FLOOR + 220, 1.05) + EMO('s6e', 800, 820, '🤦‍♂️', 90),
  html: `<div class="pill" style="left:540px;top:380px;font-size:46px;background:#C0262D;color:#fff" data-t="c11">Darzi: <b>time nahi</b> ❌</div>` +
    `<div class="pill" style="left:540px;top:500px;font-size:46px;background:#C0262D;color:#fff" data-t="c12">Naya: <b>3 din?</b> ❌</div>` +
    `<div class="pill" style="left:540px;top:620px;font-size:46px;background:#C0262D;color:#fff" data-t="c13">Budget: <b>nahi</b> ❌</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    const fp = t > T('c13');
    life('s6ro', t, { pivot: 0, mouth: fp ? 'sad' : 'worry', brows: 'worry', look: [0, .3], tilt: fp ? 8 : Math.sin(t * 2) * 3, R: fp ? [40, -178] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    popIn('s6e', t, T('c13') + .2);
  }
});

// ================= S7 Kunal holds up his phone — "Ek app hai… apne SIZE mein dekh le 📲" =================
addScene('c14', 'c16', {
  svg: boysRoom('s7', { bed: true, bedX: 760 }) + bust('s7ku', KU, 780, FLOOR + 40, .9) + `<g id="s7ph">${PHONE_S}<text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.red}">???</text></g>` +
    stand('s7ro', RO.home, 280, feet(.84), .84) + EMO('s7e', 300, 560, '💡', 80),
  html: BUB(640, 380, 'c14', 'Ek <b>app</b> hai… 📲', 40, 'c15-0.05') + BUB(640, 380, 'c15', 'Apne <b>SIZE</b> mein<br>rent pe dekh le 📏', 40),
  noWm: true, cam: [1, 1.04], fy: 840, capY: 1360,
  upd(t) {
    const A = life('s7ku', t, { pivot: 0, mouth: talkMouth(t, true), brows: 'up', look: [-.8, 0], tilt: 4, R: [130, -120], hR: 'fist', L: CLASP, hL: 'open', seed: 8 });
    atHand('s7ph', 's7ku', A.hr, 0, -60, -10, 1.1);
    life('s7ro', t, { mouth: t > T('c15') ? 'big' : 'o', brows: 'up', look: [.8, 0], tilt: 0, L: [9, -14], R: t > T('c15') ? IDEA : [9, -14], hR: 'point', seed: 3 });
    popIn('s7e', t, T('c15') + .3);
  }
});

// ================= S8 the app: 👔 Men → 📏 Size L → navy Indo-western; trial at the mirror — "PERFECT fit ✅" =================
addScene('c16', 'c19', {
  svg: boysRoom('s8', { noClock: true }) + `<g transform="translate(820,${FLOOR + 30})">${mirrorWith('s8m', RO.navy)}</g>` + stand('s8ro', RO.navy, 340, feet(.86), .86) +
    sparks([[160, 600], [560, 560], [700, 1000]], 'c18+0.4') +
    `<g id="s8app"><rect width="${W}" height="${H}" fill="#E7EEF8"/>` + rosettes('s8r', 540, 900, .14, '#AFC3E0') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s8p', 0, 0, 560, 1000, SIZE_SCR('s8s'))}</g></g>`,
  html: LBL('c16', '👔 Men → 📏 <span class="hl">Mera size</span>', 'c17-0.05', 320, 44) + LBL('c17', '<span class="hl">Navy</span> Indo-western ✓', 'c18-0.05', 320, 44) + LBL('c18', '📅 Trial… <span class="hl">PERFECT fit</span> ✅', '', 340, 46),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1360,
  upd(t) {
    op($('s8app'), t < T('c18') ? 1 : 0); tf($('s8r'), 540, 900, 1, t * 6);
    op($('s8s-f0'), P(t, T('c16') + .2, .2)); op($('s8s-f1'), P(t, T('c16') + .9, .2));
    for (let k = 0; k < 5; k++) op($(`s8s-k${k}`), P(t, T('c16') + 1.2 + k * .15, .2));
    op($('s8s-same'), P(t, T('c17') + .3, .25));
    life('s8ro', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 2) * 3, L: [9, -14], R: [150, -40], hR: 'thumb', seed: 3 });
  }
});

// ================= S9 "Bhai log, is season kya fit nahi hua? 👇" — comments =================
addScene('c19', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="#E7EEF8"/>` + rosettes('s9r', 540, 900, .14, '#AFC3E0') + bust('s9ro', RO.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s9c', ['Shirt 😭', 'Jeans 🙈', 'Sab kuch 😂', 'Blazer bhi 🤣'])}</g>`,
  html: LBL('c19', 'Bhai log, is season<br><span class="hl">kya fit nahi hua?</span> 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); commentChips('s9c', 4, t, T('c20'), .6, -60, 1100);
    life('s9ro', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S10 the wedding: Rohan walks in in navy — "Bhai, kuch ALAG kiya? Bade SMART lag rahe ho! 😍" =================
addScene('c22', 'c25', {
  svg: weddingThemeBG('s10w', 'marigold') + stand('s10f1', BARAAT_SQUAD[1].home, 140, feet(.7), .7) + stand('s10f2', BARAAT_SQUAD[2].home, 940, feet(.7), .7) +
    `<g id="s10rw">${stand('s10ro', RO.navy, 0, 0, .86)}</g>` + EMO('s10e', 900, 600, '😍', 80),
  html: BUB(540, 380, 'c23', 'Bhai, kuch <b>ALAG</b> kiya?', 40, 'c24-0.05') + BUB(540, 380, 'c24', 'Bade <b>SMART</b> lag rahe ho! 😍', 40),
  noWm: true, cam: [1, 1.04], fy: 840, capY: 1360,
  upd(t) {
    const k = P(t, T('c22'), 1.2, E.out); tf($('s10rw'), lerp(1200, 540, k), feet(.86) + (k < 1 ? Math.abs(Math.sin(t * 9)) * -8 : 0), 1);
    life('s10ro', t, { mouth: 'smirk', brows: 'sure', look: [0, 0], tilt: 0, L: [9, -14], R: k < 1 ? [9, -14] : [150, -40], hR: 'thumb', seed: 3 });
    life('s10f1', t, { mouth: t > T('c23') ? talkMouth(t, t < T('c24')) : 'big', brows: 'up', look: [.8, 0], R: [40, -178], hR: 'open', seed: 4 });
    life('s10f2', t, { mouth: t > T('c24') ? talkMouth(t, true) : 'big', brows: 'up', look: [-.8, 0], L: [40, -178], hL: 'open', R: [150, -40], hR: 'thumb', seed: 5 });
    popIn('s10e', t, T('c24') + .3);
  }
});

// ================= S11 "Haan… SIZE 😂" — then straight to the buffet 🍛 =================
addScene('c25', 'c26', {
  svg: weddingThemeBG('s11w', 'marigold') + buffetCounterSVG(760, FLOOR - 200, 640) + `<g id="s11rw">${stand('s11ro', RO.navy, 0, 0, .86)}</g>` + `<g id="s11pl">${plateSVG(false)}</g>`,
  html: `<div class="title" style="top:370px;font-size:72px" data-t="c25">Haan… <span class="g">SIZE</span> 😂</div>`,
  noWm: true, cam: [1, 1.04], fy: 840, capY: 1360,
  upd(t) {
    const go = P(t, T('c25') + 1.3, .8, E.inOut); tf($('s11rw'), lerp(340, 600, go), feet(.86) + (go > 0 && go < 1 ? -Math.abs(Math.sin(t * 9)) * 8 : 0), 1);
    const A = life('s11ro', t, { mouth: go > 0 ? 'grin' : talkMouth(t, t < T('c25') + 1.1), brows: 'up', wink: go === 0 && t > T('c25') + .9, look: [go > 0 ? .8 : 0, 0], tilt: 0, L: [9, -14], R: [100, -40], hR: 'fist', seed: 3 });
    atHand('s11pl', 's11ro', A.hr, 0, -10, 0, .8); op($('s11pl'), go > 0 ? 1 : 0);
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c26', 'c27', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, SIZE_SCR('s12s'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c26+0.9') + flash('s12fl'),
  html: LBL('c26', 'Woh <span class="hl">app</span>? 🤔', 'c26+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c26+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { ['f0', 'f1', 'same', 'k0', 'k1', 'k2', 'k3', 'k4'].forEach(k => op($(`s12s-${k}`), 1)); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12s-real'), P(t, T('c26') + .9, .3));
    const f = t - T('c26') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Rohan in navy with a full plate and Kunal (full body); comment box types LOOK; logo =================
addScene('c27', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E7EEF8"/>` + rosettes('s13r', 540, 900, .16, '#AFC3E0') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13ro', RO.navy, 360, feet(.8), .8) + `<g id="s13pl">${plateSVG(true)}</g>` + stand('s13ku', KU, 740, feet(.8), .8) +
    sparks([[130, 640], [950, 640]], 'c27+0.2') + `<g transform="translate(540,470)"><g data-t="c27+0.4" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c27', 'Apne <span class="hl">size</span> mein perfect look 👔', 'c28-0.05', 320, 42) + LBL('c28', 'Comment <span class="hl">LOOK</span> 👇', '', 320) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    const A = life('s13ro', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: [100, -40], hR: 'fist', L: [150, -40], hL: 'thumb', seed: 3 });
    atHand('s13pl', 's13ro', A.hr, 0, -10, 0, .8);
    life('s13ku', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c28') + .6, R: WAVE(t, T('c27')), hR: 'open', L: [9, -14], seed: 8 });
    commentType('s13cb', t, T('c28'), 'LOOK', 700, 7);
  }
});

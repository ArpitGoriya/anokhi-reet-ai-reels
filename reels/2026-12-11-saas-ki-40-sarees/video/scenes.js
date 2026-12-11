// ===== Saas ki 40 purani sarees… aur 1 mahine baad saas BUSINESS-WOMAN 😳 (female voice) =====
// Bahu Disha (DISHA_K) narrates; saas Kokilaben (KOKILA_K, bust KOKILA_KB) and her silk sarees (SILKS_K) in two steel
// trunks. No amounts anywhere (brand). App = "ek app" / "? ? ?" until the reveal.
// New: jhoolaSVG / jhoolaSway (wooden swing), foldedSilkSVG, sareeRowsScreen.
const DI = DISHA_K, KO = KOKILA_K, KOB = KOKILA_KB;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TRUNK_COLS = SILKS_K.slice(0, 4).map(s => s[0]);
const ROWS3 = [[...SILKS_K[0], 'Laal Silk Saree'], [...SILKS_K[1], 'Hari Silk Saree'], [...SILKS_K[2], 'Jamuni Silk Saree']];
const BADGE = (sid, label, at = '-1') => `<g transform="translate(880,600) scale(.78)"><g data-t="${at}" data-k="pop"><g id="${sid}w">${counterBadgeSVG(sid, label)}</g></g></g>`;
// silks spilling out of an open trunk: a fan of folded silks above the trunk at (x, y)
const spill = (id, x, y, n = 5) => `<g id="${id}" opacity="0">` + [...Array(n)].map((_, i) => { const s = SILKS_K[(i + n) % SILKS_K.length]; return `<g transform="translate(${x - 160 + i * 80},${y - 250 - (i % 2) * 40}) rotate(${-20 + i * 10})">${foldedSilkSVG(s[0], s[1], .7)}</g>`; }).join('') + `</g>`;
// a courtyard: blue sky, a low wall with a tulsi pot, stone floor
const aangan = id => `<rect width="${W}" height="${H}" fill="#BFE3F2"/><circle cx="880" cy="300" r="80" fill="#FFE08A"/>` +
  `<rect y="${FLOOR - 520}" width="${W}" height="520" fill="#E9D3B0" stroke="${OL}" stroke-width="${OW}"/><rect y="${FLOOR - 540}" width="${W}" height="30" fill="#C9A77E" stroke="${OL}" stroke-width="${OW}"/>` +
  `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#CDBBA0"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${i * 200},${FLOOR} V${H}" stroke="#B5A386" stroke-width="5"/>`).join('') +
  `<path d="M0,${FLOOR + 160} H${W}" stroke="#B5A386" stroke-width="5"/>`;

// ================= S1 two steel trunks open, silks spill — "Saas ki 40 SAREES… 1 mahine baad? 😳" =================
addScene(0, 'c4', {
  svg: homeBG('s1h', { noShelf: true, noClock: true }) + `<g transform="translate(290,${FLOOR + 40})">${steelTrunkSVG('s1t0', 420, TRUNK_COLS)}</g>` + `<g transform="translate(790,${FLOOR + 40})">${steelTrunkSVG('s1t1', 420, TRUNK_COLS.slice().reverse())}</g>` +
    spill('s1s0', 290, FLOOR + 40) + spill('s1s1', 790, FLOOR + 40) + BADGE('s1b', 'SAREES', 'c1+0.8'),
  html: `<div class="title" style="top:380px;font-size:58px" data-t="-1">Saas ki <span class="g">40 SAREES</span>…<br>1 mahine baad? 😳</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  upd(t) {
    trunkOpen('s1t0', P(t, .2, .6)); trunkOpen('s1t1', P(t, .5, .6));
    ['s1s0', 's1s1'].forEach((id, i) => { const k = P(t, .6 + i * .3, .4, E.back); op($(id), k > 0 ? 1 : 0); tf($(id), 0, (1 - k) * 120, 1); });
    counterSet('s1b', Math.min(40, Math.round(P(t, T('c1') + .8, 1.2) * 40)), '🥻');
  }
});

// ================= S2 Kokilaben on the swing guarding the trunks — tags; "Sab trunk mein 🔒" =================
const J2 = jhoolaSVG('s2j', 480, 900);
addScene('c4', 'c6', {
  svg: homeBG('s2h', { noShelf: true, noClock: true }) + `<g transform="translate(540,${FLOOR - 120})">${J2.back}${bust('s2k', KOB, 0, -40, 1.0)}${J2.front}</g>` +
    `<g transform="translate(160,${FLOOR + 40})">${steelTrunkSVG('s2t0', 260, TRUNK_COLS)}</g><g transform="translate(920,${FLOOR + 40})">${steelTrunkSVG('s2t1', 260, TRUNK_COLS)}</g>` + EMO('s2lk', 540, FLOOR + 160, '🔒', 110),
  html: BUB(220, 560, 'c4', 'Shaadi ki ❤️', 36) + BUB(860, 560, 'c4+0.5', 'Mameru ki 🎁', 36) + BUB(540, 470, 'c4+1.0', 'Function ki ✨', 36) + LBL('c5', 'Sab <span class="hl">trunk</span> mein 🔒', '', 340),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1240,
  upd(t) {
    jhoolaSway('s2j', t, 16);
    life('s2k', t, { pivot: 0, mouth: 'flat', brows: 'sure', look: [Math.sin(t * .8) * .8, 0], tilt: 0, L: ARMS_X, R: ARMS_X, hL: 'open', hR: 'open', seed: 6 });
    popIn('s2lk', t, T('c5') + .2);
  }
});

// ================= S3 Disha: "Mummy ji, inhe rent pe de dein? 🥺" — Kokilaben: "Meri YAADEIN? Kabhi nahi! 😤" =================
addScene('c6', 'c9', {
  svg: homeBG('s3h', { noShelf: true }) + stand('s3d', DI, 290, feet(.78), .78) + `<g id="s3kw">${stand('s3k', KO, 0, 0, .8)}</g>` + EMO('s3e', 960, 700, '😤', 90),
  html: BUB(440, 360, 'c6', 'Mummy ji, inhe <b>rent</b><br>pe de dein? 🥺', 36, 'c7-0.05') + `<div class="title" style="top:370px;font-size:70px" data-t="c7">Meri <span class="g">YAADEIN?</span><br>Kabhi nahi! 😤</div>`,
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1320,
  upd(t) {
    const ask = t > T('c6') && t < T('c7'), mad = t > T('c7'), k = t - T('c7');
    life('s3d', t, { mouth: ask ? talkMouth(t, true) : (mad ? 'worry' : 'smile'), brows: 'worry', look: [.8, 0], tilt: ask ? 6 : (mad ? -6 : 0), L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 });
    tf($('s3kw'), 780 + (mad && k < .6 ? Math.sin(k * 50) * 8 * (1 - k / .6) : 0), feet(.8), 1);
    life('s3k', t, { mouth: mad ? talkMouth(t, t < T('c9') - .2) : 'flat', brows: mad ? 'angry' : 'sure', look: [-.8, 0], tilt: mad ? 5 : 0, R: mad ? [100, -60] : ARMS_X, hR: mad ? 'point' : 'open', L: ARMS_X, hL: 'open', seed: 6 });
    popIn('s3e', t, T('c8'));
  }
});

// ================= S4 Disha quietly photographs 3 sarees; the app lists them — "Chupke se 3 🤫" =================
addScene('c9', 'c11', {
  svg: homeBG('s4h', { noShelf: true, noClock: true }) + bust('s4d', DI, 280, FLOOR + 200, 1.0) + `<g id="s4ph"><rect x="-38" y="-66" width="76" height="132" rx="12" fill="#2A2A2A" stroke="${OL}" stroke-width="4"/><rect x="-30" y="-56" width="60" height="104" rx="6" fill="#BFE3D8"/></g>` +
    `<g transform="translate(800,${FLOOR + 40})">${steelTrunkSVG('s4t', 400, TRUNK_COLS)}</g>` + [0, 1, 2].map(i => `<g transform="translate(${680 + i * 120},${FLOOR - 230 - i * 40}) rotate(${-8 + i * 8})">${foldedSilkSVG(SILKS_K[i][0], SILKS_K[i][1], .55)}</g>`).join('') +
    EMO('s4sh', 470, 640, '🤫', 90) +
    `<g id="s4app" opacity="0"><g transform="translate(540,900) scale(.86)">${phoneSVG('s4p', 0, 0, 560, 1000, sareeRowsScreen('s4r', ROWS3, 'Rent par ✓'))}</g></g>` + flash('s4fl'),
  html: LBL('c9', 'Chupke se <span class="hl">3</span> 🤫📸', 'c10-0.05') + LBL('c10', 'Ek <span class="hl">app</span> pe list ✓ 📲'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  init() { trunkOpen('s4t', 1); },
  upd(t) {
    const A = life('s4d', t, { pivot: 0, mouth: 'smirk', brows: 'up', look: [.8, 0], tilt: -6, R: [100, -60], hR: 'fist', L: CLASP, hL: 'open', seed: 2 });
    atHand('s4ph', 's4d', A.hr, 0, -50, 10, .9); popIn('s4sh', t, T('c9') + .1);
    [0, 1, 2].forEach(i => { const f = t - (T('c9') + .3 + i * .35); if (f > 0 && f < .2) op($('s4fl'), (1 - f / .2) * .6); });
    if (!(t > T('c9') + .3 && t < T('c9') + 1.3)) op($('s4fl'), 0);
    op($('s4app'), P(t, T('c10'), .25));
    [0, 1, 2].forEach(i => { op($(`s4r-r${i}`), P(t, T('c10') + .2 + i * .3, .2)); op($(`s4r-b${i}`), P(t, T('c10') + .5 + i * .3, .2)); });
  }
});

// ================= S5 "Ek hafte mein TEENO book 🔔🔔🔔" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE7DA"/>` + rosettes('s5r', 540, 900, .14, '#F2B79A') + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s5p', 0, 0, 560, 1000, sareeRowsScreen('s5s', ROWS3, 'Booked ✓'))}</g>` +
    [0, 1, 2].map(i => EMO(`s5bl${i}`, 860, 620 + i * 170, '🔔', 70)).join(''),
  html: LBL('c11', 'Ek hafte mein <span class="hl">TEENO</span> book 🔔🔔🔔'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => op($(`s5s-r${i}`), 1)); },
  upd(t) {
    tf($('s5r'), 540, 900, 1, t * 6);
    [0, 1, 2].forEach(i => { const at = T('c11') + .2 + i * .4; op($(`s5s-b${i}`), P(t, at, .2)); popIn(`s5bl${i}`, t, at, 1 + .1 * Math.sin(t * 20)); });
  }
});

// ================= S6 Kokilaben picks up the phone, sees "Booking 🔔" — freezes 😳 =================
addScene('c12', 'c13', {
  svg: homeBG('s6h', { noShelf: true }) + bust('s6k', KOB, 400, FLOOR + 200, 1.1) +
    `<g id="s6ph"><rect x="-38" y="-66" width="76" height="132" rx="12" fill="#2A2A2A" stroke="${OL}" stroke-width="4"/><rect x="-30" y="-56" width="60" height="104" rx="6" fill="#BFE3D8"/><text y="12" text-anchor="middle" font-size="40">🔔</text></g>` +
    `<g transform="translate(540,600)"><g data-t="c12+0.3" data-k="pop">${notifSVG('Booking 🔔', 'Laal Silk Saree · Booked ✓', 700)}</g></g>` + EMO('s6e', 820, 860, '😳', 110),
  html: '',
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1320,
  upd(t) {
    const see = t > T('c12') + .6;
    const A = life('s6k', t, { pivot: 0, mouth: see ? 'shock' : 'flat', brows: see ? 'up' : 'sure', look: [.6, .3], tilt: see ? -6 : 3, R: [100, -60], hR: 'fist', L: see ? [40, -178] : CLASP, hL: 'open', seed: 6 });
    atHand('s6ph', 's6k', A.hr, 0, -50, 10, .9); popIn('s6e', t, T('c12') + .9);
  }
});

// ================= S7 next morning, the courtyard: sarees on the line; Kokilaben photographs them herself 📸 — Disha peeks 😂 =================
addScene('c13', 'c15', {
  svg: aangan('s7') + `<path d="M40,520 Q540,600 1040,520" fill="none" stroke="#6B5A48" stroke-width="6"/>` +
    [0, 1, 2].map(i => { const s = SILKS_K[i + 2], x = 220 + i * 320; return `<g transform="translate(${x},${560 + (i === 1 ? 28 : 6)})"><g class="sway"><rect x="-110" y="0" width="220" height="420" rx="8" fill="${s[0]}" stroke="${OL}" stroke-width="5"/><rect x="-110" y="360" width="220" height="44" fill="${s[1]}"/><rect x="70" y="0" width="22" height="420" fill="${s[1]}"/>` + [60, 140, 220, 300].map(y => `<circle cx="-20" cy="${y}" r="9" fill="${s[1]}"/><circle cx="20" cy="${y + 40}" r="9" fill="${s[1]}"/>`).join('') + `</g></g>`; }).join('') +
    stand('s7k', KO, 420, feet(.74), .74) + `<g id="s7ph"><rect x="-38" y="-66" width="76" height="132" rx="12" fill="#2A2A2A" stroke="${OL}" stroke-width="4"/><rect x="-30" y="-56" width="60" height="104" rx="6" fill="#BFE3D8"/></g>` +
    `<g id="s7dw">${bust('s7d', DI, 0, 0, .8)}</g>` + EMO('s7cam', 640, 760, '📸', 80) + flash('s7fl'),
  html: LBL('c13', 'Agli subah… ☀️', 'c14-0.05') + LBL('c14', 'Saas ji <span class="hl">KHUD</span> photo kheench rahi hain 📸', '', 340, 40),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1320,
  upd(t) {
    const A = life('s7k', t, { mouth: 'grin', brows: 'up', look: [.5, -.5], tilt: -4, R: [150, -150], hR: 'fist', L: [100, -60], hL: 'open', seed: 6 });
    atHand('s7ph', 's7k', A.hr, 0, -40, 0, .8);
    [0, 1, 2].forEach(i => { const f = t - (T('c14') + .3 + i * .7); if (f > 0 && f < .2) op($('s7fl'), (1 - f / .2) * .55); });
    if (t < T('c14') + .3 || t > T('c14') + 2) op($('s7fl'), 0);
    popIn('s7cam', t, T('c14') + .2, 1 + .06 * Math.sin(t * 10));
    const pk = P(t, T('c14') + .4, .5, E.out); tf($('s7dw'), lerp(1220, 1000, pk), FLOOR + 250, 1);
    life('s7d', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: 10, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S8 "Saas/Mummy ke paas kitni sarees? 👇" — comments float up =================
addScene('c15', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE7DA"/>` + rosettes('s8r', 540, 900, .14, '#F2B79A') + bust('s8d', DI, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s8c', ['50+ 😱', 'Gin nahi sakte 🙈', 'Trunk bhar ke 😂', 'Do almari 🤣'])}</g>`,
  html: LBL('c15', 'Saas/Mummy ke paas<br><span class="hl">kitni sarees?</span> 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c15') + .3, .55, -60, 1100);
    life('s8d', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 2 });
  }
});

// ================= S9 "1 mahina baad… 📅" — LISTED 3 → 40 🥻 =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s9r', 540, 900, .16, C.goldTan) + `<g transform="translate(540,900) scale(1.5)"><g data-t="c17" data-k="pop"><g id="s9bw">${counterBadgeSVG('s9b', 'LIST KI')}</g></g></g>` +
    [...Array(8)].map((_, i) => { const s = SILKS_K[i % 6]; return `<g transform="translate(${140 + (i % 4) * 267},${i < 4 ? 560 : 1220})"><g data-t="c17+${(.3 + i * .1).toFixed(2)}" data-k="pop">${foldedSilkSVG(s[0], s[1], .8)}</g></g>`; }).join(''),
  html: LBL('c17', '1 mahina baad… 📅'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); const n = Math.round(lerp(3, 40, P(t, T('c17') + .3, .9, E.out))); counterSet('s9b', n, '🥻'); tf($('s9bw'), 0, 0, n === 40 ? 1 + .05 * Math.sin(t * 10) : 1); }
});

// ================= S10 Kokilaben at the table with the phone, waves Disha away — "Tu SIDE ho… BUSINESS main sambhalungi 😎" =================
addScene('c18', 'c20', {
  svg: homeBG('s10h', { noShelf: true }) + stand('s10d', DI, 860, feet(.74), .74) + bust('s10k', KOB, 360, FLOOR + 120, 1.0) + deskSVG(360, FLOOR - 70, 520) +
    `<g transform="translate(470,${FLOOR - 80})"><rect x="-60" y="-14" width="120" height="14" rx="4" fill="#2A2A2A" stroke="${OL}" stroke-width="3"/></g>` +
    `<g transform="translate(250,${FLOOR - 90})">${foldedSilkSVG(SILKS_K[4][0], SILKS_K[4][1], .5)}</g><g transform="translate(250,${FLOOR - 130})">${foldedSilkSVG(SILKS_K[5][0], SILKS_K[5][1], .5)}</g>`,
  html: LBL('c18', 'Tu <span class="hl">SIDE</span> ho 👋', 'c19-0.05', 340, 50) + `<div class="title" style="top:370px;font-size:60px" data-t="c19">Ab ye <span class="g">BUSINESS</span><br>main sambhalungi 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    life('s10k', t, { pivot: 0, mouth: talkMouth(t, t < T('c20') - .2), brows: 'sure', look: [t < T('c19') ? .8 : 0, 0], tilt: -4, R: t < T('c19') ? [100, -60 + Math.sin(t * 12) * 20] : [9, -14], hR: 'open', L: t > T('c19') ? [150, -40] : CLASP, hL: t > T('c19') ? 'thumb' : 'open', seed: 6 });
    life('s10d', t, { mouth: 'shock', brows: 'up', look: [-.8, 0], tilt: 6, L: [9, -14], R: [40, -178], hR: 'open', seed: 2 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c20', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, sareeRowsScreen('s11s', ROWS3, 'Booked ✓'))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c20+0.9') + flash('s11fl'),
  html: LBL('c20', 'Woh <span class="hl">app</span>? 🤔', 'c20+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c20+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => { op($(`s11s-r${i}`), 1); op($(`s11s-b${i}`), 1); }); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11s-real'), P(t, T('c20') + .9, .3));
    const f = t - T('c20') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Kokilaben and Disha (full body); comment box types RENT; logo =================
addScene('c21', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FDE7DA"/>` + rosettes('s12r', 540, 900, .16, '#F2B79A') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12k', KO, 360, feet(.8), .8) + stand('s12d', DI, 740, feet(.8), .8) +
    sparks([[130, 640], [950, 640]], 'c21+0.2') + `<g transform="translate(540,470)"><g data-t="c21+0.4" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c21', 'Apne outfits <span class="hl">RENT</span> par do, aur kamao ✨', 'c22-0.05', 320, 40) + LBL('c22', 'Comment <span class="hl">RENT</span> 👇', '', 320) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: [150, -40], hR: 'thumb', L: CLASP, hL: 'open', seed: 6 });
    life('s12d', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c22') + .6, R: WAVE(t, T('c21')), hR: 'open', L: [9, -14], seed: 2 });
    commentType('s12cb', t, T('c22'), 'RENT', 700, 7);
  }
});

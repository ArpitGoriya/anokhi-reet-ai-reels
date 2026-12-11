// ===== Har shaadi mein koi na koi mera lehenga UDHAAR maangta tha 😩 (female voice) =====
// Aesha (AESHA_U, mint kurti) narrates; her navy-gold lehenga (NAVY_LEH_U) keeps coming back damaged: cousin Riddhi
// (RIDDHI_U, stain), the padosan aunty (PADOSAN_U, missing latkan), a college friend (PRACHI_O, open stitching).
// Then she lists it on "ek app"; Riddhi books it properly. App = "? ? ?" until the reveal. No amounts, no guarantees.
// New: lehengaFlawSVG, reachArmSVG, bookingRowsScreen.
const AE = AESHA_U, RD = RIDDHI_U;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const LEH = (id, flaw = '', sc = .8) => `<g id="${id}"><g transform="scale(${sc})">${lehengaHangerSVG('', NAVY_LEH_U)}<g id="${id}-f" opacity="0">${flaw ? lehengaFlawSVG(flaw) : ''}</g></g></g>`;
const LISTING = id => listScreen(id, NAVY_LEH_U, ['Blue', 'Lehenga']);

// ================= S1 hands from all sides reach for the blue lehenga — "Har shaadi mein UDHAAR 😩" =================
const ARMS = [[-60, 820, -8, '#F49AB8', '#D9A47E'], [1140, 980, 188, '#7B3FA0', '#B97E58'], [-60, 1180, -22, '#F7C548', '#C48A63'], [1140, 700, 172, '#2E8B57', '#C98B62']];
addScene(0, 'c4', {
  svg: homeBG('s1', { noShelf: true, noClock: true, noWindow: true }) + `<g transform="translate(540,780)">${LEH('s1l', '', 1)}</g>` +
    ARMS.map(([x, y, r, sl, sk], i) => `<g transform="translate(${x},${y})"><g id="s1a${i}">${reachArmSVG(sk, sl)}</g></g>`).join('') +
    sparks([[300, 600], [800, 600]], 'c3'),
  html: `<div class="title" style="top:400px;font-size:80px" data-t="-1">Har shaadi mein<br><span class="g">UDHAAR</span> 😩</div>` +
    BUB(270, 640, 'c1+0.3', 'Ek din ke liye de de 🙏', 32) + BUB(800, 760, 'c2', 'Ek din ke liye de de 🙏', 32) + BUB(300, 1100, 'c2+0.6', 'Ek din ke liye de de 🙏', 32),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1420,
  upd(t) {
    ARMS.forEach(([x, y, r], i) => { const k = P(t, .1 + i * .35, .5, E.out); $(`s1a${i}`).setAttribute('transform', `rotate(${(r + Math.sin(t * 6 + i) * 4).toFixed(1)}) translate(${lerp(-200, 40 + Math.sin(t * 5 + i) * 18, k).toFixed(1)},0)`); });
  }
});

// ================= S2–S4 three quick returns; Aesha's face gets worse each time =================
const RETURNS = [
  ['c4', 'c6', RD.home, 'stain', 'Cousin 🟤', 'Daag ke saath 😩', 'worry', 'c5'],
  ['c6', 'c8', Object.assign({}, PADOSAN_U, { drape: null }), 'latkan', 'Padosan ki beti ❌', 'Latkan GAYAB 😭', 'sad', 'c7'],
  ['c8', 'c10', PRACHI_O, 'stitch', 'College friend 🧵', 'Silai KHULI 😡', 'shock', 'c9'],
];
RETURNS.forEach(([from, to, look, flaw, who, what, mood, hit], i) => {
  const id = `r${i}`;
  addScene(from, to, {
    svg: homeBG(id, { noShelf: true, noClock: true }) + bust(`${id}b`, look, 230, FLOOR + 230, .82) + bust(`${id}a`, AE, 850, FLOOR + 230, .82) +
      `<g transform="translate(540,640)">${LEH(`${id}l`, flaw, 1)}</g>` + EMO(`${id}e`, 860, 760, ['😟', '😢', '😤'][i], 80),
    html: LBL(from, who, '', 330, 46) + BUB(540, 1160, hit, what, 40),
    noWm: true, cam: [1.04, 1], fy: 880, capY: 1420,
    upd(t) {
      const k = P(t, T(from), .4, E.out); tf($(`${id}l`), lerp(-260, 0, k), 0, 1, Math.sin(t * 3) * 2);
      const f = P(t, T(hit), .3, E.back); op($(`${id}l-f`), f > 0 ? 1 : 0);
      life(`${id}b`, t, { pivot: 0, mouth: t > T(hit) ? 'shy' : 'smile', brows: 'up', look: [.8, 0], R: [140, -60], hR: 'open', L: CLASP, hL: 'open', seed: 3 });
      const bad = t > T(hit);
      life(`${id}a`, t, { pivot: 0, mouth: bad ? mood : 'smile', brows: bad ? 'worry' : 'up', look: [-.8, .1], tilt: bad ? -5 : 0, L: bad && i === 2 ? [40, -178] : CLASP, R: bad && i === 2 ? [40, -178] : CLASP, hL: 'open', hR: 'open', seed: 1 });
      popIn(`${id}e`, t, T(hit) + .3);
    }
  });
});

// ================= S5 Aesha's forced smile — "Mana bhi nahi kar sakti… GHAR ki baat 😬" =================
addScene('c10', 'c12', {
  svg: homeBG('s5') + bust('s5a', AE, 540, FLOOR + 200, 1.12) + EMO('s5e', 790, 640, '😬', 90) + `<g transform="translate(720,600)"><g id="s5sw" opacity="0"><path d="M0,0 q-14,24 0,34 q14,-10 0,-34 Z" fill="#8FD3E8" stroke="${OL}" stroke-width="3"/></g></g>`,
  html: LBL('c10', 'Mana bhi nahi kar sakti…', 'c11-0.05', 330, 44) + LBL('c11', '<span class="hl">GHAR</span> ki baat hai 😬', '', 330, 50),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  upd(t) {
    life('s5a', t, { pivot: 0, mouth: 'grin', brows: 'worry', look: [0, 0], tilt: 4, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    popIn('s5e', t, T('c11') + .2); op($('s5sw'), t > T('c10') + .5 ? 1 : 0); tf($('s5sw'), 0, ((t * 40) % 60), 1);
  }
});

// ================= S6 the app ("? ? ?"): Photo → Size → Rent → Ready ✓ · "Blue Lehenga · Rent par ✓" =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F4EC"/>` + rosettes('s6r', 540, 900, .14, '#A9DCC6') + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s6ph', 0, 0, 560, 1000, LISTING('s6l'))}</g>`,
  html: LBL('c12', '<span class="hl">Ek app</span> pe list kiya 📲', '', 320, 44),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    tf($('s6r'), 540, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s6l-s${i}`), P(t, T('c12') + .2 + i * .3, .15)));
    op($('s6l-card'), P(t, T('c12') + 1.4, .25));
  }
});

// ================= S7 the phone call, split: Riddhi "Di, wo blue lehenga de na… 🥺" / Aesha "App pe book kar le 😌" =================
addScene('c13', 'c16', {
  svg: splitPanel(-1, 's7L', `<rect width="${W}" height="${H}" fill="#FBD3E1"/>` + bust('s7r', RD.home, 540, FLOOR + 200, .95) + EMO('s7p1', 650, 1000, '📱', 70)) +
    splitPanel(1, 's7R', `<rect width="${W}" height="${H}" fill="#D6F1E6"/>` + bust('s7a', AE, 540, FLOOR + 200, .95) + EMO('s7p2', 430, 1000, '📱', 70)) + splitLineSVG('s7line'),
  html: LBL('c13', '📞 <span class="hl">Riddhi</span> calling…', 'c14-0.05', 320, 44) +
    BUB(280, 420, 'c14', 'Di, wo <b>blue lehenga</b><br>de na… 🥺', 34) + BUB(800, 420, 'c15', '<b>App pe book</b><br>kar le 😌', 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1420,
  init() { op($('s7p1'), 1); op($('s7p2'), 1); },
  upd(t) {
    life('s7r', t, { pivot: 0, mouth: t > T('c14') && t < T('c15') ? talkMouth(t, true) : 'shy', brows: 'up', look: [.4, 0], tilt: 6, R: [40, -178], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    life('s7a', t, { pivot: 0, mouth: t > T('c15') ? 'smirk' : 'flat', brows: 'up', look: [-.4, 0], tilt: -4, L: [40, -178], hL: 'fist', R: CLASP, hR: 'open', seed: 1 });
  }
});

// ================= S8 Riddhi's phone: Booked ✓ · Deposit ✓ · Rent ✓ =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#FBD3E1"/>` + rosettes('s8r', 540, 900, .14, '#F2A9C2') +
    `<g transform="translate(540,900) scale(.86)">${phoneSVG('s8ph', 0, 0, 560, 1000, bookingRowsScreen('s8b', NAVY_LEH_U, ['Blue', 'Lehenga'], ['Booked', 'Deposit', 'Rent']))}</g>`,
  html: LBL('c16', 'Riddhi ne <span class="hl">book</span> kiya 📲', 'c17-0.05', 320, 44) + LBL('c17', 'Deposit ✓ · Rent ✓', '', 320, 46),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); op($('s8b-r0'), P(t, T('c16') + .3, .2)); op($('s8b-r1'), P(t, T('c17'), .2)); op($('s8b-r2'), P(t, T('c17') + .7, .2)); }
});

// ================= S9 the lehenga comes back neatly folded and spotless ✨ · Aesha 😳 → 😎 =================
addScene('c18', 'c20', {
  svg: homeBG('s9', { noShelf: true }) + bust('s9a', AE, 760, FLOOR + 220, .95) +
    `<g transform="translate(330,1020)"><g id="s9f">${packedSareeSVG(NAVY_LEH_U, '', 1.5)}</g></g>` + sparks([[180, 880], [470, 860], [330, 1180]], 'c19') + EMO('s9e', 780, 620, '😎', 90),
  html: LBL('c18', 'Lehenga <span class="hl">wapas</span> aaya…', 'c19-0.05', 330, 44) + LBL('c19', 'Ekdum <span class="hl">SAAF</span> ✨ · Tay karke', '', 330, 44),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1420,
  upd(t) {
    const k = P(t, T('c18') + .1, .5, E.back); tf($('s9f'), lerp(-500, 0, Math.min(1, k)), 0, 1);
    const cool = t > T('c19') + .6;
    life('s9a', t, { pivot: 0, mouth: cool ? 'smirk' : (t > T('c19') ? 'shock' : 'o'), brows: 'up', look: [-.8, .2], tilt: cool ? -5 : 0, L: cool ? [9, -14] : [40, -178], hL: 'open', R: cool ? [150, -40] : [40, -178], hR: cool ? 'thumb' : 'open', seed: 1 });
    popIn('s9e', t, T('c19') + .6);
  }
});

// ================= S10 "Aapse kaun udhaar maangta hai? Tag karo 👇" — comments float up =================
addScene('c20', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F4EC"/>` + rosettes('s10r', 540, 900, .14, '#A9DCC6') + bust('s10a', AE, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s10c', ['Cousin 😂', 'Best friend 🙄', 'Bhabhi 🙈', 'Poora khandaan 🤣'])}</g>`,
  html: LBL('c20', 'Aapse <span class="hl">kaun</span> udhaar maangta hai?<br>Tag karo 👇', '', 320, 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); commentChips('s10c', 4, t, T('c20') + .3, .5, -40, 1100);
    life('s10a', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c22', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11ph', 0, 0, 560, 1000, LISTING('s11l'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c22+0.9') + flash('s11fl'),
  html: LBL('c22', 'Woh <span class="hl">app</span>? 🤔', 'c22+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c22+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11l-s${i}`), 1)); op($('s11l-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11l-real'), P(t, T('c22') + .9, .3));
    const f = t - T('c22') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 "Udhaar band ❌ · Kamaai shuru ✅ · Tension kam 😎" — Aesha relaxed, full body =================
addScene('c23', 'c25', {
  svg: homeBG('s12', { noShelf: true, noClock: true }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` + stand('s12a', AE, 540, feet(.8), .8),
  html: BUB(540, 330, 'c23', 'Udhaar <b>band</b> ❌', 44) + BUB(540, 430, 'c23+1.0', 'Kamaai <b>shuru</b> ✅', 44) + BUB(540, 530, 'c24', 'Tension <b>kam</b> 😎', 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1420,
  upd(t) { life('s12a', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c24') + .3, L: ARMS_X, R: ARMS_X, hL: 'open', hR: 'open', seed: 1 }); }
});

// ================= S13 end card: Aesha and Riddhi in the blue lehenga, full body; comment box types RENT; logo =================
addScene('c25', 9999, {
  svg: homeBG('s13', { noShelf: true, noClock: true }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s13a', AE, 380, feet(.78), .78) + stand('s13r', RD.leh, 710, feet(.78), .78) +
    sparks([[160, 720], [930, 720]], 'c25+0.2') + `<g transform="translate(540,450)"><g data-t="c25+0.5" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c25', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c26-0.05', 300, 40) + LBL('c26', 'Comment <span class="hl">RENT</span> 👇', '', 300) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s13a', t, { mouth: 'grin', brows: 'up', look: [.2, 0], L: WAVE(t, T('c25')), hL: 'open', R: [9, -14], seed: 1 });
    life('s13r', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], wink: t > T('c26'), R: [150, -40], hR: 'thumb', L: [9, -14], seed: 3 });
    commentType('s13cb', t, T('c26') + .1, 'RENT', 700, 7);
  }
});

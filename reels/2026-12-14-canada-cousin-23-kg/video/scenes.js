// ===== Canada se cousin aayi… 23 kg luggage mein 6 functions?! ✈️ (female voice) =====
// Dhwani (DHWANI_N, green kurti) narrates; NRI cousin Mahi (MAHI_N .home hoodie + jeans, then one look per function).
// App = "ek app" / "? ? ?" until the reveal. New: airportBG, suitcaseSVG, luggageScaleSVG / scaleSet.
const MA = MAHI_N, DH = DHWANI_N, FX = MAHI_N_FUNCS;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const STACK = id => rentStackScreen(id, MAHI_N_LEH, FX.map(f => f[2].split(' ')[0]));
// a folded suit / a puffy jacket, for the suitcase
const foldSuit = (c, x, y) => `<g transform="translate(${x},${y})"><rect x="-80" y="-30" width="160" height="60" rx="8" fill="${c}" stroke="${OL}" stroke-width="4"/><path d="M-80,10 H80" stroke="#ffffff88" stroke-width="5"/></g>`;
const jacket = (c, x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M-70,-40 L70,-40 L84,40 L-84,40 Z" fill="${c}" stroke="${OL}" stroke-width="4"/>` + [-20, 0, 20].map(d => `<path d="M-76,${d} H76" stroke="#00000022" stroke-width="5"/>`).join('') + `</g>`;
const SUIT_IN = `<g>${jacket('#2F3A4E', 0, -300)}${jacket('#6B7F5A', -10, -230, -4)}${jacket('#8C5A3C', 6, -160, 3)}${foldSuit('#E5408A', 0, -95)}${foldSuit('#F2C14E', 0, -40)}</g>`;

// ================= S1 airport arrivals: Mahi's giant suitcase on the scale — "23 KG ⚠️" =================
addScene(0, 'c3', {
  svg: airportBG('s1') + `<g transform="translate(700,${FLOOR})">${luggageScaleSVG('s1sc')}</g>` + `<g id="s1sw"><g transform="translate(0,0)">${suitcaseSVG('s1s', '#D94F4F', 280)}</g></g>` +
    stand('s1m', MA.home, 280, feet(.8), .8) + EMO('s1e', 470, 640, '😬', 70),
  html: `<div class="title" style="top:440px;font-size:50px" data-t="-1">Canada se cousin… 23 kg mein<br><span class="g">6 FUNCTIONS?!</span> ✈️</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    const k = P(t, .3, .8, E.out); tf($('s1sw'), lerp(480, 610, k), FLOOR, 1);
    scaleSet('s1sc', k < 1 ? 0 : lerp(0, 23, P(t, 1.1, .8)));
    tf($('s1sc'), t > 1.9 ? Math.sin(t * 40) * 3 : 0, 0, 1);
    life('s1m', t, { mouth: t > 1.9 ? 'worry' : 'smile', brows: t > 1.9 ? 'worry' : 'up', look: [.8, .2], tilt: 0, R: [9, -14], L: CLASP, hL: 'open', seed: 4 });
    popIn('s1e', t, 2.1);
  }
});

// ================= S2 home: the suitcase opens — two suits, lots of jackets 😂 — "Didi, 6 functions hain! 😭" =================
addScene('c3', 'c5', {
  svg: homeBG('s2h', { noShelf: true, noClock: true }) + `<g transform="translate(720,${FLOOR + 10}) scale(1.25)">${suitcaseSVG('s2s', '#D94F4F', 280)}</g>` + stand('s2m', MA.home, 260, feet(.8), .8) + EMO('s2e', 900, 520, '🧥😂', 70),
  html: BUB(420, 360, 'c3', 'Didi, <b>23 kg</b> ka limit tha…', 40, 'c4-0.05') + BUB(420, 360, 'c4', 'aur <b>6 functions</b> hain! 😭', 42),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  init() { $('s2s-in').innerHTML = SUIT_IN; },
  upd(t) {
    const k = P(t, T('c3') + .3, .6, E.out); op($('s2s-in'), k > 0 ? 1 : 0); tf($('s2s-lid'), 0, 0, lerp(1, .08, k), 0, -140, 0, 1);
    life('s2m', t, { mouth: talkMouth(t, t < T('c5') - .2), brows: 'worry', look: [.6, 0], tilt: t > T('c4') ? 6 : 0, R: [100, -40], hR: 'open', L: t > T('c4') ? [40, -178] : CLASP, hL: 'open', seed: 4 });
    popIn('s2e', t, T('c3') + 1);
  }
});

// ================= S3 six function icons pop: Mehendi 💚 · Haldi 💛 · Sangeet 💃 · Shaadi ❤️ · Reception ✨ · Pagphera 🌸 =================
const ICOL = ['#BFE3C8', '#FFE7A0', '#BFD9F2', '#F6B3B0', '#DCD3F5', '#F9C9DB'];
addScene('c5', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s3r', 540, 900, .14, C.goldTan) +
    FX.map(([k, , lb], i) => { const x = 220 + (i % 3) * 320, y = 640 + (i / 3 | 0) * 380; const [name, e] = lb.split(' ');
      return `<g transform="translate(${x},${y})"><g id="s3i${i}" opacity="0"><circle r="140" fill="${ICOL[i]}" stroke="${OL}" stroke-width="${OW}"/><g transform="translate(0,-30)">${lehengaHangerSVG('', MAHI_N_LEH[i], .32)}</g>` +
        `<text y="104" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${name} ${e}</text></g></g>`; }).join(''),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1420,
  upd(t) { tf($('s3r'), 540, 900, 1, t * 6); for (let i = 0; i < 6; i++) popIn(`s3i${i}`, t, (i < 3 ? T('c5') : T('c6')) + (i % 3) * .55); }
});

// ================= S4 Mahi thinks: Canada snow ❄️ + a lehenga ❌ — "Wahan pehnegi KAHAN? 🤷‍♀️" =================
addScene('c7', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF6"/>` + rosettes('s4r', 540, 900, .14, '#AFC3E0') + bust('s4m', MA.home, 330, FLOOR + 220, 1.0) +
    `<g transform="translate(660,700)"><g id="s4th" opacity="0">${thoughtCloudSVG(620, 400)}<text x="-150" y="40" font-size="110" text-anchor="middle">❄️</text><text x="-10" y="-40" font-size="60" text-anchor="middle">🏔️</text>` +
    `<g transform="translate(140,40)">${lehengaHangerSVG('', MAHI_N_LEH[3], .42)}</g><g id="s4x" opacity="0"><path d="M60,-80 L220,140 M220,-80 L60,140" stroke="${C.red}" stroke-width="22" stroke-linecap="round"/></g></g></g>`,
  html: LBL('c7', 'Wahan pehnegi <span class="hl">KAHAN?</span> 🤷‍♀️', 'c8-0.05') + LBL('c8', 'Khareedna bhi <span class="hl">bekaar</span> ❌'),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1400,
  upd(t) {
    tf($('s4r'), 540, 900, 1, t * 6); popIn('s4th', t, T('c7') + .2); op($('s4x'), P(t, T('c8') + .1, .2));
    life('s4m', t, { pivot: 0, mouth: 'worry', brows: 'worry', look: [.7, -.6], tilt: 6, R: THINK, hR: 'open', L: CLASP, hL: 'open', seed: 4 });
  }
});

// ================= S5 Dhwani: "Tension mat le… yahin RENT kar lete hain 😌" =================
addScene('c9', 'c11', {
  svg: homeBG('s5h', { noShelf: true }) + stand('s5m', MA.home, 300, feet(.8), .8) + stand('s5d', DH, 760, feet(.82), .82),
  html: BUB(700, 360, 'c9', '<b>Tension</b> mat le… 😌', 42, 'c10-0.05') + BUB(680, 360, 'c10', 'Yahin <b>RENT</b> kar lete hain 😌', 42),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    life('s5d', t, { mouth: talkMouth(t, t < T('c11') - .2), brows: 'up', look: [-.8, 0], tilt: -4, R: CLASP, L: [100, -60], hL: 'open', hR: 'open', seed: 6 });
    life('s5m', t, { mouth: t > T('c10') + .5 ? 'grin' : 'worry', brows: t > T('c10') + .5 ? 'up' : 'worry', look: [.8, 0], tilt: 0, R: t > T('c10') + .5 ? [150, -40] : CLASP, hR: 'thumb', L: CLASP, hL: 'open', seed: 4 });
  }
});

// ================= S6 one phone ("? ? ?"): 6 cards "Rent ✓" → one trial day: three booths open on Mahi's looks =================
const BX0 = 60, BX1 = 1020, BTOP = 560;
addScene('c11', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EE"/>` + rosettes('s6r', 540, 900, .14, '#EFB0CB') + trialRoomBG('s6t') +
    [0, 3, 4].map((f, i) => stand(`s6b${i}`, MA[FX[f][0]], BX0 + 160 + i * 320, feet(.66), .66)).join('') + boothRowSVG('s6bt', 3, BX0, BX1, BTOP, FLOOR + 30, '#F2B8CF') +
    `<g id="s6app"><rect width="${W}" height="${H}" fill="#FBE3EE"/>` + rosettes('s6r2', 540, 900, .14, '#EFB0CB') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s6p', 0, 0, 560, 1000, STACK('s6s'))}</g></g>` +
    sparks([[200, 520], [540, 500], [880, 520]], 'c13+1.2'),
  html: LBL('c11', 'Dono ne saath <span class="hl">6 looks</span> 📲', 'c13-0.05') + LBL('c13', '📅 <span class="hl">Ek din</span> trial · sab FIX ✅'),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1380,
  upd(t) {
    const app = t < T('c13'); op($('s6app'), app ? 1 : 0); tf($('s6r2'), 540, 900, 1, t * 6);
    for (let i = 0; i < 6; i++) { const a = P(t, T('c11') + .3 + i * .28, .25, E.back); op($(`s6s-k${i}`), a > 0 ? 1 : 0); tf($(`s6s-k${i}`), 0, 0, lerp(.4, 1, a)); }
    for (let i = 0; i < 3; i++) { boothOpen('s6bt', 3, BX0, BX1, i, P(t, T('c13') + .3 + i * .45, .5));
      life(`s6b${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2 + i) * 4, R: [150, -40], hR: 'thumb', L: [9, -14], seed: 4 + i }); }
  }
});

// ================= S7 "Ghar mein koi NRI shaadi ke liye aata hai? 👇" — comments =================
addScene('c14', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF6"/>` + rosettes('s7r', 540, 900, .14, '#AFC3E0') + bust('s7d', DH, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s7c', ['Haan, har saal ✈️', 'USA wale 🇺🇸', 'UK wale 🇬🇧', 'Australia wale 🦘'])}</g>`,
  html: LBL('c14', 'Ghar mein koi <span class="hl">NRI</span><br>shaadi ke liye aata hai? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c14') + .5, .55, -60, 1100);
    life('s7d', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 6 });
  }
});

// ================= S8 the collage: Mahi in all six looks — relatives: "Canada wali toh FULL DESI ban gayi! 😍" =================
const TILE = (i, x, y) => `<clipPath id="s8cp${i}"><rect x="${x - 160}" y="${y - 170}" width="320" height="340" rx="22"/></clipPath>` +
  `<g id="s8t${i}" opacity="0"><rect x="${x - 160}" y="${y - 170}" width="320" height="340" rx="22" fill="${ICOL[i]}"/><g clip-path="url(#s8cp${i})">${bust(`s8m${i}`, MA[FX[i][0]], x, y + 230, .62)}</g>` +
  `<rect x="${x - 160}" y="${y - 170}" width="320" height="340" rx="22" fill="none" stroke="${OL}" stroke-width="${OW}"/><rect x="${x - 110}" y="${y + 120}" width="220" height="44" rx="22" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
  `<text x="${x}" y="${y + 152}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">${FX[i][2]}</text></g>`;
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s8r', 540, 900, .14, C.goldTan) + [...Array(6)].map((_, i) => TILE(i, 200 + (i % 3) * 340, 600 + (i / 3 | 0) * 380)).join('') +
    EMO('s8e', 900, 1230, '😍', 80),
  html: BUB(540, 330, 'c17', 'Canada wali toh <b>FULL DESI</b> ban gayi! 😍', 38),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1380,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6);
    for (let i = 0; i < 6; i++) { const at = T('c16') + i * .3; const a = P(t, at, .3, E.back); op($(`s8t${i}`), a > 0 ? 1 : 0);
      life(`s8m${i}`, t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2 + i) * 5, R: i % 2 ? [150, -40] : CLASP, hR: 'thumb', L: CLASP, hL: 'open', seed: 4 + i }); }
    popIn('s8e', t, T('c17') + .4);
  }
});

// ================= S9 airport departures: Mahi lifts the suitcase easily — "15 KG ✅" — "6 looks · Luggage ZERO 😎" =================
addScene('c18', 'c21', {
  svg: airportBG('s9', { departures: true }) + `<g transform="translate(700,${FLOOR})">${luggageScaleSVG('s9sc')}</g>` + `<g id="s9sw">${suitcaseSVG('s9s', '#D94F4F', 280)}</g>` +
    stand('s9m', MA.home, 300, feet(.8), .8) + EMO('s9e', 130, 600, '😎', 80),
  html: LBL('c18', 'Jaate time <span class="hl">airport</span> pe… ✈️', 'c19-0.05', 440) + LBL('c19', 'Suitcase phir bhi <span class="hl">HALKA</span> 🪶', 'c20-0.05', 440) +
    `<div class="title" style="top:440px;font-size:58px" data-t="c20">6 looks · Luggage <span class="g">ZERO</span> 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    const lift = P(t, T('c18') + .3, .5, E.out), drop = P(t, T('c19') + .1, .5, E.out);
    tf($('s9sw'), lerp(460, 610, drop), FLOOR - Math.sin(Math.min(1, lift + drop) * Math.PI) * 120 * (drop < 1 ? 1 : 0), 1);
    scaleSet('s9sc', drop < 1 ? 0 : lerp(0, 15, P(t, T('c19') + .6, .6)));
    life('s9m', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: -4, R: drop < 1 ? [100, -60] : [150, -40], hR: drop < 1 ? 'open' : 'thumb', L: CLASP, hL: 'open', seed: 4 });
    popIn('s9e', t, T('c20') + .3);
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c21', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10p', 0, 0, 560, 1000, STACK('s10s'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c21+0.9') + flash('s10fl'),
  html: LBL('c21', 'Woh <span class="hl">app</span>? 🤔', 'c21+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c21+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 6; i++) op($(`s10s-k${i}`), 1); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10s-real'), P(t, T('c21') + .9, .3));
    const f = t - T('c21') - .9; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Mahi (reception look) and Dhwani (full body); comment box types OUTFIT; logo =================
addScene('c22', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EE"/>` + rosettes('s11r', 540, 900, .16, '#EFB0CB') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11m', MA.reception, 360, feet(.8), .8) + stand('s11d', DH, 740, feet(.8), .8) + sparks([[130, 640], [950, 640]], 'c22+0.2') +
    `<g transform="translate(540,470)"><g data-t="c22+0.4" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>`,
  html: LBL('c22', 'Har function ka look, <span class="hl">bina luggage</span> ✈️', 'c23-0.05', 320, 38) + LBL('c23', 'Comment <span class="hl">OUTFIT</span> 👇', '', 320) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11m', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c23') + .6, R: WAVE(t, T('c22')), hR: 'open', L: [9, -14], seed: 4 });
    life('s11d', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 6 });
    commentType('s11cb', t, T('c23'), 'OUTFIT', 700, 7);
  }
});

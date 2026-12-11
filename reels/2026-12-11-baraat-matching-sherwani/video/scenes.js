// ===== Dulhe ne bola: "Baraat mein sab MATCHING sherwani!" 😩 (male voice, MEN) =====
// Groom Aman (AMAN_B) orders matching peach sherwanis; his squad (BARAAT_SQUAD: Rohit, Harsh, Dev, Kunal, Parth) panics,
// Rohit finds a peach shade for everyone on "ek app" ("? ? ?" until the reveal), one group trial, a matching baraat entry.
// No amounts (brand); "Same shade ✓" (stock note). New: baraatRoadBG, dholSVG, sherwaniSizeScreen.
const SQ = BARAAT_SQUAD, [YA, HA, DE, KU, PA] = SQ;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const SIZES = id => sherwaniSizeScreen(id, PEACH_SH_B);
const room = id => homeBG(id, { noShelf: true, noClock: true });

// ================= S1 the group chat: the groom's order — "Dulhe ka ORDER aaya 😩" =================
addScene(0, 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#F7E1C6"/>` + rosettes('s1r', 540, 900, .14, '#EBC8A2') +
    `<g transform="translate(540,930) scale(.86)">${phoneSVG('s1ph', 0, 0, 560, 1000, groupChatScreen('Aman ki Baraat 🐎', 'Aman, Rohit, Harsh, Dev, Kunal, Parth', [
      { who: 'Aman 🤵', col: '#C0262D', lines: ['Baraat mein sab', 'MATCHING peach', 'sherwani mein! 😤'], at: 'c1+0.2' },
      { who: 'Aman 🤵', col: '#C0262D', lines: ['No excuses. 🚫'], at: 'c3' },
      { typing: true, at: 'c3+0.5' }]))}</g>`,
  html: LBL('-1', 'Dulhe ka <span class="hl">ORDER</span> aaya 😩', '', 320, 48),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1340,
  upd(t) { tf($('s1r'), 540, 900, 1, t * 6); }
});

// ================= S2 five boxes, all five friends shocked — "Group mein HADKAMP 🚨" =================
const BOX = [[30, 560], [380, 560], [730, 560], [205, 960], [555, 960]];
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#2A1A14"/>` + BOX.map(([x, y], i) => `<clipPath id="s2c${i}"><rect x="${x}" y="${y}" width="320" height="380" rx="24"/></clipPath>` +
    `<rect x="${x}" y="${y}" width="320" height="380" rx="24" fill="${['#F7C548', '#8FD3E8', '#F49AB8', '#9ED9C4', '#C9B8EC'][i]}"/>` +
    `<g clip-path="url(#s2c${i})">${bust(`s2b${i}`, SQ[i].home, x + 160, y + 400, .55)}</g>` +
    `<rect x="${x}" y="${y}" width="320" height="380" rx="24" fill="none" stroke="${OL}" stroke-width="6"/>` +
    `<text x="${x + 160}" y="${y + 360}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">${SQ[i].name}</text>`).join('') +
    EMO('s2e1', 160, 1440, '🚨', 90) + EMO('s2e2', 920, 1440, '🚨', 90),
  html: `<div class="pill" style="left:540px;top:400px;font-size:50px;background:#C0262D;color:#fff" data-t="c4">Group mein <b>HADKAMP</b> 🚨</div>`,
  noWm: true, cam: [1.04, 1], fy: 900, capY: 1420,
  upd(t) {
    SQ.forEach((s, i) => life(`s2b${i}`, t, { pivot: 0, mouth: 'shock', brows: 'worry', look: [0, 0], tilt: Math.sin(t * 9 + i) * 4, L: [40, -178], R: [40, -178], hL: 'open', hR: 'open', seed: i }));
    popIn('s2e1', t, T('c4') + .2, 1 + .08 * Math.sin(t * 12)); popIn('s2e2', t, T('c4') + .3, 1 + .08 * Math.sin(t * 12 + 1));
  }
});

// ================= S3–S5 the excuses: Harsh (empty wallet), Dev (laptop), tall Kunal (a sherwani too small) =================
addScene('c5', 'c6', {
  svg: room('s3') + bust('s3h', HA.home, 420, FLOOR + 200, 1.05) + `<g transform="translate(790,1080)"><g id="s3w">${walletSVG('s3wl')}</g></g>`,
  html: LBL('c5', '<span class="hl">Harsh</span> 💸', '', 320, 44) + BUB(540, 470, 'c5+0.3', 'Budget nahi bhai 😩', 44),
  noWm: true, cam: [1, 1.05], fy: 840, capY: 1420,
  upd(t) {
    popIn('s3w', t, T('c5') + .1); walletMoth('s3wl', t, T('c5') + .6);
    life('s3h', t, { pivot: 0, mouth: talkMouth(t, t < T('c6') - .3), brows: 'worry', look: [.6, .2], tilt: 5, R: [130, -100], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});
addScene('c6', 'c7', {
  svg: room('s4') + bust('s4d', DE.home, 400, FLOOR + 200, 1.05) + `<g transform="translate(780,1260)"><g id="s4l">${laptopSVG(1.2)}</g></g>` + EMO('s4e', 800, 760, '⏰', 90),
  html: LBL('c6', '<span class="hl">Dev</span> 💻', '', 320, 44) + BUB(540, 470, 'c6+0.3', 'Time nahi hai 😓', 44),
  noWm: true, cam: [1, 1.05], fy: 840, capY: 1420,
  upd(t) {
    popIn('s4e', t, T('c6') + .4, 1 + .06 * Math.sin(t * 10));
    life('s4d', t, { pivot: 0, mouth: talkMouth(t, t < T('c7') - .3), brows: 'worry', look: [.7, .4], tilt: -4, R: [140, -40], hR: 'open', L: [140, -40], hL: 'open', seed: 2 });
  }
});
const KU_SMALL = Object.assign({}, KU.peach, { sleeveTo: .4, pants: { c: '#3A4A66', d: '#2C3950', hem: 120 } });
addScene('c7', 'c8', {
  svg: room('s5') + `<path d="M120,${FLOOR - 1020} H960" stroke="${C.woodDark}" stroke-width="10" stroke-dasharray="20 14" opacity=".5"/>` +
    stand('s5k', KU_SMALL, 540, feet(.86), .86) + EMO('s5e', 820, 640, '🙈', 90),
  html: LBL('c7', '<span class="hl">Kunal</span> 📏', '', 320, 44) + BUB(540, 1310, 'c7+0.3', 'Mera <b>size</b> kahin nahi milta 🙈', 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1420,
  upd(t) {
    popIn('s5e', t, T('c7') + .6);
    life('s5k', t, { mouth: 'shy', brows: 'worry', look: [-.4, .3], tilt: 4, L: [150, -40], R: [150, -40], hL: 'open', hR: 'open', seed: 4 });
  }
});

// ================= S6 calculator: "5 sherwani × 1 din = 😱" =================
addScene('c8', 'c10', {
  svg: room('s6') + `<g transform="translate(540,960) scale(1.5)">${calculatorSVG('s6c', '5 × 1 din')}</g>` + EMO('s6e', 840, 700, '😱', 100),
  html: LBL('c8', '<span class="hl">5 sherwani</span> khareedo? 🤔', 'c9-0.05', 320, 44) + LBL('c9', 'Woh bhi <span class="hl">1 din</span> ke liye? 😱', '', 320, 44),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) { const s = $('s6c-scr'); if (s) s.textContent = t > T('c9') + .3 ? '= 😱' : '5 × 1 din'; popIn('s6e', t, T('c9') + .3); }
});

// ================= S7 Rohit opens his phone ("? ? ?") — "Plan B 😎" =================
addScene('c10', 'c11', {
  svg: room('s7') + bust('s7y', YA.home, 420, FLOOR + 200, 1.05) +
    `<g id="s7p"><g transform="scale(.3)">${phoneSVG('s7ph', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader())}</g></g>` + EMO('s7e', 800, 700, '😎', 90),
  html: LBL('c10', '<span class="hl">Plan B</span> 😎', '', 320, 50),
  noWm: true, cam: [1, 1.06], fy: 840, capY: 1420,
  upd(t) {
    const K = life('s7y', t, { pivot: 0, mouth: 'smirk', brows: 'up', look: [.7, .2], tilt: -4, R: [120, -120], hR: 'fist', L: CLASP, hL: 'open', seed: 0 });
    atHand('s7p', 's7y', K.hr, 40, -60, 0, 1); popIn('s7e', t, T('c10') + .5);
  }
});

// ================= S8 the app: 👔 Men → 🎨 Peach → a card per size · "Same shade ✓" =================
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3D6"/>` + rosettes('s8r', 540, 900, .14, '#F2C2A8') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s8ph', 0, 0, 560, 1000, SIZES('s8s'))}</g>`,
  html: LBL('c11', '👔 Men → 🎨 <span class="hl">Peach</span>', 'c12-0.05', 320, 44) + LBL('c12', 'Sabke size mein · <span class="hl">Same shade</span> ✓', '', 320, 40),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1340,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6);
    op($('s8s-f0'), P(t, T('c11') + .2, .2)); op($('s8s-f1'), P(t, T('c11') + 1.0, .2));
    for (let k = 0; k < 5; k++) op($(`s8s-k${k}`), P(t, T('c12') + k * .25, .2));
    op($('s8s-same'), P(t, T('c12') + 1.6, .25));
  }
});

// ================= S9 one group trial: 5 booths open together, all in peach 😎 =================
const BX0 = 40, BX1 = 1040, BTOP = 560;
addScene('c13', 'c15', {
  svg: room('s9') + SQ.map((s, i) => stand(`s9b${i}`, s.peach, BX0 + 100 + i * 200, feet(.5 * s.sc), .5 * s.sc)).join('') +
    boothRowSVG('s9bt', 5, BX0, BX1, BTOP, FLOOR + 30, '#F2C2A8') + sparks([[200, 520], [540, 500], [880, 520]], 'c14+0.4'),
  html: LBL('c13', '📅 Group <span class="hl">trial</span> ✓', 'c14-0.05', 320, 46) + LBL('c14', 'Ek hi din · sab <span class="hl">PEACH</span> 😎', '', 320, 44),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    for (let i = 0; i < 5; i++) boothOpen('s9bt', 5, BX0, BX1, i, P(t, T('c14'), .6));
    SQ.forEach((s, i) => life(`s9b${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: i }));
  }
});

// ================= S10 "Squad mein sabse zyada natak kaun? 👇" — comments float up =================
addScene('c15', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3D6"/>` + rosettes('s10r', 540, 900, .14, '#F2C2A8') + bust('s10y', YA.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s10c', ['Main 😂', 'Woh jo budget nahi bolta 🙄', 'Dulha 🤵', 'Kunal 🙈'])}</g>`,
  html: LBL('c15', 'Squad mein sabse zyada<br><span class="hl">natak</span> kaun? 👇', '', 320, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); commentChips('s10c', 4, t, T('c15') + .3, .55, -60, 1100);
    life('s10y', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 0 });
  }
});

// ================= S11 the baraat: the five walk in matching peach, a dhol — "Squad ENTRY 😎" → "MATCHING ✨" =================
const XS = [150, 335, 540, 745, 930];
addScene('c17', 'c19', {
  svg: baraatRoadBG('s11') + SQ.map((s, i) => `<g id="s11w${i}">${stand(`s11b${i}`, s.peach, XS[i], feet(.6 * s.sc), .6 * s.sc)}</g>`).join('') +
    `<g transform="translate(110,${FLOOR - 120})"><g id="s11d">${dholSVG()}</g></g>` + EMO('s11n', 110, FLOOR - 300, '🥁', 80) + sparks([[200, 760], [540, 700], [880, 760]], 'c18'),
  html: LBL('c17', 'Squad <span class="hl">ENTRY</span> 😎', 'c18-0.05', 320, 48) + LBL('c18', 'All <span class="hl">MATCHING</span> ✨', '', 320, 50),
  noWm: true, cam: [1.08, 1], fy: 900, capY: 1420,
  init() { op($('s11n'), 1); },
  upd(t) {
    const k = P(t, T('c17'), 1.6, E.out);
    SQ.forEach((s, i) => { tf($(`s11w${i}`), 0, lerp(80, 0, k) + Math.abs(Math.sin(t * 6 + i)) * -8, 1);
      life(`s11b${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], L: [150, -150 + Math.sin(t * 8 + i) * 14], R: [150, -150 - Math.sin(t * 8 + i) * 14], hL: 'open', hR: 'open', seed: i }); });
    tf($('s11d'), 0, Math.abs(Math.sin(t * 8)) * -10, 1);
  }
});

// ================= S12 Aman on the ghodi, mock-angry — "Tum log mujhse zyada HANDSOME lag rahe ho! 😤😂" =================
addScene('c19', 'c21', {
  svg: baraatRoadBG('s12') + `<g transform="translate(250,${FLOOR})"><g id="s12g">${ghodiSVG()}</g></g>` + bust('s12a', AMAN_B.groom, 680, FLOOR + 200, 1.05) + EMO('s12e', 900, 700, '😤', 90),
  html: LBL('c19', '<span class="hl">Dulha</span> 🤵🐎', 'c20-0.05', 320, 46) + BUB(540, 330, 'c20', 'Tum log mujhse zyada<br><b>HANDSOME</b> lag rahe ho! 😤😂', 38),
  noWm: true, cam: [1, 1.05], fy: 840, capY: 1420,
  upd(t) {
    tf($('s12g'), 0, Math.sin(t * 3) * 4, 1);
    life('s12a', t, { pivot: 0, mouth: t > T('c20') ? talkMouth(t, t < T('c21') - .3) : 'frown', brows: 'worry', look: [-.6, 0], tilt: 6, L: [9, -14], R: [150, -150], hR: 'point', seed: 5 });
    popIn('s12e', t, T('c20') + .2);
  }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c21', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13ph', 0, 0, 560, 1000, SIZES('s13s'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c21+0.9') + flash('s13fl'),
  html: LBL('c21', 'Woh <span class="hl">app</span>? 🤔', 'c21+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c21+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { ['f0', 'f1', 'k0', 'k1', 'k2', 'k3', 'k4', 'same'].forEach(k => op($(`s13s-${k}`), 1)); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6); op($('s13s-real'), P(t, T('c21') + .9, .3));
    const f = t - T('c21') - .9; op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Aman (groom) with the squad in peach, full body; comment box types SQUAD; logo =================
const EX = [130, 300, 780, 950];
addScene('c22', 9999, {
  svg: baraatRoadBG('s14') + [YA, HA, DE, KU].map((s, i) => stand(`s14b${i}`, s.peach, EX[i], feet(.55 * s.sc), .55 * s.sc)).join('') +
    stand('s14a', AMAN_B.groom, 540, feet(.66), .66) + sparks([[540, 700]], 'c22+0.2') +
    `<g transform="translate(540,470)"><g data-t="c22+0.5" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c22', 'Squad ke liye <span class="hl">matching</span> outfit? 🤵🤵🤵', 'c23-0.05', 330, 38) + LBL('c23', 'Comment <span class="hl">SQUAD</span> 👇', '', 330) +
    `<img id="s14wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380,
  init() { $('s14wm').src = SEAL(); },
  upd(t) {
    life('s14a', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c23'), L: WAVE(t, T('c22')), hL: 'open', R: [150, -40], hR: 'thumb', seed: 5 });
    [0, 1, 2, 3].forEach(i => life(`s14b${i}`, t, { mouth: 'grin', brows: 'up', look: [i < 2 ? .4 : -.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: i }));
    commentType('s14cb', t, T('c23') + .1, 'SQUAD', 700, 7);
  }
});

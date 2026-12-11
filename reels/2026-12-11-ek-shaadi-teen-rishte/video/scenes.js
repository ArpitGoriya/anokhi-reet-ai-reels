// ===== Ek shaadi attend ki… aur 3 RISHTE aa gaye 😳 (female voice) =====
// Hetvi (HETVI_R .home / .leh) narrates; her Mummy (MUMMY_R) gets the calls; three aunties (AUNTIES_R) at the wedding.
// A "RISHTE" scoreboard (counterBadgeSVG) sits top right: 1 → 2 → 3, then "4?" when Mummy wants a fourth.
// No amounts anywhere (brand). App = "ek app" / "? ? ?" until the reveal. New: ringPhoneSVG / ringPhone.
const HT = HETVI_R, MM = MUMMY_R, AU = AUNTIES_R, MMB = Object.assign({}, MUMMY_R, { drape: null });
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const RING = (id, x, y, sc = 1) => `<g transform="translate(${x},${y})">${ringPhoneSVG(id, sc)}</g>`;
// the RISHTE scoreboard, always top right; steps = [[time, n, emoji], …]
const BADGE = (sid, at = '-1') => `<g transform="translate(880,600) scale(.78)"><g data-t="${at}" data-k="pop"><g id="${sid}w">${counterBadgeSVG(sid, 'RISHTE')}</g></g></g>`;
function badge(sid, t, steps) {
  let cur = steps[0], last = -9; steps.forEach(s => { if (t >= s[0]) { cur = s; last = s[0]; } });
  counterSet(sid, cur[1], cur[2]); const k = t - last; tf($(`${sid}w`), 0, 0, k >= 0 && k < .35 ? 1 + .25 * Math.sin(k / .35 * Math.PI) : 1);
}
const PICK = [{ c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, YELLOW_LEH_R, { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, { c: C.lehenga, d: C.lehengaDark, dupatta: '#E8C25E' }];

// ================= S1 Mummy with a ringing phone; a 2nd and 3rd pop in — "1 shaadi… 3 RISHTE 😳" =================
addScene(0, 'c3', {
  svg: homeBG('s1h', { noShelf: true, noClock: true }) + bust('s1m', MMB, 400, FLOOR + 200, 1.1) +
    RING('s1r0', 640, 860, 1) + RING('s1r1', 180, 760, .8) + RING('s1r2', 760, 1100, .8) + BADGE('s1b'),
  html: `<div class="title" style="top:380px;font-size:62px" data-t="-1">1 shaadi… <span class="g">3 RISHTE</span> 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    ringPhone('s1r0', t, .2, 9); ringPhone('s1r1', t, T('c2'), 9); ringPhone('s1r2', t, T('c2') + .7, 9);
    badge('s1b', t, [[0, 1, '📞'], [T('c2'), 2, '📞'], [T('c2') + .7, 3, '😳']]);
    life('s1m', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 4) * 4, L: [150, -150], R: [150, -150], hL: 'open', hR: 'open', seed: 6 });
  }
});

// ================= S2 Hetvi grinning — "Mummy ka sawaal sunke hans padoge 😂" =================
addScene('c3', 'c4', {
  svg: homeBG('s2h') + bust('s2a', HT.home, 540, FLOOR + 200, 1.15),
  html: LBL('c3', 'Mummy ka <span class="hl">sawaal</span> sunke hans padoge 😂', '', 340, 40),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1330,
  upd(t) { life('s2a', t, { pivot: 0, mouth: talkMouth(t, t < T('c4') - .2), brows: 'up', wink: t > T('c4') - .6, look: [0, 0], tilt: -6, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 }); }
});

// ================= S3 Hetvi at home, budget worry — "Budget nahi tha 😅" =================
addScene('c4', 'c5', {
  svg: homeBG('s3h') + bust('s3a', HT.home, 540, FLOOR + 200, 1.15) + EMO('s3e', 820, 700, '💸', 90),
  html: LBL('c4', '<span class="hl">Budget</span> nahi tha 😅'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1380,
  upd(t) {
    life('s3a', t, { pivot: 0, mouth: 'worry', brows: 'worry', look: [.5, -.3], tilt: 6, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    popIn('s3e', t, T('c4') + .3); if (t > T('c4') + .3) tf($('s3e'), 0, -((t - T('c4')) * 60 % 120), 1);
  }
});

// ================= S4 the app ("? ? ?"): yellow lehenga picked → Booked ✓ — "PEELA lehenga · Rent ✓ 💛" =================
addScene('c5', 'c6', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3C4"/>` + rosettes('s4r', 540, 900, .14, '#F2C94C') + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s4ph', 0, 0, 560, 1000, arPickScreen('s4a', { mystery: true, chips: ['🎉 Shaadi', 'Lehenga', 'Size'], pick: 1, looks: PICK }))}</g>`,
  html: LBL('c5', 'Ek <span class="hl">app</span> pe… 📲', 'c5+1.3') + LBL('c5+1.3', '<span class="hl">Peela</span> lehenga · Rent ✓ 💛'),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  upd(t) {
    tf($('s4r'), 540, 900, 1, t * 6);
    chipOnAR('s4a', 0, P(t, T('c5') + .2, .15)); [0, 1, 2, 3].forEach(i => op($(`s4a-r${i}`), P(t, T('c5') + .5, .2)));
    op($('s4a-sel'), P(t, T('c5') + 1.2, .2)); op($('s4a-bk'), P(t, T('c5') + 2.0, .25));
  }
});

// ================= S5 wedding: Hetvi's entry in yellow; aunties turn and whisper 👀 — "Sab DEKHTE reh gaye 👀" =================
addScene('c6', 'c7', {
  svg: weddingThemeBG('s5', 'marigold') + stand('s5a0', AU[0], 120, feet(.66), .66) + stand('s5a1', AU[1], 965, feet(.66), .66) +
    `<g id="s5hw">${stand('s5h', HT.leh, 0, 0, .8)}</g>` + stand('s5a2', AU[2], 770, feet(.6), .6) +
    sparks([[380, 640], [700, 620], [540, 1000]], 'c6+0.5') + EMO('s5e0', 120, 560, '👀', 70) + EMO('s5e1', 965, 560, '👀', 70) + EMO('s5e2', 770, 640, '😍', 64),
  html: LBL('c6', 'Sab <span class="hl">DEKHTE</span> reh gaye 👀'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1380,
  upd(t) {
    const w = P(t, T('c6'), 1.0, E.out); tf($('s5hw'), lerp(330, 445, w), feet(.8) - (w < 1 ? Math.abs(Math.sin(t * 9)) * 6 : 0), 1);
    life('s5h', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, L: [9, -14], R: [9, -14], hL: 'open', hR: 'open', seed: 1 });
    [0, 1, 2].forEach(i => {
      const at = T('c6') + .3 + i * .35, turned = t > at;
      life(`s5a${i}`, t, { mouth: turned ? (i === 2 ? 'grin' : 'o') : 'smile', brows: 'up', look: [turned ? (i === 0 ? .9 : -.9) : (i === 0 ? -.9 : .9), 0], tilt: turned ? (i === 0 ? 6 : -6) : 0, L: CLASP, R: turned && i < 2 ? [40, -178] : CLASP, hL: 'open', hR: 'open', seed: i + 4 });
      popIn(`s5e${i}`, t, at + .2);
    });
  }
});

// ================= S6 next morning: Mummy with tea, the phone rings — "Wo PEELE lehenge wali aapki beti hai? 😍" · 📞 2 · 📞 3 =================
addScene('c7', 'c11', {
  svg: homeBG('s6h', { noShelf: true, noClock: true }) + stand('s6m', MM, 320, feet(.84), .84) + `<g id="s6tc">${teaCupSVG(true)}</g>` +
    RING('s6r0', 560, 720, .9) + RING('s6r1', 840, 920, .8) + RING('s6r2', 640, 1080, .8) + BADGE('s6b', 'c8'),
  html: LBL('c7', 'Agle din subah… ☕', 'c8-0.05') + BUB(620, 350, 'c8', 'Wo <b>PEELE lehenge</b> wali<br>aapki beti hai? 😍', 38, 'c9-0.05') + BUB(620, 350, 'c9', 'Hamare <b>BETE</b> ke liye… 🤵', 40, 'c10-0.05') +
    LBL('c10', 'Phir <span class="hl">doosra</span>… phir <span class="hl">teesra</span>! 📞📞📞'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    ringPhone('s6r0', t, T('c7') + .8, 1.6); ringPhone('s6r1', t, T('c10'), 1.4); ringPhone('s6r2', t, T('c10') + .8, 1.4);
    badge('s6b', t, [[0, 1, '📞'], [T('c10'), 2, '📞'], [T('c10') + .8, 3, '😳']]);
    const call = t > T('c8');
    const A = life('s6m', t, { mouth: call ? (t < T('c10') ? 'o' : 'grin') : 'smile', brows: 'up', look: [call ? .3 : .8, call ? -.2 : 0], tilt: call ? -6 : 0, L: call ? [40, -178] : [9, -14], R: [100, -60], hL: 'open', hR: 'fist', seed: 6 });
    const p = toScene('s6m', A.hr); tf($('s6tc'), p[0] + 6, p[1] + 16, .8);
  }
});

// ================= S7 Mummy so happy she dances; a trophy 🏆 — "Jaise AWARD jeet liya 🏆" =================
addScene('c11', 'c13', {
  svg: homeBG('s7h', { noShelf: true, noClock: true }) + `<g id="s7mw">${stand('s7m', MM, 0, 0, .86)}</g>` + EMO('s7t', 820, 760, '🏆', 150) + sparks([[700, 620], [940, 640], [820, 980]], 'c12+0.3') + BADGE('s7b'),
  html: LBL('c11', 'Mummy itni <span class="hl">KHUSH</span> 😍', 'c12-0.05') + LBL('c12', 'Jaise <span class="hl">AWARD</span> jeet liya 🏆'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    badge('s7b', t, [[0, 3, '😳']]);
    tf($('s7mw'), 420 + Math.sin(t * 5) * 30, feet(.86) - Math.abs(Math.sin(t * 5)) * 16, 1);
    life('s7m', t, { mouth: 'grin', brows: 'up', closed: Math.sin(t * 5) > .6, look: [0, 0], tilt: Math.sin(t * 5) * 8, L: [150, -150], R: [150, -150], hL: 'open', hR: 'open', seed: 6 });
    popIn('s7t', t, T('c12') + .1, 1 + .06 * Math.sin(t * 6));
  }
});

// ================= S8 "Kisi shaadi ke baad aisa hua hai? 👇" — comments float up =================
addScene('c13', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3C4"/>` + rosettes('s8r', 540, 900, .14, '#F2C94C') + bust('s8a', HT.home, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s8c', ['Haan 😂', 'Mummy ki friends ne poocha 🙈', 'Abhi tak nahi 😭', 'Mujhe bhi chahiye 😍'])}</g>`,
  html: LBL('c13', 'Kisi shaadi ke baad<br><span class="hl">aisa hua</span> hai? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c13') + .3, .55, -60, 1100);
    life('s8a', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S9 Mummy: "Ye lehenga KITNE ka tha? 🤔" — Hetvi: "Mummy… RENT pe tha 😌" =================
addScene('c15', 'c17', {
  svg: homeBG('s9h', { noShelf: true }) + stand('s9m', MM, 300, feet(.76), .76) + stand('s9a', HT.home, 780, feet(.76), .76),
  html: BUB(380, 340, 'c15', 'Ye lehenga <b>KITNE</b> ka tha? 🤔', 40, 'c16-0.05') + BUB(700, 340, 'c16', 'Mummy… <b>RENT</b> pe tha 😌', 42),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1330,
  upd(t) {
    const ask = t > T('c15') && t < T('c16'), ans = t > T('c16');
    life('s9m', t, { mouth: ask ? talkMouth(t, true) : (ans ? 'o' : 'smile'), brows: ans ? 'up' : 'worry', look: [.8, 0], tilt: ask ? 5 : 0, R: ask ? [100, -60] : [9, -14], hR: 'open', L: CLASP, hL: 'open', seed: 6 });
    life('s9a', t, { mouth: ans ? talkMouth(t, t < T('c17') - .3) : 'smile', brows: 'up', look: [-.8, 0], tilt: ans ? -5 : 0, L: CLASP, R: ans ? [100, -60] : [9, -14], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S10 Mummy thinks one second 🤔⏱️… then points: "Agli shaadi mein bhi RENT karna… 4th RISHTA chahiye 😂" =================
addScene('c17', 'c20', {
  svg: homeBG('s10h', { noClock: true }) + bust('s10m', MMB, 460, FLOOR + 200, 1.1) + EMO('s10q', 220, 700, '🤔', 100) + EMO('s10c', 760, 720, '⏱️', 100) + BADGE('s10b'),
  html: LBL('c17', 'Mummy ne <span class="hl">ek second</span> socha… 🤔', 'c18-0.05') + BUB(460, 380, 'c18', 'Agli shaadi mein bhi <b>RENT</b> karna! ☝️', 40, 'c19-0.05') +
    `<div class="title" style="top:380px;font-size:64px" data-t="c19">Mujhe <span class="g">4th RISHTA</span><br>chahiye 😂</div>`,
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1380,
  upd(t) {
    const think = t < T('c18'), go = t > T('c18');
    badge('s10b', t, [[0, 3, '😳'], [T('c19'), '4?', '🙏']]);
    popIn('s10q', t, T('c17') + .1); op($('s10q'), think && t > T('c17') + .1 ? 1 : 0);
    popIn('s10c', t, T('c17') + .3); op($('s10c'), think && t > T('c17') + .3 ? 1 : 0);
    life('s10m', t, { pivot: 0, mouth: go ? talkMouth(t, t < T('c20') - .2) : 'flat', brows: go ? 'sure' : 'worry', look: think ? [.5, -.6] : [0, 0], tilt: think ? 8 : -4, R: go ? IDEA : [40, -178], hR: go ? 'point' : 'open', L: CLASP, hL: 'open', seed: 6 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c20', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11ph', 0, 0, 560, 1000, arPickScreen('s11a', { mystery: true, chips: ['🎉 Shaadi', 'Lehenga', 'Size'], pick: 1, looks: PICK }))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c20+0.9') + flash('s11fl'),
  html: LBL('c20', 'Woh <span class="hl">app</span>? 🤔', 'c20+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c20+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { chipOnAR('s11a', 0, 1); [0, 1, 2, 3].forEach(i => op($(`s11a-r${i}`), 1)); op($('s11a-sel'), 1); op($('s11a-bk'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c20') + .9, .3));
    const f = t - T('c20') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Hetvi in yellow and Mummy (full body); comment box types LEHENGA; logo =================
addScene('c21', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3C4"/>` + rosettes('s12r', 540, 900, .16, '#F2C94C') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12h', HT.leh, 360, feet(.8), .8) + stand('s12m', MM, 740, feet(.8), .8) +
    sparks([[130, 640], [950, 640]], 'c21+0.2') + `<g transform="translate(540,470)"><g data-t="c21+0.4" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c21', 'Aisa <span class="hl">lehenga</span> chahiye? 💛', 'c22-0.05', 320) + LBL('c22', 'Comment <span class="hl">LEHENGA</span> 👇', '', 320) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12h', t, { mouth: 'grin', brows: 'up', look: [0, 0], L: WAVE(t, T('c21')), hL: 'open', R: [9, -14], seed: 1 });
    life('s12m', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c22') + .6, R: [150, -40], hR: 'thumb', L: CLASP, hL: 'open', seed: 6 });
    commentType('s12cb', t, T('c22'), 'LEHENGA', 700, 8);
  }
});

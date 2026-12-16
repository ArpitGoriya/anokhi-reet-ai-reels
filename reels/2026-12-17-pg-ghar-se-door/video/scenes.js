// ===== Ghar se 300 km door PG mein… aur shaadi ka invite aaya 😩 (female voice) =====
// Riddhi (RIDDHI_P .office / .teal) narrates; roommate Tanvi (TANVI_P); bride Shruti (SHRUTI_P); Mummy on a video call
// from Rajkot (MUMMY_P, in her kitchen). Full bodies in every scene (Mummy too, inside the call card).
// App = "ek app" / "? ? ?"; the name only at the reveal. No amounts.
const RD = RIDDHI_P;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = id => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="#BFE3F2"/></g>`;
const PICK = id => arPickScreen(id, { mystery: true, chips: ['📍 Ahmedabad', '🎉 Shaadi', 'Lehenga'], pick: 0, looks: [TEAL_P, { c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, { c: '#7C5CC4', d: '#5E43A0', dupatta: '#C9BEF0' }, { c: '#F6A98E', d: '#E08A6F', dupatta: '#F8D8C8' }] });
const HALL = id => weddingThemeBG(id, 'marigold') + fairyLightsSVG(300);
// Mummy's side of the call: her kitchen, Mummy full body (ids `${id}m`)
const CALL = (id, w = 500, h = 780) => videoCallSVG(id, w, h, 'Mummy ❤️', kitchenBG(id + 'k') + stand(id + 'm', MUMMY_P, 540, feet(.9), .9), { sub: 'Rajkot · Video call' });

// ================= S1 the PG room: Riddhi with the invite; "Rajkot 🏠 —— 300 km —— Ahmedabad 🏢" =================
addScene(0, 'c3', {
  svg: pgRoomBG('s1') + stand('s1a', RD.office, 560, feet(.72), .72) + `<g id="s1iv"><g transform="scale(.42)">${inviteCardSVG()}</g></g>` +
    `<g transform="translate(540,470) scale(.86)"><g id="s1map" opacity="0">${mapLineSVG('Rajkot 🏠', 'Ahmedabad 🏢', '300 km')}</g></g>`,
  html: `<div class="title" style="top:330px;font-size:46px" data-t="-1">Ghar se <span class="g">300 KM</span> door…<br>aur <span class="g">SHAADI</span> ka invite 😩</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    popIn('s1map', t, .4);
    const A = life('s1a', t, { mouth: t > T('c2') ? 'o' : 'flat', brows: t > T('c2') ? 'up' : 'worry', look: [.5, .3], R: [110, -120], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s1iv', 's1a', A.hr, 30, -20, 0, 1);
  }
});

// ================= S2 the invite: "Shruti weds Karan 💍 · Parso" + calendar "2 din 📅" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s2r', 540, 900, .14, '#F2B6C4') + stand('s2a', RD.office, 210, feet(.68), .68) +
    `<g transform="translate(560,860) scale(.6)">${phoneSVG('s2ph', 0, 0, 560, 1000, inviteScreen('Shruti', 'Karan'))}</g>` +
    `<g transform="translate(880,760) scale(.7)"><g id="s2cal" opacity="0">${calendarSVG('s2c', 'PARSO', '2 din')}</g></g>`,
  html: LBL('c3', 'Shaadi <span class="hl">PARSO</span> 😱', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); popIn('s2cal', t, T('c3') + .3); life('s2a', t, { mouth: 'shock', brows: 'up', look: [.8, 0], R: [20, -175], hR: 'open', L: [20, -175], hL: 'open', seed: 3 }); }
});

// ================= S3 the tiny PG cupboard: office kurtis, 2 jeans, 1 plain suit — "Bas ITNA hi 🥲" =================
addScene('c4', 'c5', {
  svg: pgRoomBG('s3') + almirahSVG('s3al', 330, FLOOR, 1.05) + stand('s3a', RD.office, 790, feet(.76), .76) + EMO('s3e', 790, 520, '🥲', 80),
  html: LBL('c4', 'Bas <span class="hl">ITNA</span> hi 🥲', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() {
    $('s3al-inside').innerHTML = [['#E2A93B', '#C48C24'], ['#7FA7C9', '#5F87A9'], ['#E39AAE', '#C47A8E'], ['#EDE4D3', '#CFC3AD']].map(([a, b], i) => `<g transform="translate(${-105 + i * 70},-470)">${kurtaHangerSVG(a, .62, b)}</g>`).join('') +
      `<g transform="translate(-60,-110)">${jeansFoldSVG()}</g><g transform="translate(60,-110)">${jeansFoldSVG('#2F4565')}</g>`;
  },
  upd(t) {
    const k = P(t, T('c4') + .2, .45); tf($('s3al-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('s3al-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    popIn('s3e', t, T('c4') + 1.6); life('s3a', t, { mouth: 'worry', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: [100, -100], hL: 'open', seed: 3 });
  }
});

// ================= S4 a thought cloud: the almari at home in Rajkot, full of lehengas — "Saare lehenge GHAR pe 🏠" =================
const HOME_L = [{ c: C.pink, d: C.pinkDark, b: C.gold, dupatta: '#F4B9C8' }, { c: '#7C5CC4', d: '#5E43A0', b: C.gold, dupatta: '#C9BEF0' }, { c: C.red, d: C.redDark, b: C.gold, dupatta: '#F2A08F' }, { c: C.emerald, d: C.emeraldDark, b: C.gold, dupatta: '#A6D3B0' }];
addScene('c5', 'c6', {
  svg: pgRoomBG('s4') + stand('s4a', RD.office, 250, feet(.74), .74) +
    `<g transform="translate(700,700)"><g data-t="c5+0.1" data-k="pop">${thoughtCloudSVG(620, 520)}<text y="-190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Rajkot 🏠</text>` +
    `<g transform="translate(0,230) scale(.62)">${almirahSVG('s4al', 0, 0, 1)}</g></g></g>`,
  html: LBL('c5', 'Saare lehenge <span class="hl">GHAR</span> pe 🏠', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { $('s4al-inside').innerHTML = HOME_L.map((lk, i) => `<g transform="translate(${-105 + i * 70},-470)">${lehengaHangerSVG('', lk, .4)}</g>`).join(''); tf($('s4al-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s4al-dR'), 0, 0, .13, 0, 150, 0, 1); },
  upd(t) { life('s4a', t, { mouth: 'worry', brows: 'worry', look: [.7, -.4], tilt: 6, R: [110, -100], hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S5 video call with Mummy: "Courier karwa deti hoon 📦" — "Courier: 4 din 🚚" vs "Shaadi: 2 din 💍" =================
addScene('c6', 'c9', {
  svg: pgRoomBG('s5') + stand('s5a', RD.office, 230, feet(.74), .74) + `<g id="s5ph">${MINIPHONE('s5m')}</g>` + `<g transform="translate(730,820)">${CALL('s5c')}</g>` + EMO('s5e', 230, 520, '😩', 76),
  html: BUB(730, 330, 'c6+0.6', 'Courier karwa deti hoon 📦', 38, 'c7-0.05') + LBL('c7', 'Courier: <span class="hl">4 din</span> 🚚', '', 330, 44) + LBL('c8', 'Shaadi: <span class="hl">2 din</span> 💍', '', 420, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const A = life('s5a', t, { mouth: t > T('c8') ? 'worry' : talkMouth(t, t < T('c6') + .6), brows: t > T('c7') ? 'worry' : 'up', look: [.8, 0], R: [60, -165], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s5ph', 's5a', A.hr, 0, -20, 0, 1);
    life('s5cm', t, { mouth: t > T('c6') + .6 && t < T('c7') ? talkMouth(t, true) : 'smile', brows: 'up', look: [0, 0], R: [100, -100], hR: 'open', L: CLASP, hL: 'open', seed: 8 });
    popIn('s5e', t, T('c8') + .3);
  }
});

// ================= S6 the PG budget list — "PG rent · Tiffin · Metro · Naya lehenga? ❌" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF4"/>` + rosettes('s6r', 540, 900, .14, '#BFD3E0') + stand('s6a', RD.office, 250, feet(.74), .74) +
    `<g transform="translate(730,760) scale(1.35)"><g data-t="c9+0.1" data-k="pop">${todoListSVG('PG ka budget', ['PG rent 🏠 ✓', 'Tiffin 🍱 ✓', 'Metro 🚇 ✓', 'Naya lehenga? ❌'])}</g></g>`,
  html: LBL('c9', '<span class="hl">PG BUDGET</span> 😅', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); life('s6a', t, { mouth: 'flat', brows: 'worry', look: [.8, 0], tilt: -5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S7 Tanvi looks up from her laptop — "Ek app dekh! Yahin AHMEDABAD mein 📲" =================
addScene('c10', 'c11', {
  svg: pgRoomBG('s7') + deskSVG(820, FLOOR - 250, 300) + `<g transform="translate(820,${FLOOR - 250})">${laptopSVG(.9)}</g>` +
    stand('s7a', RD.office, 240, feet(.74), .74) + stand('s7t', TANVI_P, 600, feet(.76), .76),
  html: BUB(620, 330, 'c10+0.2', 'Ek <b>app</b> dekh! Yahin <b>AHMEDABAD</b> mein 📲', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    life('s7t', t, { mouth: talkMouth(t, t < T('c11') - .3), brows: 'up', look: [-.8, 0], R: [150, -40], hR: 'point', L: [100, -100], hL: 'open', seed: 6 });
    life('s7a', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S8 the phone ("? ? ?"): 📍 Ahmedabad → teal lehenga, "paas ki dukaan" → Booked ✓ =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF4"/>` + rosettes('s8r', 640, 900, .14, '#BFD3E0') + stand('s8a', RD.office, 170, feet(.62), .62) + `<g transform="translate(650,790) scale(.66)">${phoneSVG('s8ph', 0, 0, 560, 1000, PICK('s8p'))}</g>`,
  html: LBL('c11', '📍 Ahmedabad · <span class="hl">paas ki dukaan</span>', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    tf($('s8r'), 640, 900, 1, t * 6); chipOnAR('s8p', 0, P(t, T('c11') + .2, .15)); [0, 1, 2, 3].forEach(i => op($(`s8p-r${i}`), P(t, T('c11') + .6, .2)));
    op($('s8p-sel'), P(t, T('c11') + 2, .2)); op($('s8p-bk'), P(t, T('c11') + 3, .25));
    life('s8a', t, { mouth: 'grin', brows: 'up', look: [.7, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S9 the trial next day: Riddhi in teal at the mirror; Tanvi thumbs up — "Ekdum PERFECT ✅" =================
addScene('c12', 'c13', {
  svg: trialRoomBG('s9t') + stand('s9a', RD.teal, 380, feet(.82), .82) + stand('s9b', TANVI_P, 800, feet(.74), .74) + sparks([[200, 560], [560, 600], [560, 1000]], 'c12+0.3'),
  html: LBL('c12', '📅 Agle din <span class="hl">trial</span>', 'c12+1.2', 330, 44) + LBL('c12+1.2', 'Ekdum <span class="hl">PERFECT</span> ✅', '', 330, 46),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    life('s9a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin((t - T('c12')) * 6) * 8, R: [150, -150], hR: 'open', L: [150, -40], hL: 'open', seed: 3 });
    life('s9b', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 6 });
  }
});

// ================= S10 "Ghar se door rehte ho? Kapde kahan hain? 👇" — comments =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF4"/>` + rosettes('s10r', 540, 900, .14, '#BFD3E0') + stand('s10a', RD.office, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s10c', ['Ghar pe 😭', 'Courier ka wait 📦', 'Ab rent 😎', 'Mummy ke paas 🙈'])}</g>`,
  html: LBL('c13', 'Ghar se door? <span class="hl">Kapde kahan</span> hain? 👇', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); commentChips('s10c', 4, t, T('c13') + .3, .6, -60, 1100);
    life('s10a', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S11 the wedding: Shruti (bride) hugs Riddhi in teal; the phone rings 📹 =================
addScene('c14', 'c15', {
  svg: HALL('s11') + stand('s11a', RD.teal, 380, feet(.82), .82) + stand('s11b', SHRUTI_P, 720, feet(.82), .82) + `<g transform="translate(560,1040)">${heartBurstSVG('s11hb', 8)}</g>` +
    `<g id="s11ph">${MINIPHONE('s11m')}</g>` + EMO('s11e', 200, 560, '📹', 70),
  html: LBL('c14', 'Shaadi mein… <span class="hl">Mummy</span> ka video call 📹', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const ring = t > T('c14') + 1.1;
    const A = life('s11a', t, { mouth: ring ? 'o' : 'grin', brows: 'up', look: [ring ? -.5 : .8, 0], R: ring ? [60, -165] : [150, -40], hR: ring ? 'fist' : 'open', L: CLASP, hL: 'open', seed: 3 });
    atHand('s11ph', 's11a', A.hr, 0, -20, ring ? Math.sin(t * 40) * 8 : 0, 1); op($('s11ph'), ring ? 1 : 0);
    life('s11b', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: -5, R: CLASP, hR: 'open', L: [100, -100], hL: 'open', seed: 6 });
    heartBurst('s11hb', 8, t, T('c14') + .1); popIn('s11e', t, T('c14') + 1.1);
  }
});

// ================= S12 the call: Mummy squints — "Ye KAUNSA lehenga hai? Ghar pe toh nahi tha! 🤔" → "Mummy… ye AHMEDABAD ka hai 😎" =================
addScene('c15', 'c17', {
  svg: HALL('s12') + stand('s12a', RD.teal, 230, feet(.76), .76) + `<g id="s12ph">${MINIPHONE('s12m')}</g>` + `<g transform="translate(730,820)">${CALL('s12c')}</g>`,
  html: BUB(540, 330, 'c15+0.1', 'Ye <b>KAUNSA</b> lehenga hai? Ghar pe toh nahi tha! 🤔', 30, 'c16-0.05') + BUB(540, 330, 'c16+0.2', 'Mummy… ye <b>AHMEDABAD</b> ka hai 😎', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const me = t > T('c16');
    const A = life('s12a', t, { mouth: me ? (t < T('c17') - .3 ? talkMouth(t, true) : 'grin') : 'smile', brows: 'up', look: [.8, 0], closed: me && Math.sin(t * 5) > .7, tilt: me ? 6 : 0, R: [60, -165], hR: 'fist', L: me ? [150, -40] : CLASP, hL: 'open', seed: 3 });
    atHand('s12ph', 's12a', A.hr, 0, -20, 0, 1);
    life('s12cm', t, { mouth: me ? 'o' : talkMouth(t, t < T('c16') - .3), brows: me ? 'up' : 'worry', look: [0, 0], closed: !me && Math.sin(t * 3) > .3, tilt: me ? 0 : -6, R: me ? [20, -175] : [100, -100], hR: 'open', L: me ? [20, -175] : CLASP, hL: 'open', seed: 8 });
  }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13p', 0, 0, 560, 1000, PICK('s13a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.9') + flash('s13fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s13a-r${i}`), 1)); op($('s13a-sel'), 1); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6); op($('s13a-real'), P(t, T('c17') + .9, .3));
    const f = t - T('c17') - .9; op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Riddhi in teal and Tanvi (full body); comment box types LEHENGA; logo =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF4"/>` + rosettes('s14r', 540, 900, .16, '#BFD3E0') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s14a', RD.teal, 400, feet(.82), .82) + stand('s14b', TANVI_P, 760, feet(.76), .76) + sparks([[130, 640], [950, 640]], 'c18+0.2') +
    `<g transform="translate(540,470)"><g data-t="c18+0.3" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c18', 'Ghar se door bhi <span class="hl">perfect look</span> 📍', '', 320, 40) +
    `<img id="s14wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1240,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6);
    life('s14a', t, { mouth: 'grin', brows: 'up', look: [.2, 0], R: WAVE(t, T('c18')), hR: 'open', L: [9, -14], seed: 3 });
    life('s14b', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 6 });
    commentType('s14cb', t, T('c18') + 1.2, 'LEHENGA', 700, 7);
  }
});

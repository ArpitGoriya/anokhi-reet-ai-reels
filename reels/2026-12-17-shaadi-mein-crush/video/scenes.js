// ===== Shaadi mein mera CRUSH bhi aane wala tha… 😳 (female voice) =====
// Avni (AVNI_C .home / .rose) narrates; best friend Pooja (POOJA_C); crush Aarav (AARAV_C .college / .sherwani).
// Sweet and light (brief). Full bodies in every scene. App = "ek app" / "? ? ?"; the twist is "Wahi app?" "Wahi app!",
// the name only at the reveal. No amounts. "Insta" is only a word, no logo.
const AV = AVNI_C, PJ = POOJA_C, AR = AARAV_C;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = id => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="#BFE3F2"/></g>`;
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🎉 Shaadi', 'Lehenga', 'Size'], pick: 0, looks: [ROSE_C, { c: '#F6A98E', d: '#E08A6F', dupatta: '#F8D8C8' }, { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, { c: '#7C5CC4', d: '#5E43A0', dupatta: '#C9BEF0' }] });
const HALL = id => weddingThemeBG(id, 'pink') + fairyLightsSVG(300);
const HOME = id => homeBG(id, { noShelf: true, noClock: true });

// ================= S1 the bedroom: "Aarav bhi aa raha hai shaadi mein 😉" — Avni drops the phone, hands on cheeks 😳💗 =================
addScene(0, 'c2', {
  svg: girlsBedroomBG('s1') + stand('s1a', AV.home, 780, feet(.8), .8) + `<g id="s1ph">${MINIPHONE('s1m')}</g>` +
    `<g transform="translate(350,640) scale(.9)"><g id="s1n" opacity="0">${notifSVG('Cousin Riya', 'Aarav bhi aa raha hai 😉', 600)}</g></g>` + floatHeartsSVG('s1h', 6, 980, 980),
  html: `<div class="title" style="top:330px;font-size:46px" data-t="-1">Shaadi mein mera <span class="g">CRUSH</span><br>aane wala hai 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    const drop = t > 1.9;
    const A = life('s1a', t, { mouth: drop ? 'o' : 'smile', brows: 'up', look: drop ? [0, 0] : [-.2, .4], tilt: drop ? Math.sin(t * 4) * 5 : 0, R: drop ? [20, -175] : [70, -150], hR: drop ? 'open' : 'fist', L: drop ? [20, -175] : CLASP, hL: 'open', seed: 3 });
    if (!drop) atHand('s1ph', 's1a', A.hr, 0, -20, 0, 1); else { const k = P(t, 1.9, .4, E.in); tf($('s1ph'), lerp(toScene('s1a', A.hr)[0], 330, k), lerp(900, FLOOR - 160, k), 1, k * 80); }
    popIn('s1n', t, .5); if (drop) op($('s1n'), 1 - P(t, 2.2, .3)); floatHearts('s1h', 6, t, 2.1);
  }
});

// ================= S2 flashback: the college corridor — Avni peeks at Aarav over her books — "3 saal se bas DOOR se 🙈" =================
addScene('c2', 'c4', {
  svg: collegeCorridorBG('s2') + stand('s2a', AV.home, 230, feet(.7), .7) + `<g id="s2bk"><g transform="scale(.32)">${plainBookSVG(['NOTES'])}</g></g>` + `<g id="s2rw">${stand('s2r', AR.college, 0, feet(.78), .78)}</g>` + EMO('s2e', 360, 560, '🙈', 70),
  html: LBL('c2', '⏪ College · <span class="hl">Aarav</span>, senior 😍', 'c3-0.05', 330, 42) + LBL('c3', '3 saal se bas <span class="hl">DOOR</span> se 🙈', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const A = life('s2a', t, { mouth: 'smile', brows: 'up', look: [.8, 0], tilt: 6, R: [90, -110], hR: 'open', L: [90, -110], hL: 'open', seed: 3 }); atHand('s2bk', 's2a', A.hr, -20, 10, -10, 1);
    tf($('s2rw'), lerp(1000, 800, P(t, T('c2'), 3)), 0); life('s2r', t, { mouth: 'smile', brows: 'up', look: [.4, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 6 });
    popIn('s2e', t, T('c3') + .3);
  }
});

// ================= S3 the almari: old outfits tagged "Insta pe daala ✓" "Usne dekha ✓" — Avni 😩 =================
const OLD = [{ c: C.pink, d: C.pinkDark, b: C.gold, dupatta: '#F4B9C8' }, { c: '#F6A98E', d: '#E08A6F', b: C.gold, dupatta: '#F8D8C8' }, { c: C.emerald, d: C.emeraldDark, b: C.gold, dupatta: '#A6D3B0' }];
addScene('c4', 'c6', {
  svg: HOME('s3h') + almirahSVG('s3al', 360, FLOOR, 1.15) + stand('s3a', AV.home, 820, feet(.72), .72) +
    `<g transform="translate(360,${FLOOR - 230})"><g id="s3t0" opacity="0">${tagPillSVG('Insta pe daala ✓', '#F7D3DE')}</g></g><g transform="translate(360,${FLOOR - 160})"><g id="s3t1" opacity="0">${tagPillSVG('Usne dekha ✓', '#FFF2DF')}</g></g>` + EMO('s3e', 820, 520, '😩', 80),
  html: LBL('c4', 'Sab <span class="hl">PURANE</span> outfits 😩', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { $('s3al-inside').innerHTML = OLD.map((lk, i) => `<g transform="translate(${-95 + i * 95},-470)">${lehengaHangerSVG('', lk, .44)}</g>`).join(''); },
  upd(t) {
    const k = P(t, T('c4') + .2, .45); tf($('s3al-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('s3al-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    popIn('s3t0', t, T('c5') + .1); popIn('s3t1', t, T('c5') + .7); popIn('s3e', t, T('c5') + 1);
    life('s3a', t, { mouth: t > T('c5') ? 'worry' : 'flat', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: [100, -100], hL: 'open', seed: 3 });
  }
});

// ================= S4 Pooja bounces in — "Ye mauka DOBARA nahi milega! 😤" → "Kuch aisa pehen ki wo dekhta reh jaaye 💅" =================
addScene('c6', 'c8', {
  svg: girlsBedroomBG('s4') + stand('s4a', AV.home, 330, feet(.78), .78) + `<g id="s4pw">${stand('s4p', PJ, 0, feet(.8), .8)}</g>`,
  html: BUB(700, 330, 'c6+0.3', 'Ye mauka <b>DOBARA</b> nahi milega! 😤', 38, 'c7-0.05') + BUB(620, 330, 'c7', 'Kuch aisa pehen ki wo <b>dekhta reh jaaye</b> 💅', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const inK = P(t, T('c6'), .45, E.out); tf($('s4pw'), lerp(1300, 760, inK), -Math.abs(Math.sin(t * 7)) * 18 * (t < T('c7') ? 1 : .3));
    life('s4p', t, { mouth: talkMouth(t, true), brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 3) * 5, L: [150, -150], hL: 'open', R: [150, -40], hR: 'point', seed: 6 });
    life('s4a', t, { mouth: 'o', brows: 'up', look: [.7, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S5 the calculator — "Naya? Budget ❌" — Avni sighs =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s5r', 540, 900, .14, '#F2B6C4') + `<g transform="translate(740,780) scale(1.1)"><g id="s5c" opacity="0">${calculatorSVG('s5k', '❌')}</g></g>` + stand('s5a', AV.home, 260, feet(.74), .74),
  html: LBL('c8', 'Naya khareedna? <span class="hl">Budget</span> nahi 😮‍💨', '', 330, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); popIn('s5c', t, T('c8') + .1); life('s5a', t, { mouth: 'flat', brows: 'worry', closed: t > T('c8') + 1, look: [.6, 0], tilt: -5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S6 Pooja's phone ("? ? ?"): the dusty-rose lehenga → 📅 trial =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s6r', 640, 900, .14, '#F2B6C4') + stand('s6p', PJ, 170, feet(.62), .62) + `<g transform="translate(650,860) scale(.76)">${phoneSVG('s6ph', 0, 0, 560, 1000, PICK('s6a'))}</g>`,
  html: LBL('c9', 'Ek <span class="hl">app</span>… <span class="hl">dusty rose</span> lehenga 💗', '', 330, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    tf($('s6r'), 640, 900, 1, t * 6); chipOnAR('s6a', 0, P(t, T('c9') + .2, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c9') + .5, .2)));
    op($('s6a-sel'), P(t, T('c9') + 1.4, .2)); op($('s6a-bk'), P(t, T('c9') + 2.3, .25));
    life('s6p', t, { mouth: 'grin', brows: 'up', look: [.7, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 6 });
  }
});

// ================= S7 the trial: Avni twirls in dusty rose at the mirror; Pooja screams — "YAHI! Bas YAHI! 😍" =================
addScene('c10', 'c11', {
  svg: trialRoomBG('s7t') + stand('s7a', AV.rose, 380, feet(.82), .82) + stand('s7p', PJ, 800, feet(.76), .76) + sparks([[200, 560], [560, 600], [560, 1000]], 'c10+0.3'),
  html: LBL('c10', '📅 Trial ✓', 'c10+1.4', 330, 44) + BUB(780, 330, 'c10+1.4', '<b>YAHI!</b> Bas <b>YAHI!</b> 😍', 46),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    life('s7a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin((t - T('c10')) * 6) * 8, R: [150, -150], hR: 'open', L: [150, -40], hL: 'open', seed: 3 });
    const yell = t > T('c10') + 1.3;
    life('s7p', t, { mouth: yell ? 'shock' : 'o', brows: 'up', look: [-.7, 0], tilt: yell ? Math.sin(t * 9) * 5 : 0, R: yell ? [20, -175] : CLASP, hR: 'open', L: yell ? [20, -175] : CLASP, hL: 'open', seed: 6 });
  }
});

// ================= S8 "Shaadi mein kabhi crush aaya hai? 👇" — comments =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s8r', 540, 900, .14, '#F2B6C4') + stand('s8a', AV.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Haan 🙈', 'Har shaadi mein 😂', 'Abhi tak nahi 😭', 'Usi se shaadi hui 💍'])}</g>`,
  html: LBL('c11', 'Shaadi mein kabhi <span class="hl">crush</span> aaya hai? 👇', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c11') + .3, .55, -60, 1100);
    life('s8a', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S9 the wedding: Avni walks in under fairy lights; Aarav turns and freezes 💗 =================
addScene('c12', 'c13', {
  svg: HALL('s9') + `<g id="s9aw">${stand('s9a', AV.rose, 0, feet(.82), .82)}</g>` + stand('s9r', AR.sherwani, 800, feet(.84), .84) + floatHeartsSVG('s9h', 7, 800, 900) + sparks([[160, 600], [480, 560]], 'c12+0.3'),
  html: LBL('c12', '<span class="hl">Entry</span> 💗', 'c12+1.6', 330, 46) + LBL('c12+1.6', 'Aarav ne <span class="hl">mud ke</span> dekha 😳', '', 330, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const w = P(t, T('c12'), 1.6, E.out); tf($('s9aw'), lerp(-200, 340, w), -Math.abs(Math.sin(t * 6)) * 8 * (1 - w));
    life('s9a', t, { mouth: 'smile', brows: 'up', look: [.3, 0], R: CLASP, hR: 'open', L: [150, -40], hL: 'open', seed: 3 });
    const turn = t > T('c12') + 1.5;
    life('s9r', t, { mouth: turn ? 'o' : 'smile', brows: 'up', look: [turn ? -.9 : .6, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 6 });
    floatHearts('s9h', 7, t, T('c12') + 1.8);
  }
});

// ================= S10 Aarav walks up, a bit nervous — "Hi… tum AVNI ho na? College wali? 😊" =================
addScene('c13', 'c14', {
  svg: HALL('s10') + stand('s10a', AV.rose, 330, feet(.82), .82) + `<g id="s10rw">${stand('s10r', AR.sherwani, 0, feet(.84), .84)}</g>` + EMO('s10e', 180, 560, '😳', 70),
  html: BUB(700, 330, 'c13+0.6', 'Hi… tum <b>AVNI</b> ho na? College wali? 😊', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    tf($('s10rw'), lerp(900, 740, P(t, T('c13'), .8, E.out)), 0);
    life('s10r', t, { mouth: t > T('c13') + .6 ? talkMouth(t, t < T('c14') - .3) : 'smile', brows: 'up', look: [-.8, 0], tilt: -4, R: [40, -178], hR: 'open', L: [9, -14], seed: 6 });
    life('s10a', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 }); popIn('s10e', t, T('c13') + 1);
  }
});

// ================= S11 Avni, shy and honest — "Ye lehenga… RENT pe hai 🙈" =================
addScene('c14', 'c16', {
  svg: HALL('s11') + stand('s11a', AV.rose, 330, feet(.82), .82) + stand('s11r', AR.sherwani, 740, feet(.84), .84),
  html: LBL('c14', 'Baat <span class="hl">shuru</span> hui… 💬', 'c15-0.05', 330, 44) + BUB(360, 330, 'c15', 'Ye lehenga… <b>RENT</b> pe hai 🙈', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const say = t > T('c15');
    life('s11a', t, { mouth: say ? talkMouth(t, t < T('c16') - .3) : 'smile', brows: 'up', look: [.8, say ? .3 : 0], tilt: say ? 6 : 0, R: say ? [100, -100] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s11r', t, { mouth: say ? 'o' : 'grin', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: [9, -14], seed: 6 });
  }
});

// ================= S12 Aarav laughs, points at his sherwani — "Sach? Meri SHERWANI bhi 😂" → "Wahi app?!" / "Wahi app!" 🤝 =================
addScene('c16', 'c18', {
  svg: HALL('s12') + stand('s12a', AV.rose, 330, feet(.82), .82) + stand('s12r', AR.sherwani, 740, feet(.84), .84) + EMO('s12e', 540, 760, '🤝', 100),
  html: BUB(720, 330, 'c16', 'Sach? Meri <b>SHERWANI</b> bhi 😂', 38, 'c17-0.05') + BUB(330, 330, 'c17', '<b>Wahi app?!</b> 😳', 40) + BUB(760, 430, 'c17+0.6', '<b>Wahi app!</b> 😂', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const both = t > T('c17');
    life('s12r', t, { mouth: both ? 'grin' : talkMouth(t, true), brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 5) * 4, L: both ? [9, -14] : [100, -100], hL: 'point', R: both ? [150, -40] : CLASP, hR: 'open', seed: 6 });
    life('s12a', t, { mouth: both ? 'shock' : 'o', brows: 'up', look: [.8, 0], R: both ? [150, -40] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    popIn('s12e', t, T('c17') + 1);
  }
});

// ================= S13 both laughing, hearts — "Ab baat karne ka TOPIC mil gaya 💗😂" =================
addScene('c18', 'c19', {
  svg: HALL('s13') + stand('s13a', AV.rose, 360, feet(.82), .82) + stand('s13r', AR.sherwani, 720, feet(.84), .84) + `<g transform="translate(540,1120)">${heartBurstSVG('s13hb', 10)}</g>`,
  html: LBL('c18', 'Ab baat karne ka <span class="hl">TOPIC</span> mil gaya 💗😂', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    life('s13a', t, { mouth: 'grin', brows: 'up', look: [.7, 0], closed: Math.sin(t * 4) > .6, tilt: 5, R: CLASP, hR: 'open', L: [20, -175], hL: 'open', seed: 3 });
    life('s13r', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: -5, R: CLASP, hR: 'open', L: [9, -14], seed: 6 });
    heartBurst('s13hb', 10, t, T('c18') + .2);
  }
});

// ================= S14 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c19', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s14p', 0, 0, 560, 1000, PICK('s14a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c19+0.9') + flash('s14fl'),
  html: LBL('c19', 'Woh <span class="hl">app</span>? 🤔', 'c19+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c19+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s14a-r${i}`), 1)); op($('s14a-sel'), 1); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6); op($('s14a-real'), P(t, T('c19') + .9, .3));
    const f = t - T('c19') - .9; op($('s14fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S15 end card: Avni in dusty rose, Aarav in ivory, Pooja (full body); comment box types LOOK; logo =================
addScene('c20', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s15r', 540, 900, .16, '#F2B6C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s15p', PJ, 170, feet(.7), .7) + stand('s15a', AV.rose, 520, feet(.8), .8) + stand('s15r2', AR.sherwani, 860, feet(.8), .8) + sparks([[130, 640], [950, 640]], 'c20+0.2') +
    `<g transform="translate(540,470)"><g data-t="c20+0.3" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c20', 'Aisa <span class="hl">look</span> chahiye? 💗', '', 320, 42) +
    `<img id="s15wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s15r'), 540, 900, 1, t * 6);
    life('s15p', t, { mouth: 'grin', brows: 'up', look: [.5, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 6 });
    life('s15a', t, { mouth: 'grin', brows: 'up', look: [.2, 0], R: WAVE(t, T('c20')), hR: 'open', L: [9, -14], seed: 3 });
    life('s15r2', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 8 });
    commentType('s15cb', t, T('c20') + 1.2, 'LOOK', 700, 7);
  }
});

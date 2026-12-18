// ===== Do behnein… ek lehenga… aur shaadi EK hi din 😤 (female voice) =====
// Didi Isha (ISHA_DB) narrates; Ritu (RITU_DB), Mummy (MUMMY_DB). App = "? ? ?"; name at the reveal. Full bodies.
const IS = ISHA_DB, RT = RITU_DB, MM = MUMMY_DB;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
const LEH = id => `<g id="${id}">${lehengaHangerSVG('', RED_LEH_DB, .34)}</g>`;
const PICK = id => arPickScreen(id, { mystery: true, chips: ['💃 Lehenga', 'Peach', 'Designer'], pick: 0, looks: [PEACH_LEH_DB, { c: '#C0262D', d: '#97151B', dupatta: '#E8A07A' }, { c: '#2F8A4E', d: '#22693A', dupatta: '#F2C14E' }, { c: '#7C5CC4', d: '#6247A3', dupatta: '#E8C25E' }] });
// the tug-of-war: Isha (left) and Ritu (right) both hold the red lehenga between them; it jerks side to side
function tug(id, t, o = {}) {
  const j = Math.sin(t * 7) * 26;
  const A = life(id + 'i', t, { mouth: o.mi || 'big', brows: 'angry', look: [.8, 0], tilt: -4 + j / 10, R: [70, -40], hR: 'fist', L: [9, -14], seed: 3 });
  const B = life(id + 'r', t, { mouth: o.mr || 'big', brows: 'angry', look: [-.8, 0], tilt: 4 + j / 10, R: [9, -14], L: [70, -40], hL: 'fist', seed: 5 });
  const a = toScene(id + 'i', A.hr), b = toScene(id + 'r', B.hl);
  tf($(id + 'lh'), (a[0] + b[0]) / 2 + j, (a[1] + b[1]) / 2 - 40, 1, j / 4);
}

// ================= S1 hook: two sisters pulling one red lehenga =================
addScene(0, 'c2', {
  svg: HOME('s1') + stand('s1i', IS.home, 250, feet(.76), .76) + stand('s1r', RT.home, 830, feet(.74), .74) + LEH('s1lh'),
  html: `<div class="title" style="top:340px;font-size:56px" data-t="-1">2 behnein · 1 lehenga · <span class="g">EK</span> din 😤</div>` +
    BUB(270, 470, 0.6, '<b>MERA</b> hai! 😤', 38) + BUB(810, 470, 1.4, 'Maine <b>PEHLE</b> bola! 😤', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { tug('s1', t); }
});

// ================= S2 "Behen ko tag karoge 😂" =================
addScene('c2', 'c3', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s2r', 540, 900, .14, '#F2C3D2') + stand('s2i', IS.home, 340, feet(.8), .8) + stand('s2t', RT.home, 740, feet(.78), .78),
  html: LBL('c2', 'Behen ko <span class="hl">TAG</span> karoge 😂', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 6);
    life('s2i', t, { mouth: 'flat', brows: 'angry', look: [.8, 0], R: CLASP, hR: 'fist', L: CLASP, hL: 'fist', seed: 3 });
    life('s2t', t, { mouth: 'flat', brows: 'angry', look: [-.8, 0], R: CLASP, hR: 'fist', L: CLASP, hL: 'fist', seed: 5 });
  }
});

// ================= S3 the calendar: two weddings, same Saturday — "SAME din 😱" =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3E2"/>` + rosettes('s3r', 540, 900, .14, '#F1DDBF') + stand('s3i', IS.home, 150, feet(.64), .64) + stand('s3t', RT.home, 935, feet(.62), .62) +
    `<g transform="translate(540,760)">${dayPlanSVG('s3d', 'SATURDAY', ['💍 Isha ki friend', '💍 Ritu ki friend'], 520)}</g>`,
  html: LBL('c3+1.6', '<span class="hl">SAME</span> din 😱', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    tf($('s3r'), 540, 900, 1, t * 6); op($('s3d-r0'), P(t, T('c3') + .3, .2)); op($('s3d-r1'), P(t, T('c3') + 1.0, .2));
    life('s3i', t, { mouth: 'o', brows: 'up', look: [.8, -.3], R: [150, -120], hR: 'point', L: [9, -14], seed: 3 });
    life('s3t', t, { mouth: 'o', brows: 'up', look: [-.8, -.3], R: [9, -14], L: [150, -120], hL: 'point', seed: 5 });
  }
});

// ================= S4 both want Mummy's red lehenga; tug-of-war; Mummy steps in — "Bas karo DONO! 😩" =================
addScene('c4', 'c7', {
  svg: HOME('s4') + stand('s4i', IS.home, 250, feet(.76), .76) + stand('s4r', RT.home, 830, feet(.74), .74) + LEH('s4lh') +
    `<g id="s4mw">${stand('s4m', MM, 540, feet(.76), .76)}</g>` + EMO('s4h0', 250, 470, '💢', 56) + EMO('s4h1', 830, 470, '💢', 56),
  html: LBL('c4+0.3', 'Mummy wala <span class="hl">LAAL</span> lehenga ❤️', 'c5') + BUB(270, 470, 'c5', '<b>MERA</b> hai! 😤', 38, 'c6') + BUB(810, 470, 'c5+0.9', 'Maine <b>PEHLE</b> bola! 😤', 34, 'c6') +
    BUB(540, 340, 'c6+0.3', 'Bas karo <b>DONO</b>! 😩', 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    if (t < T('c5')) {
      const A = life('s4i', t, { mouth: 'grin', brows: 'up', look: [.8, -.2], R: [150, -120], hR: 'point', L: [9, -14], seed: 3 });
      life('s4r', t, { mouth: 'grin', brows: 'up', look: [-.8, -.2], R: [9, -14], L: [150, -120], hL: 'point', seed: 5 });
      tf($('s4lh'), 540, 640 + Math.sin(t * 2) * 8, 1);
    } else tug('s4', t);
    const my = lerp(500, 0, P(t, T('c6'), .5, E.out)); tf($('s4mw'), 0, my); op($('s4mw'), t > T('c6') ? 1 : 0);
    life('s4m', t, { mouth: 'big', brows: 'angry', look: [0, 0], R: [160, -150], hR: 'open', L: [160, -150], hL: 'open', seed: 9 });
    popIn('s4h0', t, T('c5') + .2); popIn('s4h1', t, T('c5') + .9);
  }
});

// ================= S5 Isha wins 🏆; Ritu quietly walks off to her room =================
addScene('c7', 'c9', {
  svg: HOME('s5') + peekDoorSVG(820, 'back') + `<g id="s5rw">${stand('s5r', RT.home, 0, feet(.74), .74)}</g>` + peekDoorSVG(820, 'front') +
    stand('s5i', IS.home, 330, feet(.78), .78) + LEH('s5lh') + EMO('s5w', 480, 420, '🏆', 70),
  html: LBL('c7+0.8', 'Main <span class="hl">JEET</span> gayi 🏆', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const A = life('s5i', t, { mouth: 'grin', brows: 'up', look: [0, -.2], tilt: Math.sin(t * 4) * 4, R: [170, -170], hR: 'fist', L: [160, -150], hL: 'open', seed: 3 });
    atHand('s5lh', 's5i', A.hr, 0, 60, 0); popIn('s5w', t, T('c7') + .8);
    const rx = lerp(640, 960, P(t, T('c8') + .2, 1.3, E.inOut)); tf($('s5rw'), rx, 0); op($('s5rw'), t < T('c9') - .3 ? 1 : 0);
    life('s5r', t, { mouth: 'flat', brows: 'worry', look: [.8, .4], tilt: 6, R: [9, -14], L: [9, -14], seed: 5 });
  }
});

// ================= S6 Isha alone, thought cloud "Bechari… 😏" =================
addScene('c9', 'c10', {
  svg: HOME('s6') + roomDoorSVG('s6dr', 780, FLOOR) + stand('s6i', IS.home, 380, feet(.8), .8) + LEH('s6lh') +
    `<g transform="translate(600,320)"><g id="s6tc" opacity="0">${thoughtCloudSVG(420, 170)}<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${OL}">Bechari… 😏</text></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    popIn('s6tc', t, T('c9') + .4);
    const A = life('s6i', t, { mouth: 'smirk', brows: 'up', look: [.8, -.1], tilt: -4, R: [110, -70], hR: 'fist', L: [9, -14], seed: 3 }); atHand('s6lh', 's6i', A.hr, 0, 60);
  }
});

// ================= S7 comments — "Behen se kapdon pe kitni ladai? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s7r', 540, 900, .14, '#F2C3D2') + stand('s7i', IS.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Roz 😂', 'Har shaadi 😤', 'Ab nahi 😎', 'Mummy judge 👩‍⚖️'])}</g>`,
  html: LBL('c10', 'Behen se kapdon pe kitni <span class="hl">LADAI</span>? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c10') + .3, .7, -60, 1100); life('s7i', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S8 the secret: Ritu in her room, phone "? ? ?" → peach-gold lehenga → Rent ✓ 🤫 =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E6F2"/>` + rosettes('s8r', 640, 900, .14, '#E3CCE1') + stand('s8t', RT.home, 190, feet(.66), .66) +
    `<g transform="translate(660,840) scale(.66)">${phoneSVG('s8ph', 0, 0, 560, 1000, PICK('s8a'))}</g>` + EMO('s8e', 190, 500, '🤫', 60),
  html: LBL('c11', 'Ritu ka <span class="hl">SECRET</span> 🤫', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s8r'), 640, 900, 1, t * 6); popIn('s8e', t, T('c11') + .2);
    chipOnAR('s8a', 0, P(t, T('c11') + .3, .15)); chipOnAR('s8a', 1, P(t, T('c11') + .7, .15)); [0, 1, 2, 3].forEach(i => op($(`s8a-r${i}`), P(t, T('c11') + .9, .2)));
    op($('s8a-sel'), P(t, T('c11') + 1.4, .2)); op($('s8a-bk'), P(t, T('c11') + 2.0, .25));
    life('s8t', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S9 next day: Ritu walks out in peach-gold; Isha (red lehenga) stunned; "Kahan se laayi?!"; Ritu's answer =================
addScene('c12', 'c15', {
  svg: HOME('s9') + peekDoorSVG(820, 'back') + `<g id="s9rw">${stand('s9r', RT.peach, 0, feet(.76), .76)}</g>` + peekDoorSVG(820, 'front') +
    stand('s9i', IS.red, 300, feet(.76), .76) + sparks([[560, 560], [900, 520], [980, 820]], 'c12+0.6') + EMO('s9e', 150, 450, '😳', 60),
  html: LBL('c12', 'Agle din… <span class="hl">ENTRY</span> ✨', 'c13') + BUB(540, 340, 'c13+0.6', 'Ye <b>KAHAN</b> se laayi?! 😱', 44, 'c14') +
    BUB(540, 330, 'c14+0.3', '<b>Rent</b> kiya, didi 😌 Lehenga tu rakh…<br>main har shaadi mein <b>NAYA</b> pehnungi 😎', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    const rx = lerp(930, 700, P(t, T('c12') + .2, 1.6, E.out)); tf($('s9rw'), rx, 0);
    const talk = t > T('c14') + .3;
    life('s9r', t, { mouth: talk ? talkMouth(t, t < T('c15') - .4) : 'smile', brows: 'up', look: [-.8, 0], tilt: talk ? Math.sin(t * 2) * 5 : 0,
      R: talk ? [170, -150] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    const ask = t > T('c13') + .6 && t < T('c14');
    life('s9i', t, { mouth: ask ? talkMouth(t, true) : 'shock', brows: 'up', look: [.8, 0], R: ask ? [150, -120] : [9, -14], hR: 'point', L: [9, -14], seed: 3 });
    popIn('s9e', t, T('c12') + 1.4);
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10p', 0, 0, 560, 1000, PICK('s10a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s10fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s10a-r${i}`), 1)); op($('s10a-sel'), 1); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10a-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Isha (red), Mummy, Ritu (peach); comment box types LEHENGA; logo =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s11r', 540, 900, .16, '#F2C3D2') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11i', IS.red, 260, feet(.7), .7) + stand('s11m', MM, 540, feet(.7), .7) + stand('s11t', RT.peach, 820, feet(.7), .7) + sparks([[110, 760], [970, 760]], 'c16+0.2') +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s11cb', 720)}</g></g>`,
  html: LBL('c16', 'Har shaadi <span class="hl">naya</span> lehenga 💃', '', 320, 44) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11i', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 3 });
    life('s11m', t, { mouth: 'smile', brows: 'up', look: [0, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    life('s11t', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: WAVE(t, T('c16')), hR: 'open', L: [9, -14], seed: 5 });
    commentType('s11cb', t, T('c16') + 1.0, 'LEHENGA', 720, 8);
  }
});

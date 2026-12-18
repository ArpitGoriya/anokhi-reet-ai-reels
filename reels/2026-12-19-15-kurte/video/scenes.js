// ===== Har shaadi mein naya kurta… ab mere paas 15 kurte hain 😅 (male voice) =====
// Narrator Nikhil (NIKHIL_KU, name never spoken); friends Harsh (HARSH_KU) and Dev (DEV_KU). App = "? ? ?"; name at the
// reveal. No amounts. Full bodies in every scene.
const NK = NIKHIL_KU, HK = HARSH_KU, DK = DEV_KU;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const KURTA_LOOK = { kurta: true, c: '#1F6F8B', d: '#165870' };
const LIST = id => listScreen(id, KURTA_LOOK, ['Teal Kurta', 'Size L']);
const flashKurta = (c, d) => dress(NIKHIL_KU_B, KU_KURTA(c, d));

// ================= S1 hook: Nikhil opens his wardrobe — a rainbow rail of 15 kurtas =================
addScene(0, 'c2', {
  svg: boysRoomBG('s1') + `<rect x="80" y="470" width="620" height="520" rx="12" fill="#5A3B22" stroke="${OL}" stroke-width="${OW}"/>` +
    `<g transform="translate(390,520)">${kurtaRowSVG('s1k', KURTA_RAINBOW, 560, .4)}</g>` + stand('s1n', NK.home, 850, feet(.76), .76) +
    TAG('s1c', 390, 1040, '👕 15 KURTE 😅'),
  html: `<div class="title" style="top:340px;font-size:60px" data-t="-1">Har shaadi naya <span class="g">KURTA</span>… ab 15 😅</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    swingHangers('s1k', t, 15, 5); popIn('s1c', t, 1.4);
    life('s1n', t, { mouth: t > 1.4 ? 'grin' : 'o', brows: 'up', look: [-.8, 0], tilt: -4, R: [9, -14], L: [150, -100], hL: 'open', seed: 3 });
  }
});

// ================= S2 three quick weddings, a new kurta each time =================
addScene('c2', 'c4', {
  svg: [['marigold', '#C0262D', '#97151B'], ['pink', '#3E9A5E', '#2E7A48'], ['blue', '#E3A72F', '#C68B1C']].map(([th, c, d], i) =>
    `<g id="s2w${i}" opacity="0">${weddingThemeBG(`s2b${i}`, th)}${stand(`s2n${i}`, flashKurta(c, d), 540, feet(.8), .8)}</g>`).join('') +
    TAG('s2t0', 540, 480, 'Dost ki 🤵') + TAG('s2t1', 540, 480, 'Cousin ki 👨‍👩‍👧') + TAG('s2t2', 540, 480, 'Office wale ki 💼'),
  html: LBL('c3', 'Har baar <span class="hl">NAYA</span> kurta 😅', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const a = T('c2'), i = t < a + 1.0 ? 0 : t < a + 2.0 ? 1 : 2;
    [0, 1, 2].forEach(j => { op($(`s2w${j}`), j === i ? 1 : 0); op($(`s2t${j}`), j === i && t < T('c3') ? 1 : 0); });
    life(`s2n${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 3, R: [150, -60], hR: 'thumb', L: [9, -14], seed: 3 });
  }
});

// ================= S3 a group photo on his phone — "Pichla wala sabne DEKH liya 📸" =================
addScene('c4', 'c5', {
  svg: boysRoomBG('s3') + stand('s3n', NK.home, 230, feet(.72), .72) +
    `<g transform="translate(680,820) scale(.62)">${phoneSVG('s3ph', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FBE7B8"/>` +
      `<rect x="-264" y="-484" width="528" height="90" fill="#22313F"/><text x="-230" y="-426" font-family="Inter" font-weight="900" font-size="34" fill="#fff">📸 Photos</text>` +
      bust('s3b0', flashKurta('#C0262D', '#97151B'), -150, 140, .7) + bust('s3b1', HK.home, 0, 160, .66) + bust('s3b2', DK.home, 150, 150, .66))}</g>` +
    EMO('s3e', 400, 470, '🙈', 60),
  html: LBL('c4+0.4', 'Pichla wala sabne <span class="hl">DEKH</span> liya 📸', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) { popIn('s3e', t, T('c4') + 1.2); life('s3n', t, { mouth: 'flat', brows: 'worry', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 }); }
});

// ================= S4 Harsh by the bean bag — "Bhai, tu toh KURTA SHOP khol le 😂" =================
addScene('c5', 'c6', {
  svg: boysRoomBG('s4') + stand('s4n', NK.home, 300, feet(.76), .76) + stand('s4h', HK.home, 700, feet(.76), .76),
  html: BUB(540, 340, 'c5+0.4', 'Bhai, tu toh <b>KURTA SHOP</b> khol le 😂', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s4h', t, { mouth: t > T('c5') + .4 ? talkMouth(t, t < T('c6') - .3) : 'grin', brows: 'up', look: [-.8, 0], tilt: 6, R: [9, -14], L: [150, -60], hL: 'point', seed: 4 });
    life('s4n', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S5 Nikhil laughs, then 💡 — thought cloud "Shop nahi… RENT 😎" =================
addScene('c6', 'c7', {
  svg: boysRoomBG('s5') + stand('s5n', NK.home, 540, feet(.8), .8) + EMO('s5i', 720, 520, '💡', 80) +
    `<g transform="translate(540,330)"><g id="s5tc" opacity="0">${thoughtCloudSVG(500, 190)}<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${OL}">Shop nahi… <tspan fill="${C.red}">RENT</tspan> 😎</text></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const idea = t > T('c6') + 1.6;
    popIn('s5i', t, T('c6') + 1.6); op($('s5i'), idea && t < T('c6') + 2.4 ? 1 : 0); popIn('s5tc', t, T('c6') + 2.2);
    life('s5n', t, { mouth: idea ? 'grin' : 'laugh', brows: 'up', look: [0, -.2], closed: !idea, tilt: idea ? 0 : Math.sin(t * 9) * 4, R: idea ? [150, -150] : CLASP, hR: idea ? 'point' : 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S6 keep 3, list 12 on the phone "? ? ?" =================
addScene('c7', 'c8', {
  svg: boysRoomBG('s6') + `<rect x="60" y="560" width="300" height="300" rx="12" fill="#5A3B22" stroke="${OL}" stroke-width="${OW}"/>` +
    `<g transform="translate(210,600)">${kurtaRowSVG('s6k', ['#1F6F8B', '#222428', '#C0262D'], 220, .4)}</g>` + TAG('s6t', 210, 900, '3 rakho 🖤') +
    `<g transform="translate(700,830) scale(.66)">${phoneSVG('s6ph', 0, 0, 560, 1000, LIST('s6l'))}</g>` + TAG('s6c', 700, 1180, '✅ 12 kurte list'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    popIn('s6t', t, T('c7') + .3); [0, 1, 2, 3].forEach(i => op($(`s6l-s${i}`), P(t, T('c7') + 1.2 + i * .4, .2))); op($('s6l-card'), P(t, T('c7') + 2.8, .3)); popIn('s6c', t, T('c7') + 3.0);
  }
});

// ================= S7 "Aur phir mazedaar cheez hui 😂" =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF6"/>` + rosettes('s7r', 540, 900, .14, '#C9DBEA') + stand('s7n', NK.home, 540, feet(.84), .84),
  html: LBL('c8', 'Aur phir <span class="hl">MAZEDAAR</span> cheez hui 😂', '', 340, 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); life('s7n', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: -6, R: [160, -150], hR: 'open', L: [160, -150], hL: 'open', seed: 3 }); }
});

// ================= S8 bookings from friends: Harsh walks in sheepishly, Dev peeks through the door — "Dost hi CUSTOMER 😂" =================
addScene('c9', 'c12', {
  svg: boysRoomBG('s8') + peekDoorSVG(820, 'back') + `<g id="s8dw">${stand('s8d', DK.home, 935, feet(.72), .72)}</g>` + peekDoorSVG(820, 'front') +
    stand('s8n', NK.home, 520, feet(.76), .76) + `<g id="s8hw">${stand('s8h', HK.home, 0, feet(.74), .74)}</g>` +
    `<g transform="translate(540,500)"><g id="s8b0" opacity="0">${toastSVG('🔔 Booking ✓ · Harsh', 460)}</g></g>` +
    `<g transform="translate(540,610)"><g id="s8b1" opacity="0">${toastSVG('🔔 Booking ✓ · Dev', 460)}</g></g>`,
  html: LBL('c11', 'Dost hi <span class="hl">CUSTOMER</span> 😂', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  upd(t) {
    popIn('s8b0', t, T('c9') + .5); popIn('s8b1', t, T('c10') + .2);
    const hx = lerp(-160, 210, P(t, T('c9') + .9, .8, E.out)); tf($('s8hw'), hx, 0);
    life('s8h', t, { mouth: 'grin', brows: 'worry', look: [.8, 0], tilt: 6, R: WAVE(t, T('c9') + 1.2), hR: 'open', L: [9, -14], seed: 4 });
    const dk = P(t, T('c10') + .4, .5, E.out); tf($('s8dw'), lerp(120, 0, dk), 0); op($('s8dw'), t > T('c10') + .3 ? 1 : 0);
    life('s8d', t, { mouth: 'grin', brows: 'worry', look: [-.8, 0], tilt: -8, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 6 });
    life('s8n', t, { mouth: t > T('c11') ? 'laugh' : 'o', brows: 'up', look: [t > T('c10') + .4 ? .8 : -.8, 0], closed: t > T('c11'), R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S9 comments — "Bhai log, kitne kurte 1 baar pehne? 👇" =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF6"/>` + rosettes('s9r', 540, 900, .14, '#C9DBEA') + stand('s9n', NK.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s9c', ['10+ 😅', 'Har shaadi ka 1 🙈', 'Bas 2 😎', 'Gin nahi sakta 😂'])}</g>`,
  html: LBL('c12', 'Bhai log, kitne kurte <span class="hl">1 baar</span> pehne? 👇', '', 340, 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); commentChips('s9c', 4, t, T('c12') + .3, .8, -60, 1100); life('s9n', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S10 Harsh and Dev in Nikhil's kurtas at a wedding, thumbs up; Nikhil grinning =================
addScene('c13', 'c15', {
  svg: weddingThemeBG('s10', 'pink') + stand('s10h', HK.kurta, 300, feet(.76), .76) + stand('s10n', NK.kurta, 540, feet(.78), .78) + stand('s10d', DK.kurta, 790, feet(.76), .76) +
    sparks([[180, 640], [920, 640]], 'c13+0.3') + EMO('s10e', 540, 470, '😎', 60),
  html: LBL('c13', 'Mere kurte… doston ki <span class="hl">SHAADIYON</span> mein 🤵', 'c14') + LBL('c14', 'Kamaai… meri <span class="hl">JEB</span> mein 😎', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s10h', t, { mouth: 'grin', brows: 'up', look: [.6, 0], R: [9, -14], L: [150, -60], hL: 'thumb', seed: 4 });
    life('s10d', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 6 });
    const pat = t > T('c14');
    life('s10n', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: pat ? Math.sin(t * 4) * 3 : 0, R: pat ? [40, -40] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 }); popIn('s10e', t, T('c14') + .2);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, LIST('s11l'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s11fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11l-s${i}`), 1)); op($('s11l-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11l-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Nikhil, Harsh and Dev in kurtas; comment box types RENT; logo =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E4EEF6"/>` + rosettes('s12r', 540, 900, .16, '#C9DBEA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12h', HK.kurta, 270, feet(.7), .7) + stand('s12n', NK.kurta, 540, feet(.74), .74) + stand('s12d', DK.kurta, 810, feet(.7), .7) + sparks([[150, 760], [930, 760]], 'c16+0.2') +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c16', 'Ladke bhi apne kurte <span class="hl">rent</span> pe do 🤵', '', 320, 40) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12h', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: [9, -14], L: [150, -60], hL: 'thumb', seed: 4 });
    life('s12n', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c16')), hR: 'open', L: [9, -14], seed: 3 });
    life('s12d', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 6 });
    commentType('s12cb', t, T('c16') + 1.0, 'RENT', 700, 7);
  }
});

// ===== Almari BHARI padi hai… par pehnne ko KUCH nahi (female voice) =====
// Krisha (KRISHA_AK) narrates; Mummy (MUMMY_DN), little sister Pihu (PIHU_AK), relatives (GUESTS_BB). The four "kuch
// nahi" outfits KUCH_NAHI_AK; the rented lilac lehenga LILAC_LEH_AK. App = "? ? ?"; name at the reveal. Full bodies.
const KR = KRISHA_AK;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const ROOM = (id, night = true) => homeBG(id, { noShelf: true, noClock: true, night });
// one outfit on its hanger (hook at 0,0)
const OUTFIT = (lk, sc = 1) => lk.saree ? sareeHangerSVG(lk.c, lk.d, lk.b, .62 * sc) : lk.kurta ? kurtaHangerSVG(lk.c, .7 * sc, lk.d) : lehengaHangerSVG('', lk, .5 * sc);
const STUFFED = id => { $(id + '-inside').innerHTML = almirahFill(12); };
const openAl = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); };
const BED = (x, w = 380) => bedSVG(x, FLOOR - 110, w, '#7A5BA8');
const PILE = (id, x, sc = 1) => `<g transform="translate(${x},${FLOOR - 108})"><g id="${id}">${clothesPileSVG(300, false)}</g></g>`;
const SHOP3 = [KUCH_NAHI_AK[0], KUCH_NAHI_AK[1], KUCH_NAHI_AK[2]], SHOP3_N = ['Pink Lehenga', 'Teal Saree', 'Orange Kurti'];

// ================= S1 hook (night): Krisha at the stuffed almari, hands on her head, clothes flying; Mummy at the door 😤 =================
addScene(0, 'c3', {
  svg: ROOM('s1') + roomDoorSVG('s1dr', 800, FLOOR, 240, 600) + almirahSVG('s1al', 230, FLOOR, 1) + stand('s1k', KR.night, 520, feet(.8), .8) +
    stand('s1m', MUMMY_DN, 920, feet(.74), .74) + EMO('s1e', 790, 470, '😤', 60) +
    [0, 1, 2].map(i => `<g id="s1f${i}">${OUTFIT(KUCH_NAHI_AK[[2, 0, 3][i]], .55)}</g>`).join(''),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1" data-out="c2">Almari <span class="g">BHARI</span> padi hai… par pehnne ko <span class="g">KUCH</span> nahi 😩</div>` +
    LBL('c2', 'Apni almari <span class="hl">yaad</span> aa gayi na? 😂', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { STUFFED('s1al'); },
  upd(t) {
    openAl('s1al', 1); doorOpen('s1dr', 1);
    life('s1k', t, { mouth: 'grit', brows: 'worry', look: [-.6, -.2], tilt: Math.sin(t * 3) * 4, R: [160, -170], hR: 'open', L: [160, -170], hL: 'open', seed: 5 });
    life('s1m', t, { mouth: 'flat', brows: 'angry', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 }); popIn('s1e', t, .8);
    [0, 1, 2].forEach(i => { const u = ((t + i * .7) % 2.1) / 2.1; tf($('s1f' + i), lerp(360, 120 + i * 40, u), 620 - Math.sin(u * Math.PI) * 260 + u * 300, 1, u * 300); op($('s1f' + i), u < .9 ? 1 : 0); });
  }
});

// ================= S2 "12:40 AM ⏰" · "Kal: cousin ki shaadi 💍" =================
addScene('c3', 'c4', {
  svg: ROOM('s2') + clockSVG('s2ck', 760, 620, 120) + stand('s2k', KR.night, 280, feet(.8), .8) +
    `<g transform="translate(700,1000)"><g data-t="c3+1.2" data-k="pop">${notifSVG('📅 Kal', 'Cousin ki shaadi 💍', 560)}</g></g>`,
  html: LBL('c3+0.2', '⏰ Raat ke <span class="hl">12:40</span> 😩', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    $('s2ck-h').setAttribute('transform', 'rotate(20)'); $('s2ck-m').setAttribute('transform', 'rotate(240)');
    life('s2k', t, { mouth: 'worry', brows: 'worry', look: [.9, -.3], R: [9, -14], L: [9, -14], seed: 5 });
  }
});

// ================= S3 four outfits, four reasons — each pulled out, tagged, thrown on the bed; the pile grows =================
const THROW_AT = ['c4', 'c5', 'c6', 'c7'], THROW_END = ['c5', 'c6', 'c7', 'c8'];
const REASONS = ['Pichli shaadi mein PEHNA ✓', 'Photos mein SABNE dekha 📸', 'Ab FIT nahi 😅', 'Pata nahi KYUN liya 🤷‍♀️'];
addScene('c4', 'c8', {
  svg: ROOM('s3') + almirahSVG('s3al', 190, FLOOR, .95) + BED(860) + PILE('s3pl', 860) + stand('s3k', KR.night, 500, feet(.8), .8) +
    KUCH_NAHI_AK.map((lk, i) => `<g id="s3o${i}">${OUTFIT(lk, .9)}</g>`).join('') + REASONS.map((r, i) => TAG('s3t' + i, 540, 470, r)).join(''),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { STUFFED('s3al'); },
  upd(t) {
    openAl('s3al', 1);
    const i = THROW_AT.reduce((a, c, j) => (t >= T(c) ? j : a), 0), t0 = T(THROW_AT[i]), t1 = T(THROW_END[i]), throwAt = t0 + (t1 - t0) * .72;
    const thrown = t > throwAt;
    const A = life('s3k', t, { mouth: i === 3 ? 'o' : 'flat', brows: i === 3 ? 'up' : 'worry', look: [.4, -.2], tilt: i === 2 ? 6 : 0, R: thrown ? [150, -60] : [120, -110], hR: thrown ? 'open' : 'fist', L: [9, -14], seed: 5 });
    const h = toScene('s3k', A.hr);
    KUCH_NAHI_AK.forEach((_, j) => {
      if (j !== i) { op($('s3o' + j), 0); op($('s3t' + j), 0); return; }
      const u = P(t, throwAt, .45, E.io);
      tf($('s3o' + j), lerp(h[0], 860, u), lerp(h[1] - 20, FLOOR - 220, u) - Math.sin(u * Math.PI) * 160, lerp(1, .5, u), u * 200);
      op($('s3o' + j), u < 1 ? 1 : 0); popIn('s3t' + j, t, t0 + .15);
    });
    const done = i + (t > throwAt + .45 ? 1 : 0); tf($('s3pl'), 0, 0, lerp(.25, 1, done / 4));
  }
});

// ================= S4 Mummy at the door, hands on hips — "Almari BHARI padi hai aur tujhe KUCH nahi mil raha?! 😤" =================
addScene('c8', 'c9', {
  svg: ROOM('s4') + roomDoorSVG('s4dr', 640, FLOOR, 240, 600) + BED(250, 360) + PILE('s4pl', 250) + stand('s4m', MUMMY_DN, 830, feet(.78), .78) + stand('s4k', KR.night, 450, feet(.74), .74),
  html: BUB(540, 450, 'c8+0.8', 'Almari <b>BHARI</b> padi hai aur tujhe <b>KUCH</b> nahi mil raha?! 😤', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    doorOpen('s4dr', 1);
    life('s4m', t, { mouth: t > T('c8') + .8 ? talkMouth(t, t < T('c9') - .3) : 'flat', brows: 'angry', look: [-.9, 0], R: [25, 20], hR: 'fist', L: [25, 20], hL: 'fist', seed: 9 });
    life('s4k', t, { mouth: 'grit', brows: 'worry', look: [.9, 0], tilt: -4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S5 comments — "Ye dialogue aapke ghar mein bhi? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#F3EEF9"/>` + rosettes('s5r', 540, 900, .14, '#E2D8F0') + stand('s5m', MUMMY_DN, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Har function se pehle 😂', 'Roz 😭', 'Mummy ki fav line 🙈', 'Bilkul yahi! 👀'])}</g>`,
  html: LBL('c9', 'Ye <span class="hl">dialogue</span> aapke ghar mein bhi? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); commentChips('s5c', 4, t, T('c9') + .3, .7, -60, 1100); life('s5m', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: [40, 10], hR: 'fist', L: [40, 10], hL: 'fist', seed: 9 }); }
});

// ================= S6 Pihu by the bed, laughing, phone up — "Didi, ek APP hai… kal tak TRIAL ho jayega 📲" =================
addScene('c10', 'c11', {
  svg: ROOM('s6') + BED(760, 420) + PILE('s6pl', 760) + stand('s6p', PIHU_AK, 560, feet(.72), .72) + stand('s6k', KR.night, 200, feet(.74), .74) +
    `<g id="s6ph"><g transform="scale(.18)">${phoneSVG('s6pp', 0, 0, 560, 1000, rentTrialScreen('s6a', LILAC_LEH_AK))}</g></g>`,
  html: BUB(540, 450, 'c10+0.6', 'Didi, ek <b>APP</b> hai… kal tak <b>TRIAL</b> ho jayega 📲', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    const A = life('s6p', t, { mouth: t > T('c10') + .6 ? talkMouth(t, t < T('c11') - .3) : 'big', brows: 'up', look: [-.8, 0], R: [9, -14], L: [120, -110], hL: 'fist', seed: 14 });
    atHand('s6ph', 's6p', A.hl, 0, -100);
    life('s6k', t, { mouth: 'o', brows: 'up', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 5 });
  }
});

// ================= S7 the app "? ? ?": lilac lehenga → Rent ✓ → Trial: kal ✓; then the mirror twirl ✨ =================
const TWIRL_AT = 32.5;
addScene('c11', TWIRL_AT, {
  svg: `<rect width="${W}" height="${H}" fill="#F3EEF9"/>` + rosettes('s7r', 640, 900, .14, '#E2D8F0') + stand('s7k', KR.night, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s7ph', 0, 0, 560, 1000, rentTrialScreen('s7a', LILAC_LEH_AK))}</g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s7r'), 640, 900, 1, t * 6); op($('s7a-c0'), P(t, T('c11') + .5, .2)); op($('s7a-c1'), P(t, T('c11') + 1.4, .2));
    life('s7k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});
addScene(TWIRL_AT, 'c12', {
  svg: ROOM('s7b', false) + `<g transform="translate(280,${FLOOR})">${mirrorSVG(1)}</g>` + stand('s7bk', KR.lilac, 640, feet(.82), .82) + sparks([[520, 600], [800, 640], [640, 520]], TWIRL_AT + .2),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { life('s7bk', t, { mouth: 'grin', brows: 'up', closed: true, look: [-.6, 0], tilt: Math.sin(t * 5) * 7, R: [150, -60], hR: 'open', L: [150, -60], hL: 'open', seed: 5 }); }
});

// ================= S8 the wedding — "Ye NAYA hai? Kitna sundar! 😍" =================
addScene('c12', 'c13', {
  svg: weddingThemeBG('s8', 'white') + stand('s8g0', GUESTS_BB[0], 200, feet(.68), .68) + stand('s8k', KR.lilac, 560, feet(.78), .78) + stand('s8g1', GUESTS_BB[1], 900, feet(.7), .7) +
    sparks([[420, 640], [700, 620]], 'c12+0.3'),
  html: BUB(540, 450, 'c12+0.6', 'Ye <b>NAYA</b> hai? Kitna sundar! 😍', 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s8k', t, { mouth: 'shy', brows: 'up', closed: true, look: [0, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s8g0', t, { mouth: talkMouth(t, t > T('c12') + .6 && t < T('c13') - .3), brows: 'up', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 11 });
    life('s8g1', t, { mouth: 'big', brows: 'up', look: [-.9, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 12 });
  }
});

// ================= S9 home: the "kuch nahi" clothes on a rail, phone on the tripod, each gets "Rent par ✓" =================
const RAIL_X = [430, 610, 790, 970];
addScene('c13', 'c15', {
  svg: ROOM('s9', false) + `<path d="M350,560 H1050" stroke="${C.woodDark}" stroke-width="12" stroke-linecap="round"/><path d="M370,560 V${FLOOR} M1030,560 V${FLOOR}" stroke="${C.woodDark}" stroke-width="10"/>` +
    KUCH_NAHI_AK.map((lk, i) => `<g transform="translate(${RAIL_X[i]},560)">${OUTFIT(lk, .7)}</g>`).join('') +
    `<g transform="translate(250,${FLOOR})">${tripodPhoneSVG(.75)}</g>` + stand('s9k', KR.night, 110, feet(.66), .66) +
    RAIL_X.map((x, i) => TAG('s9t' + i, x, i % 2 ? 960 : 870, 'Rent ✓')).join(''),
  html: LBL('c14', '"Kuch nahi" wale kapde… ab <span class="hl">KAAM</span> pe 😎', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    RAIL_X.forEach((_, i) => popIn('s9t' + i, t, T('c13') + .8 + i * .7));
    life('s9k', t, { mouth: 'grin', brows: 'up', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S10 Mummy at the neat almari, smiling — "Chalo… almari bhi KHAALI hui, aur KAMAAI bhi 😌" =================
addScene('c15', 'c16', {
  svg: ROOM('s10', false) + almirahSVG('s10al', 300, FLOOR, 1) + stand('s10m', MUMMY_DN, 640, feet(.78), .78) + stand('s10k', KR.night, 900, feet(.72), .72) + sparks([[300, 520], [180, 760]], 'c15+0.4'),
  html: BUB(560, 450, 'c15+0.8', 'Chalo… almari bhi <b>KHAALI</b> hui, aur <b>KAMAAI</b> bhi 😌', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s10al-inside').innerHTML = `<g transform="translate(-60,-470)">${kurtaHangerSVG('#7FB8E0', .5, '#5E9CC6')}</g><g transform="translate(60,-470)">${lehengaHangerSVG('', LILAC_LEH_AK, .36)}</g>`; },
  upd(t) {
    openAl('s10al', P(t, T('c15'), .5, E.out));
    life('s10m', t, { mouth: t > T('c15') + .8 ? talkMouth(t, t < T('c16') - .3) : 'smile', brows: 'up', look: [-.8, 0], R: [9, -14], L: [100, -60], hL: 'open', seed: 9 });
    life('s10k', t, { mouth: 'grin', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, returnsScreen('s11a', SHOP3, SHOP3_N))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.9') + flash('s11fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => op($(`s11a-r${i}`), 1)); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c16') + .9, .3));
    const f = t - T('c16') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Krisha (lilac) and Mummy; comment box types RENT; "Us dost ko tag karo…" =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F3EEF9"/>` + rosettes('s12r', 540, 900, .16, '#E2D8F0') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12k', KR.lilac, 380, feet(.72), .72) + stand('s12m', MUMMY_DN, 720, feet(.7), .7) +
    `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c17', 'Outfit chahiye ya <span class="hl">rent</span> pe dena hai? ✨', 'c18', 320, 40) +
    LBL('c18', 'Us <span class="hl">dost</span> ko tag karo jo yehi bolti hai 😂', '', 320, 38) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s12m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    commentType('s12cb', t, T('c17') + 1.0, 'RENT', 700, 7);
  }
});

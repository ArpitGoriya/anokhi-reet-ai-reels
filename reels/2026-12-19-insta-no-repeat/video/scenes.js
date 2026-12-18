// ===== Insta pe ek outfit dobara post nahi kar sakti… toh almari mein 40 outfits 😩 (female voice) =====
// Tanya (TANYA_IR) narrates; friend Mahi (MAHI_IR); renter Riya (RIYA_IR) in Tanya's teal lehenga. Generic photo-app UI
// (no logos). App = "? ? ?"; name at the reveal. No amounts. Full bodies in every scene.
const TY = TANYA_IR, MH = MAHI_IR, RY = RIYA_IR;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const ROOM = id => homeBG(id, { noShelf: true, noClock: true });
const GRID_LOOKS = [['#1E8C8A', '#156E6C'], ['#C0262D', '#97151B'], ['#F2B48C', '#DE9670'], ['#5B2A86', '#44206A'], ['#2F8A4E', '#22693A'], ['#E86F8A', '#C9546F'], ['#F2C14E', '#D9A52E'], ['#2F5FA8', '#244A85'], ['#8C1F2E', '#6E1622']].map(([c, d]) => ({ c, d }));
const GRID_SCREEN = id => `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#fff"/>` +
  `<circle cx="-190" cy="-380" r="50" fill="${TY.top || '#B79CE0'}" stroke="${OL}" stroke-width="4"/><text x="-120" y="-392" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">tanya ✨</text>` +
  `<text x="-120" y="-350" font-family="Inter" font-weight="700" font-size="26" fill="#8A817A">40 posts · 0 repeat</text>` + `<g transform="translate(0,40)">${outfitGridSVG(id, GRID_LOOKS, 3, 150)}</g>`;
const LIST = id => listScreen(id, TEAL_LEH_IR, ['Teal Lehenga', '1 baar post ✓']);

// ================= S1 hook: Tanya at her ring light; the almari behind her bursts — "40 outfits 😱" =================
addScene(0, 'c3', {
  svg: ROOM('s1') + almirahSVG('s1al', 230, FLOOR, .95) + `<g transform="translate(820,${FLOOR + 20})">${ringLightSVG(.82)}</g>` + stand('s1t', TY.home, 540, feet(.78), .78) +
    TAG('s1c', 230, 470, '👗 40 outfits 😱') + flash('s1fl'),
  html: `<div class="title" style="top:300px;font-size:56px" data-t="-1">1 outfit · 1 <span class="g">POST</span> · phir RETIRE 😩</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1270,
  init() { $('s1al-inside').innerHTML = almirahFill(8); },
  upd(t) {
    const f = (t % 1.6); op($('s1fl'), t < T('c2') && f < .15 ? .5 * (1 - f / .15) : 0);
    const k = P(t, T('c2'), .4, E.back); tf($('s1al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s1al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); popIn('s1c', t, T('c2') + .4);
    const shock = t > T('c2');
    life('s1t', t, { mouth: shock ? 'shock' : 'grin', brows: shock ? 'worry' : 'up', look: shock ? [-.8, 0] : [.6, 0], tilt: shock ? 0 : Math.sin(t * 3) * 5,
      R: shock ? [160, -150] : [150, -110], hR: 'open', L: [9, -14], seed: 3 });
  }
});

// ================= S2 her grid fills up post by post; every outfit gets "RETIRED" =================
addScene('c3', 'c5', {
  svg: ROOM('s2') + stand('s2t', TY.home, 200, feet(.68), .68) +
    `<g transform="translate(680,820) scale(.68)">${phoneSVG('s2ph', 0, 0, 560, 1000, GRID_SCREEN('s2g'))}</g>`,
  html: LBL('c3', 'Har shaadi = <span class="hl">EK post</span> 📸', 'c4') + LBL('c4', 'Post ho gaya? Outfit <span class="hl">RETIRE</span> 🏷️', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    GRID_LOOKS.forEach((_, i) => { popIn(`s2g-t${i}`, t, T('c3') + .1 + i * .2); op($(`s2g-x${i}`), t > T('c4') + .2 + i * .18 ? 1 : 0); });
    life('s2t', t, { mouth: t > T('c4') ? 'flat' : 'smile', brows: t > T('c4') ? 'worry' : 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 });
  }
});

// ================= S3 followers' comments; Tanya cringes 😬 =================
addScene('c5', 'c6', {
  svg: ROOM('s3') + stand('s3t', TY.home, 540, feet(.8), .8) + EMO('s3e', 780, 700, '😬', 64),
  html: BUB(300, 470, 'c5+0.3', 'Ye toh <b>pehle bhi</b> dekha hai 👀', 30) + BUB(800, 560, 'c5+0.9', '<b>Repeat?</b> 😏', 34) + BUB(280, 620, 'c5+1.4', 'Phir se wahi? 🙄', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { popIn('s3e', t, T('c5') + 1.0); life('s3t', t, { mouth: 'grit', brows: 'worry', look: [0, 0], tilt: Math.sin(t * 7) * 3, R: CLASP, hR: 'fist', L: CLASP, hL: 'fist', seed: 3 }); }
});

// ================= S4 Mahi — "Tere grid pe ek baar… par kisi aur ki shaadi mein toh NAYA hai 😌" =================
addScene('c6', 'c7', {
  svg: ROOM('s4') + stand('s4t', TY.home, 300, feet(.76), .76) + stand('s4m', MH, 780, feet(.76), .76),
  html: BUB(540, 330, 'c6+0.4', 'Tere grid pe ek baar…<br>par kisi aur ki shaadi mein toh <b>NAYA</b> hai 😌', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    life('s4m', t, { mouth: t > T('c6') + .4 ? talkMouth(t, t < T('c7') - .3) : 'smile', brows: 'up', look: [-.8, 0], tilt: 5, R: [9, -14], L: [150, -100], hL: 'open', seed: 6 });
    life('s4t', t, { mouth: t > T('c7') - 1.2 ? 'o' : 'flat', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S5 💡 "Baat SAHI thi 💯" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE4F6"/>` + rosettes('s5r', 540, 900, .14, '#DCC7EC') + stand('s5t', TY.home, 540, feet(.84), .84) + EMO('s5i', 700, 480, '💡', 80),
  html: LBL('c7', 'Baat <span class="hl">SAHI</span> thi 💯', '', 340, 52),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); popIn('s5i', t, T('c7') + .1); life('s5t', t, { mouth: 'grin', brows: 'up', look: [.3, -.3], R: [150, -150], hR: 'point', L: [9, -14], seed: 3 }); }
});

// ================= S6 phone "? ? ?": list every posted outfit — Photo → Size → Rent → Ready =================
addScene('c8', 'c9', {
  svg: ROOM('s6') + stand('s6t', TY.home, 190, feet(.66), .66) +
    `<g transform="translate(680,840) scale(.66)">${phoneSVG('s6ph', 0, 0, 560, 1000, LIST('s6l'))}</g>` + TAG('s6c', 680, 1200, '✅ Saare posted outfits list'),
  html: LBL('c8+0.4', 'Post ho chuke outfits → <span class="hl">RENT</span> pe 📲', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1250,
  upd(t) {
    [0, 1, 2, 3].forEach(i => op($(`s6l-s${i}`), P(t, T('c8') + .6 + i * .4, .2))); op($('s6l-card'), P(t, T('c8') + 2.2, .3)); popIn('s6c', t, T('c8') + 2.6);
    life('s6t', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 });
  }
});

// ================= S7 split: "1 post ✅" · "Phir kisi aur ki SHAADI mein 💃" =================
addScene('c9', 'c10', {
  svg: `<rect width="540" height="${H}" fill="#F4F1EC"/><rect x="540" width="540" height="${H}" fill="#FBE3EA"/>` + `<path d="M540,0 V${H}" stroke="${OL}" stroke-width="6"/>` +
    instaPostSVG('s7p', 50, 520, 440, stand('s7pi', TY.teal, 270, 520 + 62 + 330, .4), '❤️ 3.1K', 'tanya ✨') +
    `<g transform="translate(810,${FLOOR - 40})"><path d="M-200,0 Q0,-60 200,0" fill="none" stroke="#F06A9A" stroke-width="10"/></g>` + stand('s7r', RY, 810, feet(.74), .74) +
    sparks([[650, 640], [970, 700]], 'c9+1.4') + TAG('s7a', 270, 1200, '1 post ✅') + TAG('s7b', 540, 470, 'Phir kisi aur ki SHAADI mein 💃'),
  html: '',
  noWm: true, cam: [1, 1.02], fy: 860, capY: 1290,
  upd(t) { popIn('s7a', t, T('c9') + .2); popIn('s7b', t, T('c9') + 1.4); op($('s7r'), P(t, T('c9') + 1.2, .3)); life('s7r', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 4, R: [150, -110], hR: 'open', L: [9, -14], seed: 7 }); }
});

// ================= S8 comments — "Photo daal di toh dobara nahi pehenti? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE4F6"/>` + rosettes('s8r', 540, 900, .14, '#DCC7EC') + stand('s8t', TY.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Bilkul 😭', 'Kabhi kabhi 🙈', 'Main repeat karti hoon 😎', 'Archive kar deti hoon 😂'])}</g>`,
  html: LBL('c10', 'Photo daal di toh <span class="hl">dobara</span> nahi pehenti? 👇', '', 340, 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c10') + .3, .9, -60, 1100); life('s8t', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S9 "Sabse MAZEDAAR baat 👇" =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s9r', 540, 900, .14, '#F2C3D2') + stand('s9t', TY.home, 540, feet(.84), .84),
  html: LBL('c11', 'Sabse <span class="hl">MAZEDAAR</span> baat 👇', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); life('s9t', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: -6, R: [160, -150], hR: 'open', L: [160, -150], hL: 'open', seed: 3 }); }
});

// ================= S10 the payoff: Riya's post in Tanya's outfit + big "Riya tagged you · Outfit credit: Tanya ✨"; Tanya squeals 😍 =================
addScene('c12', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#F4F1EC"/>` + rosettes('s10r', 540, 900, .16, '#E6DED3') +
    `<g id="s10pw">${instaPostSVG('s10p', 60, 560, 500, stand('s10pi', RY, 310, 560 + 70 + 380, .46), '❤️ 5.6K', 'riya ✨')}</g>` +
    stand('s10t', TY.home, 830, feet(.72), .72) + EMO('s10e', 990, 760, '😍', 64) + sparks([[600, 560], [1000, 620], [620, 1150]], 'c13+0.3') +
    `<g transform="translate(540,470)"><g id="s10n" opacity="0">${notifSVG('Riya tagged you', 'Outfit credit: Tanya ✨', 820)}</g></g>`,
  html: LBL('c12', 'Renter ne <span class="hl">MERA</span> outfit pehen ke post daala 📸', 'c13', 340, 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); tf($('s10pw'), 0, lerp(80, 0, P(t, T('c12'), .5, E.out))); op($('s10pw'), P(t, T('c12'), .3));
    popIn('s10n', t, T('c13') + .1); popIn('s10e', t, T('c13') + .8);
    const yay = t > T('c13') + .6;
    life('s10t', t, { mouth: yay ? 'big' : 'o', brows: 'up', look: [-.8, 0], closed: yay, tilt: yay ? Math.sin(t * 9) * 4 : 0, R: yay ? [165, -160] : CLASP, hR: 'open', L: yay ? [165, -160] : CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, LIST('s11l'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c14+0.9') + flash('s11fl'),
  html: LBL('c14', 'Woh <span class="hl">app</span>? 🤔', 'c14+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c14+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11l-s${i}`), 1)); op($('s11l-card'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11l-real'), P(t, T('c14') + .9, .3));
    const f = t - T('c14') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Tanya (teal lehenga) and Mahi; comment box types RENT; logo =================
addScene('c15', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#EFE4F6"/>` + rosettes('s12r', 540, 900, .16, '#DCC7EC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12t', TY.teal, 400, feet(.76), .76) + stand('s12m', MH, 720, feet(.72), .72) + sparks([[150, 760], [960, 760]], 'c15+0.2') +
    `<g transform="translate(540,470)"><g data-t="c15+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c15', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', '', 320, 38) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12t', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: WAVE(t, T('c15')), hL: 'open', seed: 3 });
    life('s12m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 6 });
    commentType('s12cb', t, T('c15') + 1.0, 'RENT', 700, 7);
  }
});

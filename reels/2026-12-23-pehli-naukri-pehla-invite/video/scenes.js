// ===== Pehli SALARY se pehle… pehla shaadi INVITE (female voice) =====
// Isha (ISHA_PN) narrates; roommate Pooja (POOJA_PN), Mummy (MUMMY_LT, video call), bride Shreya (SHREYA_PN), seniors
// (SENIORS_PN). ₹847 = her own balance (a story number; plain screen, no bank). App = "? ? ?" until the reveal.
const IS = ISHA_PN, PO = POOJA_PN, MUM = MUMMY_LT, SHR = SHREYA_PN;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); };
const PHN = id => `<g id="${id}"><g transform="scale(.12)">${phoneSVG(id + 'p', 0, 0, 420, 820, '')}</g></g>`;

// ================= S1 hook: Isha, new ID card on, invite in one hand, phone with "Balance ₹847" in the other 😅 =================
addScene(0, 'c4', {
  svg: pgRoomBG('s1') + `<g id="s1inv">${namedInviteSVG('Shreya', 'Aman', .62)}</g>` + stand('s1i', IS.home, 540, feet(.82), .82) + `<g id="s1ph"><g transform="scale(.27)">${phoneSVG('s1pp', 0, 0, 560, 1000, balanceScreen('s1b'))}</g></g>` + EMO('s1e', 690, 540, '😅', 62),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1" data-out="c2">Pehli <span class="g">SALARY</span> se pehle…<br>pehla shaadi <span class="g">INVITE</span> 😅</div>` +
    LBL('c2', 'Office ki <span class="hl">PEHLI</span> shaadi 💍', 'c3', 340, 48) + LBL('c3', 'Balance: <span class="hl">₹847</span> 😬', '', 340, 56),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const inv = t >= T('c2') && t < T('c3'), bal = t >= T('c3'), k = P(t, T('c2'), .4, E.back) * (inv ? 1 : 0), b = P(t, T('c3'), .4, E.back) * (bal ? 1 : 0);
    const A = life('s1i', t, { mouth: bal ? 'grit' : inv ? 'grin' : 'smile', brows: bal ? 'worry' : 'up', look: [bal ? .9 : inv ? -.9 : Math.sin(t * 2.4) * .9, 0], R: [100, -60], hR: 'fist', L: [100, -60], hL: 'fist', seed: 5 });
    atHand('s1inv', 's1i', A.hl, -50 - 20 * k, -120 - 30 * k, -6, 1 + .3 * k); atHand('s1ph', 's1i', A.hr, 20 + 20 * b, -90, 5, 1 + .35 * b); popIn('s1e', t, .4); if (inv || bal) op($('s1e'), 0);
  }
});

// ================= S2 "Naya outfit? SAPNE mein 💭": a shiny lehenga in a thought cloud, then it pops =================
addScene('c4', 'c5', {
  svg: pgRoomBG('s2') + stand('s2i', IS.home, 230, feet(.8), .8) + `<g transform="translate(775,680) scale(.8)"><g id="s2c" opacity="0">${thoughtCloudSVG(560, 440)}<g transform="translate(0,-160)">${lehengaHangerSVG('', { c: '#B3121E', d: '#8A0D16', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#E8B23A' }, .8)}</g>${[[-150, -90], [160, -110], [140, 90], [-150, 80]].map(([x, y]) => `<g transform="translate(${x},${y})">${sparkleSVG(26, C.gold)}</g>`).join('')}</g></g>` + EMO('s2e', 775, 680, '💨', 130),
  html: LBL('c4', '<span class="hl">Naya</span> outfit?', 'c4+0.95', 340, 50) + LBL('c4+0.95', '<span class="hl">SAPNE</span> mein 💭', '', 340, 54),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const pop = t > T('c4') + 1.65; popIn('s2c', t, T('c4') + .1); if (pop) op($('s2c'), 0); popIn('s2e', t, T('c4') + 1.65);
    life('s2i', t, { mouth: pop ? 'sad' : 'smile', brows: pop ? 'worry' : 'up', look: [.8, -.6], tilt: pop ? 0 : 5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S3 Mummy on a video call "Koi nahi DEKHEGA 🙂" → eyes everywhere: "SAB dekhenge 😰" =================
const EYES = [[120, 520], [330, 500], [760, 510], [960, 560], [110, 800], [960, 820], [860, 680], [220, 660]];
addScene('c5', 'c7', {
  svg: pgRoomBG('s3') + stand('s3i', IS.home, 300, feet(.8), .8) + PHN('s3ph') + `<g transform="translate(770,820)"><g id="s3c"><g transform="scale(.72)">${videoCallSVG('s3v', 560, 860, 'Mummy ❤️', `<g transform="translate(0,-170)">` + HOME('s3h') + stand('s3m', MUM, 540, feet(1.35), 1.35) + '</g>', { sub: 'Video call' })}</g></g></g>` +
    `<rect id="s3dk" width="${W}" height="${FLOOR + 730}" fill="#1E2A4A" opacity="0"/>` + `<g id="s3cen" opacity="0">${stand('s3j', IS.home, 540, feet(.84), .84)}</g>` + EYES.map(([x, y], i) => EMO('s3e' + i, x, y, '👀', 84)).join(''),
  html: BUB(560, 420, 'c5+1.45', '<b>Purana wala</b> pehen le…', 40, 'c5+2.45') + BUB(560, 420, 'c5+2.45', 'Koi nahi <b>DEKHEGA</b> 🙂', 44, 'c6') + LBL('c6+1.9', '<span class="hl">SAB</span> dekhenge 😰', '', 340, 58),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const w = t >= T('c6'), eyes = t > T('c6') + 1.6; op($('s3c'), w ? 0 : 1); op($('s3dk'), w ? .55 : 0); op($('s3cen'), w ? 1 : 0); op($('s3ph'), w ? 0 : 1); op($('s3i'), w ? 0 : 1);
    life('s3m', t, { mouth: talkMouth(t, !w && t > T('c5') + 1.45 && t < T('c6') - .3), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [120, -110], hR: 'open', L: [9, -14], seed: 12 });
    const A = life('s3i', t, { mouth: 'flat', brows: 'up', look: [.9, 0], R: [70, -80], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s3ph', 's3i', A.hr, 0, -34);
    life('s3j', t, { mouth: eyes ? 'grit' : 'worry', brows: 'worry', look: [eyes ? Math.sin(t * 9) : 0, 0], tilt: eyes ? Math.sin(t * 9) * 3 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    EYES.forEach((_, i) => popIn('s3e' + i, t, T('c6') + 1.6 + i * .09));
  }
});

// ================= S4 Pooja "Rent pe BUDGET mein milega 📲" =================
addScene('c7', 'c8', {
  svg: pgRoomBG('s4') + stand('s4i', IS.home, 310, feet(.8), .8) + stand('s4p', PO, 760, feet(.8), .8) + PHN('s4ph') + EMO('s4e', 540, 580, '💡', 66),
  html: BUB(620, 420, 'c7+0.7', '<b>Ek app</b> pe dekh! 📲', 42, 'c7+1.69') + BUB(600, 420, 'c7+1.69', 'Rent pe <b>BUDGET</b> mein milega ✅', 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const A = life('s4p', t, { mouth: talkMouth(t, t > T('c7') + .7 && t < T('c8') - .3), brows: 'up', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'fist', seed: 14 }); atHand('s4ph', 's4p', A.hl, 0, -36);
    life('s4i', t, { mouth: t > T('c7') + 1.8 ? 'grin' : 'o', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s4e', t, T('c7') + 1.8);
  }
});

// ================= S5 the app "? ? ?": Budget ✓ → Peach Sharara "Rent ✓" =================
const shScreen = id => filterRentScreen(id, PEACH_SH_PN, ['Peach', 'Sharara'], ['Shaadi ✓', 'Budget ✓']);
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FDEAE1"/>` + rosettes('s5r', 640, 900, .14, '#F8D5C5') + stand('s5i', IS.home, 180, feet(.66), .66) + `<g transform="translate(660,880) scale(.66)">${phoneSVG('s5ph', 0, 0, 560, 1000, shScreen('s5a'))}</g>`,
  html: LBL('c8+0.5', '<span class="hl">Peach sharara</span>, rent pe ✓', 'c8+1.7', 340, 44) + LBL('c8+1.7', 'Mere <span class="hl">BUDGET</span> mein ✅', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s5r'), 640, 900, 1, t * 6); op($('s5a-f0'), P(t, T('c8') + .15, .15)); op($('s5a-f1'), P(t, T('c8') + .4, .15)); op($('s5a-card'), P(t, T('c8') + .65, .25));
    life('s5i', t, { mouth: t > T('c8') + .7 ? 'big' : 'o', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S6 comments — "Pehli salary se pehle kya STRUGGLE tha? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#E8EEF6"/>` + rosettes('s6r', 540, 900, .14, '#D1DDEC') + stand('s6i', IS.home, 220, feet(.7), .7) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Room rent 🏠', 'Kapde 👗', 'Sab kuch 😭', 'Maggi pe zinda 🍜'])}</g>`,
  html: LBL('c9', 'Pehli salary se pehle kya <span class="hl">STRUGGLE</span> tha? 👇', '', 340, 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c9') + .3, .6, -60, 1100); life('s6i', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); }
});

// ================= S7 the wedding: seniors "STYLE mein senior ho! 😄" → bride Shreya "sabse SUNDAR! 😍" 📸 =================
addScene('c10', 'c12', {
  svg: weddingThemeBG('s7', 'marigold') + `<g id="s7a">${stand('s7s0', SENIORS_PN[0], 660, feet(.74), .74)}${stand('s7s1', SENIORS_PN[1], 900, feet(.77), .77)}</g>` + `<g id="s7b">${stand('s7b0', SHR, 740, feet(.8), .8)}</g>` + stand('s7i', IS.sharara, 330, feet(.82), .82) +
    `<g>${sparks([[150, 640], [500, 620], [140, 900]], 'c10+0.2')}</g>` + `<g id="s7fr">${photoCornersSVG(60, 480, W - 120, FLOOR + 50 - 480)}</g>` + flash('s7fl') + EMO('s7e', 540, 590, '😍', 62),
  html: BUB(640, 420, 'c10+1.6', '<b>Nayi</b> ho…', 46, 'c10+2.6') + BUB(620, 420, 'c10+2.6', '…par <b>STYLE</b> mein senior ho! 😄', 40, 'c11') + BUB(600, 420, 'c11+0.95', 'Mere photos mein sabse <b>SUNDAR!</b> 😍', 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const b = t >= T('c11'); op($('s7a'), b ? 0 : 1); op($('s7b'), b ? 1 : 0); op($('s7fr'), b ? 1 : 0);
    life('s7i', t, { mouth: b ? 'grin' : t > T('c10') + 2.6 ? 'big' : 'smile', brows: 'up', look: [.7, 0], tilt: Math.sin(t * 2.4) * 3, R: [40, -30], hR: 'open', L: [60, -40], hL: 'open', seed: 5 });
    life('s7s0', t, { mouth: talkMouth(t, t > T('c10') + 1.6 && t < T('c11') - .3), brows: 'up', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'open', seed: 91 });
    life('s7s1', t, { mouth: 'big', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 92 });
    life('s7b0', t, { mouth: talkMouth(t, b && t > T('c11') + .95 && t < T('c12') - .4), brows: 'up', look: [-.8, 0], tilt: -4, R: [9, -14], L: [100, -60], hL: 'open', seed: 93 });
    const u = t - T('c11') - .35; op($('s7fl'), u > 0 && u < .3 ? (1 - u / .3) * .9 : 0); popIn('s7e', t, T('c11') + 1.2);
  }
});

// ================= S8 "Pehli SALARY credited ✓ 🎉", Isha jumping, confetti → the almari opens =================
addScene('c12', 'c13', {
  svg: `<g id="s8a">${pgRoomBG('s8g')}<g transform="translate(750,860) scale(.62)">${phoneSVG('s8ph', 0, 0, 560, 1000, balanceScreen('s8b', '😍'))}</g>${confettiSVG('s8cf', 40)}</g>` + `<g id="s8o">${HOME('s8h')}${almirahSVG('s8al', 740, FLOOR, 1.15)}</g>` + stand('s8i', IS.home, 300, feet(.8), .8),
  html: LBL('c12', 'Pehli <span class="hl">SALARY!</span> 🎉', 'c12+1.45', 340, 56) + LBL('c12+1.45', 'Pehle kholi… <span class="hl">ALMARI</span> 😄', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { $('s8al-inside').innerHTML = [['#8FA9C4', '#728DAA'], ['#C9B79A', '#AD9A7B']].map(([c, dd], i) => `<g transform="translate(${-96 + i * 62},-470)">${kurtaHangerSVG(c, .8, dd)}</g>`).join('') + `<g transform="translate(70,-470)">${sareeHangerSVG(FAREWELL_PN.c, FAREWELL_PN.d, FAREWELL_PN.b, .75)}</g>`; },
  upd(t) {
    const u = t - T('c12'), al = u > 1.45; op($('s8a'), al ? 0 : 1); op($('s8o'), al ? 1 : 0); op($('s8b-sal'), P(t, T('c12') + .2, .2)); confettiFall('s8cf', t, T('c12') + .2, 40);
    tf($('s8iw'), 0, al ? 0 : -Math.abs(Math.sin(u * 6)) * 70); doors('s8al', E.io(clamp((u - 1.7) / .5)));
    life('s8i', t, { mouth: 'big', brows: 'up', look: [.8, 0], R: al ? [100, -60] : [150, -120], hR: 'open', L: al ? [9, -14] : [150, -120], hL: 'open', seed: 5 });
  }
});

// ================= S9 the farewell saree "1 BAAR pehna" → phone "Rent ✓" → "Salary + ALMARI ka bonus 😎" =================
addScene('c13', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#EEE8F6"/>` + rosettes('s9r', 640, 900, .14, '#DDD2EC') + stand('s9i', IS.home, 210, feet(.72), .72) + `<g id="s9sr">${sareeHangerSVG(FAREWELL_PN.c, FAREWELL_PN.d, FAREWELL_PN.b, .85)}</g>` +
    `<g transform="translate(690,880) scale(.64)">${phoneSVG('s9ph', 0, 0, 560, 1000, returnsScreen('s9a', [FAREWELL_PN], ['Farewell Saree']))}</g>` + EMO('s9e0', 300, 540, '💼', 60) + EMO('s9e1', 390, 560, '✨', 56),
  html: LBL('c13', 'Farewell outfit… <span class="hl">1 BAAR</span> pehna', 'c13+2.6', 340, 42) + LBL('c13+2.6', '<span class="hl">RENT</span> ke liye list ✓', 'c14', 340, 48) + LBL('c14', 'Salary + <span class="hl">ALMARI</span> ka bonus 😎', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s9r'), 640, 900, 1, t * 6); const ls = t > T('c13') + 2.6, bo = t >= T('c14');
    const A = life('s9i', t, { mouth: bo ? 'grin' : 'smile', brows: 'up', look: [.8, 0], tilt: bo ? Math.sin(t * 4) * 4 : 0, R: ls ? (bo ? CLASP : [100, -60]) : [120, -110], hR: ls ? (bo ? 'open' : 'point') : 'fist', L: bo ? CLASP : [9, -14], hL: 'open', seed: 5 });
    op($('s9sr'), ls ? 0 : 1); if (!ls) atHand('s9sr', 's9i', A.hr, 6, -20); op($('s9a-r0'), P(t, T('c13') + 2.7, .25)); popIn('s9e0', t, T('c14') + .3); popIn('s9e1', t, T('c14') + 1.5);
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10p', 0, 0, 560, 1000, shScreen('s10a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.8') + flash('s10fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.8') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.8">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { ['f0', 'f1', 'card'].forEach(k => op($('s10a-' + k), 1)); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10a-real'), P(t, T('c15') + .8, .3));
    const f = t - T('c15') - .8; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Isha and Pooja; comment box types RENT; "Fresher dost ko tag karo 🎒" =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FDEAE1"/>` + rosettes('s11r', 540, 900, .16, '#F8D5C5') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11i', IS.sharara, 370, feet(.72), .72) + stand('s11p', PO, 725, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>`,
  html: LBL('c16', 'Outfit chahiye ya <span class="hl">rent</span> pe dena hai? ✨', 'c17', 320, 40) + LBL('c17', '<span class="hl">Fresher dost</span> ko tag karo 🎒', '', 320, 46) + `<img id="s11wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11i', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s11p', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 14 });
    commentType('s11cb', t, T('c16') + 1.0, 'RENT', 700, 7);
  }
});

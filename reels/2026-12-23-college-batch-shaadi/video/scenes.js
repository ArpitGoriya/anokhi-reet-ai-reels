// ===== Shaadi mein poora COLLEGE batch… "kaun kitna badla" (female voice) =====
// Priya (PRIYA_CB) narrates; Riya (RIYA_CB), Kunal (KUNAL_CB), Sneha (SNEHA_CB), bride Avni (AVNI_CB): .clg = five years
// ago, .now / .iw / .bride = the wedding. Flashbacks in full colour. App = "? ? ?" until the reveal. Full bodies.
const PR = PRIYA_CB, RI = RIYA_CB, KU = KUNAL_CB, SN = SNEHA_CB, AV = AVNI_CB;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const HALL = id => weddingThemeBG(id, 'marigold');
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); };

// ================= S1 hook: the college group photo (Priya at the edge) fades into the wedding hall with the same faces 😬 =================
const FADE = 1.5, G5 = [[AV, 'av'], [KU, 'ku'], [RI, 'ri'], [SN, 'sn']];
addScene(0, 'c3', {
  svg: HALL('s1h') + [[AV.bride, 'a', 150], [KU.now, 'k', 345], [RI.now, 'r', 745], [SN.now, 's', 945]].map(([l, i, x]) => stand('s1' + i, l, x, feet(.66), .66)).join('') + stand('s1p', PR.home, 540, feet(.76), .76) + EMO('s1e', 640, 560, '😬', 64) +
    `<g id="s1ph">${collegeCorridorBG('s1c')}<rect width="${W}" height="${H}" fill="#fff" opacity=".12"/>${[[AV.clg, 'A', 300], [KU.clg, 'K', 470], [RI.clg, 'R', 640], [SN.clg, 'S', 800]].map(([l, i, x]) => stand('s1' + i, l, x, feet(.72), .72)).join('')}${stand('s1P', PR.clg, 130, feet(.68), .68)}` +
    `<rect x="16" y="430" width="${W - 32}" height="${FLOOR + 80 - 430}" fill="none" stroke="#fff" stroke-width="32"/></g>`,
  html: `<div class="title" style="top:330px;font-size:52px" data-t="-1" data-out="c2">Shaadi mein poora <span class="g">COLLEGE</span> batch…<br>kaun kitna <span class="g">BADLA?</span> 😬</div>` +
    BUB(540, 1190, -1, '📸 COLLEGE · <b>5 saal pehle</b>', 36, 1.6) + LBL('c2', '5 saal <span class="hl">BAAD</span>…', 'c2+1.7', 340, 48) + LBL('c2+1.7', '"Kaun kitna <span class="hl">BADLA</span>" 👀', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const k = P(t, FADE, .8, E.io); op($('s1ph'), 1 - k); const judge = t > T('c2') + 1.7;
    ['A', 'K', 'R', 'S'].forEach((i, n) => life('s1' + i, t, { mouth: 'big', brows: 'up', look: [0, 0], R: i === 'R' ? [60, -110] : [9, -14], hR: 'open', L: i === 'K' ? [120, -110] : [9, -14], hL: 'open', seed: 80 + n }));
    life('s1P', t, { mouth: 'shy', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    ['a', 'k', 'r', 's'].forEach((i, n) => life('s1' + i, t, { mouth: judge ? 'o' : 'smile', brows: 'up', look: [n < 2 ? .9 : -.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 80 + n }));
    life('s1p', t, { mouth: 'grit', brows: 'worry', look: [Math.sin(t * 3) * .9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s1e', t, 2.3);
  }
});

// ================= S2 college canteen: Riya, the stylish one, posing; Kunal and Sneha impressed; Priya at the side =================
addScene('c3', 'c4', {
  svg: canteenBG('s2') + stand('s2k', KU.clg, 150, feet(.7), .7) + stand('s2s', SN.clg, 340, feet(.68), .68) + stand('s2p', PR.clg, 940, feet(.68), .68) + stand('s2r', RI.clg, 630, feet(.82), .82) + sparks([[480, 640], [790, 600], [470, 900], [790, 900]], 'c3+0.2') + EMO('s2e', 245, 560, '😍', 56),
  html: LBL('c3', 'Sabse <span class="hl">STYLISH</span>: Riya 💅', 'c3+2.0', 340, 48) + LBL('c3+2.0', 'Aaj bhi <span class="hl">HOGI</span>… 😬', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s2r', t, { mouth: 'smirk', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2.4) * 6, R: [60, -110], hR: 'open', L: [160, -160], hL: 'open', seed: 82 });
    life('s2k', t, { mouth: 'o', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 81 }); life('s2s', t, { mouth: 'big', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 83 });
    life('s2p', t, { mouth: 'shy', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s2e', t, T('c3') + .5);
  }
});

// ================= S3 her almari: old suits, each with a ❤️ · "Sabne DEKHE hue 😩" → S3b empty wallet "Ek reunion ke liye NAYA? ❌" =================
const OLD_CB = [['#C9B79A', '#AD9A7B'], ['#8FA9C4', '#728DAA'], ['#B98A9C', '#9C6E80'], ['#A3B08A', '#86946D']];
addScene('c4', 'c6', {
  svg: HOME('s3') + `<g id="s3al">${almirahSVG('s3a', 740, FLOOR, 1.2)}</g>` + stand('s3p', PR.home, 280, feet(.8), .8) + OLD_CB.map((_, i) => EMO('s3h' + i, 740 + (i - 1.5) * 84, 800, '❤️', 44)).join('') +
    `<g transform="translate(760,900)"><g id="s3w" opacity="0"><g transform="scale(1.5)">${walletSVG('s3wl')}</g></g></g>` + EMO('s3e', 440, 580, '😩', 62),
  html: LBL('c4+0.9', 'Wahi <span class="hl">PURANE</span> suit…', 'c4+2.8', 340, 48) + LBL('c4+2.8', 'Insta pe sabne <span class="hl">DEKHE</span> hue 😩', 'c5', 340, 46) + LBL('c5', 'Ek reunion ke liye <span class="hl">NAYA?</span>', 'c5+2.2', 340, 48) + LBL('c5+2.2', '<span class="hl">NAHI</span> ❌', '', 340, 58),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  init() { $('s3a-inside').innerHTML = OLD_CB.map(([c, dd], i) => `<g transform="translate(${-105 + i * 70},-470)">${kurtaHangerSVG(c, .9, dd)}</g>`).join(''); },
  upd(t) {
    const w = t >= T('c5'); doors('s3a', E.io(clamp((t - T('c4') - .4) / .5))); op($('s3al'), w ? 0 : 1); op($('s3w'), w ? 1 : 0);
    OLD_CB.forEach((_, i) => { popIn('s3h' + i, t, T('c4') + 2.8 + i * .2); if (w) op($('s3h' + i), 0); });
    if (w) tf($('s3wl-moth'), Math.sin(t * 6) * 34, -50 - Math.max(0, t - T('c5') - .5) * 60);
    const no = t > T('c5') + 2.2; life('s3p', t, { mouth: no ? 'flat' : 'worry', brows: no ? 'up' : 'worry', look: [.9, 0], tilt: no ? Math.sin(t * 13) * 5 : 0, R: w ? CLASP : [100, -60], hR: 'open', L: w ? CLASP : [9, -14], hL: 'open', seed: 5 });
    popIn('s3e', t, T('c4') + 3); if (w) op($('s3e'), 0);
  }
});

// ================= S4 the app "? ? ?": Emerald Indo-western "Rent ✓" 💚 =================
const emScreen = id => filterRentScreen(id, EMERALD_IW_CB, ['Emerald', 'Indo-W.'], ['Shaadi ✓', 'Stylish ✓']);
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F3EC"/>` + rosettes('s4r', 640, 900, .14, '#C9E6DA') + stand('s4p', PR.home, 180, feet(.66), .66) + `<g transform="translate(660,880) scale(.66)">${phoneSVG('s4ph', 0, 0, 560, 1000, emScreen('s4a'))}</g>`,
  html: LBL('c6+0.6', 'Emerald Indo-western <span class="hl">RENT</span> ✓ 💚', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s4r'), 640, 900, 1, t * 6); op($('s4a-f0'), P(t, T('c6') + .3, .2)); op($('s4a-f1'), P(t, T('c6') + .7, .2)); op($('s4a-card'), P(t, T('c6') + 1.2, .3));
    life('s4p', t, { mouth: t > T('c6') + 1.2 ? 'grin' : 'o', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S5 comments — "Shaadi mein REUNION hua hai? 👇" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#FCEBDD"/>` + rosettes('s5r', 540, 900, .14, '#F5D9C2') + stand('s5p', PR.home, 220, feet(.7), .7) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Haan 😂', 'School wala 🏫', 'Darr lagta hai 🙈', 'Ex bhi tha 💀'])}</g>`,
  html: LBL('c7', 'Shaadi mein <span class="hl">REUNION</span> hua hai? 👇', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); commentChips('s5c', 4, t, T('c7') + .3, .6, -60, 1100); life('s5p', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); }
});

// ================= S6 the entry: Priya walks in ✨; Riya comes up — "ZYADA stylish! 😍"; Kunal — "LATE aati thi? 😂" =================
addScene('c8', 'c10', {
  svg: HALL('s6') + stand('s6k', KU.now, 930, feet(.76), .76) + stand('s6r', RI.now, 690, feet(.78), .78) + stand('s6p', PR.iw, 320, feet(.82), .82) + `<g id="s6sp">${sparks([[150, 640], [480, 620], [140, 900], [490, 900]], 'c8+0.2')}</g>` + EMO('s6e', 560, 600, '😲', 64),
  html: LBL('c8', '<span class="hl">ENTRY</span> ✨', 'c8+1.9', 340, 56) + BUB(640, 420, 'c8+2.7', '<b>Priya?!</b> 😲', 50, 'c8+3.5') + BUB(600, 420, 'c8+3.5', 'Tu toh college se <b>ZYADA</b> stylish! 😍', 38, 'c9') +
    BUB(580, 420, 'c9+0.8', 'Ye wahi jo har lecture mein <b>LATE</b> aati thi? 😂', 34),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const w = P(t, T('c8'), 1.3, E.out), r = P(t, T('c8') + 1.1, 1.1, E.io), kn = t >= T('c9');
    tf($('s6pw'), lerp(-430, 0, w), w < 1 ? -Math.abs(Math.sin(t * 7)) * 8 : 0); tf($('s6rw'), lerp(130, 0, r), r > 0 && r < 1 ? -Math.abs(Math.sin(t * 9)) * 8 : 0);
    life('s6p', t, { mouth: kn ? 'big' : 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 2.4) * 3, R: [50, -36], hR: 'open', L: [60, -110], hL: 'open', seed: 5 });
    life('s6r', t, { mouth: !kn && t > T('c8') + 2.7 ? talkMouth(t, t < T('c9') - .3) : kn ? 'big' : 'o', brows: 'up', look: [kn ? .8 : -.9, 0], R: [9, -14], L: !kn && t > T('c8') + 2.4 ? [100, -60] : [9, -14], hL: 'open', seed: 82 });
    life('s6k', t, { mouth: kn && t > T('c9') + .8 ? talkMouth(t, t < T('c10') - .4) : 'smile', brows: 'up', look: [-.9, 0], tilt: kn ? Math.sin(t * 5) * 3 : 0, R: [9, -14], L: kn ? [100, -80] : [9, -14], hL: 'point', seed: 81 });
    popIn('s6e', t, T('c8') + 2.4); if (kn) op($('s6e'), 0);
  }
});

// ================= S7 the group photo 📸: Priya in the MIDDLE for the first time 🥹 =================
addScene('c10', 'c11', {
  svg: HALL('s7') + [[KU.now, 'k', 150, .7], [AV.bride, 'a', 340, .72], [RI.now, 'r', 750, .72], [SN.now, 's', 945, .7]].map(([l, i, x, sc]) => stand('s7' + i, l, x, feet(sc), sc)).join('') + stand('s7p', PR.iw, 545, feet(.82), .82) + photoCornersSVG(36, 460, W - 72, FLOOR + 56 - 460) + flash('s7fl'),
  html: LBL('c10', 'Group photo 📸', 'c10+0.98', 340, 50) + LBL('c10+0.98', 'Pehli baar <span class="hl">BEECH</span> mein 🥹', '', 340, 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1290,
  upd(t) {
    ['k', 'a', 'r', 's'].forEach((i, n) => life('s7' + i, t, { mouth: 'big', brows: 'up', look: [0, 0], R: n === 0 ? [9, -14] : [9, -14], L: n === 3 ? [120, -110] : [9, -14], hL: 'open', seed: 80 + n }));
    life('s7p', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2.4) * 2, R: [50, -36], hR: 'open', L: [50, -36], hL: 'open', seed: 5 });
    const u = t - T('c10') - .9; op($('s7fl'), u > 0 && u < .35 ? (1 - u / .35) * .95 : 0);
  }
});

// ================= S8 Riya, quietly — "Kahan se liya? 🤫" → "RENT pe 😌" → "Meri almari mein 10 outfits… main bhi DAALTI hoon 😎" =================
addScene('c11', 'c14', {
  svg: HALL('s8') + `<g id="s8rail" opacity="0"><path d="M120,500 H960" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>${RIYA_LEHS_CB.map((l, i) => `<g transform="translate(${200 + i * 170},512)"><g id="s8l${i}">${lehengaHangerSVG('', l, .4)}</g></g>`).join('')}</g>` +
    stand('s8r', RI.now, 330, feet(.74), .74) + stand('s8p', PR.iw, 750, feet(.74), .74) + EMO('s8e', 540, 640, '🤫', 60),
  html: BUB(420, 420, 'c11+1.6', '<b>Kahan se</b> liya? 🤫', 46, 'c12') + BUB(680, 420, 'c12', '<b>RENT</b> pe 😌', 56, 'c13') + BUB(400, 420, 'c13+0.5', '<b>Sach?!</b> 😲', 50, 'c13+1.3') +
    BUB(540, 390, 'c13+1.3', 'Meri almari mein <b>10 outfits</b>, 1-1 baar pehne…', 34, 'c13+3.92') + BUB(540, 390, 'c13+3.92', 'Main bhi <b>DAALTI</b> hoon! 😎', 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    const a = t < T('c12'), b = t >= T('c12') && t < T('c13'), c = t >= T('c13'), rl = t > T('c13') + 1.3; op($('s8rail'), rl ? 1 : 0); RIYA_LEHS_CB.forEach((_, i) => popIn('s8l' + i, t, T('c13') + 1.35 + i * .25));
    life('s8r', t, { mouth: a && t > T('c11') + 1.6 || c && t > T('c13') + .5 && t < T('c14') - .4 ? talkMouth(t, true) : b ? 'shock' : 'smile', brows: 'up', look: [.9, 0], tilt: a ? 8 : 0, R: a ? [70, -140] : c ? [100, -60] : [9, -14], hR: 'open', L: [9, -14], seed: 82 });
    life('s8p', t, { mouth: b ? talkMouth(t, t < T('c12') + .6) : c ? 'grin' : 'smile', brows: 'up', closed: b && t > T('c12') + .6, look: [-.9, 0], tilt: b ? 4 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    popIn('s8e', t, T('c11') + .4); if (!a) op($('s8e'), 0);
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s9p', 0, 0, 560, 1000, emScreen('s9a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c14+0.8') + flash('s9fl'),
  html: LBL('c14', 'Woh <span class="hl">app</span>? 🤔', 'c14+0.8') + `<div class="title" style="top:340px;font-size:88px" data-t="c14+0.8">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { ['f0', 'f1', 'card'].forEach(k => op($('s9a-' + k), 1)); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9a-real'), P(t, T('c14') + .8, .3));
    const f = t - T('c14') - .8; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 end card: Priya and Riya; comment box types RENT; "College group mein bhejo 🎓" =================
addScene('c15', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E3F3EC"/>` + rosettes('s10r', 540, 900, .16, '#C9E6DA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s10p', PR.iw, 370, feet(.72), .72) + stand('s10q', RI.now, 725, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c15+0.3" data-k="pop">${commentBoxSVG('s10cb', 700)}</g></g>`,
  html: LBL('c15', 'Outfit chahiye ya <span class="hl">rent</span> pe dena hai? ✨', 'c16', 320, 40) + LBL('c16', '<span class="hl">College group</span> mein bhejo 🎓', '', 320, 46) + `<img id="s10wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6);
    life('s10p', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s10q', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 82 });
    commentType('s10cb', t, T('c15') + 1.0, 'RENT', 700, 7);
  }
});

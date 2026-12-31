// ===== Naye saal se pehle ALMARI ki safai… 11 outfits, 1-1 baar 😳 (female: Komal, one voice) =====
// Komal (KOMAL_NS), Mummy (MUMMY_NS). "Plans ₹49 se shuru" only at the end (teammate, round 2; owner OK 2026-12-30); no earnings or booking counts.
// App = "? ? ?" until the reveal (c12).
const KO = KOMAL_NS, MU = MUMMY_NS;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const flashAt = (id, t, at, k = .9) => { const f = t - at; op($(id), f > 0 && f < .3 ? (1 - f / .3) * k : 0); };
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const PHONE = `<rect x="-22" y="-44" width="44" height="88" rx="10" fill="#23232B" stroke="${OL}" stroke-width="5"/>`;
const LH = (L, h) => { const s = h / 365; return `<g transform="translate(0,${98 * s})">${lehengaHangerSVG('', L, s)}</g>`; };
const EARH = [122, 127], UP = [118, 42], DOWN = [9, -14];
const ALL6 = h => [OUT_DI(0, h), LH(LEH_TR.pink, h), OUT_DI(3, h), OUT_DI(4, h), LH(LEH_TR.old, h), OUT_DI(5, h)];
const GREEN = id => `<rect width="${W}" height="${H}" fill="#E8F4EA"/>` + rosettes(id, 690, 860, .15, '#B9DCC0');

// ================= S1 hook: Komal buried in clothes on the bed, head and one hand up; calendar 31 December =================
addScene(0, 'c1+2.3', {
  svg: HOME('s1h') + `<g transform="translate(905,625) scale(.72)">${calendarSVG('s1c', 'DECEMBER', '31')}</g>` + stand('s1k', KO, 520, 850, .74) + bedSVG(540, 1060, 940, '#6E5AA8') + `<g transform="translate(540,1040)"><g id="s1p">` + [[-290, -150, 12, LEH_TR.pink], [300, -160, -14, LEH_TR.blue]].map(([x, y, r, L]) => `<g transform="translate(${x},${y}) rotate(${r * 5})">${LH(L, 190)}</g>`).join('') + `${outfitMountainSVG(820)}</g></g>` + EMO('s1e', 335, 600, '😳', 84),
  html: `<div class="title" style="top:325px;font-size:49px" data-t="-1">Naye saal se pehle <span class="g">ALMARI</span> ki safai…<br><span class="g">11</span> outfits, 1-1 baar 😳</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1300,
  upd(t) { life('s1k', t, { mouth: t < 1.2 ? 'shock' : talkMouth(t, true), brows: 'worry', look: [Math.sin(t * 2) * .6, 0], tilt: Math.sin(t * 3) * 6, y: -Math.abs(Math.sin(t * 4)) * 10, R: [118, 42 + Math.sin(t * 9) * 20], hR: 'open', L: DOWN, seed: 7 }); popIn('s1e', t, -.4); tf($('s1p'), 0, 0, 1, Math.sin(t * 8) * .8); }
});

// ================= S2 Mummy's order: "Almari SAAF kar! 🧹"; the clothes tumble out, Komal in shock =================
addScene('c1+2.3', 'c3', {
  svg: HOME('s2h') + stand('s2m', MU, 235, feet(.84), .84) + stand('s2k', KO, 625, feet(.8), .8) + `<g transform="translate(905,${FLOOR + 40})"><g id="s2p" opacity="0">${outfitMountainSVG(330)}</g></g>` + EMO('s2e', 765, 600, '😳', 80),
  html: BUB(540, 375, 'c1+2.3', 'Almari <b>SAAF</b> kar! 🧹', 64, 'c2') + BUB(540, 375, 'c2', 'Aur jo nikla… 👀', 58, 'c2+1.3') + LBL('c2+1.3', 'Main khud <span class="hl">SHOCK!</span> 😳', '', 340, 58),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { const o = t >= T('c2'), s = t > T('c2') + 1.3; popIn('s2p', t, T('c2') + .2); popIn('s2e', t, T('c2') + 1.3); life('s2m', t, { mouth: o ? 'smile' : talkMouth(t, true), brows: o ? 'up' : 'angry', look: [.8, 0], tilt: Math.sin(t * 4) * 3, R: o ? DOWN : [80, -20 + Math.sin(t * 9) * 8], hR: 'point', L: DOWN, seed: 41 }); life('s2k', t, { mouth: s ? 'shock' : 'o', brows: 'up', look: [o ? .8 : -.7, 0], tilt: Math.sin(t * 3) * 4, L: s ? EARH : DOWN, hL: 'open', R: s ? EARH : DOWN, hR: 'open', seed: 7 }); }
});

// ================= S3 the count: 1… 5… 11 =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>` + rosettes('s3r', 700, 860, .15, '#BFDDEE') + `<ellipse cx="760" cy="1222" rx="230" ry="20" fill="#0002"/><g transform="translate(760,1190) scale(1.3)">${outfitPileSVG('s3p', 11)}</g><g transform="translate(500,650) scale(.92)">${counterBadgeSVG('s3n', 'EK BAAR WALE')}</g>` + stand('s3k', KO, 230, feet(.8), .8),
  html: LBL('c3', '<span class="hl">GYAARAH</span> outfits! 😱', 'c3+1.4', 340, 60) + LBL('c3+1.4', 'Sab <span class="hl">1-1 baar</span> pehne!', '', 340, 60),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) { const n = clamp(Math.floor((t - T('c3')) / .11) + 1, 1, 11); tf($('s3r'), 700, 860, 1, t * 6); for (let i = 0; i < 11; i++) op($('s3p-i' + i), i < n ? 1 : 0); counterSet('s3n', n, n < 5 ? '🙂' : n < 11 ? '😬' : '😳'); life('s3k', t, { mouth: n > 10 ? 'shock' : 'o', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: [80, -30], hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S4 one by one: sagai, farewell, "yaad hi nahi kab liya" =================
const S4 = [['c4', () => LH(LEH_TR.pink, 480), 'Cousin ki <b>SAGAI</b> wala ✓'], ['c4+1.42', () => OUT_DI(4, 480), 'College <b>FAREWELL</b> wala ✓'], ['c4+3.25', () => OUT_DI(0, 480), 'Yaad nahi <b>KAB</b> liya! 🤷‍♀️']];
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE9C8"/>` + rosettes('s4r', 700, 860, .15, '#EFCB8B') + `<path d="M440,600 H980 M470,600 V${FLOOR + 34} M950,600 V${FLOOR + 34}" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M440,600 H980 M470,600 V${FLOOR + 34} M950,600 V${FLOOR + 34}" stroke="${C.goldTan}" stroke-width="13" stroke-linecap="round"/>` + S4.map(([, g], i) => `<g transform="translate(710,606)"><g id="s4g${i}" opacity="0">${g()}</g></g>`).join('') + stand('s4k', KO, 240, feet(.82), .82),
  html: S4.map(([a, , l], i) => BUB(540, 378, a, l, 54, i < 2 ? S4[i + 1][0] : '')).join(''),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { tf($('s4r'), 700, 860, 1, t * 6); const at = [0, 1.42, 3.25].map(x => T('c4') + x), n = at.filter(a => t >= a).length - 1; at.forEach((a, i) => { op($('s4g' + i), i === n ? 1 : 0); tf($('s4g' + i), 0, 0, 1, Math.sin((t - a) * 6) * 9 * Math.exp(-(t - a) * 1.6)); }); const q = n === 2; life('s4k', t, { mouth: talkMouth(t, t < T('c5') - .2), brows: q ? 'worry' : 'up', look: [q ? 0 : .8, q ? -.5 : 0], tilt: q ? 4 : Math.sin(t * 4) * 3, R: q ? [25, 118] : [80, -30], hR: q ? 'open' : 'point', L: q ? [25, 118] : DOWN, hL: 'open', seed: 7 }); }
});

// ================= S5 Mummy: "DAAN kar de… ya BECH de 🤔" =================
addScene('c5', 'c6', {
  svg: HOME('s5h') + stand('s5m', MU, 320, feet(.84), .84) + `<g transform="translate(925,${FLOOR + 40})">${outfitMountainSVG(290)}</g>` + stand('s5k', KO, 700, feet(.8), .8),
  html: BUB(540, 375, 'c5+0.7', 'Inko <b>DAAN</b> kar de…', 58, 'c5+1.9') + BUB(540, 375, 'c5+1.9', 'ya <b>BECH</b> de 🤔', 62),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { life('s5m', t, { mouth: talkMouth(t, t > T('c5') + .6 && t < T('c6') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 3) * 4, R: [70, -10], hR: 'open', L: DOWN, hL: 'open', seed: 41 }); life('s5k', t, { mouth: 'o', brows: 'worry', look: [-.7, 0], tilt: 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); }
});

// ================= S6 comments: "Almari mein kitne 'ek baar wale'? 👇" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE8EF"/>` + rosettes('s6r', 540, 900, .16, '#F3C2D2') + stand('s6k', KO, 220, feet(.76), .76) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['5+ 😅', '10+ 😱', 'Gin nahi sakti 🙈'])}</g>`,
  html: LBL('c6', 'Kitne <span class="hl">"ek baar wale"</span> outfits? 👇', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 3, t, T('c6') + .3, .7, -60, 1080); life('s6k', t, { mouth: talkMouth(t, t < T('c7') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S7 "DAAN bhi nahi, BECHNA bhi nahi… RENT pe! 😎" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>` + rosettes('s7r', 700, 860, .15, '#BFDDEE') + stand('s7k', KO, 215, feet(.82), .82) + `<g transform="translate(745,860) scale(1.08)">${optionCardsSVG('s7o', [['🎁', 'Daan'], ['🏷️', 'Bech do'], ['👗', 'RENT']])}</g>`,
  html: LBL('c7', 'Maine <span class="hl">SOCHA…</span> 🤔', 'c7+3.32', 340, 58) + LBL('c7+3.32', '<span class="hl">RENT</span> pe dungi! 😎', '', 340, 64),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) { const c = T('c7'), r = t > c + 3.32; tf($('s7r'), 700, 860, 1, t * 6); popIn('s7o-c0', t, c + .1); popIn('s7o-c1', t, c + .3); popIn('s7o-c2', t, c + 3.15); popIn('s7o-x0', t, c + 1.6); popIn('s7o-x1', t, c + 2.6); popIn('s7o-k2', t, c + 3.5); life('s7k', t, { mouth: r ? 'grin' : talkMouth(t, true), brows: 'up', look: [r ? .4 : .7, r ? 0 : -.3], tilt: Math.sin(t * (r ? 6 : 3)) * 5, R: [62, 118], hR: 'point', L: r ? [70, -120] : DOWN, hL: 'open', seed: 7 }); }
});

// ================= S8 the app "? ? ?": Listed ✓ =================
addScene('c8', 'c9', {
  svg: GREEN('s8r') + `<g transform="translate(715,860) scale(.76)">${phoneSVG('s8p', 0, 0, 560, 1000, wornGridScreen('s8a', KOMAL_WORN))}</g>` + stand('s8k', KO, 215, feet(.82), .82),
  html: LBL('c8', 'Apni <span class="hl">PHOTO</span> ke saath list! 📸', '', 325, 56),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { tf($('s8r'), 690, 860, 1, t * 5); wornGridPose('s8a', 4); for (let i = 0; i < 4; i++) popIn('s8a-t' + i, t, T('c8') + .1 + i * .22); life('s8k', t, { mouth: talkMouth(t, t < T('c9') - .2), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: [80, -30], hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S9 still 31 December: the first booking 🔔 =================
addScene('c9', 'c10', {
  svg: HOME('s9h') + `<g transform="translate(860,650) scale(.85)">${calendarSVG('s9c', 'DECEMBER', '31')}</g>` + stand('s9k', KO, 330, feet(.84), .84) + `<g transform="translate(735,955)"><g id="s9n" opacity="0">${notifSVG('? ? ?', 'Booking confirmed ✓', 590)}</g></g>` + EMO('s9b', 735, 815, '🔔', 100) + confettiSVG('s9f', 34),
  html: LBL('c9', 'Naye saal se <span class="hl">PEHLE</span> hi… 👀', 'c9+1.67', 340, 54) + LBL('c9+1.67', 'PEHLI <span class="hl">BOOKING!</span> 🎉', '', 340, 62),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { const b = T('c9') + 1.5, g = t > b; popIn('s9n', t, b); popIn('s9b', t, b); if (g) tf($('s9b'), 0, 0, 1, Math.sin(t * 26) * 14); confettiFall('s9f', t, b, 34, W, 1150); life('s9k', t, { mouth: g ? 'grin' : talkMouth(t, true), brows: 'up', look: [.7, 0], tilt: Math.sin(t * (g ? 8 : 3)) * 5, y: g ? hop(t, b, 26) : 0, L: g ? UP : DOWN, hL: 'open', R: g ? UP : [80, -30], hR: 'open', seed: 7 }); }
});

// ================= S10 Mummy by the neat almari =================
addScene('c10', 'c11', {
  svg: HOME('s10h') + `<g transform="translate(735,${FLOOR + 10}) scale(.88)">${openAlmariSVG('s10a', ALL6(200))}</g>` + stand('s10m', MU, 230, feet(.84), .84) + sparks([[520, 640], [960, 640], [735, 890]], 'c10+1.4'),
  html: BUB(540, 375, 'c10+0.75', 'Wah! 😍', 66, 'c10+1.3') + BUB(540, 375, 'c10+1.3', 'Almari bhi <b>SAAF…</b> ✨', 58, 'c10+2.6') + BUB(540, 375, 'c10+2.6', 'Saal ki shuruaat <b>KAMAAI</b> se! 😄', 48),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { const w = t > T('c10') + .75 && t < T('c10') + 1.3; life('s10m', t, { mouth: w ? 'grin' : talkMouth(t, t > T('c10') + .7 && t < T('c11') - .3), brows: 'up', look: [w ? 0 : .7, 0], tilt: Math.sin(t * 3) * 4, R: w ? EARH : [80, -20], hR: 'open', L: w ? EARH : DOWN, hL: 'open', seed: 41 }); }
});

// ================= S11 midnight: calendar flips to 1 January 2027, fireworks =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#1B2350"/><rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#2B3570"/><path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="6"/>` + [...Array(26)].map((_, i) => `<circle class="twinkle" cx="${(i * 173) % 1080}" cy="${80 + (i * 97) % 980}" r="${3 + i % 3}" fill="#FFF3C4" style="animation-delay:${(i % 7) * .2}s"/>`).join('') + fireworksSVG('s11f', [[230, 170, '#F06A9A', 115], [850, 180, '#F2C14E', 120], [90, 340, '#6FC3E8', 85], [990, 350, '#C9A0F2', 85], [540, 150, '#7FD08A', 105]]) + `<g transform="translate(540,690)"><g id="s11a">${calendarSVG('s11x', 'DECEMBER', '31')}</g><g id="s11b">${calendarSVG('s11y', 'JAN 2027', '1')}</g></g>` + stand('s11k', KO, 270, feet(.74), .74) + stand('s11m', MU, 810, feet(.74), .74) + confettiSVG('s11c', 40),
  html: LBL('c11', 'Naya saal · Nayi <span class="hl">ALMARI</span> ✨', 'c11+1.8', 340, 54) + LBL('c11+1.8', 'NAYI <span class="hl">KAMAAI!</span> 🎆', '', 340, 64),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1300,
  upd(t) { const k = clamp((t - T('c11') - .15) / .5); $('s11a').setAttribute('transform', `scale(1,${Math.max(.001, 1 - k * 2)})`); op($('s11a'), k < .5 ? 1 : 0); $('s11b').setAttribute('transform', `scale(1,${clamp(k * 2 - 1, .001, 1)})`); op($('s11b'), k < .5 ? 0 : 1); fireworksAnim('s11f', 5, t, T('c11') + .35); confettiFall('s11c', t, T('c11') + .5, 40, W, 1150);
    life('s11k', t, { mouth: talkMouth(t, t < T('c12') - .3) === 'smile' ? 'grin' : talkMouth(t, t < T('c12') - .3), brows: 'up', look: [.3, -.3], tilt: Math.sin(t * 6) * 5, L: UP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); life('s11m', t, { mouth: 'grin', brows: 'up', look: [-.3, -.3], tilt: Math.sin(t * 5) * 4, R: UP, hR: 'open', L: CLASP, hL: 'open', seed: 41 }); }
});

// ================= S12 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, wornGridScreen('s12a', KOMAL_WORN))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c12+1.1') + flash('s12fl'),
  html: LBL('c12', 'Woh <span class="hl">app</span>? 🤔', 'c12+1.1') + `<div class="title" style="top:340px;font-size:88px" data-t="c12+1.1">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($('s12a-t' + i), 1); },
  upd(t) { wornGridPose('s12a', 4); tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c12') + 1.1, .3)); flashAt('s12fl', t, T('c12') + 1.1, .6); }
});

// ================= S13 the invitation: "Aap bhi…" → "Plans ₹49 se shuru! ✨" =================
addScene('c13', 'c15', {
  svg: GREEN('s13r') + `<g transform="translate(720,860) scale(.76)">${phoneSVG('s13p', 0, 0, 560, 1000, wornGridScreen('s13a', KOMAL_WORN))}</g>` + stand('s13k', KO, 220, feet(.82), .82) + `<g transform="translate(720,1080)"><g id="s13f" opacity="0"><rect x="-235" y="-145" width="470" height="266" rx="44" fill="${C.red}" stroke="${C.gold}" stroke-width="11"/><text y="-72" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">Plans</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="118" fill="${C.gold}">₹49</text><text y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">se shuru</text></g></g>`,
  html: LBL('c13', 'Aap bhi outfits <span class="hl">LIST</span> karo! 👗', 'c14', 325, 54) + LBL('c14', 'Plans <span class="hl">₹49</span> se shuru! ✨', '', 325, 62),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1300,
  init() { op($('s13a-real'), 1); for (let i = 0; i < 4; i++) op($('s13a-t' + i), 1); },
  upd(t) { wornGridPose('s13a', 4); tf($('s13r'), 690, 860, 1, t * 5); popIn('s13f', t, T('c14') + .1); life('s13k', t, { mouth: talkMouth(t, t < T('c15') - .3), brows: 'up', look: [t < T('c13') + 1 ? 0 : .5, 0], tilt: Math.sin(t * 4) * 4, R: [80, -30], hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});

// ================= S14 end card: Komal and Mummy; comment box types RENT =================
addScene('c15', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s14r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s14k', KO, 345, feet(.74), .74) + stand('s14m', MU, 735, feet(.74), .74) + `<g transform="translate(540,470)"><g data-t="c15" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c15', 'Comment karo <span class="hl">RENT</span> 👇', '', 320, 60) + `<img id="s14wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('s14r'), 540, 900, 1, t * 6); life('s14k', t, { mouth: talkMouth(t, t < VOICE_END), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); life('s14m', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 41 }); commentType('s14cb', t, T('c15') + .55, 'RENT', 700, 7); }
});

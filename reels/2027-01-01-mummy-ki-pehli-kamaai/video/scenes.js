// ===== Mummy ki zindagi ki PEHLI kamaai 🥹 (female: Hetal, one voice) =====
// Hetal (HETAL_NY), Mummy (MUMMY_NY.home; .wedding = the 28-year-old saree, worn), Papa (PAPA_DN). No rupee amounts or payout dates.
// App = "? ? ?" until the reveal (c15). The silent moment (30.5-32.2 s) has no voice, no label and no caption.
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const flashAt = (id, t, at, k = .9) => { const f = t - at; op($(id), f > 0 && f < .3 ? (1 - f / .3) * k : 0); };
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 48) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 48, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const BG = (id, col, ros, x = 540) => `<rect width="${W}" height="${H}" fill="${col}"/>` + rosettes(id, x, 880, .15, ros);
const EARH = [122, 127], UP = [118, 42], DOWN = [9, -14], PT = [80, -30];

const HT = HETAL_NY, MU = MUMMY_NY.home, MW = MUMMY_NY.wedding, PA = PAPA_DN;
const HPH = (id, x, y, sc = 1) => `<g transform="translate(${x},${y}) scale(${sc})">${bothHandsPhoneSVG(id)}</g>`;
const SILK = sc => foldedSilkSVG('#8A1538', C.gold, sc);
// the saree's listing page: "? ? ?" header, the real header fades in at the reveal
const LISTING = (id) => `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><g transform="translate(0,-60)"><g id="${id}-l">${wornPhotoSVG(id + '-f', MW, 470, 600, '#FBE3C0')}</g></g><text y="306" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">Shaadi ki Saree</text><g transform="translate(0,384)"><g id="${id}-b"><rect x="-160" y="-46" width="320" height="92" rx="46" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="17" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">Listed ✓</text></g></g>`;
const listPose = id => life(id + '-f-m', 2, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: -3, R: CLASP, hR: 'open', L: DOWN, sway: 0, seed: 41 });

// ================= S1 hook: Mummy holds her phone with both hands, eyes welling; Hetal beside her 🥹 =================
addScene(0, 'c3', {
  svg: HOME('s1h') + `<g transform="translate(925,600) scale(.72)">${calendarSVG('s1c', 'JAN 2027', '1')}</g>` + stand('s1m', MU, 320, feet(.86), .86) + HPH('s1p', 320, 815) + stand('s1t', HT, 700, feet(.8), .8),
  html: `<div class="title" style="top:315px;font-size:56px" data-t="-1">Mummy ki zindagi ki<br><span class="g">PEHLI KAMAAI</span> 🥹</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1300,
  upd(t) {
    op($('s1p-ok'), 1); tears('s1m', t, true); life('s1m', t, { mouth: 'smile', brows: 'worry', look: [0, .8], tilt: Math.sin(t * 1.6) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', sway: .3, seed: 41 });
    life('s1t', t, { mouth: talkMouth(t, true), brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 2) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S2 montage: cooking, sweeping, homework — "Hamesha ghar SAMBHALA 💕" =================
const S2C = ['#FCE3C0', '#DDEBF2', '#E9E3F7'], S2F = ['#D9A25F', '#8FB2C4', '#B3A3DA'];
addScene('c3', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="${C.woodDark}"/>` + [0, 1, 2].map(i => `<g transform="translate(${i * 360},0)"><g id="s2w${i}" opacity="0"><rect width="360" height="${H}" fill="${S2C[i]}"/><rect y="${FLOOR}" width="360" height="${H - FLOOR}" fill="${S2F[i]}"/>${i ? `<path d="M0,0 V${H}" stroke="#fff" stroke-width="12"/>` : ''}</g></g>`).join('') +
    `<g id="s2q0" opacity="0"><g transform="translate(278,${FLOOR + 20}) scale(.86)">${cookStationSVG('s2k')}</g>` + stand('s2a', MU, 135, feet(.56), .56) + `</g><g id="s2q1" opacity="0"><g transform="translate(655,${FLOOR - 185})"><g id="s2j">${jhaaduSVG()}</g></g>` + stand('s2b', MU, 520, feet(.56), .56) + `</g><g id="s2q2" opacity="0"><g transform="translate(1000,765) scale(.36)">${homeworkCopySVG()}</g>` + stand('s2d', HT.kid, 990, feet(.4), .4) + stand('s2c', MU, 830, feet(.56), .56) + `</g>`,
  html: BUB(180, 560, 'c3+0.1', '🍲 <b>Khana</b>', 38) + BUB(540, 560, 'c3+0.8', '🧹 <b>Safai</b>', 38) + BUB(900, 560, 'c3+1.5', '📚 <b>Padhai</b>', 38) + LBL('c3', 'Hamesha ghar <span class="hl">SAMBHALA</span> 💕', '', 340, 54),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) {
    [0, .7, 1.4].forEach((a, i) => { const k = P(t, T('c3') + a, .3); op($('s2w' + i), k); op($('s2q' + i), k); });
    tf($('s2k-st'), 0, Math.sin(t * 3) * 6); const sw = Math.sin(t * 7); tf($('s2j'), 0, 0, 1, sw * 14);
    life('s2a', t, { mouth: 'smile', brows: 'up', look: [.7, .4], R: [84 + Math.sin(t * 6) * 8, -20], hR: 'fist', L: DOWN, sway: .4, seed: 41 });
    life('s2b', t, { mouth: 'smile', brows: 'up', look: [.6, .5], R: [70 + sw * 5, -40], hR: 'fist', L: DOWN, sway: .4, seed: 42 });
    life('s2c', t, { mouth: 'smile', brows: 'up', look: [.8, .5], R: CLASP, hR: 'open', L: CLASP, hL: 'open', sway: .4, seed: 43 });
    life('s2d', t, { mouth: 'grin', brows: 'up', look: [-.7, -.3], R: DOWN, L: DOWN, sway: .4, seed: 5 });
  }
});

// ================= S3 the old trunk opens: her wedding saree, 28 years 🥻 =================
addScene('c5', 'c7', {
  svg: HOME('s3h') + `<g id="s3gl" opacity="0"><circle cx="700" cy="800" r="330" fill="url(#glow)"/></g><g transform="translate(700,${FLOOR + 14})">${steelTrunkSVG('s3t', 520, ['#C9B8A6', '#8A1538', '#B7C2B0', '#BFB3CC'])}</g><g transform="translate(700,760)"><g id="s3s" opacity="0">${SILK(1.7)}</g></g>` + stand('s3m', MU, 215, feet(.8), .8) + sparks([[500, 640], [900, 640], [700, 590]], 'c5+1.6'),
  html: LBL('c5', 'Shaadi ki <span class="hl">SAREE</span> 🥻', 'c6', 335, 56) + LBL('c6', '<span class="hl">28 SAAL</span> se trunk mein 😳', '', 335, 56),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    trunkOpen('s3t', P(t, T('c5') + .2, .7, E.out)); const k = P(t, T('c5') + .9, .7, E.out); op($('s3s'), k); tf($('s3s'), 0, lerp(180, 0, k) + Math.sin(t * 2) * 6, lerp(.6, 1, k)); op($('s3gl'), k * .9);
    life('s3m', t, { mouth: 'smile', brows: 'up', look: [.8, .2], tilt: 4 + Math.sin(t * 2) * 2, R: PT, hR: 'open', L: DOWN, seed: 41 });
  }
});

// ================= S4 last month: Hetal asks, "Mummy, ise RENT pe daal dein?" =================
addScene('c7', 'c8', {
  svg: HOME('s4h') + stand('s4t', HT, 270, feet(.82), .82) + stand('s4m', MU, 805, feet(.82), .82) + `<g transform="translate(540,860)"><g id="s4s">${SILK(.95)}</g></g>`,
  html: LBL('c7', '<span class="hl">PICHLE</span> mahine 📅', 'c7+1.35', 335, 54) + BUB(540, 335, 'c7+1.35', 'Mummy, ise <b>RENT</b> pe daal dein? 🤔', 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { tf($('s4s'), 0, Math.sin(t * 2.4) * 5); life('s4t', t, { mouth: talkMouth(t, t < T('c8') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'open', L: DOWN, seed: 5 }); life('s4m', t, { mouth: t > T('c7') + 2 ? 'o' : 'smile', brows: 'up', look: [-.7, .2], tilt: -4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 41 }); }
});

// ================= S5 Mummy laughs softly: "Itni PURANI saree kaun lega? 😅" =================
addScene('c8', 'c9', {
  svg: BG('s5r', '#FBE3E3', '#EFBFC4') + stand('s5m', MU, 400, feet(.86), .86) + `<g transform="translate(790,900)"><g id="s5s">${SILK(1.6)}</g></g>` + EMO('s5e', 620, 580, '😅', 84),
  html: BUB(540, 340, 'c8+0.9', 'Itni <b>PURANI</b> saree<br>kaun lega? 😅', 54),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { tf($('s5r'), 540, 880, 1, t * 6); popIn('s5e', t, T('c8') + 1.2); tf($('s5s'), 0, Math.sin(t * 2.4) * 5); life('s5m', t, { mouth: talkMouth(t, t < T('c9') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 5) * 5, R: PT, hR: 'open', L: CLASP, hL: 'open', seed: 41 }); }
});

// ================= S6 comments: Mummy ne kabhi apne liye kamaya? 👇 =================
addScene('c9', 'c10', {
  svg: BG('s6r', '#FCE9C8', '#EFCB8B') + stand('s6p', HT, 220, feet(.7) - 60, .7) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Kabhi nahi 🥺', 'Ab kamaayengi 💪', 'Meri Mummy ❤️'])}</g>`,
  html: LBL('c9', 'Mummy ne <span class="hl">APNE LIYE</span> kamaya? 👇', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s6r'), 540, 880, 1, t * 6); commentChips('s6c', 3, t, T('c9') + .3, .6, -60, 1080); life('s6p', t, { mouth: talkMouth(t, t < T('c10') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 5 }); }
});

// ================= S7 the app "? ? ?": the saree, worn in the photo, Listed ✓ in Mummy's name =================
addScene('c10', 'c11', {
  svg: HOME('s7h') + `<g transform="translate(715,840) scale(.76)">${phoneSVG('s7p', 0, 0, 560, 1000, LISTING('s7a'))}</g>` + stand('s7m', HT, 215, feet(.8), .8),
  html: LBL('c10', 'Ek <span class="hl">APP</span> pe… 📲', 'c10+1.8', 325, 54) + LBL('c10+1.8', '<span class="hl">MUMMY KE NAAM</span> se 💕', '', 325, 56),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { listPose('s7a'); popIn('s7a-l', t, T('c10') + .2); popIn('s7a-b', t, T('c10') + 1.15); life('s7m', t, { mouth: talkMouth(t, t < T('c11') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: PT, hR: 'point', L: DOWN, seed: 5 }); }
});

// ================= S8 today, 1 January 2027: the notification 🔔 =================
addScene('c11', 'c12', {
  svg: HOME('s8h') + `<g transform="translate(735,840)"><g id="s8b"><g transform="scale(.76)">${phoneSVG('s8p', 0, 0, 560, 1000, bookingNotifScreen('s8n'))}</g></g></g>` + stand('s8t', HT, 215, feet(.8), .8) + confettiSVG('s8c', 26),
  html: LBL('c11', 'Naye saal ka <span class="hl">PEHLA DIN</span> 🎆', 'c11+3.4', 325, 52) + LBL('c11+3.4', '🔔 Booking <span class="hl">CONFIRMED!</span>', '', 325, 56),
  noWm: true, cam: [1, 1.04], fy: 870, capY: 1264,
  upd(t) {
    const a = T('c11') + 2.3, g = t > a; popIn('s8n-n', t, a); tf($('s8b'), 0, 0, 1, g && t < a + .9 ? Math.sin(t * 40) * 2 : 0); confettiFall('s8c', t, T('c11') + 3.4, 26, W, 1150);
    life('s8t', t, { mouth: g ? (t > a + 1 ? 'big' : 'o') : talkMouth(t, true), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: g ? CLASP : PT, hR: 'open', L: g ? CLASP : DOWN, hL: 'open', seed: 5 });
  }
});

// ================= S9 the silent moment: Mummy and the phone, no labels; then no caption at all =================
const quiet = (p, z0, z1, o) => Object.assign({
  svg: HOME(p + 'h') + `<circle cx="540" cy="820" r="430" fill="url(#glow)" opacity=".55"/>` + stand(p + 'm', MU, 540, feet(.94), .94) + HPH(p + 'p', 540, 785, 1.1),
  noWm: true, cam: [z0, z1], fy: 820, capY: 1320,
  upd(t) { op($(p + 'p-ok'), 1); tears(p + 'm', t, t > T('c12') + 1.2); life(p + 'm', t, { mouth: 'smile', brows: 'worry', look: [0, .8], tilt: Math.sin(t * 1.2) * 2.5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', sway: .3, seed: 41 }); }
}, o || {});
addScene('c12', 'c12+2.55', quiet('s9', 1, 1.03));
addScene('c12+2.55', 'c13', quiet('s9q', 1.03, 1.05, { noCap: true }));

// ================= S10 softly: "28 saal mein PEHLI baar… ye kamaai MERI hai" 🥹 =================
addScene('c13', 'c14', {
  svg: HOME('s10h') + `<circle cx="400" cy="820" r="430" fill="url(#glow)" opacity=".5"/>` + stand('s10m', MU, 335, feet(.86), .86) + stand('s10t', HT, 755, feet(.8), .8) + HPH('s10p', 335, 815) + EMO('s10e', 560, 570, '💕', 76),
  html: BUB(540, 330, 'c13+1.3', '28 saal mein <b>PEHLI</b> baar…', 52, 'c13+3.1') + BUB(540, 330, 'c13+3.1', 'Ye kamaai <b>MERI</b> hai 🥹', 60),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1264,
  upd(t) {
    op($('s10p-ok'), 1); popIn('s10e', t, T('c13') + 3.3); tears('s10m', t, true); const sp = t > T('c13') + 1.2 && t < T('c14') - .3;
    life('s10m', t, { mouth: talkMouth(t, sp), brows: 'worry', look: [t > T('c13') + 3 ? .7 : 0, t > T('c13') + 3 ? 0 : .6], tilt: 3 + Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', sway: .4, seed: 41 });
    life('s10t', t, { mouth: 'smile', brows: 'worry', look: [-.7, 0], tilt: -5 + Math.sin(t * 2) * 2, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 5 });
  }
});

// ================= S11 that evening: a gift for Papa 🎁 =================
addScene('c14', 'c15', {
  svg: HOME('s11h', { night: true, lampX: 540 }) + stand('s11m', MU, 285, feet(.84), .84) + stand('s11p', PA, 795, feet(.86), .86) + `<g transform="translate(540,900)"><g id="s11g"><g transform="scale(.62)">${giftBoxSVG('s11x', '#E2384D')}</g></g></g>` + EMO('s11e', 640, 575, '🥹', 80),
  html: LBL('c14', '🌙 Us <span class="hl">SHAAM</span>…', 'c14+1.4', 335, 54) + LBL('c14+1.4', 'Apni <span class="hl">PEHLI KAMAAI</span> se 💕', 'c14+2.85', 335, 54) + LBL('c14+2.85', '<span class="hl">PAPA</span> ke liye gift 🎁', '', 335, 58),
  noWm: true, cam: [1, 1.05], fy: 870, capY: 1264,
  upd(t) {
    const g = t > T('c14') + 2.2; tf($('s11g'), 0, Math.sin(t * 2.6) * 4, 1); popIn('s11e', t, T('c14') + 2.9); op($('s11x-pop'), P(t, T('c14') + 2.85, .3));
    life('s11m', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: 3 + Math.sin(t * 3) * 3, R: PT, hR: 'open', L: DOWN, seed: 41 });
    life('s11p', t, { mouth: g ? 'grin' : 'o', brows: g ? 'worry' : 'up', look: [-.7, g ? 0 : .3], tilt: Math.sin(t * 3) * 3, L: PT, hL: 'open', R: g ? CLASP : DOWN, hR: 'open', seed: 61 });
  }
});

// ================= S12 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, LISTING('s12a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s12fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  upd(t) { listPose('s12a'); tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c15') + .9, .25)); flashAt('s12fl', t, T('c15') + .9, .6); }
});

// ================= S13 end card: Hetal, Mummy, Papa; comment box types RENT =================
addScene('c16', 9999, {
  svg: BG('s13r', '#FBF1DC', '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s13d', HT, 215, feet(.7), .7) + stand('s13p', MU, 540, feet(.7), .7) + stand('s13u', PA, 865, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c16', 'Mummy ke outfits bhi <span class="hl">RENT</span> pe do 💕', 'c17+1.1', 320, 44) + LBL('c17+1.1', '<span class="hl">MUMMY</span> ko bhejo 💕', '', 320, 56) + `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 880, 1, t * 6); const c = { L: CLASP, hL: 'open', R: CLASP, hR: 'open', brows: 'up' };
    life('s13d', t, Object.assign({ mouth: talkMouth(t, t < VOICE_END), look: [.2, 0], tilt: Math.sin(t * 2.4) * 3, seed: 5 }, c)); life('s13p', t, Object.assign({ mouth: 'grin', look: [0, 0], tilt: Math.sin(t * 2) * 3, seed: 41 }, c)); life('s13u', t, Object.assign({ mouth: 'grin', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, seed: 61 }, c));
    commentType('s13cb', t, T('c16') + 1.7, 'RENT', 700, 7);
  }
});

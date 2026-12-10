// ===== Mera bridal lehenga… kisi aur dulhan ki shaadi mein 👰 (soft, emotional; warm home colours; no stickers or fast
// cuts; the photo reveal opens slowly and gets room to breathe; female voice) =====
// Nidhi (NIDHI_B), husband Karan (KARAN_B), the renter bride Pooja (POOJA_B, only in her photo). The app is "ek app" /
// "? ? ?" until the reveal. No prices or amounts (brand).
const NB = NIDHI_B;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .15).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:44px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true }, o));
const PHOTO = mandapBG('pp', { fireX: 880 }) + stand('ppb', POOJA_B, 540, feet(.95), .95) + sparks([[330, 520], [760, 560]], '-1');
const MSG = ['"Didi, aapke lehenge mein', 'meri shaadi hui.', 'Thank you 🙏💕"'];
// the sofa: Nidhi (and Karan) as busts between the sofa's back and front
const sofa = (id, withK, nx = withK ? 400 : 540) => room(id, { noWindow: true, lamp: true, lampX: 900 }) + sofaBackSVG(540, FLOOR + 110) +
  bust(id + 'n', NB.home, nx, FLOOR + 110, 1.0) + (withK ? bust(id + 'k', KARAN_B, 720, FLOOR + 110, 1.0) : '') + `<g id="${id}ph">${phoneBackSVG(.42)}</g>` + sofaFrontSVG(540, FLOOR + 110);

// ================= S1 Nidhi on the sofa, looking at her phone, eyes filling — "Mera BRIDAL lehenga… kisi aur dulhan ne pehna 👰" =================
addScene(0, 'c4', {
  svg: sofa('s1', false),
  html: `<div class="title" style="top:390px;font-size:74px" data-t="-1">Mera <span class="g">BRIDAL</span> lehenga…<br><span style="font-size:60px">kisi aur dulhan ne pehna 👰</span></div>`,
  noWm: true, cam: [1, 1.08], fy: 900, capY: 1420,
  upd(t) {
    const N = life('s1n', t, { pivot: 0, mouth: t > T('c3') ? 'worry' : 'flat', brows: 'worry', look: [.5, .5], tear: P(t, 1, 3) * .3, tilt: -3, R: [60, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 1 });
    atHand('s1ph', 's1n', N.hr, 0, -30, 0);
  }
});

// ================= S2 close-up: the tear rolls — "Photo dekh ke main ro padi 🥹" =================
addScene('c4', 'c6', {
  svg: room('s2', { noWindow: true, lamp: true, lampX: 900, noPlant: true }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` + bust('s2n', NB.home, 540, FLOOR + 330, 1.5) + `<g id="s2ph">${phoneBackSVG(.6)}</g>`,
  html: LBL('c4', 'Photo dekh ke main <span class="hl">ro padi</span> 🥹'),
  noWm: true, cam: [1.02, 1.08], fy: 800, capY: 1440,
  upd(t) {
    const N = life('s2n', t, { pivot: 0, mouth: t > T('c5') ? 'sad' : 'worry', brows: 'worry', look: [.4, .5], tear: .3 + P(t, T('c5'), 1.2) * .7, tilt: -4, R: [60, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 1 });
    atHand('s2ph', 's2n', N.hr, 0, -40, 0);
  }
});

// ================= S3 flashback (full colour): Nidhi the bride at her mandap — "⏪ 2 saal pehle…", "Mera bridal lehenga 💕", "1 din ✓" =================
addScene('c6', 'c9', {
  svg: mandapBG('s3') + stand('s3n', NB.bride, 480, feet(.95), .95) + sparks([[250, 520], [760, 470], [300, 960]], 'c7') +
    `<g transform="translate(820,640)"><g data-t="c8" data-k="pop" data-out="c8+0.5">${flashSVG(90)}</g></g>` + flash('s3fl') + flashbackFrameSVG(),
  html: LBL('c6', '⏪ 2 saal pehle…', 'c7-0.05') + LBL('c7', 'Mera <span class="hl">bridal lehenga</span> 💕', 'c8-0.05') + LBL('c8', '<span class="hl">1 din</span> ✓'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  upd(t) {
    const f = t - T('c8'); op($('s3fl'), f > 0 && f < .3 ? (1 - f / .3) * .7 : 0);
    tf($('s3-fire'), 0, 0, 1 + Math.sin(t * 9) * .05, 0, 0, -60, 1 + Math.sin(t * 7) * .08);
    life('s3n', t, { mouth: t > T('c8') ? 'grin' : 'shy', brows: 'up', blush: .6, look: [.3, -.1], tilt: 3, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S4 the almari closes on the lehenga in its plastic cover — "2 saal se almari mein 🔒" =================
addScene('c9', 'c10', {
  svg: room('s4', { noWindow: true }) + almirahSVG('a4', 540, FLOOR + 62, 1.25) + `<g transform="translate(700,1100)"><g data-t="c9+0.8" data-k="pop"><text font-size="100">🔒</text></g></g>`,
  html: LBL('c9', '<span class="hl">2 saal</span> se almari mein 🔒'),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1420,
  init() { $('a4-inside').innerHTML = `<g transform="translate(0,-420)">${coverBagSVG(MAROON_BRIDAL, .62)}</g>`; },
  upd(t) { const o = 1 - P(t, T('c9') + .2, .6, E.io); tf($('a4-dL'), 0, 0, lerp(1, .13, o), 0, -150, 0, 1); tf($('a4-dR'), 0, 0, lerp(1, .13, o), 0, 150, 0, 1); }
});

// ================= S5 at the mirror: she holds the lehenga against herself, a small sad smile — "Ab fit bhi nahi aata 😅" =================
addScene('c10', 'c11', {
  svg: room('s5', { noWindow: true, plantX: 90 }) + `<g transform="translate(800,${FLOOR})">${standMirrorSVG('s5m')}</g>` + stand('s5n', NB.home, 420, feet(.9), .9) + `<g id="s5h">${lehengaHangerSVG('', MAROON_BRIDAL, .78)}</g>`,
  html: LBL('c10', 'Ab <span class="hl">fit bhi nahi</span> aata 😅'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    const N = life('s5n', t, { mouth: 'smile', brows: 'worry', look: [.8, 0], tilt: 5, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    atHand('s5h', 's5n', N.hl, 10, -40, 0);
  }
});

// ================= S6 montage: the almari opens… she looks… it closes (three times) — "Har baar… 😔" =================
const bump = (t, t0, d) => P(t, t0, .25, E.out) - P(t, t0 + d, .25, E.io);
addScene('c11', 'c14', {
  svg: room('s6', { noWindow: true }) + almirahSVG('a6', 640, FLOOR + 62, 1.15) + stand('s6n', NB.home, 250, feet(.86), .86),
  html: LBL('c11', '<span class="hl">Har baar</span>… 😔'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  init() { $('a6-inside').innerHTML = `<g transform="translate(0,-420)">${coverBagSVG(MAROON_BRIDAL, .58)}</g>`; },
  upd(t) {
    const o = Math.max(bump(t, T('c11'), .9), bump(t, T('c12') - .1, .7), bump(t, T('c13'), .7));
    tf($('a6-dL'), 0, 0, lerp(1, .13, o), 0, -150, 0, 1); tf($('a6-dR'), 0, 0, lerp(1, .13, o), 0, 150, 0, 1);
    life('s6n', t, { mouth: o > .5 ? 'sad' : 'flat', brows: 'worry', look: [.9, -.1], tilt: o > .5 ? -4 : 0, R: o > .2 ? [110, -50] : [9, -14], hR: 'open', L: [9, -14], seed: 1 });
  }
});

// ================= S7 Karan beside her on the sofa — "Kisi ke kaam aa jaye toh? 🤔" =================
addScene('c14', 'c16', {
  svg: sofa('s7', true),
  html: pillH(720, 560, 'c15', 'Kisi ke <span class="hl">kaam</span> aa jaye toh? 🤔', 'gold') + LBL('c14', 'Ek din <span class="hl">Karan</span> bola…', 'c15-0.05'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    const say = t > T('c15');
    life('s7n', t, { pivot: 0, mouth: say ? 'o' : 'flat', brows: say ? 'up' : 'worry', look: [.7, 0], tilt: 3, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    life('s7k', t, { pivot: 0, mouth: say ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.7, 0], tilt: -4, L: say ? [100, -60] : [9, -14], hL: 'open', R: [9, -14], seed: 2 });
    op($('s7ph'), 0);
  }
});

// ================= S8-S9 her phone: the app ("? ? ?"): Photo → Size → Rent → Ready ✅ → listing card; then "🔔 Booking ✓" =================
addScene('c16', 'c20', {
  svg: room('s8', { noWindow: true, noPlant: true }) + `<circle cx="600" cy="860" r="520" fill="url(#glow)" opacity=".6"/>` +
    `<g transform="translate(620,850) scale(.95)">${phoneSVG('s8ph', 0, 0, 560, 1000, listScreen('s8a', MAROON_BRIDAL))}</g>` + bust('s8n', NB.home, 180, FLOOR + 260, .9) +
    `<g id="s8nt" opacity="0">${notifSVG('🔔 Booking ✓', 'Maroon Bridal Lehenga', 640)}</g>`,
  html: LBL('c16', 'Photo · Size · <span class="hl">Rent</span> 📲', 'c18+0.4') + LBL('c18+0.45', 'List kar diya ✅', 'c19-0.05') + LBL('c19', 'Kuch din baad… <span class="hl">booking!</span> 🔔'),
  noWm: true, cam: [1, 1.04], fy: 850, capY: 1420,
  upd(t) {
    [T('c16') + .2, T('c17'), T('c17') + .7, T('c18') + .3].forEach((a, i) => op($(`s8a-s${i}`), P(t, a, .2)));
    op($('s8a-card'), P(t, T('c18') + .5, .3));
    const n = P(t, T('c19') + .1, .35, E.out); op($('s8nt'), n); tf($('s8nt'), 600, lerp(380, 470, n), .95);
    life('s8n', t, { pivot: 0, mouth: t > T('c19') ? 'grin' : 'smile', brows: 'up', look: [.8, -.3], tilt: 4, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S10 a week of days flips by — "1 hafte baad… 📅" → a new message with a photo =================
addScene('c20', 'c23', {
  svg: room('s10', { noWindow: true }) + `<g transform="translate(330,820) scale(1.15)"><rect x="-150" y="-170" width="300" height="320" rx="20" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-150,-150 Q-150,-170 -130,-170 L130,-170 Q150,-170 150,-150 L150,-90 L-150,-90 Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><text y="-116" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">📅 DIN</text>` +
    `<text id="s10d" y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="${C.text}">1</text></g>` +
    bust('s10n', NB.home, 760, FLOOR + 200, 1.05) + `<g id="s10ph">${phoneBackSVG(.45)}</g>` +
    `<g id="s10nt" opacity="0">${notifSVG('Pooja 👰', '📷 Photo · Didi… 🙏', 620)}</g>`,
  html: LBL('c20', '<span class="hl">1 hafte</span> baad… 📅'),
  noWm: true, cam: [1, 1.04], fy: 850, capY: 1420,
  upd(t) {
    $('s10d').textContent = 1 + Math.floor(P(t, T('c20'), 1.1) * 6);
    const n = P(t, T('c21') + .1, .35, E.out); op($('s10nt'), n); tf($('s10nt'), 600, lerp(440, 520, n), .95);
    const N = life('s10n', t, { pivot: 0, mouth: t > T('c22') ? 'o' : 'flat', brows: t > T('c21') ? 'up' : 'norm', look: t > T('c21') ? [0, .5] : [-.7, -.2], R: [60, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 1 });
    atHand('s10ph', 's10n', N.hr, 0, -30, 0, 1 + (t > T('c21') + .1 && t < T('c21') + .6 ? Math.sin(t * 60) * .04 : 0));
  }
});

// ================= S11 THE REVEAL (slow, no label): the photo opens — Pooja smiling at her mandap in the SAME maroon lehenga; the message types in =================
addScene('c23', 'c30', {
  svg: `<rect width="${W}" height="${H}" fill="#F6E3CF"/>` + rosettes('s11r', 540, 860, .12, C.gold) + `<circle cx="540" cy="860" r="560" fill="url(#glow)" opacity=".8"/>` +
    `<g id="s11p"><g transform="scale(1.02)">${phoneSVG('s11ph', 0, 0, 560, 1000, photoChatScreen('s11c', PHOTO, 'Pooja', MSG))}</g></g>` + floatHeartsSVG('s11h', 6, 540, 1450),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    tf($('s11r'), 540, 860, 1, t * 4);
    const k = P(t, T('c23') + .1, 2.4, E.io); photoOpen('s11c', k);
    tf($('s11p'), 540, lerp(830, 790, k), 1);
    op($('s11c-mb'), P(t, T('c26'), .4)); MSG.forEach((_, i) => op($(`s11c-m${i}`), P(t, [T('c27'), T('c28'), T('c29')][i], .5)));
    for (let i = 0; i < 6; i++) { const q = (t - T('c28') - i * .35) / 2.6; const el = $(`s11h-h${i}`); op(el, q > 0 && q < 1 ? Math.min(1, q * 5, (1 - q) * 3) * .9 : 0); tf(el, (i % 2 ? 1 : -1) * (360 + i * 15), -q * 520, 1); }
  }
});

// ================= S12 phone to her chest, crying and smiling; Karan's arm round her — "Mera lehenga… ab DO dulhanon ki yaad hai 💕" =================
addScene('c30', 'c32', {
  svg: sofa('s12', true, 430) + floatHeartsSVG('s12h', 6, 560, 1000),
  html: LBL('c30', 'Mera lehenga… ab <span class="hl">DO dulhanon</span> ki yaad hai 💕', '', 300),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) {
    const N = life('s12n', t, { pivot: 0, mouth: 'smile', brows: 'worry', closed: true, tear: 1, tilt: 6, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    atHand('s12ph', 's12n', N.hl, 10, 10, -10, 1.1);
    life('s12k', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [-.6, .2], tilt: -6, L: [120, -80], hL: 'open', R: [9, -14], seed: 2 });
    for (let i = 0; i < 6; i++) { const q = (t - T('c30') - i * .3) / 2.4; const el = $(`s12h-h${i}`); op(el, q > 0 && q < 1 ? Math.min(1, q * 5, (1 - q) * 3) * .9 : 0); tf(el, (i % 2 ? 1 : -1) * (140 + i * 30), -q * 420, 1); }
  }
});

// ================= S13 the question to viewers — "Aapka bridal lehenga abhi kahan hai? 👇" + comment chips =================
addScene('c32', 'c34', {
  svg: `<rect width="${W}" height="${H}" fill="#F8E6D2"/>` + rosettes('s13r', 540, 900, .14, C.gold) + stand('s13n', NB.home, 260, feet(.82), .82) +
    `<g transform="translate(560,0)">${commentChipsSVG('s13c', ['Almari mein 🔒', 'Mummy ke ghar 🏠', 'Pata nahi 🙈'])}</g>`,
  html: LBL('c32', 'Aapka bridal lehenga <span class="hl">abhi kahan</span> hai? 👇'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1420,
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    [0, 1, 2].forEach(i => { const el = $(`s13c-k${i}`); const k = P(t, T('c32') + .3 + i * .45, .3, E.out); op(el, k); tf(el, -20 + (i % 2) * 40, 620 + i * 150 + (1 - k) * 40, 1.25); });
    life('s13n', t, { mouth: talkMouth(t, true), brows: 'up', look: [.3, 0], tilt: 4, R: [70, -60], hR: 'open', L: [9, -14], seed: 1 });
  }
});

// ================= S14 the reveal: "Aur woh app?" — the phone's "? ? ?" softly turns into Anokhi Reet =================
addScene('c34', 'c36', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(560,880) scale(.85)">${phoneSVG('s14ph', 0, 0, 560, 1000, listScreen('s14a', MAROON_BRIDAL))}</g>` + sparks([[260, 560], [880, 520], [240, 1200], [900, 1220]], 'c35') + flash('s14fl'),
  html: LBL('c34', 'Woh <span class="hl">app</span>? 🤔', 'c35-0.05') + `<div class="title" style="top:320px;font-size:88px" data-t="c35">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1460,
  upd(t) {
    tf($('s14r'), 540, 860, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s14a-s${i}`), 1)); op($('s14a-card'), 1); op($('s14a-real'), P(t, T('c35'), .4));
    const f = t - T('c35'); op($('s14fl'), f > 0 && f < .35 ? (1 - f / .35) * .5 : 0);
  }
});

// ================= S15 pink end card: Nidhi full-body in her bridal lehenga; comment box types RENT; logo =================
addScene('c36', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F7C6D3"/>` + rosettes('s15r', 540, 900, .2, '#fff') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` +
    stand('s15n', NB.bride, 540, feet(.84), .84) + sparks([[260, 700], [820, 680], [300, 1100], [800, 1120]], 'c36+0.2') + floatHeartsSVG('s15h', 6, 540, 1200) +
    `<g transform="translate(540,470)"><g data-t="c37+0.6" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c36', 'Apna lehenga kisi ki shaadi ka <span class="hl">hissa</span> banao 💕', 'c38-0.05', 300) + LBL('c38', 'Comment <span class="hl">RENT</span> 👇') +
    `<img id="s15wm" style="position:absolute;left:430px;top:1590px;width:220px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1400,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s15r'), 540, 900, 1, t * 6);
    life('s15n', t, { mouth: 'grin', brows: 'up', blush: .5, look: [0, 0], tilt: 3, L: CLASP, R: WAVE(t, T('c38')), hL: 'open', hR: 'open', seed: 1 });
    commentType('s15cb', t, T('c38'), 'RENT', 700, 7);
    for (let i = 0; i < 6; i++) { const q = ((t - T('c36') - i * .5) % 3) / 3; const el = $(`s15h-h${i}`); op(el, t > T('c36') && q > 0 ? Math.min(1, q * 5, (1 - q) * 3) * .8 : 0); tf(el, (i % 2 ? 1 : -1) * (200 + i * 30), -q * 600, 1); }
  }
});

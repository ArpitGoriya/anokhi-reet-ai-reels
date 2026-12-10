// ===== Mehendi wali didi: "Is lehenge pe main TEESRI baar mehendi laga rahi hoon!" (female voice) =====
// Kinjal (KINJAL_M, parrot green lehenga with a pink border) narrates; Sonal the mehendi artist (SONAL_M). No amounts
// (brand). App = "ek app" / "? ? ?" until the reveal. New: mehendiDrapesBG, mehendiHandSVG, mehendiHandPhoto.
const KI = KINJAL_M, SO = SONAL_M;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const cone = id => `<g id="${id}"><g transform="scale(.9)">${mehendiConeSVG()}</g></g>`;
const LISTING = id => listScreen(id, GREEN_LEH_M, ['Green', 'Lehenga']);

// ================= S1 Sonal holds Kinjal's hand, cone frozen mid-air, eyes wide — "TEESRI baar mehendi?! 🌿😳" =================
addScene(0, 'c5', {
  svg: mehendiDrapesBG('s1') + bust('s1k', KI.green, 300, FLOOR + 210, 1.05) + bust('s1s', SO, 790, FLOOR + 210, 1.05) +
    `<g id="s1hw"><g transform="rotate(70)">${mehendiHandSVG(KI.green.skin, .8, { bangles: true })}</g></g>` + cone('s1c') + EMO('s1x', 860, 690, '😳', 80),
  html: `<div class="title" style="top:430px;font-size:76px" data-t="-1"><span class="g">TEESRI</span> baar<br>mehendi?! 🌿😳</div>` +
    BUB(540, 610, 'c3', 'Is lehenge pe <b>TEESRI baar</b>! 😳', 40),
  noWm: true, cam: [1, 1.07], fy: 900, capY: 1420,
  upd(t) {
    const K = life('s1k', t, { pivot: 0, mouth: t > T('c3') ? 'o' : 'smile', brows: t > T('c3') ? 'up' : 'norm', look: [.8, .2], tilt: 3, R: [100, -60], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    const p = toScene('s1k', K.hr); tf($('s1hw'), p[0] + 40, p[1] + 10, 1);
    const froze = t > T('c2');
    const S = life('s1s', t, { pivot: 0, mouth: froze ? (t > T('c3') ? talkMouth(t, t < T('c5')) : 'o') : 'smile', brows: froze ? 'up' : 'norm', look: [-.8, froze ? -.2 : .4], tilt: froze ? -6 : 0, R: [150, -100], hR: 'open', L: [100, -60], hL: 'open', seed: 6 });
    atHand('s1c', 's1s', S.hr, 0, -20, froze ? 0 : Math.sin(t * 8) * 8, 1);
    popIn('s1x', t, T('c2') + .2);
  }
});

// ================= S2 Kinjal winks — "Kyun? End mein twist hai 👀" =================
addScene('c5', 'c6', {
  svg: mehendiDrapesBG('s2') + bust('s2k', KI.green, 540, FLOOR + 200, 1.15),
  html: LBL('c5', 'Kyun? <span class="hl">End</span> mein twist hai 👀'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  upd(t) { life('s2k', t, { pivot: 0, mouth: 'grin', brows: 'up', wink: t > T('c5') + 1, look: [0, 0], tilt: -6, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 }); }
});

// ================= S3 flashback (full colour): her own mehendi, in the green lehenga — "Meri mehendi ka lehenga 💚" =================
addScene('c6', 'c8', {
  svg: mehendiSetBG('s3') + stand('s3k', KI.green, 540, feet(.86), .86) + sparks([[220, 640], [860, 620], [280, 980]], 'c6+0.3') + flashbackFrameSVG(),
  html: LBL('c6', '⏪ Pichle saal… <span class="hl">meri mehendi</span>', 'c7-0.05') + LBL('c7', 'Meri mehendi ka <span class="hl">lehenga</span> 💚'),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1420,
  upd(t) { life('s3k', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 4, L: [150, -150 + Math.sin(t * 6) * 12], R: [150, -150 - Math.sin(t * 6) * 12], hL: 'open', hR: 'open', seed: 1 }); }
});

// ================= S4 photos 📸 (flash) — "1 baar ✓" =================
addScene('c8', 'c9', {
  svg: mehendiSetBG('s4') + stand('s4k', KI.green, 540, feet(.86), .86) + `<g transform="translate(540,620)"><g id="s4f" opacity="0">${flashSVG(140)}</g></g>` + flash('s4fl') + flashbackFrameSVG(),
  html: LBL('c8', '<span class="hl">1 baar</span> ✓ · Photos 📸'),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1420,
  upd(t) {
    const k = (t - T('c8') - .3) % .7; const on = t > T('c8') + .3 && k < .15;
    op($('s4f'), on ? 1 : 0); op($('s4fl'), on ? .5 : 0);
    life('s4k', t, { mouth: 'grin', brows: 'up', closed: on, look: [0, 0], tilt: -6, R: [150, -150], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S5 into the almari 🔒 =================
addScene('c9', 'c10', {
  svg: homeBG('s5h', { noShelf: true }) + almirahSVG('s5al', 540, FLOOR, 1.35) + EMO('s5lk', 540, 640, '🔒', 120) + flashbackFrameSVG(),
  html: LBL('c9', 'Aur lehenga… <span class="hl">almari</span> mein 🔒'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  init() { $('s5al-inside').innerHTML = `<g transform="translate(0,-380)">${lehengaHangerSVG('', GREEN_LEH_M, .95)}</g>`; },
  upd(t) {
    const c = P(t, T('c9') + .3, .45, E.in); tf($('s5al-dL'), 0, 0, lerp(.13, 1, c), 0, -150, 0, 1); tf($('s5al-dR'), 0, 0, lerp(.13, 1, c), 0, 150, 0, 1);
    popIn('s5lk', t, T('c9') + .8);
  }
});

// ================= S6 home (white kurti): a bulb 💡 — "Kyun na RENT par de doon? 💡" =================
addScene('c10', 'c12', {
  svg: homeBG('s6h') + bust('s6k', KI.home, 540, FLOOR + 190, 1.1) + `<g id="s6bw" opacity="0"><g transform="scale(.55)">${ideaBulbSVG()}</g></g>`,
  html: LBL('c10', 'Phir maine socha… 🤔', 'c11-0.05') + LBL('c11', 'Kyun na <span class="hl">RENT</span> par de doon? 💡'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const idea = t > T('c11');
    life('s6k', t, { pivot: 0, mouth: idea ? 'grin' : 'flat', brows: idea ? 'up' : 'norm', look: [idea ? 0 : .5, idea ? -.4 : 0], tilt: idea ? -4 : 5, R: idea ? IDEA : THINK, hR: 'point', L: CLASP, hL: 'open', seed: 1 });
    op($('s6bw'), idea ? 1 : 0); tf($('s6bw'), 540, 520 + (1 - P(t, T('c11'), .35, E.back)) * 60, lerp(.4, 1, P(t, T('c11'), .35, E.back)));
  }
});

// ================= S7 photo → the app ("? ? ?"): "Green Lehenga · Rent par ✓" =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E9F5DE"/>` + rosettes('s7r', 540, 900, .14, '#9BC46A') + `<g transform="translate(540,880) scale(.9)">${phoneSVG('s7ph', 0, 0, 560, 1000, LISTING('s7l'))}</g>` +
    `<g transform="translate(540,880)"><g id="s7f" opacity="0">${flashSVG(160)}</g></g>`,
  html: LBL('c12', 'Photo 📸 · <span class="hl">ek app</span> pe ✓'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6); const f = t - T('c12') - .1; op($('s7f'), f > 0 && f < .2 ? 1 : 0);
    [0, 1, 2, 3].forEach(i => op($(`s7l-s${i}`), P(t, T('c12') + .3 + i * .2, .15)));
    op($('s7l-card'), P(t, T('c12') + 1.2, .25));
  }
});

// ================= S8 dark red card: "Asli TWIST! 🔥" =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s8r', 540, 900, .2, '#C0262D') + `<g transform="translate(540,900)"><g data-t="c13" data-k="pop">${burstStickerSVG('TWIST!', C.gold, 110)}</g></g>` + flash('s8fl'),
  html: `<div class="title" style="top:500px;font-size:100px" data-t="c13">Asli <span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1, 1.08], fy: 900, capY: 1420,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 20); const f = t - T('c13'); op($('s8fl'), f > 0 && f < .3 ? (1 - f / .3) * .7 : 0); }
});

// ================= S9 Sonal's phone: 3 mehendi hands, the same green-pink lehenga behind each — "Teeno mein MERA lehenga! 😳" =================
const HANDS = [mehendiHandPhoto(GREEN_LEH_M, '#F7E1A8', '#C98B62', undefined, -80, -14), mehendiHandPhoto(GREEN_LEH_M, '#F7D2DE', '#E0AE86', '#7A2E14', 70, 10), mehendiHandPhoto(GREEN_LEH_M, '#FBE3CF', '#A86E4E', '#5A2410', -10, -2)];
addScene('c14', 'c18', {
  svg: mehendiDrapesBG('s9') + `<rect width="${W}" height="${H}" fill="#2A1A10" opacity=".35"/>` + `<g transform="translate(540,880) scale(.95)">${phoneSVG('s9ph', 0, 0, 560, 1000, phoneGalleryScreen('s9g', HANDS, 'Mehendi 🌿'))}</g>` +
    `<g transform="translate(540,1180)"><g id="s9tag" opacity="0"><rect x="-260" y="-40" width="520" height="80" rx="40" fill="${C.red}" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">Same lehenga 👀 ×3</text></g></g>`,
  html: LBL('c14', 'Sonal didi ka <span class="hl">phone</span> 📱', 'c15-0.05') + LBL('c15', 'Mehendi <span class="hl">1 · 2 · 3</span> 🌿', 'c17-0.05') + LBL('c17', 'Teeno mein <span class="hl">MERA</span> lehenga! 😳'),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1420,
  upd(t) {
    const i = t < T('c15') ? -1 : t < T('c15') + 1.1 ? 0 : t < T('c16') + .4 ? 1 : 2;
    const at = [T('c15'), T('c15') + 1.1, T('c16') + .4][Math.max(0, i)];
    dslrShow('s9g', 3, i, P(t, at, .35));
    popIn('s9tag', t, T('c17') + .4, 1 + .05 * Math.sin(t * 8));
  }
});

// ================= S10 her phone: 🔔 Booking ✓ ×3 — "3 bookings 💰" → "Har booking = kamaai ✨" =================
addScene('c18', 'c22', {
  svg: homeBG('s10h') + bust('s10k', KI.home, 540, FLOOR + 230, 1.05) +
    [0, 1, 2].map(i => `<g transform="translate(540,${560 + i * 130})"><g id="s10n${i}" opacity="0">${notifSVG('Booking 🔔', 'Green Lehenga · Booked ✓', 680)}</g></g>`).join('') +
    [[170, 760], [910, 760], [200, 960], [880, 960]].map(([x, y], i) => EMO(`s10c${i}`, x, y, '💰', 76)).join(''),
  html: LBL('c18', 'Tab maine <span class="hl">phone</span> dekha… 📱', 'c20-0.05') + LBL('c20', '<span class="hl">3 bookings</span> 💰', 'c21-0.05') + LBL('c21', 'Har booking = <span class="hl">kamaai</span> ✨'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    [T('c18') + .5, T('c19'), T('c19') + .6].forEach((at, i) => popIn(`s10n${i}`, t, at));
    [0, 1, 2, 3].forEach(i => popIn(`s10c${i}`, t, T('c21') + i * .15, 1));
    const wow = t > T('c19') + .3;
    life('s10k', t, { pivot: 0, mouth: wow ? (t > T('c21') ? 'grin' : 'shock') : 'smile', brows: 'up', look: [0, -.4], tilt: wow ? -4 : 0, L: t > T('c21') ? [150, -150] : CLASP, R: t > T('c21') ? [150, -150] : CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S11 Sonal puts the cone down, shy — "Didi, meri nanad ki mehendi hai… ye lehenga milega? 🙏" · "Mehendi wali bhi CUSTOMER 😂" =================
addScene('c22', 'c26', {
  svg: mehendiDrapesBG('s11') + stand('s11k', KI.green, 300, feet(.82), .82) + stand('s11s', SO, 770, feet(.82), .82) + cone('s11c'),
  html: BUB(540, 400, 'c23', 'Didi, meri <b>nanad</b> ki mehendi hai…<br>ye lehenga <b>milega?</b> 🙏', 36, 'c25-0.05') +
    `<div class="title" style="top:430px;font-size:72px" data-t="c25">Mehendi wali bhi<br><span class="g">CUSTOMER</span> 😂</div>`,
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const down = t > T('c22') + .6, shy = t > T('c23');
    const S = life('s11s', t, { mouth: shy && t < T('c25') ? talkMouth(t, true) : 'shy', brows: shy ? 'worry' : 'up', look: [-.8, shy ? .3 : 0], tilt: shy ? -8 : 0, R: down ? CLASP : [100, -60], hR: 'open', L: down ? CLASP : [9, -14], hL: 'open', seed: 6 });
    if (!down) atHand('s11c', 's11s', S.hr, 0, -20, 0, 1); else tf($('s11c'), 960, FLOOR + 20, 1, 60);
    const laugh = t > T('c25');
    life('s11k', t, { mouth: laugh ? 'grin' : 'o', brows: 'up', closed: laugh, look: [.8, 0], tilt: laugh ? 8 : 0, R: laugh ? [40, -178] : [9, -14], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c26', 'c27', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12ph', 0, 0, 560, 1000, LISTING('s12l'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c26+0.9') + flash('s12fl'),
  html: LBL('c26', 'Woh <span class="hl">app</span>? 🤔', 'c26+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c26+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { [0, 1, 2, 3].forEach(i => op($(`s12l-s${i}`), 1)); op($('s12l-card'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12l-real'), P(t, T('c26') + .9, .3));
    const f = t - T('c26') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Kinjal (green lehenga) and Sonal, full body; comment box types RENT; logo =================
addScene('c27', 9999, {
  svg: mehendiDrapesBG('s13') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s13k', KI.green, 380, feet(.78), .78) + stand('s13s', SO, 710, feet(.78), .78) +
    sparks([[160, 720], [930, 720]], 'c27+0.2') + `<g transform="translate(540,450)"><g data-t="c27+0.5" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c27', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c29-0.05', 300, 40) + LBL('c29', 'Comment <span class="hl">RENT</span> 👇', '', 300) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s13k', t, { mouth: 'grin', brows: 'up', look: [.2, 0], L: WAVE(t, T('c27')), hL: 'open', R: [9, -14], seed: 1 });
    life('s13s', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], wink: t > T('c29'), R: [150, -40], hR: 'thumb', L: [9, -14], seed: 6 });
    commentType('s13cb', t, T('c29') + .1, 'RENT', 700, 7);
  }
});

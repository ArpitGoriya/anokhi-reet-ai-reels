// ===== Mere lehenge ne kya-kya dilaya (Mitali, her Mummy, chhoti behen Riya; female voice; app named only at the end) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tick = (x, y, at, r = 26) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><circle r="${r}" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M${-r * .45},0 L${-r * .1},${r * .35} L${r * .5},${-r * .35}" fill="none" stroke="#fff" stroke-width="${r * .24}" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const RED_LEH = { c: C.lehenga, d: C.lehengaDark, dupatta: '#E8C25E' };
const NOTE = (y, txt, at) => `<g transform="translate(540,${y})"><g data-t="${at}" data-k="slideR">${notifSVG('Booking ✓', txt, 640)}</g></g>`;
const COIN = (x, y, at) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="drop" data-bob="5">${coinSVG(0, 0, 36)}</g></g>`;
const TAG = (at, html) => pillH(540, 1190, at, html, 'gold');
// a small round icon badge (used for the "?" items and the question bubbles)
const iconBadge = (inner, q) => `<circle r="88" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>${inner}` + (q ? `<g transform="translate(62,-62)"><circle r="30" fill="${C.red}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">?</text></g>` : '');
const ICONS = {
  specs: specsSVG(.6),
  gym: dumbbellSVG(.55),
  trip: `<path d="M-60,40 L-14,-40 L10,0 L26,-20 L62,40 Z" fill="#5E9C6E" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-24,-22 L-14,-40 L-4,-22 Z" fill="#fff"/>`,
  gift: `<g transform="translate(0,52) scale(.42)">${giftBoxSVG('ic-g')}</g>`
};

// ================= S1 hook: Mitali and her red lehenga, with mystery items floating round — "ye sab DILA diya" =================
const FLOAT = [['specs', 170, 600], ['gym', 910, 540], ['trip', 150, 1060], ['gift', 940, 1120]];
addScene(0, 'c3', {
  svg: room('s1', { noWindow: false, winX: 540 }) + `<g transform="translate(360,780)"><g id="s1l">${lehengaHangerSVG('', RED_LEH, .95)}</g></g>` + stand('s1m', MITALI.home, 760, feet(.76), .76) +
    FLOAT.map(([k, x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c1+${(.3 + i * .25).toFixed(2)}" data-k="pop" data-bob="9">${iconBadge(ICONS[k], true)}</g></g>`).join(''),
  html: `<div class="title" style="top:380px;font-size:62px" data-t="-1">Ek lehenga… aur usne<br>ye sab <span class="g">DILA</span> diya 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    tf($('s1l'), 0, 0, 1, Math.sin(t * 1.5) * 3);
    life('s1m', t, { speak: true, mouth: t > T('c2') ? 'grin' : undefined, brows: 'up', look: [-.6, -.2], L: [9, -14], R: t > T('c2') ? [150, -60] : [100, -40], hR: 'open', tilt: 4, seed: 2 });
  }
});

// ================= S2 flashback: worn once, then locked in the almari =================
addScene('c3', 'c6', {
  svg: room('s2') + SEPIA_DEF + `<g filter="url(#sepia)">` + almirahSVG('s2a', 540, FLOOR + 20, 1.45) + `</g>` +
    `<g transform="translate(540,1040)"><g data-t="c5" data-k="pop">${lockSVG()}</g></g>`,
  html: pillH(540, 330, 'c3+0.3', '<span class="hl">1 baar</span> pehna · phir almari 🔒', 'maroon'),
  noWm: true, cam: [1, 1.04], fy: 800, tin: .3, trans: 'fade',
  init(s) { $('s2a-inside').innerHTML = `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/><g transform="translate(0,-420)">${coveredLehengaSVG(C.lehenga, C.lehengaDark, .32)}</g>`; },
  upd(t) { doors('s2a', 1 - P(t, T('c5'), .6, E.io)); }
});

// ================= S3 "ek baar try karte hain": Photo → Rent → Ready (no app name yet) =================
function listRow(y, txt, at) {
  return `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-220" y="-40" width="440" height="80" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
    `<text x="-190" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text></g></g>` + tick(180, y, at, 24);
}
function listingScreen(at) {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
    `<g transform="translate(0,-170)"><rect x="-150" y="-160" width="300" height="300" rx="20" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><g data-t="${at[0]}" data-k="fade">${lehengaHangerSVG('', RED_LEH, .6)}</g></g>` +
    listRow(80, '📸 Photo', at[0]) + listRow(180, '🏷️ Rent', at[1]) +
    `<g transform="translate(0,340)"><g data-t="${at[2]}" data-k="pop"><rect x="-200" y="-52" width="400" height="104" rx="52" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">Ready ✅</text></g></g>`;
}
addScene('c6', 'c9', {
  svg: room('s3', { noWindow: false, winX: 90 }) + `<g transform="translate(520,640)">${lehengaHangerSVG('', RED_LEH, .45)}</g>` + stand('s3m', MITALI.home, 260, feet(.74), .74) + `<g id="s3ph">${phoneBackSVG(.5)}</g>` +
    `<g transform="translate(780,840) scale(.64)"><g data-t="c6+0.2" data-k="pop">${phoneSVG('s3p', 0, 0, 560, 1000, listingScreen(['c7', 'c7+0.8', 'c8']))}</g></g>` +
    `<g transform="translate(360,620)"><g data-t="c7" data-k="pop" data-out="c7+0.5">${flashSVG(100)}</g></g>` + sparks([[600, 470], [1000, 480]], 'c8+0.3'),
  html: pillH(540, 330, 'c6', 'Ek baar <span class="hl">try</span> karte hain 🤞', 'gold', 'c7-0.05') +
    `<div class="pill" style="left:540px;top:330px" data-t="c7"><span>Photo</span><span data-t="c7+0.8" data-k="fade"> → <span class="hl">Rent</span></span><span data-t="c8" data-k="fade"> → Ready ✅</span></div>`,
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1340, tin: .2, trans: 'fade',
  upd(t) {
    const shoot = t > T('c7') - .3 && t < T('c8');
    const B = life('s3m', t, { speak: false, mouth: t > T('c8') ? 'grin' : 'smile', brows: 'up', look: shoot ? [.8, -.2] : [0, 0], R: shoot ? [120, -60] : [100, -100], hR: 'fist', L: [9, -14], seed: 2 });
    atHand('s3ph', 's3m', B.hr, 10, -40, shoot ? 0 : -10);
  }
});

// ================= S4 Booking 1: Mummy's new specs =================
addScene('c9', 'c13', {
  svg: room('s4', { noWindow: false, winX: 860 }) + NOTE(470, 'Booking 1 — Lehenga 👗', 'c9') + COIN(860, 620, 'c9+0.4') +
    stand('s4m', MITALI.home, 280, feet(.74), .74) +
    `<g data-t="c9" data-k="fade" data-out="c10+0.3">${stand('s4u0', MUMMY_MT, 680, feet(.76), .76)}</g>` +
    `<g data-t="c10+0.3" data-k="fade">${stand('s4u1', dress(MUMMY_MT, { glasses: true }), 680, feet(.76), .76)}</g>` +
    `<g transform="translate(470,700)"><g data-t="c10" data-k="pop" data-out="c10+0.4">${specsSVG(.7)}</g></g>` + sparks([[560, 620], [880, 760]], 'c10+0.5'),
  html: TAG('c10+0.4', '👓 Mummy ka <span class="hl">chashma</span> ✓'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1340, tin: .2, trans: 'fade',
  upd(t) {
    const got = t > T('c10') + .3;
    life('s4m', t, { mouth: 'grin', brows: 'up', look: [.8, 0], L: got ? CLASP : [9, -14], R: got ? CLASP : [120, -60], hR: 'open', seed: 2 });
    for (const id of ['s4u0', 's4u1']) life(id, t, { mouth: got ? 'grin' : 'flat', brows: got ? 'up' : 'worry', look: got ? [0, 0] : [0, .4], blush: got ? .4 : 0, L: got ? [120, -150] : [9, -14], hL: 'open', R: [9, -14], tilt: got ? -4 : 0, seed: 6 });
  }
});

// ================= S5 Booking 2: a month of gym =================
addScene('c13', 'c15', {
  svg: room('s5', { noWindow: false, winX: 90 }) + NOTE(470, 'Booking 2 — Lehenga 👗', 'c13') + COIN(860, 620, 'c13+0.4') +
    stand('s5m', MITALI.gym, 540, feet(.8), .8) + `<g id="s5d">${dumbbellSVG(.5)}</g>` + sparks([[260, 700], [820, 820]], 'c14'),
  html: TAG('c14', '💪 1 mahina <span class="hl">gym</span> ✓'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1340, tin: .2, trans: 'fade',
  upd(t) {
    const lift = (Math.sin(t * 5) + 1) / 2;
    const B = life('s5m', t, { mouth: 'grin', brows: 'sure', look: [0, 0], R: [lerp(60, 120, lift), lerp(-40, -150, lift)], hR: 'fist', L: [150, -60], hL: 'fist', seed: 2 });
    atHand('s5d', 's5m', B.hr, 0, 0, 0);
  }
});

// ================= S6 Bookings 3 + 4: weekend trip with friends, selfie =================
addScene('c15', 'c17', {
  svg: hillsBG('s6') + NOTE(430, 'Booking 3 — Lehenga 👗', 'c15') + NOTE(560, 'Booking 4 — Lehenga 👗', 'c15+0.6') +
    stand('s6f1', HARESH_BETA, 820, feet(.7), .7) + stand('s6f0', DIYA_B, 610, feet(.7), .7) + stand('s6m', MITALI.trip, 390, feet(.72), .72) + `<g id="s6ph">${phoneBackSVG(.42)}</g>`,
  html: TAG('c16', '🏔️ Weekend <span class="hl">trip</span> ✓'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1340, tin: .2, trans: 'fade',
  upd(t) {
    const B = life('s6m', t, { mouth: 'grin', brows: 'up', look: [-.5, -.6], L: [150, -160], hL: 'fist', R: [9, -14], tilt: 6, seed: 2 });
    atHand('s6ph', 's6m', B.hl, 0, -30, 10);
    life('s6f0', t, { mouth: 'grin', brows: 'up', look: [-.6, -.6], L: [9, -14], R: [150, -150], hR: 'open', tilt: -4, seed: 3 });
    life('s6f1', t, { mouth: 'grin', brows: 'up', look: [-.6, -.6], L: [9, -14], R: [150, -120], hR: 'point', tilt: -6, seed: 4 });
  }
});

// ================= S7 Booking 5: Riya's birthday gift =================
addScene('c17', 'c19', {
  svg: room('s7', { noWindow: false, winX: 860 }) + NOTE(470, 'Booking 5 — Lehenga 👗', 'c17') + COIN(860, 620, 'c17+0.4') +
    stand('s7m', MITALI.home, 320, feet(.76), .76) + stand('s7r', RIYA_M, 640, feet(.68), .68) +
    `<g transform="translate(860,${FLOOR + 10})"><g transform="scale(.7)">${giftBoxSVG('s7g')}</g></g>`,
  html: TAG('c18', '🎁 Riya ka <span class="hl">gift</span> ✓'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1340, tin: .2, trans: 'fade',
  upd(t) {
    const open = P(t, T('c18') + .2, .5, E.out);
    tf($('s7g-lid'), lerp(0, 30, open), lerp(0, -110, open), 1, lerp(0, 18, open)); op($('s7g-pop'), open);
    life('s7r', t, { mouth: open > .5 ? 'big' : 'grin', brows: 'up', look: open > .5 ? [-.8, 0] : [.6, .5], L: [9, -14], R: [140, -40], hL: 'open', hR: 'open', y: hop(t, T('c18') + .6, 18), seed: 7 });
    life('s7m', t, { mouth: 'grin', brows: 'up', look: [.8, 0], L: [9, -14], R: [150, -60], hR: 'open', tilt: -4, seed: 2 });
  }
});

// ================= S8 question to the viewers: what would you do with your outfit's earnings? =================
const ANS = [['Trip ✈️', 300, 640, 'c19+0.5'], ['Shopping 🛍️', 780, 640, 'c19+0.9'], ['Savings 💰', 300, 860, 'c20'], ['Mummy ke liye 💕', 780, 860, 'c20+0.4']];
addScene('c19', 'c21', {
  svg: room('s8') + bust('s8m', MITALI.home, 540, FLOOR + 140, .8) +
    ANS.map(([tx, x, y, at]) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop" data-bob="7"><ellipse rx="200" ry="74" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
      `<text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${tx.length > 12 ? 34 : 40}" fill="${C.text}">${tx}</text></g></g>`).join(''),
  html: `<div class="title" style="top:390px;font-size:52px" data-t="c19">Aap outfit ki kamaai se<br><span class="g">kya karoge?</span> 👇</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1380, tin: .2, trans: 'fade',
  upd(t) { life('s8m', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], L: [9, -14], R: t > T('c20') ? [150, -40] : [60, -100], hR: 'point', tilt: 4, seed: 2 }); }
});

// ================= S9 the twist: the lehenga is still in her almari, waiting for the next booking =================
addScene('c21', 'c25', {
  svg: room('s9', { noWindow: false, winX: 860 }) + almirahSVG('s9a', 360, FLOOR + 20, 1.25) + stand('s9m', MITALI.home, 800, feet(.76), .76) +
    sparks([[200, 640], [500, 600], [360, 900], [250, 1100]], 'c22+0.6'),
  html: pillH(540, 330, 'c21', 'Aur <span class="hl">sabse achhi</span> baat? 😏', 'gold', 'c22+0.4') +
    `<div class="title" style="top:360px;font-size:62px" data-t="c22+0.5">Aur lehenga?<br>Abhi bhi <span class="g">MERA</span> hai 😎</div>` +
    pillH(540, 1200, 'c24', 'Agli <span class="hl">booking</span> ka intezaar ⏳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1360, tin: .2, trans: 'fade',
  init(s) { $('s9a-inside').innerHTML = `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/><g id="s9l" transform="translate(0,-390)">${lehengaHangerSVG('', RED_LEH, .5)}</g>`; },
  upd(t) {
    doors('s9a', P(t, T('c22'), .7, E.io));
    const proud = t > T('c22') + .5;
    life('s9m', t, { speak: true, mouth: proud ? 'grin' : 'smile', brows: proud ? 'sure' : 'up', look: [-.8, 0], L: proud ? [150, -60] : [9, -14], hL: 'open', R: proud ? [40, -60] : [9, -14], hR: 'fist', tilt: proud ? 6 : 0, seed: 2 });
  }
});

// ================= S10 Anokhi Reet reveal + CTA: Comment RENT =================
addScene('c25', 'c27e+0.3', {
  svg: room('s10', { noWindow: false, winX: 90 }) + rosettes('s10r', 540, 760, .12, C.goldTan) +
    bust('s10m', MITALI.home, 540, FLOOR + 60, .95) + `<g id="s10p"><g transform="scale(.34)">${phoneSVG('s10ph', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arPostScreen('Anokhi Reet', 'Rent pe do ✨'))}</g></g>` +
    `<g transform="translate(540,520)"><g data-t="c27-0.3" data-k="pop">${commentBoxSVG('s10c', 720)}</g></g>`,
  html: pillH(540, 330, 'c25', '<span class="hl">Anokhi Reet</span> ✨', 'maroon', 'c26-0.05') + pillH(540, 330, 'c26', 'Apne outfits <span class="hl">rent pe</span> dene hain? 👗', 'gold', 'c27-0.35') +
    `<div class="title" style="top:350px;font-size:72px" data-t="c27">Comment <span class="g">RENT</span> 👇</div>`,
  cam: [1, 1.04], fy: 800, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s10r'), 540, 760, 1, t * 6);
    const B = life('s10m', t, { pivot: 0, speak: true, brows: 'up', look: t < T('c26') ? [-.3, .5] : [0, 0], R: [70, -110], hR: 'fist', L: t > T('c27') ? [150, -40] : [9, -14], hL: 'point', tilt: 4, seed: 2 });
    atHand('s10p', 's10m', B.hr, 60, -20, 8);
    commentType('s10c', t, T('c27') + .2, 'RENT', 720, 8);
  }
});

// ================= follow card =================
addScene('c27e+0.3', 9999, {
  svg: room('s11') + rosettes('s11r', 540, 780, .1, C.goldTan) + bust('s11u', MUMMY_MT, 760, FLOOR + 30, .95) + bust('s11r2', RIYA_M, 330, FLOOR + 60, .9) + bust('s11m', MITALI.home, 545, FLOOR + 10, 1.05) + counterSVG(),
  html: `<div class="follow" style="left:540px;top:500px" data-t="c27e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s11r'), 540, 780, 1, t * 5);
    life('s11u', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: -4, L: CLASP, R: CLASP, seed: 6 });
    life('s11r2', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 7 });
    life('s11m', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 2, L: CLASP, R: CLASP, seed: 2 });
  }
});

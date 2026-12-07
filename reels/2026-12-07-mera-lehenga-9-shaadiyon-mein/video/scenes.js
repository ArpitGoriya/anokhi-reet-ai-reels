// ===== Mera lehenga 9 shaadiyon mein (Hetal narrates from her sofa; her pink lehenga, with a face, sunglasses and a
// tiny travel bag, goes on a Rajkot shaadi tour; female voice) =====
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at, col = C.gold) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, col)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const say = (y, at, txt, fs = 72, col = '#fff', x = 540) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${fs > 150 ? 10 : 6}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g></g>`;
// the pink lehenga (face on the skirt, laaliMood drives it); `${id}-mv` moves her, o.bag adds her travel bag
const LH = (id, x, y, sc, o = {}) => `<g id="${id}-mv" transform="translate(${x},${y})">${laaliSVG(id, sc, { look: PINK_LOOK })}` +
  (o.bag ? `<g id="${id}-bag" transform="translate(${170 * sc},${250 * sc})">${travelBagSVG('#2F8FA8', sc * .95)}</g>` : '') + `</g>`;
const bowlSVG = `<g><ellipse cx="0" cy="-8" rx="62" ry="22" fill="#F7C548" stroke="${OL}" stroke-width="4"/>${[[-30, -18], [-6, -26], [20, -20], [36, -10], [-40, -6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="9" fill="#F2A33A" stroke="${OL}" stroke-width="2.5"/>`).join('')}<path d="M-64,-8 Q-56,40 0,44 Q56,40 64,-8 Z" fill="#E2384D" stroke="${OL}" stroke-width="4"/></g>`;
const zzz = (id, x, y) => `<g id="${id}" transform="translate(${x},${y})">${[0, 1, 2].map(i => `<text id="${id}${i}" x="${i * 34}" y="${-i * 40}" font-family="Inter" font-weight="900" font-size="${40 + i * 10}" fill="#5D3A7E" stroke="#fff" stroke-width="6" paint-order="stroke">Z</text>`).join('')}</g>`;
const zzzUpd = (id, t, on) => { for (let i = 0; i < 3; i++) { const k = ((t * .9 + i * .33) % 1); op($(`${id}${i}`), on ? Math.sin(k * Math.PI) : 0); tf($(`${id}${i}`), k * 20, -k * 30); } };
// Hetal on the sofa (waist up), for the split-screen home side; x = sofa centre
const sofaHetal = (p, x, sc = .8, o = {}) => sofaBackSVG(x, FLOOR + 110, 520 * sc / .8) + bust(p + 'h', HETAL_R, x, FLOOR + 110, sc) + sofaFrontSVG(x, FLOOR + 110, 520 * sc / .8) +
  (o.bowl ? `<g id="${p}bw">${bowlSVG}</g>` : '');

// ================= S1 hook: Hetal (2 shaadi 🙂) | the lehenga in sunglasses (9 shaadi 😎) =================
addScene(0, 'c3', {
  svg: splitDynSVG('s1', room('s1L', { noWindow: false, winX: 60, night: true, lamp: true, lampX: 120 }) + sofaHetal('s1', 290, .8, { bowl: true }),
    sangeetStageBG('s1st') + LH('s1l', 800, 760, 1.05, { bag: true }) + sparks([[640, 640], [980, 720], [960, 1080]], 'c2+0.2', '#FFE14D')),
  html: pillH(270, 600, 'c1+0.5', '2 shaadi 🙂') + pillH(810, 520, 'c2', '9 shaadi 😎', 'gold big') +
    `<div class="title" style="top:380px;font-size:56px" data-t="c2+0.5">Main <span class="g">2</span> mein… lehenga <span class="g">9</span> mein 😂</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1330,
  upd(t) {
    splitAt('s1', 540); stageSway('s1st', t);
    const H_ = life('s1h', t, { speak: true, mouth: t > T('c2') ? 'grin' : 'talk', brows: 'up', look: t > T('c2') ? [.7, 0] : [0, 0], L: [100, -40], hL: 'open', R: [40, -150], hR: 'fist', pivot: 0, seed: 4 });
    const b = toScene('s1h', H_.hl); tf($('s1bw'), b[0] + 10, b[1] - 10, .8);
    laaliMood('s1l', t, 'cool', { sway: 6 }); tf($('s1l-mv'), 800, 760 - Math.abs(Math.sin(t * 5)) * 16, 1, Math.sin(t * 5) * 4);
  }
});

// ================= S2 bought last year, worn once… then into the almari =================
const alm2 = almirahSVG('a2', 720, FLOOR + 62, 1.15).replace('<g id="a2-inside"></g>', `<g id="a2-inside"><g transform="translate(-10,-300)">${laaliSVG('s2l', .78, { look: PINK_LOOK })}</g></g>`);
addScene('c3', 'c6', {
  svg: room('s2', { noWindow: false, winX: 80 }) + alm2 + stand('s2h', HETAL_R, 250, feet(.78), .78) + `<g transform="translate(720,820)"><g id="s2d" opacity="0">${dustSpecksSVG('s2ds', 14)}</g></g>` +
    sparks([[560, 620], [900, 540]], 'c3+0.4'),
  html: pillH(540, 300, 'c3+0.2', 'Pichhle saal liya 🛍️', '', 'c4-0.05') + pillH(540, 300, 'c4', 'Sirf <span class="hl">1 baar</span> pehna 👗', 'gold', 'c5-0.05') + pillH(540, 300, 'c5', 'Phir… <span class="hl">almari</span> mein 😔', 'maroon'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const k = 1 - P(t, T('c5') + .1, .6, E.io);
    tf($('a2-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('a2-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    life('s2h', t, { speak: true, mouth: t > T('c5') ? 'flat' : 'talk', brows: t > T('c5') ? 'worry' : 'up', look: [.7, 0], L: [9, -14], R: t > T('c5') ? [9, -14] : [150, -60], hR: 'point', seed: 4 });
    laaliMood('s2l', t, t > T('c5') ? 'sad' : t > T('c4') ? 'star' : 'happy', { look: [-.5, 0], tear: t > T('c5') + .3 });
    op($('s2d'), t > T('c5') + .5 ? 1 : 0); dustFloat('s2ds', t, 14, 320, 420);
  }
});

// ================= S3 the listing on Anokhi Reet =================
const listScreen = arHeader(-430) + `<g transform="translate(0,-110)">${uiCard(440, 470)}<g transform="translate(0,-60)">${outfitTile('#F06A9A', '#D14E80', 280)}</g>` +
  `<text y="140" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="${C.text}">Pink Lehenga</text><text y="186" text-anchor="middle" font-family="Inter" font-weight="600" font-size="28" fill="#7A6E62">Rajkot · Rent pe</text></g>` +
  `<g transform="translate(0,250)"><g data-t="c6+1.1" data-k="pop"><rect x="-200" y="-44" width="400" height="88" rx="44" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">Listed ✓</text></g></g>`;
addScene('c6', 'c7', {
  svg: room('s3', { noWindow: false, winX: 860 }) + rosettes('s3r', 760, 800, .12, C.goldTan) + stand('s3h', HETAL_R, 270, feet(.78), .78) +
    `<g id="s3ph">${phoneBackSVG(.5)}</g>` + `<g transform="translate(760,820) scale(.6)"><g data-t="c6+0.2" data-k="pop">${phoneSVG('s3big', 0, 0, 560, 1000, listScreen)}</g></g>` + sparks([[560, 560], [990, 640]], 'c6+1.2'),
  html: pillH(540, 300, 'c6+0.2', '<span class="hl">Rent</span> pe daal diya ✅', 'gold'),
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s3r'), 760, 800, 1, t * 6);
    const K = life('s3h', t, { speak: true, mouth: 'talk', brows: 'up', look: [.6, -.2], L: [9, -14], R: [150, -80], hR: 'open', seed: 4 });
    const p = toScene('s3h', K.hr); tf($('s3ph'), p[0] + 10, p[1] - 30, 1, -8);
  }
});

// ================= S4 the tour begins: sunglasses on, passport out =================
addScene('c7', 'c9', {
  svg: wrappedBG('s4', '#FF7FB0', '#FFB36B', '#FFE0EA', false) + LH('s4l', 330, 720, 1.1, { bag: true }) +
    `<g transform="translate(820,960)"><g data-t="c7+0.2" data-k="pop"><g transform="rotate(6) scale(.85)">${passportSVG('s4p')}</g></g></g>` +
    `<g id="s4pl" transform="translate(-200,520)"><text font-size="110">✈️</text></g>` + sparks([[180, 560], [960, 640], [900, 1140]], 'c8+0.2', '#FFE14D'),
  html: pillH(540, 300, 'c7', 'Aur bas… 😎', '', 'c8-0.05') + pillH(540, 300, 'c8', 'Lehenge ka <span class="hl">SHAADI TOUR</span> ✈️', 'gold'),
  cam: [1, 1.04], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    wrappedUpd('s4', t); laaliMood('s4l', t, 'cool', { sway: 4 });
    tf($('s4l-mv'), 330, 720 - Math.abs(Math.sin(t * 4)) * 12);
    passportOpen('s4p', P(t, T('c8'), .4, E.io));
    if (t > T('c8') - .3) $('s4p-s0').innerHTML = `<g transform="scale(.9)">${rubberStampSVG('RAJKOT', '#2F7A8A', 26)}</g>`;
    const f = P(t, T('c8') + .2, 1.6, E.io); tf($('s4pl'), lerp(-200, 1200, f), 520 - f * 60);
  }
});

// ================= S5 the Rajkot map: pins, stamps, the count climbs to 9 =================
const MS = .7, MX = 540, MY = 850, mp = (x, y) => [MX + x * MS, MY + y * MS];
const PINS = [[-250, -330, 'c9', 'ENGAGEMENT', 'Kalawad Road'], [250, 60, 'c10', 'SANGEET', 'Race Course'], [0, 400, 'c11', 'RECEPTION', 'Yagnik Road']];
const QUICK = [[-280, 200, 'c12', 'MEHENDI'], [250, -230, 'c12+0.65', 'HALDI'], [-40, -130, 'c12+1.3', 'GARBA NIGHT']];
addScene('c9', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#FFE9D6"/>` + `<g transform="translate(${MX},${MY}) scale(${MS})">${cityMapSVG('s5m', [['RAJKOT', 0, -480]])}</g>` +
    PINS.map(([x, y, at, st], i) => { const [sx, sy] = mp(x, y); return `<g transform="translate(${sx},${sy})"><g data-t="${at}" data-k="pop">${mapPinSVG(C.red, 30)}</g></g><g transform="translate(${sx + (i === 1 ? -40 : 30)},${sy + 50})"><g data-t="${at}+0.35" data-k="pop">${rubberStampSVG(st, '#D9363E', 26)}</g></g>`; }).join('') +
    QUICK.map(([x, y, at, st]) => { const [sx, sy] = mp(x, y); return `<g transform="translate(${sx},${sy})"><g data-t="${at}" data-k="pop">${rubberStampSVG(st, '#7A3BD8', 28)}</g></g>`; }).join('') +
    `<g id="s5mini">${LH('s5l', 0, 0, .4)}</g>` +
    `<g transform="translate(540,395)"><rect x="-230" y="-46" width="460" height="92" rx="46" fill="#fff" stroke="${OL}" stroke-width="5"/><text id="s5n" y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.red}">Shaadi count: 0</text></g>` +
    `<g id="s5big" opacity="0">${stampSVG('9 ✅', 130)}</g>`,
  html: PINS.map(([x, y, at, , name]) => { const [sx, sy] = mp(x, y); return pillH(sx - 130, sy - 60, at + '+0.1', name, '', 'c12'); }).join('') +
    pillH(540, 300, 'c13+0.2', '<span class="hl">Har jagah</span> mera lehenga 💃', 'gold'),
  cam: [1, 1.03], fy: 830, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    // the mini lehenga hops from pin to pin
    const pts = PINS.map(([x, y]) => mp(x, y)), ts = [T('c9'), T('c10'), T('c11')];
    let i = t < ts[1] ? 0 : t < ts[2] ? 1 : 2, x = pts[i][0], y = pts[i][1];
    if (i > 0) { const k = clamp((t - ts[i]) / .5); x = lerp(pts[i - 1][0], pts[i][0], E.io(k)); y = lerp(pts[i - 1][1], pts[i][1], E.io(k)) - Math.sin(k * Math.PI) * 90; }
    if (t > T('c12')) { const c = mp(0, -40); const k = clamp((t - T('c12')) / .5); x = lerp(pts[2][0], c[0], E.io(k)); y = lerp(pts[2][1], c[1], E.io(k)) - Math.abs(Math.sin(t * 7)) * 30; }
    tf($('s5mini'), x + 50, y - 120, 1, Math.sin(t * 6) * 6); laaliMood('s5l', t, 'cool', {});
    let n = t < T('c9') ? 0 : t < T('c10') ? 1 : t < T('c11') ? 2 : 3;
    if (t > T('c12')) n = Math.min(8, 3 + Math.floor((t - T('c12')) / .65) + 1);
    if (t > T('c13')) n = 9;
    $('s5n').textContent = `Shaadi count: ${n}${n === 9 ? ' 🔥' : ''}`;
    stampIn($('s5big'), t, T('c13'), 540, 840, -8);
  }
});

// ================= S6 split: Hetal on the sofa with Netflix | the lehenga dancing at the sangeet =================
addScene('c14', 'c16', {
  svg: splitDynSVG('s6', room('s6L', { night: true }) + sofaHetal('s6', 380, .72, { bowl: true }) + `<g transform="translate(80,${FLOOR + 40})">${tvSVG('s6tv', 150)}</g>`,
    sangeetStageBG('s6st') + LH('s6l', 810, 760, 1.05) + sparks([[640, 620], [990, 700], [700, 1080], [980, 1100]], 'c15+0.2', '#FFE14D')),
  html: pillH(270, 420, 'c14+0.3', 'Netflix 📺 😴') + pillH(810, 420, 'c15', '<span class="hl">NAACH</span> 💃🔥', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    splitAt('s6', 540); stageSway('s6st', t); tvUpd('s6tv', t);
    const yawn = t > T('c14') + 1 && t < T('c14') + 2.2;
    const H_ = life('s6h', t, { speak: !yawn, mouth: yawn ? 'o' : 'talk', brows: 'norm', look: [-.6, 0], L: [100, -40], hL: 'open', R: yawn ? [150, -150] : [40, -40], hR: yawn ? 'open' : 'fist', pivot: 0, tilt: yawn ? -6 : 0, seed: 4 });
    const b = toScene('s6h', H_.hl); tf($('s6bw'), b[0] + 10, b[1] - 10, .72);
    const d = t > T('c15') ? 1 : .4;
    laaliMood('s6l', t, t > T('c15') ? 'star' : 'cool', { sway: 10 * d });
    tf($('s6l-mv'), 810 + Math.sin(t * 6) * 40 * d, 760 - Math.abs(Math.sin(t * 6)) * 30 * d, 1, Math.sin(t * 6) * 8 * d);
  }
});

// ================= S7 question to the viewer =================
addScene('c16', 'c18', {
  svg: room('s7', { noWindow: false, winX: 860 }) + stand('s7h', HETAL_R, 540, feet(.78), .78),
  html: pillH(540, 300, 'c16', 'Aapka outfit <span class="hl">kitni shaadiyan</span>? 👀', 'maroon') +
    bub(190, 560, 300, 'c16+0.6', '', 'Ek bhi nahi 😭') + bub(880, 680, 300, 'c16+1.1', '', 'Teen! 🎉') + bub(190, 820, 320, 'c17-0.2', '', 'Almari mein hi hai 🙈') +
    pillH(540, 1110, 'c17', 'Comment mein batao 👇', 'gold'),
  cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { life('s7h', t, { speak: true, mouth: 'talk', brows: 'up', look: [0, 0], L: [120, -60], hL: 'open', R: [120, -60], hR: 'open', seed: 4 }); }
});

// ================= S8 home, flops on the bed… next booking! jumps up, grabs the bag; Mummy at the door =================
addScene('c18', 'c22', {
  svg: room('s8', { noWindow: false, winX: 80 }) + roomDoorSVG('s8door', 820, FLOOR + 10, 240, 620) + stand('s8m', MUMMY_H, 945, feet(.7), .7) + bedSVG(560, FLOOR - 40, 560, '#F06A9A') +
    stand('s8h', HETAL_R, 190, feet(.76), .76) + LH('s8l', 560, 900, .8, { bag: true }) + zzz('s8z', 660, 860) +
    `<g transform="translate(540,450)"><g data-t="c20+0.1" data-k="pop">${notifSVG('Anokhi Reet', '🔔 Nayi booking aa gayi!', 640)}</g></g>`,
  html: pillH(540, 300, 'c19', 'Thak gaya hoga… 😴', '', 'c20') + pillH(540, 300, 'c21', 'Phir se <span class="hl">TOUR</span> pe! 🏃‍♀️', 'gold') +
    bub(860, 560, 300, 'c21+0.4', '', 'Phir chala?! 😂', 34),
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    // in from the right, flop on the bed, sleep; jump up at the booking and dash off with the bag
    const a = P(t, T('c18'), .8, E.io), lie = P(t, T('c18') + .7, .4, E.io), up = P(t, T('c21'), .3, E.io), go = P(t, T('c21') + .9, .6, E.in);
    let x = lerp(1200, 560, a), y = lerp(700, 1035, lie), r = lerp(0, -90, lie);
    if (t > T('c21')) { x = 600; y = lerp(1035, 860, up) - Math.abs(Math.sin((t - T('c21')) * 9)) * 30 * (1 - go); r = lerp(-90, 0, up); }
    x += go * 900;
    tf($('s8l-mv'), x, y, 1, r);
    op($('s8l-bag'), t > T('c21') + .35 ? 1 : 0);
    laaliMood('s8l', t, t > T('c21') ? 'star' : t > T('c18') + 1.1 ? 'shy' : 'happy', {});
    zzzUpd('s8z', t, t > T('c18') + 1.3 && t < T('c20'));
    doorOpen('s8door', P(t, T('c21'), .4, E.io));
    op($('s8m'), t > T('c21') ? 1 : 0);
    life('s8m', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], L: [9, -14], R: [140, -100], hR: 'open', seed: 8 });
    life('s8h', t, { speak: true, mouth: t > T('c20') ? 'o' : 'talk', brows: t > T('c20') ? 'up' : 'worry', look: [.8, 0], L: [9, -14], R: t > T('c20') ? [150, -110] : [120, -40], hR: 'open', seed: 4 });
  }
});

// ================= S9 CTA: Apne outfits ko bhi shaadi tour pe? Comment RENT =================
addScene('c22', 'c23e+0.3', {
  svg: room('s9', { noWindow: false, winX: 860 }) + rosettes('s9r', 540, 760, .12, C.goldTan) + stand('s9h', HETAL_R, 290, feet(.74), .74) + garmentStandSVG(790, 640) +
    LH('s9l', 790, 640 + 98 * .8, .8) + `<g transform="translate(930,${FLOOR + 30})">${travelBagSVG('#2F8FA8', .95)}</g>` +
    `<g transform="translate(540,470)"><g data-t="c23" data-k="pop">${commentBoxSVG('s9c', 720)}</g></g>`,
  html: pillH(540, 300, 'c22', 'Apne outfits ko bhi <span class="hl">shaadi tour</span>? ✈️', 'maroon', 'c23-0.1') + pillH(540, 300, 'c23', 'Comment karo <span class="hl">RENT</span> 👇', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s9r'), 540, 760, 1, t * 6);
    life('s9h', t, { speak: true, mouth: 'grin', brows: 'up', look: [.4, 0], L: [9, -14], R: [150, -60], hR: 'point', seed: 4 });
    laaliMood('s9l', t, t > T('c23') ? 'star' : 'cool', { look: [-.5, 0], sway: 3 });
    commentType('s9c', t, T('c23') + .4, 'RENT', 720, 8);
  }
});

// ================= follow card =================
addScene('c23e+0.3', 9999, {
  svg: room('s10', { noWindow: false, winX: 860 }) + rosettes('s10r', 540, 780, .1, '#D9B98A') + stand('s10h', HETAL_R, 320, feet(.72), .72) + garmentStandSVG(780, 660) +
    LH('s10l', 780, 660 + 98 * .8, .8) + `<g transform="translate(920,${FLOOR + 30})">${travelBagSVG('#2F8FA8', .95)}</g>`,
  html: `<div class="follow" style="left:540px;top:430px" data-t="c23e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) { tf($('s10r'), 540, 780, 1, t * 5); life('s10h', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 4 }); laaliMood('s10l', t, 'cool', { sway: 2 }); }
});

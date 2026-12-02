// ===== Ek hi gali, do pareshaaniyan (split screen: Hareshbhai's shop left, Pooja right; male voice) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 34) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 22px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const tag = (x, y, at, html, cls = '', out = '', fs = 32) => `<div class="pill ${cls}" style="left:${x}px;top:${y}px;font-size:${fs}px;padding:10px 20px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const L = -1, R = 1;
const HB = dress(HARESH, { pants: { c: '#F2EADF', d: '#D8CDBE', hem: 200 } });
const MB = dress(MAHESH, { pants: { c: '#F2EADF', d: '#D8CDBE', hem: 200 } });
const shop = id => rentalShopBG(id, { sign: 'Hareshbhai Rentals', signY: 470 });
const dim = (id, k) => op($(id + '-dim'), k * .55);
const SHEETS = (left, right) => splitPanel(L, 'pl', left) + splitPanel(R, 'pr', right) + splitLineSVG('sline');
const clockTag = (x, at, txt) => tag(x, 410, at, txt, 'maroon', '', 36);
const BAGS = `<g transform="scale(.3)">${bagSVG()}</g>`;
const NIGHT = id => homeBG(id, { night: true, lamp: true, noClock: true, noShelf: true });

// ================= S1 hook: split screen — "EK HI GALI · DO PARESHAANIYAN 😩" =================
addScene(0, 'c3', {
  svg: SHEETS(shop('s1a') + stand('s1h', HB, 540, feet(.78), .78), streetBG('s1b') + stand('s1p', POOJA.suit, 540, feet(.78), .78)),
  html: `<div class="title" style="top:330px;font-size:46px;width:1060px">EK HI GALI · <span class="g">DO PARESHAANIYAN</span> 😩</div>`,
  noWm: true, cam: [1, 1.03], fy: 900,
  upd(t) {
    const sigh = t > T('c2');
    life('s1h', t, { mouth: sigh ? 'sad' : 'flat', brows: 'worry', look: [.6, 0], L: [9, -14], R: [9, -14], seed: 1 });
    life('s1p', t, { mouth: sigh ? 'sad' : 'worry', brows: 'worry', look: [-.6, 0], L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S2 LEFT: Hareshbhai waits — "Customer ka intezaar ⏳" =================
addScene('c3', 'c6', {
  svg: SHEETS(shop('s2a') + stand('s2h', HB, 540, feet(.8), .8), streetBG('s2b') + stand('s2p', POOJA.suit, 540, feet(.78), .78)),
  html: tag(270, 330, 'c3', '◀ <span class="hl">Hareshbhai</span>', 'gold') + tag(270, 1150, 'c5', 'Customer ka intezaar ⏳'),
  noWm: true, cam: [1, 1.03], fy: 900,
  upd(t) {
    dim('pr', P(t, T('c3'), .3)); dim('pl', 0);
    life('s2h', t, { mouth: 'flat', brows: 'worry', look: [Math.sin(t * .9) > 0 ? .9 : .3, 0], L: [6, -128], R: [6, -128], seed: 1 });
    life('s2p', t, { mouth: 'worry', brows: 'worry', look: [-.6, 0], L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S3 RIGHT: Pooja, bags, no lehenga — "Sangeet PARSO 😰" =================
addScene('c6', 'c9', {
  svg: SHEETS(shop('s3a') + stand('s3h', HB, 540, feet(.8), .8), streetBG('s3b') + stand('s3p', POOJA.suit, 540, feet(.8), .8) + `<g id="s3bg">${BAGS}</g>`),
  html: tag(810, 330, 'c6', '<span class="hl">Pooja</span> ▶', 'gold') + tag(790, 1060, 'c7+0.3', 'Sangeet <span class="hl">PARSO</span> 😰', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 900,
  upd(t) {
    dim('pl', 1); dim('pr', 1 - P(t, T('c6'), .3));
    life('s3h', t, { mouth: 'flat', brows: 'worry', look: [.6, 0], L: [6, -128], R: [6, -128], seed: 1 });
    const B = life('s3p', t, { speak: false, mouth: t > T('c8') ? 'sad' : 'worry', brows: 'worry', look: [0, .2], sweat: t > T('c7') ? .7 : 0, L: [9, -14], R: [20, -20], hR: 'fist', seed: 2 });
    atHand('s3bg', 's3p', B.hr, splitX(R), 60);
  }
});

// ================= S4 both: 🕚 11:00 AM — chai #3 / "Madam, size nahi hai 😕" =================
addScene('c9', 'c13', {
  svg: SHEETS(shop('s4a') + stand('s4h', HB, 540, feet(.8), .8) + `<g id="s4c"><g transform="scale(.6)">${chaiSVG()}</g></g>`,
    shopBG('s4b', { sign: 'FASHION POINT' }) + stand('s4m', MB, 400, feet(.62), .62) + stand('s4p', POOJA.suit, 690, feet(.66), .66)),
  html: clockTag(270, 'c9', '🕚 11:00 AM') + clockTag(810, 'c9', '🕚 11:00 AM') + tag(270, 1150, 'c10+0.4', 'Chai <span class="hl">#3</span> ☕') +
    bub(810, 600, 460, 'c12', '', '"Madam, <span class="hl">size nahi</span> hai" 😕', 32) + tag(810, 1150, 'c11+0.3', 'Dukaan <span class="hl">#3</span> 🏬'),
  noWm: true, cam: [1, 1.03], fy: 900, tin: .25, trans: 'fade',
  upd(t) {
    dim('pl', t < T('c11') ? 0 : .5); dim('pr', t < T('c11') ? .5 : 0);
    const sip = Math.sin(t * 1.6) > .3;
    const B = life('s4h', t, { mouth: sip ? 'shy' : 'flat', closed: sip, brows: 'worry', look: [.5, 0], R: sip ? [40, -150] : [60, -100], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s4c', 's4h', B.hr, splitX(L) - 4, -16);
    life('s4m', t, { speak: t > T('c12'), mouth: t > T('c12') ? undefined : 'flat', brows: 'worry', look: [.8, 0], L: [60, -60], R: [60, -60], hL: 'open', hR: 'open', seed: 3 });
    life('s4p', t, { mouth: t > T('c12') ? 'sad' : 'worry', brows: 'worry', look: [-.8, 0], sweat: .6, L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S5 both: 🕒 3:00 PM — empty shop + fly / Pooja trudges home =================
addScene('c13', 'c16', {
  svg: SHEETS(shop('s5a') + stand('s5h', HB, 540, feet(.8), .8) + `<g id="s5f"><g transform="scale(1.3)">${flySVG()}</g></g>`,
    streetBG('s5b') + `<g id="s5w">${stand('s5p', POOJA.suit, 0, feet(.78), .78)}</g><g id="s5bg">${BAGS}</g>`),
  html: clockTag(270, 'c13', '🕒 3:00 PM') + clockTag(810, 'c13', '🕒 3:00 PM') + tag(270, 1150, 'c14+0.3', 'Dukaan <span class="hl">khaali</span> 🪰') + tag(810, 1150, 'c15+0.2', 'Thak gayi 😩'),
  noWm: true, cam: [1, 1.03], fy: 900, tin: .25, trans: 'fade',
  upd(t) {
    dim('pl', t < T('c15') ? 0 : .45); dim('pr', t < T('c15') ? .45 : 0);
    flyBuzz($('s5f'), t, 270 + 40, 760, 110);
    life('s5h', t, { mouth: 'sad', brows: 'worry', closed: Math.sin(t * .7) > .6, tilt: 10, look: [0, .5], L: [60, -120], R: [9, -14], hL: 'open', seed: 1 });
    const x = lerp(820, 280, P(t, T('c13'), T('c16') - T('c13'), E.lin));
    tf($('s5w'), x, Math.abs(Math.sin(t * 4)) * -6);
    const B = life('s5p', t, { mouth: 'sad', brows: 'worry', look: [-.6, .4], tilt: -6, L: [9, -14], R: [10, -10], hR: 'fist', seed: 2 });
    const p = toScene('s5p', B.hr); tf($('s5bg'), p[0] + x + splitX(R), p[1] + 70);
  }
});

// ================= S6 the map: two pins, 200 METRE 😳 =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE6D2"/>` +
    [[0, 760, W, 70], [0, 1120, W, 60], [300, 0, 60, H], [720, 0, 60, H]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFFFF" stroke="#D9CDB5" stroke-width="4"/>`).join('') +
    [[60, 420, 200, 280, '#CFE3C0'], [420, 420, 240, 280, '#F3DCC0'], [840, 420, 200, 280, '#E6D3F0'], [60, 880, 200, 200, '#F3DCC0'], [420, 880, 240, 200, '#CFE3C0'], [840, 880, 200, 200, '#F3DCC0'], [60, 1240, 200, 260, '#E6D3F0'], [420, 1240, 240, 260, '#F3DCC0'], [840, 1240, 200, 260, '#CFE3C0']]
      .map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${c}" stroke="#C9BBA6" stroke-width="3"/>`).join('') +
    `<path id="s6l" d="M260,800 Q540,620 860,980" fill="none" stroke="${C.red}" stroke-width="12" stroke-dasharray="4 26" stroke-linecap="round"/>` +
    `<g transform="translate(260,800)"><g data-t="c16+0.1" data-k="drop">${mapPinSVG(C.red, 46)}</g></g><g transform="translate(860,980)"><g data-t="c16+0.4" data-k="drop">${mapPinSVG('#2F6FB0', 46)}</g></g>`,
  html: tag(260, 960, 'c16+0.2', '🏪 Hareshbhai ki dukaan', '', '', 30) + tag(860, 1140, 'c16+0.5', '🏠 Pooja', '', '', 30) +
    `<div class="title" style="top:560px;font-size:110px" data-t="c17+0.6">200 <span class="g">METRE</span> 😳</div>`,
  noWm: true, cam: [1.12, 1], fy: 880, tin: .3, trans: 'zoom', capY: 1400,
  upd(t) { const k = P(t, T('c17') - .2, 1.2, E.io); $('s6l').setAttribute('stroke-dashoffset', (-t * 30).toFixed(1)); op($('s6l'), k); }
});

// ================= S7 "Aapke saath bhi hua hai? HAAN likho 👇" =================
addScene('c18', 'c20', {
  svg: SHEETS(shop('s7a') + stand('s7h', HB, 540, feet(.78), .78), streetBG('s7b') + stand('s7p', POOJA.suit, 540, feet(.78), .78)) +
    `<rect x="-20" y="250" width="${W + 40}" height="190" fill="#C0262D" stroke="${OL}" stroke-width="${OW}"/>`,
  html: `<div class="title" style="top:345px;font-size:62px" data-t="c18">Aapke saath bhi hua hai? <span class="g">HAAN</span> likho 👇</div>` +
    [[200, 620, 'c19'], [880, 660, 'c19+0.3'], [540, 760, 'c19+0.6']].map(([x, y, at]) => bub(x, y, 230, at, '', '💬 HAAN', 38)).join(''),
  noWm: true, cam: [1, 1.03], fy: 900,
  upd(t) {
    life('s7h', t, { mouth: 'sad', brows: 'worry', look: [0, 0], L: [9, -14], R: [9, -14], seed: 1 });
    life('s7p', t, { mouth: 'sad', brows: 'worry', look: [0, 0], L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S8 night: RIGHT friend "Anokhi Reet pe dekh! 📲" / LEFT son lists the shop — LISTED ✓ =================
addScene('c20', 'c24', {
  svg: SHEETS(NIGHT('s8a') + stand('s8b', HARESH_BETA, 470, feet(.76), .76) + `<g id="s8ph">${phoneBackSVG(.42)}</g>` +
      '',
    NIGHT('s8c') + stand('s8d', DIMPLE.home, 380, feet(.68), .68) + stand('s8p', POOJA.suit, 700, feet(.7), .7)),
  html: tag(270, 330, 'c20', '🌙 Raat', 'maroon') + tag(810, 330, 'c20', '🌙 Raat', 'maroon') +
    bub(780, 560, 470, 'c21', '', '"<span class="hl">Anokhi Reet</span> pe dekh!" 📲', 34) +
    `<div class="pill green" style="left:270px;top:500px;font-size:30px;padding:12px 18px;white-space:normal;width:400px;text-align:center" data-t="c23">🏪 Hareshbhai Rentals<br><b>LISTED ✓</b></div>`,
  noWm: true, cam: [1, 1.03], fy: 900, tin: .3, trans: 'fade',
  upd(t) {
    const right = t < T('c22');
    dim('pl', right ? .7 : 0); dim('pr', right ? 0 : .6);
    const B = life('s8b', t, { mouth: t > T('c23') ? 'grin' : 'smile', brows: 'up', look: [.6, -.4], R: [70, -110], hR: 'fist', L: t > T('c23') ? [150, -40] : [9, -14], hL: 'point', seed: 4 });
    atHand('s8ph', 's8b', B.hr, splitX(L) + 10, -40, -8);
    life('s8d', t, { speak: t > T('c21') && t < T('c22'), brows: 'up', look: [.8, 0], R: [150, -40], hR: 'point', L: [9, -14], seed: 5 });
    life('s8p', t, { mouth: t > T('c21') ? 'o' : 'sad', brows: t > T('c21') ? 'up' : 'worry', look: [-.8, 0], L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S9 Pooja's phone: photos, size, rent… 📍 200 m door! (no price) =================
addScene('c24', 'c27', {
  svg: homeBG('s9', { night: true, noClock: true, noShelf: true, noWindow: true }) + `<circle cx="540" cy="760" r="480" fill="url(#glow)" opacity=".6"/>` +
    `<g transform="translate(540,780) scale(.72)"><g data-t="c24" data-k="pop">${phoneSVG('s9p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` +
      arOutfitScreen({ chips: ['Size M ✓', 'Rent ✓', '📍 200 m'], look: { c: C.pink, d: C.pinkDark, b: C.gold, dupatta: '#F4B9C8' }, title: 'Hareshbhai Rentals', shop: '📍 Sirf 200 m door' }))}</g></g>` +
    bust('s9q', POOJA.suit, 860, 1580, .8) + counterSVG(1510),
  html: tag(540, 330, 'c25', '📸 Photos ✓ · 📏 Size ✓ · Rent ✓', 'green', 'c26-0.05') + `<div class="pill maroon big" style="left:540px;top:330px" data-t="c26">📍 200 m door! 😳</div>`,
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1400,
  upd(t) {
    const wow = t > T('c26') + .3;
    life('s9q', t, { pivot: 0, mouth: wow ? 'shock' : 'smile', brows: 'up', look: [-.8, -.6], L: wow ? [158, -132] : [9, -14], R: [9, -14], hL: 'open', seed: 2 });
  }
});

// ================= S10 the split disappears: Pooja walks into the shop — Pasand aaya ✓ · Booking ✓ =================
addScene('c27', 'c31', {
  svg: shop('s10') + stand('s10h', HB, 330, feet(.8), .8) + `<g id="s10in">${stand('s10p', POOJA.suit, 760, feet(.8), .8)}</g>` +
    `<g id="s10l">${lehengaHangerSVG('', { c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, .7)}</g>` + splitLineSVG('s10line') + sparks([[180, 560], [900, 540]], 'c30'),
  html: tag(540, 330, 'c27', '☀️ Agli subah', 'gold', 'c29-0.1') + tag(330, 470, 'c29+0.2', '👗 Pasand aaya ✓', 'green', '', 34) + tag(760, 470, 'c30', '📅 Booking ✓', 'green', '', 34),
  noWm: true, cam: [1, 1.04], fy: 860, tin: .3, trans: 'fade',
  upd(t) {
    const k = P(t, T('c27') + .1, .6, E.io); tf($('s10line'), 0, 0, 1, 0, 540, 960, 1 - k); op($('s10line'), 1 - k);
    const walk = P(t, T('c27') + .3, 1.4, E.out);
    tf($('s10in'), (1 - walk) * 420, walk < 1 ? -Math.abs(Math.sin(t * 10)) * 10 : 0);
    const pick = t > T('c29');
    const B = life('s10p', t, { mouth: pick ? 'grin' : 'smile', brows: 'up', look: [-.8, 0], R: pick ? [70, -110] : [9, -14], hR: 'fist', L: [9, -14], y: t > T('c30') ? hop(t, T('c30'), 16) : 0, seed: 2 });
    atHand('s10l', 's10p', B.hr, (1 - walk) * 420, 90); op($('s10l'), pick ? 1 : 0);
    life('s10h', t, { mouth: t > T('c30') ? 'grin' : 'big', brows: 'up', look: [.8, 0], L: [70, -40], R: [70, -40], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S11 "Itne saal se yahin thi… pehle kyun nahi aayi?" / "Uncle, aap DIKHE hi nahi! 😂" =================
addScene('c31', 'c35', {
  svg: shop('s11') + stand('s11h', HB, 330, feet(.8), .8) + stand('s11p', POOJA.suit, 760, feet(.8), .8),
  html: bub(380, 390, 600, 'c32', '', '"Itne saal se <span class="hl">yahin</span> thi… pehle kyun nahi aayi?"', 34) +
    bub(600, 1120, 540, 'c34+0.4', '', '"Uncle, aap <span class="hl">DIKHE</span> hi nahi!" 😂', 36),
  noWm: true, cam: [1, 1.04], fy: 860,
  upd(t) {
    const laugh = t > T('c34') + 1;
    life('s11h', t, laugh ? { mouth: 'grin', closed: true, brows: 'up', y: Math.abs(Math.sin(t * 9)) * -8, L: [60, -120], R: [9, -14], hL: 'open', seed: 1 }
      : { speak: t > T('c32') && t < T('c34'), brows: t > T('c32') ? 'up' : 'norm', look: [.8, 0], L: [9, -14], R: [80, -50], hL: 'open', hR: 'open', seed: 1 });
    life('s11p', t, laugh ? { mouth: 'grin', closed: true, brows: 'up', y: Math.abs(Math.sin(t * 9 + 1)) * -8, L: CLASP, R: CLASP, seed: 2 }
      : { speak: t > T('c34') + .4, brows: 'up', look: [-.8, 0], tilt: t > T('c34') ? -6 : 0, L: [9, -14], R: t > T('c34') + .4 ? [150, 30] : [9, -14], hR: 'open', seed: 2 });
  }
});

// ================= S12 end card: SHOP / OUTFIT =================
addScene('c35', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 940, .14, C.gold) + `<circle cx="540" cy="940" r="460" fill="url(#glow)" opacity=".4"/>` +
    `<g transform="translate(540,800)"><g data-t="c35+0.3" data-k="pop">${commentBoxSVG('s12c', 760)}</g></g>` +
    `<g transform="translate(540,1180)"><g data-t="c37-0.2" data-k="pop">${commentBoxSVG('s12d', 760)}</g></g>`,
  html: `<div class="follow" style="left:540px;top:380px" data-t="c35"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>` +
    tag(540, 650, 'c35+0.1', '🏪 Dukaan hai? Comment <span class="hl">SHOP</span>', 'gold', '', 40) + tag(540, 1030, 'c36', '👗 Outfit chahiye? Comment <span class="hl">OUTFIT</span>', 'gold', '', 40),
  noWm: true, tin: .3, trans: 'rise', capY: 1420,
  upd(t) { tf($('s12r'), 540, 940, 1, t * 5); commentType('s12c', t, T('c35') + 1.1, 'SHOP', 760, 7); commentType('s12d', t, T('c37') + .2, 'OUTFIT', 760, 9); }
});

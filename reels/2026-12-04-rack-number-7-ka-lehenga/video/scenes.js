// ===== Rack number 7 ka lehenga (Laali the red lehenga narrates; Mukeshbhai the shop owner; Ishani the customer; female voice) =====
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tag = (x, y, at, txt, w = 260) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text></g></g>`;
// Laali hanging from a rail at (x, railY), scale sc
const laaliAt = (id, x, railY, sc, o = {}) => `<g transform="translate(${x},${railY + 98 * sc})">${laaliSVG(id, sc, o)}</g>`;
const rail = (x0, x1, y) => `<path d="M${x0},${y} H${x1}" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M${x0},${y} H${x1}" stroke="${C.goldTan}" stroke-width="8" stroke-linecap="round"/>`;
// a standing character wearing Laali: her face drawn on the skirt (inside the character, so it sways with her)
function standL(id, o, x, sc, fid) { const s = stand(id, o, x, feet(sc), sc), i = s.lastIndexOf('</g>', s.length - 5); return s.slice(0, i) + `<g transform="translate(0,100)">${laaliFaceSVG(fid)}</g>` + s.slice(i); }
const MATES = [[C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C77F22'], [C.teal, C.tealDark], ['#7A4FA0', '#5D3A7E'], [C.marigold2, '#D9A52E'], ['#3E6FB5', '#2E5790'], ['#F06A9A', '#D04F80']];
const mateLook = i => { const [c, d] = MATES[i % MATES.length]; return { c, d, b: C.gold, dupatta: '#F8E3B8' }; };

// ================= S1 hook: dark corner, rack 7 — "Hi, main LAALI hoon" — 8 months =================
addScene(0, 'c5', {
  svg: wallSVG('#8C6E58', '#7A5E4A') + `<circle cx="540" cy="720" r="520" fill="url(#glow)" opacity=".75"/>` + floorSVG('#5E4430') + rail(40, 1040, 500) +
    `<g transform="translate(150,${500 + 98 * .62})">${coveredLehengaSVG(C.emerald, C.emeraldDark, .62)}</g><g transform="translate(930,${500 + 98 * .62})">${coveredLehengaSVG('#7A4FA0', '#5D3A7E', .62)}</g>` +
    `<g transform="translate(540,440)"><rect x="-110" y="-26" width="220" height="52" rx="12" fill="#F8E3B8" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.red}" letter-spacing="2">RACK #7</text></g>` +
    laaliAt('s1l', 540, 500, 1.25, { plastic: true }) +
    `<g transform="translate(540,760)">${dustSpecksSVG('s1d', 20)}</g>` +
    `<g transform="translate(880,880) scale(.8)"><g data-t="c4" data-k="pop">${calendarSVG('s1cal', 'MAHINE', '8')}</g></g>`,
  html: `<div class="title" style="top:330px;font-size:62px;color:#FFE8A3" data-t="0.15" data-out="c4-0.1">Hi, main <span class="hl">LAALI</span> hoon 👗🥺</div>` +
    pillH(540, 300, 'c4', 'Pichle <span class="hl">8 MAHINE</span> se 😩', 'maroon'),
  noWm: true, cam: [1, 1.06], fy: 720, capY: 1330,
  upd(t) {
    laaliMood('s1l', t, 'sad', { tear: t > T('c4'), look: t > T('c4') ? [.6, .2] : [0, 0], sway: 1.5 });
    dustFloat('s1d', t, 20, 520, 560);
  }
});

// ================= S2 customers take the front lehengas; Laali peeks from the dark back corner =================
const RACK_F = [{ k: 'l', c: C.pink, d: C.pinkDark, p: '#F4B9C8' }, { k: 'l', c: C.emerald, d: C.emeraldDark, p: '#A6D3B0' }, { k: 'l', c: C.marigold, d: '#C77F22', p: '#F7C548' }, { k: 'l', c: C.teal, d: C.tealDark, p: '#BFE3E0' }];
const walk = (t, a, b, from) => { const k1 = P(t, a, 1.2, E.io), k2 = P(t, b, 1.2, E.io); return from * (1 - k1) + 600 * k2; };
const moving = (t, a, b) => (t > a && t < a + 1.2) || (t > b && t < b + 1.2);
addScene('c5', 'c10', {
  svg: wallSVG('#F7E1C6', '#EFD2B0') + floorSVG('#A47648') + `<rect x="0" y="0" width="340" height="${FLOOR}" fill="#3A2A20" opacity=".38"/>` + rail(20, 320, 520) +
    laaliAt('s2l', 170, 520, .78, { plastic: true }) + rackSVG('s2r', 680, 520, RACK_F, 480) +
    `<g id="s2wa">${stand('s2a', SNEHA.suit, 900, feet(.72), .72)}</g><g id="s2wb">${stand('s2b', MUMMY_S, 620, feet(.7), .7)}</g>` +
    `<g id="s2ha" opacity="0">${lehengaHangerSVG('', { c: C.teal, d: C.tealDark, dupatta: '#BFE3E0' }, .42)}</g><g id="s2hb" opacity="0">${lehengaHangerSVG('', { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, .42)}</g>` +
    tag(190, 900, 'c9+0.3', 'Plastic 🛍️', 240) + tag(190, 1000, 'c9+1.1', 'Andhera 🌑', 240),
  html: pillH(540, 300, 'c5', 'Har din… <span class="hl">saamne wale</span> 🛍️', 'gold', 'c8-0.1') + pillH(540, 300, 'c8', 'Mujhe toh koi <span class="hl">DEKHTA</span> bhi nahi 😢', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const a = T('c6'), b = T('c8') + .2;
    const xa = walk(t, a, b, 520), xb = walk(t, a + .4, b + .3, 900);
    tf($('s2wa'), xa, moving(t, a, b) ? -Math.abs(Math.sin(t * 9)) * 10 : 0);
    tf($('s2wb'), xb, moving(t, a + .4, b + .3) ? -Math.abs(Math.sin(t * 9 + 1)) * 10 : 0);
    const took = t > T('c7') + .3;
    op($('s2r-i3'), took ? 0 : 1); op($('s2r-i1'), took ? 0 : 1);
    const A = life('s2a', t, { mouth: took ? 'grin' : 'flat', brows: 'up', look: [-.3, 0], L: [9, -14], R: took ? [60, -40] : [9, -14], seed: 3 });
    const B = life('s2b', t, { mouth: took ? 'grin' : 'flat', brows: 'up', look: [.3, 0], L: took ? [60, -40] : [9, -14], R: [9, -14], seed: 6 });
    const pa = toScene('s2a', A.hr), pb = toScene('s2b', B.hl);
    op($('s2ha'), took ? 1 : 0); tf($('s2ha'), pa[0] + xa, pa[1] + 30 + (moving(t, a, b) ? -Math.abs(Math.sin(t * 9)) * 10 : 0));
    op($('s2hb'), took ? 1 : 0); tf($('s2hb'), pb[0] + xb, pb[1] + 30 + (moving(t, a + .4, b + .3) ? -Math.abs(Math.sin(t * 9 + 1)) * 10 : 0));
    const sad = t > T('c8');
    laaliMood('s2l', t, sad ? 'sad' : 'worry', { look: sad ? [.2, .4] : [1, 0], tear: t > T('c9'), sway: sad ? 1 : 4 });
  }
});

// ================= S3 camera pulls back: rows and rows of waiting lehengas, all sad =================
const S3IDS = [];
let s3svg = wallSVG('#EBD3B6', '#DEC19F') + floorSVG('#9A6E44');
[470, 760, 1050].forEach((ry, r) => {
  s3svg += rail(40, 1040, ry);
  for (let k = 0; k < 7; k++) {
    const id = `s3k${r}${k}`, me = r === 1 && k === 3; S3IDS.push(id);
    s3svg += laaliAt(id, 540 + (k - 3) * 140, ry, .36, me ? {} : { look: mateLook(r * 3 + k) });
  }
});
addScene('c10', 'c12', {
  svg: s3svg,
  html: pillH(540, 300, 'c11', '300 lehenge · sab <span class="hl">WAIT</span> kar rahe 😶', 'maroon'),
  noWm: true, cam: [2.4, 1], fx: 540, fy: 830, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { S3IDS.forEach((id, i) => laaliMood(id, t, 'sad', { blinkSeed: i * 1.7, tear: id === 's3k13', look: [Math.sin(i) * .5, .3], sway: 1.2 })); }
});

// ================= S4 question to the viewer: is an outfit waiting at your place too? =================
addScene('c12', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFE3"/>` + rosettes('s4r', 540, 760, .12, C.goldTan) + rail(300, 780, 520) + laaliAt('s4l', 540, 520, 1.25),
  html: pillH(540, 300, 'c12', 'Aapke paas bhi koi outfit <span class="hl">WAIT</span> kar raha hai? 👀', 'maroon') +
    bub(190, 600, 300, 'c13', '', 'Haan 😭') + bub(890, 720, 320, 'c13+0.6', '', 'Almari mein 🙈') + bub(190, 860, 320, 'c14', '', 'Dukaan mein 😩') +
    pillH(540, 1110, 'c14', 'Comment karo 👇', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { tf($('s4r'), 540, 760, 1, t * 6); laaliMood('s4l', t, t > T('c14') ? 'happy' : 'worry', { look: [0, 0], sway: 2 }); }
});

// ================= S5 Mukeshbhai takes her off the rack, into the sunlight — CLICK — she blushes =================
addScene('c15', 'c20', {
  svg: homeBG('s5', { noShelf: true, noClock: true }) + sunBeamSVG('s5sun', 90, 290, 560, 440) + rail(40, 420, 470) + garmentStandSVG(560, 470) +
    `<g id="s5m" transform="translate(230,${470 + 98 * .8})">${laaliSVG('s5l', 1, { plastic: true })}</g>` +
    stand('s5k', MUKESH_R, 870, feet(.72), .72) +
    `<g id="s5p" opacity="0">${phoneSVG('s5ph', 0, 0, 110, 200, `<rect x="-40" y="-70" width="80" height="140" rx="10" fill="#FBEFE3"/>`)}</g>` +
    `<g id="s5fl" opacity="0">${flashSVG(80)}</g>` +
    `<g transform="translate(860,420)"><g data-t="c18" data-k="pop" data-out="c19">${burstSVG('CLICK 📸', '#F7D23A', 110, 46)}</g></g>` +
    sparks([[380, 640], [740, 600], [700, 880]], 'c17+0.2') + tag(300, 980, 'c19+0.2', 'Sharma gayi 🙈', 300),
  html: pillH(540, 300, 'c17', 'Pehli baar <span class="hl">ROSHNI</span> mein ✨', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const k = P(t, T('c16') + .3, 1.2, E.io);
    tf($('s5m'), lerp(230, 560, k), lerp(470 + 98 * .8, 470 + 98, k), lerp(.8, 1, k));
    op($('s5l-pl'), 1 - P(t, T('c16') + 1.2, .5));
    op($('s5sun'), P(t, T('c17'), .7));
    const shoot = t > T('c18') - .4;
    const M = life('s5k', t, { mouth: t > T('c16') ? 'grin' : 'flat', brows: 'up', look: [-.7, 0], L: t > T('c16') && t < T('c17') + .5 ? [150, -60] : [9, -14], hL: 'open', R: shoot ? [110, -150] : [9, -14], seed: 4 });
    const p = toScene('s5k', M.hr); op($('s5p'), shoot ? 1 : 0); tf($('s5p'), p[0], p[1] - 30);
    const f = t - T('c18'); op($('s5fl'), f > 0 && f < .35 ? 1 - f / .35 : 0); tf($('s5fl'), p[0], p[1] - 60);
    const mood = t > T('c19') ? 'shy' : t > T('c17') ? 'happy' : t > T('c16') ? 'worry' : 'sad';
    laaliMood('s5l', t, mood, { look: t > T('c18') ? [1, -.3] : [.4, 0], sway: k > 0 && k < 1 ? 6 : 1.5 });
  }
});

// ================= S6 the listing: Mukeshbhai Rentals on Anokhi Reet, Laali's photo =================
const listScreen = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FBF6EE"/>` + arHeader(-430) +
  `<rect x="-240" y="-360" width="480" height="150" rx="20" fill="#fff" stroke="#E8D3A5" stroke-width="3"/><circle cx="-180" cy="-285" r="44" fill="${C.red}" stroke="${OL}" stroke-width="4"/><text x="-180" y="-272" text-anchor="middle" font-size="40">🏪</text>` +
  `<text x="-118" y="-298" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">Mukeshbhai Rentals</text><text x="-118" y="-256" font-family="Inter" font-weight="600" font-size="24" fill="#655C57">Rental shop</text>` +
  `<g transform="translate(150,-238)"><g data-t="c21" data-k="pop"><rect x="-80" y="-24" width="160" height="48" rx="24" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><text y="9" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">LISTED ✓</text></g></g>` +
  `<rect x="-240" y="-180" width="480" height="470" rx="22" fill="#F6E3CF" stroke="#E8D3A5" stroke-width="3"/>` +
  `<g transform="translate(0,-30)">${laaliSVG('s6l', .75)}</g>` +
  `<text y="340" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Laal lehenga ❤️</text>` +
  `<rect x="-200" y="370" width="400" height="76" rx="38" fill="${C.red}"/><text y="420" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">Trial book karo</text>`;
addScene('c20', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="#F7E9D7"/>` + rosettes('s6r', 540, 800, .14, C.goldTan) +
    `<g transform="translate(540,800) scale(.9)"><g data-t="c20" data-k="pop">${phoneSVG('s6p', 0, 0, 560, 1000, listScreen)}</g></g>` +
    `<g id="s6st">${stampSVG('LISTED ✓', 60)}</g>`,
  html: '',
  cam: [1, 1.04], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { tf($('s6r'), 540, 800, 1, t * 6); laaliMood('s6l', t, t > T('c21') ? 'star' : 'happy', {}); stampIn($('s6st'), t, T('c21') + .9, 820, 560, -10); }
});

// ================= S7 Ishani on her sofa scrolling… stops… "YAHI CHAHIYE!" =================
const s7tiles = [0, 1, 2, 3, 4].map(i => `<g transform="translate(${i * 230},0)">${i === 3 ? `<rect x="-100" y="-100" width="200" height="200" rx="16" fill="#fff" stroke="${C.gold}" stroke-width="5"/><g transform="translate(0,-8)">${laaliSVG('s7l', .38)}</g>` : outfitTile(...MATES[i + 2], 200)}</g>`).join('');
addScene('c22', 'c26', {
  svg: homeBG('s7', { noShelf: true, noClock: true, winX: 860 }) + sofaBackSVG(540, FLOOR + 110) + bust('s7i', ISHANI_R.home, 540, FLOOR + 110, 1.1) + sofaFrontSVG(540, FLOOR + 110) +
    `<g id="s7ph">${phoneSVG('s7phn', 0, 0, 120, 220, `<rect x="-44" y="-80" width="88" height="160" rx="10" fill="#FBEFE3"/>`)}</g>` +
    `<g transform="translate(540,560)"><g data-t="c22+0.4" data-k="pop">${uiCard(500, 300)}<clipPath id="s7cp"><rect x="-230" y="-120" width="460" height="240" rx="16"/></clipPath><g clip-path="url(#s7cp)"><g id="s7row">${s7tiles}</g></g></g></g>` +
    tag(210, 880, 'c24', 'Ishani 📱', 250),
  html: bub(540, 760, 560, 'c25', '', '"<span class="hl">YAHI</span> chahiye!" 😍', 46),
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const k = P(t, T('c22') + .6, T('c24') - T('c22') - .6, E.io);
    tf($('s7row'), lerp(460, -690, k), 0);
    const I = life('s7i', t, { mouth: t > T('c25') ? 'grin' : t > T('c24') ? 'o' : 'flat', brows: 'up', look: [0, .6], L: [9, -14], R: [70, -120], seed: 2 });
    const p = toScene('s7i', I.hr); tf($('s7ph'), p[0], p[1] - 40);
    laaliMood('s7l', t, t > T('c25') ? 'star' : t > T('c24') ? 'happy' : 'worry', {});
  }
});

// ================= S8 Ishani at the shop: appointment, trial, mirror — Laali's eyes sparkle =================
const mirror8 = standMirrorSVG('s8m').replace('<g id="s8m-ref" opacity=".7"></g>', `<g id="s8m-ref" opacity=".7"><g transform="translate(0,-400) scale(-.5,.5)">${person('s8r', ISHANI_R.lehenga)}</g></g>`);
addScene('c26', 'c27', {
  svg: shopBG('s8', { noSign: true }) + standL('s8i', ISHANI_R.lehenga, 360, .74, 's8f') + `<g transform="translate(790,${FLOOR})">${mirror8}</g>` +
    tag(780, 380, 'c26', '📅 Appointment ✓', 360) + tag(780, 470, 'c26+0.7', '👗 Trial ✓', 260) + sparks([[150, 620], [560, 640]], 'c26+0.9'),
  html: '',
  cam: [1, 1.04], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s8i', t, { mouth: 'grin', brows: 'up', look: [.6, 0], blush: .3, L: [9, -14], R: [150, -60], hR: 'open', tilt: 4, seed: 2 });
    life('s8r', t, { mouth: 'grin', brows: 'up', look: [.6, 0], L: [9, -14], R: [150, -60], hR: 'open', seed: 2 });
    laaliMood('s8f', t, 'star', {});
  }
});

// ================= S9 first time out of the shop =================
addScene('c27', 'c28', {
  svg: streetBG('s9', { sign: 'MUKESH RENTALS', signFs: 28 }) + stand('s9k', MUKESH_R, 1000, feet(.6), .6) + `<g id="s9w">${standL('s9i', ISHANI_R.lehenga, 560, .74, 's9f')}</g>` + sparks([[300, 700], [820, 520]], 'c27+0.8'),
  html: pillH(540, 300, 'c27', 'Pehli baar dukaan se <span class="hl">BAHAR</span>! 🌞', 'gold'),
  cam: [1, 1.03], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const k = P(t, T('c27') + .1, 1.6, E.io), mv = k > 0 && k < 1;
    tf($('s9w'), lerp(340, 0, k), mv ? -Math.abs(Math.sin(t * 9)) * 10 : 0);
    life('s9i', t, { mouth: 'grin', brows: 'up', look: [-.3, -.2], L: [9, -14], R: [9, -14], seed: 2 });
    life('s9k', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], L: WAVE(t, T('c27')), hL: 'open', R: [9, -14], seed: 4 });
    laaliMood('s9f', t, t > T('c27') + 1 ? 'happy' : 'star', { look: [-.5, -.3] });
  }
});

// ================= S10 the wedding: "Kitni sundar hai!" — Laali glows =================
addScene('c28', 'c31', {
  svg: weddingBG() + `<circle id="s10g" cx="540" cy="860" r="460" fill="url(#glow)" opacity="0"/>` +
    stand('s10a', MUMMY_S, 170, feet(.64), .64) + stand('s10b', SNEHA.wedding, 910, feet(.64), .64) + standL('s10i', ISHANI_R.lehenga, 540, .8, 's10f') +
    sparks([[300, 560], [790, 560], [260, 900], [830, 900]], 'c30'),
  html: bub(540, 380, 620, 'c29', '', '"Kitni <span class="hl">sundar</span> hai!" 😍', 46),
  cam: [1, 1.05], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    op($('s10g'), .9 * P(t, T('c30'), .6));
    life('s10i', t, { mouth: 'grin', brows: 'up', blush: .3, L: [150, -150], hL: 'open', R: [150, -150], hR: 'open', lean: Math.sin(t * 3) * 5, seed: 2 });
    life('s10a', t, { speak: t > T('c29') && t < T('c30'), mouth: 'grin', brows: 'up', look: [.7, 0], L: CLASP, R: CLASP, seed: 6 });
    life('s10b', t, { mouth: t > T('c29') ? 'o' : 'grin', brows: 'up', look: [-.7, 0], L: [9, -14], R: [120, -150], hR: 'open', seed: 3 });
    laaliMood('s10f', t, t > T('c30') ? 'shy' : 'happy', {});
  }
});

// ================= S11 a booking every week: "Ab har hafte NAYI shaadi 😎" =================
addScene('c31', 'c33', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFE3"/>` + rosettes('s11r', 540, 760, .12, C.goldTan) +
    `<g transform="translate(540,610) scale(.75)">${bookingCalendarSVG('s11c', 'BOOKINGS', 5, [3, 10, 17, 24, 31])}</g>` +
    `<g id="s11m" transform="translate(540,${900 + 98 * .9})">${laaliSVG('s11l', .9)}</g>` + tag(190, 1060, 'c31+0.3', 'Rack #7 ❌', 240),
  html: pillH(540, 300, 'c32', 'Ab har hafte <span class="hl">NAYI</span> shaadi 😎', 'maroon'),
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 6);
    for (let k = 0; k < 5; k++) { const el = $(`s11c-t${k}`), kk = P(t, T('c31') + .5 + k * .5, .3); op(el, kk); tf(el, 0, 0, .6 + .4 * kk); }
    tf($('s11m'), 540, 900 + 98 * .9 + hop(t % .9, 0, 26, .42) * (t > T('c32') ? 1 : 0));
    laaliMood('s11l', t, t > T('c32') ? 'cool' : 'happy', {});
  }
});

// ================= S12 CTA: Dukaan hai? Comment SHOP · Laali jaisa lehenga? Comment OUTFIT =================
addScene('c33', 'c34e+0.3', {
  svg: room('s12', { noWindow: false, winX: 860 }) + rosettes('s12r', 540, 760, .12, C.goldTan) + stand('s12k', MUKESH_R, 290, feet(.72), .72) + standL('s12i', ISHANI_R.lehenga, 790, .74, 's12f') +
    `<g transform="translate(540,490)"><g data-t="c33+0.3" data-k="pop" data-out="c34-0.1">${commentBoxSVG('s12c', 720)}</g></g>` +
    `<g transform="translate(540,490)"><g data-t="c34" data-k="pop">${commentBoxSVG('s12d', 720)}</g></g>`,
  html: pillH(540, 300, 'c33', '🏪 Dukaan hai? Comment <span class="hl">SHOP</span>', 'maroon', 'c34-0.1') + pillH(540, 300, 'c34', '👗 Laali jaisa lehenga? Comment <span class="hl">OUTFIT</span>', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 6);
    life('s12k', t, { speak: t < T('c34'), mouth: 'grin', brows: 'up', look: [.4, 0], L: [9, -14], R: t < T('c34') ? [150, -60] : [9, -14], hR: 'point', seed: 4 });
    life('s12i', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], L: t > T('c34') ? [150, -60] : [9, -14], hL: 'point', R: [9, -14], seed: 2 });
    laaliMood('s12f', t, t > T('c34') ? 'star' : 'happy', { look: [-.4, 0] });
    commentType('s12c', t, T('c33') + 1.0, 'SHOP', 720, 8); commentType('s12d', t, T('c34') + 1.0, 'OUTFIT', 720, 8);
  }
});

// ================= follow card: Mukeshbhai and Ishani (in Laali), full-body =================
addScene('c34e+0.3', 9999, {
  svg: room('s13', { noWindow: false, winX: 860 }) + rosettes('s13r', 540, 780, .1, '#D9B98A') + stand('s13k', MUKESH_R, 300, feet(.7), .7) + standL('s13i', ISHANI_R.lehenga, 780, .72, 's13f'),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c34e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s13r'), 540, 780, 1, t * 5);
    life('s13k', t, { mouth: 'grin', brows: 'up', tilt: -4, L: [9, -14], R: [150, -150], hR: 'open', seed: 4 });
    life('s13i', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 2 });
    laaliMood('s13f', t, 'happy', {});
  }
});

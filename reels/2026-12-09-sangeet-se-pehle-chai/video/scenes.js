// ===== Sangeet se 1 din pehle… lehenge pe CHAI gir gayi ☕😱 (cozy living room, market, disco sangeet stage; female voice) =====
// Kinjal (KINJAL_C) narrates; Bhumi (BHUMI), Mummy (MUMMY), the dulhan (BRIDE_O). The app is named in Bhumi's line
// Round 1: the app stays a mystery ("ye app", ? ? ? header) and is revealed as Anokhi Reet at the end. No prices.
const KC = KINJAL_C, PEACH = { c: '#F6A98E', d: '#E08A6F', dupatta: '#F8D8C8' };
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true }, o));
const SKIRT_HIT = [10, 250]; // where the chai lands on the skirt (body coordinates)

// ================= S1-S2 SLOW-MO hook: a chai cup tumbling towards the cream lehenga… freeze — "Sangeet KAL hai… aur ye? 😱" =================
addScene(0, 'c6', {
  svg: room('s1', { noWindow: true }) + `<circle cx="540" cy="900" r="520" fill="url(#glow)" opacity=".6"/>` + stand('s1p', KC.cream, 470, feet(1.0), 1.0) +
    `<g id="s1trail">${[0, 1, 2, 3].map(i => `<path id="s1dr${i}" d="M0,-12 Q10,4 0,12 Q-10,4 0,-12 Z" fill="#9A6331" stroke="${OL}" stroke-width="3"/>`).join('')}</g>` +
    `<g id="s1cup"><g transform="scale(1.5)">${teaCupSVG(false)}</g></g>` +
    `<g id="s1lines" opacity=".5">${[0, 1, 2].map(i => `<path d="M${-60 + i * 40},-170 L${-30 + i * 40},-260" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>` +
    `<rect id="s1tint" width="${W}" height="${H}" fill="#3A2A55" opacity="0"/>` + flash('s1fl'),
  html: `<div class="title" style="top:330px;font-size:60px;-webkit-text-stroke-color:#4a0002" data-t="-1" data-out="c4">Sangeet <span class="g">KAL</span> hai… aur ye? 😱</div>` +
    pillH(540, 340, 'c4', 'Aage ka scene <span class="hl">shock</span> karega 👀', 'gold'),
  noWm: true, cam: [1, 1.08], fy: 900,
  upd(t) {
    const tf0 = T('c3'), k = Math.min(.92, clamp((t - .2) / (tf0 + .2)) * .92), frozen = t >= tf0;
    const hit = toScene('s1p', SKIRT_HIT), x0 = 930, y0 = 420;
    const x = lerp(x0, hit[0] + 40, k), y = lerp(y0, hit[1] - 60, k) - Math.sin(k * Math.PI) * 120, r = lerp(-20, 150, k);
    tf($('s1cup'), x, y, 1, r);
    [0, 1, 2, 3].forEach(i => { const kk = Math.max(0, k - .05 * (i + 1)); tf($(`s1dr${i}`), lerp(x0, hit[0] + 40, kk) + 30, lerp(y0, hit[1] - 60, kk) - Math.sin(kk * Math.PI) * 120 + 40, 1 - i * .15); });
    tf($('s1lines'), x, y, 1, r * .2); op($('s1lines'), frozen ? 0 : .5);
    op($('s1tint'), frozen ? .18 : 0); const fl = t - tf0; op($('s1fl'), fl > 0 && fl < .25 ? (1 - fl / .25) * .8 : 0);
    life('s1p', t, { mouth: t > 1 ? (frozen ? 'shock' : 'o') : 'smile', brows: 'up', look: [.6, -.5], sweat: frozen ? .6 : 0, R: [60, -120], hR: 'open', L: [40, -40], hL: 'open', seed: 1 });
  }
});

// ================= S3 living room: the final trial twirl; Mummy walks in with a chai tray — "Bas aakhri trial ✨" =================
addScene('c6', 'c9', {
  svg: room('s2') + sofaSVG(560, FLOOR + 20) + `<g id="s2tw">${stand('s2p', KC.cream, 0, feet(.82), .82)}</g>` + `<g id="s2mw">${stand('s2m', MUMMY, 0, feet(.8), .8)}</g>` + `<g id="s2tr">${chaiTraySVG(3)}</g>`,
  html: pillH(540, 340, 'c8', 'Bas <span class="hl">aakhri trial</span> ✨', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    const tw = P(t, T('c7') + .2, 1.1, E.io), sx = Math.cos(tw * Math.PI * 2);
    tf($('s2tw'), 380, 0, Math.abs(sx) < .15 ? .15 * Math.sign(sx || 1) : sx, 0, 0, 0, 1);
    life('s2p', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 3, R: [120, -40], hR: 'open', L: [120, -40], hL: 'open', seed: 1 });
    const [mx, my] = glide(t, T('c8') - .3, 1.3, 1250, 830); tf($('s2mw'), mx, my, 1);
    const M = life('s2m', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], R: [60, -60], hR: 'open', L: [60, -60], hL: 'open', seed: 4 });
    atHand('s2tr', 's2m', M.hl, mx - 30, my + 10, 0, .8);
  }
});

// ================= S4 Mummy trips — SPLASH — the stain spreads — everyone freezes — "Poora lehenga… BHOORA ☕" =================
addScene('c9', 'c13', {
  svg: room('s3') + sofaSVG(560, FLOOR + 20) + stand('s3p', KC.cream, 320, feet(.82), .82) + `<g id="s3sp">${chaiSplashSVG('s3x')}</g>` + stand('s3m', MUMMY, 840, feet(.8), .8) +
    `<g id="s3tr">${chaiTraySVG(2)}</g><g id="s3cup">${teaCupSVG(false)}</g>` + flash('s3fl', '#FFF3DA'),
  html: `<div class="title" style="top:340px;font-size:62px;-webkit-text-stroke-color:#3a1d05" data-t="c11">Poora lehenga… <span class="g">BHOORA</span> ☕</div>`,
  noWm: true, cam: [1, 1.03], fy: 860,
  upd(t) {
    const trip = T('c9') + .3, land = T('c10') + .2, hit = toScene('s3p', SKIRT_HIT);
    const tk = P(t, trip, .35, E.out), after = t > land;
    const M = life('s3m', t, { mouth: t > trip ? 'shock' : 'smile', brows: 'up', look: [-.8, 0], lean: -tk * 10, tilt: -tk * 8, R: [lerp(60, 150, tk), -40], hR: 'open', L: [lerp(60, 35, tk), -30], hL: 'open', seed: 4 });
    atHand('s3tr', 's3m', M.hl, -30, 10, -tk * 25, .8);
    const ck = clamp((t - trip) / (land - trip)), p0 = toScene('s3m', M.hl);
    tf($('s3cup'), lerp(p0[0] - 60, hit[0] + 30, ck), lerp(p0[1] - 20, hit[1] - 30, ck) - Math.sin(ck * Math.PI) * 220, .8, ck * 300); op($('s3cup'), t > trip && !after ? 1 : 0);
    tf($('s3sp'), hit[0], hit[1], .8); splashUpd('s3x', t, land);
    const fl = t - land; op($('s3fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .7 : 0);
    life('s3p', t, { mouth: after ? 'shock' : (t > trip ? 'o' : 'smile'), brows: 'up', look: after ? [0, .6] : [.7, 0], sweat: after ? .7 : 0, R: after ? [40, -150] : [9, -14], hR: 'open', L: after ? [40, -150] : [9, -14], hL: 'open', seed: 1 });
  }
});

// ================= S5 phone call with the dry cleaner — "Teen din lagenge 🤷‍♂️" — calendar "Sangeet: KAL 📅" =================
addScene('c13', 'c15', {
  svg: room('s4', { noWindow: true }) + stand('s4p', KC.cream, 270, feet(.8), .8) + `<g id="s4sp">${chaiSplashSVG('s4x')}</g>` + `<g id="s4ph">${phoneBackSVG(.45)}</g>` +
    `<g transform="translate(770,760) scale(.6)"><g data-t="c13" data-k="pop">${phoneSVG('s4call', 0, 0, 560, 1000, callScreenSVG('Dry Cleaner', 'On call… 00:08', '👔'))}</g></g>` +
    `<g transform="translate(770,1130)"><g data-t="c14+0.4" data-k="pop"><rect x="-200" y="-70" width="400" height="140" rx="20" fill="#fff" stroke="${OL}" stroke-width="5"/><rect x="-200" y="-70" width="400" height="50" rx="20" fill="${C.red}"/><text y="-34" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">📅 CALENDAR</text><text y="42" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Sangeet: <tspan fill="${C.red}">KAL</tspan></text></g></g>`,
  html: bub(770, 330, 460, 'c14', '', '"<span class="hl">Teen din</span> lagenge" 🤷‍♂️', 40),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    const P_ = life('s4p', t, { mouth: t > T('c14') ? 'shock' : 'worry', brows: 'worry', look: [.6, 0], R: [150, -165], hR: 'fist', L: [40, -60], hL: 'open', sweat: .5, seed: 1 });
    atHand('s4ph', 's4p', P_.hr, 0, -20, 0);
    const hit = toScene('s4p', SKIRT_HIT); tf($('s4sp'), hit[0], hit[1], .8); tf($('s4x-st'), 0, 0, 1);
  }
});

// ================= S6 the crowded market: tags "Budget se bahar 💸" / "Bahut mehenga 😬" — Kinjal exhausted 😩 =================
addScene('c15', 'c18', {
  svg: streetBG('s5') + `<g transform="translate(150,560)">${lehengaHangerSVG('', { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, .5)}</g><g transform="translate(940,580)">${lehengaHangerSVG('', { c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, .5)}</g>` +
    `<g transform="translate(250,660)"><g data-t="c16" data-swing="9">${priceTagSVG('s5t1', 'Budget se bahar 💸', 0, 0, { fs: 32 })}</g></g>` +
    `<g transform="translate(860,690)"><g data-t="c17" data-swing="9">${priceTagSVG('s5t2', 'Bahut mehenga 😬', 0, 0, { fs: 32 })}</g></g>` +
    guestsRowSVG(860, 8) + stand('s5p', KC.home, 540, feet(.78), .78),
  html: pillH(540, 340, 'c15', 'Market mein <span class="hl">bheed</span> 😩', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) {
    const tired = t > T('c17');
    life('s5p', t, { mouth: tired ? 'sad' : 'worry', brows: 'worry', look: [Math.sin(t * 2) * .8, 0], sweat: .8, lean: tired ? 4 : 0, R: tired ? [20, -150] : [9, -14], hR: 'open', L: [9, -14], seed: 1 });
  }
});

// ================= S7 crying on the sofa; Bhumi with her phone — "Anokhi Reet dekh. Apne sheher mein hi milega 📲" =================
const sofaScene = id => room(id, { noWindow: true, lamp: true, lampX: 900 }) + sofaBackSVG(540, FLOOR + 110) + bust(id + 'p', KC.home, 400, FLOOR + 110, 1.0) + bust(id + 'b', BHUMI, 720, FLOOR + 110, 1.0) +
  `<g id="${id}ph">${phoneBackSVG(.42)}</g>` + sofaFrontSVG(540, FLOOR + 110);
function sofaUpd(id, t) {
  const say = t > T('c19') + .2;
  life(id + 'p', t, { pivot: 0, mouth: say ? 'o' : 'sad', brows: 'worry', closed: !say, tear: say ? .4 : 1, look: say ? [.7, .1] : [0, .3], tilt: say ? 4 : -6, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
  const B = life(id + 'b', t, { pivot: 0, mouth: say ? talkMouth(t, true) : 'worry', brows: say ? 'up' : 'worry', look: [-.7, 0], tilt: -4, R: [60, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 6 });
  atHand(id + 'ph', id + 'b', B.hr, 0, -30, 0);
}
addScene('c18', 'c20', {
  svg: sofaScene('s6'), html: pillH(540, 340, 'c18', 'Main <span class="hl">ro rahi</span> thi… 😭', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) { sofaUpd('s6', t); }
});
addScene('c20', 'c22', {
  svg: sofaScene('s6b'), html: bub(540, 380, 820, '-1', '', '"Ye <span class="hl">app</span> dekh. Apne <span class="hl">sheher</span> mein hi milega" 📲', 38),
  noWm: true, cam: [1.04, 1.07], fy: 900, capY: 1420,
  upd(t) { sofaUpd('s6b', t); }
});

// ================= S8 the same evening (clock 7 PM): 📍 City → 🎉 Sangeet → peach lehenga → 📅 Appointment =================
const STEPS = [['c22', '📍 <span class="hl">City</span> ✓'], ['c23', '🎉 <span class="hl">Sangeet</span> ✓'], ['c24', '🍑 <span class="hl">Peach lehenga</span> ✓'], ['c25', '📅 <span class="hl">Appointment</span> ✓']];
addScene('c22', 'c26', {
  svg: room('s7', { night: true, noWindow: true, lamp: true, lampX: 200 }) + `<g transform="translate(200,420)"><g data-t="c22" data-k="pop">${countdownClockSVG('s7c', 'SHAAM 7 PM', 95)}</g></g>` +
    stand('s7p', KC.home, 210, feet(.62), .62) +
    `<g transform="translate(680,860) scale(.86)"><g data-t="c22-0.1" data-k="pop">${phoneSVG('s7ph', 0, 0, 560, 1000, arPickScreen('s7a', { chips: ['📍 City', '🎉 Sangeet', '📅 Slot'], pick: 1, mystery: true }))}</g></g>`,
  html: STEPS.map(([a, h], i) => pillH(540, 330, a, h, 'gold', i < 3 ? `${STEPS[i + 1][0]}-0.05` : '')).join(''),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1390,
  upd(t) {
    chipOnAR('s7a', 0, P(t, T('c22') + .3, .25)); chipOnAR('s7a', 1, P(t, T('c23') + .2, .25)); chipOnAR('s7a', 2, P(t, T('c25'), .25));
    [0, 1, 2, 3].forEach(i => op($(`s7a-r${i}`), P(t, T('c23') + .6 + i * .1, .2)));
    op($('s7a-sel'), P(t, T('c24') + .3, .2)); op($('s7a-bk'), P(t, T('c25') + .5, .2));
    tf($('s7c-m'), 0, 0, 1, (t - T('c22')) * 90); tf($('s7c-h'), 0, 0, 1, 210);
    life('s7p', t, { mouth: t > T('c24') ? 'grin' : 'o', brows: 'up', look: [.8, -.2], R: [60, -110], hR: 'fist', L: [9, -14], seed: 1 });
  }
});

// ================= S9 the trial: Kinjal in the peach lehenga — "Pehle wale se bhi SUNDAR 😍" =================
addScene('c26', 'c28', {
  svg: trialRoomBG('s8') + `<circle cx="540" cy="820" r="400" fill="url(#glow)" opacity=".75"/>` + `<g id="s8tw">${stand('s8p', KC.peach, 0, feet(.84), .84)}</g>` + sparks([[300, 560], [780, 540], [540, 470], [260, 900], [820, 880]], 'c26+0.3'),
  html: pillH(540, 330, 'c26', '🪞 <span class="hl">Trial</span> ✓', 'green', 'c27-0.05') + pillH(540, 330, 'c27', 'Pehle wale se bhi <span class="hl">SUNDAR</span> 😍', 'maroon'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const tw = P(t, T('c26') + .2, 1.0, E.io), sx = Math.cos(tw * Math.PI * 2);
    tf($('s8tw'), 540, 0, Math.abs(sx) < .15 ? .15 * Math.sign(sx || 1) : sx, 0, 0, 0, 1);
    life('s8p', t, { mouth: 'grin', brows: 'up', blush: .7, look: [0, 0], tilt: Math.sin(t * 3) * 4, R: [130, -40], hR: 'open', L: [130, -40], hL: 'open', seed: 1 });
  }
});

// ================= S10 "Shaadi se pehle aisa disaster hua hai? 👇" — comment chips float up =================
addScene('c28', 'c31', {
  svg: bokehBG('s9') + bust('s9p', KC.peach, 540, FLOOR + 160, 1.25) +
    `<g transform="translate(560,1000)">${commentChipsSVG('s9k', ['Haan 😭', 'Darzi ne dhokha diya 🙄', 'Kapda chhota ho gaya 🙈'])}</g>`,
  html: pillH(540, 340, 'c28', 'Shaadi se pehle aisa <span class="hl">disaster</span> hua hai? 👇', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    bokehUpd('s9', t); commentChips('s9k', 3, t, T('c29'), .6, -260, 120);
    life('s9p', t, { pivot: 0, mouth: talkMouth(t, true), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: t > T('c30') ? [150, -60] : [9, -14], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S11 the sangeet, disco lights: Kinjal dances; the dulhan runs up — "Ye kab liya?! Pehle wale se bhi achha hai! 😍" =================
addScene('c31', 'c35', {
  svg: discoStageBG('s10') + `<g id="s10kw">${stand('s10p', KC.peach, 0, feet(.8), .8)}</g>` + `<g id="s10bw">${stand('s10b', BRIDE_O, 0, feet(.8), .8)}</g>` + sparks([[200, 760], [880, 720]], 'c31+0.2'),
  html: pillH(540, 380, 'c31', '🎶 <span class="hl">Agle din:</span> sangeet', 'gold', 'c33-0.05') + bub(560, 400, 860, 'c33', '', '"Ye <span class="hl">kab liya?!</span> Pehle wale se bhi achha hai!" 😍', 38),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1390,
  upd(t) {
    discoUpd('s10', t);
    const beat = Math.sin(t * 6), stop = t > T('c33') - .2;
    tf($('s10kw'), 340, stop ? 0 : -Math.abs(beat) * 16, 1);
    life('s10p', t, { mouth: stop ? 'o' : 'grin', brows: 'up', look: stop ? [.8, 0] : [0, -.2], tilt: stop ? 0 : beat * 6, R: stop ? [9, -14] : [150 + beat * 10, -40], hR: 'open', L: stop ? [9, -14] : [150 - beat * 10, -40], hL: 'open', seed: 1 });
    const [bx, by] = glide(t, T('c32') - .2, 1.0, 1250, 760); tf($('s10bw'), bx, by, 1);
    life('s10b', t, { mouth: t > T('c33') ? talkMouth(t, true) : 'grin', brows: 'up', look: [-.8, 0], R: t > T('c33') ? [80, -30] : [9, -14], hR: 'point', L: t > T('c33') ? CLASP : [9, -14], hL: 'open', seed: 7 });
  }
});

// ================= S12 Mummy laughs with a chai cup — "Chai ne toh UPGRADE kara diya 😂" =================
addScene('c35', 'c37', {
  svg: discoStageBG('s11') + stand('s11p', KC.peach, 280, feet(.78), .78) + stand('s11m', MUMMY, 730, feet(.82), .82) + `<g id="s11cup">${teaCupSVG(true)}</g>`,
  html: bub(560, 400, 820, 'c36', '', '"Chai ne toh <span class="hl">UPGRADE</span> kara diya" 😂', 40),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1390,
  upd(t) {
    discoUpd('s11', t);
    const M = life('s11m', t, { mouth: t > T('c36') ? talkMouth(t, true) : 'big', brows: 'up', closed: Math.floor(t * 2.5) % 3 === 0, look: [-.7, 0], tilt: Math.sin(t * 7) * 4, R: [70, -110], hR: 'fist', L: [9, -14], seed: 4 });
    atHand('s11cup', 's11m', M.hr, 0, -10, 0, .7);
    life('s11p', t, { mouth: 'big', brows: 'up', blush: .5, look: [.7, 0], tilt: Math.sin(t * 8) * 3, R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 1 });
  }
});

// ================= S13 the reveal: "Aur woh app kaun sa tha?…" — the ? ? ? header flips to Anokhi Reet =================
addScene('c37', 'c39+0.8', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".5"/>` +
    `<g transform="translate(600,860) scale(.82)"><g data-t="c37" data-k="pop">${phoneSVG('s13ph', 0, 0, 560, 1000, arPickScreen('s13a', { chips: ['📍 City', '🎉 Sangeet', '📅 Slot'], pick: 1, mystery: true }))}</g></g>` +
    stand('s13p', KC.peach, 170, feet(.6), .6) + sparks([[300, 520], [880, 520], [260, 1220], [900, 1200], [600, 420]], 'c38') + flash('s13fl'),
  html: pillH(540, 340, 'c37', 'Woh <span class="hl">app</span> kaun sa? 🤔', 'gold', 'c38-0.05') +
    `<div class="title" style="top:340px;font-size:88px" data-t="c38">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1420,
  upd(t) {
    tf($('s13r'), 540, 860, 1, t * 8);
    const rv = t > T('c38');
    op($('s13a-real'), P(t, T('c38'), .2)); op($('s13a-sel'), 1); op($('s13a-bk'), 1);
    [0, 1, 2].forEach(i => chipOnAR('s13a', i, 1)); [0, 1, 2, 3].forEach(i => op($(`s13a-r${i}`), 1));
    const fl = t - T('c38'); op($('s13fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .8 : 0);
    life('s13p', t, { mouth: rv ? 'grin' : 'smile', brows: 'up', look: [.8, -.3], wink: rv && t > T('c38') + .5, R: [80, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S14 end card: logo, "Last minute outfit chahiye? ⏰", comment box typing OUTFIT; Kinjal waves =================
addScene('c39+0.8', 9999, {
  svg: `<defs><linearGradient id="s14pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1E6"/><stop offset="1" stop-color="#F9C9B4"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s14pk)"/>` +
    rosettes('s14r', 540, 760, .16, C.red) + `<g transform="translate(540,676)"><g data-t="c40" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>` +
    sparks([[150, 560], [930, 560]], 'c39+0.8') + stand('s14p', KC.peach, 540, feet(.56), .56) + `<g id="s14cup">${teaCupSVG(true)}</g>`,
  html: `<img id="s14wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:540px;width:760px;font-size:44px" data-t="c39+0.9">Last minute <span class="hl">outfit</span> chahiye? ⏰</div>` +
    pillH(540, 1275, 'c40+0.3', 'Comment <span class="hl">OUTFIT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1385,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 760, 1, t * 5);
    commentType('s14cb', t, T('c40') + .2, 'OUTFIT', 700, 7);
    const K = life('s14p', t, { speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c39') + .8), hR: 'open', L: [60, -110], hL: 'fist', seed: 1 });
    atHand('s14cup', 's14p', K.hl, 0, -10, 0, .5);
  }
});

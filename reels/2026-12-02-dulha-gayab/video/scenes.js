// ===== Shaadi ke din dulha gayab! (wedding venue, hotel, parking, street, rental shop; male voice) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 40) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const burst = (x, y, at, txt, fill = '#F7D23A', r = 110, fs = 44, rot = -8) => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop">${burstSVG(txt, fill, r, fs)}</g></g>`;
const REDTITLE = (top, html, at = '-1', fs = 104) => `<div class="title" style="top:${top}px;font-size:${fs}px;color:#FF4D5E" data-t="${at}">${html}</div>`;
const RUN = (t, f = 9) => ({ L: [60 + Math.sin(t * f) * 50, -70], R: [60 - Math.sin(t * f) * 50, -70], hL: 'fist', hR: 'fist', y: -Math.abs(Math.sin(t * f)) * 18 });
const AUNTIE = dress(GUEST_W1, { skirt: { c: '#7A4FA0', d: '#5D3A7E', b: C.gold } });
const venue = id => weddingHallBG(id) + toranSVG(W, 230);

// ================= S1 hook: baraat ready, ghodi ready, band ready… empty spotlight — "DULHA GAYAB! 😱" =================
addScene(0, 'c4', {
  svg: venue('s1') + `<g transform="translate(240,${FLOOR + 60}) scale(1.2)">${ghodiSVG()}</g>` +
    stand('s1d', dress(GUEST_M, { pants: { c: '#F2EADF', d: '#D8CDBE', hem: 190 } }), 660, feet(.62), .62) + `<g id="s1dh"><g transform="scale(.62)">${dholSVG()}</g></g>` +
    `<path d="M880,330 L760,${FLOOR + 40} L1000,${FLOOR + 40} Z" fill="#FFF6C8" opacity=".55"/><ellipse cx="880" cy="${FLOOR + 40}" rx="120" ry="24" fill="#FFF6C8" opacity=".8"/>` +
    `<g transform="translate(880,${FLOOR - 160})"><g data-t="c3" data-k="pop" data-bob="8"><text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="200" fill="${C.red}" stroke="${OL}" stroke-width="8" paint-order="stroke">?</text></g></g>`,
  html: REDTITLE(430, 'DULHA GAYAB! 😱', 'c3', 104) +
    pillH(230, 560, 'c1', 'Baraat ✓', 'green', 'c3') + pillH(540, 560, 'c1+0.9', 'Ghodi ✓', 'green', 'c3') + pillH(850, 560, 'c2', 'Band baja ✓', 'green', 'c3'),
  noWm: true, cam: [1, 1.06], fy: 820,
  upd(t) {
    const B = life('s1d', t, { mouth: t > T('c3') ? 'o' : 'grin', brows: t > T('c3') ? 'up' : 'norm', look: t > T('c3') ? [.9, 0] : [0, 0],
      L: [60 + Math.sin(t * 14) * 20, -100], R: [60 - Math.sin(t * 14) * 20, -100], hL: 'fist', hR: 'fist', seed: 3 });
    const p = toScene('s1d', B.hl), q = toScene('s1d', B.hr); tf($('s1dh'), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 30);
  }
});

// ================= S2 the confused ghodi — "Dulha kahan gaya? End mein 😂" =================
addScene('c4', 'c6', {
  svg: venue('s2') + `<g transform="translate(330,${FLOOR + 420}) scale(2.6)"><g id="s2g">${ghodiSVG()}</g></g>` +
    `<g transform="translate(860,700)"><g data-t="c4+0.3" data-k="pop" data-bob="8"><text font-family="Inter" font-weight="900" font-size="120" fill="${C.red}" stroke="${OL}" stroke-width="6" paint-order="stroke">?</text></g></g>` +
    `<g transform="translate(960,560)"><g data-t="c4+0.6" data-k="pop" data-bob="8"><text font-family="Inter" font-weight="900" font-size="90" fill="${C.red}" stroke="${OL}" stroke-width="6" paint-order="stroke">?</text></g></g>`,
  html: pillH(540, 340, 'c4+0.1', 'Dulha kahan gaya? <span class="hl">End mein</span> 😂', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  upd(t) { tf($('s2g'), 0, 0, 1, Math.sin(t * 2.2) * 4, 0, -150); }
});

// ================= S3 Mama ji runs down the hotel corridor =================
addScene('c6', 'c7', {
  svg: hotelCorridorBG('s3') + `<g id="s3run">${stand('s3m', MAMAJI, 0, feet(.9), .9)}</g>`,
  html: pillH(540, 340, 'c6+0.2', '🏨 Poora <span class="hl">hotel</span>', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 900,
  upd(t) {
    const k = P(t, T('c6'), T('c7') - T('c6'), E.lin);
    tf($('s3run'), lerp(980, 160, k), 0);
    life('s3m', t, Object.assign(RUN(t), { mouth: 'o', brows: 'worry', look: [-.6, 0], sweat: 1, seed: 4 }));
  }
});

// ================= S3b Chacha ji in the parking with a torch =================
addScene('c7', 'c8', {
  svg: parkingLotBG('s3b') + stand('s3c', CHACHA, 560, feet(.85), .85) + `<g id="s3t"><g transform="scale(.9)">${torchBeamSVG(620)}${torchSVG()}</g></g>`,
  html: pillH(540, 340, 'c7+0.2', '🔦 Parking tak <span class="hl">check</span>', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 900,
  upd(t) {
    const sweep = Math.sin(t * 2.4) * 18;
    const B = life('s3c', t, { mouth: 'worry', brows: 'worry', look: [.8, Math.sin(t * 2.4) * .3], sweat: .6, R: [100, -40], hR: 'fist', L: [9, -14], seed: 5 });
    atHand('s3t', 's3c', B.hr, 0, 0, sweep - 10);
  }
});

// ================= S4 the bride's family whispers — "Kahin bhaag toh nahi gaya? 🤨" =================
addScene('c8', 'c10', {
  svg: venue('s4') + stand('s4f', SASUR, 380, feet(.8), .8) + stand('s4w', AUNTIE, 700, feet(.78), .78),
  html: bub(560, 420, 640, 'c9', '', '"Kahin <span class="hl">bhaag</span> toh nahi gaya?" 🤨', 42) + pillH(540, 300, 'c8+0.2', 'Ladki waale 👀', 'gold', 'c9-0.05'),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    life('s4f', t, { speak: t > T('c9'), mouth: t > T('c9') ? undefined : 'flat', brows: 'angry', look: [.8, 0], R: [150, -150], hR: 'open', L: [9, -14], tilt: 6, seed: 6 });
    life('s4w', t, { mouth: t > T('c9') ? 'o' : 'flat', brows: 'up', look: [-.8, 0], L: [9, -14], R: [60, -120], hR: 'open', tilt: -6, seed: 7 });
  }
});

// ================= S5 Pandit ji taps his watch — "⏰ Muhurat: 30 min" =================
addScene('c10', 'c11', {
  svg: archStageBG('s5', { wall: '#F9D9C2' }) + stand('s5p', PANDIT, 460, feet(.86), .86) +
    `<g transform="translate(830,640)"><g data-t="c10+0.2" data-k="pop">${countdownClockSVG('s5c', '', 110)}</g></g>`,
  html: pillH(540, 340, 'c10+0.3', '⏰ Muhurat: <span class="hl">30 min</span>', 'maroon'),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const tap = Math.abs(Math.sin(t * 8)) * 10;
    life('s5p', t, { mouth: 'worry', brows: 'worry', look: [-.3, .6], L: [80, -110], hL: 'fist', R: [70 + tap, -120], hR: 'point', seed: 8 });
    tf($('s5c'), 0, 0, 1, Math.sin(t * 20) * 3);
  }
});

// ================= S6 "Shaadi mein kabhi badi musibat mein phase ho? 👀" — comment bubbles =================
addScene('c11', 'c14', {
  svg: venue('s6') + stand('s6m', MAMAJI, 230, feet(.7), .7) + stand('s6c', CHACHA, 540, feet(.7), .7) + stand('s6f', SASUR, 850, feet(.7), .7) +
    `<rect x="-20" y="250" width="${W + 40}" height="190" fill="#C0262D" stroke="${OL}" stroke-width="${OW}"/>`,
  html: `<div class="title" style="top:345px;font-size:58px" data-t="c11">Shaadi mein kabhi <span class="g">badi musibat</span> mein phase ho? 👀</div>` +
    bub(230, 600, 260, 'c12+0.3', '', '💬 Haan 😭', 40) + bub(560, 700, 420, 'c13-0.4', '', '💬 Darzi ne dhoka diya 😤', 36) + bub(870, 600, 290, 'c13+0.3', '', '💬 Haan bhai 🙈', 38),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    life('s6m', t, { mouth: 'sad', brows: 'worry', look: [.3, 0], sweat: .8, L: [9, -14], R: [9, -14], seed: 4 });
    life('s6c', t, { mouth: 'worry', brows: 'worry', look: [0, 0], L: [158, -132], R: [158, -132], hL: 'open', hR: 'open', seed: 5 });
    life('s6f', t, { mouth: 'flat', brows: 'angry', look: [-.4, 0], L: [6, -128], R: [6, -128], seed: 6 });
  }
});

// ================= S7 "Asli TWIST! 🔥" =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s7r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c14+0.2'),
  html: `<div class="title" style="top:860px;font-size:130px" data-t="c14">Asli <span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300, tin: .3, trans: 'zoom',
  upd(t) { tf($('s7r'), 540, 860, 1, t * 8); }
});

// ================= S8 flashback: the sherwani tears at the shoulder — "RRRIP!" — ₹50,000 (Udaharan) =================
addScene('c15', 'c19', {
  svg: homeBG('s8', { noClock: true, noShelf: true, winX: 90 }) + bedSVG(830, FLOOR + 20, 420, '#D9577A') + stand('s8a', AAKASH.cream, 470, feet(.86), .86) +
    `<g id="s8tear" opacity="0">${tearSVG(1.1)}</g>` + burst(250, 620, 'c18', 'RRRIP!', '#F7D23A', 130, 52, -12) + flashbackFrameSVG(),
  html: pillH(540, 330, 'c15', '⏪ Subah <span class="hl">8 baje…</span>', 'gold') + pillH(760, 470, 'c16+0.3', '₹50,000 <span class="hl">(Udaharan)</span>', '', 'c18'),
  noWm: true, cam: [1, 1.05], fy: 800, tin: .3, trans: 'fade',
  upd(t) {
    const rip = t > T('c18');
    const B = life('s8a', t, { mouth: rip ? 'shock' : 'smile', brows: rip ? 'up' : 'norm', look: rip ? [-.9, -.4] : [.2, 0], sweat: rip ? 1 : 0,
      L: rip ? [158, -132] : [120 + Math.sin(t * 6) * 10, -150], R: rip ? [158, -132] : [9, -14], hL: rip ? 'open' : 'fist', hR: 'open', y: rip ? Math.sin(t * 40) * 3 * Math.exp(-(t - T('c18')) * 2) : 0, seed: 9 });
    const s = toScene('s8a', [-96, -236]); tf($('s8tear'), s[0], s[1], 1, -20); op($('s8tear'), rip ? 1 : 0);
  }
});

// ================= S9 the darzi's phone is off — "1 GHANTA ⏰" =================
addScene('c19', 'c21', {
  svg: homeBG('s9', { noClock: true, noShelf: true, noWindow: true }) + `<g transform="translate(540,800) scale(.68)">${phoneSVG('s9p', 0, 0, 560, 1000, callScreen('Darzi 🧵', 'Switched off ❌'))}</g>` +
    `<g transform="translate(880,1090)"><g data-t="c20" data-k="pop">${countdownClockSVG('s9c', '', 90)}</g></g>` + bust('s9a', AAKASH.cream, 230, 1560, .8) + counterSVG(1500),
  html: pillH(540, 320, 'c20', '<span class="hl">1 GHANTA</span> ⏰', 'maroon big'),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1400,
  upd(t) {
    life('s9a', t, { pivot: 0, mouth: 'worry', brows: 'worry', look: [.8, -.6], sweat: 1, L: [9, -14], R: [9, -14], seed: 9 });
    tf($('s9c'), 0, 0, 1, Math.sin(t * 20) * 3);
  }
});

// ================= S10 the app: "Paas ki dukaan 📍 · Royal Sherwani" =================
addScene('c21', 'c24', {
  svg: homeBG('s10', { noClock: true, noShelf: true, noWindow: true }) + `<circle cx="540" cy="760" r="480" fill="url(#glow)" opacity=".6"/>` +
    `<g transform="translate(540,810) scale(.7)"><g data-t="c21" data-k="pop">${phoneSVG('s10p', 0, 0, 560, 1000, sherScreen('Royal Sherwani', 'Paas ki dukaan · 📍 1 km', ['Size L', 'Maroon', '📍 Paas'], 'Dukaan dekho', { hide: true, chipAt: ['c21b', 'c21b+0.5', 'c22'] }))}</g></g>` +
    `<g transform="translate(860,520)"><g data-t="c22+0.2" data-k="drop">${mapPinSVG(C.red, 40)}</g></g>` + bust('s10a', AAKASH.cream, 870, 1560, .8) + counterSVG(1500),
  html: pillH(540, 300, 'c21b', 'Size ✓ · Colour ✓', 'green', 'c22-0.05') + pillH(540, 300, 'c22', 'Paas ki dukaan 📍 · <span class="hl">Royal Sherwani</span>', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1400,
  upd(t) {
    const yes = t > T('c23');
    life('s10a', t, { pivot: 0, mouth: yes ? 'grin' : 'worry', brows: 'up', look: [-.8, -.6], sweat: yes ? 0 : .7, L: yes ? [150, 40] : [9, -14], hL: 'open', R: [9, -14], seed: 9 });
  }
});

// ================= S11 Aakash runs down the street in kurta-pyjama =================
addScene('c24', 'c25', {
  svg: streetBG('s11') + `<g id="s11run">${stand('s11a', AAKASH.kurta, 0, feet(.86), .86)}</g><g id="s11d">${dustPuffsSVG('s11dp', 5, 220, 140)}</g>`,
  html: pillH(540, 300, 'c24', '🏃 <span class="hl">Bhaag</span> gaya!', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 900,
  upd(t) {
    const x = lerp(-140, 1220, P(t, T('c24'), T('c25') - T('c24') + .2, E.lin));
    tf($('s11run'), x, 0); tf($('s11d'), x - 160, FLOOR - 20);
    life('s11a', t, Object.assign(RUN(t, 12), { mouth: 'grin', brows: 'sure', look: [.8, 0], seed: 9 }));
  }
});

// ================= S12 the rental shop: perfect fit — "PERFECT FIT ✓" · "⏱ 40 min" =================
addScene('c25', 'c27', {
  svg: showroomBG('s12') + `<rect x="180" y="318" width="720" height="112" rx="14" fill="url(#mar)" stroke="${OL}" stroke-width="${OW}"/><text x="540" y="394" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${C.gold}">JALARAM RENTAL 🤵</text>` + stand('s12j', dress(JIGNESH, { pants: { c: '#F2EADF', d: '#D8CDBE', hem: 200 } }), 790, feet(.78), .78) + stand('s12a', dress(AAKASH.royal, { safa: null }), 360, feet(.86), .86) + sparks([[170, 520], [560, 480]], 'c25+0.9'),
  html: pillH(360, 520, 'c25+0.9', 'PERFECT FIT ✓', 'green') + pillH(790, 520, 'c26', '⏱ <span class="hl">40 min</span>', 'maroon'),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const fit = t > T('c25') + .8;
    life('s12a', t, { mouth: fit ? 'grin' : 'smile', brows: 'up', look: fit ? [0, 0] : [0, .6], L: fit ? [150, 40] : [9, -14], R: fit ? [150, 40] : [9, -14], hL: 'open', hR: 'open', y: fit ? hop(t, T('c25') + .8, 18) : 0, seed: 9 });
    life('s12j', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [150, -150], hR: 'fist', L: [9, -14], seed: 10 });
  }
});

// ================= S13 back at the venue on the ghodi — WOW! — "Kya royal lag raha hai! 😍" =================
addScene('c27', 'c29', {
  svg: venue('s13') + `<g id="s13g"><g transform="translate(470,${FLOOR + 60}) scale(1.75)">${ghodiSVG(AAKASH.royal)}</g></g>` + stand('s13m', MAMAJI, 900, feet(.72), .72) +
    burst(190, 560, 'c28', 'WOW!', '#F7D23A', 100, 44, -10) + burst(880, 520, 'c28+0.3', 'WOW!', '#FFB3C7', 90, 40, 10),
  html: bub(560, 400, 640, 'c28', '', '"Kya <span class="hl">royal</span> lag raha hai!" 😍', 44),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const k = P(t, T('c27'), 1.2, E.out);
    tf($('s13g'), (k - 1) * 500, Math.abs(Math.sin(t * 6)) * -10 * (1 - k * .7));
    life('ghodi-groom', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.3, 0], L: [9, -14], R: [150, 40], hR: 'open', seed: 9 });
    life('s13m', t, { mouth: 'big', brows: 'up', look: [-.8, 0], L: [150, 30], R: [150, 30], hL: 'open', hR: 'open', y: hop(t, T('c28'), 18), seed: 4 });
  }
});

// ================= S14 "Sherwani phati… par IZZAT bach gayi 😂" + chip "Phati wali? Silwa ke RENT pe daal di 😎" =================
addScene('c29', 'c31', {
  svg: venue('s14') + bust('s14a', AAKASH.royal, 540, 1640, 1.25) + counterSVG(1560),
  html: `<div class="title" style="top:420px;font-size:72px" data-t="c29">Sherwani phati… par <span class="g">IZZAT</span> bach gayi 😂</div>` +
    pillH(540, 620, 'c30+0.4', 'Phati wali? Silwa ke <span class="hl">RENT</span> pe daal di 😎'),
  noWm: true, cam: [1, 1.05], fy: 1000, capY: 1430,
  upd(t) {
    life('s14a', t, { pivot: 0, mouth: 'grin', brows: 'sure', look: [0, 0], tilt: 5, R: [158, -132], hR: 'open', L: [9, -14], seed: 9 });
  }
});

// ================= S15 the listing card (drawn app screen, no price) =================
addScene('c31', 'c32', {
  svg: `<rect width="${W}" height="${H}" fill="${C.cream}"/>` + rosettes('s15r', 540, 860, .14, C.goldTan) +
    `<g transform="translate(540,860) scale(.95)"><g data-t="c31" data-k="pop">${phoneSVG('s15p', 0, 0, 560, 1000, sherScreen('Royal Sherwani', 'Paas ki dukaan', ['Sherwani', 'Size L', 'Rent ✓'], 'Book karo'))}</g></g>` +
    sparks([[180, 520], [900, 540], [200, 1180]], 'c31+0.4'),
  html: pillH(540, 330, 'c31', '<span class="hl">Anokhi Reet</span> ✨', 'maroon big'),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1420,
  upd(t) { tf($('s15r'), 540, 860, 1, t * 6); }
});

// ================= S16 dark red end card: seal, chips, comment box typing LOOK =================
addScene('c32', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s16r', 540, 900, .14, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".4"/>` +
    `<g transform="translate(540,900)"><g data-t="c32+0.1" data-k="pop">${commentBoxSVG('s16c', 780)}</g></g>`,
  html: `<div class="follow" style="left:540px;top:420px" data-t="c32+0.1"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>` +
    pillH(360, 620, 'c32+0.3', '🤵 Sherwani', 'gold') + pillH(720, 620, 'c32+0.5', '✨ Indo-western', 'gold') + pillH(540, 1120, 'c33+0.9', '📤 Apne <span class="hl">dost</span> ko bhejo!', 'big'),
  noWm: true, tin: .3, trans: 'rise', capY: 1300,
  upd(t) { tf($('s16r'), 540, 900, 1, t * 5); commentType('s16c', t, T('c33') + .3, 'LOOK', 780, 7); }
});

// ===== Sasural ki pehli family shaadi (Dhwani, the new bahu; Kunal, Saas Ushaben, three aunties; female voice) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
// three aunties in silk sarees (from the cast's wedding guests, with full saree skirts)
const AUNT = [
  dress(GUEST_W1, { hairStyle: 'bun', sindoor: true, necklace: true, bangles: true, skirt: { saree: true, c: '#7A4FA0', d: '#5D3A7E', b: C.gold, w: 205 }, drape: { c: '#B28BD0', b: C.gold } }),
  dress(GUEST_W2, { hairStyle: 'greybun', glasses: true, sindoor: true, bangles: true, skirt: { saree: true, c: '#E07B39', d: '#B95F25', b: C.gold, w: 210 }, drape: { c: '#F4B183', b: C.gold } }),
  dress(GUEST_W2, { hairStyle: 'bun', top: '#D94F7A', topD: '#B23A62', pallu: '#F4B9C8', skin: '#D19A72', skin2: '#BD8460', sindoor: true, necklace: true, skirt: { saree: true, c: '#D94F7A', d: '#B23A62', b: C.gold, w: 205 }, drape: { c: '#F4B9C8', b: C.gold } })];
// busts stop at the waist: no floor-length saree drape on them
const nd = lk => dress(lk, { drape: null });
const OUT3 = [[C.lehenga, C.lehengaDark, 'Shaadi mein<br>pehna ✓'], ['#2F6FB0', '#24578C', 'Reception mein<br>pehna ✓'], [C.pink, C.pinkDark, 'Pagphera mein<br>pehna ✓']];

// ================= S1 hook: wedding hall — three aunties turn to look — "Sasural ki PEHLI family shaadi" =================
addScene(0, 'c7', {
  svg: weddingHallBG('s1') + AUNT.map((a, i) => stand('s1a' + i, a, 250 + i * 290, feet(.72), .72)).join(''),
  html: `<div class="title" style="top:380px;font-size:66px" data-t="-1" data-out="c4-0.05">Sasural ki <span class="g">PEHLI</span><br>family shaadi 😬</div>` +
    pillH(540, 340, 'c4', '<span class="hl">Nanad / bhabhi</span> ko bhejoge 😄', 'gold'),
  noWm: true,
  cam: [1, 1.05], fy: 860,
  upd(t) {
    const turn = P(t, .6, .6, E.io), whisper = t > T('c4');
    AUNT.forEach((_, i) => life('s1a' + i, t, {
      brows: 'up', look: whisper ? [i === 1 ? -.9 : .9 * (i === 0 ? 1 : -1), 0] : [lerp(i === 0 ? .9 : -.9, 0, turn), 0],
      mouth: whisper ? talkMouth(t, Math.sin(t * 6 + i * 2) > 0) : 'flat', tilt: whisper ? (i === 0 ? 8 : i === 2 ? -8 : 0) : 0,
      L: i === 2 && whisper ? [150, -150] : [9, -14], R: i === 0 && whisper ? [150, -150] : [9, -14], hR: 'open', hL: 'open', seed: 5 + i }));
  }
});

// ================= S2 the almari: everything already seen — tags on each outfit =================
const RAIL3 = [200, 540, 880];
addScene('c7', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#4E3A1E"/><rect x="20" y="0" width="${W - 40}" height="${H}" fill="#5C4524" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="30" y="472" width="${W - 60}" height="16" rx="8" fill="${C.goldTan}" stroke="${OL}" stroke-width="4"/>` +
    RAIL3.map((x, i) => `<g transform="translate(${x},620)"><g id="s2o${i}">${lehengaHangerSVG('', { c: OUT3[i][0], d: OUT3[i][1], dupatta: C.goldTan }, .62)}</g></g>`).join('') +
    bust('s2d', DHWANI.home, 880, 1990, .74),
  html: RAIL3.map((x, i) => `<div class="pill" style="left:${clamp(x, 170, 910)}px;top:980px;font-size:30px;padding:8px 14px;line-height:1.15;text-align:center" data-t="c8+${(i * .5).toFixed(1)}">${OUT3[i][2]}</div>`).join('') +
    pillH(540, 330, 'c9+0.4', 'Sab <span class="hl">DEKHE</span> hue 😩', 'maroon'),
  noWm: true,
  cam: [1, 1.04], fy: 700, capY: 1300, tin: .2, trans: 'fade',
  upd(t) {
    RAIL3.forEach((_, i) => { const t0 = T('c8') + i * .5, k = t > t0 ? Math.exp(-(t - t0) * 4) : 0; tf($(`s2o${i}`), 0, 0, 1 + k * .08, Math.sin(t * 1.4 + i) * 2 + k * 6); });
    life('s2d', t, { pivot: 0, speak: true, mouth: t > T('c9') ? 'worry' : undefined, brows: t > T('c9') ? 'worry' : 'up', look: [-.7, -.6], L: [9, -14], R: [40, -140], hR: 'open', tilt: 6, seed: 2 });
  }
});

// ================= S3 the fear: aunties pointing in a thought cloud — "Arre, ye toh shaadi wala hai na?" =================
addScene('c10', 'c12', {
  svg: room('s3') + almirahSVG('s3al', 860, FLOOR + 20, 1.05) + stand('s3d', DHWANI.home, 300, feet(.76), .76) +
    `<g transform="translate(600,470)"><g data-t="c10+0.2" data-k="pop">${thoughtCloudSVG(760, 330)}` +
    `<g transform="translate(-600,-470)">${bust('s3w0', nd(AUNT[0]), 460, 640, .32)}${bust('s3w1', nd(AUNT[1]), 640, 640, .32)}${bust('s3w2', nd(AUNT[2]), 820, 640, .32)}</g></g></g>`,
  html: bub(650, 830, 500, 'c11', '', '"Arre, ye toh <span class="hl">shaadi wala</span> hai na?" 👀', 34),
  noWm: true,
  cam: [1, 1.03], fy: 860, tin: .2, trans: 'fade',
  upd(t) {
    doors('s3al', 1);
    life('s3d', t, { speak: true, brows: 'worry', look: [.6, -.8], mouth: 'worry', sweat: t > T('c11') ? .7 : 0, L: [9, -14], R: [40, -140], hR: 'fist', seed: 2 });
    ['s3w0', 's3w1', 's3w2'].forEach((w, i) => life(w, t, { pivot: 0, mouth: talkMouth(t, Math.sin(t * 5 + i * 2) > 0), brows: 'up', look: [-.6, .4], R: [150, -40], hR: 'point', L: [9, -14], tilt: i * 4 - 4, seed: 5 + i }));
  }
});

// ================= S4 Kunal at his laptop; Dhwani hesitates — "Naya khareedne ko kaise bolun?" =================
addScene('c12', 'c15', {
  svg: room('s4', { noWindow: false, winX: 860 }) + bust('s4k', KUNAL_D, 760, FLOOR - 150, .78) + deskSVG(760, FLOOR - 170, 460) +
    `<g transform="translate(720,${FLOOR - 172})">${laptopSVG(.85)}</g>` + stand('s4d', DHWANI.home, 290, feet(.76), .76),
  html: bub(330, 400, 560, 'c12+0.6', '', '💭 Naya <span class="hl">khareedne</span> ko kaise bolun? 🙊', 34),
  noWm: true,
  cam: [1, 1.03], fy: 860, tin: .2, trans: 'fade',
  upd(t) {
    life('s4k', t, { pivot: 0, brows: 'norm', look: [-.2, .8], mouth: 'flat', L: [9, -14], R: [9, -14], seed: 4 });
    life('s4d', t, { brows: 'worry', look: [.8, 0], mouth: 'worry', blush: .6, L: CLASP, R: CLASP, tilt: Math.sin(t * 1.5) * 4, seed: 2 });
  }
});

// ================= S5 question to the viewers: pressure in the sasural? =================
addScene('c15', 'c18', {
  svg: room('s5') + bust('s5d', DHWANI.home, 540, FLOOR + 60, .92) +
    [['Haan 😭', 230, 'c16'], ['Har function 😩', 540, 'c16+0.4'], ['Aunties 🙈', 850, 'c16+0.8']].map(([tx, x, at]) => `<g transform="translate(${x},640)"><g data-t="${at}" data-k="pop" data-bob="7"><ellipse rx="150" ry="80" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
      `<text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${tx.length > 9 ? 34 : 40}" fill="${C.text}">${tx}</text></g></g>`).join(''),
  html: `<div class="title" style="top:390px;font-size:54px" data-t="c15">Sasural mein aisa<br><span class="g">pressure</span> laga hai? 👇</div>`,
  noWm: true,
  cam: [1, 1.03], fy: 900, capY: 1380,
  upd(t) { life('s5d', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], L: [9, -14], R: t > T('c17') ? [150, -40] : [60, -100], hR: 'point', tilt: 4, seed: 2 }); }
});

// ================= S6 Anokhi Reet: City → Occasion → peach saree → Appointment =================
addScene('c18', 'c22+1.3', {
  svg: room('s6', { noWindow: false, winX: 90 }) + stand('s6d', DHWANI.home, 270, feet(.76), .76) + `<g id="s6ph">${phoneBackSVG(.5)}</g>` +
    `<g transform="translate(760,840) scale(.68)"><g data-t="c18+0.2" data-k="pop">${phoneSVG('s6p', 0, 0, 560, 1000, arPickScreen('s6k', { chips: ['City', 'Occasion', 'Saree'], mystery: true }))}</g></g>` +
    `<g transform="translate(760,1150)"><g data-t="c22+0.2" data-k="pop"><rect x="-200" y="-44" width="400" height="88" rx="44" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/>` +
    `<text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">📅 Appointment ✓</text></g></g>`,
  html: pillH(540, 330, 'c18', 'Ek <span class="hl">app</span> khola 📲', 'maroon', 'c19-0.05') +
    `<div class="pill" style="left:540px;top:330px;font-size:32px" data-t="c19">📍 City ✓<span data-t="c20" data-k="fade"> → 🎉 Occasion ✓</span><span data-t="c21+0.6" data-k="fade"> → 🥻 Saree ✓</span></div>`,
  noWm: true,
  cam: [1, 1.03], fy: 820, capY: 1340,
  upd(t) {
    chipOnAR('s6k', 0, P(t, T('c19'), .3)); chipOnAR('s6k', 1, P(t, T('c20'), .3)); chipOnAR('s6k', 2, P(t, T('c21'), .3));
    for (let i = 0; i < 4; i++) op($(`s6k-r${i}`), P(t, T('c21') + i * .1, .3));
    op($('s6k-sel'), P(t, T('c21') + .7, .3));
    const B = life('s6d', t, { speak: false, mouth: t > T('c21') ? 'grin' : 'smile', brows: 'up', look: [.8, -.2], R: [120, -60], hR: 'fist', L: [9, -14], seed: 2 });
    atHand('s6ph', 's6d', B.hr, 10, -40, 0);
  }
});

// ================= S7 at the mirror in the peach saree — PERFECT ✓ =================
addScene('c22+1.3', 'c24', {
  svg: room('s7', { noWindow: false, winX: 860 }) + `<g transform="translate(330,${FLOOR + 40})">${standMirrorSVG('s7m')}</g>` + stand('s7d', DHWANI.saree, 760, feet(.78), .78) +
    sparks([[560, 520], [980, 560], [180, 900]], 'c23'),
  html: `<div class="pill" style="left:540px;top:340px;background:${C.emerald};color:#fff;border-color:${C.emerald}" data-t="c23">PERFECT ✓</div>`,
  noWm: true,
  cam: [1, 1.04], fy: 820, tin: .25, trans: 'fade',
  init(s) { $('s7m-ref').innerHTML = `<g transform="translate(0,-130) scale(.62)">${bust('s7r', nd(DHWANI.saree), 0, 0, 1)}</g>`; },
  upd(t) {
    life('s7d', t, { mouth: t > T('c23') ? 'grin' : 'smile', brows: 'up', look: [-.9, 0], blush: .4, L: [9, -14], R: [9, -14], tilt: Math.sin(t * 2) * 4, seed: 2 });
    life('s7r', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.9, 0], L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S8 the wedding: Saas introduces her — "Ye dekho, hamari BAHU!" =================
addScene('c24', 'c27', {
  svg: weddingHallBG('s8') + stand('s8a0', AUNT[0], 920, feet(.62), .62) + stand('s8u', USHABEN, 640, feet(.76), .76) + stand('s8d', DHWANI.saree, 380, feet(.76), .76) +
    sparks([[200, 700], [520, 600], [160, 1000]], 'c24+0.6'),
  html: bub(640, 420, 500, 'c26', '', '"Ye dekho, hamari <span class="hl">BAHU</span>!" 😍', 38),
  noWm: true,
  cam: [1, 1.04], fy: 860, tin: .3, trans: 'fade',
  upd(t) {
    const walk = P(t, T('c24'), 1, E.out);
    tf($('s8d'), lerp(-260, 0, walk), 0);
    life('s8d', t, { mouth: 'smile', brows: 'up', look: [.6, 0], blush: .5, L: [9, -14], R: [9, -14], y: walk < 1 ? -Math.abs(Math.sin(t * 9)) * 10 : 0, seed: 2 });
    const intro = t > T('c25');
    life('s8u', t, { speak: t > T('c26'), mouth: intro ? 'grin' : 'smile', brows: 'up', look: intro ? [.8, 0] : [-.8, 0], L: intro ? [130, -10] : [9, -14], hL: 'open', R: t > T('c26') ? [150, -40] : [9, -14], hR: 'open', seed: 6 });
    life('s8a0', t, { brows: 'up', mouth: t > T('c26') ? 'big' : 'flat', look: [-.9, 0], L: [9, -14], R: [9, -14], seed: 5 });
  }
});

// ================= S9 an aunty whispers: "Kitni sundar lag rahi hai!" — Dhwani's shy smile =================
addScene('c27', 'c29', {
  svg: weddingHallBG('s9') + bust('s9a1', nd(AUNT[1]), 230, FLOOR + 70, .82) + bust('s9a2', nd(AUNT[2]), 470, FLOOR + 80, .8) + bust('s9d', nd(DHWANI.saree), 830, FLOOR + 60, .86) +
    sparks([[700, 650], [990, 700]], 'c28+0.3'),
  html: bub(330, 520, 520, 'c28', '', '"Kitni <span class="hl">sundar</span> lag rahi hai!" 😍', 36),
  noWm: true,
  cam: [1, 1.04], fy: 900, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    life('s9a1', t, { pivot: 0, mouth: talkMouth(t, t > T('c28') && Math.sin(t * 7) > 0), brows: 'up', look: [.9, 0], tilt: 10, L: [9, -14], R: [40, -150], hR: 'open', seed: 6 });
    life('s9a2', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.9, 0], tilt: -4, L: [9, -14], R: [9, -14], seed: 7 });
    life('s9d', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [-.5, .5], blush: .8, L: [9, -14], R: [40, -150], hR: 'open', tilt: -6, seed: 2 });
  }
});

// ================= S10 Pehli impression ✅ · Budget safe ✅ =================
addScene('c29', 'c30b', {
  svg: room('s10', { noWindow: false, winX: 90 }) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".8"/>` +
    bust('s10u', nd(USHABEN), 700, FLOOR + 70, .86) + bust('s10d', nd(DHWANI.saree), 420, FLOOR + 60, .9) + sparks([[160, 520], [920, 500]], 'c30+0.3'),
  html: pillH(540, 560, 'c29', 'Pehli <span class="hl">impression</span> ✅', 'gold') + pillH(540, 680, 'c30', 'Budget <span class="hl">safe</span> ✅ 😌', 'gold'),
  noWm: true,
  cam: [1, 1.03], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    life('s10u', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.6, 0], L: [150, -60], hL: 'open', R: [9, -14], tilt: -4, seed: 6 });
    life('s10d', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], blush: .4, L: CLASP, R: CLASP, tilt: 4, seed: 2 });
  }
});

// ================= S11 listing card (no price) → Comment OUTFIT =================
function listingCard() {
  return `<rect x="-300" y="-380" width="600" height="760" rx="30" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` + `<g transform="translate(0,-40) scale(1.07)">${arHeader(-310)}</g>` +
    `<rect x="-260" y="-260" width="520" height="400" rx="20" fill="${C.cream}"/><circle cx="0" cy="-70" r="170" fill="#FBE3D6"/>${stand('s11m', DHWANI.saree, 0, 128 - 372 * .4, .4)}` +
    `<text x="-250" y="200" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Elegant peach saree 🥻</text>` +
    `<text x="-250" y="250" font-family="Inter" font-weight="700" font-size="30" fill="#655C57">Family function · Rent</text>` +
    `<g transform="translate(0,315)"><rect x="-160" y="-38" width="320" height="76" rx="38" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">Booked ✓</text></g>`;
}
addScene('c30b', 'c33e+0.3', {
  svg: room('s11', { noWindow: false, winX: 90 }) + rosettes('s11r', 540, 760, .12, C.goldTan) +
    `<g transform="translate(540,820)"><g data-t="c30b" data-k="pop" data-out="c33-0.35"><g transform="scale(.8)">${listingCard()}</g></g></g>` +
    `<g data-t="c33-0.35" data-k="fade">${bust('s11d', nd(DHWANI.saree), 540, FLOOR + 60, .95)}</g>` +
    `<g transform="translate(540,520)"><g data-t="c33-0.2" data-k="pop">${commentBoxSVG('s11c', 720)}</g></g>`,
  html: pillH(540, 330, 'c30b', '<span class="hl">Anokhi Reet</span> ✨', 'maroon', 'c31-0.05') + pillH(540, 330, 'c31', 'Family function ka <span class="hl">outfit</span> chahiye? 👗', 'gold', 'c33-0.35') +
    `<div class="title" style="top:350px;font-size:72px" data-t="c33">Comment <span class="g">OUTFIT</span> 👇</div>`,
  cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 6);
    life('s11d', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], L: t > T('c33') ? [150, -40] : [9, -14], hL: 'point', R: [9, -14], tilt: 4, seed: 2 });
    commentType('s11c', t, T('c33') + .2, 'OUTFIT', 720, 9);
  }
});

// ================= follow card =================
addScene('c33e+0.3', 9999, {
  svg: room('s12') + rosettes('s12r', 540, 780, .1, C.goldTan) + bust('s12u', nd(USHABEN), 720, FLOOR + 20, 1) + bust('s12d', nd(DHWANI.saree), 400, FLOOR + 10, 1.05) + counterSVG(),
  html: `<div class="follow" style="left:540px;top:500px" data-t="c33e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s12r'), 540, 780, 1, t * 5);
    life('s12u', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: -4, L: CLASP, R: CLASP, seed: 6 });
    life('s12d', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 2 });
  }
});

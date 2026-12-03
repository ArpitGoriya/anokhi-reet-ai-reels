// ===== Kabhi toh pehnungi… (Rinkal and her orange lehenga, 2023-2026; female voice) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const tag = (x, y, at, html, cls = '', out = '', fs = 38) => `<div class="pill ${cls}" style="left:${x}px;top:${y}px;font-size:${fs}px;padding:12px 26px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, winX: 820 }, o));
const LEH = (id, sc = .6) => `<g id="${id}">${lehengaHangerSVG('', ORANGE_LEH, sc)}</g>`;
const ALM = (id, x, sc) => almirahSVG(id, x, FLOOR + 20, sc);
const leftOne = id => { $(id + '-inside').innerHTML = `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/><g id="${id}-ol" transform="translate(0,-360)">${lehengaHangerSVG('', ORANGE_LEH, .5)}</g>`; };
const CAL = (id, yr, at) => `<g transform="translate(200,520) rotate(-6)"><g data-t="${at}" data-k="drop">${calendarSVG(id, 'SAAL', yr)}</g></g>`;
const INV = at => `<g transform="translate(560,340)"><g data-t="${at}" data-k="drop" data-swing="8"><g transform="scale(.6)">${inviteCardSVG()}</g></g></g>`;
// one excuse year: the calendar, an invite, Rinkal lifts the lehenga out of the almari and puts it back
function excuse(n, yr, a, b, label, extra = {}) {
  const id = 'e' + n;
  addScene(a, b, {
    svg: room(id, { noWindow: true }) + (extra.bg || '') + ALM(id + 'a', 300, 1.15) + CAL(id + 'c', yr, a) + (extra.invite === false ? '' : INV(`${a}+0.4`)) +
      stand(id + 'r', RINKAL, 740, feet(.8), .8) + LEH(id + 'l', .62) + (extra.svg || ''),
    html: tag(540, 1130, extra.labelAt || `${b}-1.2`, label, 'maroon') + (extra.html || ''),
    noWm: true, cam: [1, 1.04], fy: 820, tin: .2, trans: 'fade',
    init(s) { leftOne(id + 'a'); },
    upd(t) {
      doors(id + 'a', 1); op($(id + 'a-ol'), 0);
      const d = T(b) - T(a), lift = P(t, T(a) + .3, .5, E.out) * (1 - P(t, T(b) - .9, .6, E.io));
      const no = t > T(a) + d * .45;
      const B = life(id + 'r', t, { speak: !extra.quiet && t > T(a) + .2, brows: no ? 'worry' : 'up', look: no ? [0, 0] : [-.6, -.2], tilt: no ? Math.sin(t * 7) * 6 : 0,
        R: [lerp(9, 80, lift), lerp(-14, -120, lift)], hR: 'fist', L: extra.fingers && t > T(b) - 1.2 ? [150, -40] : [9, -14], hL: extra.fingers ? 'point' : 'open', seed: 1 });
      const p = toScene(id + 'r', B.hr), hx = lerp(300, p[0] - 10, lift), hy = lerp(FLOOR + 20 - 360 * 1.15 + 40, p[1] + 90, lift);
      tf($(id + 'l'), hx, hy, lerp(.75, 1, lift)); op($(id + 'l'), 1);
      if (extra.upd) extra.upd(t);
    }
  });
}

// ================= S1 hook: Rinkal hugs the orange lehenga — "Kabhi toh pehnungi…" · 4 saal baad 😅 =================
addScene(0, 'c3', {
  svg: room('s1', { noWindow: true }) + ALM('s1a', 290, 1.15) + `<circle cx="660" cy="760" r="320" fill="url(#glow)"/>` + stand('s1r', RINKAL, 660, feet(.84), .84) + LEH('s1l', .74) +
    [[520, 520], [800, 500], [470, 700]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="-1" data-bob="8">${heartPath(0, 0, 1.6, '#E2384D')}</g></g>`).join(''),
  html: `<div class="title" style="top:360px;font-size:84px">"Kabhi toh <span class="g">pehnungi…</span>"</div>` + tag(540, 1130, 'c2', '<span class="hl">4 saal</span> baad 😅', 'maroon'),
  noWm: true, cam: [1, 1.05], fy: 800,
  init(s) { $('s1a-inside').innerHTML = `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/>`; },
  upd(t) {
    doors('s1a', 1);
    const sad = t > T('c2');
    life('s1r', t, { mouth: sad ? 'shy' : 'smile', closed: !sad, brows: sad ? 'worry' : 'up', blush: sad ? .5 : 0, look: [0, 0], tilt: 6 + Math.sin(t * 1.5) * 3, L: CLASP, R: CLASP, seed: 1 });
    const p = toScene('s1r', [0, -150]); tf($('s1l'), p[0], p[1] + 40, 1, Math.sin(t * 1.5) * 3);
  }
});

// ================= S2-S4 the excuse years =================
excuse(2, '2023', 'c3', 'c5', '2023: <span class="hl">"Bahut heavy hai"</span> 🙄');
excuse(3, '2024', 'c5', 'c7', '2024: <span class="hl">"Sab ne dekha hai"</span> 😬');
excuse(4, '2025', 'c7', 'c9', '2025: <span class="hl">"Agli baar pakka"</span> 🤞', {
  quiet: false, fingers: true, labelAt: 'c8',
  bg: roomDoorSVG('e4dr', 900, FLOOR + 20, 180, 620),
  html: bub(660, 450, 560, 'c7', 'c8', '👵 Mummy: "Itna <span class="hl">bhaari</span> pehen ke dance kaise karegi?"', 34),
  upd(t) { doorOpen('e4dr', .85); }
});

// ================= S5 2026: the lehenga alone with dust — "Kabhi" kabhi nahi aaya… phir? 🤔 =================
addScene('c9', 'c12', {
  svg: room('s5', { noWindow: true }) + ALM('s5a', 540, 1.7) + `<g id="s5d" transform="translate(540,740)">${dustSpecksSVG('s5dd', 22)}</g>` + `<g transform="translate(-60,-60)">${CAL('s5c', '2026', 'c9')}</g>` +
    bust('s5r', RINKAL, 880, 1760, .85) + counterSVG(1680) + `<g transform="translate(880,1160)"><g data-t="c11+0.4" data-k="pop" data-bob="6">${ideaBulbSVG()}</g></g>`,
  html: tag(540, 330, 'c10', '"Kabhi" kabhi nahi aaya… <span class="hl">phir?</span> 🤔', 'gold', '', 34),
  noWm: true, cam: [1, 1.06], fy: 780, capY: 1260,
  init(s) { leftOne('s5a'); },
  upd(t) {
    doors('s5a', 1); tf($('s5a-ol'), 0, -360, 1, Math.sin(t * .8) * 1.5); dustFloat('s5dd', t, 22, 380, 520);
    const decide = t > T('c11');
    life('s5r', t, { pivot: 0, mouth: decide ? 'smile' : 'flat', brows: decide ? 'sure' : 'worry', look: [-.8, -.4], L: [9, -14], R: [9, -14], seed: 1 });
  }
});

// ================= S6 the decision: lehenga on the bed in sunlight, photo; husband peeks in — Is baar… bahar 📸 =================
addScene('c12', 'c15', {
  svg: room('s6', { winX: 600 }) + `<path d="M600,420 L810,420 L760,${FLOOR + 40} L300,${FLOOR + 40} Z" fill="#FFF2B0" opacity=".35"/>` + roomDoorSVG('s6dr', 10, FLOOR + 20, 200, 640) +
    `<g id="s6pin">${stand('s6p', RINKAL_PATI, 110, feet(.6), .6)}</g>` + bedSVG(560, FLOOR + 60, 440, '#E8A33D') +
    `<g transform="translate(590,${FLOOR + 10}) rotate(-90)">${lehengaHangerSVG('', ORANGE_LEH, .62)}</g>` +
    stand('s6r', RINKAL, 900, feet(.8) + 100, .8) + `<g id="s6ph">${phoneBackSVG(.45)}</g>` +
    `<g transform="translate(600,${FLOOR - 20})"><g data-t="c14+0.6" data-k="pop" data-out="c14+1.1">${flashSVG(110)}</g></g>`,
  html: bub(360, 440, 560, 'c12', 'c14', '🤨 "Ab kya kar rahi hai? Phir se <span class="hl">dhoop</span> dikha rahi hai?"', 32) +
    bub(680, 500, 560, 'c14', '', '"Is baar isko <span class="hl">bahar bhej</span> rahi hoon." 📸', 34) + tag(540, 330, 'c14+0.8', 'Is baar… <span class="hl">bahar</span> 📸', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820, tin: .25, trans: 'fade',
  upd(t) {
    doorOpen('s6dr', .8);
    tf($('s6pin'), (1 - P(t, T('c12'), .5, E.back)) * -200, 0);
    life('s6p', t, { speak: t < T('c14'), mouth: t < T('c14') ? undefined : 'o', brows: 'up', look: [.8, 0], tilt: 8, L: [9, -14], R: [9, -14], seed: 3 });
    const shoot = t > T('c14');
    const B = life('s6r', t, { speak: shoot, mouth: shoot ? undefined : 'smile', brows: 'sure', look: shoot ? [-.9, .5] : [-.9, .2], L: [100, -60], hL: 'fist', R: [9, -14], seed: 1 });
    atHand('s6ph', 's6r', B.hl, 0, -20, 10);
  }
});

// ================= S7a "3 din baad" — New booking ✓ =================
addScene('c15', 'c16', {
  svg: room('s7', { noWindow: true }) + `<circle cx="540" cy="820" r="460" fill="url(#glow)" opacity=".6"/>` +
    `<g transform="translate(540,820) scale(.72)">${phoneSVG('s7p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#2F2A33"/><text x="0" y="-300" text-anchor="middle" font-family="Inter" font-weight="900" font-size="80" fill="#fff">10:24</text>`)}</g>` +
    `<g transform="translate(540,760)"><g data-t="c15+0.3" data-k="slideR">${notifSVG('🔔 Booking', 'New booking ✓ Orange lehenga', 760)}</g></g>` + sparks([[200, 640], [880, 660]], 'c15+0.5'),
  html: tag(540, 330, 'c15', '📅 <span class="hl">3 din</span> baad', 'gold') + tag(540, 1180, 'c15+0.6', 'Pehli booking ✅', 'green'),
  noWm: true, cam: [1, 1.05], fy: 800, tin: .3, trans: 'fade', capY: 1400
});

// ================= S7b the photo: a bride twirling in the orange lehenga at her sangeet — Poori raat dance 💃 =================
addScene('c16', 'c19', {
  svg: sangeetStageBG('s7b') + stand('s7d', BRIDE_O, 540, feet(.95), .95) + sparks([[180, 560], [900, 600], [230, 1000], [860, 1040]], 'c16+0.2') +
    `<rect x="30" y="230" width="${W - 60}" height="${H - 460}" rx="60" fill="none" stroke="#1E1715" stroke-width="40"/><rect x="50" y="250" width="${W - 100}" height="${H - 500}" rx="44" fill="none" stroke="#fff" stroke-width="6" opacity=".6"/>`,
  html: tag(540, 330, 'c16', '📸 Photo aayi…', 'gold', 'c18-0.05') + tag(540, 330, 'c18', 'Poori raat <span class="hl">dance</span> 💃', 'gold') + tag(540, 1180, 'c17', 'Jo "bahut heavy" tha… 😏', '', '', 34),
  noWm: true, cam: [1.04, 1], fy: 860, tin: .3, trans: 'zoom', capY: 1400,
  upd(t) {
    stageSway && stageSway('s7b', t);
    const a = Math.sin(t * 5);
    life('s7d', t, { mouth: 'grin', closed: a > .6, brows: 'up', look: [0, 0], tilt: a * 10, sway: 1, L: [150 + a * 20, 20], R: [150 - a * 20, 20], hL: 'open', hR: 'open', y: -Math.abs(Math.sin(t * 5)) * 12, seed: 7 });
    tf($('s7d'), Math.sin(t * 2.5) * 30, 0);
  }
});

// ================= S8 Rinkal laughs at the photo — "Main nahi pehen payi… kisi aur ne pehen liya 😄" — coins =================
addScene('c19', 'c22', {
  svg: room('s8', { winX: 820 }) + stand('s8r', RINKAL, 600, feet(.86), .86) + `<g id="s8ph"><g transform="scale(.34) rotate(-8)">${phoneSVG('s8p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#2A1640"/><g transform="translate(0,140) scale(.9)">${person('s8pb', NOSKIRT(BRIDE_O))}</g>`)}</g></g>` +
    [[840, 560, 'c21'], [900, 700, 'c21+0.2'], [800, 820, 'c21+0.4'], [920, 900, 'c21+0.6']].map(([x, y, at]) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="drop" data-bob="5">${coinSVG(0, 0, 34)}</g></g>`).join(''),
  html: bub(540, 400, 820, 'c19', '', '"Main nahi pehen payi… par <span class="hl">kisi aur ne</span> pehen liya!" 😄', 38) + tag(820, 1050, 'c21+0.3', 'Aur paise bhi 💰', 'green', '', 34),
  noWm: true, cam: [1, 1.04], fy: 820, tin: .25, trans: 'fade',
  upd(t) {
    const laugh = Math.sin(t * 9);
    const B = life('s8r', t, { speak: true, closed: t > T('c20') && laugh > .3, brows: 'up', look: [.6, .3], tilt: 5 + laugh * 2, y: t > T('c20') ? Math.abs(laugh) * -6 : 0,
      R: [50, -60], hR: 'fist', L: t > T('c21') ? [60, -120] : [9, -14], hL: 'open', seed: 1 });
    atHand('s8ph', 's8r', B.hr, 70, -30);
  }
});

// ================= S9 the phone turns to camera: Anokhi Reet ✨ =================
addScene('c22', 'c24', {
  svg: room('s9', { noWindow: true }) + rosettes('s9ro', 540, 760, .12, C.goldTan) + stand('s9r', RINKAL, 540, feet(.82), .82) + `<g id="s9p"><g transform="scale(.36)">${phoneSVG('s9ph', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arPostScreen('Anokhi Reet', 'Rent pe do ✨'))}</g></g>`,
  html: tag(540, 330, 'c22', '<span class="hl">Anokhi Reet</span> ✨', 'maroon big') + tag(540, 470, 'c23+0.3', 'Aapka "kabhi toh pehnungi" outfit? 👀', 'gold', '', 34),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1300,
  upd(t) {
    tf($('s9ro'), 540, 760, 1, t * 6);
    const turn = P(t, T('c22'), .5, E.back);
    const B = life('s9r', t, { speak: false, mouth: 'grin', brows: 'up', look: [0, 0], tilt: 4, R: [70, -110], hR: 'fist', L: t > T('c23') ? [150, -40] : [9, -14], hL: 'point', seed: 1 });
    atHand('s9p', 's9r', B.hr, 50, -10, 8, lerp(.3, 1, turn));
  }
});

// ================= S10 follow card + Comment OUTFIT =================
addScene('c24', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .14, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".4"/>` +
    `<g transform="translate(540,880)"><g data-t="c24+0.2" data-k="pop">${commentBoxSVG('s10c', 760)}</g></g>`,
  html: `<div class="follow" style="left:540px;top:420px" data-t="c24"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>` +
    `<div class="title" style="top:640px;font-size:76px" data-t="c24+0.3">Comment <span class="g">OUTFIT</span> 👇</div>`,
  noWm: true, tin: .3, trans: 'rise', capY: 1360,
  upd(t) { tf($('s10r'), 540, 900, 1, t * 5); commentType('s10c', t, T('c26') + .4, 'OUTFIT', 760, 9); }
});

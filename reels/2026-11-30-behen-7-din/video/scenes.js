// ===== Dulhan ki behen ka 7-din ka schedule (bedroom with a wall planner + almari; function scenes in their colours) =====
// Open loops: "maine jo kiya" and "asli twist". No app name in the voice; the end card shows the CTA with Anokhi Reet.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const banner = (id, x, y, at, txt, fill = '#C0262D', col = '#fff', w = 900, rot = -4, out = '', fs = 54) => `<g transform="translate(${x},${y}) rotate(${rot})"><g id="${id}" data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>` +
  `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="8" fill="${fill}" stroke="${OL}" stroke-width="6"/>` +
  `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${col === '#fff' ? 8 : 0}" paint-order="stroke">${txt}</text></g></g>`;
const room = id => homeBG(id, { noClock: true, noShelf: true, noWindow: true }) + bedSVG(820, FLOOR - 110, 440, '#F49AB8');
const IH = ISHITA_B.home;
const DAYS = [['MEHENDI', '💚', '#3E8E4A'], ['HALDI', '💛', '#F2C14E'], ['SANGEET', '✨', '#7A4FA0'], ['SHAADI', '❤️', '#C0262D'], ['RECEPTION', '💎', '#8AA0B8'], ['PAGPHERA', '🌸', '#F06A9A'], ['PUJA', '🪔', '#E8822E']];
const two = id => { $(id + '-inside').innerHTML = `<g transform="translate(-60,-330)">${lehengaHangerSVG('', { c: '#7FB3D5', d: '#5E95BB', dupatta: '#E8F2FA' }, .4)}</g><g transform="translate(60,-330)">${lehengaHangerSVG('', { c: '#E9D8F5', d: '#C9A6E8', dupatta: '#fff' }, .4)}</g>`; };
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); };

// ================= S1 hook + S2: Ishita by the wall planner — "7 DIN · 7 FUNCTION · 7 LOOK? 😩" — the days fill =================
addScene(0, 'c10', {
  svg: room('s1') + `<g transform="translate(600,700) scale(.78)">${weekPlannerSVG('s1p', DAYS, 760, ['c7', 'c7+0.5', 'c7+1.0', 'c8', 'c8+0.5', 'c9', 'c9+0.5'])}</g>` + stand('s1i', IH, 200, feet(.8), .8) +
    banner('s1b', 540, 380, 'c1+0.6', '7 DIN · 7 FUNCTION · 7 LOOK? 😩', '#C0262D', '#fff', 940, -3, 'c4'),
  html: pillH(540, 380, 'c4', '<span class="hl">Behen ko</span> bhejoge 😄', 'gold', 'c7-0.05') + pillH(540, 380, 'c7', '7 din · <span class="hl">7 function</span> 📅', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1380,
  upd(t) {
    const us = t > T('c4') && t < T('c7');
    life('s1i', t, { speak: true, brows: us ? 'up' : 'worry', look: us ? [0, 0] : [.8, -.2], sweat: t < T('c4') ? .6 : 0, R: t > T('c7') ? [130, -60] : (us ? [9, -14] : [9, -14]), hR: 'point', L: us ? [9, -14] : THINK, hL: 'open', seed: 1 });
    const hl = Math.min(6, Math.floor((t - T('c7')) / ((T('c10') - T('c7')) / 7)));
    DAYS.forEach((_, i) => tf($(`s1p-d${i}`), 0, 0, t > T('c7') && i === hl ? 1.15 : 1));
  }
});

// ================= S3 the almari: only 2 outfits — Mummy: "Saat outfit khareedne ka budget nahi hai, beta!" =================
addScene('c10', 'c14', {
  svg: room('s3') + almirahSVG('s3a', 280, FLOOR + 20, 1.1) + stand('s3i', IH, 620, feet(.78), .78) + roomDoorSVG('s3door', 760, FLOOR, 230, 600) + `<g id="s3mw">${stand('s3m', SUDHA, 0, 0, .74)}</g>`,
  html: `<div class="pill maroon" style="left:270px;top:515px" data-t="c11">Almari: 2 outfits 😶</div>` + bub(700, 400, 560, 'c12+0.3', '', 'Mummy: "<span class="hl">Saat outfit khareedne ka</span> budget nahi hai, beta!" 😅', 32),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  init() { two('s3a'); },
  upd(t) {
    doors('s3a', P(t, T('c10'), .6, E.io));
    doorOpen('s3door', P(t, T('c12') - .3, .5));
    const x = lerp(1100, 880, P(t, T('c12') - .1, .6, E.out)), y = feet(.74); tf($('s3mw'), x, y, 1); op($('s3mw'), t > T('c12') - .2 ? 1 : 0); PL['s3m'] = { x, y, sc: .74 };
    life('s3m', t, { mouth: t > T('c12') ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.8, 0], tilt: -4, R: [9, -14], L: [70, -60], hL: 'open', seed: 2 });
    life('s3i', t, { mouth: t > T('c11') ? 'worry' : 'flat', brows: 'worry', look: t > T('c12') ? [.8, 0] : [-.8, 0], sweat: t > T('c12') ? .7 : 0, R: [9, -14], L: [9, -14], seed: 1 });
  }
});

// ================= S4 ask: "Behen ki shaadi mein kitne function? 🔢" — number bubbles =================
const NUMS = [['5 😅', 220, 720, 'c16+0.4'], ['7 😭', 860, 680, 'c16+0.8'], ['10 🤯', 230, 980, 'c17']];
addScene('c14', 'c18', {
  svg: room('s4') + `<rect width="${W}" height="${H}" fill="${C.wall}" opacity=".5"/>` + bust('s4i', IH, 560, 1960, 1.15),
  html: `<div class="pill maroon" style="left:540px;top:380px;font-size:44px" data-t="c14">Behen ki shaadi mein <span class="hl">kitne function?</span> 🔢</div>` +
    NUMS.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:48px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.05], fy: 1100, capY: 1180,
  upd(t) { life('s4i', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], R: t > T('c16') ? [100, -170] : [9, -14], hR: 'point', tilt: Math.sin(t * 3) * 3, seed: 1 }); }
});

// ================= S5 "Lekin asli twist abhi baaki hai" =================
addScene('c18', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s5r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c18+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c18">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s5r'), 540, 860, 1, t * 8); }
});

// ================= S6 one outfit booked for every function (app name hidden) — "7 function · 7 outfit · BOOKED ✅" =================
const LOOK7 = ['mehendi', 'haldi', 'sangeet', 'shaadi', 'reception', 'pagphera', 'puja'];
const mini = (look, sc = .2) => `<g transform="translate(0,${-372 * sc + 100}) scale(${sc})">${person('', look)}</g>`;
const bookScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<text x="-230" y="-330" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">My bookings 📅</text>` +
  LOOK7.map((k, i) => { const x = -170 + (i % 3) * 170, y = -170 + (i / 3 | 0) * 230 + (i === 6 ? 0 : 0), xx = i === 6 ? 0 : x;
    return `<g transform="translate(${xx},${y})"><rect x="-76" y="-100" width="152" height="200" rx="14" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>${mini(ISHITA_B[k], .2)}` +
      `<text y="88" text-anchor="middle" font-family="Inter" font-weight="900" font-size="18" fill="${C.text}">${DAYS[i][0]}</text>` +
      `<g transform="translate(52,-76)"><g data-t="c20+${(.15 + i * .2).toFixed(2)}" data-k="pop"><circle r="20" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M-9,0 L-2,8 L11,-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></g></g>`; }).join('');
addScene('c20', 'c22', {
  svg: room('s6') + stand('s6i', IH, 220, feet(.78), .78) + `<g id="s6ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(700,780) scale(.72)"><g data-t="c20-0.1" data-k="pop">${phoneSVG('s6p', 0, 0, 560, 1000, bookScr)}</g></g>`,
  html: pillH(540, 340, 'c21', '7 function · 7 outfit · <span class="hl">BOOKED ✅</span>', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 780, capY: 1380,
  upd(t) {
    const B = life('s6i', t, { speak: true, brows: 'up', look: [.8, .2], R: [120, -60], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s6ph', 's6i', B.hr, 0, -50, 0);
  }
});

// ================= S7 the loop: "Din 1: Pehna → Lautaya → Din 2 ka liya 🔄" =================
addScene('c22', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3E0"/>` + rosettes('s7r', 540, 860, .1, C.marigold) +
    `<g transform="translate(540,860)">${loopCycleSVG('s7l', [['Pehna', '👗'], ['Lautaya', '📦'], ['Agla liya', '✨']], 260, ['c22', 'c22+0.6', 'c23'])}</g>`,
  html: pillH(540, 380, 'c22', 'Din 1: Pehna → Lautaya → <span class="hl">Din 2 ka liya</span> 🔄', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1360,
  upd(t) { tf($('s7l-spin'), 0, 0, 1, (t - T('c22')) * 40); }
});

// ================= S8 the montage: 7 looks, one colour each, ~0.6 s apiece — WOW! =================
const BGS = ['#BFE3C4', '#FFE9A8', '#D9C6F0', '#F7B7B7', '#E3E7EC', '#F9C6DA', '#FFD3A8'];
addScene('c24', 'c28+1.6', {
  svg: LOOK7.map((k, i) => `<g id="s8g${i}" opacity="0"><rect width="${W}" height="${H}" fill="${BGS[i]}"/>${rosettes('s8r' + i, 540, 760, .14, DAYS[i][2])}` +
      `<circle cx="540" cy="800" r="380" fill="url(#glow)" opacity=".8"/>${stand('s8i' + i, ISHITA_B[k], 540, feet(.84), .84)}</g>`).join('') +
    burst(820, 560, 'c24+0.5', 'WOW!', '#F7D23A', 80, 40, 8, 'c25') + burst(260, 600, 'c26+0.4', 'WOW!', '#fff', 80, 40, -8, 'c27') + burst(820, 520, 'c28', 'WOW!', '#F7D23A', 80, 40, 8),
  html: LOOK7.map((k, i) => `<div id="s8l${i}" class="pill maroon big" style="left:540px;top:380px;opacity:0">${DAYS[i][0]} ${DAYS[i][1]}</div>`).join(''),
  noWm: true, cam: [1, 1.03], fy: 800,
  upd(t) {
    const ST = [T('c24'), T('c25'), T('c26'), T('c27'), T('c28'), T('c28') + .55, T('c28') + 1.1], d = .6;
    let cur = 0; ST.forEach((s0, i) => { if (t >= s0) cur = i; });
    LOOK7.forEach((_, i) => { op($('s8g' + i), i === cur ? 1 : 0); $('s8l' + i).style.opacity = i === cur ? 1 : 0;
      if (i === cur) life('s8i' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 6) * 4, R: i % 2 ? [150, 40] : [150, -30], hR: 'open', L: i % 2 ? [150, 40] : [9, -14], hL: 'open', y: hop(t, ST[i], 18), seed: i }); });
  }
});

// ================= S9 relatives: "Dulhan se zyada toh behen chamak rahi hai!" — Didi laughs =================
addScene('c28+1.6', 'c32', {
  svg: archStageBG('s9') + `<circle cx="540" cy="800" r="400" fill="url(#glow)" opacity=".7"/>` + stand('s9d', JHALAK.bride, 340, feet(.8), .8) + stand('s9i', ISHITA_B.reception, 740, feet(.8), .8) +
    sparks([[740, 440], [900, 520], [600, 500]], 'c28+1.8'),
  html: bub(540, 400, 760, 'c29+0.3', '', 'Relatives: "<span class="hl">Dulhan se zyada toh</span> behen chamak rahi hai!" 😍', 36),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const laugh = t > T('c31');
    life('s9d', t, { mouth: laugh ? 'big' : 'grin', brows: 'up', look: [.8, 0], closed: laugh, tilt: laugh ? Math.sin(t * 9) * 5 : 0, R: laugh ? [60, -100] : [9, -14], hR: 'open', L: [9, -14], seed: 6 });
    life('s9i', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], blush: .6, tilt: 5, R: [9, -14], L: [150, -30], hL: 'open', seed: 1 });
  }
});

// ================= S10 after the wedding: the almari still has just 2 outfits — "Almari utni hi khaali ✅" =================
addScene('c32', 'c35', {
  svg: room('s10') + almirahSVG('s10a', 300, FLOOR + 20, 1.15) + stand('s10i', IH, 720, feet(.8), .8) + sparks([[300, 470], [520, 520]], 'c34'),
  html: pillH(300, 420, 'c34', 'Almari <span class="hl">utni hi khaali</span> ✅', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  init() { two('s10a'); },
  upd(t) {
    doors('s10a', P(t, T('c32') + .3, .6, E.io));
    life('s10i', t, { speak: true, brows: 'up', look: [-.6, 0], wink: t > T('c34') + .3 && t < T('c34') + .8, R: [9, -14], L: [130, -80], hL: 'thumb', seed: 1 });
  }
});

// ================= S11 end card: logo, "Anokhi Reet se outfits rent pe lo ✨" (on screen), chips, comment box typing OUTFIT =================
const END_CHIPS = [['👗 Lehenga', 300, 760, 'c35+0.3'], ['💃 Sharara', 780, 760, 'c35+0.6'], ['✨ Gown', 300, 860, 'c35+0.9'], ['🥻 Saree', 780, 860, 'c35+1.2']];
addScene('c35', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,1000)"><g data-t="c36+0.5" data-k="pop">${commentBoxSVG('s11cb', 760)}</g></g>` + sparks([[150, 560], [930, 560]], 'c35') + bust('s11i', ISHITA_B.reception, 830, 1960, .95),
  html: `<img id="s11wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` + pillH(540, 600, 'c35+0.2', '<span class="hl">Anokhi Reet</span> se outfits rent pe lo ✨', 'gold big') +
    END_CHIPS.map(([txt, x, y, at]) => pillH(x, y, at, txt)).join('') + pillH(540, 1120, 'c37', 'Comment <span class="hl">OUTFIT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 5);
    commentType('s11cb', t, T('c37') + .4, 'OUTFIT', 760, 6);
    life('s11i', t, { pivot: 0, speak: true, brows: 'up', look: [-.3, -.3], tilt: -5, L: WAVE(t, T('c35')), hL: 'open', seed: 1 });
  }
});

// ===== Chori ho gayi! Almari khaali! (cream home; Mummy, Papa, aunties, Inspector Patel, Ishita; male voice) =====
// A police-comic story: the "theft" is Ishita renting the family's outfits out; the inspector's own wife booked one.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const bub = (x, y, w, at, out, html, fs = 38) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const HEAD = [158, -132];                     // both hands up on the head (panic)
const shake = (t, t0, a = 10) => t > t0 ? Math.sin(t * 40) * a * Math.exp(-(t - t0) * 3) : 0;
const LAUGH = (t, seed) => ({ mouth: 'grin', closed: true, brows: 'up', y: Math.abs(Math.sin(t * 9 + seed)) * -10, tilt: Math.sin(t * 4 + seed) * 6 });
const REDTITLE = (top, html, at = '-1', out = '', fs = 104) => `<div class="title" style="top:${top}px;font-size:${fs}px;color:#FF4D5E" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;

// ================= S1 hook: Mummy at the open, EMPTY almari — "CHORI HO GAYI?! 😱" =================
addScene(0, 'c4', {
  svg: room('s1') + almirahSVG('s1a', 340, FLOOR + 20, 1.25) + stand('s1m', MUMMY, 790, feet(.82), .82),
  html: REDTITLE(420, 'CHORI HO GAYI?! 😱', '-1', '', 88),
  noWm: true, cam: [1, 1.06], fy: 760,
  init(s) { $('s1a-inside').innerHTML = emptyAlmirahInside('s1a'); },
  upd(t) {
    doors('s1a', 1); swingHangers('s1a', t);
    const scream = t > T('c3');
    life('s1m', t, { mouth: scream ? 'shock' : 'o', brows: scream ? 'up' : 'worry', look: scream ? [0, 0] : [-.9, 0], sweat: .7,
      L: HEAD, R: HEAD, hL: 'open', hR: 'open', y: shake(t, T('c3'), 8), seed: 1 });
    tf($('s1m'), shake(t, T('c3'), 12), 0);
  }
});

// ================= S2 close on Mummy's face — "End mein twist hai 👀" =================
addScene('c4', 'c6', {
  svg: room('s2', { noWindow: false, winX: 90 }) + bust('s2m', MUMMY, 540, 1720, 1.5) + counterSVG(1640),
  html: pillH(540, 330, 'c4+0.2', 'End mein <span class="hl">twist</span> hai 👀', 'gold'),
  noWm: true, cam: [1, 1.08], fy: 1100, capY: 1420,
  upd(t) {
    life('s2m', t, { pivot: 0, mouth: 'shock', brows: 'up', look: [Math.sin(t * 5) > 0 ? .7 : -.7, 0], sweat: 1, L: [9, -14], R: [9, -14], seed: 1 });
  }
});

// ================= S3 inside the almari: bare hangers swinging — Lehenge ❌ · Sarees ❌ · Sharara ❌ =================
addScene('c6', 'c9', {
  svg: room('s3') + almirahSVG('s3a', 540, FLOOR + 140, 1.9) + `<g transform="translate(540,1040)">${dustPuffsSVG('s3d', 6, 300, 200)}</g>`,
  html: pillH(300, 640, 'c6', 'Lehenge ❌', 'maroon') + pillH(780, 760, 'c7', 'Sarees ❌', 'maroon') + pillH(330, 900, 'c8', 'Sharara ❌', 'maroon') +
    pillH(540, 330, 'c8+0.6', 'Sab <span class="hl">gayab!</span> 😱', 'gold'),
  noWm: true, cam: [1.04, 1.1], fy: 760, capY: 1420,
  init(s) { $('s3a-inside').innerHTML = emptyAlmirahInside('s3a'); },
  upd(t) { doors('s3a', 1); swingHangers('s3a', t, 6, 16); }
});

// ================= S4 the aunties at the door — "Haaye! Kisne kiya? 😨" =================
addScene('c9', 'c11', {
  svg: room('s4') + roomDoorSVG('s4dr', 700, FLOOR + 20, 300, 760) + stand('s4w1', dress(GUEST_W1, { skirt: { c: '#7A4FA0', d: '#5D3A7E', b: C.gold } }), 765, feet(.6), .6) + stand('s4w2', dress(GUEST_W2, { skirt: { c: '#E07B39', d: '#B95F25', b: C.gold } }), 915, feet(.58), .58) +
    stand('s4m', MUMMY, 300, feet(.8), .8),
  html: bub(760, 420, 520, 'c10', '', '"Haaye! <span class="hl">Kisne kiya?</span>" 😨', 40),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    doorOpen('s4dr', 1);
    const peek = P(t, T('c9'), .5, E.back);
    tf($('s4w1'), (1 - peek) * 300, 0); tf($('s4w2'), (1 - P(t, T('c9') + .2, .5, E.back)) * 300, 0);
    for (const [w, sd] of [['s4w1', 3], ['s4w2', 4]]) life(w, t, { pivot: 0, speak: t > T('c10'), mouth: t > T('c10') ? undefined : 'o', brows: 'worry', look: [-.8, 0],
      L: [150, -150], R: [150, -150], hL: 'open', hR: 'open', seed: sd });
    life('s4m', t, { mouth: 'sad', brows: 'worry', look: [.8, 0], sweat: .5, L: [60, -120], R: [9, -14], hL: 'open', seed: 1 });
  }
});

// ================= S5 Papa on the phone, sweating — "📞 100" =================
addScene('c11', 'c12', {
  svg: room('s5', { noWindow: false, winX: 90 }) + stand('s5p', PAPA_W, 560, feet(.86), .86) + `<g id="s5ph">${phoneBackSVG(.55)}</g>`,
  html: pillH(820, 520, 'c11+0.2', '📞 <span class="hl">100</span>', 'big'),
  noWm: true, cam: [1, 1.06], fy: 700,
  upd(t) {
    const B = life('s5p', t, { speak: true, brows: 'worry', look: [.4, 0], sweat: 1, R: [150, -150], hR: 'fist', L: [60, -110], hL: 'open', y: Math.sin(t * 30) * 2, seed: 2 });
    atHand('s5ph', 's5p', B.hr, 10, -30, 10);
  }
});

// ================= S6 Inspector Patel walks in with his notebook — "Bataiye, kya-kya gaya? 🧐" =================
addScene('c12', 'c14', {
  svg: room('s6') + stand('s6m', MUMMY, 200, feet(.7), .7) + stand('s6p', PAPA_W, 400, feet(.72), .72) +
    `<g id="s6in">${stand('s6i', INSPECTOR, 790, feet(.82), .82)}</g>` + `<g id="s6n"><g transform="scale(.6)">${notepadSVG('s6np')}</g></g>`,
  html: bub(760, 380, 520, 'c13', '', '"Bataiye, <span class="hl">kya-kya gaya?</span>" 🧐', 40) + pillH(540, 330, 'c12+0.6', '🚓 Inspector <span class="hl">Patel</span>', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1320,
  upd(t) {
    const walk = P(t, T('c12'), .9, E.out);
    tf($('s6in'), (1 - walk) * 520, walk < 1 ? -Math.abs(Math.sin(t * 12)) * 14 : 0);
    const B = life('s6i', t, { speak: t > T('c13'), brows: 'sure', look: [-.8, 0], R: [60, -100], hR: 'fist', L: t > T('c12') + 1 ? [70, -120] : [9, -14], hL: 'point', seed: 5 });
    atHand('s6n', 's6i', B.hr, -10 + (1 - walk) * 520, -40, -6);
    for (let i = 0; i < 5; i++) op($(`s6np-l${i}`), t > T('c13') + i * .3 ? 1 : 0);
    life('s6m', t, { mouth: 'worry', brows: 'worry', look: [.9, 0], L: [60, -120], hL: 'open', seed: 1 });
    life('s6p', t, { mouth: 'flat', brows: 'worry', look: [.9, 0], sweat: .6, L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S7 "Aapke ghar mein drama queen kaun hai? 👀" — @mummy 😂 · @papa 🙈 =================
addScene('c14', 'c16', {
  svg: room('s7', { noWindow: false, winX: 860 }) + stand('s7m', MUMMY, 330, feet(.78), .78) + stand('s7p', PAPA_W, 730, feet(.8), .8) +
    `<rect x="-20" y="250" width="${W + 40}" height="170" fill="#C0262D" stroke="${OL}" stroke-width="${OW}"/>`,
  html: `<div class="title" style="top:335px;font-size:60px" data-t="c14">Aapke ghar mein <span class="g">drama queen</span> kaun hai? 👀</div>` +
    bub(330, 560, 300, 'c15+0.2', '', '@mummy 😂', 44) + bub(740, 560, 280, 'c15+0.8', '', '@papa 🙈', 44),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    life('s7m', t, { mouth: 'shock', brows: 'up', look: [0, 0], L: HEAD, R: HEAD, hL: 'open', hR: 'open', y: shake(t, T('c14'), 6), seed: 1 });
    life('s7p', t, { mouth: 'worry', brows: 'worry', look: [-.6, 0], sweat: .8, R: [150, -150], hR: 'fist', L: [9, -14], seed: 2 });
  }
});

// ================= S8 "Asli TWIST! 🔥" =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s8r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c16+0.2'),
  html: `<div class="title" style="top:860px;font-size:130px" data-t="c16">Asli <span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300, tin: .3, trans: 'zoom',
  upd(t) { tf($('s8r'), 540, 860, 1, t * 8); }
});

// ================= S9 Ishita walks in sipping chai, totally calm =================
addScene('c17', 'c21', {
  svg: room('s9') + almirahSVG('s9a', 170, FLOOR + 20, .9) + stand('s9m', MUMMY, 300, feet(.7), .7) + stand('s9i', INSPECTOR, 520, feet(.72), .72) +
    `<g id="s9in">${stand('s9s', ISHITA_P, 830, feet(.8), .8)}</g>` + `<g id="s9c"><g transform="scale(.6)">${chaiSVG()}</g></g>`,
  html: bub(540, 470, 900, 'c18', '', '"Mummy, <span class="hl">chori nahi hui</span>… sab <span class="hl">SHAADIYON</span> mein gaye hain. <span class="hl">RENT</span> par! 😌"', 40),
  noWm: true, cam: [1, 1.04], fy: 820,
  init(s) { $('s9a-inside').innerHTML = emptyAlmirahInside('s9a'); },
  upd(t) {
    doors('s9a', 1); swingHangers('s9a', t, 6, 6);
    const walk = P(t, T('c17'), 1, E.out), sip = t < T('c18') - .1;
    tf($('s9in'), (1 - walk) * 420, walk < 1 ? -Math.abs(Math.sin(t * 11)) * 12 : 0);
    const B = life('s9s', t, { speak: !sip, mouth: sip ? 'shy' : undefined, closed: sip, brows: 'norm', look: [-.8, 0], tilt: 4,
      R: sip ? [40, -150] : [60, -100], hR: 'fist', L: sip ? [9, -14] : [150, 30], hL: 'open', seed: 6 });
    atHand('s9c', 's9s', B.hr, (1 - walk) * 420 - 4, -16);
    const told = t > T('c19');
    life('s9m', t, { mouth: told ? 'o' : 'worry', brows: told ? 'up' : 'worry', look: [.9, 0], L: told ? [9, -14] : HEAD, R: told ? [9, -14] : HEAD, hL: 'open', hR: 'open', seed: 1 });
    life('s9i', t, { mouth: told ? 'o' : 'flat', brows: told ? 'up' : 'sure', look: [.9, 0], L: [9, -14], R: [9, -14], seed: 5 });
  }
});

// ================= S10 her phone: bookings stack up — "Is mahine: ₹9,000 💰 (Udaharan)" =================
const NOTE = (y, txt, at) => `<g transform="translate(540,${y})"><g data-t="${at}" data-k="slideR">${notifSVG('🔔 Booking ✓', txt, 760)}</g></g>`;
addScene('c21', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="#3A2E28"/><circle cx="540" cy="860" r="520" fill="url(#glow)" opacity=".5"/>` +
    `<g transform="translate(540,880)">${phoneSVG('s10p', 0, 0, 860, 1240, `<rect x="-414" y="-604" width="828" height="1208" rx="42" fill="${C.cream}"/>`)}</g>` +
    NOTE(500, 'Red Lehenga', 'c21+0.1') + NOTE(660, 'Green Sharara', 'c22') + NOTE(820, 'Pink Lehenga', 'c22+0.5') +
    `<g transform="translate(540,1060)"><g data-t="c22+1" data-k="pop"><rect x="-300" y="-70" width="600" height="140" rx="30" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
    `<text x="0" y="22" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${C.emerald}">Is mahine: ₹9,000 💰</text></g></g>`,
  html: pillH(540, 1180, 'c22+1.2', 'Udaharan 📝', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1420
});

// ================= S11 the inspector peers at the screen, freezes — "meri WIFE ne book kiya hai 😳" =================
addScene('c23', 'c27', {
  svg: room('s11') + bust('s11i', INSPECTOR, 650, 1660, 1.2) + counterSVG(1570) +
    `<g transform="translate(250,980) rotate(-8) scale(.62)">${phoneSVG('s11p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` +
      arOutfitScreen({ chips: ['Pink', 'Size M', 'Booked ✓'], look: { c: '#F06A9A', d: '#D04F80', b: C.gold, dupatta: '#FFD3E2' }, title: 'Pink lehenga', shop: 'Ishita ki almari' }))}</g>`,
  html: bub(560, 400, 800, 'c25', '', '"Ye <span class="hl">pink</span> wala… meri <span class="hl">WIFE</span> ne book kiya hai" 😳', 42),
  noWm: true, cam: [1, 1.1], fy: 900, fx: 500, capY: 1420,
  upd(t) {
    const freeze = t > T('c24'), wife = t > T('c25');
    life('s11i', t, { pivot: 0, speak: wife, mouth: wife ? undefined : (freeze ? 'o' : 'flat'), brows: freeze ? 'up' : 'sure', look: [-.9, .5],
      blush: wife ? .9 : 0, sweat: wife ? 1 : 0, lean: freeze ? 0 : -6, L: [9, -14], R: [9, -14], seed: 5 });
  }
});

// ================= S12 everyone bursts out laughing — "Chor nahi pakda… INSPECTOR ki wife customer nikli 😂" =================
addScene('c27', 'c29', {
  svg: room('s12', { noWindow: false, winX: 90 }) + stand('s12m', MUMMY, 170, feet(.62), .62) + stand('s12p', PAPA_W, 400, feet(.64), .64) +
    stand('s12s', ISHITA_P, 650, feet(.62), .62) + stand('s12i', INSPECTOR, 890, feet(.66), .66) + sparks([[120, 560], [960, 560], [540, 500]], 'c27+0.3'),
  html: `<div class="title" style="top:400px;font-size:66px" data-t="c27">Chor nahi pakda… <span class="g">INSPECTOR</span> ki wife customer nikli 😂</div>`,
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    life('s12m', t, Object.assign(LAUGH(t, 0), { L: [9, -14], R: [60, -120], hR: 'open', seed: 1 }));
    life('s12p', t, Object.assign(LAUGH(t, 1), { L: [150, 30], R: [150, 30], hL: 'open', hR: 'open', seed: 2 }));
    life('s12s', t, Object.assign(LAUGH(t, 2), { L: CLASP, R: CLASP, seed: 6 }));
    life('s12i', t, Object.assign(LAUGH(t, 3), { blush: .8, L: [9, -14], R: [40, -150], hR: 'open', seed: 5 }));
  }
});

// ================= S13 the listing card (a drawn app screen, no price: brand rule) =================
addScene('c29', 'c31', {
  svg: `<rect width="${W}" height="${H}" fill="${C.cream}"/>` + rosettes('s13r', 540, 860, .14, C.goldTan) +
    `<g transform="translate(540,860) scale(.95)"><g data-t="c29" data-k="pop">${phoneSVG('s13p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` +
      arOutfitScreen({ chips: ['Pink', 'Size M', 'Rent ✓'], look: { c: '#F06A9A', d: '#D04F80', b: C.gold, dupatta: '#FFD3E2' }, title: 'Pink lehenga', shop: 'Ishita ki almari' }))}</g></g>` +
    sparks([[180, 520], [900, 540], [200, 1180]], 'c29+0.4'),
  html: pillH(540, 330, 'c29+0.3', 'Rent par <span class="hl">available</span> ✓', 'green'),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1400,
  upd(t) { tf($('s13r'), 540, 860, 1, t * 6); }
});

// ================= S14 pink end card: seal + "Apne outfits rent par do, aur kamao ✨" + comment box typing RENT =================
addScene('c31', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F7C6D6"/>` + rosettes('s14r', 540, 900, .14, '#E98FAE') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    bust('s14s', ISHITA_P, 540, 1960, 1.0) + `<g transform="translate(540,760)"><g data-t="c32-0.2" data-k="pop">${commentBoxSVG('s14c', 760)}</g></g>`,
  html: `<div class="follow" style="left:540px;top:380px" data-t="c31"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>` +
    `<div class="title" style="top:540px;font-size:66px" data-t="c31+0.3">Apne outfits <span class="g">rent par do</span>, aur kamao ✨</div>`,
  noWm: true, tin: .3, trans: 'rise', capY: 1420,
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 5);
    life('s14s', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 6 });
    commentType('s14c', t, T('c32') + .3, 'RENT', 760, 7);
  }
});

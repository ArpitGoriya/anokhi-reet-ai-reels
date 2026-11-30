// ===== Photo se gayab ladka (the "Repeat wala ladka" stage: peach, marigold toran, red-gold arch; male voice) =====
// Open loops: "is baar jo hua" and "asli twist"; "book kar liya" keeps the rent hidden until the CTA.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
// a tilted ribbon banner (red or gold) with outlined text (as in "Repeat wala ladka")
const banner = (id, x, y, at, txt, fill = '#C0262D', col = '#fff', w = 880, rot = -4, out = '', fs = 56) => `<g transform="translate(${x},${y}) rotate(${rot})"><g id="${id}" data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>` +
  `<path d="M${-w / 2 - 50},-40 L${-w / 2},-40 L${-w / 2},40 L${-w / 2 - 50},40 L${-w / 2 + -26},0 Z M${w / 2 + 50},-40 L${w / 2},-40 L${w / 2},40 L${w / 2 + 50},40 L${w / 2 + 26},0 Z" fill="${fill === C.gold ? '#C9A24A' : '#7E1A1E'}" stroke="${OL}" stroke-width="5" transform="translate(0,18)"/>` +
  `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="8" fill="${fill}" stroke="${OL}" stroke-width="6"/>` +
  `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${col === '#fff' ? 8 : 0}" paint-order="stroke">${txt}</text></g></g>`;
const MK = MEHUL.kurta, MB = MEHUL.bandhgala, [D1, D2, D3] = KABIR_DOST.map(d => d.look);
const pose = (id, t, sd, o = {}) => life(id, t, Object.assign({ mouth: 'grin', brows: 'up', look: [0, 0], R: [9, -14], L: [9, -14], seed: sd }, o));

// ================= S1 hook: the group photo — everyone visible except Mehul (only his hand peeks) — "PHOTO SE GAYAB LADKA" =================
addScene(0, 'c6', {
  svg: archStageBG('s1') + stand('s1m', MK, 585, feet(.68), .68) +
    stand('s1d1', D1, 170, feet(.7), .7) + stand('s1mama', TALL_MAMA, 520, feet(.92), .92) + stand('s1d2', D2, 820, feet(.7), .7) + stand('s1d3', D3, 960, feet(.66) + 10, .66) +
    viewfinderSVG(70, 380, 940, 880) + banner('s1b', 540, 500, 'c4+0.4', 'PHOTO SE GAYAB LADKA 😭'),
  html: `<div class="title" style="top:330px;font-size:66px" data-t="-1" data-out="c4">Har group photo mein… <span class="g">gayab!</span> 🙈</div>`,
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    pose('s1m', t, 1, { mouth: 'flat', R: [172 + Math.sin(t * 9) * 10, 8], hR: 'open' });
    pose('s1mama', t, 4, { mouth: 'smile', tilt: 2 });
    ['s1d1', 's1d2', 's1d3'].forEach((id, i) => pose(id, t, i + 2, { R: i === 0 ? [150, -30] : [9, -14], hR: 'two', closed: Math.floor(t * 1.3 + i) % 4 === 0 }));
  }
});

// ================= S2 Mehul steps out and shrugs — "Group ke dost ko tag karoge 😄" =================
addScene('c6', 'c8', {
  svg: archStageBG('s2') + `<g id="s2mw">${stand('s2m', MK, 0, 0, .8)}</g>` + stand('s2mama', TALL_MAMA, 330, feet(.9), .9),
  html: pillH(540, 330, 'c6', '<span class="hl">Group ke dost</span> ko tag karoge 😄', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1290,
  upd(t) {
    const g = glide(t, T('c6'), .8, 380, 760, 8), y = feet(.8);
    tf($('s2mw'), g[0], y + g[1], 1); PL['s2m'] = { x: g[0], y: y + g[1], sc: .8 };
    pose('s2m', t, 1, { mouth: talkMouth(t, true), look: [0, 0], R: [70, -60], L: [70, -60], hR: 'open', hL: 'open' });
    pose('s2mama', t, 4, { mouth: 'smile', look: [.6, 0] });
  }
});

// ================= S3 SHAADI 1: hidden behind tall Mama ji =================
addScene('c8', 'c10', {
  svg: weddingBG({ wall: '#FCE6EE', low: '#F6D3DF', drape: '#E59AA5', carpet: '#B3202A' }) + stand('s3m', MK, 585, feet(.68), .68) + stand('s3mama', TALL_MAMA, 520, feet(.96), .96) +
    stand('s3d1', D1, 180, feet(.7), .7) + stand('s3d2', D2, 880, feet(.7), .7) + viewfinderSVG(70, 380, 940, 880),
  html: pillH(540, 330, 'c8', '<span class="hl">SHAADI 1</span> 💍') + `<div class="pill maroon" style="left:760px;top:470px" data-t="c9">Mama ji ke peeche 🙈</div>`,
  noWm: true, cam: [1, 1.03], fy: 820,
  upd(t) {
    pose('s3m', t, 1, { mouth: 'worry', R: [172 + Math.sin(t * 9) * 10, 8], hR: 'open' });
    pose('s3mama', t, 4, { mouth: 'grin', look: [0, 0] });
    pose('s3d1', t, 2, { R: [150, -30], hR: 'two' }); pose('s3d2', t, 3, { L: [150, -30], hL: 'thumb' });
  }
});

// ================= S4 SHAADI 2: the photo — only half his face at the edge =================
addScene('c10', 'c13', {
  svg: weddingHallBG('s4') + `<g transform="translate(540,860) rotate(-2)"><defs><clipPath id="s4cp"><rect x="-406" y="-466" width="812" height="836"/></clipPath></defs>` +
    `<g clip-path="url(#s4cp)"><rect x="-406" y="-466" width="812" height="836" fill="#F6E3CF"/>` + bust('s4d1', D1, -260, 420, .9) + bust('s4d2', D2, -40, 440, .86) + bust('s4d3', D3, 170, 420, .9) + bust('s4m', MK, 430, 430, .9) + `</g>` +
    polaroidSVG(860, 980, 'Shaadi 2 📸') + `</g>`,
  html: pillH(540, 300, 'c10', '<span class="hl">SHAADI 2</span> 💍💍') + `<div class="pill maroon big" style="left:600px;top:1250px" data-t="c12">Aadha chehra 😅</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1420,
  upd(t) {
    ['s4d1', 's4d2', 's4d3'].forEach((id, i) => pose(id, t, i + 2, { pivot: 0, tilt: [4, -3, 5][i] }));
    pose('s4m', t, 1, { pivot: 0, mouth: 'worry', brows: 'worry', look: [-.6, 0], sweat: t > T('c12') ? .8 : 0 });
  }
});

// ================= S5 SHAADI 3: the photographer waves him aside — "Bhaiya, thoda side ho jaiye!" =================
addScene('c13', 'c16', {
  svg: weddingHallBG('s5') + stand('s5d1', D1, 200, feet(.66), .66) + stand('s5d2', D2, 380, feet(.66), .66) + stand('s5d3', D3, 560, feet(.66), .66) + `<g id="s5mw">${stand('s5m', MK, 0, 0, .74)}</g>` +
    stand('s5p', PHOTOGRAPHER, 900, feet(.76), .76) + `<g id="s5cam">${cameraSVG()}</g>`,
  html: pillH(540, 330, 'c13', '<span class="hl">SHAADI 3</span> 💍💍💍') + bub(760, 470, 460, 'c15', '', '"<span class="hl">Bhaiya, thoda side</span> ho jaiye!" 📸', 36),
  noWm: true, cam: [1, 1.03], fy: 820,
  upd(t) {
    const x = lerp(380, 60, P(t, T('c15') + .4, .9, E.io)), y = feet(.74);
    tf($('s5mw'), x, y, 1); PL['s5m'] = { x, y, sc: .74 };
    pose('s5m', t, 1, { mouth: t > T('c15') ? 'shock' : 'smile', brows: t > T('c15') ? 'worry' : 'up', look: [.8, 0], sweat: t > T('c15') + .4 ? .8 : 0 });
    ['s5d1', 's5d2', 's5d3'].forEach((id, i) => pose(id, t, i + 2, { look: [.6, 0] }));
    const B = pose('s5p', t, 5, { mouth: t > T('c15') ? talkMouth(t, true) : 'flat', look: [-.9, 0], R: THINK, hR: 'fist', L: t > T('c15') ? [120 + Math.sin(t * 9) * 25, -40] : THINK, hL: 'open' });
    atHand('s5cam', 's5p', B.hr, -30, -10, 0, .75);
  }
});

// ================= S6 ask: "Aapke group mein bhi koi 'photo se gayab' hai?" — tag bubbles =================
const TAGS = [['@rahul 😂', 260, 760, 'c18'], ['@mehta 🙈', 810, 700, 'c18+0.4'], ['@bhai 😭', 260, 1000, 'c18+0.8']];
addScene('c16', 'c19', {
  svg: archStageBG('s6') + `<rect width="${W}" height="${H}" fill="#F9D9C2" opacity=".55"/>` + bust('s6m', MK, 560, 1960, 1.15),
  html: `<div class="pill maroon" style="left:540px;top:380px;font-size:40px;white-space:normal;width:880px;text-align:center" data-t="c16">Aapke group mein bhi koi <span class="hl">'photo se gayab'</span> hai? 👀</div>` +
    TAGS.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:46px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.05], fy: 1100, capY: 1180,
  upd(t) { life('s6m', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], R: t > T('c17') ? [100, -170] : [9, -14], hR: 'point', tilt: Math.sin(t * 3) * 3, seed: 1 }); }
});

// ================= S7 "Lekin asli twist abhi baaki hai" =================
addScene('c19', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s7r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c19+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c19">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s7r'), 540, 860, 1, t * 8); }
});

// ================= S8 before the next wedding: the phone — "BOOKED ✓ · Mustard Bandhgala" (no app name, no "rent") =================
const bookScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-110) scale(1.45)">${kidOutfitSVG('sherwani', '#D9A52E', '#8A5A12')}</g>` +
  `<text y="170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Mustard Bandhgala</text>` +
  `<g transform="translate(0,300)"><g data-t="c24" data-k="pop"><rect x="-200" y="-56" width="400" height="112" rx="56" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">BOOKED ✓</text></g></g>`;
addScene('c21', 'c25', {
  svg: homeBG('s8', { noClock: true }) + stand('s8m', MK, 290, feet(.8), .8) + `<g id="s8ph">${phoneBackSVG(.6)}</g>` +
    `<g transform="translate(760,800) scale(.62)"><g data-t="c22" data-k="pop">${phoneSVG('s8p', 0, 0, 560, 1000, bookScr)}</g></g>` + sparks([[560, 520], [960, 560]], 'c24'),
  html: bub(330, 470, 470, 'c21', '', '"<span class="hl">Agli shaadi</span> se pehle…" 🤔') + pillH(760, 1220, 'c23', 'Mustard 💛', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1400,
  upd(t) {
    const B = life('s8m', t, { speak: true, brows: 'up', look: [.8, .2], R: [120, -60], hR: 'fist', L: [9, -14], tilt: t > T('c24') ? 5 : 0, seed: 1 });
    atHand('s8ph', 's8m', B.hr, 0, -60, 8);
  }
});

// ================= S9 the arch: Mehul in the mustard bandhgala — WOW! — "Bhai, aap beech mein aao!" =================
addScene('c25', 'c28', {
  svg: archStageBG('s9') + `<circle cx="540" cy="800" r="380" fill="url(#glow)" opacity=".7"/>` + stand('s9d1', D1, 150, feet(.62), .62) + stand('s9d2', D2, 330, feet(.6), .6) +
    `<g id="s9mw">${stand('s9m', MB, 0, 0, .82)}</g>` + stand('s9p', PHOTOGRAPHER, 920, feet(.74), .74) + `<g id="s9cam">${cameraSVG()}</g>` +
    burst(250, 560, 'c25+0.3', 'WOW!', '#F7D23A', 80, 40, -8) + sparks([[420, 500], [700, 480]], 'c25+0.2'),
  html: pillH(540, 330, 'c25', 'Aur shaadi mein? 👀', 'gold') + bub(700, 450, 460, 'c27', '', '"Bhai, <span class="hl">aap beech mein aao!</span>" 📸', 36),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const x = lerp(560, 620, P(t, T('c27') + .3, .8, E.io)), y = feet(.82);
    tf($('s9mw'), x, y, 1); PL['s9m'] = { x, y, sc: .82 };
    pose('s9m', t, 1, { mouth: 'grin', look: [.4, 0], tilt: 4, R: t > T('c26') ? [60, -120] : [9, -14], hR: 'fist' });
    pose('s9d1', t, 2, { mouth: 'shock', look: [.8, 0] }); pose('s9d2', t, 3, { mouth: 'o', look: [.8, 0] });
    const B = pose('s9p', t, 5, { mouth: t > T('c27') ? talkMouth(t, true) : 'smile', look: [-.9, 0], R: THINK, hR: 'fist', L: t > T('c27') ? [100 + Math.sin(t * 8) * 30, 20] : THINK, hL: 'open' });
    atHand('s9cam', 's9p', B.hr, -30, -10, 0, .75);
  }
});

// ================= S10 between the bride and groom — CLICK! — the photo becomes the album cover =================
addScene('c28', 'c31', {
  svg: archStageBG('s10') + `<circle cx="540" cy="800" r="400" fill="url(#glow)" opacity=".8"/>` + stand('s10b', JHALAK.bride, 230, feet(.78), .78) + stand('s10g', AARAV, 490, feet(.82), .82) + stand('s10m', MB, 810, feet(.8), .8) +
    burst(540, 470, 'c29', 'CLICK! 📸', '#fff', 90, 40, -6, 'c30') + flash('s10fl') +
    `<g id="s10al" opacity="0"><g transform="translate(540,810)">${albumCoverSVG(980, 1000)}</g></g>`,
  html: `<div class="pill gold big" style="left:540px;top:330px" data-t="c30+0.3">ALBUM COVER 📖✨</div>`,
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1400,
  upd(t) {
    const frozen = t > T('c30');
    const tt = frozen ? T('c30') : t;
    pose('s10b', tt, 6, { mouth: 'grin', look: [.4, 0], tilt: 5, blush: .5, R: [40, -60], hR: 'open' }); pose('s10g', tt, 7, { mouth: 'grin', look: [-.3, 0], tilt: -4, L: [40, -60], hL: 'open' }); pose('s10m', tt, 1, { mouth: 'big', look: [-.2, 0], tilt: 3, R: [60, -110], hR: 'fist' });
    const f = t - T('c29') - .1; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .8 : 0);
    op($('s10al'), P(t, T('c30'), .4));
  }
});

// ================= S11 "Album cover wala ladka" — the friends cheer, the banner flips =================
addScene('c31', 'c33', {
  svg: archStageBG('s11') + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".7"/>` + stand('s11d1', D1, 140, feet(.6), .6) + stand('s11d3', D3, 300, feet(.56) - 20, .56) + stand('s11d2', D2, 940, feet(.6), .6) +
    `<g id="s11mw">${stand('s11m', MB, 0, 0, .8)}</g>` +
    banner('s11old', 540, 470, 'c31', 'PHOTO SE GAYAB LADKA 😭', '#C0262D', '#fff', 880, -4, 'c32') +
    `<g transform="translate(540,470) rotate(-4)"><path id="s11x" d="M-430,0 L430,0" stroke="${OL}" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g>` +
    banner('s11new', 540, 470, 'c32', 'ALBUM COVER WALA LADKA 😎', C.gold, C.redDark, 900, 3, '', 50) + sparks([[160, 420], [920, 420], [540, 330]], 'c32'),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    $('s11x').setAttribute('stroke-dashoffset', 1 - P(t, T('c31') + .4, .5)); op($('s11x'), t < T('c32') ? 1 : 0);
    const y = feet(.8) + hop(t, T('c32'), 60, .5) + hop(t, T('c32') + .9, 40, .45);
    tf($('s11mw'), 610, y, 1); PL['s11m'] = { x: 610, y, sc: .8 };
    life('s11m', t, { speak: true, brows: 'up', look: [0, 0], R: t > T('c32') ? [150, 40] : [9, -14], L: t > T('c32') ? [150, 40] : [9, -14], hR: 'open', hL: 'open', seed: 1 });
    [['s11d1', [.8, -.3], 2], ['s11d2', [-.8, -.3], 4], ['s11d3', [.6, -.3], 3]].forEach(([id, look, sd]) =>
      life(id, t, { mouth: t > T('c32') ? 'big' : 'smile', brows: 'up', look, R: [150, 40], L: [150, 40], hR: 'open', hL: 'open', y: hop(t, T('c32') + sd * .1, 18), seed: sd }));
  }
});

// ================= S12 end card (dark red): logo, outfit chips, a comment box typing LOOK → Post =================
const END_CHIPS = [['🤵 Sherwani', 300, 740, 'c34'], ['🧥 Bandhgala', 780, 740, 'c34+0.3'], ['👔 Kurta', 300, 840, 'c34+0.6'], ['✨ Indo-western', 780, 840, 'c34+0.9']];
addScene('c33', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,990)"><g data-t="c36" data-k="pop">${commentBoxSVG('s12cb', 760)}</g></g>` + sparks([[150, 560], [930, 560]], 'c33') + bust('s12m', MB, 260, 1960, .95),
  html: `<img id="s12wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` + pillH(540, 600, 'c33+0.2', 'ALBUM COVER WALA LADKA 😎', 'gold') +
    END_CHIPS.map(([txt, x, y, at]) => pillH(x, y, at, txt)).join('') + pillH(540, 1110, 'c37', 'Comment <span class="hl">LOOK</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 5);
    commentType('s12cb', t, T('c37') + .4, 'LOOK', 760, 5);
    life('s12m', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: t > T('c37') ? WAVE(t, T('c37')) : [9, -14], hR: 'open', seed: 1 });
  }
});

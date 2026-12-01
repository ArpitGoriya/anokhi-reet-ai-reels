// ===== Blazer bhai (office, party and reception scenes; male voice) =====
// Open loops: "end mein jo hua" and "asli twist"; "book kar liya" keeps the rent hidden until the twist and CTA.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const banner = (id, x, y, at, txt, fill = '#C0262D', col = '#fff', w = 900, rot = -4, out = '', fs = 56) => `<g transform="translate(${x},${y}) rotate(${rot})"><g id="${id}" data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>` +
  `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="8" fill="${fill}" stroke="${OL}" stroke-width="6"/>` +
  `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${col === '#fff' ? 8 : 0}" paint-order="stroke">${txt}</text></g></g>`;
const KB = KUNAL.blazer, RO = ROHIT.office, C1 = NIDHI, C2 = HARSH;

// ================= S1 hook: the office — Kunal in his black blazer, colleagues point — "BLAZER BHAI 🧥😅" =================
addScene(0, 'c5', {
  svg: officeBG('s1') + stand('s1c1', C1, 230, feet(.7), .7) + stand('s1k', KB, 560, feet(.82), .82) + stand('s1r', RO, 860, feet(.74), .74) +
    banner('s1b', 540, 420, 'c2+0.2', 'BLAZER BHAI 🧥😅') + burst(960, 440, 'c2+0.6', 'HAHA!', '#fff', 70, 32, 8, 'c5'),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1290,
  upd(t) {
    const named = t > T('c2');
    life('s1k', t, { mouth: named ? 'worry' : 'smile', brows: named ? 'worry' : 'up', look: [0, 0], sweat: named ? .6 : 0, R: [9, -14], L: [9, -14], seed: 1 });
    life('s1c1', t, { mouth: named ? 'big' : 'smile', brows: 'up', look: [.8, 0], R: named ? [110, -20] : [9, -14], hR: 'point', L: [9, -14], seed: 2 });
    life('s1r', t, { mouth: named ? 'big' : 'smile', brows: 'up', closed: named && Math.floor(t * 2) % 3 === 0, look: [-.8, 0], L: named ? [110, -20] : [9, -14], hL: 'point', R: [9, -14], seed: 3 });
  }
});

// ================= S2 "Office group mein bhejoge 😄" =================
addScene('c5', 'c8', {
  svg: officeBG('s2') + stand('s2k', KB, 540, feet(.84), .84),
  html: pillH(540, 340, 'c5', '<span class="hl">Office group</span> mein bhejoge 😄', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) { life('s2k', t, { speak: true, brows: 'up', look: [0, 0], R: [70, -60], L: [70, -60], hR: 'open', hL: 'open', seed: 1 }); }
});

// ================= S3 three functions, the same blazer: OFFICE PARTY · COLLEAGUE KI SHAADI · DIWALI DINNER =================
const partyBG = `<rect width="${W}" height="${H}" fill="#2B2440"/>` + fairyLightsSVG(360) + fairyLightsSVG(520) + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#3A3350"/>` +
  [[200, 300, '#F06A9A'], [880, 260, '#8FD3E8'], [540, 200, '#F7C548']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="40" fill="${c}" opacity=".5"/>`).join('');
const diwaliBG = `<rect width="${W}" height="${H}" fill="#3A1E2E"/><rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#4A2A38"/>` + toranSVG(W, 0) +
  [...Array(9)].map((_, i) => `<g transform="translate(${80 + i * 115},${FLOOR + 40})">${diyaSVG()}</g>`).join('') + `<circle cx="540" cy="700" r="420" fill="url(#glow)" opacity=".5"/>`;
const FN = [[partyBG, 'OFFICE PARTY 🎉', 'Wahi blazer', 'c8', 'c10'], [weddingHallBG('s3w'), 'COLLEAGUE KI SHAADI 💍', 'Phir wahi 🙄', 'c10', 'c12'], [diwaliBG, 'DIWALI DINNER 🪔', 'PHIR SE?! 😭', 'c12', 'c14']];
addScene('c8', 'c14', {
  svg: FN.map(([bg], i) => `<g id="s3g${i}" opacity="0">${bg}${stand('s3k' + i, KB, 540, feet(.82), .82)}</g>`).join(''),
  html: FN.map(([, lab, tag, a, b]) => pillH(540, 340, a, lab, 'gold', `${b}-0.05`) + `<div class="pill maroon" style="left:540px;top:460px" data-t="${a}+0.5" data-out="${b}-0.05">${tag}</div>`).join(''),
  noWm: true, cam: [1, 1.03], fy: 800,
  upd(t) {
    let cur = 0; FN.forEach(([, , , a], i) => { if (t >= T(a)) cur = i; });
    FN.forEach((_, i) => { op($('s3g' + i), i === cur ? 1 : 0);
      if (i === cur) life('s3k' + i, t, { mouth: ['smile', 'flat', 'worry'][i], brows: i === 2 ? 'worry' : 'up', look: [0, 0], sweat: i === 2 ? .7 : 0, R: [9, -14], L: [9, -14], seed: 1 }); });
  }
});

// ================= S4 Rohit laughs: "Blazer Bhai aa gaye! 😂" =================
addScene('c14', 'c16', {
  svg: officeBG('s4') + stand('s4k', KB, 300, feet(.8), .8) + stand('s4r', RO, 780, feet(.82), .82) + burst(780, 470, 'c15', 'HAHA!', '#fff', 70, 32, 8),
  html: bub(700, 420, 460, 'c14+0.3', '', 'Rohit: "<span class="hl">Blazer Bhai</span> aa gaye!" 😂', 36),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    life('s4r', t, { mouth: 'big', brows: 'up', closed: Math.floor(t * 2.5) % 3 === 0, look: [-.8, 0], tilt: Math.sin(t * 8) * 4, L: [150, -30], hL: 'point', R: [60, -100], hR: 'fist', seed: 3 });
    life('s4k', t, { mouth: 'worry', brows: 'worry', look: [.8, 0], sweat: .7, R: [9, -14], L: [9, -14], seed: 1 });
  }
});

// ================= S5 ask: "Aapke office mein bhi koi 'Blazer Bhai' hai? 👀" — tag bubbles =================
const TAGS = [['@sharma 😂', 260, 760, 'c17+0.3'], ['@team 🙈', 820, 720, 'c18']];
addScene('c16', 'c19', {
  svg: officeBG('s5') + `<rect width="${W}" height="${H}" fill="#E3E8EE" opacity=".5"/>` + bust('s5k', KB, 560, 1960, 1.15),
  html: `<div class="pill maroon" style="left:540px;top:380px;font-size:40px;white-space:normal;width:880px;text-align:center" data-t="c16">Aapke office mein bhi koi <span class="hl">'Blazer Bhai'</span> hai? 👀</div>` +
    TAGS.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:46px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.05], fy: 1100, capY: 1180,
  upd(t) { life('s5k', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], R: t > T('c17') ? [100, -170] : [9, -14], hR: 'point', tilt: Math.sin(t * 3) * 3, seed: 1 }); }
});

// ================= S6 "Lekin asli twist abhi baaki hai" =================
addScene('c19', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s6r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c19+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c19">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 860, 1, t * 8); }
});

// ================= S7 the phone: "BOOKED ✓ · Royal Blue Indo-western" (no app name, no "rent") =================
const bookScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-110) scale(1.45)">${kidOutfitSVG('sherwani', '#2F4FB0', '#C9A24A')}</g>` +
  `<text y="170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">Royal Blue Indo-western</text>` +
  `<g transform="translate(0,300)"><g data-t="c24" data-k="pop"><rect x="-200" y="-56" width="400" height="112" rx="56" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">BOOKED ✓</text></g></g>`;
addScene('c21', 'c25', {
  svg: homeBG('s7', { noClock: true }) + stand('s7k', KUNAL.home, 290, feet(.8), .8) + `<g id="s7ph">${phoneBackSVG(.6)}</g>` +
    `<g transform="translate(760,800) scale(.62)"><g data-t="c22" data-k="pop">${phoneSVG('s7p', 0, 0, 560, 1000, bookScr)}</g></g>` + sparks([[560, 520], [960, 560]], 'c24'),
  html: bub(330, 470, 470, 'c21', '', '"Agle <span class="hl">reception</span> ke liye…" 🤔') + pillH(760, 1220, 'c23', 'Royal Blue 💙', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1400,
  upd(t) {
    const B = life('s7k', t, { speak: true, brows: 'up', look: [.8, .2], R: [120, -60], hR: 'fist', L: [9, -14], tilt: t > T('c24') ? 5 : 0, seed: 1 });
    atHand('s7ph', 's7k', B.hr, 0, -60, 8);
  }
});

// ================= S8 the reception: Kunal in royal blue — SWAG! — "Ye kaun hai?! 😳" =================
addScene('c25', 'c28', {
  svg: weddingBG({ wall: '#F7E6D6', low: '#F1D6BF', drape: '#C9A6E8', carpet: '#6E3FA0' }) + stand('s8c1', C1, 170, feet(.68), .68) + stand('s8r', RO, 360, feet(.7), .7) + stand('s8c2', C2, 920, feet(.7), .7) +
    `<g id="s8kw">${stand('s8k', KUNAL.indo, 0, 0, .84)}</g>` + burst(600, 520, 'c25+0.9', 'SWAG! 😎', '#F7D23A', 90, 40, -6) + sparks([[700, 460], [460, 480]], 'c25+0.6'),
  html: bub(320, 470, 400, 'c27', '', '"<span class="hl">Ye kaun hai?!</span>" 😳', 44),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const g = glide(t, T('c25'), 1.2, 1240, 680, 10), y = feet(.84); tf($('s8kw'), g[0], y + g[1], 1); PL['s8k'] = { x: g[0], y: y + g[1], sc: .84 };
    life('s8k', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: 4, R: [60, -110], hR: 'fist', L: [9, -14], seed: 1 });
    [['s8c1', 2], ['s8r', 3], ['s8c2', 4]].forEach(([id, sd]) => life(id, t, { mouth: t > T('c26') ? 'shock' : 'smile', brows: 'up', look: [id === 's8c2' ? -.8 : .8, 0], R: [9, -14], L: [9, -14], seed: sd }));
  }
});

// ================= S9 home: the black blazer in the almari — 💡 — "Black Blazer · Listed ✓" =================
const listScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<g transform="translate(0,-110)">${(() => { const o = dress(KB, {}); return `<g transform="translate(0,-60) scale(.62)">${person('', NOSKIRT(o))}</g>`; })()}</g>` +
  `<text y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Black Blazer</text>` +
  `<g transform="translate(0,310)"><g data-t="c32" data-k="pop"><rect x="-200" y="-56" width="400" height="112" rx="56" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">Listed ✓</text></g></g>`;
addScene('c28', 'c33', {
  svg: homeBG('s9', { noClock: true, noShelf: true }) + almirahSVG('s9a', 260, FLOOR + 20, 1.1) + stand('s9k', KUNAL.home, 560, feet(.78), .78) +
    `<g transform="translate(560,380)"><g data-t="c30" data-k="pop" data-bob="6" data-out="c31+0.4">${bulbSVG(50)}</g></g>` +
    `<g transform="translate(820,820) scale(.56)"><g data-t="c31+0.4" data-k="pop">${phoneSVG('s9p', 0, 0, 560, 1000, listScr)}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  init() { $('s9a-inside').innerHTML = `<g transform="translate(0,-300)"><path d="M-80,-60 L-30,-90 Q0,-60 30,-90 L80,-60 L100,120 L-100,120 Z" fill="#24242B" stroke="${OL}" stroke-width="5"/><path d="M-30,-90 L0,20 L30,-90" fill="#3A3A44" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-118" r="10" fill="${C.gold}"/></g>`; },
  upd(t) {
    tf($('s9a-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s9a-dR'), 0, 0, .13, 0, 150, 0, 1);
    life('s9k', t, { speak: true, brows: t > T('c30') ? 'up' : 'worry', look: t > T('c31') ? [.8, 0] : [-.8, 0], R: t > T('c30') ? [150, 40] : THINK, hR: t > T('c30') ? 'open' : 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S10 the first booking: "Booked by: Rohit" — Kunal's jaw drops — Rohit: "Interview hai yaar… 😅" =================
addScene('c33', 'c36', {
  svg: homeBG('s10', { noClock: true, noShelf: true }) + stand('s10k', KUNAL.home, 300, feet(.8), .8) +
    `<g transform="translate(540,420)"><g data-t="c33+0.3" data-k="pop">${notifSVG('New booking! 🔔', 'Black Blazer · Booked by: Rohit', 760)}</g></g>` +
    `<g data-t="c34" data-k="pop">${comicPanel('s10cp', 600, 620, 440, 520, '#FFE7A8', bust('s10r', ROHIT.blazer, 820, 1180, .85))}</g>` + burst(160, 560, 'c34+0.2', 'WHAT?!', '#F7D23A', 70, 34, -8),
  html: bub(660, 560, 420, 'c35', '', 'Rohit: "<span class="hl">Interview</span> hai yaar…" 😅', 34),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) {
    life('s10k', t, { mouth: t > T('c34') ? 'shock' : 'o', brows: 'up', look: [.6, -.4], R: t > T('c34') ? THINK : [9, -14], hR: 'open', L: t > T('c34') ? THINK : [9, -14], hL: 'open', seed: 1 });
    life('s10r', t, { pivot: 0, mouth: t > T('c35') ? talkMouth(t, true) : 'worry', brows: 'worry', look: [-.6, 0], sweat: .7, tilt: -5, seed: 3 });
  }
});

// ================= S11 "Jisne naam rakha… wahi CUSTOMER nikla 😂" =================
addScene('c36', 'c38', {
  svg: officeBG('s11') + stand('s11k', KUNAL.indo, 330, feet(.8), .8) + stand('s11r', ROHIT.blazer, 760, feet(.8), .8) +
    banner('s11b', 540, 420, 'c36', 'Jisne naam rakha… wahi CUSTOMER nikla 😂', '#C0262D', '#fff', 980, -3, '', 42),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    life('s11k', t, { mouth: 'big', brows: 'up', closed: t > T('c37'), look: [.8, 0], tilt: Math.sin(t * 8) * 4, R: [150, -30], hR: 'point', L: [9, -14], seed: 1 });
    life('s11r', t, { mouth: 'grin', brows: 'worry', blush: .7, look: [-.6, .3], R: THINK, hR: 'open', L: [9, -14], seed: 3 });
  }
});

// ================= S12 end card: logo, OUTFIT RENT KARO 👔 · APNA RENT PAR DO 💰, comment box typing LIST → Post =================
addScene('c38', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,1000)"><g data-t="c40" data-k="pop">${commentBoxSVG('s12cb', 760)}</g></g>` + sparks([[150, 560], [930, 560]], 'c38') + bust('s12k', KUNAL.indo, 260, 1960, .95),
  html: `<img id="s12wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` +
    pillH(540, 640, 'c38+0.3', 'OUTFIT RENT KARO 👔', 'gold big') + pillH(540, 770, 'c39', 'APNA RENT PAR DO 💰', 'gold big') + pillH(540, 1120, 'c40+0.6', 'Comment <span class="hl">LIST</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 5);
    commentType('s12cb', t, T('c40') + .3, 'LIST', 760, 5);
    life('s12k', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c38')), hR: 'open', seed: 1 });
  }
});

// ===== Dulhan ne bola: "Theme hai PASTEL LILAC" 😱 (group chat, five friends in comic boxes, the app, one trial day,
// a sangeet entry in lilac shades; female voice) =====
// Tanya (narrator, planner), Isha, Mansi, Zoya, Krupa (SQUAD_L.*), the bride Ananya (ANANYA_L). The app is "ek app" /
// "? ? ?" until the reveal. Five slightly different lilac shades (stock note from the brief).
const SQ = SQUAD_L, ORDER = ['tanya', 'isha', 'mansi', 'zoya', 'krupa'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:44px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html) => `<div class="pill" style="left:${x}px;top:${y}px;font-size:40px" data-t="${at}">${html}</div>`;
const LILAC_BG = (id, col = '#E9DDF5') => flatBG(col) + rosettes(id + 'r', 540, 900, .16, '#fff');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const ANANYA_MSG = { who: 'Ananya 👰', col: '#8E3A8C', lines: ['Sangeet theme: <tspan font-weight="900">PASTEL LILAC</tspan> 💜', 'No excuses 😤'], fs: 29 };
const ITEMS = ['Lilac Lehenga', 'Lavender Set', 'Lilac Sharara', 'Mauve Lehenga', 'Lilac Anarkali'].map((name, i) => ({ c: LILACS[i][0], d: LILACS[i][1], dupatta: '#F3EAFB', name, face: SQ[ORDER[i]].home }));

// ================= S1 the group chat: Ananya's order — "Dulhan ka ORDER aaya 😱" =================
addScene(0, 'c5', {
  svg: blueDotsBG('s1', '#B89AD8') + `<g id="s1p"><g transform="scale(.95)">${phoneSVG('s1ph', 0, 0, 560, 1000, groupChatScreen('Bride Squad 👰💜', 'Ananya, Tanya, Isha, Mansi, Zoya, Krupa', [Object.assign({ at: '0.4' }, ANANYA_MSG)], -300))}</g></g>`,
  html: `<div class="title" style="top:390px;font-size:64px" data-t="-1">Dulhan ka <span class="g">ORDER</span> aaya 😱</div>`,
  noWm: true, cam: [1, 1.06], fy: 900, capY: 1400,
  upd(t) { const sh = t > T('c4') && t < T('c4') + .5 ? Math.sin(t * 70) * 10 : 0; tf($('s1p'), 540 + sh, 900, 1, sh * .3); }
});

// ================= S2 five comic boxes, all five shocked at their phones — "Group mein HADKAMP 🚨" =================
const G2 = [[30, 420, 495, 460, '#F7D9A8'], [555, 420, 495, 460, '#CDE7F4'], [30, 900, 327, 460, '#F7C6D3'], [377, 900, 326, 460, '#D4EED9'], [723, 900, 327, 460, '#FBE3B8']];
addScene('c5', 'c6', {
  svg: flatBG('#2A1A3A') + gridPanelsSVG('s2', G2.map(([x, y, w, h, bg], i) => [x, y, w, h, bg, bust('s2b' + i, SQ[ORDER[i]].home, x + w / 2, y + h + 70, i < 2 ? .82 : .7) + `<g id="s2ph${i}">${phoneBackSVG(.36)}</g>`])),
  html: LBL('c5', 'Group mein <span class="hl">HADKAMP</span> 🚨'),
  noWm: true, cam: [1.04, 1], fy: 900, capY: 1400,
  upd(t) {
    G2.forEach((_, i) => {
      const B = life('s2b' + i, t, { pivot: 0, mouth: 'shock', brows: 'up', look: [0, .3], tilt: Math.sin(t * 9 + i) * 3, R: [60, -150], hR: 'fist', L: [150, -165], hL: 'open', seed: i + 1 });
      atHand('s2ph' + i, 's2b' + i, B.hr, 0, -30, 0);
      op($('s2-p' + i), P(t, T('c5') + i * .1, .12));
    });
  }
});

// ================= S3 Isha at an almari full of black and red — "Mere paas lilac KUCH nahi 😭" =================
addScene('c6', 'c8', {
  svg: room('s3') + almirahSVG('a3', 730, FLOOR + 62, 1.15) + stand('s3i', SQ.isha.home, 260, feet(.86), .86),
  html: LBL('c6', 'Isha… 😭') + BUB(700, 470, 'c7', 'Mere paas lilac <b>KUCH nahi</b> 😭'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  init() { $('a3-inside').innerHTML = [0, 1, 2, 3, 4].map(i => `<g transform="translate(${-120 + i * 60},${-360 + (i % 2) * 14})">${lehengaHangerSVG('', i % 2 ? { c: '#C0262D', d: '#97151B', dupatta: '#E8C25E' } : { c: '#2A2A30', d: '#141418', dupatta: '#5A5A64' }, .28)}</g>`).join(''); },
  upd(t) {
    tf($('a3-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('a3-dR'), 0, 0, .13, 0, 150, 0, 1);
    life('s3i', t, { mouth: t > T('c7') ? 'sad' : 'worry', brows: 'worry', look: t > T('c7') ? [0, 0] : [.9, -.2], tilt: -4, L: [70, -50], R: [70, -50], hL: 'open', hR: 'open', seed: 2 });
  }
});

// ================= S4 Mansi with a shopping bag and a blank tag — "Kharidungi toh dobara kab pehnungi? 🤔" =================
addScene('c8', 'c10', {
  svg: room('s4') + stand('s4m', SQ.mansi.home, 330, feet(.86), .86) + `<g id="s4b"><g transform="scale(.45)">${bagSVG()}</g><g transform="translate(70,70) rotate(14)"><path d="M-50,-34 L40,-34 L70,0 L40,34 L-50,34 Z" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text x="-4" y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">?</text></g></g>` +
    `<g transform="translate(730,640)"><g data-t="c9" data-k="pop">${thoughtCloudSVG(480, 210)}<text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">Dobara kab? 🤔</text></g></g>`,
  html: LBL('c8', 'Mansi… 🛍️'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    const M = life('s4m', t, { mouth: t > T('c9') ? 'flat' : 'smile', brows: t > T('c9') ? 'worry' : 'up', look: [.7, -.6], tilt: -5, R: [40, -30], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s4b', 's4m', M.hr, 10, 80, 0);
  }
});

// ================= S5 Zoya with an empty wallet, a moth flies out — "Budget nahi hai yaar 🙈" =================
addScene('c10', 'c12', {
  svg: room('s5') + stand('s5z', SQ.zoya.home, 300, feet(.88), .88) + `<g id="s5wg">${walletSVG('s5w')}</g>`,
  html: LBL('c10', 'Zoya… 🙈') + BUB(720, 560, 'c11', '<b>Budget</b> nahi hai yaar 🙈'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const Z = life('s5z', t, { mouth: t > T('c11') ? 'shy' : 'worry', brows: 'worry', look: [.4, .6], tilt: 4, blush: .4, R: [60, -110], hR: 'open', L: [9, -14], seed: 4 });
    atHand('s5wg', 's5z', Z.hr, 90, -20, 0, .9); walletMoth('s5w', t, T('c11') + .1);
  }
});

// ================= S6 Krupa types angrily — "Main nahi aa rahi 😤" lands in the group; the others gasp 😱 =================
addScene('c12', 'c14', {
  svg: room('s6') + bust('s6k', SQ.krupa.home, 280, FLOOR + 270, 1.05) + `<g id="s6ph">${phoneBackSVG(.42)}</g>` +
    `<g transform="translate(760,880) scale(.62)">${phoneSVG('s6p', 0, 0, 560, 1000, groupChatScreen('Bride Squad 👰💜', '6 members', [ANANYA_MSG, { typing: true, at: 'c12', out: 'c13' }, { who: 'Krupa', col: '#C0262D', lines: ['Main nahi aa rahi 😤'], at: 'c13', fs: 31 }], -300))}</g>`,
  html: LBL('c12', 'Aur <span class="hl">Krupa</span>… 😤') + `<div class="title" style="top:440px;font-size:72px" data-t="c13+0.4">😱😱😱😱</div>`,
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    const typing = t < T('c13') + .2;
    const K = life('s6k', t, { pivot: 0, mouth: typing ? 'flat' : 'smirk', brows: 'angry', look: typing ? [0, .6] : [.8, 0], tilt: typing ? Math.sin(t * 30) * 2 : 4, R: [60, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 5 });
    atHand('s6ph', 's6k', K.hr, 0, -30, 0);
  }
});

// ================= S7 Tanya cracks her knuckles — "Planner mode ON 😎" =================
addScene('c14', 'c15', {
  svg: LILAC_BG('s7', '#F7E3A8') + stand('s7t', SQ.tanya.home, 540, feet(.92), .92) + sparks([[300, 560], [790, 520], [260, 900], [830, 880]], 'c14+0.3'),
  html: LBL('c14', 'Planner mode <span class="hl">ON</span> 😎'),
  noWm: true, cam: [1.06, 1], fy: 820, capY: 1420,
  upd(t) {
    const cr = Math.abs(Math.sin((t - T('c14')) * 14)) * (t < T('c14') + .9 ? 1 : 0);
    life('s7t', t, { mouth: 'smirk', brows: 'sure', look: [0, 0], wink: t > T('c14') + .9, tilt: cr * 4, L: CLASP, R: CLASP, hL: 'fist', hR: 'fist', seed: 6 });
  }
});

// ================= S8 the app ("? ? ?"): 🎨 Lilac → 🎉 Sangeet → five cards in lilac shades, each with a friend's face ✓ =================
addScene('c15', 'c18', {
  svg: LILAC_BG('s8') + `<g transform="translate(640,860) scale(.95)">${phoneSVG('s8ph', 0, 0, 560, 1000, squadResultsScreen('s8a', ITEMS))}</g>` + bust('s8t', SQ.tanya.home, 170, FLOOR + 270, .9),
  html: LBL('c15', '🎨 Colour: <span class="hl">Lilac</span>', 'c16-0.05') + LBL('c16', '🎉 Occasion: <span class="hl">Sangeet</span>', 'c17-0.05') + LBL('c17', 'Lilac shades 💜 <span class="hl">× 5</span>'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    op($('s8a-c0-on'), P(t, T('c15') + .4, .2)); op($('s8a-c1-on'), P(t, T('c16') + .3, .2));
    for (let i = 0; i < 5; i++) op($(`s8a-r${i}`), P(t, T('c17') + .1 + i * .3, .2));
    life('s8t', t, { pivot: 0, mouth: t > T('c17') ? 'grin' : 'smirk', brows: 'up', look: [.8, -.2], tilt: 4, R: [80, -40], hR: 'point', L: CLASP, hL: 'open', seed: 6 });
  }
});

// ================= S9 "📅 Group appointment ✓" → five trial curtains open together, all in lilac — "Ek hi din TRIAL ✅" =================
const BX = [40, 1040];
addScene('c18', 'c20', {
  svg: `<g id="s9card"><rect width="${W}" height="${H}" fill="#F3E6F7"/><g transform="translate(540,800)"><g data-t="c18+0.1" data-k="pop"><rect x="-320" y="-200" width="640" height="400" rx="30" fill="#fff" stroke="${OL}" stroke-width="6"/>` +
    `<text y="-80" text-anchor="middle" font-size="110">📅</text><text y="30" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.text}">Group appointment</text>` +
    `<text y="90" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="#6E6660">👭👭👩 5 log · 1 din</text>` +
    `<g transform="translate(0,150)"><rect x="-110" y="-30" width="220" height="60" rx="30" fill="${C.emerald}"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">Booked ✓</text></g></g></g></g>` +
    `<g id="s9room" opacity="0"><rect width="${W}" height="${H}" fill="#F3E6F7"/><rect y="${FLOOR + 40}" width="${W}" height="${H - FLOOR}" fill="#CDB8DC"/><path d="M0,${FLOOR + 40} H${W}" stroke="${OL}" stroke-width="5"/>` +
    ORDER.map((k, i) => stand('s9f' + i, SQ[k].lilac, 140 + i * 200, feet(.5) + 20, .5)).join('') + boothRowSVG('s9b', 5, BX[0], BX[1], 470, FLOOR + 40) + sparks([[140, 440], [540, 430], [940, 440]], 'c19+0.6') + `</g>`,
  html: LBL('c18', 'Ek hi din <span class="hl">TRIAL</span> ✅'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  upd(t) {
    const room_ = t > T('c19') - .1; op($('s9room'), room_ ? 1 : 0); op($('s9card'), room_ ? 0 : 1);
    for (let i = 0; i < 5; i++) { boothOpen('s9b', 5, BX[0], BX[1], i, P(t, T('c19') + .1 + i * .06, .5)); life('s9f' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: i + 1 }); }
  }
});

// ================= S10 to viewers — "Squad mein sabse zyada drama kaun? 👇" + comment chips; Krupa, arms folded =================
addScene('c20', 'c23', {
  svg: LILAC_BG('s10') + stand('s10k', SQ.krupa.home, 190, feet(.74), .74) + `<g transform="translate(330,0)">${commentChipsSVG('s10c', ['Main 😂', "'Nahi aa rahi' wali 🙄", 'Dulhan 👰'])}</g>`,
  html: LBL('c20', 'Squad mein sabse zyada <span class="hl">drama</span> kaun? 👇'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1420,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6);
    [0, 1, 2].forEach(i => { const el = $(`s10c-k${i}`); const k = P(t, T('c21') + i * .5, .3, E.out); op(el, k); tf(el, 0, 620 + i * 150 + (1 - k) * 40, 1.2); });
    life('s10k', t, { mouth: t > T('c21') + .6 ? 'smirk' : 'flat', brows: 'angry', look: [.6, 0], tilt: 5, L: CLASP, R: CLASP, hL: 'fist', hR: 'fist', seed: 5 });
  }
});

// ================= S11 the sangeet stage: the five walk in slowly in lilac shades, fairy lights, guests 😍 =================
const XS = [150, 345, 540, 735, 930];
addScene('c23', 'c25', {
  svg: sangeetStageBG('s11') + ORDER.map((k, i) => `<g id="s11w${i}">${stand('s11f' + i, SQ[k].lilac, 0, 0, .6)}</g>`).join('') + guestsRowSVG(1560, 7) +
    [180, 540, 900].map((x, i) => `<g transform="translate(${x},1540)"><g data-t="c24+${(i * .2).toFixed(1)}" data-k="pop"><text text-anchor="middle" font-size="80">😍</text></g></g>`).join('') + sparks([[200, 500], [540, 450], [880, 500]], 'c23+0.5'),
  html: LBL('c23', 'Sangeet <span class="hl">ENTRY</span> 💜✨'),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1400,
  upd(t) {
    stageSway('s11', t);
    ORDER.forEach((_, i) => {
      const k = P(t, T('c23') - .3 + i * .12, 2.2, E.out), bob = -Math.abs(Math.sin(t * 4 + i)) * 8 * (1 - k);
      tf($('s11w' + i), XS[i] - (1 - k) * 760, feet(.6) + bob, 1);
      life('s11f' + i, t, { mouth: 'grin', brows: 'up', look: [k < 1 ? .4 : 0, 0], L: CLASP, R: i === 2 ? WAVE(t, T('c24')) : CLASP, hL: 'open', hR: 'open', seed: i + 1 });
    });
  }
});

// ================= S12 the bride Ananya, emotional — "Tumne sach mein kar diya?! 🥹💜" =================
addScene('c25', 'c27', {
  svg: sangeetStageBG('s12') + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".55"/>` + bust('s12a', ANANYA_L, 540, FLOOR + 330, 1.45) + floatHeartsSVG('s12h', 6, 540, 1250),
  html: LBL('c25', 'Dulhan boli… 👰') + BUB(540, 520, 'c26', 'Tumne <b>sach mein</b> kar diya?! 🥹💜'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1400,
  upd(t) {
    stageSway('s12', t);
    life('s12a', t, { pivot: 0, mouth: t > T('c26') ? talkMouth(t, true) : 'o', brows: 'up', tear: P(t, T('c25'), 1.2) * .6, blush: .5, look: [0, 0], tilt: 4, L: [150, -165], R: [150, -165], hL: 'open', hR: 'open', seed: 7 });
    for (let i = 0; i < 6; i++) { const q = (t - T('c26') - i * .25) / 2.2; const el = $(`s12h-h${i}`); op(el, q > 0 && q < 1 ? Math.min(1, q * 5, (1 - q) * 3) * .9 : 0); tf(el, (i % 2 ? 1 : -1) * (300 + i * 20), -q * 520, 1); }
  }
});

// ================= S13 the reveal: "Aur woh app?" — the phone's "? ? ?" turns into Anokhi Reet =================
addScene('c27', 'c29', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,880) scale(.85)">${phoneSVG('s13ph', 0, 0, 560, 1000, squadResultsScreen('s13a', ITEMS))}</g>` + sparks([[220, 560], [880, 520], [220, 1200], [880, 1220]], 'c28') + flash('s13fl'),
  html: LBL('c27', 'Woh <span class="hl">app</span>? 🤔', 'c28-0.05') + `<div class="title" style="top:320px;font-size:88px" data-t="c28">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1420,
  upd(t) {
    tf($('s13r'), 540, 860, 1, t * 6);
    op($('s13a-c0-on'), 1); op($('s13a-c1-on'), 1); for (let i = 0; i < 5; i++) op($(`s13a-r${i}`), 1);
    op($('s13a-real'), P(t, T('c28'), .3));
    const f = t - T('c28'); op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: the five in lilac, full-body; comment box types SQUAD; logo =================
addScene('c29', 9999, {
  svg: LILAC_BG('s14') + `<circle cx="540" cy="900" r="480" fill="url(#glow)" opacity=".6"/>` + ORDER.map((k, i) => stand('s14f' + i, SQ[k].lilac, XS[i], feet(.56) + (i % 2 ? 30 : 0), .56)).join('') +
    sparks([[200, 640], [880, 640], [540, 600]], 'c29+0.2') + `<g transform="translate(540,470)"><g data-t="c30" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c29', 'Squad ke liye <span class="hl">theme outfit</span> chahiye? 💜', 'c30-0.05', 300) + LBL('c30', 'Comment <span class="hl">SQUAD</span> 👇', '', 300) +
    `<img id="s14wm" style="position:absolute;left:430px;top:1590px;width:220px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1400,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6);
    ORDER.forEach((_, i) => life('s14f' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3 + i) * 3, L: CLASP, R: i % 2 ? CLASP : WAVE(t, T('c29') + i * .2), hL: 'open', hR: 'open', seed: i + 1 }));
    commentType('s14cb', t, T('c30') + .2, 'SQUAD', 700, 7);
  }
});

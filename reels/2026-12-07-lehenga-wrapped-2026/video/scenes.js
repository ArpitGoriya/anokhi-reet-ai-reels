// ===== Lehenga Wrapped 2026 (Khushi narrates; her red lehenga is the star, with a face on its hanger tag; female voice) =====
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at, col = C.gold) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, col)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tag = (x, y, at, txt, w = 260) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text></g></g>`;
// big slide text (pops in at `at`), centred at y
const say = (y, at, txt, fs = 72, col = '#fff', k = 'pop') => `<g transform="translate(540,${y})"><g data-t="${at}" data-k="${k}"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${fs > 150 ? 10 : 6}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g></g>`;
const rain = (id, n, emojis) => [...Array(n)].map((_, i) => `<g transform="translate(${90 + (i * 173) % 900},0)"><text id="${id}${i}" text-anchor="middle" font-size="${54 + (i % 3) * 14}">${emojis[i % emojis.length]}</text></g>`).join('');
const rainUpd = (id, n, t, t0, speed = 420) => { for (let i = 0; i < n; i++) { const el = $(`${id}${i}`); const y = 360 + (((t - t0) * speed + i * 151) % 980); op(el, t > t0 ? 1 : 0); tf(el, Math.sin(t * 2 + i) * 20, y); } };
const coins = (id, n) => [...Array(n)].map((_, i) => `<g id="${id}${i}" opacity="0">${coinSVG(90 + (i * 197) % 900, 0, 48)}</g>`).join('');

// ================= S1 hook: Khushi gasps at her phone — "Your 2026 Wrapped" =================
const wrapScreen = `<defs><linearGradient id="s1g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5FA2"/><stop offset="1" stop-color="#FF9A62"/></linearGradient></defs>` +
  `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="url(#s1g)"/><circle cx="-120" cy="-220" r="150" fill="#fff" opacity=".18"/><circle cx="150" cy="260" r="190" fill="#fff" opacity=".14"/>` +
  `<text y="-40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="74" fill="#fff">Your 2026</text><text y="60" text-anchor="middle" font-family="Inter" font-weight="900" font-size="84" fill="#fff">Wrapped 🎁</text>`;
addScene(0, 'c3', {
  svg: room('s1', { noWindow: false, winX: 860 }) + stand('s1k', KHUSHI_W, 300, feet(.8), .8) + `<defs><linearGradient id="s1hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5FA2"/><stop offset="1" stop-color="#FF9A62"/></linearGradient></defs>` +
    `<g id="s1ph"><g id="s1glow" opacity="0">${[...Array(8)].map((_, i) => `<path transform="rotate(${i * 45})" d="M0,-150 L0,-185" stroke="#FFD84D" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>` +
    `<rect x="-64" y="-116" width="128" height="232" rx="20" fill="#1E1715" stroke="${OL}" stroke-width="5"/><rect x="-54" y="-104" width="108" height="208" rx="12" fill="url(#s1hg)"/>` +
    `<rect x="-18" y="-100" width="36" height="8" rx="4" fill="#1E1715"/><text y="0" text-anchor="middle" font-size="58">🎁</text><text y="58" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">2026</text></g>` +
    `<g transform="translate(815,800) scale(.5)"><g data-t="c1+0.3" data-k="pop">${phoneSVG('s1big', 0, 0, 560, 1000, wrapScreen)}</g></g>` + sparks([[600, 560], [950, 600]], 'c1+0.5'),
  html: `<div class="title" style="top:330px;font-size:58px;color:#E2384D" data-t="c2">Mere <span class="hl">LEHENGE</span> ka<br>Wrapped 2026 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330,
  upd(t) {
    const K = life('s1k', t, { mouth: t > T('c2') ? 'grin' : 'o', brows: 'up', look: [.7, 0], L: [9, -14], R: [150, -70], seed: 2 });
    const p = toScene('s1k', K.hr); tf($('s1ph'), p[0] + 40, p[1] - 70, .9, -8); const g = t - T('c1') - .1; op($('s1glow'), g > 0 && g < 1.2 ? (Math.sin(g * 12) > 0 ? 1 : .3) : 0);
  }
});

// ================= S2 the almari opens: the red lehenga, worn once, then put on rent =================
const alm2 = almirahSVG('a2', 720, FLOOR + 62, 1.15).replace('<g id="a2-inside"></g>', `<g id="a2-inside"><g transform="translate(-20,-330)">${faceTagLehengaSVG('s2l', .78)}</g></g>`);
addScene('c3', 'c5', {
  svg: room('s2') + alm2 + stand('s2k', KHUSHI_W, 260, feet(.78), .78) + sparks([[560, 600], [880, 520], [860, 860]], 'c3+0.9') +
    tag(540, 420, 'c4', '1 baar pehna → Rent pe daala ✅', 620),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const k = P(t, T('c3') + .2, .8, E.io);
    tf($('a2-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('a2-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    life('s2k', t, { speak: true, mouth: 'talk', brows: 'up', look: [.7, 0], L: [9, -14], R: [150, -60], hR: 'point', seed: 2 });
    laaliMood('s2l', t, k > .9 ? 'star' : 'happy', { look: [-.5, 0] });
  }
});

// ================= S3–S9 the stat slides =================
addScene('c5', 'c6', {
  svg: wrappedBG('s3', '#FF5FA2', '#FF9A62', '#FFD1E6') + say(600, 'c5', 'Is saal mere', 70) + say(720, 'c5+0.3', 'LEHENGE ne', 110, '#FFE14D') + say(840, 'c5+0.6', 'kya kiya? 👀', 80) +
    `<g transform="translate(540,${1020 + 98 * .55})">${faceTagLehengaSVG('s3l', .55)}</g>`,
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s3', t); wrappedBars('s3', 1); laaliMood('s3l', t, 'happy', { sway: 4 }); }
});
addScene('c6', 'c7', {
  svg: wrappedBG('s4', '#FF8A3D', '#FFC23D', '#FFF1C2') + say(500, 'c6', 'Total bookings 🔔', 76) + say(1010, 'c6+0.4', '7', 560, '#fff', 'pop') +
    [[200, 700], [880, 760], [230, 1080], [860, 1120]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c6+${(.6 + i * .15).toFixed(2)}" data-k="pop" data-bob="8"><text text-anchor="middle" font-size="80">🔔</text></g></g>`).join(''),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s4', t); wrappedBars('s4', 2); }
});
addScene('c7', 'c9', {
  svg: wrappedBG('s5', '#7A3BD8', '#D04BB8', '#E9D2FF') + say(500, 'c7', 'Top occasion:', 66) + say(660, 'c8', 'SANGEET 💃', 124, '#FFE14D') +
    `<g id="s5d" transform="translate(540,${880 + 98 * .7})">${faceTagLehengaSVG('s5l', .7)}</g>` + sparks([[260, 900], [820, 900]], 'c8+0.2', '#FFE14D'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s5', t); wrappedBars('s5', 3); tf($('s5d'), 540 + Math.sin(t * 6) * 30, 880 + 98 * .7 - Math.abs(Math.sin(t * 6)) * 24, 1, Math.sin(t * 6) * 10); laaliMood('s5l', t, t > T('c8') ? 'star' : 'happy', {}); }
});
addScene('c9', 'c11', {
  svg: wrappedBG('s6', '#FF4F8B', '#FF9FB8', '#FFE0EA') + say(500, 'c9', 'Longest booking', 66) + say(800, 'c10', '3 din 📅', 210, '#fff') + say(960, 'c10+0.7', 'Poori shaadi 💍', 78, '#FFE14D'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s6', t); wrappedBars('s6', 4); }
});
addScene('c11', 'c13', {
  svg: wrappedBG('s7', '#FF7A3D', '#FF4F6E', '#FFD6C2') + rain('s7h', 14, ['❤️', '😍', '💖']) + say(500, 'c11', 'Compliments', 84) + say(880, 'c11+0.4', '∞ 😍', 300, '#fff') + say(1040, 'c12', 'Ginna chhod diya 🙈', 66, '#FFE14D'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s7', t); wrappedBars('s7', 5); rainUpd('s7h', 14, t, T('c11') + .3); }
});
addScene('c13', 'c16', {
  svg: wrappedBG('s8', '#E8A10E', '#F7D35A', '#FFF6C8') + coins('s8c', 10) + say(500, 'c13', 'Kamaai 💰', 90, '#5A3A00') + say(720, 'c14', 'PAISA WASOOL ✅', 104, '#fff') + say(880, 'c15', '+ bonus 💰', 100, '#fff'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s8', t); wrappedBars('s8', 6); for (let i = 0; i < 10; i++) { const el = $(`s8c${i}`), y = 360 + (((t - T('c14')) * 380 + i * 137) % 900); op(el, t > T('c14') ? 1 : 0); tf(el, 0, y, 1, t * 60 + i * 30); } }
});
addScene('c16', 'c18', {
  svg: wrappedBG('s9', '#FFFFFF', '#FFEADB', '#FFC7D6') + say(470, 'c16', 'Maine pehna:', 70, '#E2384D') + say(610, 'c17', 'sirf 1 baar 😂', 110, '#E2384D') +
    stand('s9k', KHUSHI_W, 540, feet(.62), .62),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s9', t); wrappedBars('s9', 6); life('s9k', t, { mouth: t > T('c17') ? 'grin' : 'flat', brows: 'up', look: [0, 0], L: t > T('c17') ? [120, -110] : [9, -14], hL: 'open', R: t > T('c17') ? [120, -110] : [9, -14], hR: 'open', y: t > T('c17') ? -Math.abs(Math.sin(t * 10)) * 8 : 0, tilt: t > T('c17') ? Math.sin(t * 9) * 4 : 0, seed: 2 }); }
});

// ================= S10 question to the viewer =================
addScene('c18', 'c20', {
  svg: room('s10', { noWindow: false, winX: 860 }) + stand('s10k', KHUSHI_W, 540, feet(.78), .78),
  html: pillH(540, 300, 'c18', 'Aapki almari ka <span class="hl">Wrapped</span>? 👇', 'maroon') +
    bub(190, 600, 300, 'c18+0.6', '', '0 bookings 😭') + bub(870, 720, 360, 'c18+1.1', '', 'Abhi list karungi 💪') + bub(190, 860, 320, 'c19', '', 'Almari full hai 🙈') +
    pillH(540, 1110, 'c19', 'Comment mein batao 👇', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { life('s10k', t, { speak: true, mouth: 'talk', brows: 'up', look: [0, 0], L: [120, -60], hL: 'open', R: [120, -60], hR: 'open', seed: 2 }); }
});

// ================= S11 back on the hanger, in sunglasses: "Agle saal aur shaadiyan 🔥" =================
addScene('c20', 'c21', {
  svg: wrappedBG('s11', '#3B2A8A', '#C04BD8', '#E9D2FF', false) + `<path d="M260,520 H820" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M260,520 H820" stroke="${C.goldTan}" stroke-width="8" stroke-linecap="round"/>` +
    `<g transform="translate(520,${520 + 98 * 1.2})">${faceTagLehengaSVG('s11l', 1.2)}</g>` + sparks([[220, 700], [860, 640], [840, 1000]], 'c20+0.3', '#FFE14D'),
  html: pillH(540, 300, 'c20', 'Agle saal aur <span class="hl">SHAADIYAN</span> 🔥', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { wrappedUpd('s11', t); laaliMood('s11l', t, 'cool', { sway: 3 }); }
});

// ================= S12 CTA: Apne outfits rent pe dene hain? Comment RENT =================
addScene('c21', 'c22e+0.3', {
  svg: room('s12', { noWindow: false, winX: 860 }) + rosettes('s12r', 540, 760, .12, C.goldTan) + stand('s12k', KHUSHI_W, 300, feet(.74), .74) + garmentStandSVG(790, 620) +
    `<g transform="translate(790,${620 + 98 * .85})">${faceTagLehengaSVG('s12l', .85)}</g>` +
    `<g transform="translate(540,460)"><g data-t="c22" data-k="pop">${commentBoxSVG('s12c', 720)}</g></g>`,
  html: pillH(540, 300, 'c21', 'Apne outfits <span class="hl">rent</span> pe dene hain? 👗', 'maroon', 'c22-0.1') + pillH(540, 300, 'c22', 'Comment karo <span class="hl">RENT</span> 👇', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 6);
    life('s12k', t, { speak: true, mouth: 'grin', brows: 'up', look: [.4, 0], L: [9, -14], R: [150, -60], hR: 'point', seed: 2 });
    laaliMood('s12l', t, t > T('c22') ? 'star' : 'happy', { look: [-.5, 0], sway: 2 });
    commentType('s12c', t, T('c22') + .4, 'RENT', 720, 8);
  }
});

// ================= follow card =================
addScene('c22e+0.3', 9999, {
  svg: room('s13', { noWindow: false, winX: 860 }) + rosettes('s13r', 540, 780, .1, '#D9B98A') + stand('s13k', KHUSHI_W, 330, feet(.72), .72) + garmentStandSVG(780, 640) +
    `<g transform="translate(780,${640 + 98 * .85})">${faceTagLehengaSVG('s13l', .85)}</g>`,
  html: `<div class="follow" style="left:540px;top:430px" data-t="c22e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) { tf($('s13r'), 540, 780, 1, t * 5); life('s13k', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 2 }); laaliMood('s13l', t, 'cool', { sway: 2 }); }
});

// ===== Mera Wedding Season Wrapped 2026 (Pooja narrates: 7 shaadiyan, 7 looks, 0 repeat; female voice) =====
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at, col = C.gold) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, col)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const say = (y, at, txt, fs = 72, col = '#fff') => `<g transform="translate(540,${y})"><g data-t="${at}" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${fs > 150 ? 10 : 6}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g></g>`;
const rain = (id, n, emojis) => [...Array(n)].map((_, i) => `<g transform="translate(${90 + (i * 173) % 900},0)"><text id="${id}${i}" text-anchor="middle" font-size="${54 + (i % 3) * 14}">${emojis[i % emojis.length]}</text></g>`).join('');
const rainUpd = (id, n, t, t0, speed = 420) => { for (let i = 0; i < n; i++) { const el = $(`${id}${i}`); const y = 360 + (((t - t0) * speed + i * 151) % 980); op(el, t > t0 ? 1 : 0); tf(el, Math.sin(t * 2 + i) * 20, y); } };
// pop a list of ids in one after another from t0
const popIn = (id, n, t, t0, gap = .18) => { for (let k = 0; k < n; k++) { const p = pop(t, t0 + k * gap); const el = $(`${id}-i${k}`); tf(el, 0, 0, p.s); op(el, p.o); } };
const LOOKS7 = [['engagement', 'Engagement', '#FFE3EC'], ['haldi', 'Haldi', '#FFF1C2'], ['mehendi', 'Mehendi', '#DDF2E3'], ['sangeet', 'Sangeet', '#EDE4FA'], ['garba', 'Garba', '#FFE2CC'], ['shaadi', 'Shaadi', '#FFDCDC'], ['reception', 'Reception', '#D8F0F0']];
const lookCols = LOOKS7.map(([k]) => [POOJA_W[k].top, POOJA_W[k].topD]);

// ================= S1 hook: Pooja gasps at her phone — "7 shaadi… 0 REPEAT" =================
const wsScreen = `<defs><linearGradient id="s1g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9B5DE5"/><stop offset="1" stop-color="#FF5FA2"/></linearGradient></defs>` +
  `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="url(#s1g)"/><circle cx="-120" cy="-220" r="150" fill="#fff" opacity=".18"/><circle cx="150" cy="260" r="190" fill="#fff" opacity=".14"/>` +
  `<text y="-90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="60" fill="#fff">Your Wedding</text><text y="0" text-anchor="middle" font-family="Inter" font-weight="900" font-size="60" fill="#fff">Season</text><text y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="74" fill="#fff">Wrapped 🎁</text>`;
addScene(0, 'c3', {
  svg: room('s1', { noWindow: false, winX: 860 }) + stand('s1k', POOJA_W.coord, 300, feet(.8), .8) + `<defs><linearGradient id="s1hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9B5DE5"/><stop offset="1" stop-color="#FF5FA2"/></linearGradient></defs>` +
    `<g id="s1ph"><g id="s1glow" opacity="0">${[...Array(8)].map((_, i) => `<path transform="rotate(${i * 45})" d="M0,-150 L0,-185" stroke="#FFD84D" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>` +
    `<rect x="-64" y="-116" width="128" height="232" rx="20" fill="#1E1715" stroke="${OL}" stroke-width="5"/><rect x="-54" y="-104" width="108" height="208" rx="12" fill="url(#s1hg)"/>` +
    `<rect x="-18" y="-100" width="36" height="8" rx="4" fill="#1E1715"/><text y="0" text-anchor="middle" font-size="58">🎁</text><text y="58" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">2026</text></g>` +
    `<g transform="translate(815,820) scale(.5)"><g data-t="c1+0.3" data-k="pop">${phoneSVG('s1big', 0, 0, 560, 1000, wsScreen)}</g></g>` + sparks([[600, 580], [960, 600]], 'c1+0.5'),
  html: `<div class="title" style="top:380px;font-size:76px" data-t="c2">7 shaadi… <span class="g">0 REPEAT</span> 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330,
  upd(t) {
    const K = life('s1k', t, { mouth: t > T('c2') ? 'grin' : 'o', brows: 'up', look: [.7, 0], L: [9, -14], R: [150, -70], seed: 6 });
    const p = toScene('s1k', K.hr); tf($('s1ph'), p[0] + 40, p[1] - 70, .9, -8); const g = t - T('c1') - .1; op($('s1glow'), g > 0 && g < 1.2 ? (Math.sin(g * 12) > 0 ? 1 : .3) : 0);
  }
});

// ================= S2–S8 the stat slides =================
addScene('c3', 'c4', {
  svg: wrappedBG('s2', '#FF5FA2', '#FF9A62', '#FFD1E6') + say(640, 'c3', 'Mera', 80) + say(780, 'c3+0.2', 'WEDDING SEASON', 92, '#FFE14D') + say(900, 'c3+0.4', 'Wrapped 2026 ✨', 84) + sparks([[200, 520], [880, 560], [860, 1040], [220, 1080]], 'c3+0.5', '#FFE14D'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s2', t); wrappedBars('s2', 1); }
});
const EVENTS = [['💍', 'Engagement'], ['💛', 'Haldi'], ['🌿', 'Mehendi'], ['🎶', 'Sangeet'], ['💃', 'Garba'], ['🔥', 'Shaadi'], ['🥂', 'Reception']];
addScene('c4', 'c5', {
  svg: wrappedBG('s3', '#7A3BD8', '#D04BB8', '#E9D2FF') + say(470, 'c4', 'Shaadiyan attend ki 💃', 66) + say(750, 'c4+0.2', '7', 360, '#FFE14D') +
    `<g transform="translate(540,1010) scale(.8)">${eventIconsSVG('s3e', EVENTS, 4, 230)}</g>`,
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s3', t); wrappedBars('s3', 2); popIn('s3e', 7, t, T('c4') + .4, .2); }
});
addScene('c5', 'c7', {
  svg: wrappedBG('s4', '#FF8A3D', '#FFC23D', '#FFF1C2') + say(520, 'c5', 'Alag looks: 7 👗', 84) + say(700, 'c6', 'Repeat: 0 🙅‍♀️', 104, '#fff') +
    `<g transform="translate(540,900)">${thumbRowSVG('s4t', lookCols, 118)}</g>`,
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s4', t); wrappedBars('s4', 3); popIn('s4t', 7, t, T('c5') + .2, .15); for (let k = 0; k < 7; k++) op($(`s4t-t${k}`), t > T('c6') + .2 + k * .08 ? 1 : 0); }
});
addScene('c7', 'c9', {
  svg: wrappedBG('s5', '#B9A3DC', '#7A5BC4', '#F3ECFF') + say(470, 'c7', 'Top look:', 70) + say(610, 'c8', 'SANGEET 💜', 120, '#FFE14D') +
    stand('s5k', POOJA_W.sangeet, 540, feet(.62), .62) + sparks([[300, 760], [790, 740], [260, 1080], [830, 1060]], 'c8+0.2', '#FFE14D'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s5', t); wrappedBars('s5', 4); life('s5k', t, { mouth: 'smile', brows: 'up', tilt: t > T('c8') ? 5 : 0, L: [40, -130], hL: 'open', R: [9, -14], seed: 6, y: hop(t, T('c8'), 16) }); }
});
addScene('c9', 'c11', {
  svg: wrappedBG('s6', '#FF4F8B', '#FF9FB8', '#FFE0EA') + rain('s6h', 14, ['❤️', '😍', '💖']) + say(520, 'c9', 'Compliments', 88) + say(880, 'c9+0.3', '∞ 😍', 300, '#fff') + say(1040, 'c10', 'Ginna chhod diya 🙈', 66, '#FFE14D'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s6', t); wrappedBars('s6', 5); rainUpd('s6h', 14, t, T('c9') + .2); }
});
addScene('c11', 'c13', {
  svg: wrappedBG('s7', '#D7263D', '#8E1B3A', '#FFC2CC') + say(560, 'c11', 'Kharidti toh:', 80) + say(780, 'c12', 'Budget ka BAND 😱', 96, '#FFE14D') +
    `<g id="s7x" opacity="0">${crossSVG(150)}</g>`,
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s7', t); wrappedBars('s7', 6); const p = pop(t, T('c12') + .8); tf($('s7x'), 540, 750, p.s); op($('s7x'), p.o); }
});
addScene('c13', 'c15', {
  svg: wrappedBG('s8', '#2FA36B', '#7BD389', '#E3F7E9') + say(560, 'c13', 'Rent pe:', 84) + say(780, 'c14', 'Budget KHUSH 😌', 104, '#FFE14D') + say(920, 'c14+0.9', 'aur main bhi 😄', 70) +
    sparks([[210, 660], [880, 640], [240, 1060], [850, 1080]], 'c14+0.2', '#FFE14D'),
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) { wrappedUpd('s8', t); wrappedBars('s8', 6); }
});

// ================= S9 the almari: poori ki poori khaali =================
const alm9 = almirahSVG('a9', 720, FLOOR + 62, 1.15).replace('<g id="a9-inside"></g>', `<g id="a9-inside">${emptyAlmirahInside('a9e', 6)}</g>`);
addScene('c15', 'c17', {
  svg: room('s9', { noWindow: false, winX: 80 }) + alm9 + stand('s9k', POOJA_W.coord, 260, feet(.78), .78) + sparks([[560, 620], [900, 520], [880, 900]], 'c16+0.2'),
  html: pillH(540, 300, 'c15', 'Almari mein <span class="hl">jagah</span>? 🤔', '', 'c16-0.05') + pillH(540, 300, 'c16', '<span class="hl">POORI KHAALI</span> 😂', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const k = P(t, T('c15') + .3, .8, E.io);
    tf($('a9-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('a9-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    swingHangers('a9e', t, 6, 8);
    const lol = t > T('c16');
    life('s9k', t, { speak: true, mouth: lol ? 'grin' : 'talk', brows: 'up', look: [.7, 0], L: lol ? [120, -110] : [9, -14], hL: 'open', R: [150, -60], hR: lol ? 'open' : 'point', y: lol ? -Math.abs(Math.sin(t * 10)) * 8 : 0, seed: 6 });
  }
});

// ================= S10 question to the viewer =================
addScene('c17', 'c19', {
  svg: room('s10', { noWindow: false, winX: 860 }) + stand('s10k', POOJA_W.coord, 540, feet(.78), .78),
  html: pillH(540, 300, 'c17', 'Aapka season <span class="hl">Wrapped</span>? 👇', 'maroon') +
    bub(190, 560, 300, 'c17+0.5', '', 'Sab repeat 😭') + bub(870, 680, 360, 'c17+1.0', '', '3 shaadi, 1 outfit 🙈') + bub(190, 820, 320, 'c18-0.3', '', 'Agli baar rent 💪') +
    pillH(540, 1110, 'c18', 'Comment mein batao 👇', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { life('s10k', t, { speak: true, mouth: 'talk', brows: 'up', look: [0, 0], L: [120, -60], hL: 'open', R: [120, -60], hR: 'open', seed: 6 }); }
});

// ================= S11 fast collage of all 7 looks =================
const FR = LOOKS7.map(([k, label, bg], i) => { const top = i < 4, x = top ? 165 + i * 250 : 290 + (i - 4) * 250, y = top ? 560 : 885; return { k, label, bg, x, y }; });
addScene('c19', 'c21', {
  svg: wrappedBG('s11', '#FF5FA2', '#9B5DE5', '#FFE0EA', false) +
    FR.map((f, i) => `<g id="s11f${i}" transform="translate(${f.x},${f.y})">${lookFrameSVG(f.label, 220, 300, f.bg)}</g>`).join('') +
    FR.map((f, i) => `<g id="s11p${i}">${stand('s11k' + i, POOJA_W[f.k], f.x, f.y - 2, .26)}</g>`).join(''),
  html: `<div class="title" style="top:1160px;font-size:58px" data-t="c20">7 shaadi · 7 looks ·<br><span class="g">Anokhi Reet</span> 📲</div>`,
  noWm: true, capY: 1330, tin: .15, trans: 'fade',
  upd(t) {
    wrappedUpd('s11', t);
    FR.forEach((f, i) => { const p = pop(t, T('c19') + i * .22); const r = (i % 2 ? 4 : -4); [`s11f${i}`, `s11p${i}`].forEach(id => { tf($(id), 0, 0, 1); op($(id), p.o); });
      $(`s11f${i}`).setAttribute('transform', `translate(${f.x},${f.y}) rotate(${r}) scale(${p.s})`);
      life('s11k' + i, t, { mouth: 'smile', brows: 'up', L: [9, -14], R: [9, -14], seed: i }); });
  }
});

// ================= S12 CTA: Har shaadi mein naya look? Comment OUTFIT =================
addScene('c21', 'c22e+0.3', {
  svg: room('s12', { noWindow: false, winX: 860 }) + rosettes('s12r', 540, 760, .12, C.goldTan) + stand('s12k', POOJA_W.coord, 300, feet(.74), .74) + garmentStandSVG(790, 640) +
    `<g transform="translate(790,${640 + 98 * .85})">${lehengaHangerSVG('s12l', { c: '#B9A3DC', d: '#9A82C4', b: C.gold, pattern: 'border', pc: '#E8C25E', dupatta: '#E6DAF5' }, .85)}</g>` +
    `<g transform="translate(540,470)"><g data-t="c22" data-k="pop">${commentBoxSVG('s12c', 720)}</g></g>`,
  html: pillH(540, 300, 'c21', 'Har shaadi mein <span class="hl">naya look</span>? 👗', 'maroon', 'c22-0.1') + pillH(540, 300, 'c22', 'Comment karo <span class="hl">OUTFIT</span> 👇', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 6);
    life('s12k', t, { speak: true, mouth: 'grin', brows: 'up', look: [.4, 0], L: [9, -14], R: [150, -60], hR: 'point', seed: 6 });
    commentType('s12c', t, T('c22') + .3, 'OUTFIT', 720, 9);
  }
});

// ================= follow card =================
addScene('c22e+0.3', 9999, {
  svg: room('s13', { noWindow: false, winX: 860 }) + rosettes('s13r', 540, 780, .1, '#D9B98A') + stand('s13k', POOJA_W.coord, 330, feet(.72), .72) + garmentStandSVG(780, 660) + `<g transform="translate(780,${660 + 98 * .85})">${lehengaHangerSVG('s13l', { c: '#B9A3DC', d: '#9A82C4', b: C.gold, pattern: 'border', pc: '#E8C25E', dupatta: '#E6DAF5' }, .85)}</g>`,
  html: `<div class="follow" style="left:540px;top:430px" data-t="c22e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) { tf($('s13r'), 540, 780, 1, t * 5); life('s13k', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 6 }); }
});

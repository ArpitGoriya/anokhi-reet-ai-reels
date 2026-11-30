// ===== Har story mein wahi outfit (pastel + Instagram-style story frames; female voice) =====
// Open loops: "end mein jo hua" and "asli twist"; Diya says the app name mid-reel (teammate's script).
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36, extra = '') => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;${extra}" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const banner = (id, x, y, at, txt, fill = '#C0262D', col = '#fff', w = 940, rot = -3, out = '', fs = 50) => `<g transform="translate(${x},${y}) rotate(${rot})"><g id="${id}" data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>` +
  `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="8" fill="${fill}" stroke="${OL}" stroke-width="6"/>` +
  `<text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${col === '#fff' ? 8 : 0}" paint-order="stroke">${txt}</text></g></g>`;
const pastel = (c1 = '#FDE7F0', c2 = '#E9E0FA') => `<defs><linearGradient id="pst${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#pst${c1.slice(1)})"/>`;
const mini = (look, sc = .3, dy = 0) => `<g transform="translate(0,${-372 * sc + 90 + dy}) scale(${sc})">${person('', look)}</g>`;
const MP = MANSI.pink;

// ================= S1 hook: a phone with 5 story circles, Mansi in the same pink lehenga in each — "5 SHAADI · 5 STORIES · 1 LEHENGA" =================
const HANDLES = ['riya', 'sneha', 'kinjal', 'pooja', 'nidhi'];
addScene(0, 'c5', {
  svg: pastel() + `<g transform="translate(540,860) scale(.85)"><rect x="-430" y="-560" width="860" height="1120" rx="60" fill="#fff" stroke="${OL}" stroke-width="8"/>` +
    HANDLES.map((h, i) => `<g data-t="${(0.2 + i * .25).toFixed(2)}" data-k="pop">${storyRingSVG('s1r' + i, -320 + i * 160, -420, 66, mini(MP, .2, 30))}<text x="${-320 + i * 160}" y="-326" text-anchor="middle" font-family="Inter" font-weight="700" font-size="22" fill="${C.text}">${h}</text></g>`).join('') +
    `<g data-t="c2" data-k="pop">${stand('s1m', MP, 0, 40, .62)}</g></g>` +
    banner('s1b', 540, 300, 'c2+0.4', '5 SHAADI · 5 STORIES · 1 LEHENGA 😭'),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1400,
  upd(t) { life('s1m', t, { mouth: t > T('c3') ? 'worry' : 'smile', brows: t > T('c3') ? 'worry' : 'up', look: [0, 0], sweat: t > T('c4') ? .6 : 0, R: [9, -14], L: [9, -14], seed: 1 }); }
});

// ================= S2 "Bestie ko tag karoge 😄" =================
addScene('c5', 'c7', {
  svg: pastel() + stand('s2m', MP, 540, feet(.84), .84) + sparks([[300, 500], [780, 520]], 'c5'),
  html: pillH(540, 340, 'c5', '<span class="hl">Bestie ko tag</span> karoge 😄', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) { life('s2m', t, { speak: true, brows: 'up', look: [0, 0], blush: .6, R: [100, -170], hR: 'point', L: THINK, hL: 'open', seed: 1 }); }
});

// ================= S3 three stories: @riya · @sneha · @kinjal — the same pink lehenga =================
// the friend who posted each story stands with Mansi (teammate, 2026-11-30): Riya, Sneha, Kinjal
const SFR = [{ hairStyle: 'long', top: '#2F7F7A', topD: '#22605C', pallu: '#A6D3B0', border: C.gold, embroidery: true, earrings: true, skin: '#C98B62', skin2: '#B9784F', skirt: { c: '#2F7F7A', d: '#22605C', b: C.gold, w: 205 } },
  { hairStyle: 'bun', top: '#F2C14E', topD: '#D9A52E', pallu: '#F2C14E', border: C.red, earrings: true, skin: '#D9A07A', skin2: '#C48A66', drape: { c: '#F2C14E', b: C.red }, skirt: { c: '#F2C14E', d: '#D9A52E', b: C.red, w: 150 } },
  { hairStyle: 'pony', top: '#7A4FA0', topD: '#5D3A7E', pallu: '#F49AB8', border: C.gold, earrings: true, skin: '#B97A55', skin2: '#A0663F', pants: { c: '#F49AB8', d: '#D9779A', flare: true, print: C.gold, hem: 130 } }];
const ST3 = [['riya', '#F7B267', 'Story 1', 'c7', 'c9'], ['sneha', '#8FD3E8', 'Phir wahi 🙄', 'c9', 'c11'], ['kinjal', '#B8E08F', 'PHIR SE?! 😭', 'c11', 'c13']];
addScene('c7', 'c13', {
  svg: pastel('#FDF1E6', '#FDE7F0') + ST3.map(([h, bg, , a], i) => `<g id="s3f${i}" opacity="0" transform="translate(540,900) scale(.84) rotate(${[-2, 2, -1][i]})">` +
      storyFrameSVG('s3s' + i, h, 5, i, bg, `<circle cx="0" cy="-60" r="280" fill="#fff" opacity=".35"/>` + stand('s3f' + i + 'x', SFR[i], 140, 400 - 372 * .74, .74) + stand('s3m' + i, MP, -130, 400 - 372 * .74, .74)) + `</g>`).join(''),
  html: ST3.map(([, , lab, a, b], i) => `<div class="pill maroon big" style="left:540px;top:350px" data-t="${a}+0.3" data-out="${b}-0.05">${lab}</div>`).join(''),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1420,
  upd(t) {
    let cur = 0; ST3.forEach(([, , , a], i) => { if (t >= T(a)) cur = i; });
    ST3.forEach(([, , , a, b], i) => { op($('s3f' + i), i === cur ? 1 : 0); storyProgress('s3s' + i, (t - T(a)) / (T(b) - T(a)), 5);
      life('s3m' + i, t, { mouth: i === 2 ? 'worry' : 'smile', brows: i === 2 ? 'worry' : 'up', look: [.3, 0], tilt: 4, R: [70, -40], hR: 'open', L: i === 0 ? [150, -30] : [9, -14], hL: 'two', seed: 1 });
      life('s3f' + i + 'x', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], tilt: -5, L: [70, -40], hL: 'open', R: [150, -30], hR: ['two', 'thumb', 'open'][i], seed: i + 3 }); });
  }
});

// ================= S4 the DM: "Ye wahi hai na? 😂" — Mansi facepalms =================
addScene('c13', 'c15', {
  svg: pastel() + `<g transform="translate(540,640)"><rect x="-420" y="-260" width="840" height="520" rx="40" fill="#fff" stroke="${OL}" stroke-width="6"/>` +
    `<circle cx="-340" cy="-190" r="34" fill="#8FD3E8" stroke="${OL}" stroke-width="3"/><text x="-290" y="-180" font-family="Inter" font-weight="800" font-size="32" fill="${C.text}">@dost</text>` +
    `<g data-t="c14" data-k="pop"><rect x="-360" y="-90" width="560" height="110" rx="40" fill="#EFEFF4"/><text x="-330" y="-20" font-family="Inter" font-weight="700" font-size="40" fill="${C.text}">Ye wahi hai na? 😂</text></g>` +
    `<g transform="translate(-200,120)"><g data-t="c14+0.4" data-k="pop">${mini(MP, .22, -40)}</g></g></g>` + bust('s4m', MP, 540, 1960, 1.05),
  html: pillH(540, 300, 'c13', '📩 DM', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1260,
  upd(t) { life('s4m', t, { pivot: 0, mouth: t > T('c14') ? 'worry' : 'o', brows: 'worry', closed: t > T('c14') + .3, look: [0, 0], R: t > T('c14') + .2 ? [-10, -150] : [9, -14], hR: 'open', seed: 1 }); }
});

// ================= S5 ask: "Is season kitni shaadiyan? 🔢" — number bubbles =================
const NUMS = [['3 😅', 220, 720, 'c16'], ['5 🙈', 860, 680, 'c16+0.4'], ['8 😭', 230, 980, 'c17'], ['12 🤯', 850, 940, 'c17+0.4']];
addScene('c15', 'c18', {
  svg: pastel() + bust('s5m', MP, 560, 1960, 1.15),
  html: `<div class="pill maroon" style="left:540px;top:380px;font-size:44px" data-t="c15">Is season <span class="hl">kitni shaadiyan?</span> 🔢</div>` +
    NUMS.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:48px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.05], fy: 1100, capY: 1180,
  upd(t) { life('s5m', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], R: t > T('c17') ? [100, -170] : [9, -14], hR: 'point', tilt: Math.sin(t * 3) * 3, seed: 1 }); }
});

// ================= S6 "Lekin asli twist abhi baaki hai" =================
addScene('c18', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s6r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c18+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c18">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 860, 1, t * 8); }
});

// ================= S7 Diya's stories: MEHENDI green sharara → SANGEET sequin gown → SHAADI maroon lehenga; Mansi's eyes widen =================
const DST = [[DIYA.mehendi, '#BFE3C4', 'MEHENDI 💚', 'c20', 'c23'], [DIYA.sangeet, '#E3E7EC', 'SANGEET ✨', 'c23', 'c24'], [DIYA.shaadi, '#F7B7B7', 'SHAADI ❤️', 'c24', 'c25']];
addScene('c20', 'c25', {
  svg: pastel('#FFF3E0', '#FDE7F0') + DST.map(([look, bg], i) => `<g id="s7f${i}" opacity="0" transform="translate(540,860) scale(.8)">` +
      storyFrameSVG('s7s' + i, 'diya', 3, i, bg, `<circle cx="0" cy="-60" r="260" fill="#fff" opacity=".4"/>` + stand('s7d' + i, look, 0, 380 - 372 * .9, .9)) + `</g>`).join('') +
    bust('s7m', MANSI.home, 900, 1960, .8) + sparks([[300, 420], [780, 420]], 'c22'),
  html: DST.map(([, , lab, a, b], i) => `<div class="pill maroon big" style="left:540px;top:350px" data-t="${a}+0.2" data-out="${b}-0.05">${lab}</div>`).join(''),
  noWm: true, cam: [1, 1.02], fy: 800, capY: 1400,
  upd(t) {
    let cur = 0; DST.forEach(([, , , a], i) => { if (t >= T(a)) cur = i; });
    DST.forEach(([, , , a, b], i) => { op($('s7f' + i), i === cur ? 1 : 0); storyProgress('s7s' + i, (t - T(a)) / (T(b) - T(a)), 3);
      life('s7d' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 5) * 4, R: [150, 40], hR: 'open', L: i === 1 ? [150, 40] : [9, -14], hL: 'open', seed: i + 2 }); });
    life('s7m', t, { pivot: 0, mouth: t > T('c21') ? 'shock' : 'o', brows: 'up', look: [-.7, -.6], seed: 1 });
  }
});

// ================= S8 the chat: Mansi "Itne outfits kahan se?! 😳" — Diya "Sab rent pe… Anokhi Reet se 😉" =================
addScene('c25', 'c30', {
  svg: pastel() + bust('s8m', MANSI.home, 250, 1960, 1) + bust('s8d', DIYA.home, 830, 1960, 1),
  html: bub(360, 520, 560, 'c26', '', '<b>Mansi:</b> "<span class="hl">Itne outfits</span> kahan se?!" 😳', 40, 'text-align:left') +
    bub(700, 800, 600, 'c28', '', '<b>Diya:</b> "Sab rent pe… <span class="hl">Anokhi Reet</span> se" 😉', 40, 'text-align:left;background:#E9F7EF'),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1180,
  upd(t) {
    life('s8m', t, { pivot: 0, mouth: t > T('c26') && t < T('c27') ? talkMouth(t, true) : (t > T('c28') ? 'o' : 'flat'), brows: 'up', look: [.7, 0], seed: 1 });
    life('s8d', t, { pivot: 0, mouth: t > T('c28') ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.7, 0], wink: t > T('c29') + .3 && t < T('c29') + .8, seed: 2 });
  }
});

// ================= S9 Mansi's new story in a lavender lehenga — replies flood in, "Replies: 47" =================
const REPL = [['😍😍', 860, 560, 'c32'], ['Kahan se liya?!', 230, 700, 'c32+0.4'], ['Gorgeous! 💜', 860, 860, 'c32+0.8'], ['Ufff 🔥', 220, 1000, 'c32+1.2'], ['Lehenga 😍', 800, 1080, 'c32+1.6']];
addScene('c30', 'c33', {
  svg: pastel('#F1ECFB', '#FDE7F0') + `<g transform="translate(540,880) scale(.82)">` + storyFrameSVG('s9s', 'mansi', 1, 0, '#D9C6F0', `<circle cx="0" cy="-60" r="260" fill="#fff" opacity=".45"/>` + stand('s9m', MANSI.lavender, 0, 380 - 372 * .9, .9)) + `</g>` +
    sparks([[300, 500], [780, 480], [540, 400]], 'c31+0.3'),
  html: REPL.map(([txt, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:36px;padding:12px 24px;white-space:nowrap" data-t="${at}">💬 ${txt}</div>`).join('') +
    `<div class="pill green" style="left:540px;top:350px" data-t="c32"><span id="s9n">Replies: 0</span> 💌</div>`,
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) {
    storyProgress('s9s', (t - T('c30')) / 3, 1);
    life('s9m', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: 4, blush: .5, R: [150, 40], hR: 'open', L: [9, -14], seed: 1 });
    $('s9n').textContent = 'Replies: ' + Math.round(47 * clamp((t - T('c32')) / 2));
  }
});

// ================= S10 "Shaadi alag · Story alag · LOOK alag 😎" =================
const LOOKS3 = [[MANSI.lavender, '#D9C6F0'], [DIYA.sangeet, '#E3E7EC'], [MANSI.pink, '#F9C6DA']];
addScene('c33', 'c36', {
  svg: pastel() + LOOKS3.map(([look, bg], i) => `<g transform="translate(${205 + i * 335},${880 + (i === 1 ? -40 : 0)}) scale(.47) rotate(${[-4, 0, 4][i]})"><g data-t="c${33 + i}" data-k="pop">` +
      storyFrameSVG('s10s' + i, ['mansi', 'diya', 'mansi'][i], 1, 1, bg, stand('s10l' + i, look, 0, 380 - 372 * .9, .9)) + `</g></g>`).join('') +
    banner('s10b', 540, 400, 'c33', 'Shaadi alag · Story alag · LOOK alag 😎', '#C0262D', '#fff', 960, -3, '', 46),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1360,
  upd(t) { LOOKS3.forEach((_, i) => life('s10l' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], R: [150, 40], hR: 'open', seed: i })); }
});

// ================= S11 end card (dark red): logo, chips, comment box typing OUTFIT → Post =================
const END_CHIPS = [['👗 Lehenga', 300, 760, 'c36+0.2'], ['✨ Gown', 780, 760, 'c36+0.5'], ['💃 Sharara', 300, 860, 'c36+0.8'], ['🥻 Saree', 780, 860, 'c36+1.1']];
addScene('c36', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,1000)"><g data-t="c37" data-k="pop">${commentBoxSVG('s11cb', 760)}</g></g>` + sparks([[150, 560], [930, 560]], 'c36') + bust('s11m', MANSI.lavender, 830, 1960, .95),
  html: `<img id="s11wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` + pillH(540, 600, 'c36+0.1', 'Har shaadi <span class="hl">naya look</span> ✨', 'gold big') +
    END_CHIPS.map(([txt, x, y, at]) => pillH(x, y, at, txt)).join('') + pillH(540, 1120, 'c38', 'Comment <span class="hl">OUTFIT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 5);
    commentType('s11cb', t, T('c38') + .3, 'OUTFIT', 760, 6);
    life('s11m', t, { pivot: 0, speak: true, brows: 'up', look: [-.3, -.3], tilt: -5, L: WAVE(t, T('c36')), hL: 'open', seed: 1 });
  }
});

// ===== Sangeet ka matching drama (living room, group chat, shop, sangeet stage; two voices) =====
// Open loops: "end mein jo hua" and "asli twist"; "ek app par dhoondha" hides the name until Riddhi's answer.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const banner = (id, x, y, at, txt, fill = '#C0262D', col = '#fff', w = 920, rot = -3, out = '', fs = 52) => `<g transform="translate(${x},${y}) rotate(${rot})"><g id="${id}" data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>` +
  `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="8" fill="${fill}" stroke="${OL}" stroke-width="6"/>` +
  `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${col === '#fff' ? 8 : 0}" paint-order="stroke">${txt}</text></g></g>`;
const ALL = [RIDDHI_C, ...COUSINS];                       // the 10 cousins
// the 10 cousins in two rows (5 + 5), ids `${p}0..9`; o.match: in the matching sangeet set
const squad = (p, y0, sc, o = {}) => ALL.map((c, i) => stand(p + i, o.match ? MATCH(c) : c, 75 + i * 103, y0 - 372 * sc + (i % 2 ? 10 : 0), sc)).join('');const squadLife = (p, t, o = {}) => ALL.forEach((_, i) => life(p + i, t, Object.assign({ mouth: 'smile', brows: 'up', look: [0, 0], R: [9, -14], L: [9, -14], seed: i }, typeof o === 'function' ? o(i) : o)));

// ================= S1 hook: rehearsal — the choreographer claps: "Saare 10 cousins MATCHING outfit mein! 💃" — "10 COUSINS · MATCHING?! 😭" =================
addScene(0, 'c6', {
  svg: homeBG('s1', { noClock: true, noShelf: true, winX: 820 }) + stand('s1ch', CHOREO, 540, feet(.74) - 80, .74) + squad('s1c', FLOOR + 40, .4) +
    banner('s1b', 540, 340, 'c4', '10 COUSINS · MATCHING?! 😭'),
  html: bub(560, 330, 600, 'c1+0.3', 'c4-0.05', '"Saare 10 cousins <span class="hl">MATCHING</span> outfit mein!" 💃', 36),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    const shock = t > T('c2');
    life('s1ch', t, { mouth: t < T('c4') ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.8, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', y: hop(t % .8, .1, 8), seed: 9 });
    squadLife('s1c', t, i => ({ mouth: shock ? 'shock' : 'smile', brows: shock ? 'worry' : 'up', look: [.6, -.2], sweat: t > T('c4') ? .6 : 0 }));
  }
});

// ================= S2 Riddhi grins: "Cousins group mein bhejoge 😄" =================
addScene('c6', 'c9', {
  svg: homeBG('s2', { noClock: true, noShelf: true, winX: 820 }) + stand('s2r', RIDDHI_C, 540, feet(.84), .84),
  html: pillH(540, 340, 'c6', '<span class="hl">Cousins group</span> mein bhejoge 😄', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) { life('s2r', t, { speak: true, brows: 'up', look: [0, 0], R: [100, -170], hR: 'point', L: [9, -14], seed: 1 }); }
});

// ================= S3 the family group: "Sangeet Squad 💃 (10)" — messages pop =================
const chat = groupChatScreen('Sangeet Squad 💃', '10 members', [
  { who: 'Riya', lines: ['Itne paise kahan se? 😭'], at: 'c10', col: C.red, fs: 30 },
  { who: 'Meera', lines: ['Main toh nahi khareedungi!'], at: 'c11', col: '#7A4FA0', fs: 30 },
  { who: 'Disha', lines: ['Dance hi cancel karo 🙄'], at: 'c12', col: C.emerald, fs: 30 }], -300);
addScene('c9', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE7DA"/>` + `<g transform="translate(540,870) scale(.9)">${phoneSVG('s3p', 0, 0, 560, 1000, chat)}</g>`,
  html: pillH(540, 340, 'c9', 'Family group mein <span class="hl">BAWAAL</span> 😱', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1380,
  upd(t) {}
});

// ================= S4 the maths: "10 cousins × ₹ ??? = 💸💸💸 · Sirf 1 raat ke liye" (Udaharan) =================
addScene('c13', 'c16', {
  svg: homeBG('s4', { noClock: true, noShelf: true, winX: 820 }) + `<g transform="translate(540,760)"><rect x="-420" y="-260" width="840" height="520" rx="40" fill="#2E3440" stroke="${OL}" stroke-width="8"/>` +
    `<rect x="-380" y="-220" width="760" height="440" rx="20" fill="#1E232B"/>` +
    `<text x="0" y="-80" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="${C.cream}">10 cousins × ₹ ???</text>` +
    `<g data-t="c14" data-k="pop"><text x="0" y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="80" fill="#FF6B6B">= 💸💸💸</text></g>` +
    `<g data-t="c15" data-k="pop"><text x="0" y="150" text-anchor="middle" font-family="Inter" font-weight="800" font-size="44" fill="#F7C548">Sirf 1 raat ke liye 🌙</text></g></g>`,
  html: UDA(540, 1100, 'c13+0.3'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1300,
  upd(t) {}
});

// ================= S5 ask: "Aapke cousins ka group kitna bada hai? 🔢" — number bubbles =================
const NUMS = [['8 😅', 220, 720, 'c17'], ['15 🙈', 860, 680, 'c17+0.4'], ['25 🤯', 230, 980, 'c18']];
addScene('c16', 'c19', {
  svg: homeBG('s5', { noClock: true, noShelf: true, noWindow: true }) + `<rect width="${W}" height="${H}" fill="${C.wall}" opacity=".5"/>` + bust('s5r', RIDDHI_C, 560, 1960, 1.15),
  html: `<div class="pill maroon" style="left:540px;top:380px;font-size:40px;white-space:normal;width:900px;text-align:center" data-t="c16">Aapke cousins ka group <span class="hl">kitna bada</span> hai? 🔢</div>` +
    NUMS.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:48px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.05], fy: 1100, capY: 1180,
  upd(t) { life('s5r', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], R: t > T('c17') ? [100, -170] : [9, -14], hR: 'point', tilt: Math.sin(t * 3) * 3, seed: 1 }); }
});

// ================= S6 "Lekin asli twist abhi baaki hai" =================
addScene('c19', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s6r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c19+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c19">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 860, 1, t * 8); }
});

// ================= S7 Riddhi finds it on "an app" (name hidden): one shop, 10 matching sets — "Budget mein ✓" — 📍 =================
const findScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<text x="-230" y="-320" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">🏪 Prakash Rentals</text>` +
  `<g transform="translate(0,-70)">${[...Array(5)].map((_, i) => `<g transform="translate(${-200 + i * 100},0)">${lehengaHangerSVG('', { c: '#F49AB8', d: '#D9779A', dupatta: '#F8D36A' }, .3)}</g>`).join('')}</g>` +
  `<g transform="translate(0,130)">${[...Array(5)].map((_, i) => `<g transform="translate(${-200 + i * 100},0)">${lehengaHangerSVG('', { c: '#F49AB8', d: '#D9779A', dupatta: '#F8D36A' }, .3)}</g>`).join('')}</g>` +
  `<text y="300" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">10 matching sets</text>` +
  `<g transform="translate(0,380)"><g data-t="c23" data-k="pop"><rect x="-200" y="-46" width="400" height="92" rx="46" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">Budget mein ✓</text></g></g>`;
addScene('c21', 'c24', {
  svg: homeBG('s7', { noClock: true }) + stand('s7r', RIDDHI_C, 250, feet(.78), .78) + `<g id="s7ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(740,800) scale(.66)"><g data-t="c21+0.2" data-k="pop">${phoneSVG('s7p', 0, 0, 560, 1000, findScr)}</g></g>` +
    `<g transform="translate(980,440)"><g data-t="c22" data-k="pop" data-bob="8">${mapPinSVG(C.red, 40)}</g></g>`,
  html: pillH(540, 340, 'c22', '<span class="hl">10 matching sets</span> · Budget mein ✓', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    const B = life('s7r', t, { speak: true, brows: 'up', look: [.8, .2], R: [120, -60], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s7ph', 's7r', B.hr, 0, -50, 0);
  }
});

// ================= S8 the shop: all 10 cousins try the matching sets — "Sabka trial · 1 shaam ✅" =================
addScene('c24', 'c26', {
  svg: rentalShopBG('s8') + squad('s8c', FLOOR + 40, .42, { match: true }) + sparks([[200, 420], [880, 420], [540, 360]], 'c24+0.4'),
  html: pillH(540, 300, 'c24', 'Sabka trial · <span class="hl">1 shaam</span> ✅', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 820,
  upd(t) { squadLife('s8c', t, i => ({ mouth: 'grin', tilt: Math.sin(t * 3 + i) * 3, R: i % 3 === 0 ? [150, 40] : [9, -14], hR: 'open' })); }
});

// ================= S9 the sangeet: the whole stage in matching pink-gold, dancing in sync — WOW! — guests clap =================
addScene('c26', 'c28', {
  svg: sangeetStageBG('s9') + squad('s9c', FLOOR - 10, .42, { match: true }) + guestsRowSVG(1520, 7) +
    burst(220, 480, 'c26+0.3', 'WOW!', '#F7D23A', 80, 40, -8) + burst(860, 440, 'c27', 'WOW!', '#fff', 80, 40, 8) + sparks([[540, 360], [360, 440], [720, 440]], 'c26'),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    stageSway('s9', t);
    const beat = Math.sin(t * 6.2), up = beat > 0;
    squadLife('s9c', t, () => ({ mouth: 'grin', look: [0, 0], tilt: beat * 5, R: up ? [150, 40] : [100, -40], L: up ? [100, -40] : [150, 40], hR: 'open', hL: 'open', y: -Math.abs(beat) * 10 }));
  }
});

// ================= S9b the relatives: "Bahut kharcha hua hoga!" — Riddhi: "Bilkul bhi nahi… rent pe… Anokhi Reet" — the app steps =================
const STEPS = [['📅', 'Date'], ['💰', 'Budget'], ['🎉', 'Occasion'], ['🏪', 'Shop'], ['👗', 'Trial']];
addScene('c28', 'c38', {
  svg: sangeetStageBG('s10') + `<rect width="${W}" height="${H}" fill="#2A1640" opacity=".35"/>` + stand('s10a', BADI_MUMMY, 150, feet(.68), .68) + stand('s10b', MAMAJI, 330, feet(.68), .68) +
    stand('s10r', MATCH(RIDDHI_C), 500, feet(.8), .8) + `<g transform="translate(855,800) scale(.92)"><g data-t="c33" data-k="pop">${appStepsSVG(STEPS, ['c34+0.2', 'c35', 'c35+0.6', 'c36', 'c37'], 440)}</g></g>`,
  html: bub(330, 430, 480, 'c28', 'c31', 'Rishtedaar: "<span class="hl">Bahut kharcha</span> hua hoga!" 😳', 34) +
    pillH(540, 330, 'c32', '<span class="hl">Bilkul bhi nahi!</span> RENT pe 😎', 'gold') +
    `<div class="pill maroon" style="left:830px;top:470px" data-t="c34">✨ Anokhi Reet</div>`,
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    stageSway('s10', t);
    const ask = t < T('c31');
    [['s10a', 4], ['s10b', 5]].forEach(([id, sd]) => life(id, t, { mouth: ask ? talkMouth(t, true) : (t > T('c33') ? 'o' : 'smile'), brows: 'up', look: [.8, 0], R: ask ? [110, -40] : [9, -14], hR: 'open', L: [9, -14], seed: sd }));
    life('s10r', t, { mouth: t > T('c31') ? talkMouth(t, true) : 'smile', brows: 'up', look: t > T('c33') ? [.8, 0] : [-.8, 0], tilt: t > T('c31') && t < T('c32') ? Math.sin(t * 12) * 6 : 0,
      R: t > T('c33') ? [120, -40] : [9, -14], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S10 Prakashbhai at his counter: "🔔 Booking × 10 · Same family" — "Online list kiya tha… poori family ek saath aa gayi! 😎" =================
addScene('c38', 'c44', {
  svg: rentalShopBG('s11') + counterSVG() + bust('s11p', PRAKASH, 540, FLOOR + 200, 1.05) + `<g id="s11ph">${phoneBackSVG(.6)}</g>` +
    `<g transform="translate(540,470)"><g data-t="c39" data-k="pop">${notifSVG('Booking 🔔', 'Booking × 10 · Same family 👨‍👩‍👧‍👦', 720)}</g></g>` + burst(880, 640, 'c40+0.3', 'KA-CHING!', '#F7D23A', 80, 32, 8),
  html: bub(560, 640, 640, 'c42', '', 'Prakashbhai: "<span class="hl">Online list kiya tha…</span> poori family ek saath aa gayi!" 😎', 34) + pillH(540, 330, 'c38', '🏪 Prakash Rentals', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1420,
  upd(t) {
    const talk = t > T('c42') && t < T('c44');
    const B = life('s11p', t, { pivot: 0, mouth: talk ? talkMouth(t, true) : (t > T('c39') ? 'big' : 'smile'), brows: 'up', look: [0, .2], R: [120, -60], hR: 'fist', seed: 5 });
    atHand('s11ph', 's11p', B.hr, 0, -60, 0);
  }
});

// ================= S11 "Dance HIT 💃 · Dukaan ka season HIT 💰" =================
addScene('c44', 'c46', {
  svg: sangeetStageBG('s12') + squad('s12c', FLOOR - 10, .42, { match: true }) + `<g transform="translate(940,${FLOOR - 140})">${bust('s12p', PRAKASH, 0, 300, .6)}</g>` +
    banner('s12b', 540, 360, 'c44', 'Dance HIT 💃 · Dukaan ka season HIT 💰', '#C0262D', '#fff', 960, -3, '', 46),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 820,
  upd(t) {
    stageSway('s12', t);
    squadLife('s12c', t, () => ({ mouth: 'big', look: [0, 0], R: [150, 40], L: [150, 40], hR: 'open', hL: 'open', y: hop(t % .9, .1, 14) }));
    life('s12p', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.5, 0], seed: 5 });
  }
});

// ================= S12 end card: logo, SQUAD KE LIYE RENT KARO 👯 · DUKAAN LIST KARO 🏪, comment box typing SQUAD =================
addScene('c46', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,1000)"><g data-t="c47+0.5" data-k="pop">${commentBoxSVG('s13cb', 760)}</g></g>` + sparks([[150, 560], [930, 560]], 'c46') + bust('s13r2', MATCH(RIDDHI_C), 830, 1960, .95),
  html: `<img id="s13wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` +
    pillH(540, 640, 'c46+0.3', 'SQUAD KE LIYE RENT KARO 👯', 'gold big') + pillH(540, 770, 'c47', 'DUKAAN LIST KARO 🏪', 'gold big') + pillH(540, 1120, 'c48+0.5', 'Comment <span class="hl">SQUAD</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s13r'), 540, 760, 1, t * 5);
    commentType('s13cb', t, T('c48') + .3, 'SQUAD', 760, 6);
    life('s13r2', t, { pivot: 0, speak: true, brows: 'up', look: [-.3, -.3], tilt: -5, L: WAVE(t, T('c46')), hL: 'open', seed: 1 });
  }
});

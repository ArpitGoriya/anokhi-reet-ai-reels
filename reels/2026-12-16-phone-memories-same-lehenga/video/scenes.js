// ===== Phone ne "Memories" dikhaayi… aur 3 saal se SAME lehenga 😭 (female voice) =====
// Kinjal (KINJAL_PM: .home lilac pyjamas, .mag old magenta lehenga, .em new emerald-gold) narrates; cousin Pihu (PIHU_PM);
// Mausi (MAUSI_G). Generic "Memories" cards (memoryCardSVG), no app logos; three clearly different weddings
// (weddingThemeBG marigold / pink / blue). Full bodies in every scene. App = "ek app" / "? ? ?" until the reveal.
const KJ = KINJAL_PM, PH = PIHU_PM, MS = MAUSI_BLUE;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = (id, glow) => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="${glow ? '#D8ECFF' : '#BFE3F2'}"/></g>`;
const THEMES = ['marigold', 'pink', 'blue'], YEARS = ['2023', '2024', '2025'], AGO = ['3 saal pehle aaj', '2 saal pehle aaj', 'Pichle saal aaj'];
// the photo inside a memory card: Kinjal in the magenta lehenga (smiling, posing) at wedding i
const PHOTO = (id, i, look = KJ.mag, theme = THEMES[i]) => weddingThemeBG(id + 'bg', theme) + stand(id + 'k', look, 540, feet(.95), .95);
const posePhoto = (id, t, sd) => life(id + 'k', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: 5, R: [150, -150], hR: 'open', L: CLASP, hL: 'open', seed: sd });
const CARD = (id, i, w = 800, h = 1000, look, theme, head, year, cur) => memoryCardSVG(id, w, h, head || AGO[i], PHOTO(id, i, look, theme), { year: year || YEARS[i], cur: cur || i + 1 });
const NIGHT = id => girlsBedroomBG(id) + nightOverlaySVG(id + 'nv', 700, 800, 520);
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🎉 Shaadi', 'Lehenga', 'Size'], pick: 2, looks: [{ c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, { c: '#F6A98E', d: '#E08A6F', dupatta: '#F8D8C8' }, EM_PM, { c: '#7C5CC4', d: '#5E43A0', dupatta: '#C9BEF0' }] });

// ================= S1 night: Kinjal by her bed, phone glow on her face — "✨ Memories · 3 saal pehle aaj" =================
addScene(0, 'c3', {
  svg: NIGHT('s1') + stand('s1k', KJ.home, 800, feet(.76), .76) + `<g id="s1ph">${MINIPHONE('s1m', true)}</g>` +
    `<g transform="translate(330,700) scale(.85)"><g id="s1pop" opacity="0"><rect x="-300" y="-70" width="600" height="140" rx="30" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="-260" y="-8" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">✨ Memories</text><text x="-260" y="42" font-family="Inter" font-weight="700" font-size="32" fill="#767676">3 saal pehle aaj…</text></g></g>`,
  html: `<div class="title" style="top:330px;font-size:46px" data-t="-1">Phone ki <span class="g">MEMORIES</span>…<br>aur <span class="g">SAME</span> lehenga 😭</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    const A = life('s1k', t, { mouth: t > T('c2') ? 'o' : 'smile', brows: 'up', look: [-.2, .4], tilt: 4, R: [70, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s1ph', 's1k', A.hr, 0, -20, 0, 1); popIn('s1pop', t, T('c2') - .3);
  }
});

// ================= S2-S4 the three memories: 2023 (marigold), 2024 (pink), 2025 (blue) — same magenta lehenga =================
const MEM = [['c3', 'c4', ''], ['c4', 'c6', 'Phir se? 😬'], ['c6', 'c7', 'Phir se?! 🤦‍♀️']];
MEM.forEach(([a, b, tag], i) => addScene(a, b, {
  svg: `<rect width="${W}" height="${H}" fill="#14182E"/><g transform="translate(540,860)">${CARD('m' + i, i)}</g>` + EMO('m' + i + 'e', 900, 470, i === 2 ? '🤦‍♀️' : '😬', 90) + flash('m' + i + 'fl'),
  html: LBL(a, `<span class="hl">${YEARS[i]}</span> 📸 · <span class="hl">magenta</span> lehenga`, '', 300, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1420,
  upd(t) {
    posePhoto('m' + i, t, i); const f = t - T(a); op($('m' + i + 'fl'), f < .25 ? (1 - f / .25) * .6 : 0);
    if (i) popIn('m' + i + 'e', t, T(a) + 1.2);
  }
}));

// ================= S5 the three photos side by side — "3 saal · 3 shaadi · 1 LEHENGA 😭" — Kinjal facepalms =================
addScene('c7', 'c8', {
  svg: NIGHT('s5') + [0, 1, 2].map(i => `<g transform="translate(${210 + i * 330},560) rotate(${(i - 1) * 4})"><g id="s5c${i}" opacity="0">${CARD('s5m' + i, i, 280, 380)}</g></g>`).join('') +
    stand('s5k', KJ.home, 540, feet(.5), .5),
  html: LBL('c7', '3 saal · 3 shaadi · <span class="hl">1 LEHENGA</span> 😭', '', 300, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    for (let i = 0; i < 3; i++) { popIn(`s5c${i}`, t, T('c7') + i * .4); posePhoto('s5m' + i, t, i); }
    life('s5k', t, { mouth: 'worry', brows: 'worry', closed: t > T('c7') + 1.4, look: [0, -.3], tilt: -6, R: t > T('c7') + 1.4 ? [20, -175] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S6 the family group: Mausi "Ye wala PHIR se? 👀" — Kinjal hides her face 🙈 =================
addScene('c8', 'c10', {
  svg: NIGHT('s6') + `<g transform="translate(380,770) scale(.78)">${phoneSVG('s6p', 0, 0, 560, 1000, groupChatScreen('Family ❤️', 'Mausi, Mummy, Pihu +12', [
      { who: 'Mummy', col: C.teal, lines: ['Shaadi ki photos 📸😍'], at: 'c8', fs: 32 },
      { who: 'Pihu', col: '#C2185B', lines: ['Di kitni pyaari 💕'], at: 'c8+0.5', fs: 32 },
      { who: 'Mausi', col: C.red, lines: ['Ye wala PHIR se? 👀'], at: 'c9', fs: 38 }], -260))}</g>` +
    stand('s6k', KJ.home, 900, feet(.64), .64) + EMO('s6e', 860, 520, '🙈', 90),
  html: LBL('c8', 'Family group 💬 · <span class="hl">Mausi</span>', 'c9-0.05', 300, 42) + LBL('c9', '"Ye wala <span class="hl">PHIR se?</span>" 👀', '', 300, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const hide = t > T('c9') + .3;
    life('s6k', t, { mouth: hide ? 'worry' : 'flat', brows: 'worry', closed: hide, look: [-.7, 0], R: hide ? [20, -178] : CLASP, hR: 'open', L: hide ? [20, -178] : CLASP, hL: 'open', seed: 3 });
    popIn('s6e', t, T('c9') + .4);
  }
});

// ================= S7 this year too: Kinjal opens the almari, reaching for the magenta lehenga — "Is saal bhi? 😩" =================
addScene('c10', 'c12', {
  svg: homeBG('s7h', { noShelf: true, noClock: true }) + almirahSVG('s7al', 340, FLOOR, 1.15) + stand('s7k', KJ.home, 760, feet(.74), .74) + EMO('s7e', 900, 520, '😩', 80),
  html: LBL('c10', 'Is saal bhi <span class="hl">cousin ki shaadi</span> 💍', 'c11-0.05', 300, 42) + LBL('c11', 'Phir <span class="hl">WAHI</span> lehenga? 😩', '', 300, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { $('s7al-inside').innerHTML = `<g transform="translate(0,-450)">${lehengaHangerSVG('', MAG_PM, .62)}</g>`; },
  upd(t) {
    const k = P(t, T('c10') + .4, .5); tf($('s7al-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('s7al-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    life('s7k', t, { mouth: 'flat', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: t > T('c11') ? [100, -100] : CLASP, hL: 'open', seed: 3 });
    popIn('s7e', t, T('c11') + .3);
  }
});

// ================= S8 Pihu snatches the phone — "BAS! Is saal kuch NAYA rent kar 😤" =================
addScene('c12', 'c14', {
  svg: homeBG('s8h', { noShelf: true, noClock: true }) + stand('s8k', KJ.home, 330, feet(.78), .78) + `<g id="s8pw">${stand('s8p', PH, 0, feet(.8), .8)}</g>` + `<g id="s8ph">${MINIPHONE('s8m')}</g>`,
  html: BUB(700, 330, 'c12+0.6', '<b>BAS!</b> 😤', 52, 'c13-0.05') + BUB(620, 330, 'c13', 'Is saal ek <b>app</b> se kuch <b>NAYA rent</b> kar 😤', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const inK = P(t, T('c12'), .5, E.out); tf($('s8pw'), lerp(1300, 760, inK), 0);
    const grab = t > T('c12') + .6;
    const A = life('s8k', t, { mouth: grab ? 'o' : 'flat', brows: 'up', look: [.7, 0], R: grab ? CLASP : [70, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    const B = life('s8p', t, { mouth: grab ? talkMouth(t, true) : 'smirk', brows: grab ? 'angry' : 'up', look: [-.7, 0], tilt: -4, L: grab ? [100, -120] : CLASP, hL: 'fist', R: [150, -40], hR: 'point', seed: 6 });
    if (grab) atHand('s8ph', 's8p', B.hl, 0, -20, 0, 1); else atHand('s8ph', 's8k', A.hr, 0, -20, 0, 1);
  }
});

// ================= S9 the app ("? ? ?"): emerald-gold card → 📅 trial — then Kinjal at the mirror in emerald-gold =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F3EA"/>` + rosettes('s9r', 540, 900, .14, '#A9D9C4') + `<g transform="translate(540,880) scale(.78)">${phoneSVG('s9p', 0, 0, 560, 1000, PICK('s9a'))}</g>`,
  html: LBL('c14', '<span class="hl">Emerald-gold</span> 💚 · 📅 Trial ✓', '', 300, 44),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1340,
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); chipOnAR('s9a', 0, P(t, T('c14') + .2, .15));
    [0, 1, 2, 3].forEach(i => op($(`s9a-r${i}`), P(t, T('c14') + .5, .2))); op($('s9a-sel'), P(t, T('c14') + 1.4, .2)); op($('s9a-bk'), P(t, T('c14') + 2.4, .25));
  }
});
addScene('c15', 'c16', {
  svg: girlsBedroomBG('s10b', { noBed: true }) + `<g transform="translate(760,${FLOOR + 30})">${standMirrorSVG('s10m')}</g>` + stand('s10k', KJ.em, 380, feet(.86), .86) + sparks([[180, 560], [620, 520], [560, 1000]], 'c15'),
  html: LBL('c15', 'Ekdum <span class="hl">NAYA</span> look ✨', '', 300, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  init() { $('s10m-ref').innerHTML = `<g transform="translate(0,-130) scale(.62)">${bust('s10rf', KJ.em, 0, 0, 1)}</g>`; },
  upd(t) { life('s10k', t, { mouth: 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin((t - T('c15')) * 6) * 8, R: [150, -150], hR: 'open', L: [150, -40], hL: 'open', seed: 3 }); }
});

// ================= S10 "Memories mein koi outfit baar baar? 👇" — comments =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F3EA"/>` + rosettes('s11r', 540, 900, .14, '#A9D9C4') + stand('s11k', KJ.home, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s11c', ['Haan 😭', 'Ek kurta 5 saal se 🙈', 'Main hamesha naya 😎', 'Mera bhi magenta 😂'])}</g>`,
  html: LBL('c16', 'Memories mein koi outfit <span class="hl">baar baar</span>? 👇', '', 330, 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); commentChips('s11c', 4, t, T('c16') + .4, .6, -60, 1100);
    life('s11k', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S11 the wedding with fairy lights: Kinjal in emerald-gold; Mausi turns — "Arre! Is baar toh kuch ALAG! 😍" =================
addScene('c18', 'c20', {
  svg: weddingThemeBG('s12bg', 'white') + fairyLightsSVG(300) + stand('s12k', KJ.em, 360, feet(.84), .84) + stand('s12m', MS, 780, feet(.84), .84) + sparks([[160, 640], [560, 560]], 'c18+0.3'),
  html: LBL('c18', 'Shaadi mein… <span class="hl">Mausi</span> 👀', 'c19-0.05', 300, 42) + BUB(720, 330, 'c19', 'Arre! Is baar toh kuch <b>ALAG</b>! 😍', 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const turn = t > T('c18') + 1.2;
    life('s12m', t, { mouth: t > T('c19') ? talkMouth(t, t < T('c20') - .3) : (turn ? 'o' : 'flat'), brows: 'up', look: [turn ? -.8 : .6, 0], R: t > T('c19') ? [150, -150] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 8 });
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [.5, 0], tilt: 4, R: CLASP, hR: 'open', L: [150, -40], hL: 'open', seed: 3, wink: t > T('c19') + 1 });
  }
});

// ================= S12 next year's memory: a sparkling "Memories" card with Kinjal in emerald-gold — "Agle saal ki memory: NAYI 😎" =================
addScene('c20', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="#14182E"/><g transform="translate(540,860)"><g id="s13c">${memoryCardSVG('s13m', 760, 960, 'Ek saal pehle aaj', PHOTO('s13m', 0, KJ.em, 'white'), { year: '2026', cur: 1, bars: 1 })}</g></g>` +
    sparks([[160, 560], [920, 560], [160, 1240], [920, 1240], [540, 420]], 'c20+0.4'),
  html: LBL('c20', 'Agle saal ki memory: <span class="hl">NAYI</span> 😎', '', 300, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1420,
  upd(t) { posePhoto('s13m', t, 2); popIn('s13c', t, T('c20') + .1); }
});

// ================= S13 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c21', 'c22', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s14p', 0, 0, 560, 1000, PICK('s14a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c21+0.9') + flash('s14fl'),
  html: LBL('c21', 'Woh <span class="hl">app</span>? 🤔', 'c21+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c21+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s14a-r${i}`), 1)); op($('s14a-sel'), 1); },
  upd(t) {
    tf($('s14r'), 540, 900, 1, t * 6); op($('s14a-real'), P(t, T('c21') + .9, .3));
    const f = t - T('c21') - .9; op($('s14fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Kinjal in emerald-gold and Pihu (full body); comment box types LEHENGA; logo =================
addScene('c22', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E3F3EA"/>` + rosettes('s15r', 540, 900, .16, '#A9D9C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s15k', KJ.em, 400, feet(.8), .8) + stand('s15p', PH, 720, feet(.76), .76) + sparks([[130, 640], [950, 640]], 'c22+0.2') +
    `<g transform="translate(540,470)"><g data-t="c22+0.3" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c22', 'Har saal <span class="hl">naya</span> lehenga 💚', '', 320, 42) +
    `<img id="s15wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s15r'), 540, 900, 1, t * 6);
    life('s15k', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: WAVE(t, T('c22')), hR: 'open', L: [9, -14], seed: 3 });
    life('s15p', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 5 });
    commentType('s15cb', t, T('c22') + 1.4, 'LEHENGA', 700, 7);
  }
});

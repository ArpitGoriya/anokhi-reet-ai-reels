// ===== Pre-wedding shoot ke liye 4 outfits… sab sirf 1 din ke liye 📸 (female voice) =====
// Janvi (JANVI_P) narrates; fiance Raj (RAJ_P); photographer Sameer (PHOTOG_CAP). Four couple looks (PW_LOOKS) at four
// shoot spots (shootLocationBG). Full bodies in every scene. No amounts (brand). App = "ek app" / "? ? ?" until the reveal.
const JA = JANVI_P, RJ = RAJ_P, SM = PHOTOG_CAP;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const STACK = id => rentStackScreen(id, JANVI_P_LEH, ['Gown', 'Lehenga', 'Indo-west', 'Saree']);
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
const MINIPHONE = id => `<g id="${id}"><rect x="-22" y="-40" width="44" height="80" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-16" y="-32" width="32" height="60" rx="4" fill="#BFE3F2"/></g>`;
// a framed mini scene: a shoot spot with the couple in look i, clipped to a rounded tile at (x, y), w x h, scaled sc
const TILE = (id, i, x, y, w, h, sc) => { const [jl, rl, loc] = PW_LOOKS[i];
  return `<clipPath id="${id}cp"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/></clipPath><g clip-path="url(#${id}cp)"><g transform="translate(${x},${y}) scale(${w / W},${h / H})">${shootLocationBG(id + 'bg', loc)}</g>` +
    `<g transform="translate(${x + w / 2},${y + h}) scale(${sc})">${stand(id + 'j', JA[jl], -150, -372 * .9 - 40, .9)}${stand(id + 'r', RJ[rl], 150, -372 * .92 - 40, .92)}</g></g>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="none" stroke="#fff" stroke-width="8"/>`; };
const pose = (id, t, sd, o = {}) => life(id, t, Object.assign({ mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 1.5 + sd) * 4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: sd }, o));

// ================= S1 the camera viewfinder with 4 thumbnails of the couple in 4 looks — "Pre-wedding shoot · 4 looks · 1 DIN 📸" =================
addScene(0, 'c2', {
  svg: `<rect width="${W}" height="${H}" fill="#1E1E24"/>` + [0, 1, 2, 3].map(i => `<g id="s1t${i}" opacity="0">${TILE('s1t' + i, i, 150 + (i % 2) * 400, 420 + (i / 2 | 0) * 400, 380, 380, .38)}</g>`).join('') +
    viewfinderSVG(110, 380, 860, 820) + flash('s1fl'),
  html: `<div class="title" style="top:290px;font-size:44px" data-t="-1">Pre-wedding shoot · <span class="g">4 looks</span> · 1 DIN 📸</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    for (let i = 0; i < 4; i++) { const at = .2 + i * .45; op($(`s1t${i}`), t > at ? 1 : 0); const [jl, rl] = PW_LOOKS[i]; pose(`s1t${i}j`, t, i); pose(`s1t${i}r`, t, i + 4); }
    const f = (t - .2) % .45; op($('s1fl'), t < 2 && f < .12 ? (1 - f / .12) * .5 : 0);
  }
});

// ================= S2 Sameer on a video call — "4 alag looks chahiye! 📸" — icons: Gown 👗 Lehenga 💃 Indo-western 🖤 Saree 💛 =================
const ICONS = [['Gown', '👗'], ['Lehenga', '💃'], ['Indo-west', '🖤'], ['Saree', '💛']];
addScene('c2', 'c4', {
  svg: HOME('s2h') + stand('s2j', JA.home, 190, feet(.74), .74) +
    `<g transform="translate(560,470)"><rect x="0" y="0" width="440" height="560" rx="36" fill="#2E2E33" stroke="${OL}" stroke-width="${OW}"/><rect x="18" y="18" width="404" height="524" rx="24" fill="#BFE3F2"/>` +
    `<rect x="18" y="400" width="404" height="142" fill="#8FB6C8"/><circle cx="380" cy="60" r="12" fill="#E2384D"/><text x="40" y="70" font-family="Inter" font-weight="800" font-size="26" fill="${C.text}">📹 Sameer</text></g>` +
    stand('s2s', SM, 780, 470 + 540 - 372 * .5 - 40 + 20, .5) + `<g id="s2cam"><g transform="scale(.5)">${cameraSVG()}</g></g>` +
    ICONS.map(([n, e], i) => `<g transform="translate(${415 + i * 165},1140)"><g id="s2i${i}" opacity="0"><circle r="62" fill="#FFF2DF" stroke="${OL}" stroke-width="${OW}"/><text y="10" text-anchor="middle" font-size="56">${e}</text><text y="96" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${n}</text></g></g>`).join(''),
  html: BUB(780, 380, 'c2', '<b>4 alag looks</b> chahiye! 📸', 38),
  noWm: true, cam: [1, 1.02], fy: 860, capY: 1330,
  upd(t) {
    const A = life('s2s', t, { mouth: t < T('c3') ? talkMouth(t, true) : 'grin', brows: 'up', look: [-.3, 0], R: [100, -60], hR: 'fist', L: CLASP, hL: 'open', seed: 9 });
    atHand('s2cam', 's2s', A.hr, 0, -6, 0, 1);
    for (let i = 0; i < 4; i++) popIn(`s2i${i}`, t, T('c3') + i * .5);
    const B = life('s2j', t, { mouth: t > T('c3') ? 'o' : 'smile', brows: 'up', look: [.8, 0], tilt: 3, R: [100, -60], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S3 Raj — "Aur mere liye bhi 4? 😳" =================
addScene('c4', 'c5', {
  svg: HOME('s3h') + stand('s3j', JA.home, 300, feet(.8), .8) + stand('s3r', RJ.home, 760, feet(.84), .84) + EMO('s3e', 940, 520, '😳', 70),
  html: BUB(700, 380, 'c4', 'Aur <b>mere liye</b> bhi 4? 😳', 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    life('s3r', t, { mouth: talkMouth(t, t < T('c5') - .2), brows: 'up', look: [-.6, 0], tilt: 5, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    pose('s3j', t, 3, { mouth: 'smirk', look: [.8, 0] }); popIn('s3e', t, T('c4') + .4);
  }
});

// ================= S4 "8 outfits = Budget? 😱" — thought: "Dobara KAB pehnenge? 🤷" =================
addScene('c5', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s4r', 540, 900, .14, C.goldTan) + stand('s4j', JA.home, 300, feet(.66), .66) + stand('s4r2', RJ.home, 780, feet(.68), .68) +
    `<g transform="translate(540,470) scale(.85)"><g id="s4k" opacity="0"><rect x="-300" y="-110" width="600" height="220" rx="30" fill="#2E2E33" stroke="${OL}" stroke-width="${OW}"/><rect x="-270" y="-84" width="540" height="168" rx="16" fill="#CFEBD6"/>` +
    `<text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="${C.text}">8 outfits = <tspan fill="${C.red}">Budget?</tspan> 😱</text></g></g>` +
    `<g transform="translate(560,450) scale(.9)"><g id="s4th" opacity="0">${thoughtCloudSVG(560, 200)}<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Dobara KAB pehnenge? 🤷</text></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1390,
  upd(t) {
    tf($('s4r'), 540, 900, 1, t * 6); popIn('s4k', t, T('c5') + .2);
    const th = t > T('c6'); op($('s4k'), t > T('c5') + .2 && !th ? 1 : 0); popIn('s4th', t, T('c6') + .1); if (!th) op($('s4th'), 0);
    pose('s4j', t, 3, { mouth: th ? 'worry' : 'shock', brows: th ? 'worry' : 'up', look: [.6, -.3], R: th ? THINK : [40, -178], hR: 'open' });
    pose('s4r2', t, 5, { mouth: th ? 'flat' : 'shock', brows: th ? 'worry' : 'up', look: [-.6, -.3], L: th ? CLASP : [40, -178] });
  }
});

// ================= S5 one phone ("? ? ?"): her 4 looks pop in "Rent ✓" + Raj ke 4 — "Dono ke 4-4 looks ✓" =================
addScene('c7', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s5r', 540, 900, .14, '#F2B6C4') + `<g transform="translate(540,900) scale(.8)">${phoneSVG('s5p', 0, 0, 560, 1000, STACK('s5s'))}</g>` +
    `<g transform="translate(540,1080)"><g id="s5m" opacity="0"><rect x="-210" y="-40" width="420" height="80" rx="40" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">+ Raj ke 4 looks ✓ 🤵</text></g></g>`,
  html: LBL('c7', 'Phir… ek <span class="hl">app</span> 📲', 'c8-0.05') + LBL('c8', 'Dono ke <span class="hl">4-4 looks</span> ✓ · 📅 trial'),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1340,
  upd(t) {
    tf($('s5r'), 540, 900, 1, t * 6);
    for (let i = 0; i < 4; i++) { const a = P(t, T('c8') + i * .3, .25, E.back); op($(`s5s-k${i}`), a > 0 ? 1 : 0); tf($(`s5s-k${i}`), 0, 0, lerp(.4, 1, a)); }
    popIn('s5m', t, T('c8') + 1.4);
  }
});

// ================= S6 the trial room: two curtains open on the couple, look after look — "Shoot READY ✅" =================
const BX0 = 140, BX1 = 940, BTOP = 560;
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EE"/>` + trialRoomBG('s6t') +
    PW_LOOKS.map(([jl, rl], i) => `<g id="s6l${i}" opacity="${i ? 0 : 1}">${stand(`s6j${i}`, JA[jl], 340, feet(.7), .7)}${stand(`s6r${i}`, RJ[rl], 740, feet(.72), .72)}</g>`).join('') +
    boothRowSVG('s6b', 2, BX0, BX1, BTOP, FLOOR + 30, '#F2B8CF'),
  html: LBL('c9', 'Shoot <span class="hl">READY</span> ✅', '', 360, 54),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1390,
  upd(t) {
    const k = P(t, T('c9') + .1, .4); for (let i = 0; i < 2; i++) boothOpen('s6b', 2, BX0, BX1, i, k);
    const n = Math.min(3, Math.floor(Math.max(0, t - T('c9') - .4) / .5));
    for (let i = 0; i < 4; i++) { op($(`s6l${i}`), i === n ? 1 : 0); pose(`s6j${i}`, t, i, { R: [150, -40], hR: 'thumb' }); pose(`s6r${i}`, t, i + 4, { L: [150, -40], hL: 'thumb' }); }
  }
});

// ================= S7 "Pre-wedding shoot hua ya hone wala? 👇" — comments =================
addScene('c10', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s7r', 540, 900, .14, '#F2B6C4') + stand('s7j', JA.home, 230, feet(.74), .74) +
    `<g transform="translate(540,0)">${commentChipsSVG('s7c', ['Hone wala 📸', 'Ho gaya 😍', 'Budget nahi 😭', 'February mein! 💍'])}</g>`,
  html: LBL('c10', 'Pre-wedding shoot <span class="hl">hua</span> ya<br>hone wala? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c10') + .4, .55, -60, 1100);
    pose('s7j', t, 3, { look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point' });
  }
});

// ================= S8 the shoot: fort → lake → field → cafe, a flash each time — "Ek hi din mein 4 alag COUPLE lag rahe ho! 😍" =================
addScene('c12', 'c14', {
  svg: PW_LOOKS.map(([jl, rl, loc], i) => `<g id="s8l${i}" opacity="${i ? 0 : 1}">${shootLocationBG('s8bg' + i, loc)}${stand(`s8j${i}`, JA[jl], 380, feet(.8), .8)}${stand(`s8r${i}`, RJ[rl], 700, feet(.82), .82)}</g>`).join('') + flash('s8fl') +
    `<g transform="translate(940,560)"><g id="s8cam">${cameraSVG()}</g></g>`,
  html: LBL('c12', 'Shoot ka <span class="hl">din</span> 📸', 'c13-0.05') + BUB(540, 340, 'c13', 'Ek hi din mein <b>4 alag COUPLE</b> lag rahe ho! 😍', 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1390,
  upd(t) {
    const d = (T('c14') - T('c12')) / 4, n = Math.min(3, Math.floor((t - T('c12')) / d));
    for (let i = 0; i < 4; i++) { op($(`s8l${i}`), i === n ? 1 : 0);
      pose(`s8j${i}`, t, i, { look: [.4, 0], R: i % 2 ? [150, -150] : CLASP, hR: 'open', tilt: i % 2 ? 6 : -4 }); pose(`s8r${i}`, t, i + 4, { look: [-.4, 0], L: i % 2 ? CLASP : [150, -40], hL: 'thumb' }); }
    const f = (t - T('c12')) % d; op($('s8fl'), f < .15 ? (1 - f / .15) * .7 : 0); tf($('s8cam'), 0, Math.sin(t * 3) * 6, .8);
  }
});

// ================= S9 Sameer lowers his camera, the couple in the cafe — "Photos: life bhar 📸 · Outfits: 1 din 😌" =================
addScene('c14', 'c16', {
  svg: shootLocationBG('s9bg', 'cafe') + stand('s9j', JA.saree, 300, feet(.76), .76) + stand('s9r', RJ.sherwani, 560, feet(.78), .78) + stand('s9s', SM, 860, feet(.74), .74) + `<g id="s9cam"><g transform="scale(.6)">${cameraSVG()}</g></g>`,
  html: LBL('c14', 'Photos: <span class="hl">life bhar</span> 📸', '', 340, 46) + LBL('c15', 'Outfits: sirf <span class="hl">1 din</span> 😌', '', 420, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1390,
  upd(t) {
    const A = life('s9s', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], R: [60, -10], hR: 'fist', L: [150, -40], hL: 'thumb', seed: 9 }); atHand('s9cam', 's9s', A.hr, 0, 0, 0, 1);
    pose('s9j', t, 3, { look: [.3, 0], R: [150, -150] }); pose('s9r', t, 5, { look: [-.3, 0], L: CLASP });
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10p', 0, 0, 560, 1000, STACK('s10s'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.9') + flash('s10fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 4; i++) op($(`s10s-k${i}`), 1); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10s-real'), P(t, T('c16') + .9, .3));
    const f = t - T('c16') - .9; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Janvi in the red gown and Raj in his suit (full body); comment box types LOOK; logo =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EA"/>` + rosettes('s11r', 540, 900, .16, '#F2B6C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11j', JA.gown, 380, feet(.8), .8) + stand('s11r2', RJ.suit, 720, feet(.82), .82) + sparks([[130, 640], [950, 640]], 'c17+0.2') +
    `<g transform="translate(540,470)"><g data-t="c17+0.4" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>`,
  html: LBL('c17', 'Shoot ke liye <span class="hl">looks</span> chahiye? 📸', 'c18-0.05', 320, 40) + LBL('c18', 'Comment <span class="hl">LOOK</span> 👇', '', 320) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11j', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c18') + .4, R: WAVE(t, T('c17')), hR: 'open', L: [9, -14], seed: 3 });
    life('s11r2', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 5 });
    commentType('s11cb', t, T('c18'), 'LOOK', 700, 7);
  }
});

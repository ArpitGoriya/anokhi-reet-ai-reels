// ===== Mummy ki kitty party: "Theme hai ROYAL"… aur Mummy ke paas kuch nahi 👑 (female voice) =====
// Krisha (KRISHA_K) narrates; Mummy Jyotsnaben (JYOTSNA_K .cotton → .royal), Sharda aunty (SHARDA_K), Meena aunty (MEENA_K).
// App = "? ? ?" on the phone; name at the reveal. No amounts. Full bodies in every scene.
const KS = KRISHA_K, JC = JYOTSNA_K.cotton, JR = JYOTSNA_K.royal, SA = SHARDA_K, MA = MEENA_K;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
const PURPLE = { c: '#5B2A86', d: '#44206A', dupatta: C.gold };
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🥻 Saree', 'Silk', 'Royal'], pick: 0, looks: [PURPLE, { c: '#C0262D', d: '#97151B', dupatta: '#E8A07A' }, { c: '#2F8A4E', d: '#22693A', dupatta: '#F2C14E' }, { c: '#E86F8A', d: '#C9546F', dupatta: '#FCE7A0' }] });
// a crown sitting on a standing figure's head (figure at x, scale sc), and the Kitty Queen sash across the body
const CROWN_ON = (id, x, sc) => `<g transform="translate(${x},${feet(sc) - 430 * sc})"><g id="${id}">${crownSVG(.42 * sc / .78)}</g></g>`;
const SASH_ON = (id, x, sc) => `<g transform="translate(${x},${feet(sc)}) scale(${sc})"><g id="${id}">${queenSashSVG()}</g></g>`;
const CHAT = [{ who: 'Sharda aunty', col: '#D63F7A', lines: ['Is baar theme hai ROYAL 👑', 'Best dressed = KITTY QUEEN ✨'], at: 'c1+0.6', fs: 30 }];

// ================= S1 hook: Mummy in royal purple with the crown and sash, beaming =================
addScene(0, 2.9, {
  svg: `<rect width="${W}" height="${H}" fill="#EFE4F6"/>` + rosettes('s1r', 540, 900, .16, '#DCC7EC') + `<circle cx="540" cy="900" r="420" fill="url(#glow)" opacity=".5"/>` +
    stand('s1m', JR, 540, feet(.86), .86) + SASH_ON('s1sh', 540, .86) + CROWN_ON('s1cr', 540, .86) + sparks([[300, 640], [780, 640], [820, 1000]], .3),
  html: `<div class="title" style="top:340px;font-size:58px" data-t="-1">Mummy ki kitty party… <span class="g">CROWN</span> kisko mila? 👑</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1200,
  upd(t) { tf($('s1r'), 540, 900, 1, t * 6); life('s1m', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, R: [150, -60], hR: 'open', L: [150, -60], hL: 'open', seed: 9 }); }
});

// ================= S2 the kitty group message; Mummy (cotton saree) reads it and her face drops 😔 =================
addScene(2.9, 'c3', {
  svg: HOME('s2') + stand('s2m', JC, 250, feet(.74), .74) + `<g id="s2sp">${phoneSVG('s2small', 0, 0, 560, 1000, '')}</g>` +
    `<g transform="translate(720,800) scale(.62)">${phoneSVG('s2ph', 0, 0, 560, 1000, groupChatScreen('Kitty Gang 👑', '12 members', CHAT))}</g>` + EMO('s2e', 250, 470, '😔', 64),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1200,
  upd(t) {
    const down = t > T('c2');
    const A = life('s2m', t, { mouth: down ? 'flat' : 'smile', brows: down ? 'worry' : 'up', look: [.3, .4], tilt: down ? -5 : 0, R: [100, -60], hR: 'fist', L: [9, -14], seed: 9 });
    atHand('s2sp', 's2m', A.hr, 0, -30, 0, .09); popIn('s2e', t, T('c2') + .3);
  }
});

// ================= S3 flashback: Sharda aunty wins every time, more jewellery each time 💎 =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#F6E7D2"/>` + rosettes('s3r', 540, 900, .14, '#E9D2B4') + stand('s3s', SA, 540, feet(.84), .84) + SASH_ON('s3sh', 540, .84) + CROWN_ON('s3cr', 540, .84) +
    ['💎', '💎💎', '💎💎💎'].map((e, i) => `<g transform="translate(${[210, 870, 210][i]},${[640, 820, 1000][i]})"><g id="s3t${i}" opacity="0">${tagPillSVG(`${['Kitty 1', 'Kitty 2', 'Kitty 3'][i]} 👑 ${e}`)}</g></g>`).join(''),
  html: LBL('c3+0.2', 'Har baar <span class="hl">SHARDA</span> aunty 🙄', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { tf($('s3r'), 540, 900, 1, t * 6); [0, 1, 2].forEach(i => popIn(`s3t${i}`, t, T('c3') + .5 + i * .7)); life('s3s', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 4, R: [150, -110], hR: 'open', L: [9, -14], seed: 5 }); }
});

// ================= S4 Mummy brushes it off — "Main purani saree pehen lungi… mujhe kya crown chahiye 🙂" =================
addScene('c4', 'c5', {
  svg: HOME('s4') + stand('s4m', JC, 540, feet(.82), .82),
  html: BUB(540, 340, 'c4+0.5', 'Main <b>purani</b> saree pehen lungi… mujhe kya <b>crown</b> chahiye 🙂', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1200,
  upd(t) { life('s4m', t, { mouth: t > T('c4') + .5 ? talkMouth(t, t < T('c5') - .4) : 'smile', brows: 'worry', look: [0, 0], R: [120 + Math.sin(t * 6) * 20, -100], hR: 'open', L: [9, -14], seed: 9 }); }
});

// ================= S5 Krisha watches Mummy — thought cloud "Chahiye tha… 💭" =================
addScene('c5', 'c6', {
  svg: HOME('s5') + stand('s5m', JC, 740, feet(.76), .76) + stand('s5k', KS, 300, feet(.76), .76) +
    `<g transform="translate(560,400)"><g id="s5tc" opacity="0">${thoughtCloudSVG(460, 200)}<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${OL}">Chahiye tha… 💭</text></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    popIn('s5tc', t, T('c5') + .6);
    life('s5k', t, { mouth: 'flat', brows: 'worry', look: [.8, 0], tilt: 5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    life('s5m', t, { mouth: 'flat', brows: 'worry', look: [.4, .5], tilt: -4, R: [9, -14], L: [9, -14], seed: 9 });
  }
});

// ================= S6 phone "? ? ?": Saree → royal purple silk with zari ✓ — "Royal PURPLE ✨" =================
addScene('c6', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE4F6"/>` + rosettes('s6r', 640, 900, .14, '#DCC7EC') + stand('s6k', KS, 180, feet(.66), .66) +
    `<g transform="translate(660,840) scale(.66)">${phoneSVG('s6ph', 0, 0, 560, 1000, PICK('s6a'))}</g>` + EMO('s6e', 180, 520, '🤫', 60),
  html: LBL('c7', 'Royal <span class="hl">PURPLE</span>… zari wali ✨', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s6r'), 640, 900, 1, t * 6); popIn('s6e', t, T('c6') + .2);
    chipOnAR('s6a', 0, P(t, T('c6') + .5, .15)); chipOnAR('s6a', 1, P(t, T('c6') + 1.0, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c6') + 1.3, .2)));
    op($('s6a-sel'), P(t, T('c7') + .4, .2)); op($('s6a-bk'), P(t, T('c7') + 2.2, .25));
    life('s6k', t, { mouth: t > T('c7') ? 'grin' : 'smile', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 3 });
  }
});

// ================= S7 trial mirror: Mummy in royal purple, touching the pallu — "Ye… MAIN hoon? 🥹" =================
addScene('c8', 'c10', {
  svg: HOME('s7') + `<g transform="translate(330,${FLOOR})">${standMirrorSVG('s7mr')}</g>` + stand('s7m', JR, 720, feet(.8), .8) + stand('s7k', KS, 960, feet(.64), .64) +
    sparks([[330, 560], [520, 700]], 'c9+0.4'),
  html: LBL('c8', '📅 <span class="hl">Trial</span> day', 'c9') + BUB(540, 340, 'c9+0.6', 'Ye… <b>MAIN</b> hoon? 🥹', 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  init() { $('s7mr-ref').innerHTML = `<g transform="translate(0,-60) scale(-1,1)">${bust('s7mref', JR, 0, 0, .62)}</g>`; },
  upd(t) {
    const awe = t > T('c9') + .5;
    life('s7m', t, { mouth: awe ? 'o' : 'smile', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 1.5) * 3, R: awe ? [160, -150] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    life('s7k', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: t > T('c9') + 2 && t < T('c9') + 2.3, seed: 3 });
  }
});

// ================= S8 "Mummy ki kitty ka theme? 👇" — comments =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE4F6"/>` + rosettes('s8r', 540, 900, .14, '#DCC7EC') + stand('s8k', KS, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Bollywood 🎬', 'Retro 📻', 'Colour theme 🎨', 'Saree day 🥻'])}</g>`,
  html: LBL('c10', 'Mummy ki kitty ka <span class="hl">THEME</span>? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c10') + .3, .6, -60, 1100); life('s8k', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S9 the kitty party: Mummy walks in; aunties freeze (samosa mid-air 😳); Sharda aunty claps 👏 =================
addScene('c11', 'c13', {
  svg: HOME('s9') + `<g id="s9mw">${stand('s9m', JR, 0, feet(.76), .76)}</g>` + stand('s9s', SA, 680, feet(.74), .74) + stand('s9n', MA, 930, feet(.72), .72) +
    `<g id="s9sam">${samosaPlateSVG()}</g>` + EMO('s9e0', 680, 480, '😳', 56) + EMO('s9e1', 930, 500, '😳', 56) + EMO('s9cl', 680, 470, '👏', 64) +
    `<g transform="translate(540,470)"><g id="s9tag" opacity="0">${tagPillSVG('🎉 Kitty Party · ROYAL 👑')}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    popIn('s9tag', t, T('c11')); if (t > T('c12')) op($('s9tag'), 0);
    const mx = lerp(-160, 320, P(t, T('c11') + .2, 1.6, E.out)); tf($('s9mw'), mx, 0);
    life('s9m', t, { mouth: 'smile', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 2, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    const froze = t > T('c11') + 1.2, clap = t > T('c12');
    const cl = clap && Math.sin(t * 16) > 0;
    life('s9s', t, { mouth: clap ? 'grin' : (froze ? 'shock' : 'smile'), brows: 'up', look: [-.8, 0], R: clap ? (cl ? CLASP : [60, -70]) : [9, -14], hR: 'open', L: clap ? (cl ? CLASP : [60, -70]) : [9, -14], hL: 'open', seed: 5 });
    const N_ = life('s9n', t, { mouth: froze ? 'o' : 'smile', brows: 'up', look: [-.8, 0], R: [9, -14], L: [120, -80], hL: 'fist', seed: 7 });
    atHand('s9sam', 's9n', N_.hl, 0, -20, 0, .7);
    popIn('s9e0', t, T('c11') + 1.2); popIn('s9e1', t, T('c11') + 1.35); op($('s9e0'), t > T('c11') + 1.2 && !clap ? 1 : 0); popIn('s9cl', t, T('c12') + .2);
  }
});

// ================= S10 the crown goes on Mummy's head 👑; Krisha filming from the side 🥹 =================
addScene('c13', 'c14', {
  svg: HOME('s10') + stand('s10s', SA, 260, feet(.72), .72) + stand('s10m', JR, 560, feet(.8), .8) + SASH_ON('s10sh', 560, .8) + CROWN_ON('s10cr', 560, .8) +
    stand('s10k', KS, 880, feet(.7), .7) + `<g id="s10kp">${phoneSVG('s10kph', 0, 0, 560, 1000, '')}</g>` + EMO('s10e', 960, 480, '🥹', 56) + sparks([[420, 520], [700, 520]], 'c13+1.0'),
  html: LBL('c13+1.0', 'Kitty <span class="hl">QUEEN</span> 👑', '', 340, 52),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const k = P(t, T('c13') + .1, .9, E.out); tf($('s10cr'), 0, lerp(-260, 0, k)); op($('s10sh'), P(t, T('c13') + .9, .3));
    life('s10s', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: k < 1 ? [150, -140] : [9, -14], hR: 'open', L: [9, -14], seed: 5 });
    life('s10m', t, { mouth: t > T('c13') + .9 ? 'grin' : 'smile', brows: 'up', look: [0, .2], tilt: Math.sin(t * 2) * 3, closed: t > T('c13') + 1.3 && t < T('c13') + 1.6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    const K_ = life('s10k', t, { mouth: 'smile', brows: 'worry', look: [-.8, 0], R: [9, -14], L: [140, -120], hL: 'fist', seed: 3 });
    atHand('s10kp', 's10k', K_.hl, 0, -40, 0, .12); popIn('s10e', t, T('c13') + 1.0);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, PICK('s11a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c14+0.9') + flash('s11fl'),
  html: LBL('c14', 'Woh <span class="hl">app</span>? 🤔', 'c14+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c14+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11a-r${i}`), 1)); op($('s11a-sel'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c14') + .9, .3));
    const f = t - T('c14') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Mummy (purple, crown, sash) and Krisha; comment box types SAREE; logo =================
addScene('c15', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#EFE4F6"/>` + rosettes('s12r', 540, 900, .16, '#DCC7EC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12m', JR, 420, feet(.78), .78) + SASH_ON('s12sh', 420, .78) + CROWN_ON('s12cr', 420, .78) + stand('s12k', KS, 760, feet(.74), .74) + sparks([[200, 700], [920, 700]], 'c15+0.2') +
    `<g transform="translate(540,470)"><g data-t="c15+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c15', 'Mummy ke liye bhi <span class="hl">saree</span> 🥻', '', 320, 42) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12m', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: WAVE(t, T('c15')), hR: 'open', L: [9, -14], seed: 3 });
    commentType('s12cb', t, T('c15') + 1.0, 'SAREE', 700, 7);
  }
});

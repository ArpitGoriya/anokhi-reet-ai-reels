// ===== Beta ka 1st birthday… par photos mein Mummy bhi toh hai 😅 (female voice) =====
// New mom Krisha (KRISHA_B .home / .mint) narrates; husband Amit (AMIT_B); baby Vihaan (babySVG); relatives MAUSI_G,
// CHACHI_G. Warm and supportive, no weight jokes (brief). Full bodies in every scene. App = "ek app" / "? ? ?" until
// the reveal. No amounts.
const KR = KRISHA_B, AM = AMIT_B;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const MINIPHONE = id => `<g id="${id}"><rect x="-24" y="-42" width="48" height="84" rx="9" fill="#2E2E33" stroke="${OL}" stroke-width="3"/><rect x="-18" y="-34" width="36" height="64" rx="4" fill="#BFE3F2"/></g>`;
const BABY = id => `<g id="${id}w">${babySVG(id, 1)}</g>`;
// hold the baby on the left hip / arm of `who` (hand A.hl), scaled to the parent
const onHip = (bid, who, A, sc, t, mood = 'happy') => { atHand(bid + 'w', who, A.hl, 14 * sc, -30 * sc, 0, .6 * sc / .75); babyMood(bid, t, mood); };
const HOLD = [70, -120]; // a carrying arm
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
const PICK = id => arPickScreen(id, { mystery: true, chips: ['🎉 Birthday', 'Anarkali', 'Size'], pick: 1, looks: [{ c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, ANARKALI_B, { c: '#F6A98E', d: '#E08A6F', dupatta: '#F8D8C8' }, { c: '#7C5CC4', d: '#5E43A0', dupatta: '#C9BEF0' }] });
const TABLE = (x, y) => `<g transform="translate(${x},${y})"><rect x="-150" y="0" width="300" height="24" rx="8" fill="${C.woodLight}" stroke="${OL}" stroke-width="5"/><path d="M-120,24 V180 M120,24 V180" stroke="${C.woodDark}" stroke-width="16"/></g>`;

// ================= S1 the party: Amit holds the baby by the "1" cake, relatives click photos; Krisha at the edge in her t-shirt =================
addScene(0, 'c3', {
  svg: birthdayRoomBG('s1r') + TABLE(560, FLOOR - 140) + `<g transform="translate(560,${FLOOR - 140}) scale(.7)">${birthdayCakeSVG(1)}</g>` +
    stand('s1mu', MAUSI_G, 150, feet(.62), .62) + `<g id="s1ph">${MINIPHONE('s1m')}</g>` + stand('s1a', AM.party, 360, feet(.64), .64) + BABY('s1b') +
    stand('s1k', KR.home, 900, feet(.62), .62) + EMO('s1e', 900, 560, '😅', 70) + flash('s1fl'),
  html: `<div class="title" style="top:330px;font-size:46px" data-t="-1">Baby ka 1st birthday…<br>aur <span class="g">MUMMY?</span> 😅</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const M = life('s1mu', t, { mouth: 'grin', brows: 'up', look: [.6, 0], R: [100, -150], hR: 'fist', L: CLASP, hL: 'open', seed: 8 }); atHand('s1ph', 's1mu', M.hr, 0, -20, 0, 1);
    const A = life('s1a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], L: HOLD, hL: 'open', R: [150, -40], hR: 'open', seed: 5 }); onHip('s1b', 's1a', A, .64, t);
    life('s1k', t, { mouth: 'smile', brows: 'worry', look: [-.6, 0], tilt: -4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    const f = (t + .3) % 1.2; op($('s1fl'), f < .12 ? (1 - f / .12) * .5 : 0); popIn('s1e', t, T('c2') + .2);
  }
});

// ================= S2 home: Krisha holds an old kurti up to the mirror — "Purane kapde FIT nahi 🙈" =================
addScene('c3', 'c4', {
  svg: HOME('s2h') + `<g transform="translate(780,${FLOOR + 30})">${standMirrorSVG('s2m')}</g>` + stand('s2k', KR.home, 400, feet(.8), .8) + `<g id="s2ku">${kurtiSVG('#E8714A', '#C95A36', 1.6)}</g>`,
  html: LBL('c3', 'Purane kapde <span class="hl">FIT</span> nahi 🙈', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { $('s2m-ref').innerHTML = `<g transform="translate(0,-130) scale(.62)">${bust('s2rf', KR.home, 0, 0, 1)}</g>`; },
  upd(t) {
    const A = life('s2k', t, { mouth: t > T('c3') + 1.2 ? 'flat' : 'smile', brows: t > T('c3') + 1.2 ? 'worry' : 'up', look: [.7, 0], R: [140, -100], hR: 'fist', L: CLASP, hL: 'open', seed: 3 });
    atHand('s2ku', 's2k', A.hr, 30, 40, 0, 1);
  }
});

// ================= S3 she picks up her phone; the baby on her hip starts crying — "Shopping ka TIME? 😂" =================
addScene('c4', 'c5', {
  svg: HOME('s3h') + stand('s3k', KR.home, 540, feet(.84), .84) + BABY('s3b') + `<g id="s3ph">${MINIPHONE('s3m')}</g>` + EMO('s3e', 860, 560, '😭', 80),
  html: LBL('c4', 'Shopping ka <span class="hl">TIME?</span> 😂', '', 330, 48),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    const cry = t > T('c4') + .8;
    const A = life('s3k', t, { mouth: cry ? 'worry' : 'smile', brows: cry ? 'worry' : 'up', look: cry ? [-.6, 0] : [.5, .3], L: HOLD, hL: 'open', R: [100, -150], hR: 'fist', seed: 3 });
    onHip('s3b', 's3k', A, .84, t, cry ? 'cry' : 'happy'); atHand('s3ph', 's3k', A.hr, 0, -20, 0, 1);
    if (cry) tf($('s3bw'), toScene('s3k', A.hl)[0] + 8 + Math.sin(t * 30) * 3, toScene('s3k', A.hl)[1] - 25, .6 * .84 / .75);
    popIn('s3e', t, T('c4') + .9);
  }
});

// ================= S4 the month's list: Diapers ✓ Toys ✓ Party ✓ Outfit? ❌ =================
addScene('c5', 'c6', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s4r', 540, 900, .14, C.goldTan) +
    `<g transform="translate(720,780) scale(1.7)"><g id="s4l" opacity="0">${todoListSVG('Is mahine', ['Diapers 🍼 ✓', 'Toys 🧸 ✓', 'Party 🎈 ✓', 'Outfit? ❌'])}</g></g>` +
    stand('s4k', KR.home, 230, feet(.74), .74) + BABY('s4b'),
  html: LBL('c5', 'Naya outfit? <span class="hl">Budget</span> bhi nahi 😩', '', 330, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    tf($('s4r'), 540, 900, 1, t * 6); popIn('s4l', t, T('c5') + .2);
    const A = life('s4k', t, { mouth: 'flat', brows: 'worry', look: [.7, -.2], L: HOLD, hL: 'open', R: CLASP, hR: 'open', seed: 3 }); onHip('s4b', 's4k', A, .74, t);
  }
});

// ================= S5 Amit with the baby — "Ek app pe dekh, aaram se le le 📲" =================
addScene('c6', 'c8', {
  svg: HOME('s5h') + stand('s5k', KR.home, 330, feet(.78), .78) + stand('s5a', AM.home, 760, feet(.82), .82) + BABY('s5b'),
  html: BUB(740, 330, 'c6', 'Ek <b>app</b> pe dekh… 📲', 40, 'c7-0.05') + BUB(700, 330, 'c7', 'Aaram se <b>rent</b> pe le le 😌', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const A = life('s5a', t, { mouth: talkMouth(t, t < T('c8') - .3), brows: 'up', look: [-.7, 0], L: HOLD, hL: 'open', R: [150, -60], hR: 'point', seed: 5 }); onHip('s5b', 's5a', A, .82, t);
    life('s5k', t, { mouth: t > T('c7') ? 'smile' : 'o', brows: 'up', look: [.7, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S6 night: the baby asleep on the bed; Krisha finds a comfortable mint anarkali on the "? ? ?" app =================
addScene('c8', 'c10', {
  svg: girlsBedroomBG('s6') + nightOverlaySVG('s6nv', 760, 820, 560) + `<g transform="translate(220,${FLOOR - 220}) rotate(-80)">${BABY('s6b')}</g>` +
    stand('s6k', KR.home, 470, feet(.72), .72) + `<g transform="translate(800,860) scale(.66)">${phoneSVG('s6p', 0, 0, 560, 1000, PICK('s6a'))}</g>`,
  html: LBL('c8', 'Baby <span class="hl">so raha</span> tha… 😴', 'c9-0.05', 330, 44) + LBL('c9', 'Ek <span class="hl">comfortable</span> anarkali 💚 · 📅 trial', '', 330, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    babyMood('s6b', t, 'sleep');
    life('s6k', t, { mouth: 'smile', brows: 'up', look: [.7, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
    chipOnAR('s6a', 0, P(t, T('c9') - .4, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c9'), .2)));
    op($('s6a-sel'), P(t, T('c9') + .8, .2)); op($('s6a-bk'), P(t, T('c9') + 1.6, .25));
  }
});

// ================= S7 the trial: Krisha in the mint anarkali, smiling; Amit outside with the baby 👍 — "1 ghanta, sirf MERE liye 🥹" =================
addScene('c10', 'c11', {
  svg: trialRoomBG('s7t') + stand('s7k', KR.mint, 380, feet(.8), .8) + stand('s7a', AM.home, 800, feet(.76), .76) + BABY('s7b') + sparks([[200, 560], [560, 600]], 'c10+0.3'),
  html: LBL('c10', '1 ghanta, sirf <span class="hl">MERE</span> liye 🥹', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    life('s7k', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], tilt: Math.sin(t * 2) * 5, R: [150, -150], hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    const A = life('s7a', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], L: HOLD, hL: 'open', R: [150, -40], hR: 'thumb', seed: 5 }); onHip('s7b', 's7a', A, .76, t);
  }
});

// ================= S8 "New moms, pehle function mein kya pehna? 👇" — comments =================
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F5EE"/>` + rosettes('s8r', 540, 900, .14, '#A9D9C4') + stand('s8k', KR.home, 220, feet(.7), .7) + BABY('s8b') +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Jo fit aaya 😅', 'Purana kurta 🙈', 'Rent kiya 😎', 'Yaad hi nahi 😂'])}</g>`,
  html: LBL('c11', 'New moms, pehle function mein <span class="hl">kya pehna?</span> 👇', '', 330, 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c11') + .4, .6, -60, 1100);
    const A = life('s8k', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], L: HOLD, hL: 'open', R: [150, -150], hR: 'point', seed: 3 }); onHip('s8b', 's8k', A, .7, t);
  }
});

// ================= S9 the party: Krisha in the mint anarkali holding the baby, glowing ✨ — "Mummy toh baby se zyada GLOW kar rahi hai! 😍" =================
addScene('c13', 'c15', {
  svg: birthdayRoomBG('s9r', '', { noBanner: true }) + `<circle cx="540" cy="900" r="380" fill="url(#glow)" opacity=".7"/>` + stand('s9mu', MAUSI_G, 170, feet(.66), .66) + stand('s9k', KR.mint, 540, feet(.8), .8) + BABY('s9b') +
    stand('s9ch', CHACHI_G, 910, feet(.66), .66) + sparks([[380, 640], [700, 620], [420, 1020], [680, 1040]], 'c13+0.2'),
  html: LBL('c13', 'Party mein… sab <span class="hl">rishtedaar</span> 👀', 'c14-0.05', 330, 42) + BUB(540, 330, 'c14', 'Mummy toh baby se zyada <b>GLOW</b> kar rahi hai! 😍', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    const A = life('s9k', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: 3, L: HOLD, hL: 'open', R: [150, -40], hR: 'open', seed: 3 }); onHip('s9b', 's9k', A, .8, t);
    const talk = t > T('c14');
    life('s9mu', t, { mouth: talk ? talkMouth(t, t < T('c15') - .3) : 'o', brows: 'up', look: [.8, 0], R: talk ? [150, -150] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 8 });
    life('s9ch', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], L: [150, -150], hL: 'open', R: CLASP, hR: 'open', seed: 9 });
  }
});

// ================= S10 the photo strip: family photos, Krisha smiling in each — "Har photo mein MAIN bhi 🥹" =================
const SHOTS = [[KR.mint, true, '#FDEFF4'], [KR.mint, false, '#E6F5EE'], [KR.mint, true, '#FFF2DF']];
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#FDEFF4"/>` + rosettes('s10r', 540, 900, .14, '#F2B6C4') +
    SHOTS.map(([lk, withA, bg], i) => `<g transform="translate(${200 + i * 340},780) rotate(${(i - 1) * 5})"><g id="s10f${i}" opacity="0">${lookFrameSVG(['Cake 🎂', 'Family 💚', 'Us 🥹'][i], 300, 420, bg)}` +
      (withA ? stand(`s10a${i}`, AM.party, 50, 210 - 55 - 372 * .3, .3) : stand(`s10mu${i}`, MAUSI_G, 55, 210 - 55 - 372 * .3, .3)) + stand(`s10k${i}`, lk, -45, 210 - 55 - 372 * .3, .3) + `</g></g>`).join(''),
  html: LBL('c15', 'Har photo mein <span class="hl">MAIN</span> bhi 🥹', '', 330, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6);
    for (let i = 0; i < 3; i++) { popIn(`s10f${i}`, t, T('c15') + .2 + i * .4); life(`s10k${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], R: CLASP, L: CLASP, seed: i });
      if (SHOTS[i][1]) life(`s10a${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], seed: i + 4 }); else life(`s10mu${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], seed: i + 6 }); }
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, PICK('s11a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.9') + flash('s11fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s11a-r${i}`), 1)); op($('s11a-sel'), 1); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c16') + .9, .3));
    const f = t - T('c16') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Krisha in mint with the baby, and Amit (full body); comment box types OUTFIT; logo =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E6F5EE"/>` + rosettes('s12r', 540, 900, .16, '#A9D9C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12k', KR.mint, 400, feet(.8), .8) + BABY('s12b') + stand('s12a', AM.party, 720, feet(.8), .8) + sparks([[130, 640], [950, 640]], 'c17+0.2') +
    `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c17', 'Har function ke liye <span class="hl">comfortable</span> look 💚', '', 320, 38) +
    `<img id="s12wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    const A = life('s12k', t, { mouth: 'grin', brows: 'up', look: [.3, 0], L: HOLD, hL: 'open', R: WAVE(t, T('c17')), hR: 'open', seed: 3 }); onHip('s12b', 's12k', A, .8, t);
    life('s12a', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 5 });
    commentType('s12cb', t, T('c17') + 1.2, 'OUTFIT', 700, 7);
  }
});

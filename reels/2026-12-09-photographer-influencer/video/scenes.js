// ===== Photographer bola: "Aap har shaadi mein ALAG designer lehenga?! Influencer ho kya?" (cream-gold marigold arch;
// blue-home flashback in full colour; female voice). Riya (RIYA_I) narrates; photographer Mehul (MEHUL_P, green cap).
// The app stays "ek app" / "? ? ?" until the reveal before the CTA. No prices or amounts (brand).
const RI = RIYA_I, LILAC_B = dress(RIYA_I.lilac, { cape: null }); // busts: no hanging cape panels
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 38) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const WED = id => archStageBG(id, { wall: '#F6E7C8', low: '#EFD9AE', carpet: '#7A1B2A', lights: 300 });
const tagSVG = (x, y, at, txt, col = C.red) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><rect x="-130" y="-28" width="260" height="56" rx="28" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
  `<text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${col}">${txt}</text></g></g>`;
const LOOKS3 = [{ c: '#A8E0C8', d: '#84C7AA', dupatta: '#E6F6EE' }, { c: '#C0262D', d: '#97151B', dupatta: '#F2C14E' }, { c: '#B793D6', d: '#9A76BC', dupatta: '#E3D2F2' }];
const SHOTS = ['c17', 'c18', 'c19'];
const SHOT_TXT = ['Function 1 · <span class="hl">Mint lehenga</span> 💚', 'Function 2 · <span class="hl">Red saree</span> ❤️', 'Function 3 · <span class="hl">Lilac Indo-western</span> 💜'];

// ================= S1 wedding arch: Mehul lowers his camera, squints, points — "Influencer ho kya? 😳📸" =================
addScene(0, 'c6', {
  svg: WED('s1') + `<circle cx="330" cy="800" r="340" fill="url(#glow)" opacity=".7"/>` + stand('s1p', RI.lilac, 320, feet(.8), .8) + stand('s1h', MEHUL_P, 790, feet(.8), .8) +
    `<g id="s1cam">${cameraSVG()}</g>` + sparks([[180, 560], [470, 540]], '0.3'),
  html: `<div class="title" style="top:380px;font-size:60px;-webkit-text-stroke-color:#4a0002" data-t="c3">Har function mein <span class="g">ALAG</span> designer?!<br>Influencer ho kya? 😳📸</div>`,
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const down = P(t, T('c2'), .5, E.io), talk = t > T('c3');
    const H_ = life('s1h', t, { mouth: talk ? talkMouth(t, true) : (down > .5 ? 'shock' : 'flat'), brows: 'up', squint: down > .5 && !talk ? .6 : 0, look: [-.9, 0],
      R: [lerp(150, 60, down), lerp(-170, -40, down)], hR: 'fist', L: talk ? [150, -60] : [9, -14], hL: 'point', seed: 7 });
    atHand('s1cam', 's1h', H_.hr, -20, -10, 0, .8);
    life('s1p', t, { mouth: talk ? 'o' : 'smile', brows: 'up', look: [.9, 0], tilt: 3, L: [9, -14], R: CLASP, hR: 'open', seed: 1 });
  }
});

// ================= S2 "Sach? End mein twist hai 👀" — Riya smiles knowingly =================
addScene('c6', 'c8', {
  svg: WED('s2') + `<circle cx="540" cy="800" r="380" fill="url(#glow)" opacity=".7"/>` + stand('s2p', RI.lilac, 540, feet(.86), .86) + sparks([[330, 560], [760, 560]], 'c7'),
  html: pillH(540, 330, 'c6', 'Sach? <span class="hl">End mein twist hai</span> 👀', 'gold'),
  noWm: true, cam: [1.02, 1.08], fy: 760,
  upd(t) { life('s2p', t, { mouth: 'smirk', brows: 'sure', squint: .3, look: [0, 0], wink: t > T('c7') + .3 && t < T('c7') + .9, tilt: 5, L: [9, -14], R: [150, -60], hR: 'point', seed: 1 }); }
});

// ================= S3 flashback (full colour): three invites pop on her phone — "⏪ Is season…" =================
addScene('c8', 'c10', {
  svg: blueHomeBG('s3') + stand('s3p', RI.home, 300, feet(.84), .84) + `<g id="s3ph">${phoneSVG('s3pp', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FFF6E6"/>`)}</g>` +
    [0, 1, 2].map(i => `<g transform="translate(${700 + (i - 1) * 40},${560 + i * 210})"><g data-t="c9+${(i * .25).toFixed(2)}" data-k="pop">` +
      `<rect x="-170" y="-80" width="340" height="160" rx="22" fill="#7A1B2A" stroke="${OL}" stroke-width="5"/><rect x="-154" y="-64" width="308" height="128" rx="14" fill="none" stroke="${C.gold}" stroke-width="4"/>` +
      `<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">Function ${i + 1} 💌</text></g></g>`).join('') + flashbackFrameSVG(),
  html: pillH(540, 330, 'c8', '⏪ 1 shaadi · <span class="hl">3 functions</span>', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    const P3 = life('s3p', t, { mouth: t > T('c9') + .4 ? 'o' : 'smile', brows: 'up', look: [.6, -.2], R: [60, -110], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s3ph', 's3p', P3.hr, 10, -60, 0, .2);
  }
});

// ================= S4 the almari: "Sabne dekha ✓" "Photos mein ✓" "Repeat ❌" — Riya 😩 =================
const ALM = [[C.pink, C.pinkDark], [C.teal, C.tealDark], [C.marigold, '#C9821E']];
addScene('c10', 'c13', {
  svg: blueHomeBG('s4', { winX: 2000, frameX: 2000 }) + almirahSVG('a4', 700, FLOOR + 62, 1.05) + stand('s4p', RI.home, 250, feet(.82), .82) +
    tagSVG(700, 1030, 'c11', 'Sabne dekha ✓') + tagSVG(700, 1100, 'c11+0.4', 'Photos mein ✓') + tagSVG(700, 1170, 'c12', 'Repeat ❌') + flashbackFrameSVG(),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 820,
  init() { $('a4-inside').innerHTML = ALM.map(([c, d], i) => `<g transform="translate(${-90 + i * 90},-360)">${lehengaHangerSVG('', { c, d, dupatta: '#FFF0F5' }, .4)}</g>`).join(''); },
  upd(t) {
    const open = P(t, T('c10') + .1, .5, E.out);
    tf($('a4-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($('a4-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1);
    const sad = t > T('c12');
    life('s4p', t, { mouth: sad ? 'sad' : 'o', brows: sad ? 'worry' : 'up', look: [.8, 0], tilt: sad ? -5 : 0, L: sad ? [150, -170] : [9, -14], R: sad ? [150, -170] : [9, -14], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S5 "3 naye designer outfits? 😱" — Riya shakes her head — "Budget: NAHI 🙅‍♀️" =================
addScene('c13', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#EAF4FA"/>` + rosettes('s5r', 540, 820, .12, '#3E8EC4') +
    `<g transform="translate(540,640)"><g data-t="c13" data-k="pop"><rect x="-360" y="-180" width="720" height="360" rx="34" fill="#fff" stroke="${OL}" stroke-width="6"/>` +
    LOOKS3.map((lk, i) => `<g transform="translate(${-200 + i * 200},-80)">${lehengaHangerSVG('', lk, .42)}</g>`).join('') +
    `<text y="145" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">3 naye designer outfits? 😱</text></g></g>` +
    bust('s5p', RI.home, 540, FLOOR + 230, 1.1) + flashbackFrameSVG(),
  html: pillH(540, 330, 'c14', 'Budget: <span class="hl">NAHI</span> 🙅‍♀️', 'maroon'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1420,
  upd(t) {
    tf($('s5r'), 540, 820, 1, t * 6);
    const no = t > T('c14');
    life('s5p', t, { pivot: 0, mouth: no ? 'flat' : 'shock', brows: no ? 'worry' : 'up', look: [0, 0], tilt: no ? Math.sin(t * 9) * 7 : 0, L: [9, -14], R: [9, -14], seed: 1 });
  }
});

// ================= S6 "Asli TWIST! 🔥" =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s6r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c15+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c15">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 860, 1, t * 8); }
});

// ================= S7 back at the wedding: Mehul turns his camera screen towards Riya =================
addScene('c16', 'c17', {
  svg: WED('s7') + stand('s7p', RI.lilac, 300, feet(.8), .8) + stand('s7h', MEHUL_P, 780, feet(.8), .8) + `<g id="s7cam">${cameraSVG()}</g>`,
  html: pillH(540, 330, 'c16', '📸 Camera <span class="hl">dikhaya</span>', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const turn = P(t, T('c16') + .2, .6, E.io);
    const H_ = life('s7h', t, { mouth: 'smile', brows: 'up', look: [-.9, 0], R: [lerp(60, 110, turn), lerp(-40, -80, turn)], hR: 'fist', L: [9, -14], seed: 7 });
    atHand('s7cam', 's7h', H_.hr, -30, -10, 0, lerp(.8, 1, turn));
    life('s7p', t, { mouth: 'smile', brows: 'up', look: [.9, 0], L: [9, -14], R: [9, -14], seed: 1 });
  }
});

// ================= S8 the camera screen flips: 1/3 mint · 2/3 red saree · 3/3 lilac — Riya smiles knowingly =================
const BG3 = ['#E6F6EE', '#FCE1DC', '#EFE6F8'];
addScene('c17', 'c20', {
  svg: WED('s8') + `<rect width="${W}" height="${H}" fill="#2A1A14" opacity=".35"/>` +
    `<g transform="translate(520,720) scale(1.35)"><g data-t="c17-0.2" data-k="pop">${dslrBackSVG('s8d', [lookPhoto('s8l0', RI.mint, 'Mint lehenga · 1/3 💚', BG3[0]), lookPhoto('s8l1', RI.saree, 'Red saree · 2/3 ❤️', BG3[1]), lookPhoto('s8l2', LILAC_B, 'Lilac Indo-western · 3/3 💜', BG3[2])], 620)}</g></g>` +
    bust('s8p', LILAC_B, 860, FLOOR + 260, .9),
  html: SHOTS.map((a, i) => pillH(540, 330, a, SHOT_TXT[i], 'gold', i < 2 ? `${SHOTS[i + 1]}-0.05` : '')).join(''),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1420,
  upd(t) {
    let cur = -1; SHOTS.forEach((a, i) => { if (t >= T(a)) cur = i; });
    dslrShow('s8d', 3, cur, cur >= 0 ? (t - T(SHOTS[cur])) / .35 : 1);
    life('s8p', t, { pivot: 0, mouth: 'smirk', brows: 'sure', squint: .3, look: [-.8, -.3], tilt: 4, L: [9, -14], R: [9, -14], seed: 1 });
    ['s8l0', 's8l1', 's8l2'].forEach((id, i) => face(id, t, { mouth: 'grin', brows: 'up', seed: i }));
  }
});

// ================= S9 Riya's phone: "? ? ? · My Rentals" — Rented ✓ ✓ ✓ — "Teeno RENT pe 😎" =================
addScene('c20', 'c22', {
  svg: WED('s9') + `<rect width="${W}" height="${H}" fill="#2A1A14" opacity=".3"/>` +
    `<g transform="translate(560,820) scale(.9)"><g data-t="c20" data-k="pop">${phoneSVG('s9ph', 0, 0, 560, 1000, rentalsScreen('s9r', LOOKS3, ['Function 1', 'Function 2', 'Function 3'], { mystery: true }))}</g></g>` +
    stand('s9p', RI.lilac, 150, feet(.6), .6),
  html: pillH(540, 300, 'c21', 'Teeno <span class="hl">RENT</span> pe 😎', 'green'),
  noWm: true, cam: [1, 1.04], fy: 830, capY: 1420,
  upd(t) {
    for (let i = 0; i < 3; i++) op($(`s9r-r${i}`), P(t, T('c20') + .3 + i * .35, .25, E.out));
    life('s9p', t, { mouth: 'grin', brows: 'up', look: [.8, -.2], R: [80, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S10 split card: "Khareedti toh: 3 outfits, 1-1 baar ❌" / "Rent pe: 3 looks, no repeat ✅" =================
const panelTitle = (a, b, col) => `<text x="540" y="430" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${col}">${a}</text><text x="540" y="490" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="${C.text}">${b}</text>`;
const leftP = `<rect width="${W}" height="${H}" fill="#F6E1D6"/>` + panelTitle('Khareedti toh', '3 outfits, 1-1 baar ❌', C.red) +
  LOOKS3.map((lk, i) => `<g transform="translate(540,${640 + i * 200}) "><g opacity=".55">${lehengaHangerSVG('', lk, .55)}</g><text x="120" y="10" font-family="Inter" font-weight="900" font-size="40" fill="${C.red}">1x</text></g>`).join('');
const rightP = `<rect width="${W}" height="${H}" fill="#E6F6EE"/>` + panelTitle('Rent pe', '3 looks, no repeat ✅', C.emeraldDark) +
  LOOKS3.map((lk, i) => `<g transform="translate(540,${640 + i * 200})">${lehengaHangerSVG('', lk, .55)}<text x="120" y="10" font-family="Inter" font-weight="900" font-size="40" fill="${C.emeraldDark}">✓</text></g>`).join('');
addScene('c22', 'c25', {
  svg: splitPanel(-1, 's10L', leftP) + splitPanel(1, 's10R', rightP) + splitLineSVG('s10line'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1420,
  upd(t) {}
});

// ================= S11 Mehul leans in, whispering: "Meri wife ko bhi bata do…" — Riya laughs — "Photographer bhi FAN ho gaya 😂📸" =================
addScene('c25', 'c30', {
  svg: WED('s11') + stand('s11p', RI.lilac, 330, feet(.82), .82) + stand('s11h', MEHUL_P, 720, feet(.84), .84) + `<g id="s11cam">${cameraSVG()}</g>`,
  html: bub(540, 330, 880, 'c27', 'c29+0.4', '"Madam… meri <span class="hl">wife</span> ko bhi bata do, woh har shaadi se pehle mujhse <span class="hl">ladti</span> hai" 😭😂', 36) +
    `<div class="title" style="top:330px;font-size:56px" data-t="c29+0.4">Photographer bhi <span class="g">FAN</span> ho gaya 😂📸</div>`,
  noWm: true, cam: [1, 1.06], fy: 800,
  upd(t) {
    const lean = P(t, T('c26'), .5, E.io), wh = t > T('c27') && t < T('c29') + .4;
    const H_ = life('s11h', t, { mouth: wh ? talkMouth(t, true) : 'smile', brows: wh ? 'worry' : 'up', look: [-.9, 0], lean: -5 * lean, tilt: -6 * lean,
      R: [lerp(9, 150, lean), lerp(-14, -170, lean)], hR: 'open', L: [60, -40], hL: 'fist', seed: 7 });
    atHand('s11cam', 's11h', H_.hl, 10, -10, 0, .75);
    const laugh = t > T('c29') + .2;
    life('s11p', t, { mouth: laugh ? 'grin' : 'smile', brows: 'up', closed: laugh && Math.sin(t * 12) > 0, look: [.9, 0], tilt: laugh ? Math.sin(t * 10) * 5 : 0, y: laugh ? hop(t % .5, 0, 8, .5) : 0, L: laugh ? CLASP : [9, -14], R: laugh ? CLASP : [9, -14], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S12 the reveal: "Aur woh app?" — the ? ? ? header flips to Anokhi Reet =================
addScene('c30', 'c31+0.8', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".5"/>` +
    `<g transform="translate(600,860) scale(.82)"><g data-t="c30" data-k="pop">${phoneSVG('s12ph', 0, 0, 560, 1000, rentalsScreen('s12a', LOOKS3, ['Function 1', 'Function 2', 'Function 3'], { mystery: true }))}</g></g>` +
    stand('s12p', RI.lilac, 170, feet(.6), .6) + sparks([[300, 520], [880, 520], [260, 1220], [900, 1200], [600, 420]], 'c31') + flash('s12fl'),
  html: pillH(540, 340, 'c30', 'Woh <span class="hl">app</span>? 🤔', 'gold', 'c31-0.05') +
    `<div class="title" style="top:340px;font-size:88px" data-t="c31">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1420,
  upd(t) {
    tf($('s12r'), 540, 860, 1, t * 8);
    const rv = t > T('c31');
    op($('s12a-real'), P(t, T('c31'), .2)); for (let i = 0; i < 3; i++) op($(`s12a-r${i}`), 1);
    const fl = t - T('c31'); op($('s12fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .8 : 0);
    life('s12p', t, { mouth: rv ? 'grin' : 'smile', brows: 'up', look: [.8, -.3], wink: rv && t > T('c31') + .5, R: [80, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S13 end card: logo, "Har shaadi mein naya designer look 👗", comment box typing OUTFIT; Riya full-body in lilac =================
addScene('c31+0.8', 9999, {
  svg: `<defs><linearGradient id="s13g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4EDFB"/><stop offset="1" stop-color="#D9C6EE"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s13g)"/>` +
    rosettes('s13r', 540, 760, .16, '#9A76BC') + `<g transform="translate(540,676)"><g data-t="c34" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>` +
    sparks([[150, 560], [930, 560]], 'c31+0.9') + stand('s13p', RI.lilac, 540, feet(.56), .56),
  html: `<img id="s13wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:540px;width:820px;font-size:42px" data-t="c32">Har shaadi mein <span class="hl">naya designer look</span> 👗</div>` +
    pillH(540, 1275, 'c34+0.3', 'Comment <span class="hl">OUTFIT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1385,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 760, 1, t * 5);
    commentType('s13cb', t, T('c34') + .2, 'OUTFIT', 700, 7);
    life('s13p', t, { speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c32')), hR: 'open', seed: 1 });
  }
});

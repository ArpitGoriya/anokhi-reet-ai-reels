// ===== Dost ki shaadi, 4 functions… aur ladke ke paas sirf 1 kurta (messy boys' room + 4 venues; male voice, no music) =====
// The app is named at c14 (teammate's script), so the watermark shows from S6.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at, col = C.gold) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(26, col)}</g></g>`).join('');
const Y = YASH_R;
// the boys' room: grey-blue wall, a bed, a chair heaped with clothes
const boysRoom = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noPlant: true }, o))
  .replace(`fill="${C.wall}"`, 'fill="#DCE4EA"').replace(`fill="${C.wallLow}"`, 'fill="#C9D4DD"').replace('stroke="#E2CBA6"', 'stroke="#B4C2CE"') +
  (o.noChair ? '' : chairClothesSVG(o.chairX || 930, FLOOR + 30, .8));
// the almari's insides: one kurta, an old blazer, two folded jeans
const boyInside = () => `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/>` +
  `<g transform="translate(-70,-380)">${sherwaniHangerSVG('', '#F2EADF', '#D8CDBE', .42)}</g><g transform="translate(70,-380)">${sherwaniHangerSVG('', '#6B5240', '#4E3A2C', .42)}</g>` +
  [0, 1].map(i => `<rect x="-90" y="${-150 + i * 34}" width="180" height="32" rx="8" fill="#4A6FA5" stroke="${OL}" stroke-width="4"/>`).join('');
const girlInside = () => `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/>` +
  [[C.pink, C.pinkDark], ['#F7C548', '#D9A52E'], [C.teal, C.tealDark], ['#7A4FA0', '#5D3A7E'], [C.lehenga, C.lehengaDark], [C.emerald, C.emeraldDark], ['#F28C7A', '#D9705F'], ['#8EC5EC', '#6DA8D2'], ['#E3CFAE', '#C8B28E'], [C.marigold, '#C9821E']]
    .map(([c, d], i) => `<g transform="translate(${-128 + (i % 5) * 64},${i < 5 ? -420 : -200})">${coveredLehengaSVG(c, d, .2)}</g>`).join('');
const VEN = { haldi: () => weddingBG({ wall: '#FFF1B8', low: '#FBE08A', drape: '#F2C14E', carpet: '#E8A33A' }), sangeet: id => sangeetStageBG(id), shaadi: () => weddingBG(), reception: id => receptionBG(id) };

// ================= S1 hook: split — her almari bursting with outfits "10 outfits 💃" | Yash with one crumpled kurta "1 kurta 😅" =================
addScene(0, 'c4', {
  svg: `<rect width="540" height="${H}" fill="#F9DCE4"/><rect x="540" width="540" height="${H}" fill="#DCE4EA"/>` + floorSVG('#A47648') +
    almirahSVG('s1a', 200, FLOOR + 20, .82) + stand('s1g', GIRL_10, 430, feet(.6), .6) +
    `<g transform="translate(110,${FLOOR - 10})"><g data-t="c1+0.4" data-k="pop">${coveredLehengaSVG(C.pink, C.pinkDark, .26)}</g></g>` +
    stand('s1y', Y.home, 800, feet(.72), .72) + `<g id="s1k">${crumpledKurtaSVG()}</g>` +
    `<rect x="534" y="0" width="12" height="${H}" fill="#fff" stroke="${OL}" stroke-width="4"/>`,
  html: `<div class="title" style="top:300px;font-size:60px" data-t="-1">Ladke ke paas sirf <span class="g">1 KURTA</span> 😂</div>` +
    pillH(270, 430, 'c1', '10 outfits 💃', 'gold') + pillH(810, 430, 'c2', '1 kurta 😅', 'maroon') + pillH(810, 520, 'c3+0.2', 'Press bhi nahi 😩', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820,
  init() { $('s1a-inside').innerHTML = girlInside(); },
  upd(t) {
    tf($('s1a-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s1a-dR'), 0, 0, .13, 0, 150, 0, 1);
    life('s1g', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [9, -14], L: [150, -40], hL: 'open', seed: 2 });
    const B = life('s1y', t, { speak: t > T('c2'), mouth: t < T('c2') ? 'flat' : undefined, brows: 'worry', look: t > T('c3') ? [0, 0] : [-.6, -.4], tilt: -4, R: [80, -150], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s1k', 's1y', B.hr, -60, 0, Math.sin(t * 3) * 4, .62);
  }
});

// ================= S2 the invite: "Rohit weds Simran 💍" — Haldi 💛 Sangeet 💃 Wedding ❤️ Reception ✨ =================
const EV = [['💛', 'Haldi'], ['💃', 'Sangeet'], ['❤️', 'Wedding'], ['✨', 'Reception']], EVT = ['c6', 'c6+0.6', 'c6+1.2', 'c6+1.8'];
const invite = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FFF2DF"/>` + `<rect x="-230" y="-330" width="460" height="420" rx="20" fill="none" stroke="${C.gold}" stroke-width="6"/><rect x="-214" y="-314" width="428" height="388" rx="14" fill="none" stroke="${C.red}" stroke-width="3"/>` +
  `<text y="-250" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="${C.brown || '#7A5C2E'}">Shaadi ka invite 💌</text>` +
  `<text y="-150" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${C.red}">Rohit</text><text y="-90" text-anchor="middle" font-family="Inter" font-weight="700" font-size="34" fill="#7A5C2E">weds</text>` +
  `<text y="-20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${C.red}">Simran 💍</text>` ;
addScene('c4', 'c7', {
  svg: boysRoom('s2') + `<g transform="translate(540,780) scale(.74)"><g data-t="c4" data-k="pop">${phoneSVG('s2p', 0, 0, 560, 1000, invite)}</g></g>` + sparks([[200, 560], [880, 600]], 'c4+0.4'),
  html: pillH(540, 300, 'c4+0.2', 'Best friend ki <span class="hl">shaadi</span> 🤵', 'gold', 'c5-0.05') +
    EV.map(([e, l], i) => pillH(i % 2 ? 865 : 205, i < 2 ? 560 : 760, EVT[i], `${l} ${e}`, i === 2 ? 'maroon' : 'gold')).join('') + pillH(540, 300, 'c5', '<span class="hl">4</span> functions 😳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 800,
});

// ================= S3 the almari: 1 kurta, 2 jeans, an old college blazer — a dust puff — "Bas itna hi 🥲" =================
addScene('c7', 'c10', {
  svg: boysRoom('s3') + almirahSVG('s3a', 330, FLOOR + 20, 1.15) + `<g transform="translate(330,520)">${dustSpecksSVG('s3d', 16)}</g>` + stand('s3y', Y.home, 760, feet(.76), .76),
  html: pillH(330, 330, 'c9+0.4', 'Bas <span class="hl">itna hi</span> 🥲', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820,
  init() { $('s3a-inside').innerHTML = boyInside(); },
  upd(t) {
    const k = P(t, T('c7') + .1, .7, E.io); tf($('s3a-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('s3a-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    dustFloat('s3d', t, 16, 380, 360);
    life('s3y', t, { speak: true, brows: t > T('c9') ? 'worry' : 'up', look: [-.9, -.2], sweat: t > T('c9') ? .5 : 0, R: [9, -14], L: [100, -60], hL: 'open', seed: 1 });
  }
});

// ================= S4 Harsh on the bed, laughing: "Bhai, tu toh har function mein SAME lagega 😂" =================
addScene('c10', 'c12', {
  svg: boysRoom('s4', { noWindow: false, winX: 80, chairX: 960 }) + bust('s4h', HARSH_Y.home, 330, FLOOR + 30, .8) + bedSVG(330, FLOOR + 40, 560, '#3E6FB5') +
    stand('s4y', Y.home, 790, feet(.74), .74) + `<g id="s4k">${crumpledKurtaSVG()}</g>`,
  html: bub(360, 420, 560, 'c11', '', '"Bhai, tu toh har function mein <span class="hl">SAME</span> lagega" 😂', 36),
  noWm: true, cam: [1, 1.04], fy: 860,
  upd(t) {
    const lol = t > T('c11') + .2;
    life('s4h', t, { pivot: 0, speak: t > T('c11'), mouth: lol ? 'big' : 'grin', brows: 'up', closed: lol && Math.floor(t * 3) % 2 === 0, look: [.8, 0], tilt: Math.sin(t * 9) * (lol ? 5 : 0), R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
    const B = life('s4y', t, { mouth: 'flat', brows: 'angry', look: [-.8, 0], R: [80, -150], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s4k', 's4y', B.hr, -60, 0, 0, .58);
  }
});

// ================= S5 the maths: "4 naye outfit = 💸💸💸💸" — Bahut kharcha 😵 — "Na bhai, na 🙅‍♂️" =================
addScene('c12', 'c14', {
  svg: boysRoom('s5', { noChair: true }) + `<g transform="translate(330,760) scale(1.05)"><g data-t="c12" data-k="pop">${calculatorSVG('s5c', '4 × 👔')}</g></g>` + stand('s5y', Y.home, 790, feet(.76), .76),
  html: pillH(400, 330, 'c12+0.3', '4 naye outfit = 💸💸💸💸', 'gold') + pillH(330, 1100, 'c12+1.3', 'Bahut <span class="hl">kharcha</span> 😵', 'maroon') +
    bub(790, 470, 360, 'c13', '', '"Na bhai, <span class="hl">na</span>" 🙅', 40),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    $('s5c-scr').textContent = t > T('c12') + 1 ? '💸💸💸💸' : '4 × 👔';
    const no = t > T('c13');
    life('s5y', t, { speak: no, mouth: no ? undefined : 'shock', brows: no ? 'sure' : 'up', look: no ? [0, 0] : [-.8, 0], tilt: no ? Math.sin(t * 14) * 7 : 0, R: no ? [130, -60] : [9, -14], hR: 'open', L: no ? [130, -60] : [9, -14], hL: 'open', seed: 1 });
  }
});

// ================= S6 he opens Anokhi Reet: 👔 Men → the results load =================
const RES = [['#F2C14E', '#D9A52E'], ['#24242B', '#16161A'], ['#F2E2C4', '#C9A24A'], ['#1F3260', '#15244A']];
const appScreen = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arHeader() +
  `<g transform="translate(0,-280)"><g data-t="c14+0.4" data-k="pop">${appStepsSVG([['👔', 'Men']], ['c15'], 440)}</g></g>` +
  RES.map(([c, d], i) => `<g transform="translate(${i % 2 ? 115 : -115},${i < 2 ? -20 : 300})"><rect x="-100" y="-140" width="200" height="280" rx="18" fill="#fff" stroke="#E6E0D9" stroke-width="4"/>` +
    `<rect x="-100" y="-140" width="200" height="280" rx="18" fill="#ECE6DE" data-t="c15+0.2" data-k="fade" data-out="c16-0.1"/><g data-t="c16+${(i * .12).toFixed(2)}" data-k="pop"><g transform="translate(0,40)">${sherwaniHangerSVG('', c, d, .5)}</g></g></g>`).join('');
addScene('c14', 'c17', {
  svg: boysRoom('s6') + stand('s6y', Y.home, 240, feet(.76), .76) + `<g id="s6ph">${phoneBackSVG(.5)}</g>` +
    `<g transform="translate(720,800) scale(.74)"><g data-t="c14+0.1" data-k="pop">${phoneSVG('s6p', 0, 0, 560, 1000, appScreen)}</g></g>` + sparks([[480, 520], [990, 540]], 'c16+0.3'),
  html: pillH(540, 300, 'c16', 'Sab <span class="hl">mil gaya</span> 🙌', 'gold'),
  cam: [1, 1.03], fy: 820,
  upd(t) {
    const B = life('s6y', t, { speak: true, brows: 'up', look: [.8, -.2], R: [100, -100], hR: 'fist', L: t > T('c16') ? [150, -60] : [9, -14], hL: 'open', y: hop(t, T('c16'), 14), seed: 1 });
    atHand('s6ph', 's6y', B.hr, 6, -40, -8);
  }
});

// ================= S7 four looks, each stamped RENT ✓: 💛 yellow kurta · 💃 black Indo-western · ❤️ ivory sherwani · ✨ navy jodhpuri =================
const LOOKS = [['💛 Haldi', 'Peela kurta', '#F2C14E', '#D9A52E', 'c17', '#FFF1B8'], ['💃 Sangeet', 'Indo-western', '#24242B', '#16161A', 'c18', '#E9DDF7'],
  ['❤️ Shaadi', 'Sherwani', '#1F7A4D', '#165C39', 'c19', '#DDF0E4'], ['✨ Reception', 'Jodhpuri suit', '#1F3260', '#15244A', 'c20', '#DCE6F5']];
const PAN = [[290, 600], [790, 600], [290, 1060], [790, 1060]];
addScene('c17', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s7r', 540, 780, .12, C.goldTan) +
    LOOKS.map(([lb, nm, c, d, at, bg], i) => `<g transform="translate(${PAN[i][0]},${PAN[i][1]})"><g data-t="${at}" data-k="pop"><rect x="-220" y="-200" width="440" height="400" rx="28" fill="${bg}" stroke="${OL}" stroke-width="5"/>` +
      `<g transform="translate(0,40)">${sherwaniHangerSVG('', c, d, .62)}</g><text y="-140" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${nm}</text></g>` + `</g>`).join('') +
    LOOKS.map((l, i) => `<g id="s7s${i}" opacity="0">${rubberStampSVG('RENT ✓', '#1E8A4C', 46)}</g>`).join(''),
  html: LOOKS.map(([lb, , , , at], i) => `<div class="pill gold" style="left:${PAN[i][0]}px;top:${PAN[i][1] - 236}px;font-size:32px" data-t="${at}">${lb}</div>`).join(''),
  cam: [1, 1.02], fy: 780, capY: 1330,
  upd(t) { tf($('s7r'), 540, 780, 1, t * 5); LOOKS.forEach((l, i) => stampIn($('s7s' + i), t, T(l[4]) + .55, PAN[i][0] + 100, PAN[i][1] + 120, -10)); }
});

// ================= S8 question: "Bhai log, aap kitne outfit repeat karte ho? 👇" — Sab 😭 · 1 kurta gang 🙋‍♂️ · Ab nahi 😎 =================
addScene('c21', 'c24', {
  svg: boysRoom('s8', { noWindow: false, winX: 80 }) + stand('s8h', HARSH_Y.home, 300, feet(.7), .7) + stand('s8y', Y.jodhpuri, 560, feet(.74), .74) + stand('s8d', DEV_Y.home, 800, feet(.7), .7),
  html: pillH(540, 310, 'c21', 'Bhai log, aap kitne outfit <span class="hl">repeat</span> karte ho? 👇', 'maroon') +
    [['Sab 😭', 240, 450, 'c22'], ['1 kurta gang 🙋‍♂️', 560, 540, 'c22+0.6'], ['Ab nahi 😎', 860, 450, 'c23']].map(([tx, x, y, at]) => bub(x, y, 300, at, '', tx, 38)).join(''),
  cam: [1, 1.03], fy: 820, tin: .3, trans: 'fade',
  upd(t) {
    life('s8h', t, { mouth: 'big', brows: 'up', look: [.6, 0], R: t > T('c22') ? [150, -40] : [9, -14], hR: 'open', seed: 3 });
    life('s8y', t, { speak: true, brows: 'sure', look: [0, -.2], R: t > T('c23') ? [150, -120] : [9, -14], hR: 'point', L: [9, -14], seed: 1 });
    life('s8d', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], L: t > T('c22') + .6 ? [150, -150] : [9, -14], hL: 'open', seed: 5 });
  }
});

// ================= S9 four quick function shots: Yash in each look; friends: "Bhai, tu toh DULHE se zyada handsome! 🔥"; Rohit mock-annoyed =================
const SHOTS = [['haldi', Y.haldi, 'c24'], ['sangeet', Y.indo, 'c24+1.0'], ['shaadi', Y.sherwani, 'c25+0.3'], ['reception', Y.jodhpuri, 'c26+0.2']];
SHOTS.forEach(([ven, look, at], i) => {
  const id = 's9' + i, end = i < 3 ? SHOTS[i + 1][2] : 'c27';
  addScene(at, end, {
    svg: VEN[ven](id) + `<circle cx="360" cy="780" r="320" fill="url(#glow)" opacity=".8"/>` + stand(id + 'y', look, 360, feet(.8), .8) +
      (i >= 2 ? stand(id + 'r', ROHIT_D, 900, feet(.7), .7) : '') + stand(id + 'h', HARSH_Y.party, i >= 2 ? 690 : 720, feet(.64), .64) + (i < 2 ? stand(id + 'd', DEV_Y.party, 920, feet(.64), .64) : '') +
      sparks([[150, 620], [560, 560]], `${at}+0.1`),
    html: pillH(360, 300, '-1', ['💛 Haldi', '💃 Sangeet', '❤️ Shaadi', '✨ Reception'][i], 'gold') +
      bub(700, 420, 560, i === 0 ? 'c25' : '-1', '', '"Bhai, tu toh <span class="hl">DULHE</span> se zyada handsome!" 🔥', 34) ,
    cam: [1, 1.05], fy: 820, tin: .12, trans: 'fade',
    upd(t) {
      life(id + 'y', t, { mouth: 'grin', brows: 'sure', look: [.4, 0], tilt: 4, R: [150, -150], hR: 'open', L: [9, -14], y: hop(t, T(at), 12), seed: 1 });
      life(id + 'h', t, { speak: true, brows: 'up', look: [-.8, 0], L: [150, -60], hL: 'point', R: [9, -14], seed: 3 });
      if (i < 2) life(id + 'd', t, { mouth: 'big', brows: 'up', look: [-.8, 0], L: [150, -150], hL: 'thumb', seed: 5 });
      else life(id + 'r', t, { mouth: 'flat', brows: 'angry', look: [-.8, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', tilt: -6, seed: 6 });
    }
  });
});

// ================= S10 the reception: Pihu glances and smiles shyly — Yash fixes his collar — "Look ka asar 😎" =================
addScene('c27', 'c29', {
  svg: receptionBG('s10') + stand('s10y', Y.jodhpuri, 330, feet(.8), .8) + stand('s10p', PIHU, 780, feet(.76), .76) +
    [[560, 600], [620, 520]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c28+${(.4 + i * .2).toFixed(1)}" data-k="pop" data-bob="8">${heartPath(0, 0, 1.6, '#F06A9A')}</g></g>`).join(''),
  html: pillH(540, 300, 'c28+0.6', 'Look ka <span class="hl">asar</span> 😎', 'gold'),
  cam: [1, 1.05], fy: 820,
  upd(t) {
    const smile = t > T('c28') + .2;
    life('s10p', t, { mouth: smile ? 'shy' : 'smile', brows: 'up', look: smile ? [-.9, .2] : [.3, 0], blush: smile ? .9 : 0, tilt: smile ? -6 : 0, R: [9, -14], L: smile ? [150, -150] : [9, -14], hL: 'open', seed: 8 });
    life('s10y', t, { mouth: smile ? 'grin' : 'smile', brows: smile ? 'sure' : 'up', look: [.9, 0], wink: smile && t > T('c28') + .9, R: smile ? [150, -170] : [9, -14], hR: 'fist', L: [9, -14], tilt: 4, seed: 1 });
  }
});

// ================= S11 end card: "Ladkon ke liye bhi har look rent pe 🤵" — comment box types LOOK — everyone full-body =================
addScene('c29', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s11r', 540, 860, .16, C.goldTan) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` +
    `<g transform="translate(540,676)"><g data-t="c30-0.2" data-k="pop">${commentBoxSVG('s11cb', 640)}</g></g>` +
    stand('s11h', HARSH_Y.party, 180, feet(.5), .5) + stand('s11r2', ROHIT_D, 400, feet(.5), .5) + stand('s11y', Y.jodhpuri, 640, feet(.54), .54) + stand('s11d', DEV_Y.party, 880, feet(.5), .5) +
    sparks([[140, 560], [940, 560]], 'c29+0.3'),
  html: `<img id="s11wm" style="position:absolute;left:360px;top:250px;width:360px" src="">` +
    bub(540, 566, 820, 'c29+0.1', 'c30-0.25', 'Ladkon ke liye bhi <span class="hl">har look</span> rent pe 🤵', 40) +
    pillH(540, 566, 'c30', 'Comment <span class="hl">LOOK</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 800, capY: 1330,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 860, 1, t * 5);
    commentType('s11cb', t, T('c30') + .2, 'LOOK', 640, 6);
    life('s11y', t, { speak: true, brows: 'up', look: [-.2, -.2], R: WAVE(t, T('c29')), hR: 'open', L: [9, -14], seed: 1 });
    life('s11h', t, { mouth: 'grin', brows: 'up', look: [.6, 0], L: [150, -150], hL: 'thumb', seed: 3 });
    life('s11r2', t, { mouth: 'grin', brows: 'up', look: [.4, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 6 });
    life('s11d', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], R: [150, -150], hR: 'thumb', seed: 5 });
  }
});

// ===== Boss ne Instagram pe pakad liya (Prerna, her boss Mr. Shah, three colleagues; female voice; app named only at the end) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const LOOKS3 = [['mehendi', 'Mehendi 💚', '#DDF0E2'], ['sangeet', 'Sangeet ✨', '#FBE0EC'], ['reception', 'Reception 💎', '#E6EAF0']];
// the cabin: glass door on the left (what's behind it, then the glass), Mr. Shah at his desk on the right
const DOOR = [50, 330, 360, FLOOR - 330];
const cabin = (id, behind = '') => cabinBG(id) + glassDoorSVG(...DOOR, 'back') + behind + glassDoorSVG(...DOOR, 'front', 'Mr. Shah');
const bossDesk = (id, look = MR_SHAH) => `<g id="${id}-ch">${chairBackSVG(800, FLOOR - 190, '#3A3F48')}</g>` + bust(id, look, 800, FLOOR - 120, .74) + deskSVG(780, FLOOR - 150, 520) +
  `<g transform="translate(620,${FLOOR - 150})"><rect x="-40" y="-60" width="80" height="60" rx="6" fill="#F8F2E6" stroke="${OL}" stroke-width="4"/><path d="M-26,-40 H26 M-26,-22 H16" stroke="#B9AC98" stroke-width="5"/></g>`;
const mini = (id, k, x, y, sc) => stand(id, PRERNA[k], x, y - 372 * sc, sc);

// ================= S1 hook: boss holds his phone out at Prerna — "BOSS ne Instagram pe dekh liya" =================
addScene(0, 'c5', {
  svg: cabin('s1') + bossDesk('s1b') + `<g id="s1ph">${phoneBackSVG(.5)}</g>` + stand('s1p', PRERNA.office, 450, feet(.76), .76),
  html: `<div class="title" style="top:330px;font-size:64px;color:#E2384D" data-t="-1" data-out="c3-0.1">BOSS ne Instagram<br>pe <span class="g">dekh liya</span> 😱</div>` +
    pillH(540, 300, 'c2', '<span class="hl">1 din</span> ki leave 🙏', 'gold', 'c3-0.1') + pillH(540, 300, 'c3', '<span class="hl">Monday</span> · Boss ka cabin 😬', 'maroon'),
  noWm: true, cam: [1.02, 1.06], fy: 860, capY: 1350,
  upd(t) {
    const B = life('s1b', t, { pivot: 0, speak: t > T('c3'), mouth: 'flat', brows: 'angry', look: [-.8, 0], L: [9, -14], R: [150, -40], hR: 'fist', seed: 5 });
    atHand('s1ph', 's1b', B.hr, -10, -40, -12);
    life('s1p', t, { mouth: t < T('c4') ? 'worry' : 'o', brows: 'worry', look: [.8, 0], sweat: t > T('c4') ? 1 : 0, L: CLASP, R: CLASP, seed: 2 });
  }
});

// ================= S2 "office group mein bhejoge": the office outside, three colleagues turn to the cabin =================
addScene('c5', 'c7', {
  svg: officeBG('s2') + COLLEAGUES_P.map((lk, i) => stand('s2c' + i, lk, 250 + i * 290, feet(.68), .68)).join(''),
  html: pillH(540, 330, 'c5+0.2', 'Office group mein <span class="hl">bhejoge</span> 😂', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1350, tin: .2, trans: 'fade',
  upd(t) {
    COLLEAGUES_P.forEach((_, i) => life('s2c' + i, t, { mouth: t > T('c6') ? 'grin' : 'o', brows: 'up', look: [-.8, -.2], L: [9, -14], R: i === 1 ? [150, -150] : [9, -14], hR: 'point', tilt: -4, seed: 3 + i }));
  }
});

// ================= S3 the boss's phone: her stories swipe — mehendi → sangeet → reception =================
function storyLook(i, at, out) {
  const [k, label, bg] = LOOKS3[i];
  const inner = `<circle cx="0" cy="20" r="250" fill="#fff" opacity=".55"/>${mini('s3p' + i, k, 0, 400, .82)}` +
    `<g transform="translate(0,-380)"><rect x="-150" y="-36" width="300" height="72" rx="36" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${label}</text></g>`;
  return `<g data-t="${at}" data-k="${i ? 'slideR' : 'pop'}"${out ? ` data-out="${out}"` : ''}>${storyFrameSVG('s3f' + i, 'prerna.ready', 3, i, bg, inner, 640, 1080)}</g>`;
}
const SW = ['c7', 'c7+1.4', 'c8'];
addScene('c7', 'c9', {
  svg: cabinBG('s3') + `<g transform="translate(540,840) scale(.76)">${storyLook(0, SW[0], SW[1])}${storyLook(1, SW[1], SW[2])}${storyLook(2, SW[2])}</g>`,
  html: `<div class="title" style="top:300px;font-size:54px" data-t="c7" data-out="c8-0.05">"Ek din mein <span class="g">TEEN</span> outfit?" 🧐</div>` +
    `<div class="title" style="top:300px;font-size:54px" data-t="c8">"Shaadi thi ya <span class="g">fashion show</span>?" 🧐</div>` +
    pillH(540, 1310, 'c8+0.6', '<span class="hl">1 DIN</span> · 3 LOOK 😳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 840, capY: 1420, tin: .2, trans: 'fade',
  upd(t) {
    const ts = SW.map(T); for (let i = 0; i < 3; i++) storyProgress('s3f' + i, (t - ts[i]) / ((ts[i + 1] || T('c9')) - ts[i]), 3);
    LOOKS3.forEach((_, i) => life('s3p' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], L: i === 1 ? [150, -150] : [9, -14], hL: 'open', R: i === 2 ? [40, -70] : [120, -60], hR: 'open', tilt: i === 1 ? 6 : -4, seed: 2 + i }));
  }
});

// ================= S4 "Shaadi thi ya fashion show?" — and the whole office peeks through the glass door =================
const PEEK = [[190, .62], [330, .58], [470, .6]];
const squash = (x, y, html) => `<g transform="translate(${x},${y}) scale(1.14,.9) translate(${-x},${-y})">${html}</g>`;
addScene('c9', 'c11', {
  svg: cabinBG('s4') + `<defs><clipPath id="s4clip"><rect x="140" y="300" width="800" height="${FLOOR - 300}"/></clipPath></defs>` + glassDoorSVG(140, 300, 800, FLOOR - 300, 'back') +
    `<g clip-path="url(#s4clip)">` + COLLEAGUES_P.map((lk, i) => `<g data-t="c9+${(.1 + i * .25).toFixed(2)}" data-k="rise">${squash(PEEK[i][0] * 1.8, 760, bust('s4c' + i, lk, PEEK[i][0] * 1.8 - 80, 1060, .9))}</g>`).join('') + `</g>` +
    glassDoorSVG(140, 300, 800, FLOOR - 300, 'front', 'Mr. Shah') +
    [0, 1, 2].map(i => `<g data-t="c9+${(.2 + i * .25).toFixed(2)}" data-k="fade"><ellipse cx="${PEEK[i][0] * 1.8 - 80}" cy="640" rx="70" ry="40" fill="#fff" opacity=".35"/></g>`).join(''),
  html: pillH(540, 300, 'c9+0.3', 'Poora office <span class="hl">jhaank</span> raha tha 👀', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    COLLEAGUES_P.forEach((_, i) => life('s4c' + i, t, { pivot: 0, mouth: 'o', brows: 'up', look: [0, .2], L: [60, -150], hL: 'open', R: [60, -150], hR: 'open', seed: 3 + i }));
  }
});

// ================= S5 "aaj toh naukri gayi" — Prerna sweating, thought cloud =================
addScene('c11', 'c12', {
  svg: cabin('s5') + bossDesk('s5b') + stand('s5p', PRERNA.office, 400, feet(.8), .8) +
    `<g transform="translate(690,350)"><g data-t="c11+0.3" data-k="pop">${thoughtCloudSVG(680, 250)}<text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.text}">Aaj toh <tspan fill="${C.red}">naukri gayi</tspan> 😰</text></g></g>`,
  noWm: true, cam: [1.04, 1.1], fy: 820, capY: 1360, tin: .2, trans: 'fade',
  upd(t) {
    life('s5b', t, { pivot: 0, mouth: 'flat', brows: 'angry', look: [-.8, 0], L: CLASP, R: CLASP, seed: 5 });
    life('s5p', t, { mouth: 'worry', brows: 'worry', look: [.4, -.4], sweat: 1, L: CLASP, R: CLASP, sway: .6, seed: 2 });
  }
});

// ================= S6 question to the viewers =================
const ANS = [['Haan 😭', 760, 600, 'c12+0.6'], ['Leave cancel 🙈', 760, 790, 'c12+1.1'], ['Tag karo @boss 😂', 760, 980, 'c13']];
addScene('c12', 'c14', {
  svg: officeBG('s6') + stand('s6p', PRERNA.office, 250, feet(.7), .7) +
    ANS.map(([tx, x, y, at]) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop" data-bob="7"><ellipse rx="${tx.length > 12 ? 250 : 210}" ry="70" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
      `<text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">${tx}</text></g></g>`).join(''),
  html: `<div class="title" style="top:340px;font-size:52px;color:#E2384D" data-t="c12">Boss ne kabhi <span class="g">Instagram</span><br>pe pakda hai? 👀</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1380, tin: .2, trans: 'fade',
  upd(t) { life('s6p', t, { speak: true, mouth: 'grin', brows: 'up', look: [0, 0], L: [9, -14], R: t > T('c13') ? [150, -40] : [60, -100], hR: 'point', tilt: 4, seed: 2 }); }
});

// ================= S7 "Asli TWIST!" card =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#5A0F1C"/><circle cx="540" cy="860" r="520" fill="#7A1426"/>` + rosettes('s7r', 540, 860, .14, '#A8323F') +
    `<g transform="translate(540,800)"><g data-t="c14+0.15" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="#fff">Asli</text><text y="170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="190" fill="${C.gold}">TWIST!</text><text y="330" text-anchor="middle" font-size="120">🔥</text></g></g>` +
    sparks([[200, 560], [880, 600], [180, 1200], [900, 1240]], 'c14+0.4'),
  noWm: true, capY: 1380, tin: .15, trans: 'fade',
  upd(t) { tf($('s7r'), 540, 860, 1, t * 20); }
});

// ================= S8 Prerna explains: three looks, three RENT tags =================
const rentTag = at => `<g transform="translate(70,-170)"><g data-t="${at}" data-k="pop"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">RENT ✓</text></g></g>`;
addScene('c15', 'c18', {
  svg: cabin('s8') + stand('s8p', PRERNA.office, 270, feet(.8), .8) +
    LOOKS3.map(([k, label, bg], i) => `<g transform="translate(${[740, 820, 740][i]},${520 + i * 260}) scale(.62)"><g data-t="c16+${(i * .45).toFixed(2)}" data-k="pop"><rect x="-140" y="-190" width="280" height="380" rx="20" fill="#fff" stroke="${OL}" stroke-width="${OW}" transform="rotate(${[-4, 3, -2][i]})"/>` +
      `<rect x="-120" y="-170" width="240" height="280" rx="12" fill="${bg}"/>${mini('s8m' + i, k, 0, 104, .38)}<text y="160" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${label}</text>${rentTag('c17+' + (.2 + i * .25).toFixed(2))}</g></g>`).join(''),
  html: bub(540, 300, 760, 'c15', '', '"Sir, teeno outfits <span class="hl">RENT</span> pe the!" 😅', 38),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1360, tin: .2, trans: 'fade',
  upd(t) {
    life('s8p', t, { speak: true, mouth: 'talk', brows: 'up', look: [.8, -.3], L: [9, -14], R: [150, -80], hR: 'open', seed: 2 });
    LOOKS3.forEach((_, i) => life('s8m' + i, t, { mouth: 'grin', brows: 'up', L: [9, -14], R: [9, -14], seed: 2 + i }));
  }
});

// ================= S9 the boss takes his glasses off, leans in: "Link bhejna" =================
addScene('c18', 'c22', {
  svg: cabin('s9') + `<g data-out="c18+0.8">${bust('s9b0', MR_SHAH, 760, FLOOR - 120, .82)}</g><g data-t="c18+0.8" data-k="fade">${bust('s9b1', MR_SHAH_NG, 760, FLOOR - 120, .82)}</g>` + deskSVG(760, FLOOR - 150, 560) +
    `<g id="s9g">${glassesInHand(.9)}</g>` + stand('s9p', PRERNA.office, 330, feet(.78), .78),
  html: pillH(540, 300, 'c18', 'Boss ne <span class="hl">chashma</span> utaara… 😶', 'maroon', 'c20-0.1') +
    bub(560, 430, 800, 'c20', '', '"Achha… meri beti ka <span class="hl">sangeet</span> hai agle hafte. <b>Link bhejna</b> 🤫"', 36),
  noWm: true, cam: [1.02, 1.12], fx: 700, fy: 820, capY: 1360, tin: .2, trans: 'fade',
  upd(t) {
    const off = P(t, T('c18'), .9, E.io), lean = P(t, T('c20'), .6, E.io);
    for (const id of ['s9b0', 's9b1']) {
      const B = life(id, t, { pivot: 0, speak: t > T('c20'), mouth: t > T('c20') ? 'talk' : 'flat', brows: t > T('c20') ? 'up' : 'norm', look: [-.8, lean * .2], lean: lean * 10, tilt: lean * -6, R: [9, -14], L: [lerp(60, 40, off), lerp(-150, -90, off)], hL: 'fist', seed: 5 });
      if (id === 's9b1') atHand('s9g', id, B.hl, 0, -10, 0, 1);
    }
    op($('s9g'), off);
    life('s9p', t, { mouth: t > T('c21') ? 'big' : 'o', brows: 'up', look: [.8, 0], L: CLASP, R: CLASP, seed: 2 });
  }
});

// ================= S10 colleagues fall in through the door; LEAVE APPROVED, boss bhi CUSTOMER =================
const FALL = [[70, 'c22+0.1', 72], [110, 'c22+0.3', 58], [150, 'c22+0.5', 44]];
addScene('c22', 'c24', {
  svg: cabin('s10') + bossDesk('s10b', MR_SHAH_NG).replace(/800/g, '880').replace(/780, /, '880, ') + COLLEAGUES_P.map((lk, i) => `<g id="s10f${i}">${stand('s10c' + i, lk, 0, -372 * .55, .55)}</g>`).join('') + stand('s10p', PRERNA.office, 640, feet(.72), .72) +
    `<g id="s10st">${stampSVG('LEAVE APPROVED ✅', 66)}</g>`,
  html: pillH(540, 1290, 'c23', 'Boss bhi <span class="hl">CUSTOMER</span> 😎', 'big'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1440, tin: .2, trans: 'fade',
  upd(t) {
    COLLEAGUES_P.forEach((_, i) => {
      const k = P(t, T(FALL[i][1]), .5, E.in);
      tf($('s10f' + i), FALL[i][0] + k * 30, FLOOR + 40, 1, k * FALL[i][2]);
      life('s10c' + i, t, { mouth: 'o', brows: 'up', L: [lerp(9, 160, k), -60], R: [lerp(9, 160, k), -60], hL: 'open', hR: 'open', seed: 3 + i });
    });
    stampIn($('s10st'), t, T('c22') + .6, 540, 470);
    life('s10b', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.6, 0], L: [9, -14], R: [150, -60], hR: 'open', seed: 5 });
    life('s10p', t, { mouth: 'grin', brows: 'up', look: [.6, 0], L: [150, -150], hL: 'open', R: [150, -150], hR: 'open', y: hop(t, T('c22') + .6, 20), seed: 2 });
  }
});

// ================= S11 "har function ke liye naya outfit": the three looks =================
addScene('c24', 'c26', {
  svg: room('s11', { noWindow: false, winX: 860 }) + LOOKS3.map(([k], i) => `<g data-t="c24+${(i * .35).toFixed(2)}" data-k="rise">${stand('s11p' + i, PRERNA[k], 220 + i * 320, feet(.66), .66)}</g>`).join(''),
  html: pillH(540, 330, 'c24+0.2', 'Har <span class="hl">function</span> ka naya outfit 👗', 'gold') +
    ['💃 Sharara', '✨ Lehenga', '💎 Gown'].map((c, i) => pillH(220 + i * 320, 470, 'c25+' + (i * .2).toFixed(1), c, 'maroon')).join(''),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) { LOOKS3.forEach((_, i) => life('s11p' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], L: [9, -14], R: i === 1 ? [150, -150] : [40, -70], hR: 'open', tilt: [-4, 4, -3][i], seed: 2 + i })); }
});

// ================= S12 Anokhi Reet reveal + CTA: Comment OUTFIT =================
function listingCard() {
  return `<rect x="-300" y="-380" width="600" height="760" rx="30" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` + `<g transform="translate(0,-40) scale(1.07)">${arHeader(-310)}</g>` +
    `<rect x="-260" y="-260" width="520" height="400" rx="20" fill="${C.cream}"/><circle cx="0" cy="-70" r="170" fill="#FBE0EC"/>${mini('s12m', 'sangeet', 0, 128, .4)}` +
    `<text x="-250" y="200" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Sequin lehenga ✨</text>` +
    `<text x="-250" y="250" font-family="Inter" font-weight="700" font-size="30" fill="#655C57">Sangeet · Rent</text>` +
    `<g transform="translate(0,315)"><rect x="-160" y="-38" width="320" height="76" rx="38" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">Booked ✓</text></g>`;
}
addScene('c26', 'c27e+0.3', {
  svg: room('s12', { noWindow: false, winX: 90 }) + rosettes('s12r', 540, 760, .12, C.goldTan) +
    `<g transform="translate(540,800)"><g data-t="c26" data-k="pop" data-out="c27-0.35"><g transform="scale(.78)">${listingCard()}</g></g></g>` +
    `<g data-t="c27-0.35" data-k="fade">${stand('s12p', PRERNA.office, 540, feet(.8), .8)}</g>` +
    `<g transform="translate(540,520)"><g data-t="c27-0.2" data-k="pop">${commentBoxSVG('s12c', 720)}</g></g>`,
  html: pillH(540, 330, 'c26', '<span class="hl">Anokhi Reet</span> ✨', 'maroon', 'c27-0.35') +
    `<div class="title" style="top:350px;font-size:72px" data-t="c27">Comment <span class="g">OUTFIT</span> 👇</div>`,
  cam: [1, 1.04], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 6);
    life('s12p', t, { speak: true, brows: 'up', look: [0, 0], L: t > T('c27') ? [150, -40] : [9, -14], hL: 'point', R: [9, -14], tilt: 4, seed: 2 });
    commentType('s12c', t, T('c27') + .2, 'OUTFIT', 720, 9);
  }
});

// ================= follow card: everyone full-body =================
addScene('c27e+0.3', 9999, {
  svg: officeBG('s13') + rosettes('s13r', 540, 780, .1, '#C8D2DB') + stand('s13c0', COLLEAGUES_P[0], 150, feet(.6), .6) + stand('s13c2', COLLEAGUES_P[2], 930, feet(.6), .6) +
    stand('s13b', MR_SHAH, 720, feet(.72), .72) + stand('s13p', PRERNA.office, 400, feet(.74), .74),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c27e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s13r'), 540, 780, 1, t * 5);
    life('s13b', t, { mouth: 'grin', brows: 'up', tilt: -4, L: [9, -14], R: [150, -150], hR: 'open', seed: 5 });
    life('s13p', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 2 });
    life('s13c0', t, { mouth: 'grin', brows: 'up', L: [9, -14], R: [150, -60], hR: 'open', seed: 3 });
    life('s13c2', t, { mouth: 'grin', brows: 'up', L: [150, -60], hL: 'open', R: [9, -14], seed: 4 });
  }
});

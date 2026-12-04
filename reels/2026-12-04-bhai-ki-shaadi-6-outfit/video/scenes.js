// ===== Bhai ki shaadi ke 6 outfit (Diya, the groom's sister, and her Bhabhi; female voice, no music) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tick = (x, y, at, r = 26) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><circle r="${r}" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M${-r * .45},0 L${-r * .1},${r * .35} L${r * .5},${-r * .35}" fill="none" stroke="#fff" stroke-width="${r * .24}" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;

// the six outfits: Haldi, Mehendi, Sangeet, Shaadi, Reception, Grah pravesh (Shaadi + Grah pravesh are the two she keeps)
const SIX = [['#F7C548', '#D9A52E'], [C.emerald, C.emeraldDark], ['#E8578C', '#C23F70'], [C.lehenga, C.lehengaDark], ['#2F6FB0', '#24578C'], [C.marigold, '#C9821E']];
const KEEP = [3, 5], RENTED = [0, 1, 2, 4];
const sixInside = id => `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/>` +
  SIX.map(([c, d], i) => `<g transform="translate(${-118 + i * 47},${-420 + (i % 2) * 10})">${coveredLehengaSVG(c, d, .24)}</g>`).join('');
const DIYA_IN = n => dress(DIYA_B, { top: SIX[n][0], topD: SIX[n][1], pallu: C.goldTan, necklace: true });
const BRIDE_BH = dress(BHABHI_D, { top: C.lehenga, topD: C.lehengaDark, pallu: '#E8C25E', necklace: true, embroidery: true });

// ================= S1 hook: Diya at her almari — 6 outfit · 6 mahine · 0 baar dobara =================
addScene(0, 'c4', {
  svg: room('s1') + almirahSVG('s1a', 320, FLOOR + 20, 1.22) + stand('s1d', DIYA_B, 800, feet(.78), .78),
  html: `<div class="title" style="top:390px;font-size:70px" data-t="-1">Bhai ki shaadi ke<br><span class="g">6 outfit</span> 👗</div>` +
    pillH(540, 1290, 'c1+0.8', '<span class="hl">6</span> outfit 👗', 'gold', 'c2-0.02') + pillH(540, 1290, 'c2', '<span class="hl">6</span> outfit · <span class="hl">6</span> mahine', 'gold', 'c3-0.02') + pillH(500, 1290, 'c3', '6 outfit · 6 mahine · <span class="hl">0</span> baar dobara 😅', 'gold'),
  cam: [1, 1.05], fy: 820,
  init(s) { $('s1a-inside').innerHTML = sixInside('s1a'); },
  upd(t) {
    doors('s1a', P(t, .2, .7, E.io));
    const guilty = t > T('c3');
    life('s1d', t, { speak: true, brows: guilty ? 'worry' : 'up', look: guilty ? [0, 0] : [-.8, 0], blush: guilty ? .5 : 0,
      L: [9, -14], R: guilty ? [40, -140] : [100, -40], hR: guilty ? 'open' : 'point', tilt: guilty ? 6 : 0, seed: 2 });
  }
});

// ================= S2 a tag for every function =================
const TAGS = [['Haldi 💛', 'c4'], ['Mehendi 💚', 'c4+0.6'], ['Sangeet ✨', 'c4+1.2'], ['Shaadi ❤️', 'c5'], ['Reception 💎', 'c5+0.55'], ['Grah Pravesh 🪔', 'c6+0.2']];
const RAIL = [[200, 500], [540, 500], [880, 500], [200, 880], [540, 880], [880, 880]];
addScene('c4', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#4E3A1E"/><rect x="20" y="0" width="${W - 40}" height="${H}" fill="#5C4524" stroke="${OL}" stroke-width="${OW}"/>` +
    [400, 780].map(y => `<rect x="30" y="${y - 8}" width="${W - 60}" height="16" rx="8" fill="${C.goldTan}" stroke="${OL}" stroke-width="4"/>`).join('') +
    RAIL.map(([x, y], i) => `<g transform="translate(${x},${y})"><g id="s2o${i}">${coveredLehengaSVG(SIX[i][0], SIX[i][1], .5)}</g></g>`).join(''),
  html: RAIL.map(([x, y], i) => `<div class="pill" style="left:${x}px;top:${y + 175}px;font-size:32px;padding:8px 16px" data-t="${TAGS[i][1]}">${TAGS[i][0]}</div>`).join(''),
  cam: [1, 1.04], fy: 700, capY: 1300, tin: .2, trans: 'fade',
  upd(t) {
    for (let i = 0; i < 6; i++) { const k = t > T(TAGS[i][1]) ? Math.exp(-(t - T(TAGS[i][1])) * 4) : 0; tf($(`s2o${i}`), 0, 0, 1 + k * .08, Math.sin(t * 1.4 + i) * 2 + k * 6); }
  }
});

// ================= S3 the album: Diya in every photo — "Sabse zyada photos MERI" — "sab pehchaan lenge" =================
const PH = (i, people) => people.map(([lk, x, sc], j) => bust(`s3p${i}${j}`, lk, x, 105, sc)).join('');
const PHOTOS = [
  PH(0, [[BHAIYA_G, -80, .27], [DIYA_IN(0), 70, .3]]),
  PH(1, [[BRIDE_BH, -80, .27], [DIYA_IN(1), 70, .3]]),
  PH(2, [[BHAIYA_G, -105, .24], [DIYA_IN(2), 0, .28], [BRIDE_BH, 105, .24]]),
  PH(3, [[BHAIYA_G, -105, .24], [DIYA_IN(3), 0, .28], [BRIDE_BH, 105, .24]])];
addScene('c7', 'c11', {
  svg: room('s3') + `<circle cx="540" cy="760" r="480" fill="url(#glow)" opacity=".7"/>` +
    `<g transform="translate(540,760)">${photoAlbumSVG('s3al', PHOTOS)}</g>` +
    [[315, 600], [755, 600], [315, 850], [755, 850]].map(([x, y], i) => `<g transform="translate(${x + 128},${y - 92})"><g data-t="c8+${(.2 + i * .25).toFixed(2)}" data-k="pop">${heartPath(0, 0, 1.1, '#E2384D')}</g></g>`).join('') +
    `<g transform="translate(860,1180)"><g data-t="c9" data-k="pop"><g transform="scale(.9)">${bust('s3d', DIYA_B, 0, 260, .75)}</g></g></g>`,
  html: `<div class="pill maroon" style="left:540px;top:330px" data-t="c8+0.2" data-out="c9-0.05">Sabse zyada photos <span class="hl">MERI</span> 📸😬</div>` +
    `<div class="pill gold" style="left:540px;top:330px" data-t="c9">Pehnu toh… sab <span class="hl">pehchaan</span> lenge 🙈</div>`,
  cam: [1, 1.04], fy: 760, capY: 1380,
  upd(t) {
    albumOpen('s3al', P(t, T('c7') + .2, .8, E.io));
    life('s3d', t, { pivot: 0, speak: true, mouth: 'worry', brows: 'worry', look: [-.6, -.3], sweat: .6, L: [9, -14], R: [40, -140], hR: 'open', tilt: 6, seed: 2 });
  }
});

// ================= S4 Bhabhi asks: "Sach mein kitne pehnegi?" — "Bas 2… baaki 4?" =================
addScene('c11', 'c15', {
  svg: room('s4', { noWindow: false, winX: 860 }) + almirahSVG('s4a', 170, FLOOR + 20, .95) + stand('s4d', DIYA_B, 440, feet(.76), .76) + stand('s4b', BHABHI_D, 800, feet(.76), .76),
  html: bub(760, 430, 480, 'c12', 'c13-0.05', '"Diya, <span class="hl">sach mein</span> kitne pehnegi?" 🤔', 36) +
    bub(400, 430, 540, 'c13', '', '"Bas <span class="hl">2</span> ❤️… baaki <span class="hl">4</span>?" 🤷‍♀️', 36),
  cam: [1, 1.03], fy: 860, tin: .2, trans: 'fade',
  init(s) { $('s4a-inside').innerHTML = sixInside('s4a'); },
  upd(t) {
    doors('s4a', 1);
    const ask = t > T('c12') && t < T('c13'), ans = t > T('c13');
    life('s4b', t, { speak: ask, mouth: ans ? 'smile' : undefined, brows: ask ? 'sure' : 'up', look: [-.9, 0], L: [9, -14], R: ask ? [150, -40] : [9, -14], hR: 'point', tilt: ask ? -4 : 0, seed: 5 });
    life('s4d', t, { speak: ans, brows: ans ? (t > T('c14') ? 'worry' : 'up') : 'up', look: ans ? [.9, 0] : [.9, 0], mouth: t < T('c13') ? 'smile' : undefined,
      L: [9, -14], R: ans ? (t > T('c14') ? [150, 30] : [80, -130]) : [9, -14], hR: t > T('c14') ? 'open' : 'point', tilt: t > T('c14') ? -6 : 0, seed: 2 });
  }
});

// ================= S5 2 kept ❤️ · 4 for someone else's sister — Bhabhi shoots them: Photo → Size → Rent → Ready =================
function listRow(y, txt, at) {
  return `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-220" y="-40" width="440" height="80" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
    `<text x="-190" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text>` + `</g></g>` + tick(180, y, at, 24);
}
function listingScreen(at) {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` +
    `<rect x="-264" y="-468" width="528" height="84" fill="#E9DFD0"/><text x="0" y="-414" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Nayi listing ✨</text>` +
    `<g transform="translate(0,-200)"><rect x="-150" y="-150" width="300" height="290" rx="20" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><g data-t="${at[0]}" data-k="fade">${lehengaHangerSVG('', { c: SIX[2][0], d: SIX[2][1], dupatta: C.goldTan }, .6)}</g></g>` +
    listRow(40, '📸 Photo', at[0]) + listRow(140, '📏 Size', at[1]) + listRow(240, '₹ Rent', at[2]) +
    `<g transform="translate(0,370)"><g data-t="${at[3]}" data-k="pop"><rect x="-200" y="-52" width="400" height="104" rx="52" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">Ready ✅</text></g></g>`;
}
addScene('c15', 'c18', {
  svg: room('s5') +
    `<g data-t="c15" data-k="fade" data-out="c16"><path d="M540,420 V1240" stroke="${C.goldTan}" stroke-width="8" stroke-dasharray="20 18"/>` +
    KEEP.map((n, i) => `<g transform="translate(${130 + i * 160},${760 + i * 20})"><g data-t="c15+${(i * .15).toFixed(2)}" data-k="pop">${coveredLehengaSVG(SIX[n][0], SIX[n][1], .5)}</g></g>`).join('') +
    `<g transform="translate(210,520)"><g data-t="c15+0.3" data-k="pop" data-bob="5">${heartPath(0, 0, 2.6, '#E2384D')}</g></g>` +
    RENTED.map((n, i) => `<g transform="translate(${700 + (i % 2) * 190},${640 + (i / 2 | 0) * 300})"><g data-t="c15+${(.3 + i * .1).toFixed(2)}" data-k="pop">${coveredLehengaSVG(SIX[n][0], SIX[n][1], .42)}</g></g>`).join('') + `</g>` +
    `<g data-t="c16" data-k="fade"><g transform="translate(470,640)">${coveredLehengaSVG(SIX[2][0], SIX[2][1], .4)}</g>` + stand('s5b', BHABHI_D, 250, feet(.74), .74) + `<g id="s5ph">${phoneBackSVG(.5)}</g>` +
    `<g transform="translate(760,840) scale(.66)"><g data-t="c16+0.1" data-k="pop">${phoneSVG('s5p', 0, 0, 560, 1000, listingScreen(['c16+0.5', 'c16+1.0', 'c17', 'c17+0.7']))}</g></g>` +
    `<g transform="translate(330,640)"><g data-t="c16+0.5" data-k="pop" data-out="c16+1.0">${flashSVG(110)}</g></g></g>` + sparks([[560, 470], [1000, 470]], 'c17+0.8'),
  html: `<div class="pill" style="left:220px;top:330px;font-size:30px" data-t="c15" data-out="c16-0.05"><span class="hl">2</span> rakho ❤️</div>` +
    `<div class="pill maroon" style="left:760px;top:330px;font-size:30px" data-t="c15+0.3" data-out="c16-0.05"><span class="hl">4</span> kisi aur ki behen ke liye 💌</div>` +
    `<div class="pill" style="left:540px;top:330px" data-t="c16+0.5"><span data-t="c16+0.5" data-k="fade">Photo</span><span data-t="c16+1.0" data-k="fade"> → Size</span><span data-t="c17" data-k="fade"> → <span class="hl">Rent</span></span><span data-t="c17+0.7" data-k="fade"> → ✅</span></div>`,
  cam: [1, 1.03], fy: 820, capY: 1330,
  upd(t) {
    const shoot = t > T('c16') + .3 && t < T('c17') + .7;
    const B = life('s5b', t, { speak: t < T('c17') + .5, brows: 'up', look: shoot ? [.8, -.2] : [0, 0], R: shoot ? [120, -60] : [100, -100], hR: 'fist', L: [9, -14], seed: 5 });
    atHand('s5ph', 's5b', B.hr, 10, -40, shoot ? 0 : -10);
  }
});

// ================= S6 1 mahina baad: bookings — other brothers' weddings, sisters wore them — coin jar fills =================
const NOTE = (y, txt, at) => `<g transform="translate(540,${y})"><g data-t="${at}" data-k="slideR">${notifSVG('Booking ✓', txt, 760)}</g></g>`;
addScene('c18', 'c21', {
  svg: room('s6', { noWindow: false, winX: 90 }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".7"/>` +
    NOTE(500, 'Sangeet lehenga ✨', 'c19') + NOTE(630, 'Mehendi sharara 💚', 'c19+0.6') + NOTE(760, 'Reception gown 💎', 'c19+1.2') +
    `<g transform="translate(300,1060)"><g data-t="c19" data-k="pop">${coinJarSVG('s6j', 10)}</g></g>` +
    bust('s6d', DIYA_B, 900, 1960, .72) + sparks([[150, 470], [940, 440], [130, 880], [960, 900]], 'c20+0.4'),
  html: `<div class="title" style="top:620px;font-size:92px" data-t="c18" data-out="c19-0.05">1 mahina <span class="g">baad…</span> 🗓️</div>` +
    `<div class="pill gold" style="left:540px;top:330px" data-t="c19+0.3">Doosri shaadiyon mein <span class="hl">behenon</span> ne pehne 💃</div>`,
  cam: [1, 1.04], fy: 820, capY: 1330, tin: .3, trans: 'fade',
  upd(t) {
    jarFill('s6j', 10, t, T('c19') + .2, T('c21') - T('c19') - .6);
    const yay = t > T('c20');
    life('s6d', t, { pivot: 0, mouth: yay ? 'grin' : 'big', brows: 'up', look: [-.7, -.6], blush: .4, L: yay ? CLASP : [9, -14], R: yay ? CLASP : [9, -14], y: hop(t, T('c20'), 20), seed: 2 });
  }
});

// ================= S7 Diya and Bhabhi hug — Anokhi Reet — Comment RENT =================
addScene('c21', 'c23e+0.3', {
  svg: room('s7', { noWindow: false, winX: 90 }) + rosettes('s7r', 540, 760, .12, C.goldTan) +
    bust('s7b', BHABHI_D, 660, FLOOR + 70, .9) + bust('s7d', DIYA_B, 420, FLOOR + 60, .92) +
    `<g id="s7p"><g transform="scale(.32)">${phoneSVG('s7ph', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arPostScreen('Anokhi Reet', 'Rent pe do ✨'))}</g></g>` +
    `<g transform="translate(540,520)"><g data-t="c23-0.3" data-k="pop">${commentBoxSVG('s7c', 720)}</g></g>`,
  html: `<div class="pill maroon" style="left:540px;top:330px" data-t="c21" data-out="c22-0.05"><span class="hl">Anokhi Reet</span> ✨</div>` +
    `<div class="pill gold" style="left:540px;top:330px" data-t="c22" data-out="c23-0.35">Apne outfits <span class="hl">rent pe</span> dene hain? 👗</div>` +
    `<div class="title" style="top:350px;font-size:72px" data-t="c23">Comment <span class="g">RENT</span> 👇</div>`,
  cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    tf($('s7r'), 540, 760, 1, t * 6);
    life('s7b', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.3, 0], L: CLASP, R: CLASP, tilt: -6, seed: 5 });
    const B = life('s7d', t, { pivot: 0, speak: true, brows: 'up', look: t < T('c22') ? [-.3, .5] : [0, 0], R: CLASP, L: [70, -110], hL: 'fist', tilt: 6, seed: 2 });
    atHand('s7p', 's7d', B.hl, -60, -20, -8);
    commentType('s7c', t, T('c23') + .2, 'RENT', 720, 8);
  }
});

// ================= follow card =================
addScene('c23e+0.3', 9999, {
  svg: room('s8') + rosettes('s8r', 540, 780, .1, C.goldTan) + bust('s8b', BHABHI_D, 700, FLOOR + 20, 1) + bust('s8d', DIYA_B, 400, FLOOR + 10, 1.05) + counterSVG(),
  html: `<div class="follow" style="left:540px;top:500px" data-t="c23e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s8r'), 540, 780, 1, t * 5);
    life('s8b', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: -4, L: CLASP, R: CLASP, seed: 5 });
    life('s8d', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 2 });
  }
});

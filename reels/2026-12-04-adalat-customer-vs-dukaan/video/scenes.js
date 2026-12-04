// ===== Adalat: Customer vs Dukaan (Judge sahab, Nisha the customer, Bhaveshbhai the shop owner, two lawyers; female voice) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tag = (x, y, at, txt, w = 260) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text></g></g>`;
const thak = (x, y, at) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop" data-out="${at}+0.8">${burstSVG('THAK!', '#F7D23A', 110, 52)}</g></g>`;
// the judge at his bench, gavel on the right
const bench = (id, gid) => bust(id, JUDGE_S, 540, FLOOR - 300, .72) + courtBenchSVG('JUDGE') + `<g transform="translate(760,${FLOOR - 450})">${gavelSVG(gid)}</g>`;

// ================= S1 hook: the court — CASE: CUSTOMER vs DUKAAN =================
addScene(0, 'c5', {
  svg: courtroomBG('s1') + bench('s1j', 's1g') + thak(800, 520, '0.25') + thak(800, 520, 'c3') +
    stand('s1n', NISHA_C.court, 190, feet(.6), .6) + stand('s1vn', VAKIL_N, 330, feet(.56), .56) + stand('s1vb', VAKIL_B, 750, feet(.58), .58) + stand('s1b', BHAVESH_D, 900, feet(.62), .62),
  html: `<div class="title" style="top:330px;font-size:60px;color:#E2384D" data-t="-1" data-out="c3-0.1">CASE: CUSTOMER<br>vs DUKAAN ⚖️</div>` +
    pillH(540, 300, 'c3', 'Faisla <span class="hl">END</span> mein 👀', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1330,
  upd(t) {
    gavelHit('s1g', t, .25); if (t > T('c3') - .5) gavelHit('s1g', t, T('c3'));
    life('s1j', t, { pivot: 0, mouth: 'flat', brows: 'sure', look: [0, 0], L: [9, -14], R: [9, -14], seed: 5 });
    life('s1n', t, { mouth: 'flat', brows: 'angry', look: [.8, 0], L: CLASP, R: CLASP, seed: 2 });
    life('s1b', t, { mouth: 'flat', brows: 'angry', look: [-.8, 0], L: CLASP, R: CLASP, seed: 4 });
    life('s1vn', t, { mouth: 'flat', brows: 'sure', look: [.8, 0], L: [9, -14], R: [9, -14], seed: 7 });
    life('s1vb', t, { mouth: 'flat', brows: 'sure', look: [-.8, 0], L: [9, -14], R: [9, -14], seed: 8 });
  }
});

// ================= S2 the customer speaks: five shops, no size, no design, no price =================
addScene('c5', 'c11', {
  svg: courtroomBG('s2') + stand('s2n', NISHA_C.court, 360, feet(.8), .8) + witnessBoxSVG(360, 380) +
    tag(800, 620, 'c7', '5 dukaan ❌') + tag(800, 740, 'c8', 'Size nahi 😩') + tag(800, 860, 'c8+0.9', 'Design nahi 😕') + tag(800, 980, 'c9', 'Price nahi 😤'),
  html: pillH(540, 300, 'c5', 'Pehle: <span class="hl">CUSTOMER</span> 👗', 'gold', 'c10-0.05') +
    bub(540, 330, 820, 'c10', '', '"Ye dukaan wale <span class="hl">CHHUPE</span> kahan rehte hain?!" 😤', 40),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const count = t > T('c7') && t < T('c10');
    life('s2n', t, { speak: true, mouth: t > T('c10') ? 'big' : 'talk', brows: 'angry', look: [.6, 0], L: count ? [120, -150] : [9, -14], hL: 'point', R: count ? [100, -120] : [150, -60], hR: 'open', tilt: Math.sin(t * 2) * 3, seed: 2 });
  }
});

// ================= S3 OBJECTION! =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#C0262D"/>` + [...Array(16)].map((_, i) => `<path d="M540,860 L${540 + Math.cos(i / 16 * 6.283) * 1400},${860 + Math.sin(i / 16 * 6.283) * 1400} L${540 + Math.cos((i + .5) / 16 * 6.283) * 1400},${860 + Math.sin((i + .5) / 16 * 6.283) * 1400} Z" fill="#E2384D"/>`).join('') +
    stand('s3v', VAKIL_B, 760, feet(.7), .7) + `<g transform="translate(400,640)"><g data-t="c11" data-k="pop">${burstSVG('OBJECTION! ✋', '#F7D23A', 200, 66)}</g></g>`,
  noWm: true, capY: 1330, tin: .1, trans: 'fade',
  upd(t) { life('s3v', t, { mouth: 'big', brows: 'angry', look: [-.8, 0], L: [9, -14], R: [150, -60], hR: 'point', lean: 8, seed: 8 }); }
});

// ================= S4 the shop owner speaks: 300 lehenge, but no customers =================
addScene('c12', 'c18', {
  svg: courtroomBG('s4') + `<g transform="translate(300,500)"><g data-t="c14" data-k="pop" data-out="c16-0.1">${thoughtCloudSVG(540, 290)}<g transform="translate(-150,30)">` +
    [[-60, C.lehenga, C.lehengaDark], [40, C.pink, C.pinkDark], [140, C.emerald, C.emeraldDark], [240, '#7A4FA0', '#5D3A7E'], [340, C.marigold, '#C9821E']].map(([x, c, d]) => `<g transform="translate(${x},40)">${lehengaHangerSVG('', { c, d, dupatta: '#F8E3B8' }, .3)}</g>`).join('') + `</g></g></g>` +
    stand('s4b', BHAVESH_D, 720, feet(.8), .8) + witnessBoxSVG(720, 380) + `<g data-out="c16-0.1">` + tag(280, 760, 'c14+0.3', '300 lehenge 👗') + `</g>`,
  html: pillH(540, 300, 'c12', 'Ab: <span class="hl">DUKAAN</span> 🏪', 'maroon', 'c16-0.05') +
    bub(540, 330, 820, 'c16', '', '"Customer aata hi <span class="hl">NAHI</span>! Ye log <b>JAATE</b> kahan hain?!" 😤', 38),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const wide = t > T('c15');
    life('s4b', t, { speak: true, mouth: t > T('c16') ? 'big' : 'talk', brows: t > T('c16') ? 'angry' : 'up', look: [-.6, 0], L: wide ? [150, -60] : [9, -14], hL: 'open', R: wide ? [150, -60] : [120, -150], hR: wide ? 'open' : 'point', seed: 4 });
  }
});

// ================= S5 silence: the two glare at each other =================
addScene('c18', 'c20', {
  svg: courtroomBG('s5') + stand('s5n', NISHA_C.court, 300, feet(.8), .8) + stand('s5b', BHAVESH_D, 780, feet(.8), .8) +
    `<g transform="translate(540,760)"><g data-t="c19" data-k="pop"><path d="M-80,0 L-20,-10 L-40,10 L20,0 L0,20 L80,0" fill="none" stroke="${C.red}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g></g>`,
  html: pillH(540, 300, 'c18', 'Sannata… 😶', 'maroon'),
  noWm: true, cam: [1.02, 1.08], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s5n', t, { mouth: 'flat', brows: 'angry', look: [.9, 0], L: CLASP, R: CLASP, lean: 4, seed: 2 });
    life('s5b', t, { mouth: 'flat', brows: 'angry', look: [-.9, 0], L: CLASP, R: CLASP, lean: -4, seed: 4 });
  }
});

// ================= S6 question to the viewers: whose side are you on? =================
const ANS = [['Customer 🙋‍♀️', 760, 620, 'c21'], ['Dukaan 🙋‍♂️', 760, 810, 'c21+0.6'], ['Dono 😂', 760, 1000, 'c22']];
addScene('c20', 'c23', {
  svg: courtroomBG('s6') + stand('s6j', JUDGE_S, 260, feet(.74), .74) +
    ANS.map(([tx, x, y, at]) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop" data-bob="7"><ellipse rx="230" ry="72" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
      `<text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">${tx}</text></g></g>`).join(''),
  html: `<div class="title" style="top:350px;font-size:50px;color:#E2384D" data-t="c20">Aap kiski side ho? 👀<br><span class="g">CUSTOMER</span> 👗 ya <span class="g">DUKAAN</span> 🏪</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { life('s6j', t, { speak: true, mouth: 'talk', brows: 'up', look: [.6, 0], L: [9, -14], R: [150, -60], hR: 'point', seed: 5 }); }
});

// ================= S7 evidence 1: house and shop, just one kilometre apart =================
const MAPC = [[-260, 260, '🏠', 'Nisha'], [240, -260, '🏪', 'Bhaveshbhai']];
addScene('c23', 'c27', {
  svg: courtroomBG('s7') + `<g transform="translate(540,780)"><g data-t="c23" data-k="pop" data-out="c24+0.2">${caseFileSVG('s7f', 'CASE FILE')}</g></g>` +
    `<g transform="translate(540,800) scale(.72)"><g data-t="c24+0.2" data-k="pop">${cityMapSVG('s7m')}` +
    MAPC.map(([x, y, emo, nm]) => `<g transform="translate(${x},${y})">${mapPinSVG(C.red, 44)}<text y="-80" text-anchor="middle" font-size="60">${emo}</text>` +
      `<rect x="-120" y="16" width="240" height="56" rx="28" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="56" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${nm}</text></g>`).join('') +
    `<path id="s7line" d="M-260,230 L240,-290" fill="none" stroke="${C.red}" stroke-width="12" stroke-dasharray="26 18" stroke-linecap="round"/>` +
    `<g transform="translate(-10,-30)"><g data-t="c26" data-k="pop">${burstSVG('1 KM 😳', '#F7D23A', 120, 56)}</g></g></g></g>`,
  html: pillH(540, 300, 'c24', '<span class="hl">SABOOTH 1</span> 📂', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    fileOpen('s7f', P(t, T('c23') + .4, .6, E.io));
    const ln = $('s7line'); if (ln) { const k = P(t, T('c25') + .3, 1.2, E.io); ln.setAttribute('stroke-dashoffset', '0'); op(ln, k > 0 ? 1 : 0); ln.setAttribute('d', `M-260,230 L${lerp(-260, 240, k)},${lerp(230, -290, k)}`); }
  }
});

// ================= S8 evidence 2: she searches on her phone — his shop isn't on the phone =================
const searchScreen = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#fff"/><rect x="-230" y="-420" width="460" height="80" rx="40" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/>` +
  `<text x="-196" y="-368" font-family="Inter" font-weight="700" font-size="30" fill="#655C57">🔍 lehenga on rent…</text>` +
  [0, 1, 2].map(i => `<rect x="-230" y="${-300 + i * 200}" width="460" height="170" rx="18" fill="#F7F3EE"/><rect x="-210" y="${-282 + i * 200}" width="130" height="134" rx="12" fill="#E9E2D8"/><path d="M-50,${-240 + i * 200} H180 M-50,${-200 + i * 200} H120" stroke="#E2DACF" stroke-width="18" stroke-linecap="round"/>`).join('') +
  `<text y="380" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.red}">Bhaveshbhai ki dukaan? ❌</text>`;
addScene('c27', 'c30', {
  svg: `<rect width="${W / 2}" height="${H}" fill="#F3E3C8"/><rect x="${W / 2}" width="${W / 2}" height="${H}" fill="#F7E1C6"/><rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#A47648"/>` +
    stand('s8n', NISHA_C.court, 190, feet(.62), .62) + `<g transform="translate(380,820) scale(.42)"><g data-t="c28" data-k="pop">${phoneSVG('s8p', 0, 0, 560, 1000, searchScreen)}</g></g>` +
    `<g transform="translate(810,0)">` + `<rect x="-220" y="${FLOOR - 640}" width="440" height="640" fill="#F2D6B8" stroke="${OL}" stroke-width="${OW}"/><rect x="-240" y="${FLOOR - 720}" width="480" height="100" rx="10" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="${FLOOR - 656}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">Bhavesh Rentals</text>` +
    [[-120, C.lehenga, C.lehengaDark], [0, C.pink, C.pinkDark], [120, C.emerald, C.emeraldDark]].map(([x, c, d]) => `<g transform="translate(${x},${FLOOR - 420})">${lehengaHangerSVG('', { c, d, dupatta: '#F8E3B8' }, .32)}</g>`).join('') +
    `</g>` + stand('s8b', BHAVESH_D, 900, feet(.58), .58) +
    `<g transform="translate(810,560)"><g data-t="c29+0.3" data-k="pop">${burstSVG('Online? ❌', '#fff', 110, 44)}</g></g>` + splitLineSVG('s8l'),
  html: pillH(540, 300, 'c27', '<span class="hl">SABOOTH 2</span> 📱', 'maroon'),
  noWm: true, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s8n', t, { mouth: 'flat', brows: 'worry', look: [.8, .3], L: [9, -14], R: [120, -100], hR: 'fist', seed: 2 });
    life('s8b', t, { mouth: t > T('c29') ? 'o' : 'flat', brows: 'worry', look: [-.6, 0], L: CLASP, R: CLASP, seed: 4 });
  }
});

// ================= S9 the gavel: "Galti kisi ki nahi… bas dono MIL nahi paaye!" =================
addScene('c30', 'c33', {
  svg: courtroomBG('s9') + bench('s9j', 's9g') + thak(800, 520, 'c30+0.3') + stand('s9n', NISHA_C.court, 160, feet(.58), .58) + stand('s9b', BHAVESH_D, 920, feet(.6), .6),
  html: bub(540, 380, 860, 'c31', '', '"Galti kisi ki nahi… bas dono <span class="hl">MIL nahi</span> paaye!" ⚖️', 40),
  noWm: true, cam: [1, 1.05], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    gavelHit('s9g', t, T('c30') + .3);
    life('s9j', t, { pivot: 0, speak: t > T('c31'), mouth: t > T('c31') ? 'talk' : 'flat', brows: t > T('c31') ? 'up' : 'sure', look: [0, 0], L: [9, -14], R: [9, -14], seed: 5 });
    life('s9n', t, { mouth: t > T('c32') ? 'o' : 'flat', brows: 'up', look: [.6, -.3], L: CLASP, R: CLASP, seed: 2 });
    life('s9b', t, { mouth: t > T('c32') ? 'o' : 'flat', brows: 'up', look: [-.6, -.3], L: CLASP, R: CLASP, seed: 4 });
  }
});

// ================= S10 the verdict: shop, list on Anokhi Reet; customer, search on Anokhi Reet =================
addScene('c33', 'c36', {
  svg: courtroomBG('s10') + `<rect x="140" y="420" width="800" height="760" rx="24" fill="#F8F2E6" stroke="${OL}" stroke-width="${OW}"/><path d="M200,500 H880" stroke="${C.goldTan}" stroke-width="6"/>` +
    `<text x="540" y="480" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="#5A3A1A">FAISLA 📜</text>` +
    `<g transform="translate(540,650)"><g data-t="c34" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">🏪 Dukaan:</text><text y="64" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.red}">Anokhi Reet pe LIST karo</text></g></g>` +
    `<g transform="translate(540,880)"><g data-t="c35" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">👗 Customer:</text><text y="64" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.red}">Anokhi Reet pe DHOONDHO</text></g></g>` +
    `<g id="s10st">${stampSVG('FAISLA ✓', 64)}</g>`,
  html: '',
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { stampIn($('s10st'), t, T('c35') + 1.2, 700, 1080, -10); }
});

// ================= S11 next day: Nisha rents from Bhaveshbhai's shop — CASE CLOSED =================
addScene('c36', 'c39', {
  svg: shopBG('s11', { sign: 'BHAVESH RENTALS' }) + stand('s11b', BHAVESH_D, 760, feet(.72), .72) + `<g data-out="c37+0.6">${stand('s11n0', NISHA_C.court, 330, feet(.74), .74)}</g><g data-t="c37+0.6" data-k="fade">${stand('s11n1', NISHA_C.lehenga, 330, feet(.74), .74)}</g>` +
    `<g id="s11st">${stampSVG('CASE CLOSED ✅', 62)}</g>` + sparks([[200, 640], [480, 600]], 'c37+0.8'),
  html: pillH(540, 440, 'c36', 'Aur <span class="hl">agle din</span>? 🛍️', 'gold', 'c38-0.1'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s11b', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], L: [120, -60], hL: 'open', R: [9, -14], seed: 4 });
    for (const id of ['s11n0', 's11n1']) life(id, t, { mouth: 'grin', brows: 'up', look: [.4, 0], blush: .3, L: [9, -14], R: t > T('c37') + .6 ? [150, -150] : [9, -14], hR: 'open', tilt: 4, seed: 2 });
    stampIn($('s11st'), t, T('c38'), 540, 470, -8);
  }
});

// ================= S12 CTA: Dukaan hai? Comment SHOP · Outfit chahiye? Comment OUTFIT =================
addScene('c39', 'c40e+0.3', {
  svg: room('s12', { noWindow: false, winX: 860 }) + rosettes('s12r', 540, 760, .12, C.goldTan) + stand('s12b', BHAVESH_D, 290, feet(.72), .72) + stand('s12n', NISHA_C.lehenga, 790, feet(.74), .74) +
    `<g transform="translate(540,490)"><g data-t="c39+0.3" data-k="pop" data-out="c40-0.1">${commentBoxSVG('s12c', 720)}</g></g>` +
    `<g transform="translate(540,490)"><g data-t="c40" data-k="pop">${commentBoxSVG('s12d', 720)}</g></g>`,
  html: pillH(540, 300, 'c39', '🏪 Dukaan hai? Comment <span class="hl">SHOP</span>', 'maroon', 'c40-0.1') + pillH(540, 300, 'c40', '👗 Outfit chahiye? Comment <span class="hl">OUTFIT</span>', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 6);
    life('s12b', t, { speak: t < T('c40'), mouth: 'grin', brows: 'up', look: [.4, 0], L: [9, -14], R: t < T('c40') ? [150, -60] : [9, -14], hR: 'point', seed: 4 });
    life('s12n', t, { speak: t > T('c40'), mouth: 'grin', brows: 'up', look: [-.4, 0], L: t > T('c40') ? [150, -60] : [9, -14], hL: 'point', R: [9, -14], seed: 2 });
    commentType('s12c', t, T('c39') + 1.0, 'SHOP', 720, 8); commentType('s12d', t, T('c40') + 1.0, 'OUTFIT', 720, 8);
  }
});

// ================= follow card: everyone full-body =================
addScene('c40e+0.3', 9999, {
  svg: courtroomBG('s13') + rosettes('s13r', 540, 780, .1, '#D9B98A') + stand('s13b', BHAVESH_D, 820, feet(.66), .66) + stand('s13n', NISHA_C.lehenga, 260, feet(.66), .66) + stand('s13j', JUDGE_S, 540, feet(.72), .72),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c40e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s13r'), 540, 780, 1, t * 5);
    life('s13j', t, { mouth: 'grin', brows: 'up', L: CLASP, R: CLASP, seed: 5 });
    life('s13n', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 2 });
    life('s13b', t, { mouth: 'grin', brows: 'up', tilt: -4, L: [9, -14], R: [150, -150], hR: 'open', seed: 4 });
  }
});

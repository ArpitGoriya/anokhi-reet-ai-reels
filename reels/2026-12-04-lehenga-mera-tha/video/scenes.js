// ===== Lehenga mera tha (Aditi, the influencer Tanvi, roommate Pooja; female voice; app named only at the end) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const tick = (x, y, at, r = 24) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><circle r="${r}" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M${-r * .45},0 L${-r * .1},${r * .35} L${r * .5},${-r * .35}" fill="none" stroke="#fff" stroke-width="${r * .24}" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const fmt = n => { const s = String(Math.round(n)); if (s.length <= 3) return s; const last3 = s.slice(-3), rest = s.slice(0, -3); return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3; };
// the influencer's reel: Tanvi twirling in Aditi's lavender lehenga
const tanviReel = id => reelScreenSVG(id, 'style.with.tanvi', `<circle cx="0" cy="-60" r="300" fill="#4A3A5E"/>` + sparks([[-170, -300], [170, -260], [-180, 120]], '-1') +
  `<g id="${id}-tw">${stand(id + 't', TANVI_I, 0, 330 - 372 * .72, .72)}</g>`, '0');
const twirl = (id, t) => { tf($(id + '-tw'), 0, 0, 1, Math.sin(t * 3) * 6); life(id + 't', t, { mouth: 'grin', brows: 'up', look: [0, 0], L: [150, -60], hL: 'open', R: [150, -60], hR: 'open', tilt: Math.sin(t * 3) * 6, seed: 9 }); };
const likesUp = (id, t, t0, d) => { const el = $(id + '-likes'); if (el) el.textContent = fmt(200000 * E.out(clamp((t - t0) / d))); };

// ================= S1 hook: the viral reel — "2 LAKH likes… lehenga MERA?!" + tag your Insta friend =================
addScene(0, 'c5', {
  svg: room('s1', { noWindow: false, winX: 860 }) + `<g transform="translate(400,780) scale(.82)"><g data-t="-1">${phoneSVG('s1p', 0, 0, 560, 1000, tanviReel('s1r'))}</g></g>` +
    `<g transform="translate(400,780) scale(.82)">` +
    `<g transform="translate(-150,-120)"><g data-t="c4" data-k="pop"><rect x="-110" y="-30" width="220" height="60" rx="30" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">Wahi rang ✓</text></g></g>` +
    `<g transform="translate(-140,100)"><g data-t="c4+0.6" data-k="pop"><rect x="-110" y="-30" width="220" height="60" rx="30" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">Wahi kaam ✓</text></g></g></g>` +
    stand('s1a', ADITI.home, 860, feet(.66), .66),
  html: `<div class="title" style="top:330px;font-size:56px" data-t="-1" data-out="c3-0.1">2 LAKH likes… lehenga <span class="g">MERA</span>?! 😳</div>` +
    pillH(540, 300, 'c3', '<span class="hl">Insta wale dost</span> ko tag karo 📲', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    twirl('s1r', t); likesUp('s1r', t, 0, 2.6);
    life('s1a', t, { mouth: t > T('c2') ? 'o' : 'flat', brows: 'up', look: [-.8, 0], L: [120, -150], hL: 'open', R: [9, -14], y: hop(t, T('c2'), 16), seed: 2 });
  }
});

// ================= S2 flashback: last year's reception, worn once, photos =================
addScene('c5', 'c9', {
  svg: SEPIA_DEF + `<g filter="url(#sepia)">` + weddingBG() + stand('s2a', ADITI.lehenga, 540, feet(.8), .8) + `</g>` +
    `<g transform="translate(820,620)"><g data-t="c8" data-k="pop" data-out="c8+0.5">${flashSVG(110)}</g></g>` + tick(800, 900, 'c7+0.2', 34),
  html: pillH(540, 300, 'c5', '⏪ <span class="hl">Pichle saal…</span>', 'maroon', 'c7-0.05') + pillH(540, 300, 'c7', '<span class="hl">1 baar</span> pehna ✓', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1380, tin: .3, trans: 'fade',
  upd(t) { life('s2a', t, { mouth: 'grin', brows: 'up', look: [.6, 0], L: [9, -14], R: t > T('c8') - .2 ? [150, -150] : [9, -14], hR: 'open', tilt: 4, blush: .3, seed: 2 }); }
});

// ================= S3 phir almari mein =================
addScene('c9', 'c10', {
  svg: room('s3') + almirahSVG('s3a', 540, FLOOR + 20, 1.45),
  html: pillH(540, 300, 'c9', 'Phir <span class="hl">almari</span> mein 🔒', 'maroon'),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1380, tin: .2, trans: 'fade',
  init(s) { $('s3a-inside').innerHTML = `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/><g transform="translate(0,-390)">${lehengaHangerSVG('', LAVENDER, .5)}</g>`; },
  upd(t) { doors('s3a', 1 - P(t, T('c9') + .2, .6, E.io)); }
});

// ================= S4 she lists it (app name hidden) =================
function listRow(y, txt, at) {
  return `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-220" y="-40" width="440" height="80" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
    `<text x="-190" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text></g></g>` + tick(180, y, at);
}
const listing = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<g transform="translate(0,-170)"><rect x="-150" y="-160" width="300" height="300" rx="20" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>${lehengaHangerSVG('', LAVENDER, .6)}</g>` +
  listRow(80, 'Lavender Lehenga', 'c10+0.3') + listRow(180, 'Rent par', 'c10+0.9');
addScene('c10', 'c11', {
  svg: room('s4', { noWindow: false, winX: 90 }) + stand('s4a', ADITI.home, 270, feet(.74), .74) +
    `<g transform="translate(760,800) scale(.66)"><g data-t="c10" data-k="pop">${phoneSVG('s4p', 0, 0, 560, 1000, listing)}</g></g>`,
  html: pillH(540, 300, 'c10+0.9', 'Lavender Lehenga · <span class="hl">Rent par</span> ✓', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1380, tin: .2, trans: 'fade',
  upd(t) { life('s4a', t, { mouth: 'smile', brows: 'up', look: [.8, 0], L: [9, -14], R: [150, -80], hR: 'point', seed: 2 }); }
});

// ================= S5 Asli TWIST card =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#5A0F1C"/><circle cx="540" cy="860" r="520" fill="#7A1426"/>` + rosettes('s5r', 540, 860, .14, '#A8323F') +
    `<g transform="translate(540,800)"><g data-t="c11+0.1" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="#fff">Asli</text><text y="170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="190" fill="${C.gold}">TWIST!</text><text y="330" text-anchor="middle" font-size="120">🔥</text></g></g>` +
    sparks([[200, 560], [880, 600], [180, 1200], [900, 1240]], 'c11+0.3'),
  noWm: true, capY: 1380, tin: .15, trans: 'fade',
  upd(t) { tf($('s5r'), 540, 860, 1, t * 20); }
});

// ================= night bedroom: Aditi in bed, scrolling; phone glow =================
const bedroom = (id, extra = '') => homeBG(id, { night: true, noClock: true, noShelf: true, winX: 760, lampX: 300 }) + `<rect width="${W}" height="${H}" fill="#1A2440" opacity=".35"/>` + extra;
const inBed = (id, x, look, bedX, sc = .74) => bedSVG(bedX, FLOOR - 110, 560) + bust(id, look, x, FLOOR - 30, sc) +
  `<path d="M${bedX - 160},${FLOOR - 140} H${bedX + 280} V${FLOOR - 70} Q${bedX + 280},${FLOOR - 60} ${bedX + 260},${FLOOR - 60} H${bedX - 160} Z" fill="#6A86C4" stroke="${OL}" stroke-width="${OW}"/>`;
const glow = (id) => `<g id="${id}"><circle r="170" fill="#9FD8FF" opacity=".28"/><g transform="scale(.26)">${phoneBackSVG(1)}</g></g>`;

// ================= S6 scrolling at night… a viral reel pops up, she sits up =================
addScene('c12', 'c14', {
  svg: bedroom('s6') + inBed('s6a', 360, ADITI.home, 440) + glow('s6g'),
  html: pillH(540, 300, 'c12', '🌙 Raat ko <span class="hl">scroll</span>…', 'maroon', 'c13-0.05') + pillH(540, 300, 'c13', 'Ek <span class="hl">viral reel</span> aayi 😳', 'gold'),
  noWm: true, cam: [1.02, 1.08], fy: 900, capY: 1380, tin: .3, trans: 'fade',
  upd(t) {
    const up = P(t, T('c13') + .3, .4, E.back);
    const B = life('s6a', t, { pivot: 0, mouth: up > .5 ? 'o' : 'flat', brows: up > .5 ? 'up' : 'norm', closed: up < .5 && (t % 3) < .15, look: [.6, .3 - up * .3], y: -up * 70, L: [9, -14], R: [120, -110], hR: 'fist', tilt: lerp(-8, 0, up), seed: 2 });
    atHand('s6g', 's6a', B.hr, 10, -30, 0);
  }
});

// ================= S7 the reel: same lavender lehenga, 2 lakh likes, "Kahan se liya?" =================
addScene('c14', 'c18', {
  svg: bedroom('s7') + `<g transform="translate(540,820) scale(.95)">${phoneSVG('s7p', 0, 0, 560, 1000, tanviReel('s7r') + commentChipsSVG('s7k', ['Kahan se liya?? 😍', 'Link do!!', 'Outfit goals 🔥', 'Kahan se liya? 😍']))}</g>` + floatHeartsSVG('s7h', 8, 760, 1100),
  html: pillH(540, 300, 'c14', 'Wahi <span class="hl">lavender</span> lehenga 💜', 'gold', 'c15-0.05') + pillH(540, 300, 'c15', '❤️ <span class="hl">2,00,000</span> likes', 'maroon', 'c17-0.05') +
    pillH(540, 300, 'c17', '"Kahan se <span class="hl">liya</span>?" 😍', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1420, tin: .2, trans: 'fade',
  upd(t) {
    twirl('s7r', t); likesUp('s7r', t, T('c14'), 1.4); floatHearts('s7h', 8, t, T('c15'));
    const s = $('s7k-k0'); if (s) commentChips('s7k', 4, t, T('c16'), .55, -240, 330);
  }
});

// ================= S8 her phone: last week's booking — that same lehenga =================
addScene('c18', 'c21', {
  svg: bedroom('s8') + inBed('s8a', 360, ADITI.home, 440) + glow('s8g') +
    `<g transform="translate(540,560)"><g data-t="c19" data-k="slideR">${notifSVG('Booking ✓', 'Lavender Lehenga · pichle hafte 💜', 680)}</g></g>` +
    `<g transform="translate(560,760)"><g data-t="c20+0.3" data-k="pop" data-bob="6"><text text-anchor="middle" font-size="110">💡</text></g></g>`,
  html: pillH(540, 300, 'c20', '<span class="hl">Wahi</span> lehenga! 😳', 'maroon'),
  noWm: true, cam: [1.02, 1.06], fy: 900, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    const B = life('s8a', t, { pivot: 0, mouth: t > T('c20') ? 'big' : 'o', brows: 'up', look: [.6, 0], y: -70, L: t > T('c20') ? [120, -150] : [9, -14], hL: 'open', R: [120, -110], hR: 'fist', seed: 2 });
    atHand('s8g', 's8a', B.hr, 10, -30, 0);
  }
});

// ================= S9 roommate Pooja peeks from the next bed =================
addScene('c21', 'c23', {
  svg: bedroom('s9') + inBed('s9a', 250, ADITI.home, 330) + `<g transform="translate(780,0)">` + bedSVG(0, FLOOR - 110, 360, '#C47A9A') + `</g>` + bust('s9p', POOJA_R, 800, FLOOR - 10, .7) +
    `<path d="M640,${FLOOR - 140} H960 V${FLOOR - 60} H640 Z" fill="#C47A9A" stroke="${OL}" stroke-width="${OW}"/>`,
  html: bub(560, 330, 820, 'c22', '', '"Matlab teri <span class="hl">ALMARI</span> viral ho gayi?" 😂', 40),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    life('s9a', t, { pivot: 0, mouth: 'shy', brows: 'up', look: [.8, 0], y: -70, blush: .5, L: [9, -14], R: [9, -14], seed: 2 });
    life('s9p', t, { pivot: 0, speak: t > T('c22'), mouth: t > T('c22') ? 'talk' : 'grin', brows: 'up', look: [-.8, 0], y: lerp(80, -40, P(t, T('c21'), .5, E.out)), L: [120, -60], hL: 'point', R: [9, -14], seed: 7 });
  }
});

// ================= S10 split: likes for her, earnings for me =================
addScene('c23', 'c25', {
  svg: `<rect width="${W / 2}" height="${H}" fill="#3A2E4A"/><rect x="${W / 2}" width="${W / 2}" height="${H}" fill="#F3E3C8"/>` +
    `<rect y="${FLOOR}" width="${W / 2}" height="${H - FLOOR}" fill="#2A2233"/><rect x="${W / 2}" y="${FLOOR}" width="${W / 2}" height="${H - FLOOR}" fill="#A47648"/>` +
    stand('s10t', TANVI_I, 270, feet(.64), .64) + stand('s10a', ADITI.home, 810, feet(.66), .66) +
    `<g transform="translate(940,820)"><g data-t="c24+0.2" data-k="drop" data-bob="5">${coinSVG(0, 0, 40)}</g></g>` + splitLineSVG('s10l'),
  html: pillH(270, 470, 'c23', 'Tanvi: <span class="hl">2 lakh</span> likes 💖', 'maroon') + pillH(810, 470, 'c24', 'Aditi: <span class="hl">kamaai</span> 💰', 'gold') +
    `<div class="title" style="top:300px;font-size:58px" data-t="c24+0.4">Likes usko… <span class="g">kamaai</span> mujhe 😎</div>`,
  noWm: true, capY: 1400, tin: .2, trans: 'fade',
  upd(t) {
    
    life('s10t', t, { mouth: 'grin', brows: 'up', L: [150, -150], hL: 'open', R: [9, -14], tilt: -4, seed: 9 });
    const wink = t > T('c24') + .3;
    life('s10a', t, { mouth: wink ? 'grin' : 'smile', brows: wink ? 'sure' : 'up', closed: false, L: [9, -14], R: wink ? [150, -150] : [9, -14], hR: 'point', tilt: wink ? 6 : 0, seed: 2 });
  }
});

// ================= S11 Anokhi Reet reveal + CTA: Comment RENT =================
function listingCard() {
  return `<rect x="-300" y="-380" width="600" height="760" rx="30" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` + `<g transform="translate(0,-40) scale(1.07)">${arHeader(-310)}</g>` +
    `<rect x="-260" y="-260" width="520" height="400" rx="20" fill="${C.cream}"/><circle cx="0" cy="-70" r="170" fill="#ECE3F7"/>${stand('s11m', ADITI.lehenga, 0, 128 - 372 * .4, .4)}` +
    `<text x="-250" y="200" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Lavender lehenga 💜</text>` +
    `<text x="-250" y="250" font-family="Inter" font-weight="700" font-size="30" fill="#655C57">Reception · Rent</text>` +
    `<g transform="translate(0,315)"><rect x="-160" y="-38" width="320" height="76" rx="38" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">Booked ✓</text></g>`;
}
addScene('c25', 'c27e+0.3', {
  svg: room('s11', { noWindow: false, winX: 90 }) + rosettes('s11r', 540, 760, .12, C.goldTan) +
    `<g transform="translate(540,800)"><g data-t="c25" data-k="pop" data-out="c27-0.35"><g transform="scale(.78)">${listingCard()}</g></g></g>` +
    `<g data-t="c27-0.35" data-k="fade">${stand('s11a', ADITI.home, 540, feet(.8), .8)}</g>` +
    `<g transform="translate(540,520)"><g data-t="c27-0.2" data-k="pop">${commentBoxSVG('s11c', 720)}</g></g>`,
  html: pillH(540, 300, 'c25', '<span class="hl">Anokhi Reet</span> ✨', 'maroon', 'c26-0.05') + pillH(540, 300, 'c26', 'Apne outfits <span class="hl">rent par do</span>, aur kamao ✨', 'gold', 'c27-0.35') +
    `<div class="title" style="top:350px;font-size:72px" data-t="c27">Comment <span class="g">RENT</span> 👇</div>`,
  cam: [1, 1.04], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 6);
    life('s11a', t, { speak: true, brows: 'up', look: [0, 0], L: t > T('c27') ? [150, -40] : [9, -14], hL: 'point', R: [9, -14], tilt: 4, seed: 2 });
    commentType('s11c', t, T('c27') + .15, 'RENT', 720, 9);
  }
});

// ================= follow card: everyone full-body =================
addScene('c27e+0.3', 9999, {
  svg: room('s12') + rosettes('s12r', 540, 780, .1, C.goldTan) + stand('s12p', POOJA_R, 800, feet(.68), .68) + stand('s12t', TANVI_I, 270, feet(.66), .66) + stand('s12a', ADITI.home, 540, feet(.74), .74),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c27e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s12r'), 540, 780, 1, t * 5);
    life('s12a', t, { mouth: 'grin', brows: 'up', tilt: 3, L: CLASP, R: CLASP, seed: 2 });
    life('s12t', t, { mouth: 'grin', brows: 'up', tilt: -4, L: [9, -14], R: [150, -150], hR: 'open', seed: 9 });
    life('s12p', t, { mouth: 'grin', brows: 'up', tilt: 4, L: [150, -150], hL: 'open', R: [9, -14], seed: 7 });
  }
});

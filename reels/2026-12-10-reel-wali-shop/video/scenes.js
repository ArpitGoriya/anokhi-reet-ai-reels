// ===== Reel wali shop (Meena ben × Anokhi Reet collab): 15 scenes, timed to the voice (see captions.js) =====
// Characters: MEENA (reused), a creator in a mirror-work chaniya choli, customers. Reused props: instaPostSVG, notifSVG,
// appStepsSVG, barSVG/barSet, oldBoardSVG, fairyLightsSVG. New: marketTopBG/marketTopUpd, qrStandeeSVG.
const MS = MEENA.shop, MN = MEENA.night;
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const wrap = (id, inner) => `<g id="${id}">${inner}</g>`;
const CREATOR = dress(COLLEGE_GIRL, { top: C.lehenga, topD: C.lehengaDark, pallu: '#F2C14E', embroidery: true, necklace: true, skirt: { c: '#2F6E99', d: '#244F70', b: C.gold, w: 230 } });
const GIRL2 = dress(CUSTOMER_W, { pallu: '#F7C548', skirt: { c: C.pink, d: C.pinkDark, b: C.gold } });
const WEEKS = [5, 5, 5, 40, 5, 5];
const chartCard = (id, vals) => `<rect x="-400" y="-300" width="800" height="560" rx="30" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><rect x="-400" y="-300" width="800" height="80" rx="30" fill="url(#mar)"/>` +
  `<text x="-370" y="-246" font-family="Inter" font-weight="800" font-size="34" fill="#FFF2DF">Anokhi Reet · Weekly inquiries</text><path d="M-350,200 H350" stroke="#E6E0D9" stroke-width="4"/>` +
  vals.map((_, i) => `<g transform="translate(${-290 + i * 116},200)">${barSVG(`${id}-b${i}`, i === 3 ? C.red : C.goldTan, 80)}</g>`).join('');
const barsTo = (id, vals, k) => vals.forEach((v, i) => barSet(`${id}-b${i}`, v * 9 * k, k > .5 ? String(Math.round(v * k)) : ''));

// ================= S1: hook — outfits are full, the shop is half empty =================
addScene(0, 'c5', {
  svg: shopBG('r1', { sign: 'MEENA RENTALS' }) + bust('me1', MS, 540, FLOOR + 30, 1.0) + counterSVG(FLOOR + 30),
  html: `<div class="title" style="top:440px">Outfits <span class="g">full</span>…<br>dukaan <span class="g">KHAALI</span></div>`,
  cam: [1, 1.04],
  upd(t) { life('me1', t, { pivot: 0, look: [Math.sin(t * .8) * .8, -0.1], mouth: 'flat', brows: 'worry', tilt: -5, R: THINK, hR: 'fist' }); }
});

// ================= S2: Navratri or wedding season — people go to the big showroom =================
addScene('c5', 'c7', {
  svg: marketTopBG('r2'),
  html: pillH(540, 352, 'c6', 'Log <span class="hl">bade showroom</span> chale jaate', 'big'),
  upd(t) { marketTopUpd('r2', t, T('c5')); }
});

// ================= S3: an Insta page too… 180 followers, nobody sees the posts =================
addScene('c7', 'c10', {
  svg: shopBG('r3', { noSign: true, noRail: true }) + bust('me3', MS, 240, FLOOR + 40, .85) + counterSVG(FLOOR + 40) +
    instaPostSVG('r3-p', 420, 430, 560, at(700, 820, lehengaHangerSVG('', { c: C.teal, d: C.tealDark }), 1.0), '🤍 4 likes', 'Meena Rentals') +
    `<g transform="translate(700,370)"><g data-t="c8"><rect x="-200" y="-40" width="400" height="80" rx="40" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">180 followers</text></g></g>`,
  html: pillH(700, 1260, 'c9+0.3', 'Koi <span class="hl">dekhta hi nahi</span>', 'maroon'),
  upd(t) { life('me3', t, { pivot: 0, look: [0.9, -0.3], mouth: t > T('c9') ? 'sad' : 'flat', brows: 'worry', tilt: 4, R: [70, 4], hR: 'point' }); }
});

// ================= S4: 5 inquiries a week… one week 40. What happened that week? =================
addScene('c10', 'c13', {
  svg: shopBG('r4', { night: true, noRail: true, noSign: true, lamp: true, lampX: 860 }) + `<g transform="translate(540,720)">${chartCard('r4', WEEKS)}</g>` +
    `<g transform="translate(790,420)"><g data-t="c12"><circle r="52" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}"/><text y="26" text-anchor="middle" font-family="Inter" font-weight="900" font-size="76" fill="${C.redDark}">?</text></g></g>` +
    bust('me4', MN, 540, FLOOR + 140, .72) + counterSVG(FLOOR + 110),
  upd(t) {
    WEEKS.forEach((v, i) => { const k = E.out(clamp((t - T('c10') - (i === 3 ? 1.6 : i * .2)) / .5)); barSet(`r4-b${i}`, v * 9 * k, k > .6 ? String(v) : ''); });
    life('me4', t, { pivot: 0, look: [0, -0.8], mouth: t > T('c11') ? 'o' : 'flat', brows: t > T('c11') ? 'up' : 'sure', tilt: 0 });
  }
});

// ================= S5: FLASHBACK — that week Anokhi Reet made a reel collab with her shop =================
addScene('c13', 'c16', {
  svg: rentalShopBG('r5', { noMirror: true }) + fairyLightsSVG(430) + `<rect width="${W}" height="${H}" fill="#F8D36A" opacity=".08"/>` +
    stand('cr5', CREATOR, 380, 950, .86) + wrap('r5-cam', at(0, 0, `<rect x="-60" y="-100" width="120" height="200" rx="18" fill="#1E1715" stroke="${OL}" stroke-width="4"/><circle cy="-60" r="14" fill="#555"/><circle r="140" fill="url(#glow)" opacity=".5"/>`)) + bust('me5', MS, 860, FLOOR + 40, .85) + counterSVG(FLOOR + 40),
  html: `<div class="pill" style="left:200px;top:330px;font-size:32px;padding:8px 20px;background:#2b0001;color:#F8D36A;border-color:#F8D36A">⏪ Wahi hafta</div>` + pillH(540, 352, 'c15', '<span class="hl">Reel collab</span> 🎬', 'big'),
  upd(t) {
    life('cr5', t, { look: [0.6, -0.2], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 3) * 8, sway: 4, L: [120 + Math.sin(t * 4) * 20, -20], R: [120 - Math.sin(t * 4) * 20, -20], hL: 'open', hR: 'open', y: Math.abs(Math.sin(t * 3)) * -10 });
    tf($('r5-cam'), 700, 620 + Math.sin(t * 2) * 6, 1, -8);
    life('me5', t, { pivot: 0, look: [-0.8, -0.2], mouth: 'grin', brows: 'up', tilt: -3, L: CLASP, R: CLASP });
  }
});

// ================= S6: one reel, on BOTH pages — Anokhi Reet's audience straight to her shop =================
addScene('c16', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="820" r="460" fill="url(#glow)"/>` +
    instaPostSVG('r6-p', 250, 380, 580, at(540, 880, person('r6g', CREATOR), .55), '❤️ 12.4K', 'Anokhi Reet × Meena Rentals') +
    `<g transform="translate(780,430)"><g data-t="c16+0.3" data-swing="8"><rect x="-90" y="-30" width="180" height="60" rx="30" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.redDark}">COLLAB</text></g></g>` +
    [[130, 1160], [950, 1120], [140, 520]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c17+${(i * .3).toFixed(1)}">${at(0, 0, `<rect x="-60" y="-110" width="120" height="220" rx="18" fill="#1E1715" stroke="${OL}" stroke-width="4"/><rect x="-50" y="-96" width="100" height="192" rx="10" fill="#F6E3CF"/><path d="M-14,-20 L20,0 L-14,20 Z" fill="${C.red}"/>`, .9, (i - 1) * 8)}</g></g>`).join(''),
  html: pillH(540, 350, 'c16', '<span class="hl">Dono pages</span> pe', 'big'),
  init() { face('r6g', 1, { mouth: 'grin', brows: 'up' }); arm('r6g', 'L', 120, -20, 'open'); arm('r6g', 'R', 120, -20, 'open'); },
  cam: [1, 1.04]
});

// ================= S7: notification rain — new followers, new inquiries =================
const NOTES = [['Meena Rentals', '+ New follower'], ['Anokhi Reet', 'New inquiry 💬'], ['Meena Rentals', '+ New follower'], ['Anokhi Reet', 'New inquiry 💬'], ['Meena Rentals', '+ New follower']];
addScene('c19', 'c22', {
  svg: shopBG('r7', { noSign: true, noRail: true }) + bust('me7', MS, 540, FLOOR + 40, .95) + counterSVG(FLOOR + 40) +
    NOTES.map(([n, m], i) => `<g transform="translate(540,${430 + i * 135})"><g data-t="c${i < 3 ? 20 : 21}+${((i % 3) * .35).toFixed(2)}" data-k="drop">${notifSVG(n, m, 640)}</g></g>`).join(''),
  upd(t) { life('me7', t, { pivot: 0, look: [0, -0.8], mouth: 'big', brows: 'up', tilt: 4, L: CLASP, R: CLASP, y: hop(t, T('c21'), 12) }); }
});

// ================= S8: people rent a LOOK, not cloth — and a look shows in a reel, not on a rack =================
addScene('c22', 'c26', {
  svg: splitSVG('r8', `<rect width="540" height="${H}" fill="#EDE6DC"/>` + at(270, 760, lehengaHangerSVG('r8-h', { c: '#2F6E99', d: '#244F70' }), 1.0),
    `<rect x="540" width="540" height="${H}" fill="#2b0001"/><circle cx="810" cy="760" r="320" fill="url(#glow)"/>${fairyLightsSVG(440)}` + stand('cr8', CREATOR, 810, 950, .78)),
  html: pillH(270, 360, 'c22+0.2', 'Cheez: <span class="hl">KAPDA</span>') + pillH(810, 360, 'c23', 'Experience: <span class="hl">LOOK</span>', 'gold'),
  upd(t) { life('cr8', t, { look: [0, -0.3], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 3) * 8, sway: 4, L: [120 + Math.sin(t * 4) * 20, -20], R: [120 - Math.sin(t * 4) * 20, -20], hL: 'open', hR: 'open', y: Math.abs(Math.sin(t * 3)) * -10 }); }
});

// ================= S9: the whole market showed cloth — nobody showed the LOOK =================
addScene('c26', 'c28', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/>` +
    [[50, 560, C.pink, C.pinkDark, 'Patel Rentals'], [390, 560, C.emerald, C.emeraldDark, 'Shree Dresses'], [730, 560, C.marigold, '#C9821E', 'Navrang Rental']].map(([x, y, c, d, h], i) =>
      `<g data-t="c26+${(i * .25).toFixed(2)}" data-k="rise">${instaPostSVG('r9-p' + i, x, y, 300, at(x + 150, y + 190, lehengaHangerSVG('', { c, d }), .45), '🤍 3', h)}</g>`).join(''),
  html: `<div class="title" style="top:430px;font-size:64px" data-t="c27"><span class="g">LOOK</span> koi nahi dikha raha</div>`
});

// ================= S10: a new collab reel every month — "As seen on Anokhi Reet" board + QR standee =================
addScene('c28', 'c31', {
  svg: rentalShopBG('r10', { noMirror: true }) + `<g transform="translate(540,400) scale(.8)"><g data-t="c28+0.3" data-k="drop">${oldBoardSVG('AS SEEN ON', 'Anokhi Reet')}</g></g>` + bust('me10', MS, 380, FLOOR + 40, .95) + counterSVG(FLOOR + 40) +
    `<g transform="translate(820,${FLOOR + 10})"><g data-t="c29" data-k="drop">${qrStandeeSVG('Book on Anokhi Reet')}</g></g>`,
  html: pillH(540, 1230, 'c29+0.3', 'Har mahine ek <span class="hl">collab reel</span>', 'big'),
  upd(t) { life('me10', t, { pivot: 0, look: [0.6, -0.2], mouth: 'grin', brows: 'sure', tilt: 3, R: [72, 2], hR: 'point' }); }
});

// ================= S11: 2 months later — 180 → 4,500 followers, 40 inquiries every week =================
addScene('c31', 'c36', {
  svg: `<rect width="${W}" height="${H}" fill="${C.cream}"/>` + rosettes('r11-r', 540, 860, .08, C.goldTan) +
    `<g transform="translate(540,520)"><g data-t="c31">${at(0, 0, calendarSVG('r11-cal', '2 MAHINE', 'BAAD'), .6)}</g></g>` +
    `<g transform="translate(540,780)"><g data-t="c32"><rect x="-260" y="-70" width="520" height="140" rx="30" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><text id="r11-f" y="24" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#1F7A4D">180</text><text y="58" text-anchor="middle" font-family="Inter" font-weight="700" font-size="24" fill="#655C57">followers</text></g></g>` +
    `<g transform="translate(540,1120) scale(.7)"><g data-t="c34">${chartCard('r11', [40, 40, 40, 40, 40, 40])}</g></g>`,
  upd(t) {
    tf($('r11-r'), 540, 860, 1, t * 5);
    $('r11-f').textContent = Math.round(lerp(180, 4500, E.out(clamp((t - T('c33')) / 1.2)))).toLocaleString('en-IN');
    [40, 40, 40, 40, 40, 40].forEach((v, i) => { const k = E.out(clamp((t - T('c35') - i * .12) / .5)); barSet(`r11-b${i}`, v * 9 * k, k > .6 ? '40' : ''); });
  }
});

// ================= S12: tracking — booking confirmed → payment → ready → pickup, on both phones =================
const STEPS = [['✅', 'Booking Confirmed'], ['💳', 'Payment Done'], ['👗', 'Outfit Ready'], ['📅', 'Pickup Scheduled'], ['🛍️', 'Picked Up']];
addScene('c36', 'c42', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="800" r="480" fill="url(#glow)"/>` +
    at(350, 820, phoneSVG('r12-ph', 0, 0, 560, 1000, arHeader() + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Customer · Booking</text>` + at(0, 40, appStepsSVG(STEPS, ['c37', 'c37+0.6', 'c38', 'c38+0.5', 'c38+1.0'], 500))), .72) +
    `<g transform="translate(860,720)"><g data-t="c39+0.3">${at(0, 0, phoneSVG('r12-ph2', 0, 0, 300, 520, `<rect x="-134" y="-244" width="268" height="60" fill="url(#mar)"/><text y="-204" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#FFF2DF">Meena Rentals</text><text y="-120" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#1F7A4D">✓ Picked Up</text><text y="-80" text-anchor="middle" font-family="Inter" font-weight="600" font-size="20" fill="#655C57">Same status</text>`), .9)}</g></g>` +
    bust('me12', MS, 860, FLOOR + 130, .6) + counterSVG(FLOOR + 110),
  html: pillH(540, 350, 'c36+0.2', 'Booking se pickup tak: <span class="hl">tracking</span>', 'big') + pillH(560, 1180, 'c41+0.3', '🔔 Return reminder bhi app pe'),
  upd(t) { life('me12', t, { pivot: 0, look: [-0.5, -0.6], mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP }); }
});

// ================= S13: one more benefit — people want the full reel look: ₹800 → ₹1,300 per booking =================
addScene('c42', 'c46', {
  svg: rentalShopBG('r13', { mirrorY: 720 }) + stand('gi13', GIRL2, 380, 950, .86) +
    `<g id="r13-d">${at(0, 0, dupattaIcon(), .7)}</g><g id="r13-j">${at(0, 0, jewelBoxSVG('r13-jb'), .5)}</g>`,
  html: pillH(540, 350, 'c42+0.2', 'Reel wala <span class="hl">poora look</span>', 'big') + pillH(540, 1220, 'c45', 'Avg booking: ₹800 → <span class="hl">₹1,300</span>', 'gold big'),
  upd(t) {
    const a = E.io(clamp((t - T('c44')) / .6)), b = E.io(clamp((t - T('c44') - .5) / .6));
    tf($('r13-d'), lerp(860, 420, a), lerp(520, 640, a) - Math.sin(a * Math.PI) * 120, lerp(1, .6, a)); op($('r13-d'), a < 1 ? 1 : 0);
    tf($('r13-j'), lerp(860, 400, b), lerp(820, 690, b) - Math.sin(b * Math.PI) * 100, lerp(1, .5, b)); op($('r13-j'), b < 1 ? 1 : 0);
    const got = b >= 1;
    life('gi13', t, { seed: 4, look: [0.8, 0], mouth: got ? 'grin' : 'big', brows: 'up', tilt: 5, L: CLASP, R: CLASP, y: hop(t, T('c45') + .2, 14), blush: got ? .5 : 0 });
  }
});

// ================= S14: in the market she's now the "reel wali shop" =================
addScene('c46', 'c48', {
  svg: shopFrontBG('r14', { sign: 'MEENA RENTALS', since: 'Lehenga · Chaniya Choli' }) + bust('me14', MS, 540, FLOOR + 30, .8) + counterSVG(FLOOR + 10, '#9C928A') +
    [[150, 1230, C.pink], [300, 1260, C.teal], [780, 1250, C.marigold], [930, 1230, '#7A4FA0'], [450, 1290, C.emerald]].map(([x, y, c], i) => `<g transform="translate(${x},${y})"><g data-t="c46+${(i * .12).toFixed(2)}" data-k="rise">${at(0, 0, personIcon(c), 1.2)}</g></g>`).join(''),
  html: `<div class="bubble" style="left:300px;top:1060px" data-t="c47">"Woh <span class="hl">reel wali</span> shop!"</div>`,
  upd(t) { life('me14', t, { pivot: 0, look: [0, 0.3], mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, blush: .4 }); }
});

// ================= S15: show your shop on a REEL — list on Anokhi Reet, comment COLLAB =================
addScene('c48', 9999, {
  svg: shopBG('r15', { noSign: true }) + rosettes('r15-r', 540, 780, .08, C.goldTan) + bust('me15', MS, 540, FLOOR + 30, .95) + counterSVG(FLOOR + 30),
  html: `<div class="title" style="top:400px;font-size:66px" data-t="c48" data-out="c50-0.05">Sirf rack pe nahi…<br><span class="g">REEL</span> pe dikhaiye</div>` +
    pillH(540, 380, 'c50', '<span class="hl">Anokhi Reet</span> pe list karein', 'gold big') +
    `<div class="pill big" style="left:540px;top:480px;background:#2b0001;color:#F8D36A;border-color:#F8D36A" data-t="c51">Comment <span class="hl" style="color:#2b0001">COLLAB</span> 👇</div>` +
    `<div class="title" style="top:580px;font-size:46px" data-t="c51+0.8">List karo. <span class="g">Collab karo.</span> Grow karo.</div>` +
    `<div class="follow" style="left:540px;top:680px" data-t="c51+1.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="r15-b"><span id="r15-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    tf($('r15-r'), 540, 780, 1, t * 5);
    const w = clamp((t - T('c51')) / .4);
    life('me15', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, R: [lerp(9, WAVE(t, T('c51'))[0], E.io(w)), lerp(-14, WAVE(t, T('c51'))[1], E.io(w))], hR: w > .5 ? 'open' : 'fist' });
    const tp = VOICE_END + 1.2, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('r15-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('r15-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});

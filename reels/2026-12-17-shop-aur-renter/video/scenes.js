// ===== Shop aur Renter: 13 quick cuts (the reference reel's pace), timed to the voice (see captions.js) =====
// Kaka (SR_KAKA, rental-shop owner) and the renter (SR_RENTER.kurti / .garba). Male narrator, no lip-sync.
// New in the library: SR_KAKA, SR_RENTER, commentPopSVG. Reused: rentalShopBG, streetBG, splitSVG, ideaBulbSVG,
// outfitTile/sizeChips, cityMapSVG/mapPinSVG, rangeSlider, groupChatScreen, trialRoomBG, doorstepSVG, appStepsSVG,
// bokehBG, fairyLightsSVG, notifSVG, instaPostSVG.
const RK = SR_RENTER.kurti, RG = SR_RENTER.garba;
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const SHOP = 'JAY AMBE RENTALS';
const phone = (id, inner, sc = .82, x = 540, y = 860) => at(x, y, phoneSVG(id, 0, 0, 560, 1000, inner), sc);
const CUSTS = [dress(CUSTOMER_W, {}), dress(COLLEGE_GIRL, {}), dress(CUSTOMER_W, { top: '#7A4FA0', topD: '#5E3A7E' })];

// ================= S1: 500 lehenge… but where is the customer? =================
addScene(0, 'c3', {
  svg: rentalShopBG('s1', { clock: true, clockX: 900, clockY: 640, noMirror: true }) + bust('k1', SR_KAKA, 540, FLOOR + 30, 1.0) + counterSVG(FLOOR + 30) + `<g id="s1-fly">${flySVG()}</g>`,
  html: `<div class="title" style="top:420px;font-size:70px" data-t="0.05">Rental shop owners,<br><span class="g">ye dekho!</span></div>` + pillH(540, 1180, 'c2', '<span class="hl">Customer</span> kahan hai? 🤷', 'maroon'),
  cam: [1, 1.05],
  upd(t) {
    flyBuzz($('s1-fly'), t, 560, 760, 120);
    $('s1-clk-m') && tf($('s1-clk-m'), 0, 0, 1, t * 120); $('s1-clk-h') && tf($('s1-clk-h'), 0, 0, 1, t * 10);
    const yawn = t > 1.2 && t < 2.1;
    life('k1', t, { pivot: 0, look: [Math.sin(t * 2.3) * .6, -0.3], mouth: yawn ? 'o' : 'flat', brows: 'worry', tilt: -6, R: yawn ? [150, 40] : THINK, hR: 'open' });
  }
});

// ================= S2: the customer outside: my budget, my size — where? =================
addScene('c3', 'c6', {
  svg: streetBG('s2') + `<g id="s2-g">${stand('r2', RK, 0, 0, .8)}</g>`,
  html: `<div class="bubble" style="left:300px;top:520px" data-t="c4">Budget? 💸</div><div class="bubble" style="left:780px;top:640px" data-t="c5">Mera size? 📏</div>`,
  upd(t) {
    const g = glide(t, T('c3'), 2.6, 1150, 560); tf($('s2-g'), g[0], 820 + g[1], 1);
    life('r2', t, { look: [-0.2, 0.7], mouth: t > T('c4') ? 'sad' : 'flat', brows: 'worry', tilt: 6, L: [60, -70], R: [60, -70], hL: 'fist', hR: 'fist', sway: 2 });
  }
});

// ================= S3: so close… but they don't know about each other =================
addScene('c6', 'c8', {
  svg: splitSVG('s3', rentalShopBG('s3a', { noMirror: true }) + bust('k3', SR_KAKA, 270, FLOOR + 30, .8) + counterSVG(FLOOR + 30),
    streetBG('s3b') + stand('r3', RK, 810, 820, .78)),
  html: pillH(270, 360, 'c6+0.2', 'Dukaan 🏪') + pillH(810, 360, 'c6+0.5', 'Customer 📱') + pillH(540, 1200, 'c7+0.2', 'Pata hi <span class="hl">nahi!</span>', 'maroon big'),
  upd(t) {
    const shrug = t > T('c7');
    life('k3', t, { pivot: 0, look: [0.7, -0.2], mouth: 'flat', brows: 'worry', tilt: -4, L: shrug ? [120, 70] : [9, -14], R: shrug ? [120, 70] : [9, -14], hL: 'open', hR: 'open' });
    life('r3', t, { look: [-0.7, -0.2], mouth: 'sad', brows: 'worry', tilt: 4, L: shrug ? [120, 70] : [60, -70], R: shrug ? [120, 70] : [60, -70], hL: 'open', hR: 'open' });
  }
});

// ================= S4: then came Anokhi Reet =================
addScene('c8', 'c9', {
  svg: rentalShopBG('s4', { noMirror: true }) + bust('k4', SR_KAKA, 540, FLOOR + 30, 1.0) + counterSVG(FLOOR + 30) +
    `<g transform="translate(800,560)"><g data-t="c8" data-k="pop">${at(0, 0, ideaBulbSVG(), .8)}</g></g>`,
  html: pillH(540, 360, 'c8+0.3', 'Tab aaya <span class="hl">Anokhi Reet</span>', 'gold big'),
  upd(t) { life('k4', t, { pivot: 0, look: [0, -0.8], mouth: 'grin', brows: 'up', tilt: 4, R: IDEA, hR: 'point', y: hop(t, T('c8'), 14) }); }
});

// ================= S5: list your outfits — photo, size and rent =================
const LIST = arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Naya outfit list karo</text>` +
  `<g transform="translate(0,-110)"><g data-t="c9+0.2" data-k="pop">${outfitTile(C.red, C.redDark, 300)}</g></g>` +
  `<text x="-240" y="110" font-family="Inter" font-weight="700" font-size="26" fill="#655C57">Size</text><g transform="translate(0,170)">${sizeChips('s5z', ['S', 'M', 'L', 'XL'])}</g>` +
  `<text x="-240" y="270" font-family="Inter" font-weight="700" font-size="26" fill="#655C57">Rent</text><g data-t="c10+0.6"><rect x="-240" y="290" width="480" height="64" rx="16" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/><text x="-216" y="333" font-family="Inter" font-weight="800" font-size="28" fill="#141110">₹ / din ✓</text></g>` +
  `<g transform="translate(0,420)"><g data-t="c10+1.2" data-k="pop"><rect x="-210" y="-40" width="420" height="80" rx="40" fill="#E3F3EA" stroke="#1F7A4D" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#1F7A4D">Shop listed ✓</text></g></g>`;
addScene('c9', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="860" r="520" fill="url(#glow)"/>` + phone('s5p', LIST, .82, 600, 860) + bust('k5', SR_KAKA, 190, 1330, .7),
  upd(t) {
    ['S', 'M', 'L', 'XL'].forEach((z, i) => chipOn('s5z', z, t > T('c10') + i * .15 && z !== 'XL'));
    life('k5', t, { pivot: 0, look: [0.8, -0.4], mouth: 'grin', brows: 'up', tilt: 6, R: [80, 10], hR: 'point' });
  }
});

// ================= S6: the renter sees shops near her, in her budget =================
const NEAR = arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">📍 Near me</text>` +
  `<clipPath id="s6c"><rect x="-240" y="-300" width="480" height="420" rx="18"/></clipPath><g clip-path="url(#s6c)"><g transform="translate(0,-90) scale(.5)">${cityMapSVG('s6m', [])}</g></g>` +
  [[-120, -170], [130, -40], [-60, 40]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c11+${(0.3 + i * .25).toFixed(2)}" data-k="drop">${mapPinSVG(i === 1 ? C.red : '#9C928A', i === 1 ? 34 : 24)}</g></g>`).join('') +
  `<g transform="translate(130,-130)"><g data-t="c11+1.2" data-k="pop"><rect x="-120" y="-30" width="240" height="56" rx="28" fill="#fff" stroke="${OL}" stroke-width="3"/><text y="8" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="${C.red}">Jay Ambe · 1 km</text></g></g>` +
  `<text x="-240" y="210" font-family="Inter" font-weight="800" font-size="28" fill="#141110">Mera budget</text><g transform="translate(0,280)">${rangeSlider('s6s', 440)}</g>` +
  `<g transform="translate(0,390)">${sizeChips('s6z', ['S', 'M', 'L'])}</g>`;
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#F7E1E8"/><circle cx="540" cy="860" r="520" fill="url(#glow)"/>` + phone('s6p', NEAR, .82, 600, 860) + bust('r6', RK, 190, 1330, .7),
  upd(t) {
    const k = E.io(clamp((t - T('c12')) / 1.0)); rangeSet('s6s', 440, lerp(.05, .2, k), lerp(.95, .55, k));
    chipOn('s6z', 'M', t > T('c12') + .6);
    life('r6', t, { pivot: 0, look: [0.8, -0.4], mouth: t > T('c11') + 1 ? 'grin' : 'smile', brows: 'up', tilt: 6, R: [80, 10], hR: 'point' });
  }
});

// ================= S7: direct chat with the shop, contact shared =================
const CHAT = groupChatScreen(SHOP, 'on Anokhi Reet', [
  { me: true, lines: ['M size mein hai? 🙏'], at: 'c13', fs: 30 },
  { who: 'Jay Ambe Rentals', lines: ['Haan ji! M aur L dono ✅'], at: 'c13+0.8', fs: 30 },
  { me: true, lines: ['📞 Contact shared'], at: 'c14', fs: 30 },
  { who: 'Jay Ambe Rentals', lines: ['📍 Shop location bhej diya'], at: 'c14+0.7', fs: 30 }], -300);
addScene('c13', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F1EC"/><circle cx="540" cy="860" r="520" fill="url(#glow)"/>` + phone('s7p', CHAT, .82, 540, 860),
  html: pillH(540, 360, 'c14+0.8', 'Sab <span class="hl">clear</span> ✓', 'gold big')
});

// ================= S8: try at the shop, or get it at home =================
addScene('c15', 'c17', {
  svg: splitSVG('s8', trialRoomBG('s8a') + stand('r8', RG, 270, 860, .7), `<rect x="540" width="540" height="${H}" fill="#F3E3C0"/>` + at(810, 900, doorstepSVG(), .95)),
  html: pillH(270, 360, 'c15', 'Shop pe <span class="hl">try</span>') + pillH(810, 360, 'c16', '<span class="hl">Ghar pe</span> delivery', 'gold'),
  upd(t) { life('r8', t, { look: [0.3, -0.2], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 3) * 6, sway: 3, L: CLASP, R: CLASP }); }
});

// ================= S9: online booking + full tracking =================
addScene('c17', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="860" r="520" fill="url(#glow)"/>` +
    phone('s9p', arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Meri booking</text>` + at(0, 20, appStepsSVG([['📅', 'Booked'], ['👗', 'Ready'], ['🚚', 'Delivered']], ['c17+0.2', 'c18', 'c18+0.6'], 480)), .82, 540, 860),
  html: pillH(540, 360, 'c18+0.3', '<span class="hl">Full tracking</span> 📲', 'gold big')
});

// ================= S10: she got her look, in her budget =================
addScene('c19', 'c21', {
  svg: bokehBG('s10') + fairyLightsSVG(440) + stand('r10', RG, 540, 860, .95),
  html: pillH(540, 360, 'c19+0.2', 'Apna <span class="hl">look</span> ✨', 'gold big') + pillH(540, 1250, 'c20', 'Apne <span class="hl">budget</span> mein', 'big'),
  upd(t) {
    bokehUpd('s10', t);
    life('r10', t, { look: [0, -0.3], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 3) * 8, sway: 4, L: [120 + Math.sin(t * 4) * 20, -20], R: [120 - Math.sin(t * 4) * 20, -20], hL: 'open', hR: 'open', y: Math.abs(Math.sin(t * 3)) * -12 });
  }
});

// ================= S11: the shop gets new customers, new inquiries =================
addScene('c21', 'c23', {
  svg: rentalShopBG('s11', { sign: SHOP, noMirror: true }) + bust('k11', SR_KAKA, 540, FLOOR + 30, .9) + counterSVG(FLOOR + 30) +
    CUSTS.map((o, i) => `<g transform="translate(${[150, 930, 820][i]},${[880, 880, 940][i]})"><g data-t="c21+${(i * .2).toFixed(1)}" data-k="rise">${stand('cu' + i, o, 0, 0, .62)}</g></g>`).join('') +
    [0, 1, 2].map(i => `<g transform="translate(540,${330 + i * 132})"><g data-t="c22+${(i * .3).toFixed(1)}" data-k="drop">${notifSVG('Anokhi Reet', 'New inquiry 💬', 560)}</g></g>`).join(''),
  upd(t) {
    life('k11', t, { pivot: 0, look: [0, -0.5], mouth: 'big', brows: 'up', tilt: 4, L: CLASP, R: CLASP, y: hop(t, T('c22'), 12) });
    CUSTS.forEach((_, i) => life('cu' + i, t, { look: [i ? -0.6 : 0.6, -0.1], mouth: 'smile', brows: 'up', seed: i + 2 }));
  }
});

// ================= S12: and new followers from Anokhi Reet's reels =================
addScene('c23', 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="760" r="520" fill="url(#glow)"/>` +
    instaPostSVG('s12p', 250, 340, 580, at(250, 400, `<g>${rentalShopBG('s12bg', { sign: SHOP, noMirror: true })}</g>`, .537) + `<g transform="translate(540,640)"><circle r="60" fill="#fff" opacity=".9"/><path d="M-18,-30 L32,0 L-18,30 Z" fill="${C.red}"/></g>`, '❤️ Reel', 'Anokhi Reet') +
    [0, 1, 2].map(i => `<g transform="translate(540,1130)"><g data-t="c24+${(i * .35).toFixed(2)}" data-k="drop" data-out="${i < 2 ? `c24+${(i * .35 + .35).toFixed(2)}` : ''}">${notifSVG(SHOP, '+ New follower', 560)}</g></g>`).join(''),
  html: pillH(540, 360, 'c23+0.2', '<span class="hl">Anokhi Reet</span> ke reels 🎬', 'gold big')
});

// ================= S13: for shop owners and renters — comment DETAIL =================
addScene('c25', 9999, {
  svg: shopFrontBG('s13', { sign: 'ANOKHI REET', since: 'Shop owner ho ya renter · sabke liye' }) + rosettes('s13-r', 540, 760, .06, C.goldTan) +
    stand('k13', SR_KAKA, 330, 965, .7) + stand('r13', RK, 750, 965, .7) +
    `<g transform="translate(540,760)"><g data-t="c28" data-k="pop">${commentPopSVG('DETAIL')}</g></g>`,
  html: pillH(540, 360, 'c26', '<span class="hl">Anokhi Reet</span> sabke liye', 'gold big') +
    `<div class="follow" style="left:540px;top:1240px" data-t="c28+1.2"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="s13-b"><span id="s13-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    tf($('s13-r'), 540, 760, 1, t * 5);
    life('k13', t, { look: [0.5, -0.2], mouth: 'grin', brows: 'up', tilt: 4, R: WAVE(t, T('c25')), hR: 'open' });
    life('r13', t, { look: [-0.5, -0.2], mouth: 'grin', brows: 'up', tilt: -4, L: WAVE(t, T('c25') + .3), hL: 'open' });
    const tp = VOICE_END + 1.4, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('s13-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('s13-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});

// ===== Quiz time! (quiz-show parody: host Ravi sir, contestant Meera, lifeline Prakashbhai; male voice) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const tag = (x, y, at, html, cls = '', out = '', fs = 34) => `<div class="pill ${cls}" style="left:${x}px;top:${y}px;font-size:${fs}px;padding:10px 22px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const OPTS = [['A', 'Teen naye outfit KHAREEDO 💸'], ['B', 'Ek hi outfit teeno mein 🔁'], ['C', 'Shaadi SKIP kar do 🙈'], ['D', 'Teeno ke liye RENT karo 👗']];
const optRows = (id, y0, gap, ats = [], sc = 1) => OPTS.map(([l, txt], i) => `<g transform="translate(540,${y0 + i * gap}) scale(${sc})"><g data-t="${ats[i] || '-1'}" data-k="slideR">${quizOptionSVG(`${id}${i}`, l, txt, 940, 120, 38)}</g></g>`).join('');
const SEAT = (id, look, x, sc) => bust(id, look, x, FLOOR + 40, sc) + `<g transform="translate(${x},${FLOOR + 40}) scale(${sc})">${hotSeatSVG()}</g>`;
const spot = (x, op_ = .35) => `<path d="M${x - 40},0 L${x + 40},0 L${x + 230},${FLOOR + 160} L${x - 230},${FLOOR + 160} Z" fill="#FFF6C8" opacity="${op_}"/>`;

// ================= S1 hook: the quiz set, an empty spotlit hot seat — "QUIZ TIME!…" =================
addScene(0, 'c4', {
  svg: quizStageBG('s1') + spot(540, .3) + `<g transform="translate(540,${FLOOR + 40})">${hotSeatSVG()}</g>` + stand('s1r', RAVI, 150, feet(.66), .66),
  html: `<div class="title" style="top:460px;font-size:84px;width:640px">QUIZ <span class="g">TIME!</span> 🧠</div>` +
    tag(540, 590, '-1', 'Zyaadatar log <span class="hl">GALAT</span> jawab dete hain 😳', 'maroon', '', 28),
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1420,
  upd(t) { quizBeams('s1', t); life('s1r', t, { speak: true, brows: 'up', look: [.6, 0], L: [9, -14], R: [150, 30], hR: 'open', seed: 1 }); }
});

// ================= S2 the spotlight finds Meera — "Sahi jawab END mein 👀" =================
addScene('c4', 'c6', {
  svg: quizStageBG('s2') + `<g id="s2sp">${spot(0, .38)}</g>` + SEAT('s2m', MEERA_Q.home, 640, .9),
  html: tag(540, 330, 'c5', 'Sahi jawab <span class="hl">END</span> mein 👀', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 900,
  upd(t) {
    quizBeams('s2', t); tf($('s2sp'), lerp(200, 640, P(t, T('c4'), .9, E.io)), 0);
    life('s2m', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [0, 0], L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S3 the question builds — host left, Meera right =================
const QL = (y, at, html) => `<div style="position:absolute;left:540px;top:${y}px;transform:translate(-50%,-50%);color:#fff;font-weight:800;font-size:40px;white-space:nowrap" data-t="${at}" data-k="fade">${html}</div>`;
addScene('c6', 'c12', {
  svg: quizStageBG('s3') + stand('s3r', RAVI, 230, feet(.72), .72) + SEAT('s3m', MEERA_Q.home, 790, .78),
  html: QL(400, 'c8', '👨‍👩‍👧 Cousin ki shaadi · <span style="color:#F8D36A">3 function</span>') + QL(470, 'c9', '💰 Budget <span style="color:#F8D36A">KAM</span>') +
    QL(540, 'c10', '🔁 Repeat <span style="color:#F8D36A">NAHI</span>') + QL(620, 'c11', 'Aap kya karengi? 🤔'),
  noWm: true, cam: [1, 1.04], fy: 900,
  upd(t) {
    quizBeams('s3', t);
    life('s3r', t, { speak: t < T('c12'), brows: 'up', look: [.8, 0], L: [9, -14], R: [70, -110], hR: 'point', seed: 1 });
    life('s3m', t, { pivot: 0, mouth: t > T('c11') ? 'worry' : 'smile', brows: t > T('c9') ? 'worry' : 'up', look: [-.6, -.3], sweat: t > T('c10') ? .5 : 0, L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S4 the four options light up one by one =================
addScene('c12', 'c16', {
  svg: quizStageBG('s4') + optRows('s4o', 520, 170, ['c12', 'c13', 'c14', 'c15']),
  html: tag(540, 330, 'c12', '🤔 Aap kya karengi?', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) {
    quizBeams('s4', t);
    const cur = t < T('c13') ? 0 : t < T('c14') ? 1 : t < T('c15') ? 2 : 3;
    for (let i = 0; i < 4; i++) quizOptionState(`s4o${i}`, i === cur ? 'on' : 'off');
  }
});

// ================= S5 timer — "Aapka jawab? A, B, C ya D? Comment karo 👇" =================
addScene('c16', 'c18', {
  svg: quizStageBG('s5') + optRows('s5o', 760, 150, [], .86) + `<g transform="translate(540,470)">${countdownClockSVG('s5c', '', 110)}</g>` +
    `<rect x="-20" y="250" width="${W + 40}" height="140" fill="#C0262D" stroke="${OL}" stroke-width="${OW}"/>`,
  html: `<div class="title" style="top:320px;font-size:54px">Aapka jawab? <span class="g">A, B, C ya D?</span> 👇</div>`,
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) { quizBeams('s5', t); tf($('s5c'), 0, 0, 1, Math.sin(t * 20) * 3); for (let i = 0; i < 4; i++) quizOptionState(`s5o${i}`, Math.floor(t * 2) % 4 === i ? 'on' : 'off'); }
});

// ================= S6 Meera sweats — "Lifeline: PHONE A FRIEND! 📞" =================
addScene('c18', 'c21', {
  svg: quizStageBG('s6') + spot(560, .3) + SEAT('s6m', MEERA_Q.home, 560, 1.0),
  html: bub(540, 420, 640, 'c19', '', '"Lifeline: <span class="hl">PHONE A FRIEND!</span>" 📞', 40),
  noWm: true, cam: [1, 1.06], fy: 900,
  upd(t) {
    quizBeams('s6', t);
    const ask = t > T('c19');
    life('s6m', t, { pivot: 0, speak: ask, mouth: ask ? undefined : 'worry', brows: 'worry', look: ask ? [0, 0] : [Math.sin(t * 4) > 0 ? .6 : -.6, 0], sweat: 1,
      R: ask ? [150, -150] : [9, -14], hR: 'open', L: ask ? [9, -14] : [60, -120], hL: 'open', seed: 2 });
  }
});

// ================= S7 split: Prakashbhai in his shop on the phone / Meera listening =================
addScene('c21', 'c28', {
  svg: splitPanel(-1, 'pl', rentalShopBG('s7a', { sign: 'Prakash Rentals', signY: 470 }) + stand('s7p', PRAKASH_S, 540, feet(.8), .8) + `<g id="s7ph">${phoneBackSVG(.42)}</g>`) +
    splitPanel(1, 'pr', quizStageBG('s7b') + SEAT('s7m', MEERA_Q.home, 540, .85) + `<g id="s7mp">${phoneBackSVG(.42)}</g>`) + splitLineSVG('s7l'),
  html: tag(270, 330, 'c22', 'Rental dukaan maalik 🏪', 'gold', '', 30) + tag(810, 330, 'c21', '📞 Lifeline', 'maroon', '', 30) +
    bub(540, 1150, 780, 'c24', '', '"Beta, meri dukaan <span class="hl">Anokhi Reet</span> pe hai, wahan dekho!" 😎', 36),
  noWm: true, cam: [1, 1.03], fy: 900, tin: .3, trans: 'fade', capY: 1380,
  upd(t) {
    const B = life('s7p', t, { speak: t > T('c24'), mouth: t > T('c24') ? undefined : 'smile', brows: 'up', look: [.5, 0], R: [150, -150], hR: 'fist', L: t > T('c26') ? [150, -40] : [9, -14], hL: 'point', seed: 3 });
    atHand('s7ph', 's7p', B.hr, splitX(-1) + 10, -30, 10);
    const M = life('s7m', t, { pivot: 0, mouth: t > T('c26') ? 'big' : 'o', brows: 'up', look: [-.6, 0], R: [150, -150], hR: 'fist', L: [9, -14], seed: 2 });
    atHand('s7mp', 's7m', M.hr, splitX(1) + 10, -30, 10);
  }
});

// ================= S8 Meera's phone: City ✓ → Occasion ✓ → 3 outfits, all "Prakashbhai Rentals" =================
const tile = (x, at, c, d, name) => `<g transform="translate(${x},40)"><g data-t="${at}" data-k="pop"><rect x="-78" y="-110" width="156" height="250" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
  `<g transform="translate(0,-30)">${lehengaHangerSVG('', { c, d, dupatta: '#FFF0F5' }, .42)}</g><text y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="${C.text}">${name}</text>` +
  `<text y="122" text-anchor="middle" font-family="Inter" font-weight="700" font-size="17" fill="${C.red}">Prakashbhai Rentals</text></g></g>`;
const step = (y, txt, at) => `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-220" y="-36" width="440" height="72" rx="36" fill="#E3F3EA" stroke="#1F7A4D" stroke-width="3"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#1F7A4D">${txt}</text></g></g>`;
addScene('c28', 'c32', {
  svg: quizStageBG('s8') + `<circle cx="540" cy="800" r="520" fill="url(#glow)" opacity=".35"/>` +
    `<g transform="translate(540,800) scale(.8)"><g data-t="c28" data-k="pop">${phoneSVG('s8p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arHeader() +
      step(-300, '📍 City ✓', 'c29') + step(-210, '🎉 Occasion: Shaadi ✓', 'c29+0.7') +
      tile(-170, 'c30', '#3E9A5E', '#2E7A48', 'Mehendi 💚') + tile(0, 'c30+0.4', '#7A4FA0', '#5D3A7E', 'Sangeet ✨') + tile(170, 'c30+0.8', C.lehenga, C.lehengaDark, 'Shaadi ❤️') +
      `<g transform="translate(0,300)"><g data-t="c31" data-k="pop"><rect x="-230" y="-42" width="460" height="84" rx="42" fill="#1F7A4D"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="800" font-size="32" fill="#fff">3 looks · 1 dukaan ✓</text></g></g>`)}</g></g>` +
    sparks([[160, 520], [920, 560], [180, 1160]], 'c31'),
  html: tag(540, 300, 'c28+0.2', '📲 App khola', 'gold', 'c31-0.05') + tag(540, 300, 'c31', '<span class="hl">Prakashbhai</span> ki dukaan se! 🏪', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1380
});

// ================= S9 "Final answer: D! 🔒" — D locks =================
addScene('c32', 'c33', {
  svg: quizStageBG('s9') + optRows('s9o', 460, 128, [], .86) + SEAT('s9m', MEERA_Q.home, 760, .66),
  html: bub(330, 1110, 440, 'c32', '', '"Final answer: <span class="hl">D!</span>" 🔒', 40),
  noWm: true, cam: [1, 1.03], fy: 800,
  upd(t) {
    quizBeams('s9', t);
    for (let i = 0; i < 3; i++) quizOptionState(`s9o${i}`, 'dim'); quizOptionState('s9o3', t > T('c32') + .5 ? 'lock' : 'on');
    life('s9m', t, { pivot: 0, speak: true, brows: 'sure', look: [-.4, -.6], R: [150, -40], hR: 'point', L: [9, -14], seed: 2 });
  }
});

// ================= S10 "SAHI JAWAB! 🎉" — D turns green, confetti, host cheers =================
addScene('c33', 'c36', {
  svg: quizStageBG('s10') + `<g transform="translate(540,520) scale(.9)">${quizOptionSVG('s10o3', 'D', OPTS[3][1], 940, 120, 38)}</g>` + stand('s10r', RAVI, 250, feet(.68), .68) + SEAT('s10m', MEERA_Q.home, 790, .68) + `<g>${confettiSVG('s10c', 46)}</g>`,
  html: `<div class="title" style="top:340px;font-size:96px" data-t="c34+1">SAHI <span class="g">JAWAB!</span> 🎉</div>`,
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1400,
  upd(t) {
    quizBeams('s10', t);
    const win = t > T('c34') + .9;
    quizOptionState('s10o3', win ? 'right' : 'lock');
    confettiFall('s10c', t, T('c34') + .9, 46);
    life('s10r', t, { speak: !win || t < T('c35') + .8, brows: 'up', look: [.7, 0], L: win ? [150, -150] : [9, -14], R: win ? [150, -150] : [70, -110], hL: 'fist', hR: win ? 'fist' : 'point', y: win ? hop(t, T('c34') + .9, 18) : 0, seed: 1 });
    life('s10m', t, { pivot: 0, mouth: win ? 'grin' : 'worry', brows: 'up', closed: win && Math.sin(t * 3) > .7, look: [-.4, -.6], L: win ? [150, -150] : CLASP, R: win ? [150, -150] : CLASP, hL: 'open', hR: 'open', seed: 2 });
  }
});

// ================= S11 split: Meera's 3 looks / Prakashbhai "🔔 Booking ×3" =================
addScene('c36', 'c38', {
  svg: splitPanel(-1, 'ql', quizStageBG('s11a') + stand('s11a1', MEERA_Q.mehendi, 330, feet(.5), .5) + stand('s11a2', MEERA_Q.sangeet, 540, feet(.52), .52) + stand('s11a3', MEERA_Q.shaadi, 750, feet(.5), .5)) +
    splitPanel(1, 'qr', rentalShopBG('s11b', { sign: 'Prakash Rentals', signY: 470 }) + stand('s11p', PRAKASH_S, 540, feet(.78), .78) + `<g id="s11ph">${phoneBackSVG(.42)}</g>`) + splitLineSVG('s11l'),
  html: tag(270, 1120, 'c36+0.3', '👗 <span class="hl">3 LOOK</span>', 'gold') + tag(760, 1000, 'c37', '🔔 Booking <span class="hl">×3</span>', 'green') +
    `<div class="title" style="top:340px;font-size:52px" data-t="c37+0.5">Meera ko 3 LOOK · <span class="g">Prakashbhai ko 3 BOOKING</span> 😎</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, tin: .3, trans: 'fade', capY: 1380,
  upd(t) {
    ['s11a1', 's11a2', 's11a3'].forEach((id, i) => life(id, t, { mouth: 'grin', brows: 'up', tilt: [-6, 0, 6][i], L: i === 1 ? CLASP : [150, 30], R: i === 1 ? CLASP : [9, -14], hL: 'open', y: hop(t, T('c36') + .2 + i * .25, 14), seed: 5 + i }));
    const B = life('s11p', t, { mouth: t > T('c37') ? 'grin' : 'smile', brows: 'up', look: [-.3, -.5], R: [70, -110], hR: 'fist', L: t > T('c37') + .3 ? [150, -150] : [9, -14], hL: 'fist', seed: 3 });
    atHand('s11ph', 's11p', B.hr, splitX(1) + 10, -40, -8);
  }
});

// ================= S12 end card: SHOP / OUTFIT =================
addScene('c38', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 940, .14, C.gold) + `<circle cx="540" cy="940" r="460" fill="url(#glow)" opacity=".4"/>` +
    `<g transform="translate(540,800)"><g data-t="c38+0.3" data-k="pop">${commentBoxSVG('s12c', 760)}</g></g>` +
    `<g transform="translate(540,1180)"><g data-t="c40-0.2" data-k="pop">${commentBoxSVG('s12d', 760)}</g></g>`,
  html: `<div class="follow" style="left:540px;top:380px" data-t="c38"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>` +
    tag(540, 650, 'c38+0.1', '🏪 Dukaan hai? Comment <span class="hl">SHOP</span>', 'gold', '', 40) + tag(540, 1030, 'c39', '👗 Outfit chahiye? Comment <span class="hl">OUTFIT</span>', 'gold', '', 40),
  noWm: true, tin: .3, trans: 'rise', capY: 1420,
  upd(t) { tf($('s12r'), 540, 940, 1, t * 5); commentType('s12c', t, T('c38') + 1.1, 'SHOP', 760, 7); commentType('s12d', t, T('c40') + .2, 'OUTFIT', 760, 9); }
});

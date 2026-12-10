// ===== Din bhar WhatsApp pe 200 photos bhejta tha… aur customer bolta "Sochke batate hain" 😩 (male voice) =====
// Jigneshbhai (JIGNESH_W) narrates; his wife Hetal (HETAL_W); customers Krupa (KRUPA_W) and her mother (KRUPA_MOM_W).
// Generic chat screens (no logo). The app is "ek app" / "? ? ?" until the reveal. No prices or ₹ (brand).
const JG = JIGNESH_W, HT = HETAL_W;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const SHOP_W = 'Jignesh Fashion';
const popIn = (el, t, at, d = .22) => { const k = P(t, at, d, E.out); op(el, k); };
const heldPhone = id => `<g id="${id}">${phoneBackSVG(.42)}</g>`;
const stoolSVG = x => `<g transform="translate(${x},${FLOOR})"><path d="M-50,0 L-36,-150 M50,0 L36,-150" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/><rect x="-74" y="-172" width="148" height="30" rx="12" fill="${C.wood}" stroke="${OL}" stroke-width="5"/></g>`;

// ================= S1 phone close-up: photos pile up, the counter runs to 200, then "Sochke batate hain 🙂" =================
addScene(0, 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#EAF3EE"/>` + `<circle cx="640" cy="980" r="480" fill="url(#glow)" opacity=".5"/>` +
    `<g id="s1p"><g transform="translate(0,40) scale(.7)">${phoneSVG('s1ph', 0, 0, 560, 1000, waBubblesScreen('s1a', 'Customer', [['Red 📸', 1, 'photo'], ['Pink 📸', 1, 'photo'], ['Green 📸', 1, 'photo'], ['Sochke batate hain 🙂', 0]]))}</g></g>` +
    `<g transform="translate(640,980)">${buzzSVG(250, 340)}</g>` + bust('s1j', JG, 200, FLOOR + 175, .95),
  html: `<div class="title" style="top:390px;font-size:60px" data-t="-1">200 photos… aur<br>'<span class="g">SOCHKE</span> batate hain' 😩</div>` +
    `<div class="pill" style="left:640px;top:575px;font-size:36px" data-t="0.3">📸 Photos bheje: <b id="s1n">0</b></div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) {
    const done = T('c4'); const sh = t < done ? Math.sin(t * 60) * 5 : 0;
    tf($('s1p'), 640 + sh, 980 + Math.cos(t * 47) * 3, 1);
    for (let i = 0; i < 3; i++) op($(`s1a-m${i}`), t > .3 + i * .35 ? 1 : 0); popIn($('s1a-m3'), t, done);
    $('s1n').textContent = Math.round(200 * clamp((t - .3) / (done - .5)));
    life('s1j', t, { pivot: 0, mouth: t > done ? 'o' : 'flat', brows: 'worry', look: [.8, -.2], tilt: t > done ? -8 : 0, R: [150, -110], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S2 the shop: Jigneshbhai, phone in hand, looks at us — "Rental shop wale, ye aapke liye 👀" =================
addScene('c5', 'c7', {
  svg: shopBG('s2', { noSign: true }) + standMirrorSVG('s2mr').replace('<g id="s2mr">', '<g id="s2mr" transform="translate(900,' + FLOOR + ') scale(.8)">') + stand('s2j', JG, 470, feet(.9), .9) + heldPhone('s2ph'),
  html: LBL('c5', 'Rental shop wale, <span class="hl">ye aapke liye</span> 👀'),
  noWm: true, cam: [1.02, 1.08], fy: 760, capY: 1420,
  upd(t) {
    const J = life('s2j', t, { mouth: talkMouth(t, true), brows: 'up', look: [0, 0], R: [95, -60], hR: 'fist', L: t > T('c6') ? [130, -40] : [9, -14], hL: 'point', seed: 1 });
    atHand('s2ph', 's2j', J.hr, 0, -30, -10);
  }
});

// ================= S3 the chat from morning: "Photo bhejo 📸" "Aur dikhao" "Red mein hai? ❤️" "Size kya hai?" "Price?" =================
const S3M = [['Hi bhaiya 🙏', 0], ['Photo bhejo 📸', 0], ['Aur dikhao', 0], ['Red mein hai? ❤️', 0], ['Size kya hai?', 0], ['Price?', 0], ['Back side dikhao 🙄', 0], ['Aur koi? 😅', 0]];
addScene('c7', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#F6EBD9"/>` + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s3ph', 0, 0, 560, 1000, waBubblesScreen('s3a', 'Customer', S3M, { sub: 'typing…' }))}</g>` +
    `<g transform="translate(130,520)" data-t="c7" data-k="pop"><text font-size="90" text-anchor="middle">🌅</text></g>`,
  html: LBL('c7', '<span class="hl">Subah</span> se… 📱'),
  noWm: true, cam: [1, 1.06], fy: 900, capY: 1420,
  upd(t) {
    const ats = [T('c7') + .2, T('c8'), T('c8') + .75, T('c9'), T('c9') + .8, T('c10'), T('c10') + .4, T('c10') + .7];
    ats.forEach((a, i) => popIn($(`s3a-m${i}`), t, a));
  }
});

// ================= S4 the shop: he clicks photos frantically; customers wait, tapping their feet; Hetal alone =================
addScene('c11', 'c13', {
  svg: shopBG('s4', { noSign: true }) + garmentStandSVG(130, 620) + `<g transform="translate(130,700)">${lehengaHangerSVG('', { c: '#F4B39A', d: '#D98F74', dupatta: '#F7D9C4' }, .8)}</g>` +
    stand('s4j', JG, 370, feet(.78), .78) + heldPhone('s4ph') + `<g id="s4fl" opacity="0">${flashSVG(110)}</g>` +
    stand('s4h', HT, 940, feet(.72), .72) + `<g id="s4c0w">${stand('s4c0', CUST_RC[0], 0, 0, .7)}</g>` + `<g id="s4c1w">${stand('s4c1', CUST_RC[2], 0, 0, .7)}</g>`,
  html: LBL('c11', 'Click… bhejo… <span class="hl">click</span> 📸', 'c12-0.05') + LBL('c12', 'Customers <span class="hl">khade</span> ⏳ · Hetal akeli 😓') +
    BUB(690, 470, 'c12+0.3', '⏳ Bhaiya?', 32) + BUB(960, 470, 'c12+0.6', '😓', 40),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const J = life('s4j', t, { mouth: 'flat', brows: 'worry', look: [-.8, 0], R: [-40, -120], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s4ph', 's4j', J.hr, -10, -20, 0);
    const p = toScene('s4j', J.hr); const f = (t * 2.2) % 1; tf($('s4fl'), p[0] - 40, p[1] - 30, .7); op($('s4fl'), f < .12 ? 1 - f / .12 : 0);
    [0, 1].forEach(i => { tf($(`s4c${i}w`), 600 + i * 165, feet(.7) - Math.max(0, Math.sin(t * 9 + i)) * 6, 1);
      life(`s4c${i}`, t, { mouth: 'flat', brows: 'angry', look: [-.8, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 4 + i }); });
    life('s4h', t, { mouth: 'o', brows: 'worry', look: [-.8, 0], tilt: Math.sin(t * 5) * 3, R: [120, -90], hR: 'open', L: [9, -14], seed: 3 });
  }
});

// ================= S5 evening: the battery drains to 1%, he slumps on a stool — "Phone ki battery khatam… aur meri bhi 😮‍💨" =================
addScene('c13', 'c15', {
  svg: shopBG('s5', { noSign: true, night: true }) + `<rect width="${W}" height="${H}" fill="#E07A3A" opacity=".18"/>` + stoolSVG(560) +
    bust('s5j', JG, 560, FLOOR + 140, 1.05) + `<g transform="translate(540,640)"><g data-t="c13" data-k="pop">${batterySVG('s5b')}</g></g>`,
  html: LBL('c13', '🌇 <span class="hl">Shaam</span> tak…', 'c14-0.05') + LBL('c14', 'Battery khatam… <span class="hl">aur meri bhi</span> 😮‍💨'),
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1420,
  upd(t) {
    batterySet('s5b', 1 - P(t, T('c13') + .2, T('c14') - T('c13') - .1));
    const tired = t > T('c14');
    life('s5j', t, { pivot: 0, mouth: tired ? 'o' : 'flat', brows: 'worry', closed: tired, look: [0, .4], tilt: tired ? 14 : 4, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S6 the chat list: "Sochke batate hain 🙂" × 6 · "Aaye: 2 😐" =================
const S6R = [['Priya', 'Sochke batate hain 🙂'], ['Neha', 'Sochke batate hain 🙂'], ['Riya', 'Sochke batate hain 🙂'], ['Pooja', 'Sochke batate hain 🙂'], ['Kavya', 'Sochke batate hain 🙂'], ['Meera', 'Sochke batate hain 🙂']];
addScene('c15', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE3D0"/>` + `<g transform="translate(540,900) scale(.84)">${phoneSVG('s6ph', 0, 0, 560, 1000, chatListScreen('s6a', S6R))}</g>`,
  html: LBL('c15', 'Aur aakhir mein… 🙂', 'c17-0.05') + LBL('c17', 'Kitne <span class="hl">aaye?</span> 🤔', 'c18-0.05') +
    `<div class="pill" style="left:540px;top:1240px;font-size:54px;background:${C.red};color:#fff" data-t="c18">Aaye: <b>2</b> 😐</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) { for (let i = 0; i < 6; i++) popIn($(`s6a-r${i}`), t, T('c16') - .1 + i * .22); }
});

// ================= S7 Hetal brings chai — "Saare outfits ek app pe daal do 📲" =================
addScene('c19', 'c21', {
  svg: shopBG('s7', { noSign: true }) + stoolSVG(330) + bust('s7j', JG, 330, FLOOR + 140, 1.0) + stand('s7h', HT, 760, feet(.86), .86) + `<g id="s7c">${chaiSVG()}</g>`,
  html: LBL('c19', 'Phir <span class="hl">Hetal</span> boli… ☕') + BUB(690, 415, 'c20', 'Saare outfits <b>ek app</b> pe daal do 📲', 32),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const H2 = life('s7h', t, { mouth: t > T('c20') ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.8, 0], tilt: -4, L: [120, -40], hL: 'open', R: CLASP, hR: 'open', seed: 3 });
    atHand('s7c', 's7h', H2.hl, -10, -20, 0, .75);
    life('s7j', t, { pivot: 0, mouth: t > T('c20') + .8 ? 'smile' : 'flat', brows: t > T('c20') + .8 ? 'up' : 'worry', look: [.8, -.2], tilt: 6, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S8 now: a customer asks; he sends one message — a single link card ("? ? ?") · "Ab bas 1 LINK 🔗" =================
addScene('c21', 'c23', {
  svg: `<rect width="${W}" height="${H}" fill="#EAF3EE"/>` + `<circle cx="540" cy="900" r="480" fill="url(#glow)" opacity=".5"/>` +
    `<g transform="translate(540,900) scale(.86)">${phoneSVG('s8ph', 0, 0, 560, 1000, waBubblesScreen('s8a', 'Customer', [['Lehenga ke photos bhejo 🙏', 0]]) +
      `<g id="s8l" opacity="0"><g transform="translate(36,70)">${linkMsgSVG('s8k', SHOP_W, ['Saare outfits yahan 😊'])}</g></g>`)}</g>` + sparks([[260, 700], [820, 680]], 'c22+0.3'),
  html: LBL('c21', 'Ab koi <span class="hl">pooche</span>… 📱', 'c22-0.05') + LBL('c22', 'Ab bas <span class="hl">1 LINK</span> 🔗'),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) { popIn($('s8a-m0'), t, T('c21') + .1); const k = P(t, T('c22') + .2, .3, E.out); op($('s8l'), k); tf($('s8l'), 0, 60 * (1 - k), 1); }
});

// ================= S9 the customer's phone: his outfits, filters Colour · Size · Rent, she taps the peach lehenga ❤️ =================
addScene('c23', 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="#F7E6E0"/>` + rosettes('s9r', 540, 900, .14, C.gold) + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s9ph', 0, 0, 560, 1000, shopBrowseScreen('s9a', SHOP_W))}</g>` +
    `<g id="s9tap" opacity="0"><circle r="34" fill="#fff" opacity=".6" stroke="${OL}" stroke-width="3"/></g>`,
  html: LBL('c23', 'Customer <span class="hl">khud</span> dekhta hai 👀', 'c24-0.05') + LBL('c24', 'Colour · Size · Rent… <span class="hl">sab</span> ✅'),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6);
    [0, 1, 2].forEach(i => popIn($(`s9a-c${i}-on`), t, T('c24') + i * .45, .15));
    const pk = T('c24') + 1.5; popIn($('s9a-sel'), t, pk); const h = P(t, pk + .1, .3, E.back || E.out); op($('s9a-h'), h);
    const tp = t - pk; op($('s9tap'), tp > -.2 && tp < .3 ? 1 : 0); tf($('s9tap'), 540 + 125 * .86, 900 + (-226 + 160) * .86, 1 + Math.max(0, tp) * 1.5);
  }
});

// ================= S10 the shop door: Krupa and her mother walk in — "Uncle, ye peach wala, size M 😊"; he's already pulling it =================
addScene('c25', 'c28', {
  svg: shopBG('s10', { noSign: true }) + stand('s10j', JG, 240, feet(.82), .82) + `<g id="s10l" opacity="0">${lehengaHangerSVG('', { c: '#F4B39A', d: '#D98F74', dupatta: '#F7D9C4' }, .7)}</g>` +
    `<g id="s10mw">${stand('s10m', KRUPA_MOM_W, 0, 0, .8)}</g>` + `<g id="s10kw">${stand('s10k', KRUPA_W, 0, 0, .76)}</g>` + heldPhone('s10ph'),
  html: LBL('c25', 'Aur jab <span class="hl">aata hai</span>… 🚪', 'c27-0.05') + LBL('c27', 'Pehle se <span class="hl">pata hai</span> ✅') +
    BUB(700, 520, 'c26', 'Uncle, ye <b>peach</b> wala,<br>size M 😊', 36),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    const w = P(t, T('c25'), 1.1, E.out);
    tf($('s10kw'), lerp(1250, 620, w), feet(.76) - (w < 1 ? Math.abs(Math.sin(t * 9)) * 8 : 0), 1); tf($('s10mw'), lerp(1450, 860, w), feet(.8) - (w < 1 ? Math.abs(Math.sin(t * 9 + 1)) * 8 : 0), 1);
    const K = life('s10k', t, { mouth: t > T('c26') ? talkMouth(t, t < T('c27')) : 'smile', brows: 'up', look: [-.8, 0], R: [100, -70], hR: 'fist', L: [9, -14], seed: 2 });
    atHand('s10ph', 's10k', K.hr, 0, -30, 8);
    life('s10m', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 5 });
    const got = t > T('c26') + .9;
    const J = life('s10j', t, { mouth: got ? 'grin' : 'smile', brows: 'up', look: [.8, 0], R: got ? [120, -80] : [9, -14], hR: 'fist', L: [9, -14], seed: 1 });
    op($('s10l'), P(t, T('c26') + .9, .25)); atHand('s10l', 's10j', J.hr, 30, 40, 0, 1);
  }
});

// ================= S11 the question: "Aapka din bhi WhatsApp pe jaata hai? 👇" · "Roz 😭" "300 photos 🙈" "Bilkul 😩" =================
addScene('c28', 'c30', {
  svg: `<rect width="${W}" height="${H}" fill="#EAF3EE"/>` + rosettes('s11r', 540, 860, .16, '#9BD3B5') + bust('s11j', JG, 780, FLOOR + 300, 1.0) +
    `<g transform="translate(380,800) scale(1.4)">${commentChipsSVG('s11c', ['Roz 😭', '300 photos 🙈', 'Bilkul 😩', 'Haan yaar 😂'])}</g>`,
  html: LBL('c28', 'Aapka din bhi <span class="hl">WhatsApp</span> pe jaata hai? 👇', '', 320, 40),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) {
    tf($('s11r'), 540, 860, 1, t * 6); commentChips('s11c', 4, t, T('c28') + .4, .45, -200, 300);
    life('s11j', t, { pivot: 0, mouth: talkMouth(t, true), brows: 'up', look: [-.3, 0], tilt: -4, R: [150, -120], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S12 split card: LEFT "Pehle: 200 photos · 0 customer 😩", RIGHT "Ab: 1 link · Customer dukaan pe 😎" =================
addScene('c30', 'c33', {
  svg: splitPanel(-1, 's12L', `<rect width="${W}" height="${H}" fill="#C9C2D6"/>` + `<g transform="translate(540,760)"><text font-size="150" text-anchor="middle">📸</text></g>` + bust('s12a', JG, 540, FLOOR + 200, 1.0)) +
    splitPanel(1, 's12R', `<rect width="${W}" height="${H}" fill="#F8E2A8"/><circle cx="540" cy="900" r="420" fill="url(#glow)" opacity=".7"/>` + `<g transform="translate(540,760)"><text font-size="150" text-anchor="middle">🔗</text></g>` + bust('s12b', JG, 540, FLOOR + 200, 1.0)) +
    splitLineSVG('s12ln'),
  html: `<div class="pill" style="left:270px;top:340px;font-size:40px" data-t="c30">Pehle 😩</div><div class="pill" style="left:270px;top:430px;font-size:32px" data-t="c30+0.3">200 photos ·<br>0 customer</div>` +
    `<div class="pill gold" style="left:810px;top:340px;font-size:40px" data-t="c31">Ab 😎</div><div class="pill gold" style="left:810px;top:430px;font-size:32px" data-t="c31+0.3">1 link ·<br>Customer dukaan pe</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1420,
  upd(t) {
    op($('s12R'), P(t, T('c31') - .1, .3));
    life('s12a', t, { pivot: 0, mouth: 'flat', brows: 'worry', closed: Math.sin(t * 2) > .8, look: [0, .3], tilt: 10, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
    life('s12b', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [0, 0], tilt: -4, R: [150, -30], hR: 'thumb', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S13 the reveal: "Aur woh app?" — the "? ? ?" turns into Anokhi Reet =================
addScene('c33', 'c35', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s13r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s13ph', 0, 0, 560, 1000, shopBrowseScreen('s13a', SHOP_W))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c34') + flash('s13fl'),
  html: LBL('c33', 'Woh <span class="hl">app</span>? 🤔', 'c34-0.05') + `<div class="title" style="top:320px;font-size:88px" data-t="c34">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { op($('s13a-sel'), 1); op($('s13a-h'), 1); [0, 1, 2].forEach(i => op($(`s13a-c${i}-on`), 1)); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    const k = P(t, T('c34'), .3); op($('s13a-real'), k); op($('s13a-q'), 1 - k);
    const f = t - T('c34'); op($('s13fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S14 end card: Jigneshbhai and Hetal at the shop, full body; comment box types SHOP; logo =================
addScene('c35', 9999, {
  svg: shopBG('s14', { noSign: true }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` + stand('s14j', JG, 380, feet(.8), .8) + stand('s14h', HT, 700, feet(.78), .78) + heldPhone('s14ph') +
    sparks([[200, 760], [540, 690], [900, 760]], 'c35+0.2') + `<g transform="translate(540,440)"><g data-t="c36" data-k="pop">${commentBoxSVG('s14cb', 700)}</g></g>`,
  html: LBL('c35', 'Apni shop <span class="hl">ONLINE</span> lao 🏪📲', 'c36-0.05', 300) + LBL('c36', 'Comment <span class="hl">SHOP</span> 👇', '', 300) +
    `<img id="s14wm" style="position:absolute;left:430px;top:1590px;width:220px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1400,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    const J = life('s14j', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c35')), hR: 'open', L: [95, -60], hL: 'fist', seed: 1 });
    atHand('s14ph', 's14j', J.hl, 0, -30, 10);
    life('s14h', t, { mouth: 'grin', brows: 'up', look: [0, 0], wink: t > T('c36'), R: [150, -30], hR: 'thumb', L: [9, -14], seed: 3 });
    commentType('s14cb', t, T('c36') + .2, 'SHOP', 700, 7);
  }
});

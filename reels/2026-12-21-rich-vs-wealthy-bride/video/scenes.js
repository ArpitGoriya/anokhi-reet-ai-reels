// ===== Which bride are you? Rich Bride vs WEALTHY Bride (one female voice reads both) =====
// Layout from the reference: a black info panel on top (gold round heading; Payal's half left, Hetal's half right,
// icons popping in as each speaks), the two brides seated on a loveseat below with name cards over their heads,
// captions with key words in red (this reel only). Payal = PAYAL_RW (left), Hetal = HETAL_RW (right). Full bodies.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const RED_CAPS = `<style>#cap .w.g{color:#FF5A4F}#cap .w.g.dim{color:#D98A84}</style>`;

const BSC = .8, FEET_Y = FLOOR + 190, SEATY = FEET_Y - 10 - 340 * BSC;   // seated: feet on the floor in front of the sofa
const PAX = 330, HEX = 750;                                           // Payal left, Hetal right
const PANEL = { x: 60, y: 255, w: 960, h: 330 };
const LC = PANEL.x + PANEL.w / 4, RC = PANEL.x + PANEL.w * 3 / 4, IY = PANEL.y + 170;   // half centres, icon row y

// ---- panel rounds: [heading, from, to] ----
const ROUNDS = [['2 MONTHS TO GO 💍', 0, 'c3'], ['1. EXPENSES', 'c3', 'c6'], ['2. GOLD', 'c6', 'c9'], ['3. ADVANCE PAYMENTS', 'c9', 'c12'],
  ['4. VENDORS', 'c12', 'c15'], ['5. OUTFITS', 'c15', 'c17'], ['MINDSET 😌', 'c17', 99]];
// ---- panel items: [id, round index, appear at, x, y, svg] ----
const lehGrid = (rent) => [0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${(i % 3 - 1) * 70},${Math.floor(i / 3) * 92 - 60})">${lehengaHangerSVG('', SIX_LEH_RW[i], .17)}` +
  (rent ? `<g transform="translate(0,78)">${panelPillSVG('RENT ✓', '#2E9E4F', 13)}</g>` : `<text x="22" y="70" font-size="24">💸</text>`) + `</g>`).join('');
const ITEMS = [
  ['i0a', 0, 'c1+0.3', LC, IY, panelIconSVG('👰‍♀️🤵', 'PAYAL', .9)],
  ['i0b', 0, 'c2', RC, IY, panelIconSVG('👰‍♀️🤵', 'HETAL', .9)],
  ['i1a', 1, 'c3+1.0', LC - 80, IY, panelIconSVG('💵', 'CASH')],
  ['i1b', 1, 'c3+1.5', LC, IY, `<text y="14" text-anchor="middle" font-size="44" fill="#fff" font-weight="900">+</text>`],
  ['i1c', 1, 'c3+1.6', LC + 90, IY, `<g transform="translate(0,-6)">${upiPillSVG()}</g><text y="78" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff">UPI</text>`],
  ['i1d', 1, 'c4+1.3', RC - 110, IY, panelIconSVG('💳', 'CREDIT CARD')],
  ['i1e', 1, 'c5+1.0', RC - 20, IY, `<text y="14" text-anchor="middle" font-size="44" fill="#fff" font-weight="900">→</text>`],
  ['i1f', 1, 'c5+1.3', RC + 70, IY - 30, panelIconSVG('✈️', '', .8)],
  ['i1g', 1, 'c5+1.8', RC + 150, IY - 30, panelIconSVG('🏠', '', .8)],
  ['i1h', 1, 'c5+2.6', RC + 110, IY + 62, panelPillSVG('FREE', '#2E9E4F', 28)],
  ['i2a', 2, 'c6+0.8', LC, IY - 20, [0, 1, 2, 3, 4].map(i => `<g transform="translate(${(i < 3 ? (i - 1) * 80 : (i - 3.5) * 80)},${i < 3 ? -30 : 40})">${necklaceIconSVG(.7)}</g>`).join('')],
  ['i2b', 2, 'c6+1.6', LC, IY + 108, panelPillSVG('5 HEAVY SETS', '#4A4650', 22)],
  ['i2c', 2, 'c7+0.6', RC - 80, IY - 20, [0, 1].map(i => `<g transform="translate(0,${i * 70 - 30})">${necklaceIconSVG(.7)}</g>`).join('')],
  ['i2d', 2, 'c7+1.4', RC, IY - 10, `<text y="14" text-anchor="middle" font-size="44" fill="#fff" font-weight="900">+</text>`],
  ['i2e', 2, 'c7+2.0', RC + 90, IY - 10, goldBarSVG(1.2)],
  ['i2f', 2, 'c8+0.3', RC, IY + 108, panelPillSVG('SAVES 25% MAKING CHARGES', '#2E9E4F', 18)],
  ['i3a', 3, 'c9+0.3', LC, IY - 40, panelIconSVG('👨‍🍳 🏛️ 📸', '', .7)],
  ['i3b', 3, 'c9+1.4', LC, IY + 50, panelIconSVG('💵', 'ADVANCE PAYMENT', .7)],
  ['i3c', 3, 'c10+0.2', RC, IY - 40, panelIconSVG('👨‍🍳 🏛️ 📸', '', .7)],
  ['i3d', 3, 'c10+1.6', RC - 70, IY + 50, panelIconSVG('💵', 'ADVANCE', .7)],
  ['i3e', 3, 'c10+2.2', RC + 70, IY + 50, panelIconSVG('🛡️', 'INSURANCE 0.5%', .7)],
  ['i4a', 4, 'c12+0.5', LC - 60, IY - 20, panelIconSVG('🏛️', '', .9)],
  ['i4b', 4, 'c12+2.0', LC + 60, IY - 20, panelIconSVG('🍽️', '', .9)],
  ['i4c', 4, 'c12+2.6', LC, IY + 62, `<text y="8" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff">DIFFERENT VENDORS</text>`],
  ['i4d', 4, 'c13+1.5', LC, IY + 112, panelPillSVG('18% GST*', '#C62828', 24)],
  ['i4e', 4, 'c14+0.3', RC, IY - 20, panelIconSVG('🏛️', '', .9)],
  ['i4f', 4, 'c14+0.9', RC, IY + 62, `<text y="8" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff">SAME VENUE PACKAGE</text>`],
  ['i4g', 4, 'c14+2.5', RC, IY + 112, panelPillSVG('5% GST*', '#2E9E4F', 24)],
  ['i5a', 5, 'c15+0.8', LC, IY, lehGrid(false)],
  ['i5b', 5, 'c15+2.4', LC, IY + 118, panelPillSVG('6 NAYE · 1 BAAR 💸', '#C62828', 18)],
  ['i5c', 5, 'c16+1.0', RC, IY, lehGrid(true)],
  ['i5d', 5, 'c16+2.2', RC, IY + 118, panelPillSVG('6 LOOKS · RENT PE ✓', '#2E9E4F', 18)],
  ['i6a', 6, 'c17', LC, IY, panelIconSVG('💸', 'RICH BRIDE')],
  ['i6b', 6, 'c18', RC, IY, panelIconSVG('💚', 'WEALTHY BRIDE')],
];

// ================= Main: panel + Payal & Hetal on the loveseat, one long scene for the whole conversation =================
addScene(0, 51.9, {
  svg: panelledRoomBG('m') + loveseatSVG(130, 950, SEATY + 20 * BSC) +
    stand('pa', PAYAL_RW.sit, PAX, SEATY, BSC) + stand('he', HETAL_RW.sit, HEX, SEATY, BSC) + `<g id="heph"><g transform="scale(.13)">${phoneSVG('hep', 0, 0, 420, 820, '')}</g></g>` +
    `<g transform="translate(${PAX},${SEATY - 470 * BSC})"><g id="tagP" opacity="0">${nameCardSVG('Payal', 'Rich Bride', 'Mindset', '#D32F2F')}</g></g>` +
    `<g transform="translate(${HEX},${SEATY - 470 * BSC})"><g id="tagH" opacity="0">${nameCardSVG('Hetal', 'Wealthy Bride', 'Mindset', '#2E9E4F')}</g></g>` +
    infoPanelSVG('pn', PANEL.x, PANEL.y, PANEL.w, PANEL.h) +
    ITEMS.map(([id, , , x, y, svg]) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${svg}</g></g>`).join('') +
    EMO('eP', PAX - 150, SEATY - 300 * BSC, '😳', 60) + EMO('eP2', PAX - 150, SEATY - 300 * BSC, '🤔', 60) + EMO('eP3', PAX - 150, SEATY - 300 * BSC, '🫢', 60) + EMO('eH', HEX + 150, SEATY - 300 * BSC, '😌', 60),
  html: RED_CAPS + `<img id="pnLogo" style="position:absolute;left:872px;top:${PANEL.y + 14}px;width:112px;opacity:0;background:#F7F0E3;border-radius:14px;padding:6px" src="">`,
  noWm: true, cam: [1, 1.02], fy: 900, capY: 1250,
  init() { $('pnLogo').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    // heading + items for the current round
    const r = ROUNDS.findIndex(([, a, b]) => t >= T(a) && t < T(b)), R = ROUNDS[Math.max(0, r)];
    const into = t - T(R[1]); $('pn-h').textContent = into < .25 && r > 0 ? '' : R[0];
    ITEMS.forEach(([id, ri, at]) => { if (ri === r) popIn(id, t, T(at)); else op($(id), 0); });
    $('pnLogo').style.opacity = r === 5 && t > T('c16') + 1 ? 1 : 0;
    popIn('tagP', t, .2); popIn('tagH', t, .5);

    // who is talking: Payal = odd caption rows, Hetal = even rows (c1 P, c2 H, c3 P, c4-5 H, c6 P, c7-8 H, c9 P, c10-11 H, c12 P, c13-14 H, c15 P, c16 H, c17 P, c18 H)
    const HROWS = ['c2', 'c4', 'c5', 'c7', 'c8', 'c10', 'c11', 'c13', 'c14', 'c16', 'c18'];
    const cur = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c15b', 'c16', 'c17', 'c18'].filter(c => t >= T(c)).pop() || 'c1';
    const hTalk = HROWS.includes(cur) && t < 51.6, pTalk = !HROWS.includes(cur) && t < 51.6;

    // ---- Payal: big gestures; reactions while Hetal talks ----
    const g = Math.sin(t * 3.1), wave = [70 + g * 15, -90 + Math.cos(t * 2.3) * 25];
    let pa = { mouth: pTalk ? talkMouth(t, true) : 'flat', brows: 'up', look: [pTalk ? .3 : .8, 0], tilt: pTalk ? g * 3 : 0, R: pTalk ? wave : [9, -14], hR: 'open', L: [9, -14], hL: 'open', seed: 5 };
    if (cur === 'c5') pa = { ...pa, mouth: 'shock', look: [.9, 0] };                                   // free honeymoon?! 😳
    if (cur === 'c6') pa = { ...pa, L: [160, -170], hL: 'open', tilt: -6 };                             // hair flip 💁‍♀️
    if (cur === 'c7' || cur === 'c8') pa = { ...pa, mouth: 'flat', brows: 'worry', R: [150, -150], hR: 'open', look: [.6, -.3] };   // scratching her head
    if (cur === 'c13' || cur === 'c14') pa = { ...pa, mouth: 'o', brows: 'up', R: [70, -120], hR: 'open' };   // covering her mouth 🫢
    if (cur === 'c16') pa = { ...pa, mouth: 'shock', R: [150, -40], hR: 'fist', look: [.9, 0], tilt: 6 };    // jaw drops, grabs Hetal's arm
    if (cur === 'c17') pa = { ...pa, R: [100, -60], hR: 'open', tilt: 8, look: [.9, 0] };              // leaning in
    if (cur === 'c18') pa = { ...pa, mouth: 'o', look: [.9, 0] };
    life('pa', t, pa);

    // ---- Hetal: calm, phone in hand, raised eyebrow, smug smile ----
    const H = life('he', t, { mouth: hTalk ? talkMouth(t, true) : (cur === 'c18' || t > 51.6 ? 'smirk' : 'smile'), brows: 'up', look: [hTalk ? -.2 : -.8, 0],
      tilt: cur === 'c18' ? -5 : 0, R: [70, -40], hR: 'fist', L: hTalk ? [60 + Math.sin(t * 2) * 10, -50] : [9, -14], hL: 'open', seed: 8 });
    atHand('heph', 'he', H.hr, 6, -40);

    popIn('eP', t, T('c5') + .9); op($('eP'), cur === 'c5' || cur === 'c16' ? 1 : 0);
    op($('eP2'), cur === 'c7' || cur === 'c8' ? 1 : 0); op($('eP3'), cur === 'c13' || cur === 'c14' ? 1 : 0);
    popIn('eH', t, T('c18') + .2);
  }
});


// ================= End card: RICH BRIDE 💸 vs WEALTHY BRIDE 💚 · "Aap kaunsi bride ho? 👇" · comment box types OUTFIT =================
addScene(51.9, 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F1E6D3"/>` + rosettes('ecr', 540, 900, .16, '#E6D6BA') +
    stand('ep', PAYAL_RW.stand, 330, feet(.7), .7) + stand('eh', HETAL_RW.stand, 750, feet(.7), .7) +
    `<g transform="translate(330,640)"><g data-t="52.1" data-k="pop">${panelPillSVG('RICH BRIDE 💸', '#D32F2F', 34)}</g></g>` +
    `<g transform="translate(750,640)"><g data-t="52.4" data-k="pop">${panelPillSVG('WEALTHY BRIDE 💚', '#2E9E4F', 34)}</g></g>` +
    `<g transform="translate(540,470)"><g data-t="52.8" data-k="pop">${commentBoxSVG('ecb', 700)}</g></g>`,
  html: RED_CAPS + LBL(52.0, 'Aap <span class="hl">kaunsi</span> bride ho? 👇', 54.0, 320, 46) + LBL(54.0, 'Comment <span class="hl">OUTFIT</span> 👇', '', 320, 46) +
    `<img id="ewm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('ewm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('ep', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('eh', t, { mouth: 'smirk', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 8 });
    commentType('ecb', t, 53.2, 'OUTFIT', 700, 7);
  }
});

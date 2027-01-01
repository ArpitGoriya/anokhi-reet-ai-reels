// ===== Extra props (from the Hetal reel). Each returns an SVG string centred on (0,0). =====
// blouseIcon, dupattaIcon, ticketSVG([line1,line2], colour), seatSVG(x), plateSVG(withFood), stepCard(n), jarSVG(front)
function blouseIcon() { return `<path d="M-80,-50 L-34,-74 Q0,-50 34,-74 L80,-50 L104,6 L64,22 L58,74 L-58,74 L-64,22 L-104,6 Z" fill="#E8A33D" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-34,-74 Q0,-40 34,-74" fill="none" stroke="${C.red}" stroke-width="9"/><path d="M-58,62 L58,62" stroke="${C.red}" stroke-width="10"/><circle cx="-20" cy="10" r="6" fill="${C.red}"/><circle cx="20" cy="10" r="6" fill="${C.red}"/><circle cx="0" cy="34" r="6" fill="${C.red}"/>`; }
function dupattaIcon() { return `<path d="M-110,-70 L110,-70 L96,70 L-96,70 Z" fill="#F2C14E" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-104,-30 L104,-30 M-100,30 L100,30" stroke="${C.red}" stroke-width="10"/>` + [...Array(9)].map((_, i) => `<circle cx="${-88 + i * 22}" cy="0" r="5" fill="${C.red}"/>`).join('') + [...Array(10)].map((_, i) => `<path d="M${-92 + i * 20},70 v16" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/>`).join(''); }
function ticketSVG(label, col = C.gold, w = 300) { return `<g><path d="M${-w / 2},-70 H${w / 2} V-22 A22,22 0 0,0 ${w / 2},22 V70 H${-w / 2} V22 A22,22 0 0,0 ${-w / 2},-22 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}"/><path d="M${w / 2 - 70},-62 V62" stroke="${OL}" stroke-width="3" stroke-dasharray="8 7"/><text x="-30" y="-6" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.redDark}">${label[0]}</text><text x="-30" y="34" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="${C.redDark}">${label[1]}</text><path d="M${w / 2 - 36},-14 l6,12 13,2 -10,9 3,13 -12,-7 -12,7 3,-13 -10,-9 13,-2 z" fill="${C.red}"/></g>`; }
function seatSVG(x) { return `<path d="M${x - 78},${FLOOR + 160} L${x - 78},${FLOOR - 30} Q${x - 78},${FLOOR - 70} ${x - 40},${FLOOR - 70} L${x + 40},${FLOOR - 70} Q${x + 78},${FLOOR - 70} ${x + 78},${FLOOR - 30} L${x + 78},${FLOOR + 160} Z" fill="#8E1418" stroke="${OL}" stroke-width="${OW}"/><path d="M${x - 50},${FLOOR - 40} H${x + 50}" stroke="#6E0E11" stroke-width="6"/>`; }
function plateSVG(food) { let s = `<ellipse cx="0" cy="0" rx="78" ry="26" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><ellipse cx="0" cy="-4" rx="50" ry="14" fill="none" stroke="#E6E0D9" stroke-width="4"/>`; if (food) s += `<circle cx="-24" cy="-22" r="22" fill="#E8A33D" stroke="${OL}" stroke-width="4"/><circle cx="12" cy="-28" r="26" fill="#C0262D" stroke="${OL}" stroke-width="4"/><circle cx="36" cy="-14" r="18" fill="#5E8C4A" stroke="${OL}" stroke-width="4"/><path d="M-50,-10 Q0,-60 50,-10" fill="#F3E3C0" stroke="${OL}" stroke-width="4"/>`; return s; }
function stepCard(n) { return `<rect x="-110" y="-110" width="220" height="220" rx="34" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><rect x="-92" y="-92" width="184" height="184" rx="24" fill="none" stroke="${C.gold}" stroke-width="4"/><text x="0" y="48" text-anchor="middle" font-family="Inter" font-weight="900" font-size="140" fill="${C.gold}">${n}</text>`; }
// ----- Season ka sapna (2026-11-17): registerSVG(id, rows) + registerFill, bulbSVG, buzzSVG, arPostScreen, arBrowseScreen -----
// open booking register; rows `${id}-r${i}` start hidden, registerFill(id, t, t0, gap) writes them one by one
function registerSVG(id, rows = 6) {
  let s = `<g id="${id}"><path d="M-300,-210 Q-150,-240 0,-206 Q150,-240 300,-210 L300,230 Q150,200 0,234 Q-150,200 -300,230 Z" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  s += `<path d="M0,-206 V234" stroke="${OL}" stroke-width="4"/><path d="M-300,-210 L-300,-190 M300,-210 L300,-190" stroke="${OL}" stroke-width="4"/>`;
  s += `<text x="-150" y="-160" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.red}" letter-spacing="2">BOOKINGS</text>`;
  for (let i = 0; i < rows; i++) {
    const side = i < rows / 2 ? -1 : 1, j = i % Math.ceil(rows / 2), y = -100 + j * 96;
    s += `<path d="M${side * 30},${y + 30} H${side * 280}" stroke="#E6D7BE" stroke-width="3"/>`;
    s += `<g id="${id}-r${i}" opacity="0"><path d="M${side < 0 ? -270 : 40},${y + 10} q20,-18 40,0 t40,0 t40,0 t40,0" fill="none" stroke="#2E4A7A" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M${side < 0 ? -80 : 210},${y + 6} l14,14 l26,-30" fill="none" stroke="${C.emerald}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  return s + `</g>`;
}
function registerFill(id, t, t0, gap = .35, rows = 6) { for (let i = 0; i < rows; i++) { const el = $(`${id}-r${i}`); if (!el) continue; const k = clamp((t - t0 - i * gap) / .25); op(el, k); tf(el, 0, 0, 1, 0, 0, 0); } }
// light bulb idea (rays as class="twinkle")
function bulbSVG(r = 70) {
  let s = '';
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += `<path class="twinkle" data-i="${i}" d="M${Math.cos(a) * r * 1.35},${Math.sin(a) * r * 1.35 - 10} L${Math.cos(a) * r * 1.75},${Math.sin(a) * r * 1.75 - 10}" stroke="${C.marigold}" stroke-width="10" stroke-linecap="round"/>`; }
  return s + `<path d="M${-r * .45},${r * .55} Q${-r},${r * .1} ${-r},${-r * .35} A${r},${r} 0 1,1 ${r},${-r * .35} Q${r},${r * .1} ${r * .45},${r * .55} Z" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-r * .45}" y="${r * .55}" width="${r * .9}" height="${r * .5}" rx="8" fill="${C.grey}" stroke="${OL}" stroke-width="4"/><path d="M${-r * .3},${-r * .1} q${r * .3},${r * .4} ${r * .6},0" fill="none" stroke="${C.marigold}" stroke-width="6"/>`;
}
// vibration lines either side of a buzzing phone
function buzzSVG(w = 70, h = 100) { return [-1, 1].map(sd => `<path d="M${sd * w},${-h * .4} q${sd * 16},${h * .2} 0,${h * .4} M${sd * (w + 22)},${-h * .55} q${sd * 22},${h * .3} 0,${h * .6}" fill="none" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>`).join(''); }
// Anokhi Reet app screens drawn in our flat style, for phoneSVG(id, x, y, 560, 1000, inner) (centred on the phone)
function arHeader(y = -430) { return `<rect x="-264" y="${y - 38}" width="528" height="84" fill="url(#mar)"/><circle cx="-200" cy="${y + 4}" r="26" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="4"/><circle cx="-200" cy="${y + 4}" r="14" fill="none" stroke="${C.red}" stroke-width="3"/><text x="-160" y="${y + 16}" font-family="Inter" font-weight="800" font-size="34" fill="${C.cream}">Anokhi Reet</text>`; }
function arPostScreen(line1, line2) {
  return arHeader() +
    `<rect x="-248" y="-360" width="496" height="470" rx="18" fill="${C.cream}"/>` +
    `<g transform="translate(0,-300)"><path d="M-200,0 H200 L180,60 H-180 Z" fill="${C.red}" stroke="${OL}" stroke-width="4"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${-180 + i * 80},60 q40,40 80,0" fill="${i % 2 ? C.cream : C.red}" stroke="${OL}" stroke-width="4"/>`).join('') + `</g>` +
    `<g transform="translate(-110,-40)">${lehengaHangerSVG('arp-l1', { c: '#C0262D', d: '#97151B', dupatta: '#F2A08F' }, .5)}</g><g transform="translate(110,-40)">${sherwaniHangerSVG('arp-s1', '#E8D3A5', '#C9AE6A', .55)}</g>` +
    `<text x="0" y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">${line1}</text>` +
    `<text x="0" y="248" text-anchor="middle" font-family="Inter" font-weight="700" font-size="36" fill="${C.red}">${line2}</text>` +
    `<g transform="translate(-200,340)">${heartPath(0, 0, 1.6)}</g><rect x="-150" y="318" width="300" height="56" rx="28" fill="url(#mar)"/><text x="0" y="356" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="${C.cream}">Shop list karo</text>`;
}
function arBrowseScreen() {
  const chips = ['City', 'Occasion', 'Budget'];
  const cards = [{ k: 'l', c: '#C0262D', d: '#97151B', p: '#F2A08F' }, { k: 's', c: '#E8D3A5', d: '#C9AE6A' }, { k: 'l', c: C.emerald, d: C.emeraldDark, p: '#A6D3B0' }, { k: 'l', c: C.pink, d: C.pinkDark, p: '#F4B9C8' }];
  return arHeader() +
    chips.map((c, i) => `<g id="arb-c${i}" transform="translate(${-170 + i * 170},-330)"><rect x="-78" y="-30" width="156" height="60" rx="30" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/><rect id="arb-c${i}-on" x="-78" y="-30" width="156" height="60" rx="30" fill="#141110" opacity="0"/><text x="0" y="11" text-anchor="middle" font-family="Inter" font-weight="700" font-size="28" fill="#655C57">${c}</text><text id="arb-c${i}-t" x="0" y="11" text-anchor="middle" font-family="Inter" font-weight="700" font-size="28" fill="#FFFFFF" opacity="0">${c}</text></g>`).join('') +
    cards.map((it, i) => { const x = i % 2 ? 125 : -125, y = i < 2 ? -110 : 250; return `<g id="arb-k${i}" transform="translate(${x},${y})"><rect x="-112" y="-170" width="224" height="330" rx="16" fill="#FFFFFF" stroke="#E6E0D9" stroke-width="3"/><rect x="-100" y="-158" width="200" height="230" rx="10" fill="${C.cream}"/><g transform="translate(0,-70)">${it.k === 's' ? sherwaniHangerSVG('arb-o' + i, it.c, it.d, .38) : lehengaHangerSVG('arb-o' + i, { c: it.c, d: it.d, dupatta: it.p }, .36)}</g><rect x="-96" y="94" width="130" height="16" rx="8" fill="#E6E0D9"/><rect x="-96" y="122" width="84" height="16" rx="8" fill="#F2EEE9"/><rect x="40" y="104" width="56" height="34" rx="17" fill="url(#mar)"/></g>`; }).join('');
}
// ----- Last minute invitation (2026-11-17): phoneBackSVG, arOutfitScreen -----
// the back of a phone (screen hidden from the viewer): camera bump, maroon case
function phoneBackSVG(sc = 1) { return `<g transform="scale(${sc})"><rect x="-60" y="-110" width="120" height="220" rx="22" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><rect x="-44" y="-94" width="46" height="62" rx="12" fill="#2b0001" stroke="${OL}" stroke-width="3"/><circle cx="-21" cy="-78" r="9" fill="#555"/><circle cx="-21" cy="-48" r="9" fill="#555"/><circle cx="0" cy="40" r="20" fill="none" stroke="${C.goldTan}" stroke-width="4"/></g>`; }
// Anokhi Reet app: chips (City/Occasion/Budget with values) + one chosen outfit card from a shop + a Book button.
// ids: arO-c0..2 (chips; arO-cN-on to select), arO-card, arO-btn (Book) and arO-done ("Booked ✅", start hidden)
function arOutfitScreen(o = {}) {
  const chips = o.chips || ['Ahmedabad', 'Sangeet', '₹2,000 tak'];
  const look = o.look || { c: C.marigold2, d: '#D9A52E', b: C.red, dupatta: '#E26A8A' };
  return arHeader() +
    chips.map((c, i) => `<g id="arO-c${i}" transform="translate(${-170 + i * 170},-330)"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/><rect id="arO-c${i}-on" x="-80" y="-30" width="160" height="60" rx="30" fill="#141110" opacity="0"/><text x="0" y="10" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${c.length > 9 ? 22 : 26}" fill="#655C57">${c}</text><text id="arO-c${i}-t" x="0" y="10" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${c.length > 9 ? 22 : 26}" fill="#fff" opacity="0">${c}</text></g>`).join('') +
    `<g id="arO-card"><rect x="-230" y="-270" width="460" height="560" rx="22" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><rect x="-210" y="-250" width="420" height="360" rx="16" fill="${C.cream}"/>` +
    `<g transform="translate(0,-120)">${lehengaHangerSVG('arO-o', look, .62)}</g>` +
    `<text x="-200" y="160" font-family="Inter" font-weight="800" font-size="34" fill="#141110">${o.title || 'Yellow chaniya choli'}</text>` +
    `<text x="-200" y="204" font-family="Inter" font-weight="600" font-size="28" fill="#655C57">${o.shop || 'Shop · office ke paas'}</text>` +
    `<rect x="-200" y="228" width="96" height="40" rx="20" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="3"/><text x="-152" y="256" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${C.red}">Rent</text></g>` +
    `<g id="arO-btn"><rect x="-230" y="320" width="460" height="84" rx="42" fill="url(#mar)"/><text x="0" y="374" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="${C.cream}">Book karo</text></g>` +
    `<g id="arO-done" opacity="0"><rect x="-230" y="320" width="460" height="84" rx="42" fill="#1F7A4D"/><text x="0" y="374" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="#fff">Booked ✓</text></g>`;
}
function jarSVG(front) { const d = 'M-110,-150 L110,-150 L120,-120 Q140,-100 140,-60 L140,150 Q140,180 110,180 L-110,180 Q-140,180 -140,150 L-140,-60 Q-140,-100 -120,-120 Z'; return front ? `<path d="${d}" fill="#DCEFF5" fill-opacity=".14" stroke="${OL}" stroke-width="${OW}"/><path d="M-104,-60 V120" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".55"/><rect x="-120" y="-178" width="240" height="40" rx="12" fill="${C.goldTan}" stroke="${OL}" stroke-width="${OW}"/>` : `<path d="${d}" fill="#DCEFF5" fill-opacity=".6"/>`; }

// ===== Shop and money props (from the Kavita reel, 2026-11-17). Centred on (0,0) unless said. =====
// kurtiSVG(c, d, sc) hanging kurti · gallaSVG(id) cash box: drawer `${id}-dr` (move down to open), `${id}-in` for
// what's inside · calculatorSVG(id, txt) screen text `${id}-scr` · ledgerSVG() open account book ·
// jewelBoxSVG(id) lid `${id}-lid` (rotate to open) · chocolateSVG() fancy truffle · toffeeSVG(c) wrapped toffee ·
// noteSVG() rupee note · personIcon(col) small customer · ideaBulbSVG() big idea bulb with rays · shutterSVG(id, w, h) rolling
// shutter `${id}-sh` (scale y to roll up) · dryCleanIcon() · needleIcon()
function kurtiSVG(c = C.pink, d = C.pinkDark, sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,-10 Q0,-30 12,-28 Q22,-24 16,-14" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-60,10 L0,-12 L60,10" fill="none" stroke="${C.woodDark}" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M-30,6 L-70,30 L-96,120 L-66,130 L-52,80 L-58,300 L58,300 L52,80 L66,130 L96,120 L70,30 L30,6 Q0,34 -30,6 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-30,6 Q0,34 30,6" fill="none" stroke="${C.gold}" stroke-width="7"/><path d="M0,30 V110" stroke="${d}" stroke-width="5"/>` +
    `<path d="M-56,270 H56" stroke="${C.gold}" stroke-width="10"/>` + [0, 1, 2].map(i => `<circle cx="${-24 + i * 24}" cy="190" r="6" fill="${d}"/>`).join('') + `</g>`;
}
function gallaSVG(id) {
  return `<g id="${id}"><rect x="-150" y="-110" width="300" height="130" rx="12" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-130" y="-92" width="260" height="96" rx="6" fill="#3E2A14"/><g id="${id}-in"></g>` +
    `<g id="${id}-dr"><rect x="-140" y="-40" width="280" height="80" rx="10" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-36" y="-8" width="72" height="16" rx="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g></g>`;
}
function calculatorSVG(id, txt = '0') {
  let s = `<g id="${id}"><rect x="-150" y="-210" width="300" height="420" rx="30" fill="#3F3A36" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-120" y="-180" width="240" height="96" rx="12" fill="#CFE3C8" stroke="${OL}" stroke-width="4"/>` +
    `<text id="${id}-scr" x="104" y="-112" text-anchor="end" font-family="Inter" font-weight="800" font-size="56" fill="#24331F">${txt}</text>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += `<rect x="${-120 + c * 62}" y="${-62 + r * 64}" width="52" height="50" rx="12" fill="${c === 3 ? C.marigold : '#ECE6DE'}" stroke="${OL}" stroke-width="3"/>`;
  return s + `</g>`;
}
function ledgerSVG() {
  let s = `<path d="M0,-6 L-230,-30 L-230,130 L0,150 Z" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M0,-6 L230,-30 L230,130 L0,150 Z" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M-205,${-4 + i * 28} L-25,${14 + i * 28} M25,${14 + i * 28} L205,${-4 + i * 28}" stroke="#C9B9A0" stroke-width="4"/>`;
  return s + `<path d="M-205,0 L-25,18" stroke="${C.red}" stroke-width="5"/>`;
}
function jewelBoxSVG(id) {
  return `<g id="${id}"><g id="${id}-lid"><path d="M-120,-60 L120,-60 L120,-150 Q120,-170 100,-170 L-100,-170 Q-120,-170 -120,-150 Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<rect x="-100" y="-152" width="200" height="72" rx="10" fill="#F4E3E6" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-116" r="14" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>` +
    `<rect x="-124" y="-60" width="248" height="110" rx="12" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><rect x="-104" y="-52" width="208" height="56" rx="8" fill="#5C0A12"/>` +
    `<path d="M-70,-50 Q0,30 70,-50" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>` +
    [-50, -25, 0, 25, 50].map((x, i) => `<circle cx="${x}" cy="${-8 - Math.abs(x) * .5}" r="${i === 2 ? 13 : 8}" fill="${i === 2 ? '#C0262D' : C.gold}" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<path d="M-124,10 H124" stroke="${C.gold}" stroke-width="6"/></g>`;
}
function chocolateSVG() {
  return `<ellipse cx="0" cy="70" rx="120" ry="26" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-90,60 L-70,-10 L70,-10 L90,60 Z" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    [-50, -16, 18, 52].map(x => `<path d="M${x},-6 L${x * 1.2},56" stroke="#C99A2E" stroke-width="5"/>`).join('') +
    `<path d="M-74,-6 Q-80,-110 0,-112 Q80,-110 74,-6 Z" fill="#5A3420" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-50,-60 Q-20,-80 10,-60 Q40,-80 60,-56" fill="none" stroke="#8A5A3A" stroke-width="8" stroke-linecap="round"/><circle cx="-30" cy="-86" r="6" fill="${C.gold}"/><circle cx="24" cy="-92" r="5" fill="${C.gold}"/>`;
}
function toffeeSVG(c = C.pink) {
  return `<path d="M-46,0 L-86,-30 L-80,30 Z M46,0 L86,-30 L80,30 Z" fill="${c}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<ellipse cx="0" cy="0" rx="52" ry="34" fill="${c}" stroke="${OL}" stroke-width="${OW}"/><path d="M-30,-12 Q0,-24 30,-12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
}
function noteSVG() {
  return `<rect x="-80" y="-40" width="160" height="80" rx="8" fill="#BFD9A8" stroke="${OL}" stroke-width="4"/><rect x="-66" y="-28" width="132" height="56" rx="6" fill="none" stroke="#7FA868" stroke-width="3"/>` +
    `<circle cx="0" cy="0" r="22" fill="#DCEBCF" stroke="#7FA868" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#3F6B33">₹</text>`;
}
function personIcon(col = C.goldTan) {
  return `<path d="M-46,70 Q-46,10 0,8 Q46,10 46,70 Z" fill="${col}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-22" r="28" fill="${C.skinLight}" stroke="${OL}" stroke-width="4"/><path d="M-28,-26 Q-26,-56 0,-54 Q26,-56 28,-26 Q14,-40 0,-38 Q-14,-40 -28,-26 Z" fill="${C.hair}"/>`;
}
function ideaBulbSVG() {
  return `<circle r="160" fill="url(#glow)"/><path d="M-50,10 Q-80,-30 -70,-70 Q-50,-130 0,-130 Q50,-130 70,-70 Q80,-30 50,10 L40,40 L-40,40 Z" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<rect x="-38" y="40" width="76" height="40" rx="8" fill="#B9B2A8" stroke="${OL}" stroke-width="4"/><path d="M-38,58 H38" stroke="${OL}" stroke-width="3"/><path d="M-16,0 Q0,-40 16,0" fill="none" stroke="#C9821E" stroke-width="6"/>` +
    [[-120, -60], [120, -60], [-100, -150], [100, -150], [0, -190]].map(([x, y]) => `<path d="M${x * .8},${y * .8} L${x},${y}" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>`).join('');
}
function shutterSVG(id, w = W, h = 1100) {
  let s = `<g id="${id}-sh"><rect x="0" y="0" width="${w}" height="${h}" fill="#A7A39C" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let y = 40; y < h; y += 40) s += `<path d="M0,${y} H${w}" stroke="#8C8880" stroke-width="5"/>`;
  return s + `<rect x="${w / 2 - 70}" y="${h - 36}" width="140" height="24" rx="10" fill="#6E6A64" stroke="${OL}" stroke-width="3"/></g>`;
}
function dryCleanIcon() {
  return `<circle r="100" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><path d="M0,-50 Q0,-66 12,-64 Q22,-60 16,-50" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-60,-10 L0,-46 L60,-10 Z" fill="none" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>` +
    [[-30, 30, 16], [10, 40, 12], [36, 20, 9], [-6, 64, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#CFE6EE" stroke="${OL}" stroke-width="3"/>`).join('');
}
function needleIcon() {
  return `<circle r="100" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><path d="M-50,50 L44,-44" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M-50,50 L44,-44" stroke="#D8D4CE" stroke-width="6" stroke-linecap="round"/>` +
    `<ellipse cx="36" cy="-36" rx="6" ry="12" transform="rotate(45,36,-36)" fill="#fff" stroke="${OL}" stroke-width="2"/><path d="M38,-38 Q80,-10 40,30 Q0,70 -40,40" fill="none" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/>`;
}

// ===== Meena ki dukaan (2026-11-17): hotel room, city map, chat screen, chai, booking toast, cobweb =====
// hotelRoomBG(id, {night}) an empty hotel room: bed, side lamp, window, door with a number, wall calendar spot
function hotelRoomBG(id, o = {}) {
  const night = o.night !== false;
  let s = `<rect width="${W}" height="${H}" fill="${night ? '#3E3A5C' : '#EDE3D3'}"/><rect x="0" y="${FLOOR - 240}" width="${W}" height="240" fill="${night ? '#35314F' : '#E3D6C1'}"/>`;
  s += windowSVG(90, 420, 230, 280, { night, curtain: '#6B4A7A' });
  s += `<g transform="translate(900,${FLOOR})"><rect x="-110" y="-560" width="220" height="560" rx="8" fill="${night ? '#6B4F3A' : C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="-70" y="-500" width="140" height="44" rx="8" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text y="-468" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.redDark}">203</text><circle cx="80" cy="-280" r="10" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>`;
  s += `<g transform="translate(470,${FLOOR})"><rect x="-300" y="-330" width="40" height="330" rx="10" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-280" y="-190" width="600" height="130" rx="20" fill="#FFFFFF" stroke="${OL}" stroke-width="${OW}"/><rect x="-280" y="-120" width="600" height="80" rx="14" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-250" y="-250" width="150" height="80" rx="30" fill="#FFFFFF" stroke="${OL}" stroke-width="${OW}"/><rect x="-80" y="-250" width="150" height="80" rx="30" fill="#FFFFFF" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-280" y="-60" width="600" height="60" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/></g>`;
  s += `<g transform="translate(80,${FLOOR - 60})"><rect x="-50" y="-70" width="100" height="130" rx="8" fill="${C.woodDark}" stroke="${OL}" stroke-width="4"/>${lampSVG(0, 0).replace('<g transform="translate(0,0)">', '<g transform="translate(0,-200)">')}</g>`;
  if (night) s += `<circle cx="80" cy="${FLOOR - 220}" r="160" fill="url(#glow)" opacity=".7"/>`;
  s += `<rect x="0" y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${night ? '#4A3B33' : '#A47648'}"/><rect x="-10" y="${FLOOR - 14}" width="${W + 20}" height="18" fill="${C.woodDark}" stroke="${OL}" stroke-width="4"/>`;
  return s;
}
// mapPinSVG(col): a map pin with its tip at (0,0)
function mapPinSVG(col = C.red, r = 34) {
  return `<path d="M0,0 C${-r * .3},${-r * .9} ${-r},${-r * 1.4} ${-r},${-r * 2.1} A${r},${r} 0 1,1 ${r},${-r * 2.1} C${r},${-r * 1.4} ${r * .3},${-r * .9} 0,0 Z" fill="${col}" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="${-r * 2.1}" r="${r * .4}" fill="#fff" stroke="${OL}" stroke-width="3"/>`;
}
// cityMapSVG(id, areas): a flat city map (parks, river, roads) with area name labels [[name, x, y], ...] (relative to centre)
function cityMapSVG(id, areas = []) {
  let s = `<g id="${id}"><rect x="-470" y="-560" width="940" height="1120" rx="40" fill="#F4EDE1" stroke="${OL}" stroke-width="${OW}"/>`;
  s += `<path d="M-470,-120 C-260,-60 -120,-220 60,-160 S320,-60 470,-140 L470,-80 C320,0 200,-110 60,-100 S-260,0 -470,-60 Z" fill="#BFE0EA" stroke="#8FBFCF" stroke-width="4"/>`;
  for (const [x, y, w, h] of [[-380, -480, 200, 160], [200, 240, 220, 180], [-360, 260, 160, 220], [180, -470, 220, 150]]) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#CFE3BF"/>`;
  for (const x of [-250, 0, 250]) s += `<path d="M${x},-550 V550" stroke="#fff" stroke-width="26"/><path d="M${x},-550 V550" stroke="#E6DCCB" stroke-width="4" stroke-dasharray="18 16"/>`;
  for (const y of [-330, 60, 400]) s += `<path d="M-460,${y} H460" stroke="#fff" stroke-width="26"/>`;
  s += areas.map(([n, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="28" fill="#7A6E62">${n}</text>`).join('');
  return s + `</g>`;
}
// chatScreen(id, n): a generic chat inside phoneSVG (centred): header + n photo messages `${id}-m${i}` (pop them in)
function chatScreen(id, n = 6, w = 400, h = 800) {
  const top = -h / 2 + 16;
  let s = `<rect x="${-w / 2 + 16}" y="${top}" width="${w - 32}" height="${h - 32}" rx="42" fill="#EFE7DA"/>`;
  s += `<path d="M${-w / 2 + 16},${top + 42} Q${-w / 2 + 16},${top} ${-w / 2 + 58},${top} L${w / 2 - 58},${top} Q${w / 2 - 16},${top} ${w / 2 - 16},${top + 42} L${w / 2 - 16},${top + 100} L${-w / 2 + 16},${top + 100} Z" fill="${C.tealDark}"/>`;
  s += `<circle cx="${-w / 2 + 70}" cy="${top + 62}" r="24" fill="${C.goldTan}"/><text x="${-w / 2 + 108}" y="${top + 72}" font-family="Inter" font-weight="800" font-size="28" fill="#fff">Customer</text>`;
  const cols = [[C.lehenga, C.lehengaDark], [C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C9821E'], [C.teal, C.tealDark], ['#7A4FA0', '#5D3A7E']];
  for (let i = 0; i < n; i++) {
    const [c, d] = cols[i % cols.length], y = top + 130 + i * 110, x = i % 2 ? 40 : 60;
    s += `<g id="${id}-m${i}" transform="translate(${x},${y})"><rect x="-130" y="0" width="230" height="96" rx="16" fill="#D9F2C9" stroke="#B9D9A6" stroke-width="3"/><rect x="-120" y="10" width="76" height="76" rx="10" fill="${C.cream}"/><g transform="translate(-82,40) scale(.2)">${lehengaHangerSVG('', { c, d, dupatta: C.goldTan })}</g><rect x="-34" y="26" width="110" height="14" rx="7" fill="#B9D9A6"/><rect x="-34" y="52" width="70" height="14" rx="7" fill="#B9D9A6"/><path d="M60,78 l8,8 14,-14 M72,78 l8,8 14,-14" stroke="#3E9BD6" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  }
  return s;
}
// chaiSVG(): a cutting-chai glass with steam (class="sway" on the steam)
function chaiSVG() {
  return `<g class="sway"><path d="M-14,-70 q-14,-20 0,-40 q14,-20 0,-40 M14,-70 q-14,-20 0,-40 q14,-20 0,-40" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>` +
    `<path d="M-46,-60 L46,-60 L36,40 L-36,40 Z" fill="#E9F4F8" fill-opacity=".6" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-42,-34 L42,-34 L36,36 L-36,36 Z" fill="#C88A4E"/><path d="M-46,-60 L46,-60" stroke="${OL}" stroke-width="${OW}"/>`;
}
// toastSVG(text, w): a booking notification card (white, rounded, green tick) centred on (0,0)
function toastSVG(text, w = 520) {
  return `<rect x="${-w / 2}" y="-46" width="${w}" height="92" rx="26" fill="#FFFFFF" stroke="${OL}" stroke-width="4"/><circle cx="${-w / 2 + 50}" cy="0" r="28" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M${-w / 2 + 38},0 l9,9 17,-17" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="${-w / 2 + 96}" y="11" font-family="Inter" font-weight="800" font-size="32" fill="${C.text}">${text}</text>`;
}
// cobwebSVG(sc): a corner cobweb (top-left corner at 0,0)
function cobwebSVG(sc = 1) {
  let s = `<g transform="scale(${sc})" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".85">`;
  for (const a of [0, 22, 45, 68, 90]) { const r = a * Math.PI / 180; s += `<path d="M0,0 L${Math.cos(r) * 150},${Math.sin(r) * 150}"/>`; }
  for (const R of [40, 80, 120]) { let d = ''; [0, 22, 45, 68, 90].forEach((a, i) => { const r = a * Math.PI / 180; d += `${i ? 'Q' + (Math.cos(r - .2) * R * .86).toFixed(0) + ',' + (Math.sin(r - .2) * R * .86).toFixed(0) + ' ' : 'M'}${(Math.cos(r) * R).toFixed(0)},${(Math.sin(r) * R).toFixed(0)} `; }); s += `<path d="${d}"/>`; }
  return s + `</g>`;
}

// ===== Lehenga 2X (2026-11-18): coin jar that fills to a line, city map spotlight =====
// coinJarSVG(id, n, label): a glass jar with n coins `${id}-k${i}` (bottom first; show them with jarFill) and a dashed
// target line with a label at the n-th coin. jarFill(id, n, t, t0, d) drops the coins in one by one over d seconds.
function coinJarSVG(id, n = 10, label = '') {
  const pos = [...Array(n)].map((_, i) => [-84 + (i % 4) * 56 + ((i / 4 | 0) % 2) * 28, 150 - (i / 4 | 0) * 30]);
  const topY = pos[n - 1][1] - 30;
  return `<g id="${id}">${jarSVG(0)}` + pos.map(([x, y], i) => `<g transform="translate(${x},${y})"><g id="${id}-k${i}" opacity="0">${coinSVG(0, 0, 26)}</g></g>`).join('') + jarSVG(1) +
    (label ? `<path d="M-160,${topY} H160" stroke="${C.red}" stroke-width="6" stroke-dasharray="16 10"/><g transform="translate(0,${topY - 40})"><rect x="-110" y="-26" width="220" height="52" rx="26" fill="#fff" stroke="${OL}" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="800" font-size="28" fill="${C.red}">${label}</text></g>` : '') + `</g>`;
}
function jarFill(id, n, t, t0, d) {
  for (let i = 0; i < n; i++) { const el = $(`${id}-k${i}`); if (!el) continue; const k = clamp((t - t0 - i * d / n) / .25); op(el, k > 0 ? 1 : 0); tf(el, 0, (1 - E.back(k)) * -120, 1); }
}
// mapSpotSVG(id, x, y): a grey veil over a cityMapSVG (same centre) with a round lit hole at (x, y); mapSpot(id, x, y, r)
// changes the hole's size (r 0 = all grey, r 1400 = all lit).
function mapSpotSVG(id) { return `<path id="${id}" fill="#5C554D" fill-opacity=".55" fill-rule="evenodd" d=""/>`; }
function mapSpot(id, x, y, r) {
  $(id).setAttribute('d', `M-470,-560 H470 V560 H-470 Z M${x - r},${y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z`);
}

// ===== Nisha's almirah (2026-11-18): covered lehenga, lock, plain book, pocket =====
// coveredLehengaSVG(c, d, sc): a lehenga on a hanger inside a clear plastic cover (zip line), centred on the hanger hook
function coveredLehengaSVG(c = C.lehenga, d = C.lehengaDark, sc = 1) {
  return `<g transform="scale(${sc})">${lehengaHangerSVG('', { c, d, dupatta: C.goldTan })}` +
    `<path d="M-96,-60 L96,-60 L170,290 Q0,320 -170,290 Z" fill="#E9F4F8" fill-opacity=".45" stroke="#9FB7C2" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M0,-60 V300" stroke="#9FB7C2" stroke-width="4" stroke-dasharray="8 6"/><path d="M-60,-20 L-110,200" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/></g>`;
}
// lockSVG(): a padlock centred on (0,0)
function lockSVG() {
  return `<path d="M-34,-10 V-44 Q-34,-80 0,-80 Q34,-80 34,-44 V-10" fill="none" stroke="${OL}" stroke-width="16"/><path d="M-34,-10 V-44 Q-34,-80 0,-80 Q34,-80 34,-44 V-10" fill="none" stroke="#B9B2A8" stroke-width="8"/>` +
    `<rect x="-56" y="-14" width="112" height="90" rx="14" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}"/><circle cx="0" cy="22" r="10" fill="${OL}"/><path d="M0,26 V50" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>`;
}
// plainBookSVG(lines): a plain hardback with a title only (no real cover art), centred on (0,0)
function plainBookSVG(lines = ['BOOK']) {
  return `<rect x="-150" y="-200" width="300" height="400" rx="14" fill="#2F5D57" stroke="${OL}" stroke-width="${OW}"/><rect x="-150" y="-200" width="34" height="400" rx="10" fill="#22605C" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="-100" y="-120" width="220" height="${lines.length * 52 + 40}" rx="10" fill="${C.cream}"/>` +
    lines.map((l, i) => `<text x="10" y="${-72 + i * 52}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#22605C">${l}</text>`).join('');
}
// pocketSVG(col): a trouser pocket shape (opening at the top, y = -60), centred on (0,0)
function pocketSVG(col = '#5B6C8F') {
  return `<path d="M-150,-60 L150,-60 L140,110 Q0,180 -140,110 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-120,-60 Q0,30 120,-60" fill="#3E4A63" stroke="${OL}" stroke-width="4"/><path d="M-130,90 Q0,150 130,90" fill="none" stroke="#F4EFE3" stroke-width="4" stroke-dasharray="10 8"/>`;
}

// ===== Sawal bahut hain (2026-11-19): question bubbles that pop, stamp, computer, plans / WhatsApp-style / shop screens =====
// qBubbleSVG(id, text, {fs, tail: [dx, dy]}): a white question bubble (marigold "?" disc + text) centred on (0,0), with
// two tail dots towards the thinker's head at tail. Ids: `${id}-b` (bubble), `${id}-bu` (confetti burst, hidden).
// In upd: bubblePop(id, t, tPop) wobbles it, swells it just before tPop, then bursts it into confetti (tPop null = no pop).
const BURST_COLS = [C.gold, C.red, C.pink, C.teal, C.marigold, C.emerald];
function qBubbleSVG(id, text, o = {}) {
  const fs = o.fs || 40, h = Math.round(fs * 2), w = Math.round(text.length * fs * .54 + h + 44);
  const tl = o.tail || [0, h / 2 + 60];
  let s = `<g id="${id}"><g id="${id}-b">`;
  s += [[.42, 15], [.78, 10]].map(([k, r]) => `<circle cx="${(tl[0] * k).toFixed(1)}" cy="${(tl[1] * k).toFixed(1)}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('');
  s += `<rect x="${-w / 2}" y="${-h / 2 + 8}" width="${w}" height="${h}" rx="${h / 2}" fill="${OL}" opacity=".16"/>`;
  s += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>`;
  s += `<circle cx="${-w / 2 + h / 2 + 4}" cy="0" r="${h * .32}" fill="${C.marigold2}" stroke="${OL}" stroke-width="4"/>`;
  s += `<text x="${-w / 2 + h / 2 + 4}" y="${fs * .36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${C.redDark}">?</text>`;
  s += `<text x="${-w / 2 + h + 10}" y="${fs * .36}" font-family="Inter" font-weight="800" font-size="${fs}" fill="${C.text}">${text}</text></g>`;
  s += `<g id="${id}-bu" opacity="0"><circle id="${id}-ring" r="40" fill="none" stroke="${C.gold}" stroke-width="10"/>`;
  for (let i = 0; i < 12; i++) s += `<g id="${id}-p${i}">${i % 3 ? `<rect x="-11" y="-6" width="22" height="12" rx="4" fill="${BURST_COLS[i % 6]}" stroke="${OL}" stroke-width="3"/>` : `<circle r="10" fill="${BURST_COLS[i % 6]}" stroke="${OL}" stroke-width="3"/>`}</g>`;
  return s + `</g></g>`;
}
function bubblePop(id, t, tp = null, R = 190) {
  const b = $(`${id}-b`), bu = $(`${id}-bu`);
  if (!b) return;
  if (tp === null || t < tp) {
    const sw = tp === null ? 0 : E.in(clamp((t - (tp - .18)) / .18));
    tf(b, 0, Math.sin(t * 2.3 + id.length) * 4, 1 + Math.sin(t * 3.1 + id.length) * .012 + sw * .14);
    op(b, 1); op(bu, 0); return;
  }
  op(b, 0);
  const k = clamp((t - tp) / .55), e = E.out(k);
  op(bu, 1 - k * k);
  const ring = $(`${id}-ring`); if (ring) { ring.setAttribute('r', (40 + e * R * .8).toFixed(1)); ring.setAttribute('stroke-width', (10 * (1 - k)).toFixed(1)); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + .3, rr = R * e * (i % 2 ? .75 : 1); tf($(`${id}-p${i}`), Math.cos(a) * rr, Math.sin(a) * rr + k * k * 60, 1, i * 40 + k * 260); }
}
// stampSVG(text): a big gold rubber-stamp word with a maroon double border, centred on (0,0). stampIn(el, t, t0, x, y) slams it in.
function stampSVG(text, fs = 150) {
  const w = text.length * fs * .72 + 110, h = fs * 1.5;
  return `<rect x="${-w / 2}" y="${-h / 2 + 12}" width="${w}" height="${h}" rx="30" fill="${OL}" opacity=".18"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="${C.gold}" stroke="${C.redDark}" stroke-width="12"/>` +
    `<rect x="${-w / 2 + 20}" y="${-h / 2 + 20}" width="${w - 40}" height="${h - 40}" rx="18" fill="none" stroke="${C.red}" stroke-width="5"/>` +
    `<text y="${fs * .36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${C.red}" letter-spacing="4">${text}</text>`;
}
function stampIn(el, t, t0, x, y, rot = -8) {
  if (t < t0) { op(el, 0); return; }
  const k = clamp((t - t0) / .22), lt = t - t0 - .22;
  const s = k < 1 ? lerp(2.2, 1, E.in(k)) : 1 + (lt < .3 ? Math.sin(lt / .3 * Math.PI) * .06 : 0);
  tf(el, x, y, s, rot); op(el, clamp(k * 3));
}
// computerSVG(): a desktop computer (monitor, stand, keyboard), centred on the screen. crossSVG(r): a big red cross.
function computerSVG() {
  return `<rect x="-140" y="-110" width="280" height="190" rx="16" fill="#3A3330" stroke="${OL}" stroke-width="${OW}"/><rect x="-122" y="-92" width="244" height="150" rx="8" fill="${C.sky}"/>` +
    `<path d="M-90,-60 H40 M-90,-30 H80 M-90,0 H20" stroke="#fff" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M-24,80 L-34,120 H34 L24,80 Z" fill="#5A524D" stroke="${OL}" stroke-width="4"/><rect x="-150" y="130" width="300" height="40" rx="10" fill="#D8D2C8" stroke="${OL}" stroke-width="4"/>` +
    [...Array(8)].map((_, i) => `<rect x="${-134 + i * 34}" y="139" width="26" height="9" rx="3" fill="#B9B2A8"/><rect x="${-134 + i * 34}" y="152" width="26" height="9" rx="3" fill="#B9B2A8"/>`).join('');
}
function crossSVG(r = 120) { return `<path d="M${-r},${-r} L${r},${r} M${r},${-r} L${-r},${r}" stroke="${OL}" stroke-width="40" stroke-linecap="round"/><path d="M${-r},${-r} L${r},${r} M${r},${-r} L${-r},${r}" stroke="#D9363E" stroke-width="26" stroke-linecap="round"/>`; }
// Screens for phoneSVG(id, x, y, 560, 1000, inner), centred on the phone.
// arPlansScreen(id): the Anokhi Reet plans page without prices: title, three plan cards (`${id}-k0..2`), a selection
// ring on the middle one (`${id}-on`, starts hidden) and a "Shop list karo" button.
function arPlansScreen(id) {
  let s = arHeader() + `<text x="-236" y="-318" font-family="Inter" font-weight="900" font-size="46" fill="#141110">Plans</text>` +
    `<text x="-236" y="-276" font-family="Inter" font-weight="600" font-size="27" fill="#655C57">Apni shop ke hisaab se chuno</text>`;
  [-140, 60, 260].forEach((y, i) => {
    s += `<g id="${id}-k${i}" transform="translate(0,${y})"><rect x="-240" y="-84" width="480" height="168" rx="20" fill="#fff" stroke="#E6E0D9" stroke-width="4"/>` +
      `<circle cx="-166" cy="0" r="44" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="5"/><circle cx="-166" cy="0" r="24" fill="none" stroke="${C.red}" stroke-width="4" stroke-dasharray="4 5"/>` +
      `<rect x="-100" y="-46" width="${150 + i * 40}" height="24" rx="12" fill="#141110"/><rect x="-100" y="-6" width="250" height="16" rx="8" fill="#E6E0D9"/><rect x="-100" y="22" width="190" height="16" rx="8" fill="#E6E0D9"/>` +
      `<path d="M196,-14 l14,14 -14,14" fill="none" stroke="#655C57" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  });
  s += `<g id="${id}-on" opacity="0"><rect x="-248" y="-32" width="496" height="184" rx="24" fill="none" stroke="#141110" stroke-width="8"/><circle cx="196" cy="60" r="30" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M182,60 l10,10 18,-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return s + `<rect x="-236" y="380" width="472" height="80" rx="40" fill="url(#mar)"/><text x="0" y="432" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="${C.cream}">Shop list karo</text>`;
}
// waChatScreen(ats): a WhatsApp-style chat with Anokhi Reet (generic colours, no app logo): hello, photos + rent price,
// and the "shop live" reply; message i pops at ats[i] (caption refs). name: the chat's title ("? ? ?" to keep the app a secret).
function waChatScreen(ats = ['-1', '-1', '-1'], name = 'Anokhi Reet') {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#EFE7DA"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-360 L-264,-360 Z" fill="${C.tealDark}"/>` +
    `<circle cx="-196" cy="-410" r="32" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="4"/><circle cx="-196" cy="-410" r="17" fill="none" stroke="${C.red}" stroke-width="4"/>` +
    `<text x="-148" y="-404" font-family="Inter" font-weight="800" font-size="34" fill="#fff">${name}</text><text x="-148" y="-374" font-family="Inter" font-weight="600" font-size="22" fill="#CFE6E0">online</text>`;
  const tick = (x, y) => `<path d="M${x},${y} l7,7 13,-13 M${x + 11},${y} l7,7 13,-13" stroke="#3E9BD6" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += `<g transform="translate(90,-250)"><g data-t="${ats[0]}"><rect x="-160" y="-62" width="320" height="124" rx="22" fill="#D9F2C9" stroke="#B9D9A6" stroke-width="3"/>` +
    `<text x="-136" y="-12" font-family="Inter" font-weight="800" font-size="32" fill="#141110">Namaste! 🙏</text><text x="-136" y="30" font-family="Inter" font-weight="600" font-size="28" fill="#141110">Shop list karni hai</text>${tick(100, 40)}</g></g>`;
  const cols = [[C.lehenga, C.lehengaDark, '#E8C25E'], [C.pink, C.pinkDark, '#F4B9C8'], [C.emerald, C.emeraldDark, '#A6D3B0']];
  s += `<g transform="translate(60,20)"><g data-t="${ats[1]}"><rect x="-190" y="-110" width="380" height="250" rx="22" fill="#D9F2C9" stroke="#B9D9A6" stroke-width="3"/>` +
    cols.map(([c, d, p], i) => `<rect x="${-174 + i * 118}" y="-96" width="108" height="140" rx="12" fill="${C.cream}"/><g transform="translate(${-120 + i * 118},-20)">${lehengaHangerSVG('', { c, d, dupatta: p }, .27)}</g>`).join('') +
    `<text x="-170" y="94" font-family="Inter" font-weight="800" font-size="28" fill="#141110">📸 Photos + rent price</text>${tick(140, 112)}</g></g>`;
  s += `<g transform="translate(-60,260)"><g data-t="${ats[2]}"><rect x="-190" y="-56" width="380" height="112" rx="22" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
    `<text x="-164" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.emerald}">✅ Aapki shop live!</text></g></g>`;
  return s + `<rect x="-244" y="400" width="400" height="64" rx="32" fill="#fff"/><circle cx="210" cy="432" r="34" fill="${C.tealDark}"/><path d="M196,416 L230,432 L196,448 L202,432 Z" fill="#fff"/>`;
}
// arShopScreen(name, liveAt): a shop's page in the app: banner with the shop name, a green "Live" badge that pops at
// liveAt, and a 2x2 grid of outfits.
function arShopScreen(name, liveAt = '-1') {
  let s = arHeader() + `<rect x="-244" y="-372" width="488" height="190" rx="20" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="4"/>` +
    `<g transform="translate(-170,-300)"><path d="M-50,-30 H50 L60,0 H-60 Z" fill="${C.red}" stroke="${OL}" stroke-width="4"/>` + [0, 1, 2].map(i => `<path d="M${-60 + i * 40},0 q20,22 40,0" fill="${i % 2 ? C.cream : C.red}" stroke="${OL}" stroke-width="3"/>`).join('') + `<rect x="-44" y="10" width="88" height="56" fill="#fff" stroke="${OL}" stroke-width="4"/></g>` +
    `<text x="-96" y="-296" font-family="Inter" font-weight="900" font-size="34" fill="${C.red}">${name}</text><text x="-96" y="-256" font-family="Inter" font-weight="600" font-size="25" fill="#655C57">Rental shop</text>` +
    `<g transform="translate(150,-224)"><g data-t="${liveAt}"><rect x="-74" y="-30" width="148" height="60" rx="30" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">Live ✓</text></g></g>`;
  const cards = [[C.marigold, '#C9821E', '#F7C548'], [C.lehenga, C.lehengaDark, '#E8C25E'], [C.teal, C.tealDark, '#9CC5B0'], ['#7A4FA0', '#5D3A7E', '#B28BD0']];
  cards.forEach(([c, d, p], i) => { const x = i % 2 ? 122 : -122, y = i < 2 ? 0 : 300; s += `<g transform="translate(${x},${y})"><rect x="-112" y="-140" width="224" height="280" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><rect x="-100" y="-128" width="200" height="190" rx="10" fill="${C.cream}"/><g transform="translate(0,-40)">${lehengaHangerSVG('', { c, d, dupatta: p }, .32)}</g><rect x="-96" y="80" width="130" height="16" rx="8" fill="#E6E0D9"/><rect x="-96" y="106" width="84" height="16" rx="8" fill="#F2EEE9"/></g>`; });
  return s;
}

// ===== Dukaan-dukaan ki bhaag-daud (2026-11-19): sun, auto-rickshaw, tumbleweed =====
// sunSVG(r): a hot sun with rays, centred on (0,0) (rotate it slowly)
function sunSVG(r = 82) {
  let s = '';
  for (let i = 0; i < 12; i++) { const a = i * 30; s += `<path transform="rotate(${a})" d="M-14,${-r - 18} L0,${-r - 62} L14,${-r - 18} Z" fill="${C.marigold}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; }
  return s + `<circle r="${r}" fill="${C.marigold2}" stroke="${OL}" stroke-width="${OW}"/><circle r="${r * .7}" fill="#FBE08A" opacity=".7"/>`;
}
// autoSVG(): an auto-rickshaw seen from the side, facing left, wheels on y = 0
function autoSVG() {
  return `<path d="M-170,-30 L-176,-150 Q-170,-206 -110,-214 L120,-214 Q166,-206 168,-150 L176,-30 Z" fill="#2E8B57" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-182,-216 Q-180,-262 -120,-266 L130,-266 Q178,-262 180,-216 Z" fill="${C.marigold2}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-150,-196 L-150,-120 L-40,-120 L-40,-196 Z" fill="#CFE6EE" stroke="${OL}" stroke-width="4"/><rect x="10" y="-196" width="130" height="90" rx="10" fill="#3A3330" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="-168" cy="-80" r="14" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><path d="M-176,-34 H176" stroke="${C.marigold2}" stroke-width="10"/>` +
    [-110, 110].map(x => `<circle cx="${x}" cy="0" r="40" fill="#2A2420" stroke="${OL}" stroke-width="${OW}"/><circle cx="${x}" cy="0" r="15" fill="#B9B2A8"/>`).join('');
}
// tumbleweedSVG(r): a dry tumbleweed, centred on (0,0) (roll it: move x and rotate)
function tumbleweedSVG(r = 70) {
  let s = `<circle r="${r}" fill="#C9A46A" opacity=".25"/>`;
  for (let i = 0; i < 9; i++) { const a = i * 40, b = a + 150; s += `<path d="M${(Math.cos(a / 57.3) * r).toFixed(1)},${(Math.sin(a / 57.3) * r).toFixed(1)} Q${(Math.cos((a + 70) / 57.3) * r * .2).toFixed(1)},${(Math.sin((a + 70) / 57.3) * r * .2).toFixed(1)} ${(Math.cos(b / 57.3) * r * .9).toFixed(1)},${(Math.sin(b / 57.3) * r * .9).toFixed(1)}" fill="none" stroke="#9A6B3F" stroke-width="5" stroke-linecap="round"/>`; }
  return s + `<circle r="${r}" fill="none" stroke="#8C6239" stroke-width="4" stroke-dasharray="14 10"/>`;
}

// ===== Rent kam rakha (2026-11-19): drink glass with a price tag, brain, shop boards =====
// drinkGlassSVG(tag): a plain glass of a red drink (no bottle) on (0,0) = its base, with a hanging price tag
function drinkGlassSVG(tag = '₹') {
  return `<ellipse cx="0" cy="6" rx="78" ry="14" fill="${OL}" opacity=".15"/><path d="M-70,-230 L70,-230 L54,0 L-54,0 Z" fill="#E9F4F8" fill-opacity=".55" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-62,-150 L62,-150 L54,-6 L-54,-6 Z" fill="#B0303A"/><path d="M-62,-150 L62,-150" stroke="#D85A62" stroke-width="6"/><path d="M-44,-212 L-34,-30" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>` +
    `<path d="M60,-180 Q100,-170 104,-130" fill="none" stroke="${OL}" stroke-width="3"/><g transform="translate(104,-130)"><rect x="-60" y="0" width="120" height="58" rx="10" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="42" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.red}">${tag}</text></g>`;
}
// brainSVG(id): a simple pink brain icon centred on (0,0); `${id}-glow` is a gold glow behind it (fade it up)
function brainSVG(id) {
  return `<circle id="${id}-glow" r="150" fill="url(#glow)" opacity="0"/><path d="M-90,10 Q-110,-40 -80,-70 Q-80,-110 -30,-110 Q0,-130 30,-110 Q80,-110 82,-70 Q112,-40 92,10 Q100,60 50,70 Q20,96 -20,80 Q-70,90 -84,50 Q-110,36 -90,10 Z" fill="#F4A6B8" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M0,-118 Q-12,-40 6,10 Q20,50 0,78 M-60,-60 Q-30,-50 -40,-10 M60,-60 Q30,-40 46,0 M-60,30 Q-30,20 -20,50 M60,30 Q36,30 30,56" fill="none" stroke="#C96A82" stroke-width="6" stroke-linecap="round"/>`;
}
// shopBoardSVG(text, kind): a shop board centred on (0,0): 'sale' = red with white letters, 'premium' = maroon + gold
function shopBoardSVG(text, kind = 'sale', w = 520) {
  const prem = kind === 'premium';
  return `<rect x="${-w / 2}" y="-70" width="${w}" height="140" rx="16" fill="${prem ? 'url(#mar)' : '#D9363E'}" stroke="${OL}" stroke-width="${OW}"/>` +
    (prem ? `<rect x="${-w / 2 + 16}" y="-54" width="${w - 32}" height="108" rx="10" fill="none" stroke="${C.gold}" stroke-width="5"/>` : '') +
    `<text y="${prem ? 20 : 24}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${prem ? 50 : 64}" fill="${prem ? C.gold : '#FFFFFF'}" letter-spacing="${prem ? 4 : 2}">${text}</text>`;
}
// starSVG(r, col): a five-point rating star centred on (0,0)
function starSVG(r = 30, col = C.gold) {
  const p = [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
  return `<polygon points="${p}" fill="${col}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
}

// ===== Mehenga lehenga (2026-11-19): café menu + cups, plan cards with bars, dust puffs, a "Most loved" ribbon =====
// coffeeCupSVG(k): a takeaway cup on (0,0) = its base; k = 'S' | 'M' | 'L' (size), lid and a maroon sleeve
function coffeeCupSVG(k = 'M') {
  const h = { S: 110, M: 150, L: 190 }[k] || 150, w = h * .42;
  return `<ellipse cx="0" cy="4" rx="${w + 8}" ry="10" fill="${OL}" opacity=".15"/>` +
    `<path d="M${-w},${-h} L${w},${-h} L${w * .78},0 L${-w * .78},0 Z" fill="#FFF8EC" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M${-w * .93},${-h * .66} L${w * .93},${-h * .66} L${w * .85},${-h * .3} L${-w * .85},${-h * .3} Z" fill="${C.red}" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="${-w - 8}" y="${-h - 22}" width="${2 * w + 16}" height="26" rx="10" fill="#5A3A28" stroke="${OL}" stroke-width="4"/>` +
    `<text x="0" y="${-h * .42}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${h * .2}" fill="${C.cream}">${k}</text>`;
}
// cafeMenuSVG(items, w, note): a dark café menu (note = a small line under the title, e.g. '(Udaharan)') board centred on (0,0); items = [['Small', '₹120', 'S'], ...] (cup + name + price)
function cafeMenuSVG(items, w = 820, note = '') {
  const n = items.length, step = w / n;
  let s = `<rect x="${-w / 2 - 30}" y="-250" width="${w + 60}" height="500" rx="24" fill="#3A2E28" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 - 12}" y="-232" width="${w + 24}" height="464" rx="16" fill="none" stroke="${C.goldTan}" stroke-width="4"/>` +
    `<text y="-170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="${C.cream}" letter-spacing="6">☕ COFFEE</text>` +
    (note ? `<text y="-126" text-anchor="middle" font-family="Inter" font-weight="700" font-size="28" fill="${C.goldTan}">${note}</text>` : '');
  items.forEach(([name, price, k], i) => {
    const x = -w / 2 + step * (i + .5);
    s += `<g id="menu-${i}" transform="translate(${x},0)"><g transform="translate(0,90) scale(.8)">${coffeeCupSVG(k)}</g>` +
      `<text y="150" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="${C.cream}">${name}</text>` +
      `<text y="208" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${C.gold}">${price}</text></g>`;
  });
  return s;
}
// planCardSVG(id, title, price, col): a subscription-plan card centred on (0,0), 250 wide (for "3 plans" study beats)
function planCardSVG(id, title, price, col = '#3A4E8C', w = 250) {
  const lines = title.split('|');
  return `<g id="${id}"><rect x="${-w / 2}" y="-120" width="${w}" height="240" rx="22" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2}" y="-120" width="${w}" height="${40 + lines.length * 40}" rx="22" fill="${col}"/><rect x="${-w / 2}" y="${-100 + lines.length * 40}" width="${w}" height="20" fill="${col}"/>` +
    lines.map((l, i) => `<text y="${-76 + i * 40}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">${l}</text>`).join('') +
    `<text y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="${C.text}">${price}</text></g>`;
}
// barSVG(id, col, w): a bar that grows upward from (0,0); set its height with barSet(id, h, label)
function barSVG(id, col = C.gold, w = 130) {
  return `<g id="${id}"><rect id="${id}-r" x="${-w / 2}" y="0" width="${w}" height="0" rx="12" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text id="${id}-t" y="-20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="#fff"></text></g>`;
}
function barSet(id, h, label) {
  const r = $(id + '-r'), t = $(id + '-t'); if (!r) return;
  r.setAttribute('y', (-h).toFixed(1)); r.setAttribute('height', Math.max(0, h).toFixed(1));
  t.setAttribute('y', (-h - 20).toFixed(1)); t.textContent = label;
}
// dustPuffsSVG(id, n, w, h): grey dust puffs scattered over a w×h box centred on (0,0) (an old, untouched thing)
function dustPuffsSVG(id, n = 7, w = 260, h = 320) {
  let s = `<g id="${id}">`;
  for (let i = 0; i < n; i++) {
    const x = (((i * 37) % 11) / 10 - .5) * w, y = (((i * 53) % 13) / 12 - .5) * h, r = 14 + (i % 3) * 6;
    s += `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)})" data-bob="4" data-ph="${i}"><circle r="${r}" fill="#B9B2A8" opacity=".75"/><circle cx="${r * .7}" cy="${-r * .3}" r="${r * .7}" fill="#CFC8BE" opacity=".75"/></g>`;
  }
  return s + `</g>`;
}
// ribbonSVG(text): a small red label with a notch, centred on (0,0) (e.g. "Most loved ❤️" on a photo)
function ribbonSVG(text, fs = 30) {
  const w = text.length * fs * .55 + 50;
  return `<path d="M${-w / 2},-30 H${w / 2} L${w / 2 - 18},0 L${w / 2},30 H${-w / 2} L${-w / 2 + 18},0 Z" fill="${C.red}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<text y="${fs * .36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="#fff">${text}</text>`;
}

// ===== Nisha Part 2 (2026-11-20): a month page with circled dates, a "Booked ✓" tag, a full almirah =====
// monthPageSVG(month, circled): a wall-calendar page centred on (0,0) (420×460): month name on a red band, a 7×5 date
// grid, the days in `circled` ringed in red (wedding dates)
function monthPageSVG(month, circled = []) {
  let s = `<rect x="-210" y="-230" width="420" height="460" rx="20" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-210,-210 Q-210,-230 -190,-230 L190,-230 Q210,-230 210,-210 L210,-140 L-210,-140 Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    [-120, 120].map(x => `<circle cx="${x}" cy="-238" r="12" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('') +
    `<text y="-168" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#FFF2DF" letter-spacing="4">${month}</text>`;
  for (let d = 1; d <= 30; d++) {
    const c = (d - 1) % 7, r = (d - 1) / 7 | 0, x = -168 + c * 56, y = -96 + r * 64;
    s += `<text x="${x}" y="${y + 12}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="30" fill="${C.text}">${d}</text>`;
    if (circled.includes(d)) s += `<circle cx="${x}" cy="${y}" r="26" fill="none" stroke="#D9363E" stroke-width="6"/>`;
  }
  return s;
}
// bookedTagSVG(): a small green "Booked ✓" tag centred on (0,0)
function bookedTagSVG(fs = 26) {
  return `<rect x="-78" y="-22" width="156" height="44" rx="22" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/>` +
    `<text y="${fs * .36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="#fff">Booked ✓</text>`;
}
// almirahFill(n): n covered lehengas packed inside an almirahSVG (rows of 4), for "all 12 still inside" shots;
// set it with $(id + '-inside').innerHTML = almirahFill(12)
function almirahFill(n = 12) {
  const cols = [[C.lehenga, C.lehengaDark], [C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C9821E'], [C.teal, C.tealDark], ['#7A4FA0', '#5D3A7E']];
  return [...Array(n)].map((_, i) => `<g transform="translate(${-105 + (i % 4) * 70},${-440 + (i / 4 | 0) * 165}) scale(.24)">${coveredLehengaSVG(...cols[i % cols.length], 1)}</g>`).join('');
}

// ===== Cupboard full (2026-11-20): bed, clothes stack, stuffed cupboard, the app's pick screen (with a hidden name) =====
// bedSVG(x, y, w): a simple bed whose mattress top is at y (headboard on the left side of a room)
function bedSVG(x, y, w = 560, col = '#B5532E') {
  return `<g transform="translate(${x},${y})"><rect x="${-w / 2 - 20}" y="-180" width="60" height="320" rx="20" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2}" y="0" width="${w}" height="110" rx="16" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2}" y="-40" width="${w}" height="70" rx="24" fill="#FFF8EC" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${-w / 2 + 160},-40 H${w / 2} V20 Q${w / 2},30 ${w / 2 - 20},30 H${-w / 2 + 160} Z" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 + 20}" y="-80" width="120" height="60" rx="26" fill="#fff" stroke="${OL}" stroke-width="4"/></g>`;
}
const CLOTH_COLS = [[C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C9821E'], ['#7A4FA0', '#5D3A7E'], [C.teal, C.tealDark], [C.lehenga, C.lehengaDark], ['#4F86C6', '#3A6AA3']];
// foldedClothSVG(c, d, w): one folded garment centred on (0,0), 40 tall
function foldedClothSVG(c, d, w = 170) {
  return `<rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="10" fill="${c}" stroke="${OL}" stroke-width="4"/><path d="M${-w / 2 + 14},4 H${w / 2 - 14}" stroke="${d}" stroke-width="6" stroke-linecap="round"/>`;
}
// clothesStackSVG(id, n): n folded clothes stacked upward from (0,0), each `${id}-i${k}` (pop them in one by one)
function clothesStackSVG(id, n = 12) {
  let s = `<g id="${id}">`;
  for (let k = 0; k < n; k++) { const [c, d] = CLOTH_COLS[k % CLOTH_COLS.length]; s += `<g transform="translate(${((k * 37) % 7 - 3) * 6},${-k * 34}) rotate(${((k * 53) % 9 - 4) * 1.5})"><g id="${id}-i${k}">${foldedClothSVG(c, d, 150 + (k % 3) * 20)}</g></g>`; }
  return s + `</g>`;
}
// stuffedInside(): an almirahSVG's inside crammed with folded clothes (put in `${id}-inside`)
function stuffedInside() {
  let s = '';
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const [c, d] = CLOTH_COLS[(r * 3 + k) % CLOTH_COLS.length]; s += `<g transform="translate(${-70 + (r % 2) * 140},${-90 - r * 120 - k * 34})">${foldedClothSVG(c, d, 130)}</g><g transform="translate(${70 - (r % 2) * 140},${-90 - r * 120 - k * 34})">${foldedClothSVG(...CLOTH_COLS[(r * 3 + k + 3) % CLOTH_COLS.length], 130)}</g>`; }
  return s;
}
// arMysteryHeader(): the Anokhi Reet app header with its name hidden ("? ? ?") until a reveal (from Dukaan-dukaan)
function arMysteryHeader(y = -430) {
  return `<rect x="-264" y="${y - 38}" width="528" height="84" fill="url(#mar)"/><circle cx="-200" cy="${y + 4}" r="26" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="4"/>` +
    `<text x="-200" y="${y + 16}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.red}">?</text><text x="-160" y="${y + 16}" font-family="Inter" font-weight="900" font-size="34" fill="${C.cream}" letter-spacing="6">? ? ?</text>`;
}
// arPickScreen(id, o): the app's browse screen for phoneSVG(…, 560, 1000, inner): chips (o.chips; `${id}-c0..2-on`/`-t`
// to select with chipOnAR), four outfit cards from different shops, "Rent" pills with no amounts (`${id}-r0..3`), the picked
// card o.pick framed with a tick (`${id}-sel`) and a "Booked ✓" badge (`${id}-bk`). o.mystery hides the app name; then
// `${id}-real` (hidden) holds the real header to flip in.
// A look with sherwani: true or kurta: true draws a sherwani / kurta card instead of a lehenga (Roka sherwani, 2026-12-19).
function arPickScreen(id, o = {}) {
  const chips = o.chips || ['City', 'Occasion', 'Budget'], pick = o.pick == null ? 1 : o.pick;
  const looks = o.looks || [{ c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, { c: '#F6A98E', d: '#E08A6F', dupatta: '#F8D8C8' }, { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, { c: C.lehenga, d: C.lehengaDark, dupatta: '#E8C25E' }];
  let s = o.mystery ? arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` : arHeader();
  s += chips.map((c, i) => `<g transform="translate(${-170 + i * 170},-330)"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/><rect id="${id}-c${i}-on" x="-80" y="-30" width="160" height="60" rx="30" fill="#141110" opacity="0"/><text x="0" y="10" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${c.length > 8 ? 24 : 28}" fill="#141110">${c}</text><text id="${id}-c${i}-t" x="0" y="10" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${c.length > 8 ? 24 : 28}" fill="#fff" opacity="0">${c}</text></g>`).join('');
  looks.forEach((lk, i) => {
    const x = i % 2 ? 125 : -125, y = i < 2 ? -90 : 260;
    s += `<g transform="translate(${x},${y})"><rect x="-112" y="-160" width="224" height="320" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><rect x="-100" y="-148" width="200" height="200" rx="10" fill="${C.cream}"/>` +
      `<g transform="translate(0,-90)">${lk.sherwani ? sherwaniHangerSVG('', lk.c, lk.d, .34) : lk.kurta ? kurtaHangerSVG(lk.c, .5, lk.d) : lehengaHangerSVG('', lk, .36)}</g>` +
      `<path d="M-96,76 h44 l6,16 h-56 z" fill="${C.red}" stroke="${OL}" stroke-width="2.5"/><rect x="-92" y="92" width="36" height="22" fill="#fff" stroke="${OL}" stroke-width="2.5"/><text x="-40" y="110" font-family="Inter" font-weight="700" font-size="22" fill="#655C57">Shop ${i + 1}</text>` +
      `<g transform="translate(-40,136)"><g id="${id}-r${i}" opacity="0"><rect x="-56" y="-18" width="112" height="36" rx="18" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="3"/><text y="9" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="${C.red}">Rent</text></g></g>` +
      (i === pick ? `<g id="${id}-sel" opacity="0"><rect x="-118" y="-166" width="236" height="332" rx="20" fill="none" stroke="#141110" stroke-width="7"/><circle cx="84" cy="-126" r="28" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M71,-126 l9,9 17,-17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>` : '') +
      `</g>`;
  });
  s += `<g transform="translate(0,440)"><g id="${id}-bk" opacity="0"><rect x="-150" y="-40" width="300" height="80" rx="40" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">Booked ✓</text></g></g>`;
  return s;
}
function chipOnAR(id, i, k) { op($(`${id}-c${i}-on`), k); op($(`${id}-c${i}-t`), k); }

// ===== 3 options (2026-11-20): jam jar, film grid screen, tally board, dizzy swirl =====
// jamJarSVG(col, sc): a jam jar on (0,0) = its base: glass jar, coloured jam, cloth lid with a band
function jamJarSVG(col = '#C8283A', sc = 1) {
  return `<g transform="scale(${sc})"><ellipse cx="0" cy="4" rx="62" ry="10" fill="${OL}" opacity=".15"/>` +
    `<path d="M-56,-150 Q-62,-150 -62,-140 L-62,-14 Q-62,0 -48,0 L48,0 Q62,0 62,-14 L62,-140 Q62,-150 56,-150 Z" fill="#EEF6F8" fill-opacity=".6" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-54,-112 L54,-112 L54,-12 Q54,-6 46,-6 L-46,-6 Q-54,-6 -54,-12 Z" fill="${col}"/><path d="M-40,-132 L-40,-30" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55"/>` +
    `<path d="M-70,-150 Q0,-190 70,-150 L64,-168 Q0,-200 -64,-168 Z" fill="#F4E3C8" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-64,-160 H64" stroke="${C.red}" stroke-width="8"/><rect x="-34" y="-90" width="68" height="44" rx="8" fill="#fff" stroke="${OL}" stroke-width="3"/></g>`;
}
// filmGridScreen(id): an endless grid of film tiles for phoneSVG(…, 560, 1000, inner); scroll it with
// tf($(`${id}-sc`), 0, -offset) (tiles repeat every 1200 px). A made-up app: no real names or posters.
function filmGridScreen(id) {
  const cols = ['#3A4E8C', '#8C3A5A', '#2F6E6A', '#A3662A', '#5D3A7E', '#7A1B2A', '#3A6E8C', '#6B8C3A'];
  let s = `<rect x="-264" y="-484" width="528" height="968" fill="#141414"/><clipPath id="${id}-cp"><rect x="-264" y="-400" width="528" height="884"/></clipPath>` +
    `<rect x="-264" y="-468" width="528" height="68" fill="#1F1F1F"/><text x="-232" y="-422" font-family="Inter" font-weight="900" font-size="34" fill="#E8E2D9">Films</text>` +
    `<g clip-path="url(#${id}-cp)"><g id="${id}-sc">`;
  for (let r = 0; r < 14; r++) for (let c = 0; c < 3; c++) {
    const x = -246 + c * 168, y = -390 + r * 200, col = cols[(r * 3 + c) % cols.length];
    s += `<rect x="${x}" y="${y}" width="150" height="184" rx="12" fill="${col}"/><circle cx="${x + 75}" cy="${y + 80}" r="26" fill="#fff" opacity=".25"/><path d="M${x + 66},${y + 66} l24,14 -24,14 z" fill="#fff" opacity=".7"/>` +
      `<rect x="${x + 14}" y="${y + 146}" width="${70 + (r * 13 + c * 7) % 50}" height="12" rx="6" fill="#fff" opacity=".35"/>`;
  }
  return s + `</g></g><rect id="${id}-off" x="-264" y="-484" width="528" height="968" fill="#000" opacity="0"/>`;
}
// tallyBoardSVG(id, w, h): a small shop whiteboard centred on (0,0); write lines with tallyLine(id, i, html-free text)
// into `${id}-l0..3` (text elements)
function tallyBoardSVG(id, w = 760, h = 420) {
  let s = `<g id="${id}"><rect x="${-w / 2 - 16}" y="${-h / 2 - 16}" width="${w + 32}" height="${h + 32}" rx="18" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="#FBFAF6" stroke="${OL}" stroke-width="4"/>`;
  for (let i = 0; i < 4; i++) s += `<text id="${id}-l${i}" x="0" y="${-h / 2 + 90 + i * 100}" text-anchor="middle" font-family="Inter" font-weight="${i === 0 ? 700 : 900}" font-size="${i === 0 ? 44 : 58}" fill="${i === 0 ? '#655C57' : C.text}"></text>`;
  return s + `</g>`;
}
// dizzySVG(): a confusion swirl with little stars, centred on (0,0) (spin it with tf for a confused head)
function dizzySVG(r = 60) {
  return `<path d="M0,0 m${-r},0 a${r},${r * .45} 0 1,1 ${2 * r},0 a${r * .7},${r * .32} 0 1,1 ${-1.4 * r},0 a${r * .4},${r * .2} 0 1,1 ${.8 * r},0" fill="none" stroke="#7A4FA0" stroke-width="7" stroke-linecap="round"/>` +
    [[-r, -10], [r * .9, 8], [0, -r * .45]].map(([x, y]) => `<g transform="translate(${x},${y})">${sparkleSVG(12, C.gold)}</g>`).join('');
}

// ===== Ek link, poori dukaan (2026-11-23): notification banner, link-preview message, sigh cloud, camera flash =====
// notifSVG(name, text, w): a phone notification banner centred on (0,0): green chat icon, sender name and the message
function notifSVG(name, text, w = 600) {
  return `<rect x="${-w / 2}" y="-58" width="${w}" height="116" rx="28" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="${-w / 2 + 60}" cy="0" r="34" fill="#25A45A" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M${-w / 2 + 46},-14 h28 q8,0 8,8 v14 q0,8 -8,8 h-14 l-12,10 v-10 h-2 q-8,0 -8,-8 v-14 q0,-8 8,-8 z" fill="#fff"/>` +
    `<text x="${-w / 2 + 112}" y="-10" font-family="Inter" font-weight="700" font-size="26" fill="#655C57">${name}</text>` +
    `<text x="${-w / 2 + 112}" y="30" font-family="Inter" font-weight="800" font-size="31" fill="${C.text}">${text}</text>`;
}
// linkMsgSVG(id, shop, lines): an outgoing chat message (green) with a shop link preview, centred on (0,0), 420 wide:
// a preview card (`${id}-q` "? ? ?" header; `${id}-real` hidden real Anokhi Reet header to flip in), three outfits, the
// shop name, "Saare outfits + rent", then the message lines.
function linkMsgSVG(id, shop, lines = []) {
  const looks = [[C.lehenga, C.lehengaDark, '#E8C25E'], [C.pink, C.pinkDark, '#F4B9C8'], [C.emerald, C.emeraldDark, '#A6D3B0']];
  const h2 = 70 + lines.length * 34;
  let s = `<rect x="-210" y="-176" width="420" height="${246 + h2}" rx="24" fill="#D9F2C9" stroke="#B9D9A6" stroke-width="3"/>` +
    `<rect x="-196" y="-162" width="392" height="232" rx="16" fill="${C.cream}" stroke="#E6E0D9" stroke-width="3"/>` +
    `<path d="M-196,-146 q0,-16 16,-16 h360 q16,0 16,16 v38 h-392 z" fill="url(#mar)"/>` +
    `<g id="${id}-q"><circle cx="-168" cy="-135" r="16" fill="${C.cream}"/><text x="-168" y="-127" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="${C.red}">?</text><text x="-140" y="-125" font-family="Inter" font-weight="900" font-size="26" fill="${C.cream}" letter-spacing="5">? ? ?</text></g>` +
    `<g id="${id}-real" opacity="0"><circle cx="-168" cy="-135" r="16" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="3"/><circle cx="-168" cy="-135" r="8" fill="none" stroke="${C.red}" stroke-width="3"/><text x="-140" y="-125" font-family="Inter" font-weight="800" font-size="26" fill="${C.cream}">Anokhi Reet</text></g>` +
    looks.map(([c, d, p], i) => `<g transform="translate(${-120 + i * 120},-66)">${lehengaHangerSVG('', { c, d, dupatta: p }, .24)}</g>`).join('') +
    `<text x="-180" y="46" font-family="Inter" font-weight="900" font-size="28" fill="${C.red}">${shop}</text>` +
    `<text x="-188" y="110" font-family="Inter" font-weight="700" font-size="25" fill="#2E6FB0">🔗 Saare outfits + rent</text>`;
  lines.forEach((l, i) => { s += `<text x="-188" y="${150 + i * 34}" font-family="Inter" font-weight="700" font-size="27" fill="${C.text}">${l}</text>`; });
  return s + `<path d="M${150},${50 + h2} l7,7 13,-13 M${161},${50 + h2} l7,7 13,-13" stroke="#3E9BD6" stroke-width="4" fill="none" stroke-linecap="round"/>`;
}
// sighCloudSVG(text): a tired sigh puff centred on (0,0) ("Haaah…")
function sighCloudSVG(text = 'Haaah…') {
  return `<path d="M-150,30 Q-190,30 -186,-6 Q-200,-60 -140,-64 Q-130,-110 -70,-100 Q-30,-140 30,-110 Q90,-130 120,-80 Q190,-80 180,-20 Q200,34 140,40 Z" fill="#F4F1EC" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<circle cx="-176" cy="66" r="18" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/><circle cx="-206" cy="98" r="10" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/>` +
    `<text x="0" y="-18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#7A6E62" font-style="italic">${text}</text>`;
}
// flashSVG(r): a camera flash burst centred on (0,0) (pop it at each "click")
function flashSVG(r = 90) {
  let s = `<circle r="${r * .9}" fill="#fff" opacity=".55"/>`;
  for (let i = 0; i < 8; i++) s += `<path transform="rotate(${i * 45})" d="M-10,${-r * .35} L0,${-r * 1.1} L10,${-r * .35} Z" fill="#FFF6C8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
  return s + `<circle r="${r * .38}" fill="#FFF6C8" stroke="${OL}" stroke-width="4"/>`;
}

// ===== Do dukaan, do kahaniyan (2026-11-23): half-closed shutter, crossed-out thought =====
// halfShutterSVG(cx, w, y0, h): a rolling shutter pulled half down over a shop opening (e.g. twoShopsBG's fronts:
// cx 270 or 810, w 440, y0 550); a handle at the bottom edge
function halfShutterSVG(cx, w = 440, y0 = 550, h = 280) {
  let s = `<rect x="${cx - w / 2}" y="${y0}" width="${w}" height="${h}" fill="#A7A39C" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let y = y0 + 30; y < y0 + h; y += 30) s += `<path d="M${cx - w / 2},${y} H${cx + w / 2}" stroke="#8C8880" stroke-width="5"/>`;
  return s + `<rect x="${cx - 60}" y="${y0 + h - 26}" width="120" height="20" rx="8" fill="#6E6A64" stroke="${OL}" stroke-width="3"/>`;
}
// crossThoughtSVG(id, text, w): a thought cloud with a guess, centred on (0,0); `${id}-x` is a big red cross to fade in
// when the guess is wrong (tail bubbles go down-left)
function crossThoughtSVG(id, text, w = 460) {
  const h = 110;
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="${-w / 2 + 40}" cy="${h / 2 + 22}" r="14" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="${-w / 2 + 20}" cy="${h / 2 + 50}" r="8" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
    `<text y="12" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="${C.text}">${text}</text>` +
    `<g id="${id}-x" opacity="0"><path d="M${-w / 2 + 20},${-h / 2 + 10} L${w / 2 - 20},${h / 2 - 10} M${w / 2 - 20},${-h / 2 + 10} L${-w / 2 + 20},${h / 2 - 10}" stroke="#D9363E" stroke-width="12" stroke-linecap="round" opacity=".85"/></g>`;
}

// ===== Shaadi season 2026 (2026-11-23): toran, BUSY stamp, wedding cake, magnifier, rupee note, ghodi =====
// toranSVG(w, y): a marigold-and-mango-leaf toran hanging across the top, from x 0 to w at height y
function toranSVG(w = W, y = 0) {
  let s = `<path d="M0,${y + 18} Q${w / 2},${y + 70} ${w},${y + 18}" fill="none" stroke="${C.goldTan}" stroke-width="8"/>`;
  for (let i = 0; i <= 18; i++) {
    const x = i * w / 18, yy = y + 18 + Math.sin(i / 18 * Math.PI) * 26;
    if (i % 2) s += `<path d="M${x},${yy} q-18,40 0,74 q18,-34 0,-74 z" fill="#3E8E4A" stroke="${OL}" stroke-width="3"/>`;
    else s += `<circle cx="${x}" cy="${yy + 14}" r="17" fill="${i % 4 ? C.marigold : '#E8962E'}" stroke="${OL}" stroke-width="3"/><circle cx="${x}" cy="${yy + 14}" r="7" fill="${C.marigold2}"/>` +
      `<circle cx="${x}" cy="${yy + 46}" r="13" fill="${i % 4 ? '#E8962E' : C.marigold}" stroke="${OL}" stroke-width="3"/>`;
  }
  return s;
}
// busyStampSVG(text): a red rubber stamp centred on (0,0), tilted
function busyStampSVG(text = 'BUSY', w = 260) {
  return `<g transform="rotate(-12)"><rect x="${-w / 2}" y="-50" width="${w}" height="100" rx="14" fill="none" stroke="#D9363E" stroke-width="10"/>` +
    `<rect x="${-w / 2 + 12}" y="-38" width="${w - 24}" height="76" rx="8" fill="none" stroke="#D9363E" stroke-width="3"/>` +
    `<text y="22" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="#D9363E" letter-spacing="6">${text}</text></g>`;
}
// weddingCakeSVG(id, labels, tiny): a three-tier cake on a stand (base at y = 0), a label on each tier, and a tiny
// separate slice `${id}-tiny` (with its label) beside it on the right
function weddingCakeSVG(id, labels = ['DESIGNERS', 'MALLS', 'BADI APPS'], tiny = 'RENTAL DUKAAN?') {
  let s = `<g id="${id}"><rect x="-300" y="-20" width="600" height="24" rx="12" fill="${C.goldTan}" stroke="${OL}" stroke-width="${OW}"/><path d="M-40,4 L-60,60 H60 L40,4 Z" fill="${C.goldTan}" stroke="${OL}" stroke-width="4"/>`;
  [[520, 150, '#FFF4E2'], [400, 140, '#FBE8EE'], [280, 130, '#FFF4E2']].forEach(([w, h, c], i) => {
    const y = -20 - [150, 290, 420][i];
    s += `<rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="18" fill="${c}" stroke="${OL}" stroke-width="${OW}"/>` +
      `<path d="M${-w / 2},${y + 26} q${w / 12},28 ${w / 6},0 q${w / 12},28 ${w / 6},0 q${w / 12},28 ${w / 6},0 q${w / 12},28 ${w / 6},0 q${w / 12},28 ${w / 6},0 q${w / 12},28 ${w / 6},0" fill="none" stroke="${C.pink}" stroke-width="8"/>` +
      `<text y="${y + h / 2 + 28}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${i === 2 ? 34 : 40}" fill="${C.red}">${labels[2 - i] || ''}</text>`;
  });
  s += `<circle cx="0" cy="-470" r="22" fill="#D9363E" stroke="${OL}" stroke-width="4"/>`;
  return s + `<g id="${id}-tiny" transform="translate(380,-30)"><path d="M-30,0 L30,0 L30,-36 L-30,-46 Z" fill="#FBE8EE" stroke="${OL}" stroke-width="4"/>` +
    `<text x="0" y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="${C.text}">${tiny}</text></g></g>`;
}
// magnifierSVG(r): a magnifying glass, lens centred on (0,0), handle down-right
function magnifierSVG(r = 70) {
  return `<path d="M${r * .7},${r * .7} L${r * 1.7},${r * 1.7}" stroke="${C.woodDark}" stroke-width="${r * .32}" stroke-linecap="round"/><path d="M${r * .7},${r * .7} L${r * 1.7},${r * 1.7}" stroke="${OL}" stroke-width="4" stroke-linecap="round" opacity=".3"/>` +
    `<circle r="${r}" fill="#DFF0F6" fill-opacity=".45" stroke="${OL}" stroke-width="${r * .16}"/><path d="M${-r * .5},${-r * .2} A${r * .55},${r * .55} 0 0,1 ${-r * .1},${-r * .55}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
}
// rupeeNoteSVG(): a green banknote centred on (0,0)
function rupeeNoteSVG() {
  return `<rect x="-70" y="-34" width="140" height="68" rx="8" fill="#7DBE8A" stroke="${OL}" stroke-width="4"/><rect x="-60" y="-24" width="120" height="48" rx="6" fill="none" stroke="#3E8E4A" stroke-width="3"/>` +
    `<circle r="18" fill="#A8D8B0" stroke="#3E8E4A" stroke-width="3"/><text y="9" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#2E6B3A">₹</text>`;
}
// ghodiSVG(groom): a white wedding horse facing right (hooves at y = 0) with a red-and-gold cloth; with groom = a
// person look, a small groom (bust) rides it. Bob it while it walks.
function ghodiSVG(groom) {
  let s = `<path d="M-130,-150 Q-140,-230 -60,-236 L80,-236 Q130,-236 140,-200 L190,-300 Q205,-330 236,-316 L262,-280 Q272,-262 252,-252 L214,-238 L176,-150 Z" fill="#FBF8F2" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M196,-318 L210,-352 L222,-318 Z" fill="#FBF8F2" stroke="${OL}" stroke-width="4"/><circle cx="232" cy="-292" r="6" fill="${OL}"/>` +
    [-100, -60, 100, 140].map(x => `<rect x="${x - 12}" y="-160" width="24" height="160" rx="10" fill="#FBF8F2" stroke="${OL}" stroke-width="4"/><rect x="${x - 14}" y="-14" width="28" height="16" rx="4" fill="${OL}"/>`).join('') +
    `<path d="M-120,-236 L120,-236 L110,-130 Q0,-110 -110,-130 Z" fill="#C0262D" stroke="${OL}" stroke-width="4"/><path d="M-112,-140 Q0,-120 112,-140" stroke="${C.gold}" stroke-width="10" fill="none"/>` +
    [-80, -40, 0, 40, 80].map(x => `<circle cx="${x}" cy="-126" r="7" fill="${C.gold}" stroke="${OL}" stroke-width="2"/>`).join('') +
    `<path d="M-140,-210 Q-190,-190 -170,-120" fill="none" stroke="#E6E0D9" stroke-width="16" stroke-linecap="round"/>`;
  if (groom) s += `<g transform="translate(0,-160) scale(.42)">${person('ghodi-groom', NOSKIRT(groom))}</g>`;
  return s;
}

// ===== Asli price (2026-11-24): wedding hall, chair, round table, bank screen, wedding invite =====
// weddingHallBG(id): a wedding hall: marigold drapes, fairy lights (class twinkle), a flower arch at the back, floor
function weddingHallBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#F6E3CF"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#EFD3B6"/>`;
  s += `<g transform="translate(540,${FLOOR - 60})"><path d="M-300,0 V-520 Q-300,-760 0,-780 Q300,-760 300,-520 V0" fill="none" stroke="#C0262D" stroke-width="40"/>` +
    [...Array(22)].map((_, i) => { const a = Math.PI * (i / 21), x = -Math.cos(a) * 300, y = -520 - Math.sin(a) * 250; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="20" fill="${i % 2 ? C.marigold : '#E8962E'}" stroke="${OL}" stroke-width="3"/>`; }).join('') +
    [-300, 300].map(x => [...Array(9)].map((_, k) => `<circle cx="${x}" cy="${-500 + k * 56}" r="18" fill="${k % 2 ? C.marigold : '#F4F1EC'}" stroke="${OL}" stroke-width="3"/>`).join('')).join('') + `</g>`;
  for (const x of [0, W]) s += `<path d="M${x},0 Q${x ? x - 200 : 200},500 ${x},${FLOOR - 200}" fill="#E8962E" opacity=".85" stroke="${OL}" stroke-width="4"/><path d="M${x},0 Q${x ? x - 120 : 120},420 ${x},900" fill="${C.marigold}" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M0,40 Q${W / 2},160 ${W},40" fill="none" stroke="#6E6A64" stroke-width="3"/>`;
  for (let i = 1; i < 18; i++) { const x = i * W / 18, y = 40 + Math.sin(i / 18 * Math.PI) * 120; s += `<circle class="twinkle" data-i="${i}" cx="${x}" cy="${y + 8}" r="9" fill="#FFE9A8" stroke="${OL}" stroke-width="2"/>`; }
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#B98A5E"/>`;
  for (let x = 0; x < W; x += 180) s += `<path d="M${x},${FLOOR} L${x - 120},${H}" stroke="#A47648" stroke-width="5"/>`;
  return s;
}
// chairBackSVG / chairFrontSVG (x, y): a banquet chair a bust sits IN (y = the character's waist): back before bust(),
// front (seat + legs) after it
function chairBackSVG(x, y, col = '#C0262D') {
  return `<g transform="translate(${x},${y})"><rect x="-150" y="-330" width="300" height="360" rx="60" fill="${col}" stroke="${OL}" stroke-width="${OW}"/><rect x="-120" y="-300" width="240" height="300" rx="44" fill="none" stroke="${C.gold}" stroke-width="8"/></g>`;
}
function chairFrontSVG(x, y, col = '#C0262D') {
  return `<g transform="translate(${x},${y})"><rect x="-170" y="0" width="340" height="80" rx="24" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-150,80 L-160,260 M150,80 L160,260" stroke="${C.gold}" stroke-width="16" stroke-linecap="round"/></g>`;
}
// roundTableSVG(x, y, w, cloth): a round banquet table with a cloth (white by default) and a flower centrepiece (top at y)
function roundTableSVG(x, y, w = 760, cloth = '#FFFFFF') {
  return `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="${w / 2}" ry="70" fill="${cloth}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${-w / 2},0 L${-w / 2 + 30},260 Q0,300 ${w / 2 - 30},260 L${w / 2},0" fill="${cloth}" stroke="${OL}" stroke-width="${OW}"/><path d="M${-w / 2 + 20},120 Q0,160 ${w / 2 - 20},120" stroke="${C.gold}" stroke-width="10" fill="none"/>` +
    `<rect x="-20" y="-70" width="40" height="60" rx="8" fill="#DFF0F6" stroke="${OL}" stroke-width="3"/>` + [[-30, -90], [0, -110], [30, -90], [-12, -76], [14, -78]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="18" fill="${i % 2 ? '#E26A8A' : C.marigold}" stroke="${OL}" stroke-width="3"/>`).join('') + `</g>`;
}
// bankScreen(balance): a plain, made-up bank app screen for phoneSVG(…, 560, 1000) (no real bank): "Balance" + amount
function bankScreen(balance = '₹8,000') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#F4F6FA"/><path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-330 L-264,-330 Z" fill="#2E4A7A"/>` +
    `<text x="-220" y="-392" font-family="Inter" font-weight="800" font-size="34" fill="#fff">My Bank</text>` +
    `<rect x="-224" y="-280" width="448" height="240" rx="24" fill="#fff" stroke="#D8DEE8" stroke-width="3"/><text x="-190" y="-215" font-family="Inter" font-weight="700" font-size="30" fill="#6B7280">Balance</text>` +
    `<text x="-190" y="-120" font-family="Inter" font-weight="900" font-size="84" fill="${C.text}">${balance}</text>` +
    [0, 1, 2].map(i => `<rect x="-224" y="${0 + i * 110}" width="448" height="90" rx="18" fill="#fff" stroke="#D8DEE8" stroke-width="3"/><rect x="-196" y="${28 + i * 110}" width="${180 - i * 30}" height="16" rx="8" fill="#E6E9EF"/>`).join('');
}
// inviteCardSVG(): a wedding invitation card (maroon with gold border, a kalash), centred on (0,0)
function inviteCardSVG() {
  return `<g transform="rotate(-8)"><rect x="-110" y="-150" width="220" height="300" rx="14" fill="#7A1B2A" stroke="${OL}" stroke-width="${OW}"/><rect x="-94" y="-134" width="188" height="268" rx="10" fill="none" stroke="${C.gold}" stroke-width="5"/>` +
    `<path d="M-30,-30 Q-40,30 0,40 Q40,30 30,-30 Z" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><path d="M-16,-30 Q0,-70 16,-30" fill="#3E8E4A" stroke="${OL}" stroke-width="3"/>` +
    `<text y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.gold}">SHUBH VIVAH</text></g>`;
}

// ===== ₹6,000 ki sherwani (2026-11-24): kids' outfits laid flat, a chest of drawers, an age tag, two houses at night =====
// kidOutfitSVG(kind, c, d): a small kid's outfit laid flat, centred on (0,0), about 180 wide x 230 tall.
// kind: 'sherwani' (long coat, buttons) | 'kurta' (kurta + pajama) | 'bandhgala' (short jacket, high collar) | 'jodhpuri' (jacket + breeches)
function kidOutfitSVG(kind = 'sherwani', c = '#F2E2C4', d = '#D9C39A') {
  const coatH = kind === 'sherwani' ? 200 : (kind === 'kurta' ? 150 : 110);
  let s = '';
  if (kind !== 'sherwani') { // trousers under the top
    const pc = kind === 'kurta' ? '#FFF8EC' : (kind === 'jodhpuri' ? '#E8D3A5' : '#3B3A48');
    s += `<path d="M-50,${coatH - 120} L-58,110 L-8,110 L0,${coatH - 80} L8,110 L58,110 L50,${coatH - 120} Z" fill="${pc}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
    if (kind === 'jodhpuri') s += `<path d="M-50,${coatH - 110} Q-80,${coatH - 70} -56,${coatH - 40} M50,${coatH - 110} Q80,${coatH - 70} 56,${coatH - 40}" fill="none" stroke="${OL}" stroke-width="4"/>`;
  }
  const top = -120, bot = top + coatH;
  s += `<path d="M-34,${top} L-90,${top + 20} L-118,${top + 110} L-90,${top + 118} L-66,${top + 60} L-70,${bot} L70,${bot} L66,${top + 60} L90,${top + 118} L118,${top + 110} L90,${top + 20} L34,${top} Q0,${top + 18} -34,${top} Z" fill="${c}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  s += kind === 'kurta' ? `<path d="M0,${top + 8} V${top + 60}" stroke="${d}" stroke-width="5"/>` : `<path d="M0,${top + 10} V${bot - 6}" stroke="${d}" stroke-width="5"/>`;
  if (kind !== 'kurta') for (let i = 0; i < 4; i++) s += `<circle cx="0" cy="${top + 30 + i * (coatH - 50) / 4}" r="6" fill="${C.gold}" stroke="${OL}" stroke-width="2.5"/>`;
  if (kind === 'bandhgala' || kind === 'sherwani') s += `<rect x="-30" y="${top - 12}" width="60" height="18" rx="6" fill="${d}" stroke="${OL}" stroke-width="3"/>`;
  if (kind === 'sherwani') s += `<path d="M-66,${bot - 30} H66" stroke="${C.gold}" stroke-width="8"/><path d="M-64,${top + 70} Q-40,${top + 90} -20,${top + 70}" stroke="${C.gold}" stroke-width="5" fill="none"/>`;
  return s;
}
// dresserSVG(id): a chest of drawers, 560 wide, standing on (0,0). Open the top drawer with dresserOpen(id, k):
// `${id}-dc` (closed front) and `${id}-do` (the pulled-out drawer with its tray). Put things in it into `${id}-in`
// (tray floor from y -390 to -190, x -240..240).
function dresserSVG(id) {
  const knob = (y, w = 280) => `<rect x="-36" y="${y}" width="72" height="16" rx="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  return `<g id="${id}"><rect x="-280" y="-420" width="560" height="420" rx="14" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-300" y="-446" width="600" height="34" rx="10" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    [-270, -140].map(y => `<rect x="-256" y="${y}" width="512" height="116" rx="10" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>` + knob(y + 50)).join('') +
    `<g id="${id}-dc"><rect x="-256" y="-400" width="512" height="116" rx="10" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>${knob(-350)}</g>` +
    `<g id="${id}-do" opacity="0"><path d="M-246,-404 L246,-404 L300,-180 L-300,-180 Z" fill="#5C4126" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-232,-396 L232,-396 L282,-190 L-282,-190 Z" fill="${C.beige}"/><g id="${id}-in"></g>` +
    `<rect x="-306" y="-190" width="612" height="130" rx="12" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>${knob(-134)}</g></g>`;
}
function dresserOpen(id, k) { op($(id + '-dc'), k > .02 ? 0 : 1); op($(id + '-do'), clamp(k * 3)); tf($(id + '-do'), 0, (1 - E.out(k)) * -90, lerp(.92, 1, E.out(k)), 0, 0, -290); }
// ageTagSVG(text): a small hanging size tag ("Age 4–5"), centred on its string's top (0,0)
function ageTagSVG(text) {
  const w = text.length * 19 + 50;
  return `<path d="M0,0 L0,26" stroke="${OL}" stroke-width="3"/><rect x="${-w / 2}" y="24" width="${w}" height="60" rx="14" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="0" cy="38" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/><text y="72" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.redDark}">${text}</text>`;
}
// nightHousesSVG(id): night sky (moon, stars) over two small houses, left (x 270) and right (x 810), on the ground at
// y 1180; each house's lit window is `${id}-wL` / `${id}-wR` (x 270 / 810, y 900, 120 x 110)
function nightHousesSVG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#1F2A4A"/><rect y="1180" width="${W}" height="${H - 1180}" fill="#2B3524"/>` +
    `<path d="M880,330 a60,60 0 1,0 40,92 a46,46 0 1,1 -40,-92 Z" fill="${C.gold}"/>`;
  [[120, 300], [300, 420], [520, 280], [660, 460], [980, 560], [420, 600], [160, 640], [760, 640]].forEach(([x, y], i) => { s += `<circle class="twinkle" data-i="${i}" cx="${x}" cy="${y}" r="${i % 3 ? 4 : 7}" fill="#FFF6C8"/>`; });
  for (const [x, side, wall, roof] of [[270, 'L', '#E6C9A2', '#A3262A'], [810, 'R', '#D8C1A8', '#7A3E6E']]) {
    s += `<g transform="translate(${x},1180)"><rect x="-200" y="-420" width="400" height="420" fill="${wall}" stroke="${OL}" stroke-width="${OW}"/>` +
      `<path d="M-240,-410 L0,-600 L240,-410 Z" fill="${roof}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
      `<rect x="40" y="-170" width="110" height="170" rx="8" fill="${C.woodDark}" stroke="${OL}" stroke-width="4"/></g>` +
      `<g id="${id}-w${side}"><circle cx="${x}" cy="900" r="120" fill="url(#glow)" opacity=".8"/><rect x="${x - 60}" y="845" width="120" height="110" rx="6" fill="#FFD978" stroke="${OL}" stroke-width="${OW}"/><path d="M${x},845 V955 M${x - 60},900 H${x + 60}" stroke="${OL}" stroke-width="4"/></g>`;
  }
  return s;
}

// ===== Rental dukaan hai? Customer kahan hain? (2026-11-24): presenter studio, day-to-night window, pamphlets, status, app feed =====
// studioBG(id): a bright studio for a presenter talking to the camera: cream wall, a warm beige backdrop panel with gold
// rings (`${id}-ring` turns slowly if you rotate it), a ring light on the left, a plant on the right, a floor
function studioBG(id) {
  return `<rect width="${W}" height="${H}" fill="${C.cream}"/><rect x="120" y="330" width="840" height="${FLOOR - 330}" rx="40" fill="#F3DCC0" stroke="${OL}" stroke-width="${OW}"/>` +
    `<g id="${id}-ring" transform="translate(540,760)" opacity=".5">` + [...Array(18)].map((_, i) => { const a = i * Math.PI / 9; return `<circle cx="${(Math.cos(a) * 300).toFixed(0)}" cy="${(Math.sin(a) * 300).toFixed(0)}" r="26" fill="none" stroke="${C.gold}" stroke-width="5"/>`; }).join('') + `<circle r="360" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/></g>` +
    `<g transform="translate(70,640)"><path d="M0,60 V560" stroke="${OL}" stroke-width="10"/><circle r="70" fill="none" stroke="${OL}" stroke-width="34"/><circle r="70" fill="none" stroke="#FFF8EC" stroke-width="22"/></g>` +
    floorSVG('#B58457') + plantSVG(1010, FLOOR + 40, 1.1);
}
// dayNightWindowSVG(id, x, y, w, h): a window whose sky turns from day to night with dayNight(id, k) (k 0 = noon, 1 = night)
function dayNightWindowSVG(id, x, y, w = 260, h = 220) {
  return `<g transform="translate(${x - w / 2},${y - h / 2})"><clipPath id="${id}-cp"><rect width="${w}" height="${h}" rx="6"/></clipPath>` +
    `<rect id="${id}-sky" width="${w}" height="${h}" rx="6" fill="${C.sky}"/><g clip-path="url(#${id}-cp)"><g id="${id}-sun"><circle r="30" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>` +
    `<g id="${id}-moon"><path d="M0,-28 a28,28 0 1,0 20,48 a22,22 0 1,1 -20,-48 Z" fill="#FFF6C8"/></g></g>` +
    `<rect width="${w}" height="${h}" rx="6" fill="none" stroke="${OL}" stroke-width="${OW}"/><path d="M${w / 2},0 V${h} M0,${h / 2} H${w}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-14" y="${h - 4}" width="${w + 28}" height="16" rx="4" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/></g>`;
}
function dayNight(id, k, w = 260, h = 220) {
  const sky = k < .5 ? `rgb(${Math.round(lerp(207, 242, k * 2))},${Math.round(lerp(230, 160, k * 2))},${Math.round(lerp(238, 110, k * 2))})` : `rgb(${Math.round(lerp(242, 46, k * 2 - 1))},${Math.round(lerp(160, 61, k * 2 - 1))},${Math.round(lerp(110, 99, k * 2 - 1))})`;
  $(id + '-sky').setAttribute('fill', sky);
  tf($(id + '-sun'), lerp(w * .2, w * .85, clamp(k * 1.6)), h * .3 + clamp(k * 1.6) * h * .9, 1);
  tf($(id + '-moon'), lerp(w * .1, w * .4, clamp(k * 2 - 1)), lerp(h * 1.2, h * .32, clamp(k * 2 - 1)), 1);
}
// pamphletSVG(): a small stack of shop flyers ("RENT PE OUTFITS"), centred on (0,0)
function pamphletSVG() {
  return [[-14, 10, -8], [8, 4, 6], [0, 0, -2]].map(([x, y, r]) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-110" y="-150" width="220" height="300" rx="8" fill="#FFF8EC" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="-110" y="-150" width="220" height="70" rx="8" fill="${C.red}" stroke="${OL}" stroke-width="4"/><text y="-104" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.cream}">RENT PE</text>` +
    `<text y="-40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.red}">OUTFITS</text><g transform="translate(0,40) scale(.55)">${kidOutfitSVG('kurta', C.pink, C.pinkDark)}</g></g>`).join('');
}
// statusPhoneSVG(): a phone showing a chat-app "status" ring with a lehenga photo and very few views ("👁 2"), centred on (0,0)
function statusPhoneSVG() {
  return `<rect x="-120" y="-220" width="240" height="440" rx="34" fill="#1E1715" stroke="${OL}" stroke-width="${OW}"/><rect x="-106" y="-206" width="212" height="412" rx="24" fill="#fff"/>` +
    `<text x="0" y="-160" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#655C57">Status</text>` +
    `<circle cx="0" cy="-30" r="80" fill="none" stroke="#25A45A" stroke-width="8" stroke-dasharray="40 10"/><circle cx="0" cy="-30" r="68" fill="${C.cream}"/>` +
    `<g transform="translate(0,-30)">${lehengaHangerSVG('', { c: C.lehenga, d: C.lehengaDark }, .32)}</g>` +
    `<text x="0" y="110" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">👁 2</text>`;
}
// arFeedScreen(id): for phoneSVG(…, 560, 1000): the Anokhi Reet app scrolling through shops and outfits. `${id}-feed`
// scrolls (translate it up); `${id}-q` is a hidden-name header ("? ? ?"), `${id}-real` the real header (show it to reveal)
function arFeedScreen(id) {
  const shops = ['Kiranben Rentals', 'Shital Rentals', 'Bhavesh Rentals', 'Meenaben Rentals', 'Kiranben Rentals', 'Shital Rentals'];
  const cols = [[C.lehenga, C.lehengaDark, '#E8C25E'], [C.pink, C.pinkDark, '#F4B9C8'], [C.emerald, C.emeraldDark, '#A6D3B0'], [C.marigold, '#C77F22', '#F7C548'], ['#7A4FA0', '#5D3A7E', '#B28BD0'], [C.teal, C.tealDark, '#9FD3CE']];
  let f = '';
  shops.forEach((n, i) => {
    const y = -330 + i * 300;
    f += `<g transform="translate(0,${y})"><rect x="-240" y="0" width="480" height="276" rx="22" fill="#fff" stroke="${C.goldTan}" stroke-width="4"/>` +
      `<circle cx="-196" cy="42" r="24" fill="${C.red}" stroke="${OL}" stroke-width="3"/><text x="-160" y="52" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${n}</text>` +
      [0, 1, 2].map(k => { const [c, d, pp] = cols[(i + k) % 6]; return `<g transform="translate(${-150 + k * 150},140)"><rect x="-66" y="-64" width="132" height="150" rx="14" fill="${C.cream}"/>${lehengaHangerSVG('', { c, d, dupatta: pp }, .36)}</g>`; }).join('') + `</g>`;
  });
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/><clipPath id="${id}-cp"><rect x="-264" y="-392" width="528" height="876" rx="0"/></clipPath>` +
    `<g clip-path="url(#${id}-cp)"><g id="${id}-feed">${f}</g></g>` +
    `<g id="${id}-q">${arMysteryHeader()}</g><g id="${id}-real" opacity="0">${arHeader()}</g>`;
}

// ===== Shaadi season ka sabse bada scam (2026-11-24): crime-show kit: alert lights, case file, rubber stamp, crime board,
// evidence tag, interrogation lamp, torch beam =====
// sirenLightsSVG(id): full-frame dark-scene alert lights: a red and a blue beam sweeping from the top corners; move them
// with sirenUpd(id, t) every frame
function sirenLightsSVG(id) {
  const beam = (c) => `<path d="M0,0 L-260,1500 Q0,1600 260,1500 Z" fill="${c}" opacity=".32"/><circle r="70" fill="${c}" opacity=".9"/><circle r="140" fill="${c}" opacity=".25"/>`;
  return `<g id="${id}"><g transform="translate(120,40)"><g id="${id}-r">${beam('#FF2B2B')}</g></g><g transform="translate(960,40)"><g id="${id}-b">${beam('#2B6BFF')}</g></g></g>`;
}
function sirenUpd(id, t) { tf($(id + '-r'), 0, 0, 1, Math.sin(t * 3.2) * 32); tf($(id + '-b'), 0, 0, 1, -Math.sin(t * 3.2 + 1) * 32); op($(id + '-r'), .55 + .45 * Math.max(0, Math.sin(t * 9))); op($(id + '-b'), .55 + .45 * Math.max(0, Math.sin(t * 9 + Math.PI))); }
// caseFileSVG(label): a closed manila case file (600 x 440) centred on (0,0) with a tab and a typed label
function caseFileSVG(label = 'CASE NO. 2026') {
  return `<path d="M-300,-200 L-120,-200 L-90,-236 L60,-236 L90,-200 L300,-200 L300,220 L-300,220 Z" fill="#E2B866" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<rect x="-300" y="-170" width="600" height="390" rx="8" fill="#EDC97A" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-230" y="-130" width="300" height="56" fill="#FFF8EC" stroke="${OL}" stroke-width="3"/><text x="-80" y="-92" text-anchor="middle" font-family="Courier New, monospace" font-weight="900" font-size="30" fill="${C.text}">${label}</text>` +
    [0, 1, 2].map(i => `<path d="M-230,${-20 + i * 50} H${140 - i * 60}" stroke="#B58F48" stroke-width="8" stroke-linecap="round"/>`).join('');
}
// rubberStampSVG(text, col): a slanted rubber-stamp mark (double outline + text) centred on (0,0); col red by default
function rubberStampSVG(text, col = '#D9363E', fs = 64) {
  const w = text.length * fs * .66 + 70, h = fs * 1.6;
  return `<g transform="rotate(-10)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="none" stroke="${col}" stroke-width="10"/><rect x="${-w / 2 + 12}" y="${-h / 2 + 12}" width="${w - 24}" height="${h - 24}" rx="8" fill="none" stroke="${col}" stroke-width="4"/>` +
    `<text y="${fs * .35}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" letter-spacing="4">${text}</text></g>`;
}
// crimeBoardSVG(x, y, w, h): a cork board in a wooden frame (pin cards and red strings on it)
function crimeBoardSVG(x, y, w = 960, h = 860) {
  let s = `<g transform="translate(${x},${y})"><rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="16" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#C69A64" stroke="${OL}" stroke-width="4"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${((i * 97) % w) - w / 2}" cy="${((i * 151) % h) - h / 2}" r="${3 + i % 3}" fill="#A77E4E" opacity=".6"/>`;
  return s + `</g>`;
}
// boardCardSVG(text, fs): a pinned paper card (white, red pin) centred on (0,0)
function boardCardSVG(text, fs = 48, w = 250) {
  return `<g transform="rotate(${(text.length % 5) - 2})"><rect x="${-w / 2 + 6}" y="-60" width="${w}" height="132" fill="#3B2418" opacity=".18"/><rect x="${-w / 2}" y="-66" width="${w}" height="132" fill="#FFF8EC" stroke="${OL}" stroke-width="4"/>` +
    `<text y="${fs * .36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${C.text}">${text}</text><circle cy="-56" r="13" fill="#D9363E" stroke="${OL}" stroke-width="3"/></g>`;
}
// evidenceTagSVG(text): a yellow EVIDENCE tag on a string, hanging from (0,0)
function evidenceTagSVG(text) {
  const w = Math.max(220, text.length * 20 + 40);
  return `<path d="M0,0 L0,30" stroke="${OL}" stroke-width="3"/><rect x="${-w / 2}" y="28" width="${w}" height="92" rx="10" fill="#F7D23A" stroke="${OL}" stroke-width="4"/>` +
    `<text y="62" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="${C.text}" letter-spacing="3">EVIDENCE</text><text y="100" text-anchor="middle" font-family="Inter" font-weight="800" font-size="28" fill="${C.redDark}">${text}</text>`;
}
// hangingLampSVG(id, len): an interrogation lamp hanging from the top (0,0) with a light cone `${id}-cone`; swing `${id}`
function hangingLampSVG(id, len = 420) {
  return `<g id="${id}"><path d="M0,0 V${len}" stroke="${OL}" stroke-width="5"/><path id="${id}-cone" d="M-70,${len + 60} L-420,${len + 900} Q0,${len + 980} 420,${len + 900} L70,${len + 60} Z" fill="#FFF2B0" opacity=".28"/>` +
    `<path d="M-80,${len + 70} Q-70,${len} 0,${len} Q70,${len} 80,${len + 70} Z" fill="#3E4A52" stroke="${OL}" stroke-width="${OW}"/><ellipse cx="0" cy="${len + 72}" rx="40" ry="12" fill="#FFF6C8" stroke="${OL}" stroke-width="3"/></g>`;
}
// torchSVG(): a hand torch pointing right, centred on its grip (0,0); torchBeamSVG(len): its light beam going right
function torchSVG() { return `<rect x="-40" y="-16" width="90" height="32" rx="10" fill="#3E4A52" stroke="${OL}" stroke-width="4"/><path d="M50,-26 L84,-34 L84,34 L50,26 Z" fill="#59656E" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; }
function torchBeamSVG(len = 700) { return `<path d="M84,-30 L${len},-200 Q${len + 60},0 ${len},200 L84,30 Z" fill="#FFF2B0" opacity=".45"/>`; }

// ===== Har shaadi mein nayi sherwani (2026-11-24): comic-book kit, chai tapri, booking calendar =====
// comicPanel(id, x, y, w, h, bg, inner): a comic panel (thick black frame, halftone dots on a coloured ground); `inner`
// (SVG in scene coordinates) is clipped to the panel. Busts can stand with their waist below the panel's bottom edge.
function comicPanel(id, x, y, w, h, bg = '#F7D23A', inner = '', dot = 'rgba(0,0,0,.12)') {
  return `<defs><pattern id="${id}-ht" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="11" cy="11" r="4.2" fill="${dot}"/></pattern>` +
    `<clipPath id="${id}-cp"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>` +
    `<g id="${id}"><rect x="${x + 10}" y="${y + 12}" width="${w}" height="${h}" fill="#1A1A1A" opacity=".35"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}-ht)"/>` +
    `<g clip-path="url(#${id}-cp)">${inner}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#1A1A1A" stroke-width="10"/></g>`;
}
// burstSVG(text, fill, r, fs): a spiky comic burst ("WOW!", "KA-CHING!") centred on (0,0)
function burstSVG(text, fill = '#F7D23A', r = 150, fs = 60, col = '#D9363E') {
  const n = 14; let d = '';
  for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * .66 : r * (1 + (i % 4 === 0 ? .08 : 0)); d += `${i ? 'L' : 'M'}${(Math.cos(a) * rr * 1.25).toFixed(1)},${(Math.sin(a) * rr * .8).toFixed(1)} `; }
  return `<path d="${d}Z" fill="${fill}" stroke="#1A1A1A" stroke-width="7" stroke-linejoin="round"/>` +
    `<text y="${fs * .36}" text-anchor="middle" font-family="Inter" font-weight="900" font-style="italic" font-size="${fs}" fill="${col}" stroke="#1A1A1A" stroke-width="3" paint-order="stroke">${text}</text>`;
}
// chaiTapriBG(id): a roadside chai stall at night: dark sky, string lights, the stall (CHAI board, kettle on a stove,
// glass jars), a bench, a street lamp
function chaiTapriBG(id) {
  return `<rect width="${W}" height="${H}" fill="#1F2A4A"/>` + fairyLightsSVG(320) + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#3A3A44"/><path d="M0,${FLOOR} H${W}" stroke="#2A2A30" stroke-width="10"/>` +
    `<g transform="translate(770,${FLOOR})"><rect x="-260" y="-520" width="520" height="520" fill="#8C5A3A" stroke="${OL}" stroke-width="${OW}"/><rect x="-290" y="-600" width="580" height="90" rx="10" fill="${C.marigold}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text x="0" y="-540" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${C.redDark}" letter-spacing="6">CHAI ☕</text>` +
    `<rect x="-280" y="-300" width="560" height="40" rx="8" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    [-200, -130, -60].map(x => `<rect x="${x}" y="-380" width="56" height="80" rx="10" fill="#DDEFF2" fill-opacity=".8" stroke="${OL}" stroke-width="3"/><rect x="${x + 6}" y="-340" width="44" height="34" rx="6" fill="${C.marigold2}"/>`).join('') +
    `<rect x="60" y="-340" width="140" height="40" rx="6" fill="#3E4A52" stroke="${OL}" stroke-width="4"/><path d="M90,-345 Q90,-420 140,-420 Q190,-420 190,-345 Z" fill="#B9B2A8" stroke="${OL}" stroke-width="4"/><path d="M190,-385 L230,-405" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M120,-440 q-14,-30 4,-60 M150,-440 q14,-30 -4,-60" fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/></g>` +
    `<g transform="translate(110,${FLOOR})"><path d="M0,0 V-760" stroke="#2A2A30" stroke-width="14"/><path d="M0,-760 Q40,-800 90,-770" fill="none" stroke="#2A2A30" stroke-width="12"/><circle cx="96" cy="-740" r="26" fill="#FFE9A8"/><circle cx="96" cy="-740" r="130" fill="url(#glow)" opacity=".8"/></g>`;
}
// bookingCalendarSVG(id, n): a month page (7 x 5 days) where `${id}-t0..n-1` booking ticks can be popped in
function bookingCalendarSVG(id, month = 'BOOKINGS', n = 9, dayList) { // dayList: which dates get ticks (e.g. one a week)
  let s = `<rect x="-300" y="-300" width="600" height="600" rx="24" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><path d="M-300,-276 Q-300,-300 -276,-300 L276,-300 Q300,-300 300,-276 L300,-200 L-300,-200 Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="-232" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.cream}" letter-spacing="4">${month}</text>`;
  const days = dayList || [2, 5, 9, 13, 16, 20, 23, 27, 30, 11, 18, 25];
  for (let i = 0; i < 35; i++) { const x = -255 + (i % 7) * 85, y = -150 + (i / 7 | 0) * 92; s += `<rect x="${x - 34}" y="${y - 34}" width="68" height="68" rx="10" fill="#F6F1EA"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="26" fill="#8A8178">${i + 1 <= 31 ? i + 1 : ''}</text>`; }
  for (let k = 0; k < n; k++) { const i = days[k % days.length] - 1, x = -255 + (i % 7) * 85, y = -150 + (i / 7 | 0) * 92; s += `<g transform="translate(${x},${y})"><g id="${id}-t${k}" opacity="0"><circle r="32" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M-14,0 L-4,11 L15,-11" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></g>`; }
  return s;
}

// ===== Darzi ne kaha: "Kal pakka!" (2026-11-24): countdown clock, tailor's shop front, handwritten board =====
// countdownClockSVG(id, label, r): a big alarm clock (hands `${id}-m` / `${id}-h`, tick them with clockTick-style tf)
// with a red label plate under it ("6 GHANTE BAAKI"); centred on the clock face
function countdownClockSVG(id, label, r = 140) {
  let s = `<g id="${id}"><path d="M${-r * .7},${-r * .78} L${-r * .95},${-r * 1.05} M${r * .7},${-r * .78} L${r * .95},${-r * 1.05}" stroke="${OL}" stroke-width="14" stroke-linecap="round"/>` +
    `<circle cx="${-r * .62}" cy="${-r * .9}" r="${r * .3}" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><circle cx="${r * .62}" cy="${-r * .9}" r="${r * .3}" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<circle r="${r}" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><circle r="${r * .84}" fill="#fff" stroke="${OL}" stroke-width="4"/>`;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += `<path d="M${Math.sin(a) * r * .66},${-Math.cos(a) * r * .66} L${Math.sin(a) * r * .78},${-Math.cos(a) * r * .78}" stroke="${OL}" stroke-width="6"/>`; }
  s += `<path id="${id}-m" d="M0,0 V${-r * .6}" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path id="${id}-h" d="M0,0 V${-r * .38}" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><circle r="10" fill="${C.red}"/>`;
  const w = label.length * 26 + 60;
  return s + `<g id="${id}-lab"><rect x="${-w / 2}" y="${r + 24}" width="${w}" height="76" rx="16" fill="#D9363E" stroke="${OL}" stroke-width="${OW}"/><text id="${id}-t" y="${r + 76}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">${label}</text></g></g>`;
}
// tailorShopFrontSVG(id, name): a small tailor's shop front (full width): sign board, a shutter pulled down
// (`${id}-sh`), steps in front; put a handBoardSVG on the shutter
function tailorShopFrontSVG(id, name = 'RAMESH TAILORS 🧵') {
  let s = `<rect width="${W}" height="${H}" fill="#E8D9C0"/><rect x="90" y="380" width="900" height="${FLOOR - 380}" fill="#C9A77A" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="120" y="400" width="840" height="120" rx="14" fill="${C.teal}" stroke="${OL}" stroke-width="${OW}"/><text x="540" y="482" text-anchor="middle" font-family="Inter" font-weight="900" font-size="60" fill="#fff" letter-spacing="3">${name}</text>` +
    `<g id="${id}-sh"><rect x="150" y="540" width="780" height="${FLOOR - 560}" fill="#A7A39C" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let y = 580; y < FLOOR - 30; y += 40) s += `<path d="M150,${y} H930" stroke="#8C8880" stroke-width="5"/>`;
  s += `<rect x="500" y="${FLOOR - 60}" width="80" height="22" rx="8" fill="#6F6B64" stroke="${OL}" stroke-width="3"/></g>`;
  s += floorSVG('#A49E94') + `<rect x="120" y="${FLOOR - 10}" width="840" height="50" fill="#BDB7AD" stroke="${OL}" stroke-width="4"/><rect x="80" y="${FLOOR + 40}" width="920" height="50" fill="#B0AAA0" stroke="${OL}" stroke-width="4"/>`;
  return s;
}
// handBoardSVG(lines): a handwritten cardboard sign (taped corners), centred on (0,0)
function handBoardSVG(lines = ['Shaadi mein gaye hain.', 'Kal aana. 🙃']) {
  const w = 600, h = 80 + lines.length * 64;
  return `<g transform="rotate(-4)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8" fill="#D9B98A" stroke="${OL}" stroke-width="${OW}"/>` +
    [[-w / 2, -h / 2], [w / 2, -h / 2]].map(([x, y]) => `<rect x="${x - 30}" y="${y - 14}" width="60" height="28" fill="#F4F1EC" opacity=".85" transform="rotate(${x < 0 ? -30 : 30},${x},${y})"/>`).join('') +
    lines.map((l, i) => `<text y="${-h / 2 + 76 + i * 64}" text-anchor="middle" font-family="Comic Sans MS, Segoe Print, cursive" font-weight="700" font-size="46" fill="#2A1A14">${l}</text>`).join('') + `</g>`;
}

// ===== Dulhan ka dress code (2026-11-26): group chat, polaroid, to-do list, mehendi cone =====
// groupChatScreen(title, sub, msgs, y0): for phoneSVG(…, 560, 1000): a chat-app group (header with a group icon) and
// message bubbles stacked from y0. msgs: [{ who, col, lines: [..], me, at, out, fs }] (`at` pops the bubble; `me` = green,
// right-aligned, no name). A typing bubble: { typing: true, at, out }.
function groupChatScreen(title, sub, msgs, y0 = -320) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#EFE7DA"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-360 L-264,-360 Z" fill="${C.tealDark}"/>` +
    `<circle cx="-200" cy="-410" r="32" fill="${C.pink}" stroke="#fff" stroke-width="3"/><text x="-200" y="-398" text-anchor="middle" font-size="34">💍</text>` +
    `<text x="-152" y="-410" font-family="Inter" font-weight="800" font-size="30" fill="#fff">${title}</text><text x="-152" y="-378" font-family="Inter" font-weight="600" font-size="22" fill="#CFE6E0">${sub}</text>`;
  let y = y0;
  msgs.forEach(m => {
    if (m.typing) { s += `<g transform="translate(-150,${y + 30})"><g data-t="${m.at}"${m.out ? ` data-out="${m.out}"` : ''}><rect x="-90" y="-30" width="180" height="60" rx="30" fill="#fff"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="700" font-size="24" fill="#8A8178">typing…</text></g></g>`; y += 80; return; }
    const fs = m.fs || 27, lh = fs * 1.3, h = 24 + (m.who && !m.me ? lh : 0) + m.lines.length * lh, w = 430;
    const x = m.me ? 230 - w : -238;
    s += `<g data-t="${m.at || '-1'}"${m.out ? ` data-out="${m.out}"` : ''}><g transform="translate(0,0)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${m.me ? '#D9F2C9' : '#fff'}" stroke="${m.me ? '#B9D9A6' : '#E6E0D9'}" stroke-width="3"/>`;
    let ty = y + 12 + fs;
    if (m.who && !m.me) { s += `<text x="${x + 18}" y="${ty}" font-family="Inter" font-weight="800" font-size="${fs - 2}" fill="${m.col || C.teal}">${m.who}</text>`; ty += lh; }
    m.lines.forEach(l => { s += `<text x="${x + 18}" y="${ty}" font-family="Inter" font-weight="600" font-size="${fs}" fill="#141110">${l}</text>`; ty += lh; });
    s += `</g></g>`; y += h + 14;
  });
  return s;
}
// polaroidSVG(w, h, caption): a polaroid photo frame centred on (0,0) (a white frame with a thick bottom and a caption);
// put the photo underneath, inside the window x -w/2+24 … w/2-24, y -h/2+24 … h/2-120
function polaroidSVG(w = 860, h = 980, caption = 'Squad complete 💕') {
  const iw = w - 48, ih = h - 144;
  return `<path fill-rule="evenodd" d="M${-w / 2},${-h / 2} H${w / 2} V${h / 2} H${-w / 2} Z M${-iw / 2},${-h / 2 + 24} V${-h / 2 + 24 + ih} H${iw / 2} V${-h / 2 + 24} Z" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="${h / 2 - 44}" text-anchor="middle" font-family="Comic Sans MS, Segoe Print, cursive" font-weight="700" font-size="58" fill="${C.redDark}">${caption}</text>`;
}
// todoListSVG(title, lines): a small paper list with ticks, centred on (0,0)
function todoListSVG(title = 'Shaadi to-do', lines = ['Caterer ✓', 'Mehendi ✓', 'Photographer', 'Dress code…']) {
  return `<g transform="rotate(-6)"><rect x="-130" y="-150" width="260" height="300" rx="10" fill="#FFFDF7" stroke="${OL}" stroke-width="4"/><text x="-110" y="-104" font-family="Inter" font-weight="900" font-size="28" fill="${C.red}">${title}</text>` +
    lines.map((l, i) => `<text x="-110" y="${-56 + i * 52}" font-family="Comic Sans MS, Segoe Print, cursive" font-weight="700" font-size="26" fill="#2A1A14">${l}</text>`).join('') + `</g>`;
}
// mehendiConeSVG(): a mehendi cone, centred on (0,0), tip down-left
function mehendiConeSVG() { return `<g transform="rotate(-35)"><path d="M-16,-70 L16,-70 L4,60 L0,74 L-4,60 Z" fill="#E9DCC0" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-16,-70 L16,-70 L14,-40 L-14,-40 Z" fill="#6B8E3A" stroke="${OL}" stroke-width="3"/></g>`; }

// ===== Dulhe ke 7 dost (2026-11-26): ledger card =====
// ledgerCardSVG(rows, total, w): a comic ledger card centred on (0,0): rows [[label, value, colour]], a rule, then a
// bold total row [label, value, colour] (e.g. PROFIT). Slide it in by moving its group.
function ledgerCardSVG(rows, total, w = 860) {
  const h = 70 + rows.length * 70 + (total ? 90 : 0);
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="24" fill="#FFF8EC" stroke="#1A1A1A" stroke-width="8"/>`;
  let y = -h / 2 + 70;
  rows.forEach(([l, v, c]) => { s += `<text x="${-w / 2 + 40}" y="${y}" font-family="Inter" font-weight="800" font-size="36" fill="${C.text}">${l}</text><text x="${w / 2 - 40}" y="${y}" text-anchor="end" font-family="Inter" font-weight="900" font-size="40" fill="${c || C.text}">${v}</text>`; y += 70; });
  if (total) { s += `<path d="M${-w / 2 + 40},${y - 40} H${w / 2 - 40}" stroke="#1A1A1A" stroke-width="5"/><text x="${-w / 2 + 40}" y="${y + 24}" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">${total[0]}</text><text x="${w / 2 - 40}" y="${y + 24}" text-anchor="end" font-family="Inter" font-weight="900" font-size="48" fill="${total[2] || '#1F7A4D'}">${total[1]}</text>`; }
  return s;
}

// ===== Cousin har shaadi ki photo mein viral (2026-11-26): Instagram-style post frame, photo booth =====
// instaPostSVG(id, x, y, w, inner, likes, handle): a social-media post card with its top-left at (x, y), w wide: a header
// (avatar + handle + ···), a square photo window (`inner` drawn in scene coordinates, clipped to it), then a row of
// heart / comment / share icons and the like count (`${id}-likes`, a <text> you can update). Returns the card's SVG.
function instaPostSVG(id, x, y, w, inner = '', likes = '❤️ 2.4K', handle = 'ishani.styles') {
  const hh = w * .14, ph = w, fh = w * .2, H2 = hh + ph + fh, fs = Math.max(18, w * .045);
  return `<defs><clipPath id="${id}-cp"><rect x="${x}" y="${y + hh}" width="${w}" height="${ph}"/></clipPath></defs><g id="${id}">` +
    `<rect x="${x + 8}" y="${y + 10}" width="${w}" height="${H2}" rx="18" fill="#1A1A1A" opacity=".25"/><rect x="${x}" y="${y}" width="${w}" height="${H2}" rx="18" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="${x + hh * .55}" cy="${y + hh / 2}" r="${hh * .32}" fill="${C.pink}" stroke="#F2A33A" stroke-width="4"/><text x="${x + hh * 1.05}" y="${y + hh / 2 + fs * .36}" font-family="Inter" font-weight="800" font-size="${fs}" fill="${C.text}">${handle}</text>` +
    `<text x="${x + w - 20}" y="${y + hh / 2 + fs * .36}" text-anchor="end" font-family="Inter" font-weight="900" font-size="${fs}" fill="${C.text}">···</text>` +
    `<rect x="${x}" y="${y + hh}" width="${w}" height="${ph}" fill="#F6E3CF"/><g clip-path="url(#${id}-cp)">${inner}</g>` +
    `<text x="${x + 18}" y="${y + hh + ph + fh * .45}" font-size="${fs * 1.2}">🤍 💬 ➤</text>` +
    `<text id="${id}-likes" x="${x + 18}" y="${y + hh + ph + fh * .88}" font-family="Inter" font-weight="900" font-size="${fs * 1.05}" fill="${C.text}">${likes}</text></g>`;
}
// floatHeartsSVG(id, n, x, y): n small hearts at (x, y) (`${id}-h0..`); move them with floatHearts(id, n, t, t0)
function floatHeartsSVG(id, n = 8, x = 540, y = 1200) { return [...Array(n)].map((_, i) => `<g transform="translate(${x},${y})"><g id="${id}-h${i}" opacity="0"><text text-anchor="middle" font-size="${46 + (i % 3) * 14}">${['❤️', '💖', '😍'][i % 3]}</text></g></g>`).join(''); }
function floatHearts(id, n, t, t0) { for (let i = 0; i < n; i++) { const k = (t - t0 - i * .18) / 1.6; const el = $(`${id}-h${i}`); if (!el) continue; const kk = k - Math.floor(Math.max(0, k)); op(el, k > 0 ? 1 - kk : 0); tf(el, Math.sin(i * 2.3 + kk * 6) * 60 + (i - n / 2) * 30, -kk * 520, .8 + kk * .4); } }
// photoBoothBG(id): a wedding photo booth: a floral frame, fairy lights, a "#ShaadiVibes" sign, a ring light
function photoBoothBG(id) {
  return `<rect width="${W}" height="${H}" fill="#F6E3CF"/><rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#C9A77A"/>` + fairyLightsSVG(300) +
    `<rect x="160" y="400" width="760" height="${FLOOR - 400}" rx="30" fill="#FBEFF3" stroke="${C.pink}" stroke-width="14"/>` +
    [...Array(14)].map((_, i) => { const a = i / 13; return `<circle cx="${160 + a * 760}" cy="400" r="${26 + (i % 2) * 8}" fill="${i % 3 ? C.pink : C.marigold}" stroke="${OL}" stroke-width="3"/>`; }).join('') +
    `<g transform="translate(540,480)"><rect x="-190" y="-34" width="380" height="68" rx="34" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Comic Sans MS, Segoe Print, cursive" font-weight="700" font-size="34" fill="${C.pinkDark}">#ShaadiVibes 📸</text></g>` +
    `<g transform="translate(990,700)"><path d="M0,70 V520" stroke="${OL}" stroke-width="10"/><circle r="70" fill="none" stroke="${OL}" stroke-width="34"/><circle r="70" fill="none" stroke="#FFF8EC" stroke-width="22"/></g>`;
}

// ===== Sab pehle se pata hai (2026-11-27): trial room, visit notebook, mood face, SAME stamp, rotation board, Save icon =====
// trialRoomBG(id): two curtained trial cubicles with a mirror strip between, cream wall and floor
function trialRoomBG(id) {
  let s = wallSVG('#F3DCC0', '#EACBA8');
  for (const cx of [270, 810]) {
    s += `<rect x="${cx - 220}" y="330" width="440" height="${FLOOR - 330}" fill="#E8D3B0" stroke="${OL}" stroke-width="${OW}"/>`;
    s += `<rect x="${cx - 236}" y="316" width="472" height="22" rx="10" fill="${C.goldTan}" stroke="${OL}" stroke-width="4"/>`;
    for (const sd of [-1, 1]) { const x0 = cx + sd * 220, x1 = cx + sd * 110; s += `<path d="M${x0},338 L${x1},338 Q${x1 - sd * 20},${(338 + FLOOR) / 2} ${x1 + sd * 10},${FLOOR} L${x0},${FLOOR} Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` + [1, 2].map(k => `<path d="M${lerp(x0, x1, k / 3)},344 V${FLOOR - 8}" stroke="${C.redDark}" stroke-width="5" opacity=".6"/>`).join(''); }
  }
  s += `<g transform="translate(540,760)"><rect x="-40" y="-260" width="80" height="520" rx="30" fill="${C.goldTan}" stroke="${OL}" stroke-width="${OW}"/><rect x="-26" y="-244" width="52" height="488" rx="20" fill="${C.sky}"/></g>`;
  return s + floorSVG('#A47648');
}
// notebookVisitsSVG(id, rows): open notebook "Customer kab gaya?" with columns Visit 1-4; X marks `${id}-x${r}-${c}` start hidden
function notebookVisitsSVG(id, rows = 6, marks = []) {
  let s = `<g id="${id}"><rect x="-380" y="-300" width="760" height="600" rx="18" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}"/><path d="M0,-300 V300" stroke="#C9B9A0" stroke-width="4"/>`;
  s += `<text x="-350" y="-236" font-family="Inter" font-weight="900" font-size="40" fill="${C.red}">Customer kab gaya?</text>`;
  for (let c = 0; c < 4; c++) s += `<text x="${-230 + c * 165}" y="-160" text-anchor="middle" font-family="Inter" font-weight="800" font-size="28" fill="#3B2418">Visit ${c + 1}</text>`;
  for (let r = 0; r < rows; r++) { const y = -110 + r * 64; s += `<path d="M-350,${y + 28} H350" stroke="#E2D6C2" stroke-width="3"/><circle cx="-330" cy="${y}" r="8" fill="#9C928A"/>`; for (let c = 0; c < 4; c++) s += `<path d="M${-238 + c * 165},${y} h16" stroke="#C9B9A0" stroke-width="4"/>`; }
  marks.forEach(([r, c]) => { const x = -230 + c * 165, y = -110 + r * 64; s += `<g id="${id}-x${r}-${c}" opacity="0"><path d="M${x - 18},${y - 18} L${x + 18},${y + 18} M${x + 18},${y - 18} L${x - 18},${y + 18}" stroke="${C.red}" stroke-width="9" stroke-linecap="round"/></g>`; });
  return s + `</g>`;
}
// moodFaceSVG(kind): a round face, 'happy' | 'okay' | 'bored', r 70
function moodFaceSVG(kind = 'happy') {
  const col = { happy: '#F7C548', okay: '#F2D58A', bored: '#E2D6C2' }[kind];
  const mouth = { happy: 'M-30,14 Q0,44 30,14', okay: 'M-26,22 H26', bored: 'M-26,28 Q0,14 26,28' }[kind];
  const eyes = kind === 'bored' ? `<path d="M-34,-12 h22 M12,-12 h22" stroke="${OL}" stroke-width="7" stroke-linecap="round"/>` : `<circle cx="-24" cy="-12" r="8" fill="${OL}"/><circle cx="24" cy="-12" r="8" fill="${OL}"/>`;
  return `<circle r="70" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>${eyes}<path d="${mouth}" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round"/>`;
}
// rotationBoardSVG(id, rows): a cork board listing [label, colour] per week; row groups `${id}-r${i}`
function rotationBoardSVG(id, rows) {
  let s = `<g id="${id}"><rect x="-330" y="-260" width="660" height="${rows.length * 110 + 120}" rx="20" fill="#C9A36B" stroke="${OL}" stroke-width="${OW}"/><rect x="-310" y="-240" width="620" height="${rows.length * 110 + 80}" rx="12" fill="#D9B98A"/>`;
  rows.forEach(([lbl, col], i) => { const y = -170 + i * 110; s += `<g id="${id}-r${i}"><rect x="-280" y="${y - 40}" width="560" height="84" rx="14" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-268" y="${y - 28}" width="60" height="60" rx="10" fill="${col}" stroke="${OL}" stroke-width="3"/><text x="-190" y="${y + 12}" font-family="Inter" font-weight="800" font-size="34" fill="#141110">Hafta ${i + 1}: ${lbl}</text><circle cx="0" cy="${y - 46}" r="9" fill="${C.red}" stroke="${OL}" stroke-width="3"/></g>`; });
  return s + `</g>`;
}
// saveIconSVG(): Instagram-style save bookmark in a white circle, centred on (0,0)
function saveIconSVG() {
  return `<circle r="70" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><path d="M-26,-38 H26 V40 L0,20 L-26,40 Z" fill="${C.red}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
}

// ===== App walkthrough kit (Meena Rentals walkthrough, 2026-11-27): bokeh ground, cream app cards, app widgets =====
// bokehBG(id): dark maroon-brown ground with soft gold bokeh circles (`${id}-b<i>` drift with bokehUpd)
const BOKEH = [[140, 300, 90], [920, 420, 120], [300, 1500, 140], [860, 1350, 80], [560, 200, 60], [120, 980, 70], [980, 900, 100], [640, 1700, 110]];
function bokehBG(id) {
  return `<rect width="${W}" height="${H}" fill="#2E0F0B"/><rect width="${W}" height="${H}" fill="url(#mar)" opacity=".55"/>` +
    BOKEH.map(([x, y, r], i) => `<circle id="${id}-b${i}" cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" opacity="${.35 + (i % 3) * .15}"/>`).join('');
}
function bokehUpd(id, t) { BOKEH.forEach(([x, y], i) => tf($(`${id}-b${i}`), Math.sin(t * .3 + i) * 18, Math.cos(t * .25 + i * 2) * 14, 1)); }
// uiCard(w, h): a cream app card centred on (0,0) with a soft maroon-tinted shadow
function uiCard(w, h, fill = C.cream) { return `<rect x="${-w / 2 + 8}" y="${-h / 2 + 16}" width="${w}" height="${h}" rx="34" fill="#1A0402" opacity=".35"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="34" fill="${fill}" stroke="#E8D3A5" stroke-width="3"/>`; }
// outfitTile(c, d, s): a small outfit photo tile (lehenga on a cream square), centred, side s
function outfitTile(c, d, s = 150) { return `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><g transform="translate(0,${-s * .12}) scale(${s / 520})">${lehengaHangerSVG('', { c, d, dupatta: C.goldTan })}</g>`; }
// sizeChips(id, sizes): pill chips in a row centred on (0,0); chip `${id}-<size>` has a dark fill rect `${id}-<size>-on` (opacity 0/1)
function sizeChips(id, sizes = ['S', 'M', 'L']) {
  return sizes.map((z, i) => { const x = (i - (sizes.length - 1) / 2) * 120; return `<g transform="translate(${x},0)"><rect x="-48" y="-32" width="96" height="64" rx="32" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/><rect id="${id}-${z}-on" x="-48" y="-32" width="96" height="64" rx="32" fill="#141110" opacity="0"/><text id="${id}-${z}-t" y="11" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#141110">${z}</text></g>`; }).join('');
}
function chipOn(id, z, on) { op($(`${id}-${z}-on`), on ? 1 : 0); $(`${id}-${z}-t`).setAttribute('fill', on ? '#fff' : '#141110'); }
// availCal(id, booked, days): a month grid (7 columns); booked days greyed; day cells `${id}-d<n>`
function availCal(id, booked = [], days = 28) {
  return [...Array(days)].map((_, i) => { const d = i + 1, x = -195 + (i % 7) * 65, y = ((i / 7) | 0) * 64, b = booked.includes(d); return `<g transform="translate(${x},${y})"><rect id="${id}-d${d}" x="-28" y="-28" width="56" height="56" rx="14" fill="${b ? '#D8D2CA' : '#E3F3EA'}" stroke="${b ? '#C9C2B8' : '#1F7A4D'}" stroke-width="2"/><text y="9" text-anchor="middle" font-family="Inter" font-weight="700" font-size="24" fill="${b ? '#9C928A' : '#1F7A4D'}" ${b ? 'text-decoration="line-through"' : ''}>${d}</text></g>`; }).join('');
}
// rangeSlider(id, w): a two-knob slider track centred on (0,0); move knobs with rangeSet(id, w, a, b) (0..1)
function rangeSlider(id, w = 440) { return `<rect x="${-w / 2}" y="-8" width="${w}" height="16" rx="8" fill="#E6E0D9"/><rect id="${id}-fill" x="0" y="-8" width="0" height="16" rx="8" fill="url(#mar)"/><circle id="${id}-a" r="26" fill="#fff" stroke="${C.red}" stroke-width="6"/><circle id="${id}-b" r="26" fill="#fff" stroke="${C.red}" stroke-width="6"/>`; }
function rangeSet(id, w, a, b) { const xa = -w / 2 + a * w, xb = -w / 2 + b * w; $(`${id}-a`).setAttribute('cx', xa); $(`${id}-b`).setAttribute('cx', xb); $(`${id}-fill`).setAttribute('x', xa); $(`${id}-fill`).setAttribute('width', Math.max(0, xb - xa)); }
// doorstepSVG(): a front door with a doormat and a delivery box with a lehenga peeking out, centred on (0,0)
function doorstepSVG() {
  return `<rect x="-170" y="-330" width="340" height="560" rx="10" fill="${C.wall}" stroke="${OL}" stroke-width="${OW}"/><rect x="-120" y="-290" width="240" height="500" rx="8" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-90" y="-250" width="180" height="180" rx="8" fill="none" stroke="${C.woodDark}" stroke-width="5"/><circle cx="80" cy="-20" r="10" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M-160,240 L160,240 L190,290 L-190,290 Z" fill="${C.red}" stroke="${OL}" stroke-width="4"/>` +
    `<g transform="translate(120,180)"><path d="M-90,-60 L90,-60 L100,70 L-100,70 Z" fill="#C9A36B" stroke="${OL}" stroke-width="${OW}"/><path d="M-90,-60 L-60,-100 L60,-100 L90,-60" fill="#D9B98A" stroke="${OL}" stroke-width="4"/><path d="M-40,-60 Q0,-130 40,-60" fill="${C.lehenga}" stroke="${OL}" stroke-width="4"/><rect x="-60" y="-10" width="120" height="40" rx="8" fill="#fff" stroke="${OL}" stroke-width="3"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="${C.red}">Anokhi Reet</text></g>`;
}

// ===== Repeat wala ladka (2026-11-27) =====
// a peach wedding stage: marigold toran on top, a red-and-gold arch with marigold strings, a red carpet
// o: wall, low, x, w, top; arch (arch colour), flowers ([c1, c2] side flower strings), carpet, floor, lights (y of fairy lights instead of the toran)
function archStageBG(id, o = {}) {
  const wall = o.wall || '#F9D9C2', ax = o.x || 540, aw = o.w || 330, top = o.top || 380;
  let s = `<rect width="${W}" height="${H}" fill="${wall}"/><rect y="${FLOOR - 260}" width="${W}" height="260" fill="${o.low || '#F4C9AE'}"/>`;
  s += `<g transform="translate(${ax},${FLOOR})"><path d="M${-aw},0 V${-(FLOOR - top) + aw * .9} Q${-aw},${-(FLOOR - top) - aw * .05} 0,${-(FLOOR - top)} Q${aw},${-(FLOOR - top) - aw * .05} ${aw},${-(FLOOR - top) + aw * .9} V0" fill="none" stroke="${OL}" stroke-width="64"/>` +
    `<path d="M${-aw},0 V${-(FLOOR - top) + aw * .9} Q${-aw},${-(FLOOR - top) - aw * .05} 0,${-(FLOOR - top)} Q${aw},${-(FLOOR - top) - aw * .05} ${aw},${-(FLOOR - top) + aw * .9} V0" fill="none" stroke="${o.arch || '#B3202A'}" stroke-width="54"/>` +
    `<path d="M${-aw},0 V${-(FLOOR - top) + aw * .9} Q${-aw},${-(FLOOR - top) - aw * .05} 0,${-(FLOOR - top)} Q${aw},${-(FLOOR - top) - aw * .05} ${aw},${-(FLOOR - top) + aw * .9} V0" fill="none" stroke="${C.gold}" stroke-width="10" stroke-dasharray="26 18"/>`;
  for (const x of [-aw + 60, aw - 60]) for (let k = 0; k < 11; k++) s += `<circle cx="${x}" cy="${-(FLOOR - top) + 170 + k * 52}" r="${k % 3 === 2 ? 12 : 17}" fill="${o.flowers ? o.flowers[k % 2] : (k % 2 ? C.marigold : '#E8962E')}" stroke="${OL}" stroke-width="3"/>`;
  s += `</g>`;
  s += o.lights ? fairyLightsSVG(o.lights) + fairyLightsSVG(o.lights + 110) : toranSVG(W, 0) + `<g transform="translate(0,70)">${toranSVG(W, 0)}</g>`;
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${o.floor || '#E8B48F'}"/><path d="M${ax - 230},${FLOOR} L${ax + 230},${FLOOR} L${ax + 420},${H} L${ax - 420},${H} Z" fill="${o.carpet || '#B3202A'}" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M${ax - 200},${FLOOR} L${ax - 380},${H} M${ax + 200},${FLOOR} L${ax + 380},${H}" stroke="${C.gold}" stroke-width="8"/>`;
  return s;
}
// a photographer's camera (DSLR), held at the face
function cameraSVG() {
  return `<rect x="-70" y="-44" width="140" height="92" rx="16" fill="#2E2E33" stroke="${OL}" stroke-width="4"/><rect x="-46" y="-62" width="44" height="22" rx="6" fill="#2E2E33" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="8" cy="4" r="34" fill="#4A4A52" stroke="${OL}" stroke-width="4"/><circle cx="8" cy="4" r="20" fill="#7FA6C9" stroke="${OL}" stroke-width="3"/><circle cx="14" cy="-2" r="6" fill="#fff" opacity=".8"/><rect x="40" y="-36" width="18" height="10" rx="3" fill="#F8D36A"/>`;
}
// scissors (open/close with o = 0…1)
function scissorsSVG(id) {
  const blade = sd => `<g id="${id}-${sd > 0 ? 'a' : 'b'}"><path d="M0,0 L130,${-8 * sd} L134,${6 * sd} L0,${12 * sd} Z" fill="#D8DEE4" stroke="${OL}" stroke-width="4"/><ellipse cx="-46" cy="${22 * sd}" rx="30" ry="20" fill="none" stroke="#D9363E" stroke-width="12"/><ellipse cx="-46" cy="${22 * sd}" rx="30" ry="20" fill="none" stroke="${OL}" stroke-width="3" opacity=".6"/></g>`;
  return blade(1) + blade(-1) + `<circle r="7" fill="${OL}"/>`;
}
function scissorsSnip(id, t, f = 4) { const a = (Math.sin(t * f * Math.PI * 2) * .5 + .5) * 16; tf($(id + '-a'), 0, 0, 1, -a); tf($(id + '-b'), 0, 0, 1, a); }
// an Instagram-style comment box that types a word, then the Post button lights up
function commentBoxSVG(id, w = 720) {
  return `<rect x="${-w / 2 + 8}" y="-38" width="${w}" height="96" rx="48" fill="#1A1A1A" opacity=".25"/><rect x="${-w / 2}" y="-48" width="${w}" height="96" rx="48" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
    `<circle cx="${-w / 2 + 52}" cy="0" r="30" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><text x="${-w / 2 + 52}" y="12" text-anchor="middle" font-size="32">😎</text>` +
    `<text id="${id}-ph" x="${-w / 2 + 100}" y="13" font-family="Inter" font-weight="700" font-size="36" fill="#9A9288">Add a comment…</text>` +
    `<text id="${id}-tx" x="${-w / 2 + 100}" y="14" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}"></text><rect id="${id}-cur" x="0" y="-24" width="4" height="46" fill="${C.text}"/>` +
    `<text id="${id}-post" x="${w / 2 - 40}" y="12" text-anchor="end" font-family="Inter" font-weight="900" font-size="36" fill="#9DC4F0">Post</text>`;
}
function commentType(id, t, t0, word, w = 720, cps = 6) {
  const n = clamp(Math.floor((t - t0) * cps), 0, word.length), txt = word.slice(0, n), el = $(id + '-tx');
  el.textContent = txt; op($(id + '-ph'), n ? 0 : 1);
  const tw = n ? el.getBBox().width : 0; $(id + '-cur').setAttribute('x', -w / 2 + 104 + tw); op($(id + '-cur'), t > t0 - 1 && Math.floor(t * 2.4) % 2 ? 1 : 0);
  $(id + '-post').setAttribute('fill', n === word.length ? '#1877F2' : '#9DC4F0');
}

// ===== Lehenga almirah (2026-11-28): thought cloud, labelled money jar =====
// thoughtCloudSVG(w, h): a puffy white thought cloud centred on (0,0) with two small tail puffs at bottom-left
function thoughtCloudSVG(w = 760, h = 300) {
  const n = 9, rx = w / 2, ry = h / 2;
  let puffs = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; puffs += `<circle cx="${(Math.cos(a) * rx * .82).toFixed(0)}" cy="${(Math.sin(a) * ry * .78).toFixed(0)}" r="${(Math.min(rx, ry) * .55).toFixed(0)}"/>`; }
  return `<g fill="#fff" stroke="${OL}" stroke-width="${OW}">${puffs}</g><g fill="#fff">${puffs.replace(/r="(\d+)"/g, (m, r) => `r="${r - 5}"`)}<ellipse rx="${rx * .86}" ry="${ry * .8}"/></g>` +
    `<circle cx="${-rx * .55}" cy="${ry + 40}" r="26" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><circle cx="${-rx * .7}" cy="${ry + 90}" r="15" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>`;
}
// labelJarSVG(id, label, col, n): a money jar with a label strip; n coins `${id}-k<i>` inside (show with jarFill)
function labelJarSVG(id, label, col = C.goldTan, n = 6) {
  return `<g id="${id}">${coinJarSVG(id + 'j', n, '')}<g transform="translate(0,40)"><rect x="-120" y="-34" width="240" height="68" rx="12" fill="${col}" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">${label}</text></g></g>`;
}

// ===== Mummy ki sarees (2026-11-28) =====
// a room door seen from inside (hinge on the left); doorOpen(id, k) swings it open (k 0…1) to show the dark hallway
function roomDoorSVG(id, x, y, w = 260, h = 620) {
  return `<g transform="translate(${x},${y})"><rect x="-14" y="${-h - 14}" width="${w + 28}" height="${h + 14}" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><rect x="0" y="${-h}" width="${w}" height="${h}" fill="#4A3424"/>` +
    `<g id="${id}"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="34" y="${-h + 40}" width="${w - 68}" height="${h * .36}" rx="8" fill="none" stroke="${C.woodDark}" stroke-width="6"/>` +
    `<rect x="34" y="${-h * .5}" width="${w - 68}" height="${h * .36}" rx="8" fill="none" stroke="${C.woodDark}" stroke-width="6"/><circle cx="${w - 36}" cy="${-h * .48}" r="14" fill="${C.gold}" stroke="${OL}" stroke-width="4"/></g></g>`;
}
function doorOpen(id, k) { tf($(id), 0, 0, lerp(1, .18, E.io(clamp(k))), 0, 0, 0, 1); }
// an old pressure cooker (the "sab bech do" pile)
function pressureCookerSVG() {
  return `<path d="M-90,-10 Q-96,80 -70,96 L70,96 Q96,80 90,-10 Z" fill="#C9CED4" stroke="${OL}" stroke-width="${OW}"/><rect x="-100" y="-34" width="200" height="34" rx="12" fill="#AEB5BD" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-14" y="-74" width="28" height="42" rx="8" fill="#2E2E33" stroke="${OL}" stroke-width="4"/><rect x="96" y="-30" width="130" height="26" rx="12" fill="#2E2E33" stroke="${OL}" stroke-width="4"/><path d="M-60,40 Q-40,30 -20,42" fill="none" stroke="#8D949C" stroke-width="5"/>`;
}
// a tied bundle of old newspapers
function newspaperBundleSVG() {
  return [0, 1, 2, 3].map(i => `<rect x="-110" y="${-i * 26}" width="220" height="30" rx="4" fill="${i % 2 ? '#EDE6D6' : '#F7F2E6'}" stroke="${OL}" stroke-width="4"/><path d="M-90,${-i * 26 + 12} H60" stroke="#B7AE9C" stroke-width="4"/>`).join('') +
    `<path d="M-20,-84 V30 M-40,-84 Q-20,-110 0,-84" fill="none" stroke="#B5532E" stroke-width="7"/>`;
}
// ===== Dukaan ka secret (2026-11-28): sepia flashback, tearing board, AC showroom, Gujarat map, chalkboard =====
// SEPIA_DEF: put once in a scene's svg, then wrap the scene in <g filter="url(#sepia)"> for a flashback look
const SEPIA_DEF = `<filter id="sepia"><feColorMatrix type="matrix" values="0.36 0.70 0.18 0 0.04  0.32 0.64 0.16 0 0.03  0.25 0.50 0.12 0 0.01  0 0 0 1 0"/></filter>`;
// tearBoardSVG(id, lines): a cardboard sign with handwritten lines; halves `${id}-L` / `${id}-R` can fly apart (tear)
function tearBoardSVG(id, lines = ['DUKAAN', 'BECHNI HAI']) {
  const body = `<rect x="-260" y="-150" width="520" height="300" rx="10" fill="#D9B98A" stroke="${OL}" stroke-width="${OW}"/>` +
    lines.map((l, i) => `<text y="${-30 + i * 86}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="72" fill="${C.redDark}" font-style="italic">${l}</text>`).join('');
  const zig = 'L-14,-110 L12,-60 L-10,-10 L14,40 L-12,90 L10,160';
  return `<clipPath id="${id}-cl"><path d="M-300,-170 L0,-170 ${zig} L0,170 L-300,170 Z"/></clipPath><clipPath id="${id}-cr"><path d="M300,-170 L0,-170 ${zig} L0,170 L300,170 Z"/></clipPath>` +
    `<g id="${id}-L"><g clip-path="url(#${id}-cl)">${body}</g></g><g id="${id}-R"><g clip-path="url(#${id}-cr)">${body}</g></g>`;
}
// showroomBG(id): a shiny AC showroom front: glass windows with mannequins, "AC SHOWROOM" sign, spotlights, footpath
function showroomBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="${C.sky}"/><rect x="40" y="300" width="1000" height="${FLOOR - 300}" fill="#E8E5EA" stroke="${OL}" stroke-width="${OW}"/>`;
  s += `<g transform="translate(540,390)"><rect x="-380" y="-60" width="760" height="120" rx="14" fill="#1E2A44" stroke="${OL}" stroke-width="${OW}"/><text y="22" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="${C.gold}" letter-spacing="6">AC SHOWROOM</text></g>`;
  for (const x of [110, 580]) s += `<rect x="${x}" y="500" width="390" height="${FLOOR - 540}" rx="8" fill="#CFE6EE" stroke="${OL}" stroke-width="${OW}"/><path d="M${x + 30},520 L${x + 120},${FLOOR - 60}" stroke="#fff" stroke-width="16" opacity=".6"/>`;
  [[200, C.pink], [400, C.emerald], [680, C.lehenga], [880, C.marigold]].forEach(([x, c]) => { s += `<g transform="translate(${x},760)"><circle cy="-120" r="34" fill="#F4EFE3" stroke="${OL}" stroke-width="4"/>${skirtSVG({ c, d: OL, b: C.gold, w: 120, h: 280 }, 0, -40, .9)}<rect x="-40" y="-90" width="80" height="60" rx="12" fill="${c}" stroke="${OL}" stroke-width="4"/></g>`; });
  [[180, 470], [540, 470], [900, 470]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="10" fill="${C.gold}"/><path d="M${x},${y} L${x - 70},${y + 220} L${x + 70},${y + 220} Z" fill="${C.gold}" opacity=".12"/>`; });
  return s + `<rect x="0" y="${FLOOR}" width="${W}" height="90" fill="#CFC6B8" stroke="${OL}" stroke-width="4"/><rect x="0" y="${FLOOR + 90}" width="${W}" height="${H - FLOOR - 90}" fill="#6E6A64"/>`;
}
// gujaratMapSVG(id, cities): a simple stylised Gujarat outline with city dots and names [[name, x, y], ...] (centred on 0,0)
function gujaratMapSVG(id, cities = []) {
  const shape = 'M-330,-260 L-120,-330 L80,-300 L240,-330 L330,-200 L300,-40 L330,120 L250,300 L120,360 L60,250 L-20,200 L-70,90 L-200,70 L-340,0 L-380,-120 Z M-420,10 L-300,60 L-210,140 L-280,200 L-400,150 Z';
  return `<g id="${id}"><path d="${shape}" fill="#F4EDE1" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round" fill-rule="nonzero"/>` +
    `<text x="40" y="-200" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#C9AE6A" letter-spacing="8">GUJARAT</text>` +
    cities.map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#7A6E62"/><text x="${x + 18}" y="${y + 9}" font-family="Inter" font-weight="800" font-size="28" fill="#3B2418">${n}</text>`).join('') + `</g>`;
}
// chalkboardSVG(w, h): a wooden-framed green chalkboard centred on (0,0) (write on it with .chalk html or SVG text)
function chalkboardSVG(w = 820, h = 560) {
  return `<rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="14" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="#2F4F3E" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M${-w / 2 + 40},${h / 2 - 40} q120,-30 240,0" stroke="#F4EFE3" stroke-width="6" opacity=".15" fill="none"/><rect x="${-w / 2 + 60}" y="${h / 2 + 4}" width="90" height="14" rx="5" fill="#F4EFE3"/>`;
}

// ===== Jay bhai, new version (2026-11-28) =====
// stage curtains: red velvet drapes on both sides with gold tie-backs and a pelmet with a gold fringe (put over any set)
function stageCurtainsSVG(col = '#9E1B24', dark = '#6E1018') {
  const side = sd => { const x0 = sd < 0 ? 0 : W, x1 = x0 - sd * 250; return `<path d="M${x0},120 L${x1},120 Q${x1 + sd * 40},520 ${x0 - sd * 110},700 Q${x0 - sd * 160},1000 ${x0 - sd * 120},${FLOOR + 20} L${x0},${FLOOR + 20} Z" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    [60, 120, 180].map(d => `<path d="M${x0 - sd * d},140 Q${x0 - sd * (d - 30)},600 ${x0 - sd * (d * .5)},${FLOOR}" fill="none" stroke="${dark}" stroke-width="8" opacity=".7"/>`).join('') +
    `<path d="M${x0 - sd * 175},690 q${sd * 20},-26 ${sd * 50},-6 q${-sd * 10},36 ${-sd * 50},6 z" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`; };
  let s = side(-1) + side(1) + `<rect x="0" y="80" width="${W}" height="90" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let i = 0; i < 27; i++) s += `<path d="M${i * 40},170 l20,30 l20,-30" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  return s;
}

// ===== Almari itni khaali (2026-11-29) =====
// notepadSVG(id): a small spiral notepad with scribbled lines `${id}-l0..4` (reveal them one by one) and a "₹ ???" sum
function notepadSVG(id) {
  let s = `<rect x="-90" y="-120" width="180" height="240" rx="12" fill="#FFF8DC" stroke="${OL}" stroke-width="4"/>`;
  for (let i = 0; i < 6; i++) s += `<circle cx="${-70 + i * 28}" cy="-120" r="8" fill="none" stroke="#6E6A64" stroke-width="4"/>`;
  for (let i = 0; i < 5; i++) s += `<path id="${id}-l${i}" d="M-66,${-80 + i * 34} q30,-10 60,0 t${50 + (i * 17) % 40},0" fill="none" stroke="#3A5BA0" stroke-width="5" stroke-linecap="round"/>`;
  return s + `<path d="M-66,94 H66" stroke="${OL}" stroke-width="4"/>`;
}
// almirahOutfitsInside(id): fill an almirahSVG's `-inside` with 13 outfits: 6 lehengas on the rod, 4 folded sarees and
// 3 chaniya cholis on the shelf; each is `${id}-o0..12` so they can leave one by one (op to 0)
function almirahOutfitsInside(id) {
  const leh = [[C.lehenga, C.lehengaDark], [C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C9821E'], ['#7A4FA0', '#5D3A7E'], [C.teal, C.tealDark]];
  let s = leh.map(([c, d], i) => `<g id="${id}-o${i}"><g transform="translate(${-125 + i * 50},${-360 + (i % 2) * 14})">${lehengaHangerSVG('', { c, d, dupatta: '#FFF0F5' }, .26)}</g></g>`).join('');
  s += `<rect x="-150" y="-190" width="300" height="14" fill="${C.woodLight}" stroke="${OL}" stroke-width="3"/>`;
  s += [0, 1, 2, 3].map(i => `<g id="${id}-o${6 + i}"><g transform="translate(-80,${-150 + i * 30})">${foldedClothSVG(...CLOTH_COLS[i % CLOTH_COLS.length], 120)}</g></g>`).join('');
  s += [0, 1, 2].map(i => `<g id="${id}-o${10 + i}"><g transform="translate(70,${-150 + i * 40})">${foldedClothSVG(...[[C.red, C.redDark], ['#F2C14E', '#D9A52E'], ['#2F7F7A', '#22605C']][i], 120)}<circle cx="0" cy="0" r="6" fill="${C.gold}"/></g></g>`).join('');
  return s;
}

// ===== Same lehenga (2026-11-29) =====
// buntingSVG(y, n): a festive string of triangle flags across the top of a room
function buntingSVG(y = 260, n = 14) {
  const cols = [C.marigold, C.pink, C.teal, '#F7C548', C.red, '#7A4FA0'];
  let s = `<path d="M0,${y} Q${W / 2},${y + 90} ${W},${y}" fill="none" stroke="${OL}" stroke-width="4"/>`;
  for (let i = 0; i < n; i++) { const x = (i + .5) * W / n, yy = y + Math.sin((i + .5) / n * Math.PI) * 45; s += `<path d="M${x - 28},${yy} L${x + 28},${yy} L${x},${yy + 56} Z" fill="${cols[i % cols.length]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`; }
  return s;
}
// flashbackFrameSVG(): a soft cream vignette with rounded inner edges for "pichle saal…" memories (put last in svg)
function flashbackFrameSVG(col = '#F6E7CF') {
  return `<defs><radialGradient id="fbv" cx="50%" cy="45%" r="70%"><stop offset=".62" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}" stop-opacity=".95"/></radialGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#fbv)"/><rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="60" fill="none" stroke="#E2CDA8" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round"/>`;
}

// ===== Dulha main tha (2026-11-29) =====
// blueDotsBG(id, col): a full-screen comic background (bright blue with halftone dots)
function blueDotsBG(id, col = '#2F8FE0') {
  return `<defs><pattern id="${id}-bd" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="13" cy="13" r="5" fill="rgba(255,255,255,.22)"/></pattern></defs>` +
    `<rect width="${W}" height="${H}" fill="${col}"/><rect width="${W}" height="${H}" fill="url(#${id}-bd)"/>`;
}
// searchBarSVG(id, w) + searchType(id, t, t0, text): a phone search bar (🔍) that types a query
function searchBarSVG(id, w = 760) {
  return `<rect x="${-w / 2}" y="-50" width="${w}" height="100" rx="50" fill="#fff" stroke="#1A1A1A" stroke-width="7"/><text x="${-w / 2 + 34}" y="16" font-size="44">🔍</text>` +
    `<text id="${id}-tx" x="${-w / 2 + 100}" y="14" font-family="Inter" font-weight="800" font-size="38" fill="${C.text}"></text><rect id="${id}-cur" x="0" y="-26" width="4" height="50" fill="${C.text}"/>`;
}
function searchType(id, t, t0, text, w = 760, cps = 14) {
  const n = clamp(Math.floor((t - t0) * cps), 0, text.length), el = $(id + '-tx'); el.textContent = text.slice(0, n);
  $(id + '-cur').setAttribute('x', -w / 2 + 104 + (n ? el.getBBox().width : 0)); op($(id + '-cur'), Math.floor(t * 2.4) % 2 ? 1 : 0);
}
// emptyHangerSVG(): a bare clothes hanger on a hook
function emptyHangerSVG() {
  return `<circle cx="0" cy="-70" r="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><path d="M0,-62 q0,22 -14,22 M-14,-40 q14,-6 14,4 L120,40 L-120,40 L0,-36" fill="none" stroke="#8A6A3A" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`;
}
// CAPS_COMIC: put in each scene's html for comic captions (black text in a white box with a hard shadow, red key words)
const CAPS_COMIC = `<style>#cap{-webkit-text-stroke:0;color:#1A1A1A;background:#fff;border:6px solid #1A1A1A;border-radius:14px;padding:8px 14px;box-shadow:9px 9px 0 #1A1A1A;font-size:54px;box-sizing:border-box}#cap:empty{display:none}#cap .w{color:#1A1A1A}#cap .w.dim{color:#A39C94}#cap .w.g{color:#D9363E}#cap .w.g.dim{color:#E8A3A3}</style>`;

// ===== Pre-wedding shoot (2026-11-30) =====
// receiptSVG(id, rows, total, len): a long paper bill hanging from (0,0) downward; `${id}-roll` is clipped by
// `${id}-clip` (set its height with receiptUnroll(id, k) to unroll it, k 0…1)
function receiptSVG(id, rows = [], total = '', len = 900, w = 300) {
  let s = `<defs><clipPath id="${id}-clip"><rect id="${id}-cr" x="${-w / 2 - 10}" y="0" width="${w + 20}" height="0"/></clipPath></defs><g clip-path="url(#${id}-clip)"><g id="${id}-roll">`;
  s += `<path d="M${-w / 2},0 H${w / 2} V${len} ` + [...Array(10)].map((_, i) => `L${w / 2 - (i + .5) * w / 10},${len + (i % 2 ? 0 : 16)}`).join(' ') + ` L${-w / 2},${len} Z" fill="#FFFDF5" stroke="${OL}" stroke-width="4"/>`;
  rows.forEach((r, i) => { s += `<path d="M${-w / 2 + 24},${60 + i * 56} H${w / 2 - 90}" stroke="#B7AE9C" stroke-width="8" stroke-linecap="round"/><text x="${w / 2 - 24}" y="${68 + i * 56}" text-anchor="end" font-family="Inter" font-weight="800" font-size="24" fill="#655C57">${r}</text>`; });
  if (total) s += `<path d="M${-w / 2 + 20},${len - 90} H${w / 2 - 20}" stroke="${OL}" stroke-width="4" stroke-dasharray="10 8"/><text y="${len - 36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#D9363E">${total}</text>`;
  return s + `</g></g><rect x="${-w / 2 - 14}" y="-14" width="${w + 28}" height="22" rx="8" fill="#D8CDBE" stroke="${OL}" stroke-width="4"/>`;
}
function receiptUnroll(id, k, len = 900) { const el = $(id + '-cr'); if (el) el.setAttribute('height', (k * (len + 30)).toFixed(1)); }
// moodBoardScreen(looks): a phone screen (for phoneSVG 560x1000) with a "Shoot looks ✨" mood board: 2x2 pinned cards
// (`moodcard-0..3` ids are for data-t pops when wrapped by the caller) — looks = [[label, svgInner], …]
function moodBoardScreen(looks, ats = []) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FFF7F2"/><text y="-400" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Shoot looks ✨</text>`;
  looks.forEach(([label, inner], i) => {
    const x = -125 + (i % 2) * 250, y = -200 + (i / 2 | 0) * 400;
    s += `<g transform="translate(${x},${y})"><g data-t="${ats[i] || '-1'}" data-k="pop"><rect x="-110" y="-150" width="220" height="320" rx="18" fill="#fff" stroke="#E6D6CF" stroke-width="4"/>` +
      `<circle cx="0" cy="-150" r="12" fill="#D9363E"/><g transform="translate(0,-10)">${inner}</g><text y="150" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="${C.text}">${label}</text></g></g>`;
  });
  return s;
}
// piggyBankSVG(): a pink piggy bank (savings → honeymoon fund)
function piggyBankSVG() {
  return `<ellipse cx="0" cy="0" rx="150" ry="110" fill="#F4A0B8" stroke="${OL}" stroke-width="${OW}"/><circle cx="130" cy="-10" r="44" fill="#F4A0B8" stroke="${OL}" stroke-width="${OW}"/><ellipse cx="160" cy="0" rx="20" ry="16" fill="#E3839F" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="120" cy="-34" r="7" fill="${OL}"/><path d="M80,-90 L100,-130 L120,-84 Z" fill="#E3839F" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><rect x="-40" y="-118" width="80" height="14" rx="7" fill="${OL}"/>` +
    [-90, -30, 40, 90].map(x => `<rect x="${x - 16}" y="90" width="32" height="44" rx="10" fill="#E3839F" stroke="${OL}" stroke-width="4"/>`).join('') + `<path d="M-150,-10 q-40,-30 -30,10 q10,30 -20,30" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`;
}

// ===== Photo se gayab ladka (2026-11-30) =====
// viewfinderSVG(w, h): a camera viewfinder over the whole frame: white corner brackets, a centre cross and "● REC"
function viewfinderSVG(x = 90, y = 400, w = 900, h = 860) {
  const c = (cx, cy, sx, sy) => `<path d="M${cx},${cy + sy * 70} V${cy} H${cx + sx * 70}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
  return `<g opacity=".95">${c(x, y, 1, 1)}${c(x + w, y, -1, 1)}${c(x, y + h, 1, -1)}${c(x + w, y + h, -1, -1)}` +
    `<path d="M${x + w / 2 - 24},${y + h / 2} h48 M${x + w / 2},${y + h / 2 - 24} v48" stroke="#fff" stroke-width="5"/>` +
    `<circle cx="${x + 40}" cy="${y + 44}" r="12" fill="#E53935"/><text x="${x + 62}" y="${y + 56}" font-family="Inter" font-weight="900" font-size="32" fill="#fff">REC</text></g>`;
}
// albumCoverSVG(w, h, title): an album cover frame (maroon border with a gold inner line and a title plate); put the
// photo behind it (centred on 0,0)
function albumCoverSVG(w = 860, h = 900, title = 'Our Wedding ✨') {
  return `<path fill-rule="evenodd" d="M${-w / 2},${-h / 2} H${w / 2} V${h / 2} H${-w / 2} Z M${-w / 2 + 50},${-h / 2 + 50} V${h / 2 - 150} H${w / 2 - 50} V${-h / 2 + 50} Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 + 34}" y="${-h / 2 + 34}" width="${w - 68}" height="${h - 168}" fill="none" stroke="${C.gold}" stroke-width="8"/>` +
    `<text y="${h / 2 - 62}" text-anchor="middle" font-family="Arya, serif" font-weight="700" font-size="64" fill="${C.gold}">${title}</text>` +
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => `<circle cx="${sx * (w / 2 - 25)}" cy="${sy * (h / 2 - 25)}" r="12" fill="${C.gold}"/>`).join('');
}

// ===== Dulhan ki behen ka 7-din ka schedule (2026-11-30) =====
// weekPlannerSVG(id, days, w): a wall planner with one tile per day (DIN 1…n); each tile's function label and emoji
// are `${id}-d<i>` (pop them in with data-t, or set opacity) — days = [[label, emoji, colour], …]
function weekPlannerSVG(id, days, w = 760, ats = []) {
  const cols = 4, tw = (w - 60) / cols, th = 150, rows = Math.ceil(days.length / cols), h = 120 + rows * (th + 16);
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${-w / 2},${-h / 2 + 22} Q${-w / 2},${-h / 2} ${-w / 2 + 22},${-h / 2} H${w / 2 - 22} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 22} V${-h / 2 + 90} H${-w / 2} Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="${-h / 2 + 62}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.cream}" letter-spacing="3">DIDI KI SHAADI 💍</text>` +
    [-1, 1].map(sd => `<circle cx="${sd * w / 3}" cy="${-h / 2 - 6}" r="12" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('');
  days.forEach(([label, emo, col], i) => {
    const r = i / cols | 0, c = i % cols, n = r === rows - 1 ? days.length - r * cols : cols, x = -((n - 1) * (tw + 12)) / 2 + c * (tw + 12), y = -h / 2 + 110 + r * (th + 16) + th / 2;
    s += `<g transform="translate(${x},${y})"><rect x="${-tw / 2}" y="${-th / 2}" width="${tw}" height="${th}" rx="14" fill="#F6F1EA" stroke="#E2D6C8" stroke-width="3"/>` +
      `<text y="${-th / 2 + 34}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#8A8178">DIN ${i + 1}</text>` +
      `<g id="${id}-d${i}" data-t="${ats[i] || '-1'}" data-k="pop"><circle r="${tw * .42}" cy="14" fill="none" stroke="${col}" stroke-width="6" opacity=".9"/><text y="24" text-anchor="middle" font-size="40">${emo}</text>` +
      `<text y="${th / 2 - 14}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${label.length > 8 ? 19 : 22}" fill="${C.text}">${label}</text></g></g>`;
  });
  return s;
}
// loopCycleSVG(id, labels, r): three steps on a circle joined by arrows (`${id}-s0..2` for pops, `${id}-spin` to rotate the arrows)
function loopCycleSVG(id, labels, r = 230, ats = []) {
  let s = `<g id="${id}-spin">` + [0, 1, 2].map(i => { const a0 = -90 + i * 120 + 24, a1 = a0 + 72, p = a => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r];
    const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x0.toFixed(0)},${y0.toFixed(0)} A${r},${r} 0 0,1 ${x1.toFixed(0)},${y1.toFixed(0)}" fill="none" stroke="${C.gold}" stroke-width="16" stroke-linecap="round"/>` +
      `<path transform="translate(${x1.toFixed(0)},${y1.toFixed(0)}) rotate(${a1 + 90})" d="M-22,-16 L14,0 L-22,16 Z" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`; }).join('') + `</g>`;
  labels.forEach(([txt, emo], i) => { const a = (-90 + i * 120) * Math.PI / 180, x = Math.cos(a) * r, y = Math.sin(a) * r;
    s += `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)})"><g id="${id}-s${i}" data-t="${ats[i] || '-1'}" data-k="pop"><circle r="96" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><text y="-6" text-anchor="middle" font-size="58">${emo}</text>` +
      `<text y="52" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">${txt}</text></g></g>`; });
  return s;
}

// ===== Har story mein wahi outfit (2026-11-30) =====
// storyFrameSVG(id, handle, n, i, bg, inner, w, h): an Instagram-style story card centred on (0,0): n progress bars
// (the i-th `${id}-pb` fills with storyProgress), a profile circle and @handle, the picture area (`inner`, clipped),
// and a "Send message" reply bar. No real app logo.
function storyFrameSVG(id, handle, n, i, bg, inner = '', w = 640, h = 1080) {
  const x0 = -w / 2, y0 = -h / 2, bw = (w - 40 - (n - 1) * 8) / n;
  let s = `<defs><clipPath id="${id}-cp"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="34"/></clipPath></defs>` +
    `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w}" height="${h}" rx="34" fill="#1A1A1A" opacity=".25"/>` +
    `<g clip-path="url(#${id}-cp)"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${bg}"/>${inner}` +
    `<rect x="${x0}" y="${y0}" width="${w}" height="150" fill="url(#${id}-sh)"/></g>` +
    `<defs><linearGradient id="${id}-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>`;
  for (let k = 0; k < n; k++) s += `<rect x="${x0 + 20 + k * (bw + 8)}" y="${y0 + 20}" width="${bw}" height="8" rx="4" fill="#fff" opacity="${k < i ? 1 : .45}"/>`;
  s += `<rect id="${id}-pb" x="${x0 + 20 + i * (bw + 8)}" y="${y0 + 20}" width="0" height="8" rx="4" fill="#fff"/>`;
  s += `<circle cx="${x0 + 56}" cy="${y0 + 74}" r="26" fill="#F4A0B8" stroke="#fff" stroke-width="4"/><text x="${x0 + 96}" y="${y0 + 84}" font-family="Inter" font-weight="800" font-size="30" fill="#fff">@${handle}</text>`;
  s += `<rect x="${x0 + 24}" y="${y0 + h - 96}" width="${w - 130}" height="70" rx="35" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><text x="${x0 + 56}" y="${y0 + h - 50}" font-family="Inter" font-weight="600" font-size="26" fill="#fff">Send message</text>` +
    `<text x="${x0 + w - 72}" y="${y0 + h - 46}" font-size="40">💬</text>`;
  return `<g>${s}</g>`;
}
function storyProgress(id, k, n, w = 640) { const bw = (w - 40 - (n - 1) * 8) / n, el = $(id + '-pb'); if (el) el.setAttribute('width', (clamp(k) * bw).toFixed(1)); }
// storyRingSVG(x, y, r, inner): a story-ring profile circle (orange-pink ring) with something inside (clipped)
function storyRingSVG(id, x, y, r, inner = '', bg = '#FFE3EC') {
  return `<defs><linearGradient id="${id}-rg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F7C548"/><stop offset=".5" stop-color="#F06A9A"/><stop offset="1" stop-color="#7A4FA0"/></linearGradient>` +
    `<clipPath id="${id}-c"><circle cx="${x}" cy="${y}" r="${r - 10}"/></clipPath></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}-rg)"/><circle cx="${x}" cy="${y}" r="${r - 6}" fill="#fff"/>` +
    `<g clip-path="url(#${id}-c)"><circle cx="${x}" cy="${y}" r="${r - 10}" fill="${bg}"/><g transform="translate(${x},${y})">${inner}</g></g>`;
}

// ===== Blazer bhai (2026-12-01) =====
// officeBG(id): an office: grey-blue walls, window blinds, desks with monitors, a coffee machine, a plant
function officeBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#E3E8EE"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#D3DAE2"/>`;
  s += `<g transform="translate(760,260)"><rect x="-200" y="0" width="400" height="300" fill="#BFE0F0" stroke="${OL}" stroke-width="${OW}"/>` + [...Array(9)].map((_, i) => `<path d="M-200,${18 + i * 32} H200" stroke="#E8EEF4" stroke-width="14"/>`).join('') + `</g>`;
  s += `<g transform="translate(150,${FLOOR})"><rect x="-70" y="-300" width="140" height="300" rx="10" fill="#4A4F57" stroke="${OL}" stroke-width="${OW}"/><rect x="-46" y="-270" width="92" height="70" rx="6" fill="#2E3238"/><circle cx="0" cy="-235" r="16" fill="#F7C548"/>` +
    `<rect x="-30" y="-150" width="60" height="70" rx="6" fill="#2E3238"/><rect x="-16" y="-110" width="32" height="36" rx="4" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="0" y="-330" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#4A4F57">COFFEE ☕</text></g>`;
  for (const x of [470, 900]) s += `<g transform="translate(${x},${FLOOR - 120})"><rect x="-80" y="-120" width="160" height="104" rx="8" fill="#2E3238" stroke="${OL}" stroke-width="4"/><rect x="-70" y="-110" width="140" height="84" rx="4" fill="#8FD3E8"/><rect x="-8" y="-16" width="16" height="22" fill="#2E3238"/>` +
    `<rect x="-200" y="6" width="400" height="26" rx="6" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/><rect x="-180" y="32" width="18" height="${120 + 40}" fill="${C.woodDark}"/><rect x="162" y="32" width="18" height="${160}" fill="${C.woodDark}"/></g>`;
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#9AA3AD"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 160},${FLOOR} L${i * 160 - 120},${H}" stroke="#8C95A0" stroke-width="5"/>`).join('');
}
// diyaSVG(): a lit clay diya (put several along the floor for Diwali)
function diyaSVG() {
  return `<path d="M-40,0 Q0,34 40,0 Z" fill="#C8642E" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-40,0 H40" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M0,-6 Q-12,-26 0,-46 Q12,-26 0,-6 Z" fill="#F7C548" stroke="#E8822E" stroke-width="3"/><circle cy="-18" r="18" fill="#FFE29A" opacity=".45"/>`;
}

// ===== Sangeet ka matching drama (2026-12-01) =====
// sangeetStageBG(id): a night stage: a deep purple backdrop, marigold strings, spotlight beams (`${id}-b0..2` sway them
// with stageSway), a raised wooden stage and a row of guests' heads in the front
function sangeetStageBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#2A1640"/><circle cx="540" cy="560" r="520" fill="#4B2A6E" opacity=".7"/>` + toranSVG(W, 0) + fairyLightsSVG(300);
  [[200, '#F7C548'], [540, '#F49AB8'], [880, '#8FD3E8']].forEach(([x, c], i) => { s += `<g transform="translate(${x},140)"><path id="${id}-b${i}" d="M-20,0 L20,0 L180,1000 L-180,1000 Z" fill="${c}" opacity=".18"/></g>`; });
  s += `<rect y="${FLOOR - 20}" width="${W}" height="70" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/><rect y="${FLOOR + 50}" width="${W}" height="${H - FLOOR - 50}" fill="#1C1030"/>`;
  return s;
}
function stageSway(id, t) { for (let i = 0; i < 3; i++) tf($(`${id}-b${i}`), 0, 0, 1, Math.sin(t * .9 + i * 2) * 14); }
// guestsRowSVG(y, n): a row of guests' heads (back view) at the bottom edge, for audiences
function guestsRowSVG(y = 1500, n = 7) {
  const hair = ['#1E140F', '#3A2A22', '#2A1A14', '#5A5550'], tops = ['#C0262D', '#2F7F7A', '#F2C14E', '#7A4FA0', '#E8822E', '#3E6FB5', '#F06A9A'];
  return [...Array(n)].map((_, i) => { const x = (i + .5) * W / n + (i % 2 ? 10 : -10); return `<g transform="translate(${x},${y + (i % 2) * 24})"><path d="M-90,160 Q-90,40 0,40 Q90,40 90,160 Z" fill="${tops[i % tops.length]}" stroke="${OL}" stroke-width="4"/><circle cy="-10" r="62" fill="${hair[i % hair.length]}" stroke="${OL}" stroke-width="4"/></g>`; }).join('');
}
// appStepsSVG(steps, ats, w): a checklist card of app steps [[emoji, label], …], each row pops in with a tick
function appStepsSVG(steps, ats = [], w = 520) {
  const h = 60 + steps.length * 92;
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="#fff" stroke="${OL}" stroke-width="5"/>`;
  steps.forEach(([e, l], i) => { const y = -h / 2 + 76 + i * 92;
    s += `<g data-t="${ats[i] || '-1'}" data-k="pop"><circle cx="${-w / 2 + 56}" cy="${y}" r="30" fill="#FFF2DF" stroke="${OL}" stroke-width="3"/><text x="${-w / 2 + 56}" y="${y + 13}" text-anchor="middle" font-size="34">${e}</text>` +
      `<text x="${-w / 2 + 106}" y="${y + 13}" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${l}</text>` +
      `<circle cx="${w / 2 - 46}" cy="${y}" r="24" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M${w / 2 - 58},${y} l8,9 l16,-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`; });
  return s;
}

// ===== Season mein dukaan full (2026-12-01) =====
// shopDoorSVG(id, x, y, w, h): a glass shop door with an "OPEN" sign and a bell (`${id}-bell` to swing it), bottom at y
function shopDoorSVG(id, x, y, w = 240, h = 560) {
  return `<g transform="translate(${x},${y})"><rect x="${-w / 2 - 14}" y="${-h - 14}" width="${w + 28}" height="${h + 14}" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#CFE6EE" opacity=".85" stroke="${OL}" stroke-width="4"/><path d="M${-w / 2 + 30},${-h + 40} l60,-20 M${-w / 2 + 30},${-h + 90} l100,-34" stroke="#fff" stroke-width="10" opacity=".6"/>` +
    `<rect x="-60" y="${-h * .62}" width="120" height="50" rx="8" fill="${C.red}" stroke="${OL}" stroke-width="3"/><text y="${-h * .62 + 34}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">OPEN</text>` +
    `<rect x="${w / 2 - 40}" y="${-h * .5}" width="14" height="70" rx="6" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>` +
    `<g transform="translate(${-w / 2 + 20},${-h - 14})"><g id="${id}-bell"><path d="M0,0 V18" stroke="${OL}" stroke-width="3"/><path d="M-16,46 Q-16,18 0,18 Q16,18 16,46 Z" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><circle cy="50" r="5" fill="${OL}"/></g></g></g>`;
}
// outfitPileSVG(id, n): a heap of folded lehengas on a counter, items `${id}-i0..n-1` (pop them in one by one); bottom at 0
function outfitPileSVG(id, n = 10) {
  const cols = [[C.red, C.redDark], [C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C9821E'], ['#7A4FA0', '#5D3A7E'], [C.teal, C.tealDark], ['#F2C14E', '#D9A52E']];
  return [...Array(n)].map((_, k) => { const [c, d] = cols[k % cols.length]; return `<g id="${id}-i${k}" transform="translate(${((k * 37) % 9 - 4) * 10},${-k * 30}) rotate(${((k * 53) % 11 - 5) * 2})">${foldedClothSVG(c, d, 200)}</g>`; }).join('');
}

// ===== Bhaiya ki shaadi, mera budget sirf ₹3,000 (2026-12-01) =====
// walletSVG(id): an open, empty brown wallet centred on (0,0) (about 220 wide); a moth `${id}-moth` sits inside: fly it
// out with walletMoth(id, t, t0)
function walletSVG(id) {
  return `<g id="${id}"><path d="M-110,-20 L-100,-70 L100,-70 L110,-20 Z" fill="#6B4226" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<rect x="-96" y="-62" width="192" height="40" rx="6" fill="#2A1A10"/>` +
    `<g id="${id}-moth" transform="translate(0,-50)"><ellipse rx="8" ry="16" fill="#8A7F74" stroke="${OL}" stroke-width="2"/><path d="M0,-6 Q-30,-30 -26,6 Q-14,10 0,2 Q14,10 26,6 Q30,-30 0,-6 Z" fill="#B7AE9C" stroke="${OL}" stroke-width="2.5"/></g>` +
    `<rect x="-110" y="-24" width="220" height="110" rx="12" fill="#8A5A36" stroke="${OL}" stroke-width="5"/><path d="M-110,10 H110" stroke="#6B4226" stroke-width="4"/>` +
    `<rect x="60" y="-4" width="56" height="34" rx="10" fill="#6B4226" stroke="${OL}" stroke-width="4"/><circle cx="96" cy="13" r="6" fill="${C.gold}" stroke="${OL}" stroke-width="2"/></g>`;
}
function walletMoth(id, t, t0) {
  const k = clamp((t - t0) / 1.6), m = $(id + '-moth'); if (!m) return;
  const flap = 1 - Math.abs(Math.sin(t * 22)) * .6;
  m.setAttribute('transform', `translate(${(Math.sin(k * 7) * 40 * k).toFixed(1)},${(-50 - k * 260).toFixed(1)}) scale(${flap.toFixed(2)},1)`);
  op(m, k >= 1 ? 0 : 1);
}
// budgetMeterSVG(id, w, label): a horizontal budget bar (label on the left above it); fill it with budgetMeter(id, k, text)
function budgetMeterSVG(id, w = 520, label = 'Budget') {
  return `<g id="${id}"><text x="${-w / 2}" y="-34" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${label}</text>` +
    `<rect x="${-w / 2}" y="-20" width="${w}" height="44" rx="22" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
    `<rect id="${id}-f" x="${-w / 2 + 6}" y="-14" width="0" height="32" rx="16" fill="${C.emerald}"/>` +
    `<text id="${id}-t" x="${w / 2}" y="-34" text-anchor="end" font-family="Inter" font-weight="900" font-size="34" fill="${C.emerald}"></text></g>`;
}
function budgetMeter(id, k, text = '', w = 520) {
  const f = $(id + '-f'), t = $(id + '-t'); if (!f) return;
  f.setAttribute('width', ((w - 12) * clamp(k)).toFixed(1)); t.textContent = k > 0 ? text : '';
}
// functionBG(kind, id): a function backdrop in its colour: 'haldi' (yellow, marigolds), 'mehendi' (green, leaves),
// 'sangeet' (purple, stage lights), 'shaadi' (wedding red, mandap arch). Floor at FLOOR.
function functionBG(kind, id = 'fb') {
  const P = { haldi: ['#F7D23A', '#F2B92E', '#E8962E'], mehendi: ['#9BC46A', '#6F9E45', '#4E7A2E'], sangeet: ['#5B3A8C', '#45296E', '#2F1A50'], shaadi: ['#C0262D', '#9E1D24', '#6E1418'] }[kind];
  let s = `<rect width="${W}" height="${H}" fill="${P[0]}"/><circle cx="540" cy="620" r="480" fill="#fff" opacity=".18"/>`;
  if (kind === 'haldi' || kind === 'shaadi') s += [...Array(12)].map((_, i) => `<path d="M${40 + i * 92},0 V${200 + (i % 2) * 60}" stroke="${C.marigold}" stroke-width="22" stroke-dasharray="20 6" stroke-linecap="round"/>`).join('');
  if (kind === 'mehendi') s += [...Array(9)].map((_, i) => `<g transform="translate(${70 + i * 118},${150 + (i % 2) * 70}) rotate(${i * 40})"><path d="M0,-36 Q26,0 0,36 Q-26,0 0,-36 Z" fill="${P[2]}" stroke="${OL}" stroke-width="3"/></g>`).join('');
  if (kind === 'sangeet') s += [[200, '#F7C548'], [540, '#F49AB8'], [880, '#8FD3E8']].map(([x, c]) => `<path d="M${x - 20},120 L${x + 20},120 L${x + 180},${FLOOR} L${x - 180},${FLOOR} Z" fill="${c}" opacity=".22"/>`).join('') + fairyLightsSVG(300);
  if (kind === 'shaadi') s += `<path d="M180,${FLOOR} V${FLOOR - 560} Q180,${FLOOR - 820} 540,${FLOOR - 840} Q900,${FLOOR - 820} 900,${FLOOR - 560} V${FLOOR}" fill="none" stroke="${C.gold}" stroke-width="34"/>`;
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${P[1]}"/><rect y="${FLOOR}" width="${W}" height="16" fill="${P[2]}"/>`;
}

// ===== Photographer ne mera lehenga pehchaan liya (2026-12-01) =====
// dslrBackSVG(id, photos, w): the back of a DSLR held out to camera (body w wide, centred on (0,0)) with a big screen;
// photos = [inner SVG, …] drawn in a 400×300 frame centred on (0,0), each as `${id}-p${i}` (hidden); show one with
// dslrShow(id, n, i) (a quick slide-in). A counter "i / n" sits under the screen.
function dslrBackSVG(id, photos = [], w = 620) {
  const h = w * .66, sw = w * .7, sh = h * .72;
  let s = `<g id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="40" fill="#2E2E33" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w * .2}" y="${-h / 2 - 50}" width="${w * .4}" height="64" rx="14" fill="#2E2E33" stroke="${OL}" stroke-width="${OW}"/><circle cx="${w * .36}" cy="${-h / 2 - 10}" r="22" fill="#C0262D" stroke="${OL}" stroke-width="4"/>` +
    `<defs><clipPath id="${id}-cl"><rect x="${-sw / 2 - w * .06}" y="${-sh / 2}" width="${sw}" height="${sh}" rx="12"/></clipPath></defs>` +
    `<rect x="${-sw / 2 - w * .06}" y="${-sh / 2}" width="${sw}" height="${sh}" rx="12" fill="#111"/><g clip-path="url(#${id}-cl)"><g transform="translate(${-w * .06},0) scale(${(sw / 400).toFixed(3)})">` +
    photos.map((ph, i) => `<g id="${id}-p${i}" opacity="0">${ph}</g>`).join('') + `</g></g>` +
    `<rect x="${-sw / 2 - w * .06}" y="${-sh / 2}" width="${sw}" height="${sh}" rx="12" fill="none" stroke="#555" stroke-width="6"/>` +
    [0, 1, 2].map(k => `<circle cx="${w * .4}" cy="${-h * .2 + k * h * .2}" r="18" fill="#4A4A52" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<text id="${id}-n" x="${-w * .06}" y="${sh / 2 + 44}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#ddd"></text></g>`;
  return s;
}
function dslrShow(id, n, i, k = 1) {
  for (let j = 0; j < n; j++) { const el = $(`${id}-p${j}`); if (!el) continue; op(el, j === i ? 1 : 0); if (j === i) tf(el, (1 - E.out(clamp(k))) * 300, 0, 1); }
  const t = $(id + '-n'); if (t) t.textContent = i >= 0 ? `${i + 1} / ${n}` : '';
}

// ===== Bhaiya ki girlfriend ne mera lehenga pehna tha (2026-12-01) =====
// heartBurstSVG(id, n): n small hearts around (0,0), hidden; heartBurst(id, n, t, t0) pops them outward in a ring
// and fades them (a hug, a "aww" moment)
function heartBurstSVG(id, n = 8) {
  return [...Array(n)].map((_, i) => `<g id="${id}-h${i}" opacity="0"><path d="M0,10 C-26,-8 -18,-30 0,-18 C18,-30 26,-8 0,10 Z" fill="${i % 2 ? '#F06A9A' : C.red}" stroke="${OL}" stroke-width="3"/></g>`).join('');
}
function heartBurst(id, n, t, t0) {
  for (let i = 0; i < n; i++) {
    const el = $(`${id}-h${i}`); if (!el) continue; const k = clamp((t - t0 - i * .05) / 1.1), a = i / n * Math.PI * 2 - Math.PI / 2;
    op(el, k > 0 && k < 1 ? 1 - k * k : 0); tf(el, Math.cos(a) * 160 * E.out(k), Math.sin(a) * 130 * E.out(k) - 40 * k, .7 + .6 * E.back(Math.min(1, k * 2)));
  }
}
// bookingHistoryScreen(rows, hi, at): a phone screen (528×968, like arMysteryHeader screens) listing bookings:
// rows = [[title, when]]; row `hi` gets a gold highlight that pops at `at`
function bookingHistoryScreen(rows, hi = 0, at = '-1') {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
    `<text x="-220" y="-330" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">Bookings 🔔</text>`;
  rows.forEach(([title, when], i) => {
    const y = -250 + i * 150;
    s += `<g transform="translate(0,${y})">` + (i === hi ? `<g data-t="${at}" data-k="pop"><rect x="-236" y="-12" width="472" height="132" rx="22" fill="${C.gold}" stroke="${OL}" stroke-width="5"/></g>` : '') +
      `<rect x="-224" y="0" width="448" height="108" rx="18" fill="#fff" stroke="#E6D6CF" stroke-width="4"/><circle cx="-170" cy="54" r="34" fill="#F4B9C8"/><text x="-170" y="66" text-anchor="middle" font-size="34">👗</text>` +
      `<text x="-116" y="46" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">${title}</text><text x="-116" y="84" font-family="Inter" font-weight="700" font-size="24" fill="#8A7F74">${when}</text>` +
      `<text x="196" y="66" text-anchor="end" font-family="Inter" font-weight="900" font-size="28" fill="${C.emerald}">✓</text></g>`;
  });
  return s;
}

// ===== Mehendi artist ne poochha (2026-12-01) =====
// mehendiSetBG(id): a mehendi function: yellow-green wall with marigold strings and green leaf garlands, a low
// floor seating (a white gaddi with bolster cushions and coloured square cushions) on a green-yellow floor; people sit
// at y ≈ FLOOR - 40 (seated looks)
function mehendiSetBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#F6E27A"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#E9D25E"/><circle cx="540" cy="700" r="460" fill="#fff" opacity=".22"/>`;
  s += [...Array(10)].map((_, i) => `<path d="M${60 + i * 107},0 V${230 + (i % 3) * 60}" stroke="${i % 2 ? C.marigold : '#E8962E'}" stroke-width="22" stroke-dasharray="20 6" stroke-linecap="round"/>`).join('');
  s += `<path d="M0,120 Q270,230 540,130 Q810,230 1080,120" fill="none" stroke="#4E7A2E" stroke-width="10"/>` +
    [...Array(12)].map((_, i) => { const x = 45 + i * 90, y = 130 + Math.sin(i / 11 * Math.PI * 2) * 30 + 40; return `<g transform="translate(${x},${y}) rotate(${i * 30})"><path d="M0,-26 Q18,0 0,26 Q-18,0 0,-26 Z" fill="#6F9E45" stroke="${OL}" stroke-width="3"/></g>`; }).join('');
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#9BC46A"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 150},${FLOOR + 40} l150,${H - FLOOR}" stroke="#86B058" stroke-width="18"/>`).join('');
  s += `<rect x="40" y="${FLOOR - 70}" width="1000" height="110" rx="26" fill="#FFF8EC" stroke="${OL}" stroke-width="${OW}"/><path d="M60,${FLOOR - 40} H1020" stroke="${C.gold}" stroke-width="6" stroke-dasharray="14 10"/>`;
  [[90, '#C0262D'], [990, '#2F7F7A']].forEach(([x, c]) => { s += `<rect x="${x - 50}" y="${FLOOR - 190}" width="100" height="130" rx="40" fill="${c}" stroke="${OL}" stroke-width="${OW}"/><path d="M${x - 40},${FLOOR - 160} H${x + 40} M${x - 40},${FLOOR - 90} H${x + 40}" stroke="${C.gold}" stroke-width="6"/>`; });
  return s;
}
// mehendiCushionSVG(c): a square floor cushion with a gold border and tassels, centred on (0,0), about 150 wide
function mehendiCushionSVG(c = C.pink) {
  return `<rect x="-75" y="-55" width="150" height="110" rx="22" fill="${c}" stroke="${OL}" stroke-width="5"/><rect x="-58" y="-40" width="116" height="80" rx="14" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="10 6"/>` +
    [[-75, -55], [75, -55], [-75, 55], [75, 55]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`).join('');
}
// phoneGalleryScreen(id, photos, title): a phone screen (528×968) with a photo viewer; photos are inner SVGs drawn in
// a 400×300 frame like dslrBackSVG, as `${id}-p${i}`; flip them with dslrShow(id, n, i, k) (same ids, "i / n" counter)
function phoneGalleryScreen(id, photos, title = 'Gallery') {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#1E1A22"/><text y="-400" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">${title}</text>` +
    `<defs><clipPath id="${id}-cl"><rect x="-240" y="-200" width="480" height="360" rx="18"/></clipPath></defs><g clip-path="url(#${id}-cl)"><g transform="translate(0,-20) scale(1.2)">` +
    photos.map((ph, i) => `<g id="${id}-p${i}" opacity="0">${ph}</g>`).join('') + `</g></g><rect x="-240" y="-200" width="480" height="360" rx="18" fill="none" stroke="#444" stroke-width="5"/>` +
    `<text id="${id}-n" y="230" text-anchor="middle" font-family="Inter" font-weight="800" font-size="32" fill="#ddd"></text>`;
  return s;
}
// gaddiFrontSVG(): the front edge of the mehendiSetBG floor seating, drawn AFTER seated characters (stand(...,
// FLOOR - 60, sc) with pants sit: true) so their folded legs are hidden and they sit on the gaddi
function gaddiFrontSVG() {
  return `<rect x="40" y="${FLOOR - 40}" width="1000" height="250" rx="24" fill="#FFF8EC" stroke="${OL}" stroke-width="${OW}"/><path d="M60,${FLOOR - 6} H1020" stroke="${C.gold}" stroke-width="6" stroke-dasharray="14 10"/>`;
}
// shararaHangerSVG(c, d, print, sc): a sharara set on a hanger (long kurti over knee-flare legs), centred on the hook
// at (0,0), about 300 tall at sc = 1 (Mehendi artist ne poochha, 2026-12-01)
function shararaHangerSVG(c = '#3E9A5E', d = '#2E7A48', print = '#F8D36A', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,0 V-24 Q0,-44 16,-40" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-90,30 L0,0 L90,30" fill="none" stroke="${C.woodDark}" stroke-width="10" stroke-linecap="round"/>` +
    [-1, 1].map(sx => `<path d="M${sx * 4},150 L${sx * 60},120 L${sx * 58},230 Q${sx * 110},300 ${sx * 128},350 Q${sx * 70},368 ${sx * 10},350 Q${sx * 18},290 ${sx * 14},230 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M${sx * 14},230 H${sx * 58}" stroke="${print}" stroke-width="10"/><path d="M${sx * 124},342 Q${sx * 70},360 ${sx * 14},342" fill="none" stroke="${print}" stroke-width="7"/>`).join('') +
    `<path d="M-40,26 L-100,44 L-116,120 L-90,126 L-74,80 L-78,200 L78,200 L74,80 L90,126 L116,120 L100,44 L40,26 Q0,46 -40,26 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-76,188 H76" stroke="${print}" stroke-width="8"/><path d="M-30,30 Q0,60 30,30" fill="none" stroke="${print}" stroke-width="6"/>` +
    [...Array(6)].map((_, i) => `<circle cx="${-50 + i * 20}" cy="${110 + (i % 2) * 30}" r="5" fill="${print}"/>`).join('') + `</g>`;
}
// emptyAlmirahInside(id, n): the inside of an almirahSVG with only bare hangers on the rail (ids `${id}-h0..n-1`),
// for "sab gayab" moments; swingHangers(id, t, n, a) swings them (Chori ho gayi, 2026-12-02)
function emptyAlmirahInside(id, n = 6) {
  return `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/>` +
    [...Array(n)].map((_, i) => `<g transform="translate(${-118 + i * (236 / (n - 1))},-400)"><g id="${id}-h${i}"><g transform="scale(.32)">${emptyHangerSVG()}</g></g></g>`).join('') +
    `<rect x="-150" y="-190" width="300" height="14" fill="${C.woodLight}" stroke="${OL}" stroke-width="3"/>`;
}
function swingHangers(id, t, n = 6, a = 12) { for (let i = 0; i < n; i++) tf($(`${id}-h${i}`), 0, 0, 1, Math.sin(t * 2.6 + i * 1.3) * a, 0, -22); }
// hotelCorridorBG(id): a hotel corridor in one-point perspective (doors on both walls, red carpet runner, ceiling
// lights); the far end is at (540, 760) (Dulha gayab, 2026-12-02)
function hotelCorridorBG(id) {
  const vx = 540, vy = 760, bw = 220, bh = 300, L = vx - bw / 2, Rr = vx + bw / 2, T0 = vy - bh / 2, B0 = vy + bh / 2;
  let s = `<rect width="${W}" height="${H}" fill="#EAD9C0"/>`;
  s += `<path d="M0,0 L${L},${T0} L${L},${B0} L0,${H} Z" fill="#E2CBA8" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M${W},0 L${Rr},${T0} L${Rr},${B0} L${W},${H} Z" fill="#E2CBA8" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M0,0 L${W},0 L${Rr},${T0} L${L},${T0} Z" fill="#F3E6D2" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M0,${H} L${W},${H} L${Rr},${B0} L${L},${B0} Z" fill="#8C6239" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M260,${H} L820,${H} L${vx + 50},${B0} L${vx - 50},${B0} Z" fill="#B3262D" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M330,${H} L${vx - 36},${B0} M750,${H} L${vx + 36},${B0}" stroke="${C.gold}" stroke-width="8"/>`;
  s += `<rect x="${L}" y="${T0}" width="${bw}" height="${bh}" fill="#D8C2A0" stroke="${OL}" stroke-width="4"/><rect x="${vx - 40}" y="${vy - 60}" width="80" height="${bh / 2 + 60}" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>`;
  // doors: a point on the left wall at depth k is (lerp(0, L, k), lerp(0, T0, k)..lerp(H, B0, k))
  const wallPt = (side, k, v) => { const x = side < 0 ? lerp(0, L, k) : lerp(W, Rr, k), top = lerp(0, T0, k), bot = lerp(H, B0, k); return [x, lerp(top, bot, v)]; };
  for (const side of [-1, 1]) for (const k of [.12, .5]) {
    const k1 = k + (k < .3 ? .22 : .14), a = wallPt(side, k, .3), b = wallPt(side, k1, .3), c = wallPt(side, k1, 1), d = wallPt(side, k, 1);
    s += `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]} L${d[0]},${d[1]} Z" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>`;
    const h = wallPt(side, lerp(k, k1, .8), .62); s += `<circle cx="${h[0]}" cy="${h[1]}" r="${10 * (1 - k)}" fill="${C.gold}" stroke="${OL}" stroke-width="2"/>`;
  }
  [.15, .42, .68].forEach(k => { const y = lerp(0, T0, k) + 24, w = lerp(300, 70, k); s += `<ellipse cx="${vx}" cy="${y}" rx="${w / 2}" ry="${w / 9}" fill="#FFF6D8" stroke="${OL}" stroke-width="3"/>`; });
  return s;
}
// carSVG(col): a small hatchback facing right, wheels on y = 0 (Dulha gayab)
function carSVG(col = '#5B6C8F') {
  return `<path d="M-200,-30 L-200,-70 Q-196,-96 -160,-104 L-110,-160 Q-96,-176 -70,-176 L90,-176 Q116,-176 130,-160 L170,-104 Q200,-98 200,-70 L200,-30 Q200,-10 180,-10 L-180,-10 Q-200,-10 -200,-30 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-96,-108 L-66,-150 L-6,-150 L-6,-108 Z M14,-108 L14,-150 L84,-150 L116,-108 Z" fill="#9FC3D6" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    [-120, 120].map(x => `<circle cx="${x}" cy="0" r="42" fill="#2A2522" stroke="${OL}" stroke-width="${OW}"/><circle cx="${x}" cy="0" r="16" fill="#8F8A84"/>`).join('') +
    `<rect x="178" y="-84" width="22" height="18" rx="5" fill="#FFF2B0" stroke="${OL}" stroke-width="3"/>`;
}
// parkingLotBG(id): a dark basement parking at night: pillars, lane lines, a tube light, two parked cars (Dulha gayab)
function parkingLotBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#2B3036"/><rect y="${FLOOR - 120}" width="${W}" height="${H - FLOOR + 120}" fill="#3A4048"/>`;
  s += [140, 940].map(x => `<rect x="${x - 50}" y="0" width="100" height="${FLOOR - 120}" fill="#4A515A" stroke="${OL}" stroke-width="4"/><path d="M${x - 50},${FLOOR - 320} H${x + 50}" stroke="#E8C84A" stroke-width="22" stroke-dasharray="20 20"/>`).join('');
  s += `<rect x="380" y="140" width="320" height="26" rx="8" fill="#5A6068"/><rect x="420" y="166" width="240" height="14" fill="#DDE6C8" opacity=".5"/>`;
  s += [0, 1, 2, 3].map(i => `<path d="M${-60 + i * 380},${FLOOR + 300} L${40 + i * 300},${FLOOR - 120}" stroke="#E6E0D9" stroke-width="10" opacity=".7"/>`).join('');
  s += `<g transform="translate(250,${FLOOR - 70}) scale(.9)">${carSVG('#7A1F2B')}</g><g transform="translate(850,${FLOOR - 60}) scale(-.95,.95)">${carSVG('#4A5F7A')}</g>`;
  return s;
}
// streetBG(id): a city street by day: sky, a row of shop fronts with awnings, a footpath and a road (Dulha gayab)
function streetBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#CFE6EE"/>`;
  [['#E8A33D', '#C0262D'], ['#5E8C4A', '#F7C548'], ['#D9577A', '#FFF2DF'], ['#3D5A80', '#F28C28']].forEach(([wall, awn], i) => {
    const x = i * 270, top = 360 + (i % 2) * 60;
    s += `<rect x="${x}" y="${top}" width="270" height="${FLOOR - top}" fill="${wall}" stroke="${OL}" stroke-width="4"/>`;
    s += `<rect x="${x + 40}" y="${top + 100}" width="190" height="60" rx="8" fill="#FFF8EC" stroke="${OL}" stroke-width="3"/>`;
    s += `<path d="M${x + 10},620 H${x + 260} L${x + 250},700 H${x + 20} Z" fill="${awn}" stroke="${OL}" stroke-width="4"/>` +
      [0, 1, 2, 3, 4].map(j => `<path d="M${x + 20 + j * 46},700 q23,24 46,0" fill="${j % 2 ? '#fff' : awn}" stroke="${OL}" stroke-width="3"/>`).join('');
    s += `<rect x="${x + 50}" y="740" width="170" height="${FLOOR - 740}" fill="#4E3A1E" stroke="${OL}" stroke-width="3"/>`;
  });
  s += `<rect y="${FLOOR}" width="${W}" height="80" fill="#C9BBA6" stroke="${OL}" stroke-width="4"/><rect y="${FLOOR + 80}" width="${W}" height="${H - FLOOR - 80}" fill="#5E5A57"/>`;
  s += [0, 1, 2, 3, 4].map(i => `<rect x="${i * 260 - 40}" y="${FLOOR + 330}" width="140" height="20" rx="6" fill="#F2EADF" opacity=".85"/>`).join('');
  return s;
}
// tearBurstSVG(): a torn-cloth mark (a zig-zag rip with loose threads) to put on a shoulder (Dulha gayab)
function tearSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-46,-10 L-30,8 L-18,-12 L-4,10 L10,-14 L24,8 L38,-10 L50,6 L40,22 L-40,22 Z" fill="#F7E7D2" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-30,22 q-4,16 4,26 M0,22 q4,18 -4,30 M30,22 q-2,14 6,22" fill="none" stroke="#C9A24A" stroke-width="4" stroke-linecap="round"/></g>`;
}
// splitPanel(side, id, inner): one half of a left/right split screen (side -1 = left, 1 = right). Draw `inner` in
// full-frame coordinates centred on x = 540; it is clipped to its half and shifted to that half's centre (270 / 810).
// Characters inside are shifted too: use splitX(side) as dx for atHand/toScene. splitLineSVG(id): the gold middle
// line (scale its `${id}` group to wipe it away). (Ek hi gali, 2026-12-02)
const splitX = side => side * 270;
function splitPanel(side, id, inner) {
  return `<clipPath id="${id}-cp"><rect x="${side < 0 ? 0 : W / 2}" y="0" width="${W / 2}" height="${H}"/></clipPath>` +
    `<g id="${id}" clip-path="url(#${id}-cp)"><g transform="translate(${splitX(side)},0)">${inner}</g><rect id="${id}-dim" x="${side < 0 ? 0 : W / 2}" y="0" width="${W / 2}" height="${H}" fill="#1A1210" opacity="0"/></g>`;
}
function splitLineSVG(id) { return `<g id="${id}"><rect x="${W / 2 - 7}" y="0" width="14" height="${H}" fill="${C.gold}" stroke="${OL}" stroke-width="4"/></g>`; }
// flySVG(): a small housefly (wings `.wing`); fly it with flyBuzz(el, t, cx, cy) — a lazy figure-eight (Ek hi gali)
function flySVG() {
  return `<ellipse cx="0" cy="0" rx="12" ry="8" fill="#2A2522"/><circle cx="11" cy="-2" r="6" fill="#2A2522"/>` +
    `<ellipse cx="-4" cy="-10" rx="10" ry="6" fill="#DDEFF7" stroke="${OL}" stroke-width="2" opacity=".85" transform="rotate(-25)"/><ellipse cx="4" cy="-10" rx="10" ry="6" fill="#DDEFF7" stroke="${OL}" stroke-width="2" opacity=".85" transform="rotate(25)"/>`;
}
function flyBuzz(el, t, cx, cy, r = 90) { tf(el, cx + Math.sin(t * 2.3) * r, cy + Math.sin(t * 4.6) * r * .4 + Math.sin(t * 31) * 3); }
// quizStageBG(id): a TV quiz-show set: deep blue-purple, light beams (`${id}-b0..3`, swing them with quizBeams), a
// glowing round floor with rings and a back screen (Quiz time, 2026-12-02)
function quizStageBG(id) {
  let s = `<defs><linearGradient id="${id}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140F3A"/><stop offset=".65" stop-color="#2E1A5E"/><stop offset="1" stop-color="#1A1240"/></linearGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#${id}-g)"/>`;
  s += [0, 1, 2, 3].map(i => `<g transform="translate(${[120, 400, 680, 960][i]},0)"><path id="${id}-b${i}" d="M-30,0 L30,0 L180,1300 L-180,1300 Z" fill="${i % 2 ? '#7FB8FF' : '#C59BFF'}" opacity=".14"/></g>`).join('');
  s += `<rect x="190" y="330" width="700" height="360" rx="26" fill="#1E2A6B" stroke="#8FB0FF" stroke-width="8"/><rect x="214" y="354" width="652" height="312" rx="16" fill="#26357F" opacity=".9"/>`;
  s += [...Array(14)].map((_, i) => `<circle cx="${210 + i * 50}" cy="312" r="7" fill="${i % 2 ? C.gold : '#9FD0FF'}" class="twinkle" data-i="${i}"/>`).join('');
  s += `<ellipse cx="540" cy="${FLOOR + 120}" rx="620" ry="190" fill="#2A3A8F"/><ellipse cx="540" cy="${FLOOR + 120}" rx="460" ry="130" fill="none" stroke="#8FB0FF" stroke-width="8" opacity=".7"/>` +
    `<ellipse cx="540" cy="${FLOOR + 120}" rx="300" ry="80" fill="none" stroke="${C.gold}" stroke-width="6" opacity=".6"/><rect y="${FLOOR + 300}" width="${W}" height="${H - FLOOR - 300}" fill="#120D33"/>`;
  return s;
}
function quizBeams(id, t) { for (let i = 0; i < 4; i++) tf($(`${id}-b${i}`), 0, 0, 1, Math.sin(t * .9 + i * 1.7) * 14); }
// quizOptionSVG(id, letter, text, w, h): an answer box (pointed ends, gold border, letter disc); quizOptionState(id, s)
// colours it: 'off' (navy), 'on' (lit), 'lock' (orange), 'right' (green), 'dim' (faded) (Quiz time)
function quizOptionSVG(id, letter, text, w = 900, h = 124, fs = 40) {
  const d = `M${-w / 2 + 40},${-h / 2} H${w / 2 - 40} L${w / 2},0 L${w / 2 - 40},${h / 2} H${-w / 2 + 40} L${-w / 2},0 Z`;
  return `<g id="${id}"><path d="M${-w / 2 - 60},0 H${w / 2 + 60}" stroke="${C.gold}" stroke-width="4"/><path id="${id}-f" d="${d}" fill="#1E2A6B" stroke="${C.gold}" stroke-width="6" stroke-linejoin="round"/>` +
    `<circle cx="${-w / 2 + 90}" cy="0" r="38" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text x="${-w / 2 + 90}" y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#1A1240">${letter}</text>` +
    `<text x="${-w / 2 + 150}" y="${fs * .36}" font-family="Inter" font-weight="800" font-size="${fs}" fill="#fff">${text}</text></g>`;
}
function quizOptionState(id, st) {
  const f = $(id + '-f'); if (!f) return;
  f.setAttribute('fill', { off: '#1E2A6B', on: '#3550C8', lock: '#E8862A', right: '#1F9A55', dim: '#1E2A6B' }[st] || '#1E2A6B');
  op($(id), st === 'dim' ? .45 : 1);
}
// hotSeatSVG(): a tall quiz hot seat seen from the front (cushion at y = 0, pole and round base); draw it AFTER a
// bust whose waist is at y = 0 so the cushion hides the cut (Quiz time)
function hotSeatSVG() {
  return `<rect x="-26" y="30" width="52" height="300" fill="#B8C0D0" stroke="${OL}" stroke-width="4"/><ellipse cx="0" cy="340" rx="150" ry="34" fill="#8F98AC" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="-170" y="-34" width="340" height="80" rx="34" fill="#2E3A8F" stroke="${OL}" stroke-width="${OW}"/><path d="M-150,6 H150" stroke="${C.gold}" stroke-width="6"/>`;
}
// confettiSVG(id, n, w): confetti pieces (`${id}-c0..n-1`); confettiFall(id, t, t0, n, w, h) rains them from y = 0 (Quiz time)
function confettiSVG(id, n = 40) {
  const cols = [C.gold, '#FF5C8A', '#5CC8FF', '#7CE38B', '#C59BFF', '#FF9F43'];
  return [...Array(n)].map((_, i) => `<rect id="${id}-c${i}" x="-8" y="-4" width="16" height="8" rx="2" fill="${cols[i % cols.length]}" opacity="0"/>`).join('');
}
function confettiFall(id, t, t0, n = 40, w = W, h = H) {
  for (let i = 0; i < n; i++) {
    const el = $(`${id}-c${i}`); if (!el) continue; const k = t - t0 - (i % 8) * .06;
    if (k < 0) { op(el, 0); continue; }
    const x = ((i * 137) % w) + Math.sin(k * 3 + i) * 30, y = -40 + k * (380 + (i * 53) % 220);
    op(el, y > h ? 0 : 1); tf(el, x, y, 1, k * 300 + i * 40);
  }
}
// dustSpecksSVG(id, n, w, h): soft dust specks (`${id}-d0..n-1`) around something left unused for years; float them
// with dustFloat(id, t, n, w, h) (centred on the group's origin) (Kabhi toh pehnungi, 2026-12-03)
function dustSpecksSVG(id, n = 18) { return [...Array(n)].map((_, i) => `<circle id="${id}-d${i}" r="${3 + (i % 3) * 2}" fill="#E9DFC9" opacity=".85" stroke="#B8A98A" stroke-width="1.5"/>`).join(''); }
function dustFloat(id, t, n = 18, w = 320, h = 420) {
  for (let i = 0; i < n; i++) { const el = $(`${id}-d${i}`); if (!el) continue; const ph = i * 1.37;
    tf(el, Math.sin(t * .35 + ph) * w / 2, ((((t * 22 + i * 47) % h) + h) % h) - h / 2 + Math.sin(t * .8 + ph) * 10); op(el, .4 + .45 * Math.abs(Math.sin(t * .6 + ph))); }
}
// photoAlbumSVG(id, photos, title): an open wedding album (860x560, centred) with four photo frames, two per page;
// photos[i] is SVG drawn in a 300x190 frame centred on (0,0) (clipped), e.g. busts of the family. Two maroon cover
// flaps (`${id}-cl`, `${id}-cr`) start closed over the pages; albumOpen(id, k) folds them to the spine (k 0 → 1).
// (Bhai ki shaadi ke 6 outfit, 2026-12-04)
function photoAlbumSVG(id, photos = [], title = 'SHAADI ALBUM') {
  const F = [[-215, -125], [-215, 125], [215, -125], [215, 125]];
  let s = `<rect x="-450" y="-290" width="900" height="580" rx="18" fill="#7A1F2B" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-430" y="-270" width="860" height="540" rx="8" fill="#FFF8EC" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M0,-270 V270" stroke="#E6D8C2" stroke-width="10"/><path d="M0,-270 V270" stroke="${OL}" stroke-width="2" opacity=".35"/>`;
  F.forEach(([x, y], i) => {
    s += `<g transform="translate(${x},${y}) rotate(${i % 2 ? 1.5 : -1.5})"><rect x="-162" y="-107" width="324" height="214" rx="6" fill="#fff" stroke="${OL}" stroke-width="3.5"/>` +
      `<clipPath id="${id}-cp${i}"><rect x="-150" y="-95" width="300" height="190"/></clipPath><rect x="-150" y="-95" width="300" height="190" fill="#F7DCC8"/>` +
      `<g clip-path="url(#${id}-cp${i})">${photos[i] || ''}</g>` +
      [[-162, -107], [162, -107], [-162, 107], [162, 107]].map(([cx, cy]) => `<path d="M${cx - Math.sign(cx) * 0},${cy} l${-Math.sign(cx) * 26},0 l${Math.sign(cx) * 26},${-Math.sign(cy) * 26} Z" fill="${C.goldTan}" stroke="${OL}" stroke-width="2"/>`).join('') + `</g>`;
  });
  const flap = side => `<g id="${id}-c${side}"><rect x="${side === 'l' ? -450 : 0}" y="-290" width="450" height="580" rx="16" fill="#8E2433" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${side === 'l' ? -420 : 30}" y="-260" width="390" height="520" rx="10" fill="none" stroke="${C.gold}" stroke-width="5"/>` +
    (side === 'r' ? `<text x="225" y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.gold}">${title}</text><g transform="translate(225,-80)">${heartPath(0, 0, 2, C.gold)}</g>` : '') + `</g>`;
  return s + flap('l') + flap('r');
}
function albumOpen(id, k) {
  const sx = lerp(1, .02, k);
  tf($(id + '-cl'), 0, 0, sx, 0, 0, 0, 1); tf($(id + '-cr'), 0, 0, sx, 0, 0, 0, 1);
  op($(id + '-cl'), k > .97 ? 0 : 1); op($(id + '-cr'), k > .97 ? 0 : 1);
}
// laptopSVG(sc): an open laptop seen from the side facing the user (screen back towards us, a soft glow), base on
// (0,0); deskSVG(x, y, w): a plain wooden work desk, top surface at y (Sasural ki pehli shaadi, 2026-12-04)
function laptopSVG(sc = 1) {
  return `<g transform="scale(${sc})"><ellipse cx="0" cy="6" rx="130" ry="10" fill="${OL}" opacity=".15"/>` +
    `<path d="M-120,0 L120,0 L132,10 L-132,10 Z" fill="#B9BEC6" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-105,-2 L-92,-170 L92,-170 L105,-2 Z" fill="#8E949C" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<circle cx="0" cy="-88" r="14" fill="#C9CED6" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M-92,-170 Q0,-215 92,-170" fill="none" stroke="#DDEFF7" stroke-width="10" opacity=".6"/></g>`;
}
function deskSVG(x, y, w = 420) {
  return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="0" width="${w}" height="26" rx="6" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 + 20}" y="26" width="22" height="${FLOOR + 40 - y - 26}" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="${w / 2 - 42}" y="26" width="22" height="${FLOOR + 40 - y - 26}" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="${w / 2 - 170}" y="26" width="130" height="90" fill="${C.wood}" stroke="${OL}" stroke-width="4"/><circle cx="${w / 2 - 105}" cy="70" r="6" fill="${C.goldTan}"/></g>`;
}
// standMirrorSVG(id): a tall oval dressing mirror on a wooden stand, base on (0,0), about 660 tall; put a reflection
// in `${id}-ref` (drawn around (0,-380), clipped to the glass) (Sasural ki pehli shaadi, 2026-12-04)
function standMirrorSVG(id) {
  return `<g id="${id}"><path d="M-120,0 L-70,-150 M120,0 L70,-150" stroke="${C.woodDark}" stroke-width="18" stroke-linecap="round"/>` +
    `<ellipse cx="0" cy="-380" rx="170" ry="260" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<clipPath id="${id}-cp"><ellipse cx="0" cy="-380" rx="142" ry="232"/></clipPath><ellipse cx="0" cy="-380" rx="142" ry="232" fill="#D8ECF2" stroke="${OL}" stroke-width="4"/>` +
    `<g clip-path="url(#${id}-cp)"><g id="${id}-ref" opacity=".7"></g></g>` +
    `<path d="M-90,-520 L-40,-570 M-100,-460 L-20,-540" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/></g>`;
}
// giftBoxSVG(id, col, ribbon): a wrapped gift box, base on (0,0), 200 wide; the lid `${id}-lid` lifts off (move it up /
// rotate it) and `${id}-pop` (hidden) holds sparkles that burst out (Mere lehenge ne kya-kya dilaya, 2026-12-04)
function giftBoxSVG(id, col = '#E2384D', ribbon = C.gold) {
  return `<g id="${id}"><g id="${id}-pop" opacity="0">` + [[-70, -200], [0, -240], [70, -200], [-40, -150], [50, -150]].map(([x, y]) => `<g transform="translate(${x},${y})">${sparkleSVG(18, C.gold)}</g>`).join('') + `</g>` +
    `<rect x="-100" y="-150" width="200" height="150" rx="10" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-16" y="-150" width="32" height="150" fill="${ribbon}" stroke="${OL}" stroke-width="3"/>` +
    `<g id="${id}-lid"><rect x="-112" y="-186" width="224" height="44" rx="8" fill="${col}" stroke="${OL}" stroke-width="${OW}"/><rect x="-16" y="-186" width="32" height="44" fill="${ribbon}" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M0,-186 C-60,-250 -90,-196 0,-188 C90,-196 60,-250 0,-186 Z" fill="${ribbon}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/></g></g>`;
}
// hillsBG(id): a weekend-trip view: sky, sun, layered green hills with pine trees, a railing in front (the ground line
// is FLOOR, so stand() characters work as usual)
function hillsBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#CFE8F2"/><circle cx="820" cy="360" r="90" fill="#F7D57A" stroke="${OL}" stroke-width="4"/>` +
    [[180, 300], [620, 260]].map(([x, y]) => `<g transform="translate(${x},${y})"><ellipse rx="90" ry="34" fill="#fff"/><ellipse cx="-50" cy="10" rx="60" ry="28" fill="#fff"/><ellipse cx="60" cy="8" rx="64" ry="26" fill="#fff"/></g>`).join('') +
    `<path d="M0,${FLOOR - 520} L200,${FLOOR - 820} L380,${FLOOR - 600} L560,${FLOOR - 900} L800,${FLOOR - 620} L1080,${FLOOR - 860} V${H} H0 Z" fill="#8DB5A0" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M520,${FLOOR - 870} L560,${FLOOR - 900} L600,${FLOOR - 868} L580,${FLOOR - 850} L560,${FLOOR - 864} L540,${FLOOR - 850} Z" fill="#fff"/>` +
    `<path d="M0,${FLOOR - 300} Q270,${FLOOR - 520} 540,${FLOOR - 360} T1080,${FLOOR - 420} V${H} H0 Z" fill="#5E9C6E" stroke="${OL}" stroke-width="4"/>`;
  [[90, FLOOR - 330], [300, FLOOR - 420], [760, FLOOR - 360], [980, FLOOR - 400], [180, FLOOR - 250], [880, FLOOR - 270]].forEach(([x, y]) =>
    s += `<g transform="translate(${x},${y})"><rect x="-7" y="0" width="14" height="40" fill="${C.woodDark}"/><path d="M0,-110 L44,0 L-44,0 Z" fill="#2F6E4A" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M0,-150 L34,-60 L-34,-60 Z" fill="#2F6E4A" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/></g>`);
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#B9A27A"/><path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M0,${FLOOR - 120} H${W} M0,${FLOOR - 60} H${W}" stroke="${C.woodDark}" stroke-width="12"/>` + [...Array(7)].map((_, i) => `<rect x="${40 + i * 170}" y="${FLOOR - 140}" width="16" height="150" fill="${C.wood}" stroke="${OL}" stroke-width="3"/>`).join('');
  return s;
}
// dumbbellSVG(sc): a small dumbbell centred on (0,0), 200 wide; specsSVG(sc): a pair of new spectacles centred on (0,0)
function dumbbellSVG(sc = 1) {
  return `<g transform="scale(${sc})"><rect x="-70" y="-9" width="140" height="18" rx="6" fill="#9AA0A8" stroke="${OL}" stroke-width="4"/>` +
    [-1, 1].map(k => `<rect x="${k > 0 ? 54 : -94}" y="-40" width="40" height="80" rx="10" fill="#3A3F48" stroke="${OL}" stroke-width="${OW}"/><rect x="${k > 0 ? 88 : -106}" y="-28" width="18" height="56" rx="6" fill="#3A3F48" stroke="${OL}" stroke-width="4"/>`).join('') + `</g>`;
}
function specsSVG(sc = 1) {
  return `<g transform="scale(${sc})"><g fill="#DDEFF7" fill-opacity=".7" stroke="${OL}" stroke-width="6"><rect x="-96" y="-30" width="80" height="60" rx="18"/><rect x="16" y="-30" width="80" height="60" rx="18"/></g>` +
    `<path d="M-16,-6 Q0,-18 16,-6 M-96,-14 L-124,-20 M96,-14 L124,-20" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-80,-14 L-56,-22 M32,-14 L56,-22" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`;
}

// ===== Boss ne Instagram pe pakad liya (2026-12-04) =====
// cabinBG(id): a manager's cabin: warm wall, a framed certificate, a window with blinds on the right, a grey floor; the
// glass door sits on the left (x 50-410), see glassDoorSVG
function cabinBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#EDE4D6"/><rect y="${FLOOR - 260}" width="${W}" height="260" fill="#E2D6C4"/>`;
  s += `<g transform="translate(850,330)"><rect x="-150" y="0" width="300" height="250" fill="#BFE0F0" stroke="${OL}" stroke-width="${OW}"/>` + [...Array(7)].map((_, i) => `<path d="M-150,${18 + i * 34} H150" stroke="#F2F5F8" stroke-width="16"/>`).join('') + `</g>`;
  s += `<g transform="translate(620,420)"><rect x="-70" y="-50" width="140" height="100" fill="#F8F2E6" stroke="${C.goldTan}" stroke-width="10"/><path d="M-40,-14 H40 M-40,8 H30" stroke="#B9AC98" stroke-width="6"/><circle cx="36" cy="30" r="12" fill="${C.red}"/></g>`;
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#A9B0B8"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 160},${FLOOR} L${i * 160 - 120},${H}" stroke="#9AA2AB" stroke-width="5"/>`).join('');
}
// glassDoorSVG(x, y, w, h, part, label): a cabin's glass door, top-left corner (x, y). part 'back' = the office seen
// through it (put peeking colleagues after it), part 'front' = the glass, shine, frame, handle and a name sticker.
function glassDoorSVG(x, y, w, h, part, label = 'Manager') {
  if (part === 'back') return `<g transform="translate(${x},${y})"><rect width="${w}" height="${h}" fill="#DCE5EC"/><rect y="${h * .62}" width="${w}" height="${h * .38}" fill="#C8D2DB"/>` +
    `<rect x="${w * .1}" y="${h * .5}" width="${w * .5}" height="18" fill="#B9C3CC"/><rect x="${w * .2}" y="${h * .32}" width="${w * .26}" height="${h * .17}" rx="6" fill="#AEB8C2"/></g>`;
  return `<g transform="translate(${x},${y})"><rect width="${w}" height="${h}" fill="#BFE3F2" opacity=".32"/>` +
    `<path d="M${w * .12},${h * .08} L${w * .42},${h * .02} M${w * .12},${h * .2} L${w * .62},${h * .1} M${w * .5},${h * .9} L${w * .9},${h * .8}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".55"/>` +
    `<rect width="${w}" height="${h}" fill="none" stroke="#5A6470" stroke-width="16"/><rect x="${w - 46}" y="${h * .45}" width="16" height="120" rx="8" fill="#9AA3AD" stroke="${OL}" stroke-width="4"/>` +
    `<g transform="translate(${w / 2},${h * .3})"><rect x="-110" y="-30" width="220" height="60" rx="8" fill="#fff" opacity=".85" stroke="#5A6470" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="800" font-size="28" fill="#3A424C">${label}</text></g></g>`;
}
// glassesInHand(sc): a pair of folded spectacles (for a character taking their glasses off), centred on (0,0)
function glassesInHand(sc = 1) {
  return `<g transform="scale(${sc})"><g fill="#DDEFF7" fill-opacity=".6" stroke="${OL}" stroke-width="5"><ellipse cx="-24" cy="0" rx="28" ry="22"/><ellipse cx="24" cy="0" rx="28" ry="22"/></g><path d="M-4,-4 Q0,-10 4,-4" fill="none" stroke="${OL}" stroke-width="5"/></g>`;
}

// ===== Lehenga mera tha (2026-12-04) =====
// reelScreenSVG(id, handle, inner, likes): a generic vertical-video screen for phoneSVG (528 x 968, centred on (0,0)):
// dark backdrop, `inner` (the video), heart / comment / share icons on the right, @handle and a follow chip at the
// bottom, and a like counter `${id}-likes` (set its textContent to count up). No real app logo.
function reelScreenSVG(id, handle, inner = '', likes = '0') {
  return `<defs><clipPath id="${id}-cp"><rect x="-264" y="-484" width="528" height="968" rx="42"/></clipPath><linearGradient id="${id}-sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>` +
    `<g clip-path="url(#${id}-cp)"><rect x="-264" y="-484" width="528" height="968" fill="#2A2233"/>${inner}<rect x="-264" y="-484" width="528" height="968" fill="url(#${id}-sh)"/></g>` +
    `<g transform="translate(212,40)"><path d="M0,14 C-36,-12 -26,-44 0,-26 C26,-44 36,-12 0,14 Z" fill="#F0476E" stroke="#fff" stroke-width="4"/><text id="${id}-likes" y="54" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#fff">${likes}</text>` +
    `<g transform="translate(0,130)"><path d="M-24,-18 h48 a8,8 0 0 1 8,8 v26 a8,8 0 0 1 -8,8 h-30 l-14,12 v-12 h-4 a8,8 0 0 1 -8,-8 v-26 a8,8 0 0 1 8,-8 z" fill="none" stroke="#fff" stroke-width="5"/></g>` +
    `<g transform="translate(0,230)"><path d="M-22,10 L22,-14 L10,24 Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g></g>` +
    `<circle cx="-220" cy="400" r="24" fill="#F4A0B8" stroke="#fff" stroke-width="3"/><text x="-186" y="410" font-family="Inter" font-weight="800" font-size="26" fill="#fff">@${handle}</text>` +
    `<rect x="40" y="380" width="104" height="40" rx="10" fill="none" stroke="#fff" stroke-width="3"/><text x="92" y="408" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#fff">Follow</text>`;
}
// commentChipsSVG(id, texts): comment chips (`${id}-k0..`), hidden; commentChips(id, n, t, t0, gap) floats them up one
// after another from the bottom of a reel screen and fades them out (viewers asking "kahan se liya?")
function commentChipsSVG(id, texts) {
  return texts.map((tx, i) => `<g id="${id}-k${i}" opacity="0"><rect x="-10" y="-30" width="${tx.length * 17 + 80}" height="60" rx="30" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="20" cy="0" r="16" fill="${['#F4A0B8', '#8FD3E8', '#F7C548', '#9BD39B'][i % 4]}"/>` +
    `<text x="46" y="10" font-family="Inter" font-weight="800" font-size="28" fill="${C.text}">${tx}</text></g>`).join('');
}
function commentChips(id, n, t, t0, gap = .55, x = -240, y0 = 330) {
  for (let i = 0; i < n; i++) { const el = $(`${id}-k${i}`); if (!el) continue; const k = (t - t0 - i * gap) / 2.2; op(el, k > 0 && k < 1 ? Math.min(1, k * 6, (1 - k) * 4) : 0); tf(el, x + (i % 2) * 30, y0 - clamp(k) * 420, 1); }
}

// ===== Aunty ki beti ne mera lehenga pehna (2026-12-04) =====
// societyCorridorBG(id): a housing-society corridor: two flat doors with nameplates and toran, a shoe rack, a plant,
// tiled floor. The left door's panel `${id}-d0` hinges on its left edge: doorPeek(id, k) opens it (0 shut .. 1 ajar),
// so a neighbour standing behind it (drawn before the door front) peeks out. Doors span x 90-370 and 690-970.
function societyCorridorBG(id, names = ['B-12', 'B-13']) {
  let s = `<rect width="${W}" height="${H}" fill="#EFE3CF"/><rect y="${FLOOR - 220}" width="${W}" height="220" fill="#E3D2B6"/>` +
    `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#CDB797"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 150},${FLOOR} L${i * 150 - 90},${H}" stroke="#BCA483" stroke-width="5"/>`).join('') +
    `<path d="M0,${FLOOR + 140} H${W} M0,${FLOOR + 330} H${W}" stroke="#BCA483" stroke-width="5"/>`;
  [90, 690].forEach((x, i) => {
    s += `<rect x="${x - 20}" y="${FLOOR - 700}" width="320" height="720" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><rect x="${x}" y="${FLOOR - 680}" width="280" height="680" fill="#3A2A20"/>` +
      `<g id="${id}-d${i}" transform="translate(${x},0)"><rect x="0" y="${FLOOR - 680}" width="280" height="680" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>` +
      `<rect x="30" y="${FLOOR - 640}" width="220" height="260" rx="10" fill="none" stroke="${C.woodDark}" stroke-width="6"/><rect x="30" y="${FLOOR - 340}" width="220" height="300" rx="10" fill="none" stroke="${C.woodDark}" stroke-width="6"/>` +
      `<circle cx="244" cy="${FLOOR - 340}" r="12" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><rect x="90" y="${FLOOR - 560}" width="100" height="44" rx="6" fill="#F8F2E6" stroke="${OL}" stroke-width="3"/>` +
      `<text x="140" y="${FLOOR - 528}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">${names[i]}</text></g>` +
      `<path d="M${x - 20},${FLOOR - 690} Q${x + 140},${FLOOR - 630} ${x + 300},${FLOOR - 690}" fill="none" stroke="#F49A2E" stroke-width="14" stroke-dasharray="4 14" stroke-linecap="round"/>` +
      [...Array(6)].map((_, k) => `<path d="M${x + 10 + k * 50},${FLOOR - 676 + (k % 2) * 8} l12,28 l12,-28 z" fill="#4E8A3E" stroke="${OL}" stroke-width="2"/>`).join('');
  });
  s += `<g transform="translate(530,${FLOOR})"><rect x="-80" y="-130" width="160" height="130" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/><path d="M-80,-66 H80" stroke="${OL}" stroke-width="4"/>` +
    `<ellipse cx="-36" cy="-82" rx="26" ry="10" fill="#7A4FA0"/><ellipse cx="30" cy="-82" rx="26" ry="10" fill="${C.red}"/><ellipse cx="-30" cy="-16" rx="26" ry="10" fill="#3A3F48"/></g>`;
  return s;
}
function doorPeek(id, k) { const el = $(id + '-d0'); if (el) el.setAttribute('transform', `translate(90,0) scale(${(1 - .72 * clamp(k)).toFixed(3)},1)`); }
// ringSVG(sc): an engagement ring (gold band, sparkling stone) centred on (0,0)
function ringSVG(sc = 1) {
  return `<g transform="scale(${sc})"><circle cy="14" r="34" fill="none" stroke="${OL}" stroke-width="16"/><circle cy="14" r="34" fill="none" stroke="${C.gold}" stroke-width="9"/>` +
    `<path d="M-18,-22 L0,-46 L18,-22 L0,-10 Z" fill="#DDF3FF" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-6,-30 L4,-38" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
}

// ===== Adalat: Customer vs Dukaan (2026-12-04) =====
// courtroomBG(id): a courtroom: wood-panelled wall, a scales-of-justice emblem, the judge's high bench in the middle
// (top edge at y = FLOOR - 430; put the judge's bust behind it at about y = FLOOR - 330, then courtBenchSVG() in front),
// spectator benches at the sides, a wooden floor
function courtroomBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#E9D9BF"/>` + [...Array(7)].map((_, i) => `<rect x="${i * 160 - 10}" y="${FLOOR - 520}" width="150" height="520" rx="6" fill="#B98A5A" stroke="#8C6038" stroke-width="5"/>`).join('') +
    `<rect y="${FLOOR - 540}" width="${W}" height="26" fill="#8C6038"/>`;
  s += `<g transform="translate(540,380)"><circle r="110" fill="#F6E7C8" stroke="${C.goldTan}" stroke-width="10"/><path d="M0,-70 V60 M-60,-40 H60 M-40,70 H40" stroke="#8C6038" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M-60,-40 L-82,10 H-38 Z M60,-40 L38,10 H82 Z" fill="${C.gold}" stroke="#8C6038" stroke-width="5" stroke-linejoin="round"/></g>`;
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#9C6B40"/>` + [...Array(6)].map((_, i) => `<path d="M0,${FLOOR + 60 + i * 120} H${W}" stroke="#8A5C35" stroke-width="5"/>`).join('');
  return s;
}
// courtBenchSVG(): the front of the judge's high bench (draw after the judge's bust), with a nameplate
function courtBenchSVG(label = 'JUDGE') {
  return `<g transform="translate(540,${FLOOR - 430})"><rect x="-300" y="0" width="600" height="40" rx="8" fill="#7A4E2A" stroke="${OL}" stroke-width="${OW}"/><rect x="-280" y="40" width="560" height="200" fill="#9C6B40" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-120" y="90" width="240" height="70" rx="8" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text y="138" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#5A3A1A">${label}</text></g>`;
}
// witnessBoxSVG(x): a waist-high witness box with open spindles (the legs of whoever stands in it stay visible); draw
// it after the character, centred on x, standing on the floor
function witnessBoxSVG(x, w = 320) {
  return `<g transform="translate(${x},${FLOOR + 40})"><rect x="${-w / 2}" y="-330" width="${w}" height="30" rx="8" fill="#7A4E2A" stroke="${OL}" stroke-width="${OW}"/>` +
    [...Array(7)].map((_, i) => `<rect x="${-w / 2 + 14 + i * (w - 40) / 6}" y="-300" width="14" height="300" fill="#9C6B40" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<rect x="${-w / 2}" y="-20" width="${w}" height="24" fill="#7A4E2A" stroke="${OL}" stroke-width="4"/></g>`;
}
// gavelSVG(id): a judge's gavel and its round block; gavelHit(id, t, t0) swings it down at t0 (a "THAK!" moment)
function gavelSVG(id) {
  return `<ellipse cx="0" cy="18" rx="70" ry="18" fill="#5A3A1A" stroke="${OL}" stroke-width="4"/><g id="${id}"><rect x="-8" y="-170" width="16" height="150" rx="6" fill="#8C6038" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="-60" y="-34" width="120" height="44" rx="12" fill="#7A4E2A" stroke="${OL}" stroke-width="${OW}"/><path d="M-40,-34 V10 M40,-34 V10" stroke="${C.gold}" stroke-width="6"/></g>`;
}
function gavelHit(id, t, t0) { const k = t - t0, a = k < 0 ? -40 : k < .12 ? lerp(-40, 0, k / .12) : k < .5 ? Math.sin((k - .12) / .38 * Math.PI) * -10 : 0; const el = $(id); if (el) el.setAttribute('transform', `rotate(${(t < t0 - .5 ? 0 : a).toFixed(1)},0,-170)`); }
// caseFileSVG(id): a buff case file with a red tape; fileOpen(id, k) folds its cover `${id}-cv` away to the left
function caseFileSVG(id, title = 'CASE FILE') {
  return `<rect x="-200" y="-140" width="400" height="280" rx="12" fill="#F8F2E6" stroke="${OL}" stroke-width="${OW}"/><path d="M-160,-90 H160 M-160,-40 H120 M-160,10 H140" stroke="#C9BBA4" stroke-width="10"/>` +
    `<g id="${id}-cv"><rect x="-200" y="-140" width="400" height="280" rx="12" fill="#E3C27E" stroke="${OL}" stroke-width="${OW}"/><rect x="-200" y="-14" width="400" height="28" fill="${C.red}"/>` +
    `<text y="-50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#5A3A1A">${title}</text></g>`;
}
function fileOpen(id, k) { const el = $(id + '-cv'); if (el) el.setAttribute('transform', `translate(-200,0) scale(${Math.max(.001, 1 - clamp(k)).toFixed(3)},1) translate(200,0)`); }

// ===== Rack number 7 ka lehenga (2026-12-04): Laali, a lehenga with a face; garment stand; sunlight beam =====
// laaliFaceSVG(id): a cute face centred on (0,0) with parts that laaliMood switches: open eyes `-eo` (pupils `-pp`),
// happy closed eyes `-ec`, star eyes `-es`, sunglasses `-sh`, sad brows `-bs`, mouths `-msad/-mo/-msmile/-mgrin`,
// blush `-bl`, tear `-tr`. Put it on any skirt (a hanger lehenga or a worn one, see the reel's standL helper).
function laaliFaceSVG(id) {
  const eye = x => `<ellipse cx="${x}" cy="-6" rx="15" ry="19" fill="#fff" stroke="${OL}" stroke-width="4"/>`;
  return `<g id="${id}-face">` +
    `<g id="${id}-bl"><ellipse cx="-58" cy="20" rx="15" ry="9" fill="#FF9BB0" opacity=".85"/><ellipse cx="58" cy="20" rx="15" ry="9" fill="#FF9BB0" opacity=".85"/></g>` +
    `<g id="${id}-eo">${eye(-32)}${eye(32)}<g id="${id}-pp"><circle cx="-32" cy="-3" r="9" fill="${OL}"/><circle cx="32" cy="-3" r="9" fill="${OL}"/><circle cx="-29" cy="-7" r="3" fill="#fff"/><circle cx="35" cy="-7" r="3" fill="#fff"/></g></g>` +
    `<g id="${id}-ec" opacity="0"><path d="M-46,-2 Q-32,-20 -18,-2 M18,-2 Q32,-20 46,-2" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/></g>` +
    `<g id="${id}-es" opacity="0"><g transform="translate(-32,-6)">${sparkleSVG(20, '#F7D23A')}</g><g transform="translate(32,-6)">${sparkleSVG(20, '#F7D23A')}</g></g>` +
    `<g id="${id}-sh" opacity="0"><rect x="-56" y="-22" width="46" height="30" rx="10" fill="#1E1715" stroke="${OL}" stroke-width="3"/><rect x="10" y="-22" width="46" height="30" rx="10" fill="#1E1715" stroke="${OL}" stroke-width="3"/><path d="M-10,-12 H10" stroke="#1E1715" stroke-width="5"/><path d="M-48,-14 l12,0" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>` +
    `<g id="${id}-bs" opacity="0"><path d="M-48,-30 L-20,-38 M48,-30 L20,-38" stroke="${OL}" stroke-width="5" stroke-linecap="round"/></g>` +
    `<path id="${id}-msad" d="M-16,32 Q0,20 16,32" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>` +
    `<ellipse id="${id}-mo" cx="0" cy="28" rx="8" ry="10" fill="${OL}" opacity="0"/>` +
    `<path id="${id}-msmile" d="M-18,22 Q0,38 18,22" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round" opacity="0"/>` +
    `<g id="${id}-mgrin" opacity="0"><path d="M-22,20 Q0,50 22,20 Z" fill="#6E1018" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-10,36 Q0,30 10,36 Q0,44 -10,36 Z" fill="#F48A9A"/></g>` +
    `<path id="${id}-tr" d="M-40,14 q-8,14 0,18 q8,-4 0,-18 Z" fill="#8FD3F4" stroke="${OL}" stroke-width="2.5" opacity="0"/></g>`;
}
// laaliSVG(id, sc, o): Laali on her hanger (red lehenga with a gold border; o.look = another skirt look for her
// rack-mates), face on the skirt, o.plastic = a plastic cover `${id}-pl` over her. Hook at (0, -98 * sc).
const LAALI_LOOK = { c: C.lehenga, d: C.lehengaDark, b: C.gold, pattern: 'border', pc: '#E8C25E', dupatta: '#E8C25E' };
const LAALI_SC = {};
function laaliSVG(id, sc = 1, o = {}) {
  LAALI_SC[id] = sc;
  return `<g id="${id}-sw"><g transform="scale(${sc})">${lehengaHangerSVG(id + '-h', o.look || LAALI_LOOK)}<g transform="translate(0,118) scale(.85)">${laaliFaceSVG(id)}</g>` +
    (o.plastic ? `<g id="${id}-pl"><path d="M-96,-60 L96,-60 L170,290 Q0,320 -170,290 Z" fill="#E9F4F8" fill-opacity=".45" stroke="#9FB7C2" stroke-width="5" stroke-linejoin="round"/><path d="M-60,-20 L-110,200" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/></g>` : '') + `</g></g>`;
}
// laaliMood(id, t, mood, o): mood = sad | worry | shy | star | happy | cool; o.look [x, y] moves the pupils,
// o.tear shows a tear, o.sway swings her on the hook (degrees), o.blinkSeed staggers blinks
const LAALI_MOODS = { sad: { e: 'eo', m: 'msad', bs: 1 }, worry: { e: 'eo', m: 'mo', bs: 1 }, shy: { e: 'ec', m: 'msmile', bl: 1 }, star: { e: 'es', m: 'mgrin', bl: .6 }, happy: { e: 'eo', m: 'mgrin', bl: .5 }, cool: { e: 'sh', m: 'msmile' } };
function laaliMood(id, t, mood = 'happy', o = {}) {
  const M = LAALI_MOODS[mood] || LAALI_MOODS.happy;
  for (const e of ['eo', 'ec', 'es', 'sh']) op($(`${id}-${e}`), M.e === e ? 1 : 0);
  for (const m of ['msad', 'mo', 'msmile', 'mgrin']) op($(`${id}-${m}`), M.m === m ? 1 : 0);
  op($(`${id}-bs`), M.bs || 0); op($(`${id}-bl`), M.bl || 0); op($(`${id}-tr`), o.tear ? 1 : 0);
  const ph = ((t + (o.blinkSeed || 0) * .9) % 3.6 + 3.6) % 3.6, bl = ph < .13 ? .12 : 1;
  tf($(`${id}-eo`), 0, 0, 1, 0, 0, -6, bl);
  const lk = o.look || [0, 0]; tf($(`${id}-pp`), lk[0] * 6, lk[1] * 5);
  if (M.e === 'es') tf($(`${id}-es`), 0, 0, 1 + .12 * Math.sin(t * 8), 0, 0, -6);
  if (o.sway !== undefined && LAALI_SC[id]) tf($(`${id}-sw`), 0, o.y || 0, 1, Math.sin(t * 1.7 + (o.blinkSeed || 0)) * o.sway, 0, -98 * LAALI_SC[id]);
}
// garmentStandSVG(x, topY): a chrome stand with a top bar to hang one outfit (hook point (x, topY)) on the floor
function garmentStandSVG(x, topY) {
  return `<g transform="translate(${x},0)"><path d="M0,${topY - 10} V${FLOOR}" stroke="${OL}" stroke-width="16"/><path d="M0,${topY - 10} V${FLOOR}" stroke="#C9CDD2" stroke-width="8"/>` +
    `<path d="M-70,${topY - 10} H70" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M-70,${topY - 10} H70" stroke="#C9CDD2" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-110,${FLOOR + 6} L0,${FLOOR - 30} L110,${FLOOR + 6}" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
// sunBeamSVG(id, x0, x1, tx, w): a soft slanted beam of sunlight from a window (x0..x1 at the top) to a spot around tx
function sunBeamSVG(id, x0, x1, tx, w = 380) {
  return `<g id="${id}"><path d="M${x0},380 L${x1},380 L${tx + w / 2},${FLOOR} L${tx - w / 2},${FLOOR} Z" fill="#FFF3B0" opacity=".5"/><ellipse cx="${tx}" cy="${FLOOR}" rx="${w / 2 + 40}" ry="40" fill="#FFF3B0" opacity=".6"/></g>`;
}

// ===== Boutique full, booking zero (2026-12-05): dressed mannequin, mini shop front =====
// mannequinSVG(c, d, dup, sc): a dress form wearing a complete look (lehenga, blouse, dupatta, necklace), centred on its stand foot
function mannequinSVG(c = C.lehenga, d = C.lehengaDark, dup = '#E8C25E', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-40,0 H40 M0,0 V-60" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>` +
    skirtSVG({ c, d, b: C.gold, w: 170, h: 300 }, 0, -380, .95) +
    `<path d="M-70,-470 Q-80,-520 -50,-540 L50,-540 Q80,-520 70,-470 L60,-380 L-60,-380 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-30,-540 Q0,-500 30,-540" fill="none" stroke="${C.gold}" stroke-width="7"/><circle cy="-570" r="30" fill="#E8E2D8" stroke="${OL}" stroke-width="${OW}"/><path d="M0,-600 V-620" stroke="${OL}" stroke-width="8"/>` +
    `<path d="M-30,-532 Q0,-480 30,-532" fill="none" stroke="${C.gold}" stroke-width="9" stroke-linecap="round"/><circle cy="-500" r="10" fill="#C0262D" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M-74,-470 Q-110,-300 -96,-120 L-70,-126 Q-80,-300 -46,-470 Z" fill="${dup}" stroke="${OL}" stroke-width="4" opacity=".95"/><path d="M60,-540 Q120,-380 100,-160 L74,-166 Q90,-380 36,-534 Z" fill="${dup}" stroke="${OL}" stroke-width="4" opacity=".95"/></g>`;
}
// miniShopSVG(col, label): a small shop front (awning + door) centred on its base, for "aage teen dukaanein" beats
function miniShopSVG(col = C.teal, label = 'SHOP') {
  return `<rect x="-120" y="-260" width="240" height="260" fill="#F3E3C0" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-140,-260 L140,-260 L120,-200 L-120,-200 Z" fill="${col}" stroke="${OL}" stroke-width="4"/>` + [0, 1, 2, 3].map(i => `<path d="M${-120 + i * 60 + 30},-260 L${-120 + i * 60 + 30},-200" stroke="#fff" stroke-width="10" opacity=".6"/>`).join('') +
    `<text y="-222" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">${label}</text><rect x="-40" y="-150" width="80" height="150" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>`;
}

// ===== Lehenga Wrapped 2026 (2026-12-07): year-end stat slides, a lehenga with a face on its hanger tag =====
// wrappedBG(id, c1, c2, c3): a bold year-end "Wrapped" slide (our own look, not any app's): a diagonal gradient
// c1 → c2, big soft blobs `${id}-b0..3` in c3 (float them with wrappedUpd) and story-style progress bars at y 300
// (`${id}-p0..5`, light the first n with wrappedBars; bars = false leaves them out).
function wrappedBG(id, c1, c2, c3 = '#FFFFFF', bars = true) {
  let s = `<defs><linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#${id}-g)"/>`;
  [[180, 520, 260], [900, 760, 320], [260, 1240, 300], [880, 1500, 240]].forEach(([x, y, r], i) => { s += `<g transform="translate(${x},${y})"><circle id="${id}-b${i}" r="${r}" fill="${c3}" opacity=".16"/></g>`; });
  if (bars) for (let i = 0; i < 6; i++) s += `<rect x="${90 + i * 152}" y="296" width="140" height="10" rx="5" fill="#fff" opacity=".35"/><rect id="${id}-p${i}" x="${90 + i * 152}" y="296" width="140" height="10" rx="5" fill="#fff" opacity="0"/>`;
  return s;
}
function wrappedUpd(id, t) { for (let i = 0; i < 4; i++) tf($(`${id}-b${i}`), Math.sin(t * .8 + i * 1.7) * 40, Math.cos(t * .6 + i) * 30, 1 + .06 * Math.sin(t * 1.3 + i)); }
function wrappedBars(id, n) { for (let i = 0; i < 6; i++) op($(`${id}-p${i}`), i < n ? 1 : 0); }
// faceTagLehengaSVG(id, sc, look): a lehenga on its hanger with a round tag at the hook that has a little face
// (laaliFaceSVG ids `${id}-…`, so laaliMood(id, t, mood) drives it: star eyes, sunglasses = 'cool', …)
function faceTagLehengaSVG(id, sc = 1, look = LAALI_LOOK) {
  return `<g id="${id}-sw"><g transform="scale(${sc})">${lehengaHangerSVG(id + '-h', look)}` +
    `<path d="M18,-86 Q60,-70 92,-40" fill="none" stroke="${OL}" stroke-width="3"/><g transform="translate(112,-20)"><circle r="46" fill="#FFF2DF" stroke="${OL}" stroke-width="4"/><circle cx="-28" cy="-28" r="6" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
    `<g transform="scale(.5)">${laaliFaceSVG(id)}</g></g></g></g>`;
}

// ===== Mera lehenga 9 shaadiyon mein (2026-12-07): the lehenga's travel kit, a TV, a passport =====
// PINK_LOOK: a pink lehenga look for laaliSVG / faceTagLehengaSVG (o.look), gold border and dupatta
const PINK_LOOK = { c: '#F06A9A', d: '#D14E80', b: C.gold, pattern: 'border', pc: '#F8D36A', dupatta: '#F8D36A' };
// travelBagSVG(col, sc): a tiny trolley suitcase with a pulled-up handle and two travel stickers, centred on its
// wheels' line (0,0); about 150 tall at sc 1
function travelBagSVG(col = '#2F8FA8', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-22,-112 V-160 H22 V-112" fill="none" stroke="${OL}" stroke-width="12" stroke-linejoin="round"/><path d="M-22,-112 V-160 H22 V-112" fill="none" stroke="#C9CDD2" stroke-width="5" stroke-linejoin="round"/>` +
    `<rect x="-54" y="-116" width="108" height="104" rx="18" fill="${col}" stroke="${OL}" stroke-width="5"/><path d="M-24,-108 V-20 M24,-108 V-20" stroke="${OL}" stroke-width="3" opacity=".35"/>` +
    `<circle cx="-30" cy="-84" r="13" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><text x="-30" y="-78" text-anchor="middle" font-size="14">✈</text>` +
    `<rect x="4" y="-52" width="40" height="24" rx="6" fill="#fff" stroke="${OL}" stroke-width="3" transform="rotate(-10 24 -40)"/><text x="24" y="-34" text-anchor="middle" font-family="Inter" font-weight="900" font-size="12" fill="${C.red}" transform="rotate(-10 24 -40)">RJT</text>` +
    `<circle cx="-34" cy="-4" r="9" fill="${OL}"/><circle cx="34" cy="-4" r="9" fill="${OL}"/></g>`;
}
// passportSVG(id, title): a little maroon booklet. `${id}-cl` = closed cover, `${id}-op` = the open spread with
// six stamp slots `${id}-s0..5` (fill / pop them); toggle with passportOpen(id, k) (k 0 closed → 1 open)
function passportSVG(id, title = 'SHAADI PASSPORT') {
  let s = `<g id="${id}-op" opacity="0"><rect x="-200" y="-130" width="400" height="260" rx="16" fill="#FFF8EC" stroke="${OL}" stroke-width="5"/><path d="M0,-126 V126" stroke="#E2CBA6" stroke-width="5"/>`;
  for (let i = 0; i < 6; i++) s += `<g transform="translate(${(i % 2 ? 100 : -100)},${-80 + Math.floor(i / 2) * 80})"><g id="${id}-s${i}"></g></g>`;
  s += `</g><g id="${id}-cl"><rect x="-100" y="-130" width="200" height="260" rx="16" fill="${C.red}" stroke="${OL}" stroke-width="5"/>` +
    `<circle cy="-10" r="40" fill="none" stroke="${C.gold}" stroke-width="5"/><text y="4" text-anchor="middle" font-size="40">💍</text>` +
    title.split(' ').map((w, i) => `<text y="${66 + i * 30}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="${C.gold}" letter-spacing="2">${w}</text>`).join('') + `</g>`;
  return s;
}
function passportOpen(id, k) {
  const a = Math.max(.02, 1 - 2 * k), b = Math.max(.02, 2 * k - 1);
  $(`${id}-cl`).setAttribute('transform', `scale(${a},1)`); op($(`${id}-cl`), k < .5 ? 1 : 0);
  $(`${id}-op`).setAttribute('transform', `scale(${b},1)`); op($(`${id}-op`), k >= .5 ? 1 : 0);
}
// tvSVG(id, w): a flat TV on a low wooden cabinet, centred on the cabinet's floor line (0,0). The screen `${id}-scr`
// shows soft moving colour blocks (tvUpd) and `${id}-glow` lights the room in front of it.
function tvSVG(id, w = 420) {
  const h = w * .58;
  return `<ellipse id="${id}-glow" cx="0" cy="${-h - 60}" rx="${w * .9}" ry="${w * .6}" fill="#BFE3FF" opacity=".25"/>` +
    `<rect x="${-w * .6}" y="-120" width="${w * 1.2}" height="120" rx="12" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><path d="M0,-110 V-10" stroke="${C.woodDark}" stroke-width="5"/>` +
    `<path d="M-40,-120 L-20,-150 H20 L40,-120" fill="#2A2A2A" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="${-w / 2}" y="${-150 - h}" width="${w}" height="${h}" rx="14" fill="#1E1715" stroke="${OL}" stroke-width="${OW}"/>` +
    `<clipPath id="${id}-cp"><rect x="${-w / 2 + 14}" y="${-136 - h}" width="${w - 28}" height="${h - 28}" rx="6"/></clipPath>` +
    `<g clip-path="url(#${id}-cp)"><rect x="${-w / 2}" y="${-150 - h}" width="${w}" height="${h}" fill="#3A2A5E"/><g id="${id}-scr">` +
    [['#E2384D', -90, -40, 90], ['#4F86C6', 60, 10, 110], ['#F8D36A', -10, 50, 70]].map(([c, x, y, r], i) => `<circle id="${id}-c${i}" cx="${x}" cy="${-150 - h / 2 + y}" r="${r}" fill="${c}" opacity=".55"/>`).join('') + `</g></g>`;
}
function tvUpd(id, t) { for (let i = 0; i < 3; i++) tf($(`${id}-c${i}`), Math.sin(t * (1.1 + i * .4) + i) * 50, Math.cos(t * (.9 + i * .3)) * 20); op($(`${id}-glow`), .2 + .08 * Math.sin(t * 5)); }

// ===== Mera Wedding Season Wrapped 2026 (2026-12-07): event icon badges, a row of outfit thumbnails, look frames =====
// eventIconsSVG(id, items, cols, gap): round badges [[emoji, label], …] in rows of `cols`, centred on (0,0); each
// `${id}-i${k}` (pop them in one by one: put data-t on them or scale with pop())
function eventIconsSVG(id, items, cols = 4, gap = 200) {
  const rows = Math.ceil(items.length / cols);
  return items.map(([e, label], k) => {
    const r = Math.floor(k / cols), n = Math.min(cols, items.length - r * cols), c = k - r * cols;
    const x = (c - (n - 1) / 2) * gap, y = (r - (rows - 1) / 2) * gap * 1.05;
    return `<g transform="translate(${x},${y})"><g id="${id}-i${k}"><circle r="74" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="22" text-anchor="middle" font-size="66">${e}</text>` +
      `<text y="112" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff" stroke="${OL}" stroke-width="5" paint-order="stroke">${label}</text></g></g>`;
  }).join('');
}
// thumbRowSVG(id, looks, s): outfit thumbnails in one row centred on (0,0) (looks = [[c, d], …]); each `${id}-i${k}`
// and a green tick badge `${id}-t${k}` on its corner (opacity 0; show it for "no repeat ✓")
function thumbRowSVG(id, looks, s = 118) {
  const gap = s + 12;
  return looks.map(([c, d], k) => `<g transform="translate(${(k - (looks.length - 1) / 2) * gap},0)"><g id="${id}-i${k}">${outfitTile(c, d, s)}` +
    `<g id="${id}-t${k}" opacity="0" transform="translate(${s / 2 - 10},${-s / 2 + 10})"><circle r="22" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M-10,0 l7,8 13,-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>`).join('');
}
// lookFrameSVG(label, w, h, bg): a polaroid-style frame centred on (0,0) with a coloured backdrop and a label strip at
// the bottom; draw a small stand() inside it (feet about h/2 - 55, scale about h / 1150)
function lookFrameSVG(label, w = 220, h = 300, bg = '#FFE3EC') {
  return `<rect x="${-w / 2 + 6}" y="${-h / 2 + 10}" width="${w}" height="${h}" rx="18" fill="${OL}" opacity=".2"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
    `<rect x="${-w / 2 + 12}" y="${-h / 2 + 12}" width="${w - 24}" height="${h - 74}" rx="10" fill="${bg}"/>` +
    `<text y="${h / 2 - 20}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${label}</text>`;
}

// ===== Papa: itna mehenga kyun liya (2026-12-07): Paisa Wasool Meter, an open newspaper, specs to take off =====
// paisaMeterSVG(id, h, goal): a big vertical thermometer "PAISA WASOOL METER", centred on its tube's x, bulb centre at
// (0,0), tube going up h, title above the flag. Fill with meterSet(id, k): k 0..1 fills the tube (red → gold), k > 1 = past the top:
// the tube glows gold and rays `${id}-ry` burst from the top. Goal flag at the top (`goal` text).
function paisaMeterSVG(id, h = 640, goal = 'Poora paisa 🎯') {
  const w = 74;
  let s = `<g id="${id}-ry" opacity="0" transform="translate(0,${-h - 10})">${[...Array(10)].map((_, i) => `<path transform="rotate(${-90 + (i - 4.5) * 20})" d="M70,0 L130,0" stroke="${C.gold}" stroke-width="12" stroke-linecap="round"/>`).join('')}</g>` +
    `<circle id="${id}-gl" cx="0" cy="${-h / 2}" r="${h * .55}" fill="${C.gold}" opacity="0"/>` +
    `<rect x="${-w / 2 - 8}" y="${-h - 8}" width="${w + 16}" height="${h + 8}" rx="${w / 2 + 8}" fill="#fff" stroke="${OL}" stroke-width="${OW + 1}"/>` +
    `<circle r="78" fill="#fff" stroke="${OL}" stroke-width="${OW + 1}"/>` +
    `<clipPath id="${id}-cp"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="${w / 2}"/></clipPath>` +
    `<g clip-path="url(#${id}-cp)"><rect id="${id}-f" x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#E2384D"/></g>` +
    `<circle id="${id}-b" r="62" fill="#E2384D"/><text y="22" text-anchor="middle" font-size="58">💰</text>`;
  for (let i = 1; i < 10; i++) s += `<path d="M${w / 2 + 8},${-i * h / 10} h${i % 5 ? 16 : 28}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<g transform="translate(0,${-h - 60})"><path d="M0,30 V-40" stroke="${OL}" stroke-width="6"/><path d="M0,-40 L110,-24 L0,-8 Z" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/></g>` +
    `<g transform="translate(-24,${-h - 64})"><text text-anchor="end" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}" stroke="#fff" stroke-width="8" paint-order="stroke">${goal}</text></g>` +
    `<g transform="translate(0,${-h - 150})"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.red}" stroke="#fff" stroke-width="8" paint-order="stroke">PAISA WASOOL</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.red}" stroke="#fff" stroke-width="8" paint-order="stroke">METER</text></g>`;
  return s;
}
const METER_H = {};
function meterSet(id, k, t = 0, h = 640) {
  const f = $(`${id}-f`); if (!f) return;
  const kk = clamp(k), y = -h * kk;
  f.setAttribute('y', y.toFixed(1)); f.setAttribute('height', (h * kk + 40).toFixed(1));
  const col = kk < .5 ? '#E2384D' : kk < .99 ? '#F29A2E' : C.gold;
  f.setAttribute('fill', k > 1 ? (Math.sin(t * 10) > 0 ? C.gold : '#FFE58A') : col); $(`${id}-b`).setAttribute('fill', k >= .99 ? C.gold : col);
  op($(`${id}-gl`), k > 1 ? .25 + .15 * Math.sin(t * 6) : 0);
  const r = $(`${id}-ry`); op(r, k > 1 ? 1 : 0); if (k > 1) tf(r, 0, -h - 10, 1 + .12 * Math.sin(t * 8));
}
// newspaperSVG(w, h): an open newspaper (front page facing us: masthead, headline bars, a photo box, columns), centred
function newspaperSVG(w = 300, h = 220) {
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="#F7F2E6" stroke="${OL}" stroke-width="5"/><path d="M0,${-h / 2} V${h / 2}" stroke="#D8CFBC" stroke-width="4"/>` +
    `<text x="${-w / 2 + 16}" y="${-h / 2 + 34}" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">SAMACHAR</text>` +
    `<rect x="${-w / 2 + 16}" y="${-h / 2 + 50}" width="${w / 2 - 32}" height="14" rx="4" fill="#5A5048"/><rect x="${-w / 2 + 16}" y="${-h / 2 + 76}" width="${w / 2 - 70}" height="60" rx="4" fill="#C9C0AE"/>` +
    [0, 1, 2, 3].map(i => `<rect x="${16}" y="${-h / 2 + 24 + i * 30}" width="${w / 2 - 34}" height="10" rx="5" fill="#B9AF9C"/><rect x="${-w / 2 + 16}" y="${-h / 2 + 150 + i * 16}" width="${w / 2 - 34}" height="8" rx="4" fill="#CFC6B4"/>`).join('');
}
// faceSpecsSVG(): round specs with the same shape as the look option glasses: true, centred between the eyes; put
// them at toScene(id, [0, -378]) scaled by the person's scale, and move them to a hand to "take them off"
function faceSpecsSVG() { return `<g fill="#DDEFF7" fill-opacity=".35" stroke="${OL}" stroke-width="5"><circle cx="-38" cy="0" r="27"/><circle cx="38" cy="0" r="27"/></g><path d="M-11,-2 Q0,-10 11,-2" fill="none" stroke="${OL}" stroke-width="5"/>`; }

// ===== Dream board vs Real life (2026-12-07): a generic pin-board app (our own look: no real app's name, logo or red) =====
// pinCardSVG(c, d, dup, w, h, bg): a saved "pin" card centred on (0,0): a dress form wearing a lookalike lehenga (c, d,
// dupatta dup) on a soft backdrop, a little saved-pin badge in the corner
function pinCardSVG(c, d, dup, w = 300, h = 420, bg = '#EFE6F7') {
  const sc = (h - 60) / 640;
  return `<rect x="${-w / 2 + 6}" y="${-h / 2 + 10}" width="${w}" height="${h}" rx="26" fill="${OL}" opacity=".18"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${bg}" stroke="${OL}" stroke-width="5"/>` +
    `<g transform="translate(0,${h / 2 - 22})">${mannequinSVG(c, d, dup, sc)}</g>` +
    `<g transform="translate(${w / 2 - 34},${-h / 2 + 34})"><circle r="22" fill="#7A4FA0" stroke="${OL}" stroke-width="3"/><text y="9" text-anchor="middle" font-size="24">📌</text></g>`;
}
// pinBoardScreen(id, pins, title): a generic dream-board app inside phoneSVG(id, 0, 0, 560, 1000, …): purple header
// with the title, then a two-column masonry of pins [[c, d, dup], …]; each pin `${id}-p${k}` (pop them in)
function pinBoardScreen(id, pins, title = 'My Dream Board 📌') {
  let s = `<rect x="-248" y="-468" width="496" height="936" rx="30" fill="#FBF7FF"/><path d="M-248,-430 Q-248,-468 -210,-468 L210,-468 Q248,-468 248,-430 L248,-370 L-248,-370 Z" fill="#7A4FA0"/>` +
    `<text y="-406" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">${title}</text>`;
  const hs = [300, 230, 250, 320, 280, 220], bgs = ['#EFE6F7', '#FFE3EC', '#E3F3EA', '#FFF1C2', '#E0F0F5', '#FCE4D6'];
  const col = [-350, -350];
  pins.forEach(([c, d, dup], k) => { const i = k % 2, h = hs[k % hs.length], x = i ? 118 : -118, y = col[i] + h / 2 + 14; col[i] += h + 14;
    s += `<g transform="translate(${x},${y})"><g id="${id}-p${k}">${pinCardSVG(c, d, dup, 220, h, bgs[k % bgs.length])}</g></g>`; });
  return s;
}

// ===== Mummy kharcha mat karo (2026-12-08) =====
// steelTrunkSVG(id, w): an old steel trunk, base on (0,0), w wide; faded folded sarees inside; open it with trunkOpen(id, k)
// (the lid `${id}-lid` folds up, its lining `${id}-lidIn` rises behind)
function steelTrunkSVG(id, w = 440, cols = ['#C9B8A6', '#B7C2B0', '#D2B5B5', '#BFB3CC']) {
  const h = 190, x0 = -w / 2;
  let s = `<g id="${id}"><g id="${id}-lidIn" transform="scale(1,0)"><rect x="${x0 + 6}" y="${-h - 150}" width="${w - 12}" height="150" rx="10" fill="#6E7780" stroke="${OL}" stroke-width="${OW}"/><rect x="${x0 + 26}" y="${-h - 130}" width="${w - 52}" height="110" rx="6" fill="#8A939C"/></g>`;
  s += cols.map((c, i) => `<rect x="${x0 + 30 + i * (w - 60) / cols.length}" y="${-h - 34 + (i % 2) * 6}" width="${(w - 60) / cols.length - 6}" height="44" rx="6" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M${x0 + 34 + i * (w - 60) / cols.length},${-h - 22 + (i % 2) * 6} h${(w - 60) / cols.length - 14}" stroke="#E8DCC4" stroke-width="5"/>`).join('');
  s += `<rect x="${x0}" y="${-h}" width="${w}" height="${h}" rx="10" fill="#A7B0B9" stroke="${OL}" stroke-width="${OW}"/>`;
  s += [.25, .5, .75].map(k => `<path d="M${x0 + w * k},${-h + 6} V-6" stroke="#8C959E" stroke-width="6"/>`).join('');
  s += `<path d="M${x0 + 6},${-h + 60} H${-x0 - 6}" stroke="#8C959E" stroke-width="6"/>`;
  s += [x0 + 4, -x0 - 44].map(x => `<rect x="${x}" y="-44" width="40" height="40" rx="6" fill="#C9A24A" stroke="${OL}" stroke-width="3"/>`).join('');
  s += `<g id="${id}-lid"><rect x="${x0 - 8}" y="${-h - 44}" width="${w + 16}" height="48" rx="12" fill="#B9C2CB" stroke="${OL}" stroke-width="${OW}"/><rect x="-26" y="${-h - 6}" width="52" height="40" rx="6" fill="#C9A24A" stroke="${OL}" stroke-width="3"/></g>`;
  return s + `</g>`;
}
function trunkOpen(id, k) {
  k = clamp(k); const h = 190;
  tf($(id + '-lid'), 0, 0, 1, 0, 0, -h, Math.max(0.001, 1 - k * 2));
  tf($(id + '-lidIn'), 0, 0, 1, 0, 0, -h, Math.max(0.001, k * 2 - 1));
  op($(id + '-lid'), k < .5 ? 1 : 0);
}
// sareeMannequinSVG(c, d, b, pallu, sc): a mannequin dressed in a saree (pleated skirt + pallu over the shoulder), base on (0,0)
function sareeMannequinSVG(c, d, b = C.gold, pallu = c, sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-40,0 H40 M0,0 V-60" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>` +
    sareeSkirtSVG({ c, d, b, saree: true, sw: 160, h: 300 }, 0, -380, .95) +
    `<path d="M-70,-470 Q-80,-520 -50,-540 L50,-540 Q80,-520 70,-470 L60,-380 L-60,-380 Z" fill="${d}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<circle cy="-570" r="30" fill="#E8E2D8" stroke="${OL}" stroke-width="${OW}"/><path d="M0,-600 V-620" stroke="${OL}" stroke-width="8"/>` +
    `<path d="M-56,-540 Q-20,-540 60,-380 L20,-380 Q-30,-480 -66,-500 Z" fill="${pallu}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-56,-540 Q-20,-540 60,-380" fill="none" stroke="${b}" stroke-width="7"/>` +
    `<path d="M50,-540 Q120,-380 104,-150 L70,-156 Q86,-380 30,-536 Z" fill="${pallu}" stroke="${OL}" stroke-width="4"/><path d="M104,-150 L70,-156" stroke="${b}" stroke-width="9"/></g>`;
}
// curtainPairSVG(id, col): two full-height curtains that meet in the middle of the frame; curtainOpen(id, k) pulls them aside
function curtainPairSVG(id, col = C.red, dark = '#6E0A0C') {
  const panel = (sd) => { const x0 = sd < 0 ? 0 : W, x1 = W / 2; let s = `<path d="M${x0},0 L${x1},0 L${x1},${H} L${x0},${H} Z" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>`;
    for (let k = 1; k < 6; k++) s += `<path d="M${lerp(x0, x1, k / 6)},0 V${H}" stroke="${dark}" stroke-width="8" opacity=".45"/>`; return s; };
  return `<g id="${id}-L">${panel(-1)}</g><g id="${id}-R">${panel(1)}</g><rect x="0" y="0" width="${W}" height="40" fill="${C.goldTan}" stroke="${OL}" stroke-width="4"/>`;
}
function curtainOpen(id, k) { k = E.io(clamp(k)); tf($(id + '-L'), 0, 0, lerp(1, .12, k), 0, 0, 0, 1); tf($(id + '-R'), 0, 0, lerp(1, .12, k), 0, W, 0, 1); }

// ===== Dost ki shaadi, 1 kurta (2026-12-08) =====
// chairClothesSVG(x, y, sc): a wooden chair heaped with clothes (a tee hanging off the back, jeans over the seat), feet on y
function chairClothesSVG(x, y, sc = 1) {
  return `<g transform="translate(${x},${y}) scale(${sc})">` +
    `<path d="M-90,0 V-170 M90,0 V-170 M-90,-170 H90 M-80,-170 V-400 M80,-170 V-400" stroke="${C.woodDark}" stroke-width="18" stroke-linecap="round"/>` +
    `<rect x="-100" y="-190" width="200" height="30" rx="8" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="-92" y="-410" width="184" height="40" rx="10" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-60,-400 L60,-400 L74,-300 L40,-310 L36,-230 L-36,-230 L-40,-310 L-74,-300 Z" fill="#E07B39" stroke="${OL}" stroke-width="5" stroke-linejoin="round" transform="rotate(-8,0,-400)"/>` +
    `<path d="M-110,-200 Q-40,-240 60,-196 L100,-150 Q120,-60 96,-20 L70,-24 Q80,-90 54,-150 Q-20,-180 -100,-160 Z" fill="#4A6FA5" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-120,-196 Q-150,-120 -130,-60 L-108,-64 Q-118,-120 -96,-186 Z" fill="#F2EADF" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M150,-6 q20,-26 50,-10 q16,10 -6,16 Z" fill="#F7F3EC" stroke="${OL}" stroke-width="4"/></g>`;
}
// crumpledKurtaSVG(c, d): a creased kurta held up by the shoulders (top centre on (0,0)), about 220 tall
function crumpledKurtaSVG(c = '#F2EADF', d = '#D8CDBE') {
  return `<path d="M-60,0 L-20,-6 Q0,14 20,-6 L60,0 L110,40 L90,80 L66,64 L72,200 Q30,214 0,204 Q-34,216 -70,206 L-62,64 L-90,82 L-112,42 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-40,60 l18,22 l-14,18 l20,20 M30,70 l-16,24 l18,14 l-12,26 M-10,150 l14,16 l-10,14" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/><path d="M0,10 V70" stroke="${d}" stroke-width="5"/>`;
}
// chandelierSVG(x, y, sc): a gold chandelier hanging from the top (chain to y), crystals and candle glows; `.twinkle` drops
function chandelierSVG(x, y, sc = 1) {
  let s = `<g transform="translate(${x},${y}) scale(${sc})"><path d="M0,-${y / sc} V-60" stroke="#C9A24A" stroke-width="8"/><circle cx="0" cy="40" r="170" fill="url(#glow)" opacity=".9"/>`;
  s += `<path d="M-200,40 Q0,150 200,40" fill="none" stroke="#C9A24A" stroke-width="12"/><path d="M-130,-10 Q0,70 130,-10" fill="none" stroke="#C9A24A" stroke-width="10"/><circle cy="-50" r="24" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`;
  for (let i = -3; i <= 3; i++) { const cx = i * 64, cy = 40 + (1 - Math.abs(i) / 3) * 50; s += `<path d="M${cx},${cy} V${cy - 46}" stroke="#FFF2DF" stroke-width="12" stroke-linecap="round"/><path d="M${cx},${cy - 66} q8,10 0,18 q-8,-8 0,-18 Z" fill="#FFD36A"/>` +
    `<path class="twinkle" d="M${cx},${cy + 10} l10,22 l-10,22 l-10,-22 Z" fill="#DDF2FF" stroke="${OL}" stroke-width="2.5"/>`; }
  return s + `</g>`;
}
// receptionBG(id): an evening reception hall: deep blue walls with gold panels, a chandelier, a polished floor
function receptionBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#1F2B4D"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#26355C"/>`;
  for (const x of [120, 400, 680, 960]) s += `<rect x="${x - 90}" y="380" width="180" height="${FLOOR - 720}" rx="14" fill="none" stroke="#C9A24A" stroke-width="5" opacity=".7"/>`;
  s += chandelierSVG(540, 300, 1) + fairyLightsSVG(560);
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#3A2F45"/><path d="M0,${FLOOR + 60} H${W} M0,${FLOOR + 180} H${W}" stroke="#55486A" stroke-width="5"/><rect x="-10" y="${FLOOR - 14}" width="${W + 20}" height="18" fill="#C9A24A" stroke="${OL}" stroke-width="4"/>`;
  return s;
}
// ===== Makeup artist: chauthi baar (2026-12-09) =====
// makeupBrushSVG(len, tip): a makeup brush, handle end at (0,0), bristles pointing up (held in a hand with atHand)
function makeupBrushSVG(len = 120, tip = '#E8A0A8') {
  return `<rect x="-7" y="${-len * .62}" width="14" height="${len * .62}" rx="7" fill="#2E2E33" stroke="${OL}" stroke-width="3"/>` +
    `<rect x="-9" y="${-len * .78}" width="18" height="${len * .18}" rx="3" fill="#D8C08A" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M-10,${-len * .78} Q-16,${-len * .95} 0,${-len} Q16,${-len * .95} 10,${-len * .78} Z" fill="${tip}" stroke="${OL}" stroke-width="3"/>`;
}
// vanityMirrorSVG(id, x, y, w, h): a make-up mirror on the wall with round bulbs all round; (x, y) = bottom centre.
// The glass `${id}-glass` is plain (no reflection: a half reflection looks creepy, Hetvi round 1). `${id}-glow` = bulb glow.
function vanityMirrorSVG(id, x, y, w = 460, h = 520) {
  let s = `<g id="${id}" transform="translate(${x},${y})"><rect x="${-w / 2 - 34}" y="${-h - 34}" width="${w + 68}" height="${h + 68}" rx="30" fill="#F4E6D2" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect id="${id}-glass" x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="16" fill="#DCEBF0" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M${-w / 2 + 50},${-h + 90} L${-w / 2 + 130},${-h + 10} M${-w / 2 + 50},${-h + 170} L${-w / 2 + 210},${-h + 10}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".7"/>`;
  const bulbs = [];
  for (let k = 0; k < 5; k++) bulbs.push([-w / 2 + 30 + k * (w - 60) / 4, -h - 17]);
  for (let k = 0; k < 4; k++) { const yy = -h + 70 + k * (h - 110) / 3; bulbs.push([-w / 2 - 17, yy], [w / 2 + 17, yy]); }
  s += `<g id="${id}-glow" opacity=".9">` + bulbs.map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="40" fill="url(#glow)"/>`).join('') + `</g>`;
  s += bulbs.map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="17" fill="#FFF6D6" stroke="${OL}" stroke-width="3"/><circle cx="${bx - 5}" cy="${by - 5}" r="5" fill="#fff"/>`).join('');
  return s + `</g>`;
}
// makeupTableSVG(x, y, w): a dressing table (top at y) with a brush cup, two palettes, lipsticks and a perfume bottle
function makeupTableSVG(x, y, w = 640) {
  let s = `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="0" width="${w}" height="${FLOOR - y + 10}" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 - 20}" y="-16" width="${w + 40}" height="28" rx="8" fill="#F4E6D2" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 + 30}" y="50" width="${w / 2 - 50}" height="80" rx="8" fill="${C.wood}" stroke="${OL}" stroke-width="4"/><rect x="20" y="50" width="${w / 2 - 50}" height="80" rx="8" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="${-w / 4 + 10}" cy="90" r="9" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><circle cx="${w / 4 - 10}" cy="90" r="9" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  const cx = -w / 2 + 80;
  s += [['#E8A0A8', -16, -8], ['#C98B62', 0, 4], ['#F2C14E', 16, 10], ['#B9A2DB', 6, -6]].map(([c, dx, r]) => `<g transform="translate(${cx + dx},-30) rotate(${r})">${makeupBrushSVG(110, c)}</g>`).join('') +
    `<path d="M${cx - 36},-80 L${cx + 36},-80 L${cx + 28},-16 L${cx - 28},-16 Z" fill="${C.pink}" stroke="${OL}" stroke-width="4"/>`;
  const pal = (px, cols) => `<rect x="${px - 70}" y="-46" width="140" height="30" rx="8" fill="#2E2E33" stroke="${OL}" stroke-width="4"/>` + cols.map((c, i) => `<circle cx="${px - 48 + i * 32}" cy="-31" r="10" fill="${c}"/>`).join('');
  s += pal(-60, ['#C77F6A', '#E8A0A8', '#B3202A', '#F2C14E']) + pal(110, ['#8E5A3C', '#D9A52E', '#7A1F3D', '#F4D6C6']);
  s += [[200, '#B3202A'], [228, '#7A1F3D'], [256, '#D9577A']].map(([lx, c]) => `<rect x="${lx - 9}" y="-52" width="18" height="36" rx="3" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><path d="M${lx - 7},-52 L${lx - 7},-70 L${lx + 7},-78 L${lx + 7},-52 Z" fill="${c}" stroke="${OL}" stroke-width="3"/>`).join('');
  s += `<rect x="${w / 2 - 70}" y="-84" width="44" height="68" rx="12" fill="#F4B9C8" stroke="${OL}" stroke-width="4" opacity=".9"/><rect x="${w / 2 - 58}" y="-104" width="20" height="22" rx="4" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  return s + `</g>`;
}
// dupattaRackSVG(x, y, cols): a slim stand with dupattas draped over the rail (y = floor)
function dupattaRackSVG(x, y, cols = ['#E8C25E', '#F4A6C0', '#7A1F3D']) {
  let s = `<g transform="translate(${x},${y})"><path d="M-110,0 V-560 M110,0 V-560" stroke="${OL}" stroke-width="16"/><path d="M-110,0 V-560 M110,0 V-560" stroke="${C.goldTan}" stroke-width="8"/>` +
    `<path d="M-130,-560 H130" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><path d="M-130,-560 H130" stroke="${C.goldTan}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M-150,0 H-70 M70,0 H150" stroke="${OL}" stroke-width="14" stroke-linecap="round"/>`;
  cols.forEach((c, i) => {
    const dx = -70 + i * 70, l = 300 + (i % 2) * 70;
    s += `<path d="M${dx - 34},-560 Q${dx - 44},${-560 + l * .5} ${dx - 30},${-560 + l} L${dx + 30},${-560 + l} Q${dx + 44},${-560 + l * .5} ${dx + 34},-560 Z" fill="${c}" stroke="${OL}" stroke-width="4"/>` +
      `<path d="M${dx - 30},${-560 + l - 16} H${dx + 30}" stroke="${C.gold}" stroke-width="8"/>` + [...Array(4)].map((_, k) => `<path d="M${dx - 22 + k * 15},${-560 + l} v18" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>`).join('');
  });
  return s + `</g>`;
}
// bridalRoomBG(id, o): a bridal getting-ready room: blush-pink wall, marigold string on top, the bulb mirror (`${id}-m`)
// over a make-up table (o.mx, default 400), a dupatta rack (o.rx, default 930; o.noRack hides it), warm floor.
function bridalRoomBG(id, o = {}) {
  const mx = o.mx || 400;
  let s = wallSVG(o.wall || '#F7D6DA', o.low || '#EFC0C7').replace('stroke="#E2CBA6"', 'stroke="#E3A9B2"');
  s += toranSVG(W, 0) + `<g transform="translate(0,64)">${toranSVG(W, 0)}</g>`;
  s += vanityMirrorSVG(id + '-m', mx, 900, 440, 470) + makeupTableSVG(mx, 990, 620);
  if (!o.noRack) s += dupattaRackSVG(o.rx || 930, FLOOR + 10);
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${o.floor || '#C98F7A'}"/><path d="M0,${FLOOR + 90} H${W} M0,${FLOOR + 230} H${W}" stroke="#B37A66" stroke-width="5"/><rect x="-10" y="${FLOOR - 14}" width="${W + 20}" height="18" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`;
  return s;
}
// portfolioPhoneSVG(id, photos, title, w): a phone showing a make-up artist's portfolio; photos (each drawn in a 400x500
// box centred on 0,0) show one at a time with dslrShow(id, n, i, k) (ids `${id}-p0…`, counter `${id}-n`).
function portfolioPhoneSVG(id, photos = [], title = 'Komal Makeup ✨', w = 560) {
  const h = w * 1.78, fw = w - 80, fh = fw * 1.25;
  const inner = `<rect x="${-w / 2 + 16}" y="${-h / 2 + 70}" width="${w - 32}" height="90" fill="${C.pinkDark}"/>` +
    `<text x="0" y="${-h / 2 + 128}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">${title}</text>` +
    `<text x="0" y="${-h / 2 + 210}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="${C.text}">Portfolio 💄</text>` +
    `<defs><clipPath id="${id}-cl"><rect x="${-fw / 2}" y="${-fh / 2 + 40}" width="${fw}" height="${fh}" rx="18"/></clipPath></defs>` +
    `<rect x="${-fw / 2}" y="${-fh / 2 + 40}" width="${fw}" height="${fh}" rx="18" fill="#EEE"/><g clip-path="url(#${id}-cl)"><g transform="translate(0,40) scale(${(fw / 400).toFixed(3)})">` +
    photos.map((ph, i) => `<g id="${id}-p${i}" opacity="0">${ph}</g>`).join('') + `</g></g>` +
    `<rect x="${-fw / 2}" y="${-fh / 2 + 40}" width="${fw}" height="${fh}" rx="18" fill="none" stroke="${OL}" stroke-width="4"/>` +
    `<text id="${id}-n" x="0" y="${fh / 2 + 110}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}"></text>`;
  return phoneSVG(id + '-ph', 0, 0, w, h, inner);
}
// ===== Sangeet se pehle chai (2026-12-09) =====
// teaCupSVG(steam): a white cup and saucer of chai, (0,0) = saucer centre; o.steam adds swaying steam
function teaCupSVG(steam = true) {
  return (steam ? `<g class="sway"><path d="M-12,-64 q-12,-16 0,-32 q12,-16 0,-32 M12,-64 q-12,-16 0,-32 q12,-16 0,-32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/></g>` : '') +
    `<ellipse cx="0" cy="6" rx="62" ry="14" fill="#FFFFFF" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M38,-40 q28,0 28,18 q0,18 -30,18" fill="none" stroke="${OL}" stroke-width="12"/><path d="M38,-40 q28,0 28,18 q0,18 -30,18" fill="none" stroke="#FFFFFF" stroke-width="5"/>` +
    `<path d="M-42,-50 L42,-50 L34,0 Q0,10 -34,0 Z" fill="#FFFFFF" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<ellipse cx="0" cy="-50" rx="42" ry="10" fill="#B9773F" stroke="${OL}" stroke-width="4"/><path d="M-30,-26 H30" stroke="${C.red}" stroke-width="5" opacity=".7"/>`;
}
// chaiTraySVG(n): a steel tray with n cups of chai, (0,0) = tray centre (hold it in both hands)
function chaiTraySVG(n = 3) {
  let s = `<ellipse cx="0" cy="10" rx="150" ry="22" fill="#C9CED4" stroke="${OL}" stroke-width="4"/><ellipse cx="0" cy="4" rx="134" ry="15" fill="#E3E7EB"/>`;
  for (let i = 0; i < n; i++) s += `<g transform="translate(${(i - (n - 1) / 2) * 90},0) scale(.62)">${teaCupSVG(false)}</g>`;
  return s;
}
// chaiSplashSVG(id): a chai splash for a cloth: drops `${id}-d0..5` (fly out with splashUpd) and a brown stain
// `${id}-st` that spreads (scale 0 → 1). Draw it on top of the skirt, centred on the hit point.
function chaiSplashSVG(id) {
  const stain = `<path d="M-90,-20 Q-110,-70 -60,-80 Q-30,-120 10,-90 Q60,-110 80,-60 Q120,-40 100,10 Q120,60 70,70 Q40,110 0,80 Q-40,110 -70,70 Q-120,60 -100,20 Q-120,0 -90,-20 Z" fill="#8A5A2B" opacity=".85" stroke="#6B4320" stroke-width="4"/>` +
    `<path d="M-40,-30 Q-10,-50 30,-30 Q50,0 20,30 Q-20,50 -40,20 Z" fill="#6B4320" opacity=".45"/><circle cx="110" cy="80" r="16" fill="#8A5A2B" opacity=".85"/><circle cx="-120" cy="70" r="12" fill="#8A5A2B" opacity=".85"/><circle cx="60" cy="130" r="18" fill="#8A5A2B" opacity=".85"/>`;
  let s = `<g id="${id}-st" transform="scale(0)">${stain}</g>`;
  for (let i = 0; i < 6; i++) s += `<path id="${id}-d${i}" d="M0,-14 Q12,4 0,14 Q-12,4 0,-14 Z" fill="#9A6331" stroke="${OL}" stroke-width="3" opacity="0"/>`;
  return s;
}
// splashUpd(id, t, t0): drops burst out and fall for 0.7 s after t0; the stain spreads over 0.9 s
function splashUpd(id, t, t0) {
  const k = t - t0;
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .5, d = clamp(k / .7); op($(`${id}-d${i}`), k > 0 && k < .7 ? 1 : 0); tf($(`${id}-d${i}`), Math.cos(a) * 170 * d, Math.sin(a) * 150 * d + 260 * d * d, 1, (i - 2.5) * 20); }
  const st = $(id + '-st'); if (st) tf(st, 0, 0, E.out(clamp(k / .9)));
}
// callScreenSVG(name, sub): a phone-call screen (for phoneSVG 560 x 1000): avatar, name, call timer, red hang-up button
function callScreenSVG(name = 'Dry Cleaner', sub = 'Calling… 00:12', emoji = '👔') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#2F3B4C"/>` +
    `<circle cx="0" cy="-230" r="110" fill="#5E7A99" stroke="#fff" stroke-width="6"/><text x="0" y="-195" text-anchor="middle" font-size="110">${emoji}</text>` +
    `<text x="0" y="-60" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="#fff">${name}</text>` +
    `<text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="700" font-size="32" fill="#C9D6E4">${sub}</text>` +
    `<circle cx="0" cy="330" r="62" fill="#E5484D" stroke="#fff" stroke-width="5"/><path d="M-34,336 q34,-26 68,0 l-8,14 q-26,-14 -52,0 Z" fill="#fff"/>`;
}
// discoBallSVG(id): a mirror disco ball on a string, (0,0) = ball centre; `${id}-sp` holds sparkles (rotate it to spin)
function discoBallSVG(id, r = 70) {
  let s = `<path d="M0,${-r - 400} V${-r}" stroke="${OL}" stroke-width="5"/><circle r="${r}" fill="#B9C3CE" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let i = -3; i <= 3; i++) s += `<path d="M${-Math.sqrt(r * r - (i * r / 4) ** 2)},${i * r / 4} H${Math.sqrt(r * r - (i * r / 4) ** 2)}" stroke="#7F8C99" stroke-width="3"/>`;
  for (let i = -3; i <= 3; i++) s += `<path d="M${i * r / 4},${-r * .97} Q${i * r / 2.6},0 ${i * r / 4},${r * .97}" fill="none" stroke="#7F8C99" stroke-width="3"/>`;
  s += `<circle cx="${-r * .35}" cy="${-r * .35}" r="${r * .22}" fill="#fff" opacity=".8"/>`;
  s += `<g id="${id}-sp">` + [...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `<circle cx="${Math.cos(a) * r * 2.4}" cy="${Math.sin(a) * r * 2.4}" r="${8 + (i % 3) * 4}" fill="${['#F7C548', '#F49AB8', '#8FD3E8', '#B7F0A0'][i % 4]}" opacity=".85"/>`; }).join('') + `</g>`;
  return s;
}
// discoStageBG(id): sangeetStageBG + a disco ball (`${id}-db`) and a neon "SANGEET NIGHT" sign; animate with discoUpd
function discoStageBG(id, sign = 'SANGEET NIGHT') {
  return sangeetStageBG(id) + `<g transform="translate(540,470)">${discoBallSVG(id + '-db')}</g>` +
    `<g transform="translate(540,250)"><rect x="-260" y="-48" width="520" height="96" rx="48" fill="#1C1030" stroke="#F49AB8" stroke-width="8"/><rect x="-260" y="-48" width="520" height="96" rx="48" fill="none" stroke="#F49AB8" stroke-width="22" opacity=".25"/>` +
    `<text id="${id}-neon" y="17" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="#FFE1EE" letter-spacing="4">${sign}</text></g>`;
}
function discoUpd(id, t) { stageSway(id, t); tf($(id + '-db-sp'), 0, 0, 1, t * 40); op($(id + '-neon'), .75 + .25 * Math.sin(t * 7)); }
// ===== Aunty: papa ki kamaai (2026-12-09) =====
// spoonSVG(): a steel spoon, handle end at (0,0), bowl pointing up (hold it in a fist with atHand, rotate to point)
function spoonSVG(len = 120) {
  return `<rect x="-6" y="${-len * .7}" width="12" height="${len * .7}" rx="6" fill="#D8DEE4" stroke="${OL}" stroke-width="3"/>` +
    `<ellipse cx="0" cy="${-len * .82}" rx="18" ry="26" fill="#D8DEE4" stroke="${OL}" stroke-width="3"/><ellipse cx="-5" cy="${-len * .86}" rx="5" ry="9" fill="#fff" opacity=".8"/>`;
}
// buffetCounterSVG(x, y, w): a buffet counter (top at y) with a skirted cloth, steel chafing dishes with lids and steam
function buffetCounterSVG(x, y, w = 700) {
  let s = `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="0" width="${w}" height="${FLOOR - y + 10}" fill="#F7E7C6" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${-w / 2},0 ${[...Array(10)].map((_, i) => `Q${-w / 2 + (i + .5) * w / 10},60 ${-w / 2 + (i + 1) * w / 10},0`).join(' ')}" fill="#C0262D" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="${-w / 2 - 14}" y="-14" width="${w + 28}" height="22" rx="8" fill="#FFFDF7" stroke="${OL}" stroke-width="4"/>`;
  const n = Math.max(2, Math.round(w / 200));
  for (let i = 0; i < n; i++) {
    const dx = -w / 2 + (i + .5) * w / n;
    s += `<g transform="translate(${dx},-14)"><rect x="-70" y="-50" width="140" height="50" rx="8" fill="#C9CED4" stroke="${OL}" stroke-width="4"/><path d="M-66,-50 Q0,-110 66,-50 Z" fill="#E3E7EB" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-84" r="9" fill="#C9CED4" stroke="${OL}" stroke-width="3"/>` +
      `<g class="sway"><path d="M-20,-104 q-10,-14 0,-28 q10,-14 0,-28 M20,-104 q-10,-14 0,-28 q10,-14 0,-28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g></g>`;
  }
  return s + `</g>`;
}
// marigoldCanopySVG(y): a shamiana / canopy roof of marigold-and-white drapes with hanging marigold strings
function marigoldCanopySVG(y = 0) {
  let s = '';
  for (let i = 0; i < 8; i++) { const x0 = i * W / 8, x1 = (i + 1) * W / 8; s += `<path d="M${x0},${y} Q${(x0 + x1) / 2},${y + 120} ${x1},${y} Z" fill="${i % 2 ? '#FFF6E6' : C.marigold}" stroke="${OL}" stroke-width="4"/>`; }
  for (let i = 0; i <= 8; i++) { const x = i * W / 8; for (let k = 0; k < 6; k++) s += `<circle cx="${x}" cy="${y + 20 + k * 34}" r="${k === 5 ? 12 : 15}" fill="${k % 2 ? '#E8962E' : C.marigold}" stroke="${OL}" stroke-width="3"/>`; }
  return s;
}
// lunchAreaBG(id, o): a wedding lunch area under a marigold canopy: warm wall, two round tables in the back with
// guests' heads (o.guests, `${id}-g0..3` to turn), a buffet counter (o.buffetX, default 820; o.noBuffet hides it)
function lunchAreaBG(id, o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#F8E6CC"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#F1D6B4"/>` + marigoldCanopySVG(0) + fairyLightsSVG(250);
  if (!o.noBuffet) s += buffetCounterSVG(o.buffetX || 820, FLOOR - 240, 520);
  if (o.guests !== false) {
    const G = [[150, '#2F7F7A', '#1E140F'], [330, '#F2C14E', '#3A2A22'], [620, '#7A4FA0', '#2A1A14'], [800, '#E8822E', '#5A5550']];
    G.forEach(([gx, top, hair], i) => {
      s += `<g transform="translate(${gx},${FLOOR - 250})"><g id="${id}-g${i}"><path d="M-60,110 Q-60,30 0,30 Q60,30 60,110 Z" fill="${top}" stroke="${OL}" stroke-width="4"/>` +
        `<circle cx="0" cy="-10" r="44" fill="#C98B62" stroke="${OL}" stroke-width="4"/><path d="M-46,-14 Q-40,-62 0,-60 Q40,-62 46,-14 Q30,-40 0,-40 Q-30,-40 -46,-14 Z" fill="${hair}"/>` +
        `<g id="${id}-g${i}-e" opacity="0"><circle cx="-14" cy="-6" r="5" fill="${OL}"/><circle cx="14" cy="-6" r="5" fill="${OL}"/><ellipse cx="0" cy="16" rx="7" ry="9" fill="#6E2A22"/></g></g></g>`;
    });
    s += roundTableSVG(240, FLOOR - 140, 380, '#FFF6E6') + roundTableSVG(710, FLOOR - 140, 380, '#FFF6E6');
  }
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#C9A27A"/>`;
  for (let x = 0; x < W + 200; x += 180) s += `<path d="M${x},${FLOOR} L${x - 120},${H}" stroke="#B48C64" stroke-width="5"/>`;
  return s;
}
// guestsTurn(id, k): the back-row guests turn round to look (0 = backs, 1 = faces showing)
function guestsTurn(id, k) { for (let i = 0; i < 4; i++) op($(`${id}-g${i}-e`), clamp(k * 1.5 - i * .15)); }
// rentalsScreen(id, looks, o): a "My Rentals" list for phoneSVG(…, 560, 1000): 5 rows (`${id}-r0..`) each with a
// lehenga thumb, a label and a green "Rented ✓" (o.tag changes it); o.mystery shows the "? ? ?" header with `${id}-real` hidden.
function rentalsScreen(id, looks, labels, o = {}) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + (o.mystery ? arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` : arHeader()) +
    `<text x="-220" y="-330" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">My Rentals 🛍️</text>`;
  looks.forEach((lk, i) => {
    const y = -250 + i * 150;
    s += `<g id="${id}-r${i}" opacity="0" transform="translate(0,${y})"><rect x="-230" y="0" width="460" height="130" rx="20" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
      `<rect x="-216" y="12" width="106" height="106" rx="12" fill="#FFF2DF"/><g transform="translate(-163,38)">${lehengaHangerSVG('', lk, .24)}</g>` +
      `<text x="-90" y="58" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">${labels[i]}</text>` +
      `<rect x="-90" y="76" width="160" height="38" rx="19" fill="${C.emerald}"/><text x="-10" y="103" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#fff">${o.tag || 'Rented ✓'}</text></g>`;
  });
  return s;
}
// ===== Ex ki shaadi (2026-12-09) =====
// girlsBedroomBG(id): a girl's bedroom: pastel yellow wall, a window, posters, fairy lights, a bed with pillows (left)
// and a polka-dot rug. o.noBed hides the bed.
function girlsBedroomBG(id, o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#FBEFB8"/><rect y="${FLOOR - 260}" width="${W}" height="260" fill="#F6E3A0"/>` +
    windowSVG(760, 430, 220, 260, { night: false, curtain: '#F4B9C8' }) +
    `<g transform="translate(250,560) rotate(-4)"><rect x="-80" y="-100" width="160" height="200" rx="8" fill="#BFE3D8" stroke="${OL}" stroke-width="5"/><circle cx="0" cy="-20" r="40" fill="#F49AB8"/><text y="70" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">GOOD VIBES</text></g>` +
    `<g transform="translate(450,520) rotate(5)"><rect x="-60" y="-70" width="120" height="140" rx="8" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M-30,10 Q0,-40 30,10 Z" fill="#F2C14E"/></g>` +
    fairyLightsSVG(300) + fairyLightsSVG(370);
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#E8C9A0"/><ellipse cx="560" cy="${FLOOR + 170}" rx="420" ry="90" fill="#F4B9C8" stroke="${OL}" stroke-width="5"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${220 + i * 85}" cy="${FLOOR + 150 + (i % 2) * 40}" r="12" fill="#fff" opacity=".8"/>`;
  if (!o.noBed) s += `<g id="${id}-bed">${bedSVG(o.bedX || 260, FLOOR - 120, 520, '#9CCDEB')}</g>`;
  return s;
}
// inviteScreen(a, b): a phone screen (for phoneSVG 560x1000) with a wedding e-invite "<a> weds <b> 💍"
function inviteScreen(a, b) {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#7A1B2A"/><rect x="-224" y="-430" width="448" height="860" rx="24" fill="none" stroke="${C.gold}" stroke-width="6"/>` +
    `<g transform="translate(0,-250)"><path d="M-60,-30 Q-70,40 0,50 Q70,40 60,-30 Z" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><path d="M-26,-30 Q0,-90 26,-30" fill="#3E8E4A" stroke="${OL}" stroke-width="4"/></g>` +
    `<text y="-90" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#F6D58E">SHUBH VIVAH</text>` +
    `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="72" fill="#fff">${a}</text>` +
    `<text y="90" text-anchor="middle" font-family="Inter" font-weight="700" font-size="40" fill="#F6D58E">weds</text>` +
    `<text y="180" text-anchor="middle" font-family="Inter" font-weight="900" font-size="72" fill="#fff">${b} 💍</text>` +
    `<text y="300" text-anchor="middle" font-family="Inter" font-weight="700" font-size="28" fill="#F6D58E">You are invited ✨</text>`;
}
// jaimalaSVG(w): a wedding garland of white and rose flowers hanging as a U from two hands w apart; (0,0) = mid-point of the hands
function jaimalaSVG(w = 160, drop = 150) {
  let s = '';
  for (let i = 0; i <= 14; i++) { const k = i / 14, x = -w / 2 + k * w, y = Math.sin(k * Math.PI) * drop; s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="15" fill="${i % 3 === 1 ? '#E8627E' : '#FFFDF7'}" stroke="${OL}" stroke-width="3"/>`; }
  return s;
}
// flowerVenueBG(id, o): a white wedding venue: a white flower arch (arch stage with white/rose flowers), a chandelier,
// fairy lights and a soft blush floor; o.stage draws a low stage under the arch
function flowerVenueBG(id, o = {}) {
  let s = archStageBG(id, { wall: '#FBF4EE', low: '#F3E6DC', arch: '#E9D6C4', flowers: ['#FFFFFF', '#F6C6D3'], lights: 520, floor: '#EED9CF', carpet: '#F8E9EE' });
  s += chandelierSVG(540, 210, .8);
  if (o.stage) s += `<rect x="300" y="${FLOOR - 70}" width="480" height="70" rx="10" fill="#FFFDF7" stroke="${OL}" stroke-width="5"/>`;
  return s;
}
// guestRowSVG(id, xs, y, sc): a row of seated wedding guests (busts) at y; each `${id}-g<i>` can turn (op its `-f` face)
const GUEST_LOOKS = [['#2F7F7A', '#1E140F', 'long', '#C98B62'], ['#7A4FA0', '#3A2A22', 'bun', '#D19A72'], ['#E8822E', '#1E140F', 'short', '#B07150'], ['#3E8EC4', '#2A1A14', 'pony', '#E0AE86'], ['#C0262D', '#5A5550', 'greybun', '#C08460'], ['#F2C14E', '#1E140F', 'long', '#A86B48']];
function guestRowSVG(id, xs, y, sc = .55) {
  return xs.map((x, i) => { const [top, hair, style, skin] = GUEST_LOOKS[i % GUEST_LOOKS.length];
    return `<g id="${id}-g${i}w" transform="translate(${x},${y}) scale(${sc})"><path d="M-110,200 Q-110,40 0,40 Q110,40 110,200 Z" fill="${top}" stroke="${OL}" stroke-width="6"/>` +
      `<circle cx="0" cy="-40" r="80" fill="${skin}" stroke="${OL}" stroke-width="6"/>` +
      `<g id="${id}-g${i}-b"><path d="M-84,-30 Q-90,-140 0,-136 Q90,-140 84,-30 Q84,30 0,40 Q-84,30 -84,-30 Z" fill="${hair}"/></g>` +
      `<g id="${id}-g${i}-f" opacity="0"><path d="M-84,-50 Q-80,-136 0,-132 Q80,-136 84,-50 Q40,-96 0,-96 Q-40,-96 -84,-50 Z" fill="${hair}"/><circle cx="-26" cy="-34" r="9" fill="${OL}"/><circle cx="26" cy="-34" r="9" fill="${OL}"/>` +
      `<path d="M-30,-20 l-6,-14 l14,8 M30,-20 l6,-14 l-14,8" fill="#E8627E" opacity=".9"/><ellipse cx="0" cy="12" rx="14" ry="18" fill="#6E2A22"/><circle cx="-46" cy="0" r="10" fill="#E8A0A8" opacity=".6"/><circle cx="46" cy="0" r="10" fill="#E8A0A8" opacity=".6"/></g></g>`;
  }).join('');
}
// guestRowTurn(id, n, t, t0, gap): guests turn round one by one from t0 (backs of heads → faces with heart eyes)
function guestRowTurn(id, n, t, t0, gap = .3) { for (let i = 0; i < n; i++) { const k = clamp((t - t0 - i * gap) / .2); op($(`${id}-g${i}-f`), k); op($(`${id}-g${i}-b`), 1 - k); } }
// sparkleTrailSVG(id, n): n sparkles `${id}-k<i>` for a slow-motion entry; sparkleTrail moves them round a walker at (x, y)
function sparkleTrailSVG(id, n = 10) { let s = ''; for (let i = 0; i < n; i++) s += `<g id="${id}-k${i}">${sparkleSVG(18 + (i % 3) * 8, i % 2 ? '#FFFFFF' : C.gold)}</g>`; return s; }
function sparkleTrail(id, n, t, x, y, r = 260) {
  for (let i = 0; i < n; i++) { const a = i * 2.4 + t * .9, life = (t * .7 + i / n) % 1;
    tf($(`${id}-k${i}`), x + Math.cos(a) * r * (.5 + life * .6), y - 200 + Math.sin(a) * r * .9 - life * 120, .5 + Math.sin(life * Math.PI) * .7, t * 40 + i * 30); op($(`${id}-k${i}`), Math.sin(life * Math.PI)); }
}
// venueGateBG(id): outside a wedding venue at night: a lit floral gate with "WELCOME" and fairy lights, a dark lawn
function venueGateBG(id) {
  let s = `<defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C2244"/><stop offset="1" stop-color="#3A3566"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}-sky)"/>`;
  for (let i = 0; i < 22; i++) s += `<circle cx="${(i * 197) % W}" cy="${60 + (i * 89) % 380}" r="${i % 3 ? 3 : 5}" fill="#fff" opacity=".8"/>`;
  s += `<circle cx="880" cy="150" r="60" fill="#FFF6D6"/><circle cx="905" cy="135" r="52" fill="url(#${id}-sky)"/>`;
  s += `<g transform="translate(540,${FLOOR})"><path d="M-380,0 V-620 Q0,-820 380,-620 V0 H300 V-580 Q0,-740 -300,-580 V0 Z" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let k = 0; k < 20; k++) { const a = Math.PI * (k / 19), x = -340 * Math.cos(a), y = -600 - Math.sin(a) * 140; s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="20" fill="${k % 2 ? '#F6C6D3' : '#fff'}" stroke="${OL}" stroke-width="3"/>`; }
  s += `<rect x="-300" y="-580" width="600" height="580" fill="#F6D58E" opacity=".35"/><text y="-480" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="#7A1B2A">WELCOME</text></g>`;
  s += fairyLightsSVG(380);
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#2C3B2E"/><path d="M340,${FLOOR} L740,${FLOOR} L900,${H} L180,${H} Z" fill="#8E1B22" opacity=".85"/>`;
  return s;
}
// ===== Photographer influencer (2026-12-09) =====
// blueHomeBG(id, o): a home room with a light blue wall, a window and a wooden floor (the flashback set); o.winX moves the window
function blueHomeBG(id, o = {}) {
  return wallSVG('#CFE6F2', '#B9D8E8') + windowSVG(o.winX || 90, 420, 210, 250, { curtain: '#F2C14E', night: false }) +
    `<g transform="translate(${o.frameX || 470},520)"><rect x="-70" y="-80" width="140" height="160" rx="10" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cy="-10" r="34" fill="#F49AB8"/><path d="M-40,50 Q0,20 40,50" stroke="#7FB77E" stroke-width="10" fill="none"/></g>`;
}
// lookPhoto(id, look, label, bg): a 400x300 photo (for dslrBackSVG) of a woman in `look` at a wedding, with a label strip
function lookPhoto(id, look, label, bg = '#F7D9A8') {
  return `<rect x="-200" y="-150" width="400" height="300" fill="${bg}"/><g transform="translate(-200,-150) scale(.37)">${toranSVG(W, 0)}</g>` +
    bust(id, look, 0, 190, .52) + `<rect x="-190" y="96" width="380" height="44" rx="22" fill="#141110" opacity=".75"/>` +
    `<text y="127" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">${label}</text>`;
}
// ===== Shaadi hacks: galti (2026-12-09): flat sticker style =====
// tapeBorderSVG(): black-and-white diagonal tape strips across the top and bottom edges (put last in svg)
function tapeBorderSVG(h = 46) {
  let s = '';
  for (const y of [0, H - h]) {
    s += `<rect x="0" y="${y}" width="${W}" height="${h}" fill="#141110"/>`;
    for (let x = -h; x < W + h; x += 56) s += `<path d="M${x},${y + h} L${x + 28},${y} L${x + 56},${y} L${x + 28},${y + h} Z" fill="#FFFDF7"/>`;
    s += `<path d="M0,${y === 0 ? h : y} H${W}" stroke="${OL}" stroke-width="5"/>`;
  }
  return s;
}
// flatBG(col): a solid-colour card background with a soft paper grain of dots
function flatBG(col) {
  let s = `<rect width="${W}" height="${H}" fill="${col}"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${(i * 263) % W}" cy="${(i * 419) % H}" r="${3 + (i % 3)}" fill="#fff" opacity=".18"/>`;
  return s;
}
// burstStickerSVG(text, col, fs): a spiky comic sticker ("TING!", "GALTI!") with a white outline; (0,0) = centre
function burstStickerSVG(text, col = C.red, fs = 64) {
  const r = text.length * fs * .36 + 50, n = 14;
  let p = ''; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r * .78 : r; p += `${i ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(0)},${(Math.sin(a) * rr * .62).toFixed(0)} `; }
  return `<path d="${p}Z" fill="#FFFDF7" stroke="${OL}" stroke-width="5" transform="scale(1.08)"/><path d="${p}Z" fill="${col}" stroke="${OL}" stroke-width="5"/>` +
    `<text y="${fs * .35}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="#fff" stroke="${OL}" stroke-width="3" paint-order="stroke">${text}</text>`;
}
// crownSVG(sc): a gold cartoon crown, base at (0,0)
function crownSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-90,0 L-100,-90 L-50,-40 L0,-110 L50,-40 L100,-90 L90,0 Z" fill="${C.gold}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<rect x="-92" y="-8" width="184" height="26" rx="6" fill="#E8B23A" stroke="${OL}" stroke-width="5"/>` +
    [[-100, -90], [0, -110], [100, -90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${C.red}" stroke="${OL}" stroke-width="3"/>`).join('') + `</g>`;
}
// coverBagSVG(look): a lehenga hanging in a clear plastic garment cover (for an almari), hook at (0,0)
function coverBagSVG(look, sc = .5) {
  return `<g transform="scale(${sc})">${lehengaHangerSVG('', look, 1)}<path d="M-110,-70 L110,-70 L130,420 L-130,420 Z" fill="#EAF2F6" fill-opacity=".45" stroke="#9FB3BF" stroke-width="5"/>` +
    `<path d="M-60,-40 L-70,380" stroke="#fff" stroke-width="8" opacity=".7"/><path d="M0,-70 V420" stroke="#9FB3BF" stroke-width="3" stroke-dasharray="10 8"/></g>`;
}

// ===== Bridal lehenga, doosri dulhan (2026-12-10) =====
// mandapBG(id, o): a wedding mandap: warm wall, a marigold canopy, red-and-white drapes swagged across the top and
// hanging down both sides (tied with gold), two gold pillars wrapped in marigold strings, and a small havan kund with a
// flame at o.fireX (default 840; o.noFire hides it; `${id}-fire` to flicker).
function mandapBG(id, o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#F8E3C6"/><circle cx="540" cy="760" r="560" fill="url(#glow)" opacity=".75"/>` +
    `<rect y="${FLOOR - 40}" width="${W}" height="${H - FLOOR + 40}" fill="#E2BE92"/><path d="M0,${FLOOR - 40} H${W}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M240,${H} L420,${FLOOR - 40} L660,${FLOOR - 40} L840,${H} Z" fill="#C0262D" opacity=".85"/>`;
  [[0, 1], [W, -1]].forEach(([x, k]) => {
    s += `<path d="M${x},140 L${x + k * 210},140 Q${x + k * 130},620 ${x + k * 170},${FLOOR - 40} L${x},${FLOOR - 40} Z" fill="#C0262D" stroke="${OL}" stroke-width="5"/>` +
      `<path d="M${x + k * 210},140 Q${x + k * 270},620 ${x + k * 230},${FLOOR - 40} L${x + k * 170},${FLOOR - 40} Q${x + k * 130},620 ${x + k * 210},140 Z" fill="#FFF8EE" stroke="${OL}" stroke-width="4"/>` +
      `<ellipse cx="${x + k * 175}" cy="700" rx="60" ry="22" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`;
  });
  for (const x of [250, 830]) {
    s += `<rect x="${x - 24}" y="330" width="48" height="${FLOOR - 370}" rx="10" fill="#D9A441" stroke="${OL}" stroke-width="5"/>`;
    for (let k = 0; k < 14; k++) s += `<circle cx="${x + (k % 2 ? 14 : -14)}" cy="${360 + k * 58}" r="15" fill="${k % 3 ? C.marigold : '#E8962E'}" stroke="${OL}" stroke-width="3"/>`;
  }
  s += `<rect x="200" y="300" width="680" height="44" rx="12" fill="#D9A441" stroke="${OL}" stroke-width="5"/>`;
  for (let i = 0; i < 4; i++) { const x0 = 226 + i * 157, x1 = x0 + 157; s += `<path d="M${x0},344 Q${(x0 + x1) / 2},430 ${x1},344" fill="none" stroke="${C.marigold}" stroke-width="16" stroke-dasharray="2 14" stroke-linecap="round"/>`; }
  for (let i = 0; i < 6; i++) { const x0 = i * W / 6, x1 = (i + 1) * W / 6; s += `<path d="M${x0},120 Q${(x0 + x1) / 2},270 ${x1},120 Z" fill="${i % 2 ? '#FFF8EE' : '#C0262D'}" stroke="${OL}" stroke-width="4"/>`; }
  s += marigoldCanopySVG(0);
  if (!o.noFire) { const fx = o.fireX || 840;
    s += `<g transform="translate(${fx},${FLOOR + 70})"><path d="M-70,0 L70,0 L52,-60 L-52,-60 Z" fill="#B5652E" stroke="${OL}" stroke-width="5"/>` +
      `<g id="${id}-fire"><path d="M-30,-60 Q-34,-120 0,-160 Q6,-120 30,-100 Q40,-80 30,-60 Z" fill="#F29B2E" stroke="${OL}" stroke-width="4"/><path d="M-10,-60 Q-12,-100 4,-120 Q10,-90 14,-60 Z" fill="#FCD45A"/></g></g>`;
  }
  return s;
}
// photoChatScreen(id, photo, name, msg, o): a chat screen for phoneSVG(…, 560, 1000, inner): a green header with the
// sender's name, an incoming photo (`photo` is SVG drawn in the full 1080x1920 frame; o.vb picks the part shown, default
// '190 300 700 838'), then a message bubble (`${id}-mb`) with `msg` lines (`${id}-m0..` to reveal line by line).
// photoOpen(id, k): the photo opens slowly top-down (k 0..1).
function photoChatScreen(id, photo, name, msg = [], o = {}) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#EFE6DA"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-374 L-264,-374 Z" fill="#2E7D5B"/>` +
    `<circle cx="-196" cy="-418" r="30" fill="#F6C6D3" stroke="#fff" stroke-width="3"/><text x="-196" y="-406" text-anchor="middle" font-size="32">👰</text>` +
    `<text x="-150" y="-406" font-family="Inter" font-weight="900" font-size="34" fill="#fff">${name}</text>`;
  s += `<rect x="-236" y="-350" width="472" height="560" rx="22" fill="#fff" stroke="#D8CFC4" stroke-width="3"/>` +
    `<clipPath id="${id}-cp"><rect id="${id}-phm" x="-224" y="-338" width="448" height="536" rx="14"/></clipPath>` +
    `<rect x="-224" y="-338" width="448" height="536" rx="14" fill="#E9E1D6"/><text x="0" y="-50" text-anchor="middle" font-size="70" opacity=".5">🖼️</text>` +
    `<g clip-path="url(#${id}-cp)"><svg x="-224" y="-338" width="448" height="536" viewBox="${o.vb || '190 300 700 838'}" preserveAspectRatio="xMidYMid slice">${photo}</svg></g>`;
  const h = 36 + msg.length * 46;
  s += `<g id="${id}-mb" opacity="0"><rect x="-236" y="232" width="472" height="${h}" rx="22" fill="#fff" stroke="#D8CFC4" stroke-width="3"/></g>` +
    msg.map((l, i) => `<text id="${id}-m${i}" opacity="0" x="-212" y="${278 + i * 46}" font-family="Inter" font-weight="800" font-size="31" fill="${C.text}">${l}</text>`).join('');
  return s;
}
function photoOpen(id, k) { const m = $(`${id}-phm`); if (m) m.setAttribute('height', Math.max(.01, 536 * k)); }
// listScreen(id, look, title): the app's "list your outfit" screen for phoneSVG(…, 560, 1000, inner): "? ? ?" header
// (look.gown: true draws a ball gown) (`${id}-real` hidden real header to flip in), four steps Photo/Size/Rent/Ready (`${id}-s0..3`, hidden) and a listing
// card (`${id}-card`, hidden) with the lehenga (`look` as for lehengaHangerSVG), two title lines and "Rent par ✓"; look.sherwani: true draws a sherwani (look.c / look.d) instead; look.kurta: true draws a men's kurta (15 kurte, 2026-12-19).
function listScreen(id, look, title = ['Maroon Bridal', 'Lehenga']) {
  const steps = [['📷', 'Photo'], ['📏', 'Size'], ['🏷️', 'Rent'], ['✅', 'Ready']];
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<text x="-220" y="-326" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">List karo ✨</text>`;
  steps.forEach(([e, l], i) => { const y = -250 + i * 82;
    s += `<g id="${id}-s${i}" opacity="0"><rect x="-230" y="${y - 32}" width="460" height="64" rx="32" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<text x="-202" y="${y + 12}" font-size="34">${e}</text><text x="-144" y="${y + 12}" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${l}</text>` +
      `<circle cx="192" cy="${y}" r="21" fill="${C.emerald}"/><path d="M181,${y} l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`; });
  s += `<g id="${id}-card" opacity="0"><rect x="-230" y="86" width="460" height="340" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="-212" y="104" width="180" height="304" rx="16" fill="#F7E3D3"/><g transform="translate(-122,140)">${look.kurta ? kurtaHangerSVG(look.c, .62, look.d) : look.gown ? gownHangerSVG(look.c, look.d, .52, false) : look.sherwani ? sherwaniHangerSVG('', look.c, look.d, .4, look.stole) : lehengaHangerSVG('', look, .42)}</g>` +
    `<text x="-12" y="180" font-family="Inter" font-weight="900" font-size="31" fill="${C.text}">${title[0]}</text><text x="-12" y="222" font-family="Inter" font-weight="900" font-size="31" fill="${C.text}">${title[1]}</text>` +
    `<g transform="translate(98,340)"><rect x="-100" y="-32" width="200" height="64" rx="32" fill="${C.emerald}"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="29" fill="#fff">Rent par ✓</text></g></g>`;
  return s;
}

// ===== Pastel lilac squad (2026-12-10) =====
// gridPanelsSVG(id, cells): comic-style boxes, each clipped with a thick border. cells: [[x, y, w, h, bg, inner], ...]
// (inner is drawn in scene coordinates and clipped to its box; `${id}-p<i>` to pop a box)
function gridPanelsSVG(id, cells) {
  return cells.map(([x, y, w, h, bg, inner], i) => `<g id="${id}-p${i}"><clipPath id="${id}-cp${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/></clipPath>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}"/><g clip-path="url(#${id}-cp${i})">${inner}</g>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="${OL}" stroke-width="8"/></g>`).join('');
}
// faceStickerSVG(id, look, r): a round sticker with a character's face (a bust clipped to a circle of radius r, white rim)
function faceStickerSVG(id, look, r = 50) {
  const sc = r / 120;
  return `<clipPath id="${id}-fcp"><circle r="${r}"/></clipPath><circle r="${r + 6}" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    `<circle r="${r}" fill="#F3E8FA"/><g clip-path="url(#${id}-fcp)">${bust(id, look, 0, 420 * sc, sc)}</g>`;
}
// squadResultsScreen(id, items, o): the app's search for a group, for phoneSVG(…, 560, 1000, inner): "? ? ?" header
// (`${id}-real` hidden real header), two filter chips (`${id}-c0/1`, `-on` to light: o.chips, default 🎨 Lilac /
// 🎉 Sangeet), and up to five result rows (`${id}-r<i>`, hidden): a lehenga thumbnail, a name, "Rent", a friend's face
// sticker and a green tick. items: [{ c, d, dupatta, name, face }] (face = a look for faceStickerSVG).
function squadResultsScreen(id, items, o = {}) {
  const chips = o.chips || ['🎨 Lilac', '🎉 Sangeet'];
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>`;
  chips.forEach((c, i) => { const x = -236 + i * 240;
    s += `<g id="${id}-c${i}"><rect x="${x}" y="-366" width="220" height="60" rx="30" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<rect id="${id}-c${i}-on" x="${x}" y="-366" width="220" height="60" rx="30" fill="#B79BE0" stroke="${OL}" stroke-width="3" opacity="0"/>` +
      `<text x="${x + 110}" y="-326" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${c}</text></g>`; });
  items.forEach((it, i) => { const y = -280 + i * 150;
    s += `<g id="${id}-r${i}" opacity="0"><rect x="-240" y="${y}" width="480" height="136" rx="20" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<rect x="-226" y="${y + 12}" width="96" height="112" rx="12" fill="#F3E8FA"/><g transform="translate(-178,${y + 24})">${lehengaHangerSVG('', it, .19)}</g>` +
      `<text x="-114" y="${y + 56}" font-family="Inter" font-weight="900" font-size="27" fill="${C.text}">${it.name}</text>` +
      `<g transform="translate(-60,${y + 96})"><rect x="-54" y="-20" width="108" height="40" rx="20" fill="${C.emerald}"/><text y="9" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff">Rent</text></g>` +
      (it.face ? `<g transform="translate(130,${y + 68})">${faceStickerSVG(`${id}-f${i}`, it.face, 46)}</g>` : '') +
      `<circle cx="204" cy="${y + 68}" r="20" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M194,${y + 68} l7,8 l14,-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`; });
  return s;
}
// boothRowSVG(id, n, x0, x1, top, bottom, col): a row of n trial booths between x0 and x1: a rail on top and two curtain
// halves per booth (`${id}-b<i>L` / `R`); draw whoever is inside before it. boothOpen(id, i, k) pulls booth i open (0..1).
function boothRowSVG(id, n, x0, x1, top, bottom, col = '#B79BE0') {
  const w = (x1 - x0) / n; let s = '';
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w, m = a + w / 2, b = a + w;
    const half = (p, q, sd) => { let h = `<path d="M${p},${top} L${q},${top} L${q},${bottom} L${p},${bottom} Z" fill="${col}" stroke="${OL}" stroke-width="5"/>`;
      for (let k = 1; k < 3; k++) h += `<path d="M${lerp(p, q, k / 3)},${top} V${bottom}" stroke="#7E5FA8" stroke-width="5" opacity=".45"/>`; return h; };
    s += `<g id="${id}-b${i}L">${half(a, m)}</g><g id="${id}-b${i}R">${half(m, b)}</g>`;
  }
  s += `<rect x="${x0 - 10}" y="${top - 22}" width="${x1 - x0 + 20}" height="26" rx="10" fill="${C.goldTan}" stroke="${OL}" stroke-width="5"/>`;
  return s;
}
function boothOpen(id, n, x0, x1, i, k) {
  const w = (x1 - x0) / n, a = x0 + i * w, b = a + w; k = E.io(clamp(k));
  tf($(`${id}-b${i}L`), 0, 0, lerp(1, .15, k), 0, a, 0, 1); tf($(`${id}-b${i}R`), 0, 0, lerp(1, .15, k), 0, b, 0, 1);
}

// ===== Rickshaw chhatha customer (2026-12-10) =====
// galliBG(id, o): a narrow galli: a strip of sky between two old buildings, wires across, a small rental shop on the left
// (board o.name, default 'SHREE RAM DRESSES'; striped awning; open shutter with lehengas hanging at the door) and a pink
// house with a window and a balcony on the right; a paved lane. o.dim: an evening-dim veil (for flashbacks).
function galliBG(id, o = {}) {
  const name = o.name || 'SHREE RAM DRESSES';
  let s = `<rect width="${W}" height="${H}" fill="#CFE6EE"/>` +
    `<path d="M0,0 H600 V${FLOOR} H0 Z" fill="#E8C39A" stroke="${OL}" stroke-width="${OW}"/><path d="M600,0 H${W} V${FLOOR} H600 Z" fill="#E3A9AE" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M0,250 Q300,320 600,240 M600,200 Q840,290 ${W},210" fill="none" stroke="#2A2420" stroke-width="4"/>`;
  // shop front
  s += `<rect x="50" y="500" width="520" height="${FLOOR - 500}" fill="#B98A5A" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="70" y="520" width="480" height="110" rx="12" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text x="310" y="592" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#FFE9A8">${name}</text>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${60 + i * 62.5},640 h62.5 l-8,60 h-46.5 z" fill="${i % 2 ? '#FFF6E6' : C.marigold}" stroke="${OL}" stroke-width="4"/>`).join('') +
    `<rect x="110" y="700" width="400" height="${FLOOR - 700}" fill="#4E3A2A" stroke="${OL}" stroke-width="5"/><rect x="104" y="700" width="412" height="26" fill="#8C8680" stroke="${OL}" stroke-width="4"/>` +
    [[200, '#C0262D', '#97151B'], [320, '#F49AB8', '#D9779A'], [430, '#2F8F8A', '#22706C']].map(([x, c, d]) => `<g transform="translate(${x},760)">${lehengaHangerSVG('', { c, d, dupatta: '#F3D58A' }, .34)}</g>`).join('') +
    [[82, '#F2C14E', '#C9951E'], [538, '#7A4FA0', '#5D3A7E']].map(([x, c, d]) => `<g transform="translate(${x},740)">${lehengaHangerSVG('', { c, d, dupatta: '#FFF0F5' }, .3)}</g>`).join('');
  // upper floors and the house opposite
  s += `<rect x="150" y="150" width="140" height="190" fill="#9FC7D9" stroke="${OL}" stroke-width="5"/><rect x="360" y="150" width="140" height="190" fill="#9FC7D9" stroke="${OL}" stroke-width="5"/>` +
    `<rect x="700" y="160" width="160" height="200" fill="#9FC7D9" stroke="${OL}" stroke-width="5"/><path d="M680,370 H900 V430 H680 Z" fill="none" stroke="${OL}" stroke-width="5"/>` +
    [0, 1, 2, 3, 4, 5].map(i => `<path d="M${690 + i * 40},372 V428" stroke="${OL}" stroke-width="4"/>`).join('') +
    `<rect x="700" y="620" width="240" height="${FLOOR - 620}" rx="8" fill="#6E4A32" stroke="${OL}" stroke-width="${OW}"/><circle cx="910" cy="${FLOOR - 270}" r="9" fill="${C.gold}"/>` +
    `<rect x="980" y="520" width="80" height="120" fill="#9FC7D9" stroke="${OL}" stroke-width="5"/>`;
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#B8AFA4"/><path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="5"/>` +
    [0, 1, 2, 3, 4].map(i => `<path d="M${i * 240 - 40},${FLOOR + 120 + (i % 2) * 140} h160" stroke="#9E958A" stroke-width="6"/>`).join('');
  if (o.dim) s += `<rect width="${W}" height="${H}" fill="#2A1E3A" opacity=".28"/>`;
  return s;
}
// customerShotsScreen(id, shop, items): a chat-style phone screen for phoneSVG(…, 560, 1000, inner): header "Customers 📱"
// and up to four incoming screenshots (`${id}-m<i>`, hidden): a tiny shop card (`shop` name, "? ? ?" app bar, a lehenga),
// the line "Is app pe ye dukaan dekhi 📲" and a pin with the area (items: area names).
function customerShotsScreen(id, shop, items) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#EFE7DA"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-374 L-264,-374 Z" fill="${C.tealDark}"/>` +
    `<text x="-220" y="-414" font-family="Inter" font-weight="900" font-size="34" fill="#fff">Customers 📱</text>`;
  items.forEach((area, i) => { const y = -350 + i * 202;
    s += `<g id="${id}-m${i}" opacity="0"><rect x="-246" y="${y}" width="470" height="188" rx="20" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
      `<rect x="-232" y="${y + 14}" width="150" height="160" rx="12" fill="${C.cream}" stroke="${OL}" stroke-width="3"/><rect x="-232" y="${y + 14}" width="150" height="30" rx="10" fill="url(#mar)"/>` +
      `<text x="-157" y="${y + 36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="18" fill="#fff">? ? ?</text>` +
      `<g transform="translate(-157,${y + 54})">${lehengaHangerSVG('', { c: [C.red, C.pink, C.teal, C.marigold][i % 4], d: [C.lehengaDark, C.pinkDark, C.tealDark, '#C9821E'][i % 4], dupatta: '#F3D58A' }, .17)}</g>` +
      `<text x="-157" y="${y + 166}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="15" fill="${C.text}">${shop}</text>` +
      `<text x="-66" y="${y + 60}" font-family="Inter" font-weight="800" font-size="25" fill="${C.text}">Is app pe ye</text><text x="-66" y="${y + 94}" font-family="Inter" font-weight="800" font-size="25" fill="${C.text}">dukaan dekhi 📲</text>` +
      `<g transform="translate(-66,${y + 140})"><rect x="0" y="-24" width="${area.length * 15 + 66}" height="46" rx="23" fill="#FDECEC" stroke="${C.red}" stroke-width="3"/><text x="14" y="9" font-family="Inter" font-weight="900" font-size="23" fill="${C.red}">📍 ${area}</text></g></g>`; });
  return s;
}
// pinArrowsSVG(id, pts, target): for a cityMapSVG (same centre): map pins with area names (`${id}-p<i>`, hidden) and a
// dashed arrow from each pin to the target (`${id}-a<i>`, hidden), and the target (`${id}-t`): a small glowing shop dot.
// pts: [[x, y, name], ...]; target: [x, y]. pinArrows(id, n, t, at) pops pins and arrows one by one (at: start times).
function pinArrowsSVG(id, pts, target) {
  const [tx, ty] = target;
  let s = `<g id="${id}-t"><circle cx="${tx}" cy="${ty}" r="90" fill="url(#glow)"/><g transform="translate(${tx},${ty + 20}) scale(.32)">${miniShopSVG(C.red, 'SHOP')}</g></g>`;
  pts.forEach(([x, y, n], i) => {
    const mx = (x + tx) / 2 + (y - ty) * .25, my = (y + ty) / 2 - (x - tx) * .25, ang = Math.atan2(ty - my, tx - mx), ex = tx - Math.cos(ang) * 70, ey = ty - Math.sin(ang) * 70;
    const h1 = [ex - Math.cos(ang - .5) * 30, ey - Math.sin(ang - .5) * 30], h2 = [ex - Math.cos(ang + .5) * 30, ey - Math.sin(ang + .5) * 30];
    s += `<g id="${id}-a${i}" opacity="0"><path d="M${x},${y - 30} Q${mx.toFixed(0)},${my.toFixed(0)} ${ex.toFixed(0)},${ey.toFixed(0)}" fill="none" stroke="${C.red}" stroke-width="9" stroke-dasharray="20 14" stroke-linecap="round"/>` +
      `<path d="M${h1[0].toFixed(0)},${h1[1].toFixed(0)} L${ex.toFixed(0)},${ey.toFixed(0)} L${h2[0].toFixed(0)},${h2[1].toFixed(0)}" fill="none" stroke="${C.red}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      `<g id="${id}-p${i}" opacity="0" transform="translate(${x},${y})">${mapPinSVG(C.red, 30)}<g transform="translate(0,26)"><rect x="${-n.length * 9 - 16}" y="-6" width="${n.length * 18 + 32}" height="44" rx="22" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<text y="25" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">${n}</text></g></g>`;
  });
  return s;
}
function pinArrows(id, n, t, ats) {
  for (let i = 0; i < n; i++) { const k = P(t, ats[i], .25, E.out); const p = $(`${id}-p${i}`); op(p, k); op($(`${id}-a${i}`), P(t, ats[i] + .25, .3)); }
}
// ===== Reel wali shop (2026-12-10): top-down market street, QR standee =====
// marketTopBG(id): a market street seen from above: shop roofs on both sides (one small "MEENA" shop, one big
// "SHOWROOM"), a road in the middle; crowd dots `${id}-p<i>` (move them with marketTopUpd)
function marketTopBG(id, n = 14) {
  let s = `<rect width="${W}" height="${H}" fill="#CFC6B8"/><rect x="330" y="0" width="420" height="${H}" fill="#9C928A"/>`;
  for (let y = 0; y < H; y += 120) s += `<rect x="532" y="${y + 30}" width="16" height="60" fill="#F4EFE3" opacity=".7"/>`;
  const roofs = [[40, 120, 260, 300, '#E8A36B', ''], [40, 470, 260, 260, '#E7D2A8', 'MEENA'], [40, 780, 260, 280, '#D9B98A', ''], [40, 1110, 260, 300, '#E8A36B', ''],
    [780, 120, 260, 260, '#D9B98A', ''], [780, 430, 260, 560, '#3E6FB5', 'SHOWROOM'], [780, 1040, 260, 300, '#E7D2A8', '']];
  roofs.forEach(([x, y, w, h, c, l]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" stroke="${OL}" stroke-width="${OW}"/><path d="M${x + 20},${y + 20} L${x + w - 20},${y + h - 20} M${x + w - 20},${y + 20} L${x + 20},${y + h - 20}" stroke="${OL}" stroke-width="3" opacity=".25"/>`;
    if (l) s += `<rect x="${x + 20}" y="${y + h / 2 - 32}" width="${w - 40}" height="64" rx="10" fill="#fff" stroke="${OL}" stroke-width="4"/><text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${l.length > 6 ? 32 : 38}" fill="${C.red}">${l}</text>`; });
  const cols = [C.pink, C.teal, C.marigold, '#7A4FA0', C.emerald, C.red, C.gold];
  for (let i = 0; i < n; i++) s += `<g id="${id}-p${i}"><circle r="30" fill="${cols[i % cols.length]}" stroke="${OL}" stroke-width="3"/><circle r="15" fill="#2A1A14"/></g>`;
  return s;
}
// marketTopUpd(id, t, t0, n): the crowd walks down the road, passes the small shop and turns into the big showroom
function marketTopUpd(id, t, t0, n = 14) {
  for (let i = 0; i < n; i++) {
    const k = clamp((t - t0 - i * .22) / 2.2), x0 = 420 + (i % 3) * 70, y = lerp(-60, 720, E.io(Math.min(k, .7) / .7)), turn = clamp((k - .7) / .3);
    tf($(`${id}-p${i}`), lerp(x0, 820, E.io(turn)), y + (i % 4) * 20, 1); op($(`${id}-p${i}`), k > 0 && turn < 1 ? 1 : 0);
  }
}
// qrStandeeSVG(label): a small tabletop QR standee (maroon frame, QR squares, label below), centred on its base
function qrStandeeSVG(label = 'Book on Anokhi Reet') {
  let q = '';
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if ((r * 7 + c * 3 + r * c) % 3 === 0 || (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2)) q += `<rect x="${-63 + c * 18}" y="${-300 + r * 18}" width="16" height="16" fill="#141110"/>`;
  return `<path d="M-90,0 L-70,-40 L70,-40 L90,0 Z" fill="${C.woodDark}" stroke="${OL}" stroke-width="4"/><rect x="-100" y="-360" width="200" height="320" rx="16" fill="url(#mar)" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-76" y="-312" width="152" height="152" rx="8" fill="#fff"/>${q}<text y="-112" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#FFF2DF">${label.split(' on ')[0]} on</text><text y="-80" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.gold}">${label.split(' on ')[1] || ''}</text>`;
}

// ===== WhatsApp 200 photos (2026-12-10): chat with typed bubbles, chat list, battery, a shop page with filters =====
// waBubblesScreen(id, title, msgs, o): a generic chat (green/white bubbles, no logo) for phoneSVG(…, 560, 1000, inner).
// msgs = [[text, side, kind]]: side 0 = incoming (white, left), 1 = outgoing (green, right); kind 'photo' = an outfit
// photo bubble (text = its caption). Each message `${id}-m${i}` starts hidden: pop or op() them in. o.sub: under the title.
function waBubblesScreen(id, title, msgs, o = {}) {
  const looks = [[C.lehenga, C.lehengaDark, '#E8C25E'], [C.pink, C.pinkDark, '#F4B9C8'], [C.emerald, C.emeraldDark, '#A6D3B0'], [C.marigold, '#C9821E', '#F4D58A'], [C.teal, C.tealDark, '#9BD3CF']];
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#EFE7DA"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-370 L-264,-370 Z" fill="${C.tealDark}"/>` +
    `<circle cx="-196" cy="-426" r="30" fill="${C.goldTan}" stroke="#fff" stroke-width="3"/><text x="-196" y="-415" text-anchor="middle" font-size="30">🙂</text>` +
    `<text x="-150" y="-424" font-family="Inter" font-weight="800" font-size="32" fill="#fff">${title}</text>` +
    `<text x="-150" y="-390" font-family="Inter" font-weight="600" font-size="22" fill="#CFE8E4">${o.sub || 'online'}</text>`;
  let y = -340, ph = 0;
  msgs.forEach(([tx, side, kind], i) => {
    const photo = kind === 'photo', h = photo ? 170 : 70, w = photo ? 220 : Math.min(470, tx.length * 17 + 56);
    const x = side ? 244 - w : -244, fill = side ? '#D9F2C9' : '#FFFFFF', st = side ? '#B9D9A6' : '#E2DBD2';
    let b = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="${st}" stroke-width="3"/>`;
    if (photo) {
      const [c, d, p] = looks[ph++ % looks.length];
      b += `<rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 50}" rx="10" fill="${C.cream}"/><g transform="translate(${x + w / 2},${y + 66})">${lehengaHangerSVG('', { c, d, dupatta: p }, .3)}</g>` +
        `<text x="${x + 16}" y="${y + h - 14}" font-family="Inter" font-weight="700" font-size="22" fill="${C.text}">${tx}</text>`;
    } else b += `<text x="${x + 22}" y="${y + 45}" font-family="Inter" font-weight="700" font-size="28" fill="${C.text}">${tx}</text>`;
    if (side) b += `<path d="M${x + w - 46},${y + h - 16} l5,5 10,-10 M${x + w - 36},${y + h - 16} l5,5 10,-10" stroke="#3E9BD6" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    s += `<g id="${id}-m${i}" opacity="0">${b}</g>`;
    y += h + 18;
  });
  return s + `<rect x="-250" y="410" width="420" height="60" rx="30" fill="#fff"/><text x="-226" y="449" font-family="Inter" font-weight="600" font-size="24" fill="#A09689">Message</text>` +
    `<circle cx="214" cy="440" r="32" fill="${C.tealDark}"/><path d="M200,426 L232,440 L200,454 L205,440 Z" fill="#fff"/>`;
}
// chatListScreen(id, rows): a chats list (avatars, name, last message, unread badge) for phoneSVG(…, 560, 1000, inner);
// rows = [[name, msg]], row `${id}-r${i}` hidden.
function chatListScreen(id, rows, title = 'Chats') {
  const av = ['#F4A0B8', '#8FD3E8', '#F7C548', '#9BD39A', '#C9A6E4', '#F2A07A', '#A6C8F0'];
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FFFFFF"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-380 L-264,-380 Z" fill="${C.tealDark}"/>` +
    `<text x="-230" y="-418" font-family="Inter" font-weight="800" font-size="36" fill="#fff">${title}</text>`;
  rows.forEach(([n, m], i) => {
    const y = -340 + i * 118;
    s += `<g id="${id}-r${i}" opacity="0"><circle cx="-200" cy="${y + 46}" r="40" fill="${av[i % av.length]}" stroke="${OL}" stroke-width="3"/><text x="-200" y="${y + 58}" text-anchor="middle" font-size="36">🙂</text>` +
      `<text x="-140" y="${y + 36}" font-family="Inter" font-weight="800" font-size="30" fill="${C.text}">${n}</text>` +
      `<text x="-140" y="${y + 76}" font-family="Inter" font-weight="600" font-size="26" fill="#7A6E62">${m}</text>` +
      `<circle cx="222" cy="${y + 64}" r="18" fill="#3FBF6A"/><text x="222" y="${y + 72}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="#fff">1</text>` +
      `<path d="M-140,${y + 108} H250" stroke="#EEE8E0" stroke-width="3"/></g>`;
  });
  return s;
}
// batterySVG(id): a big phone battery icon centred on (0,0), about 340 wide; batterySet(id, k) sets its level 0..1
// (green, then marigold under half, red under a fifth) and the "%" label.
function batterySVG(id) {
  return `<g id="${id}"><rect x="-160" y="-76" width="320" height="152" rx="26" fill="#fff" stroke="${OL}" stroke-width="8"/><rect x="160" y="-30" width="26" height="60" rx="8" fill="${OL}"/>` +
    `<rect id="${id}-f" x="-146" y="-62" width="292" height="124" rx="16" fill="#3FBF6A"/>` +
    `<text id="${id}-t" x="0" y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${C.text}">100%</text></g>`;
}
function batterySet(id, k) {
  k = clamp(k); const f = $(`${id}-f`), t = $(`${id}-t`);
  if (f) { f.setAttribute('width', Math.max(10, 292 * k)); f.setAttribute('fill', k > .5 ? '#3FBF6A' : k > .2 ? C.marigold : '#E0413A'); }
  if (t) t.textContent = Math.max(1, Math.round(k * 100)) + '%';
}
// shopBrowseScreen(id, shop): a customer browsing one shop's outfits in the app, for phoneSVG(…, 560, 1000, inner):
// "? ? ?" header (`${id}-real` hidden real header to flip in), the shop name, filter chips Colour / Size / Rent
// (`${id}-c0..2-on` hidden "on" state), a 2x2 grid of outfits with the peach one at top right: `${id}-sel` (hidden
// highlight + "Size M ✓") and `${id}-h` (hidden heart) to pop when she picks it.
function shopBrowseScreen(id, shop) {
  const looks = [[C.lehenga, C.lehengaDark, '#E8C25E'], ['#F4B39A', '#D98F74', '#F7D9C4'], [C.emerald, C.emeraldDark, '#A6D3B0'], ['#7A4FA0', '#5D3A7E', '#C9A6E4']];
  const names = ['Red Lehenga', 'Peach Lehenga', 'Green Lehenga', 'Purple Lehenga'];
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-390 L-264,-390 Z" fill="url(#mar)"/>` +
    `<g id="${id}-q"><circle cx="-214" cy="-437" r="22" fill="${C.cream}"/><text x="-214" y="-427" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.red}">?</text><text x="-178" y="-425" font-family="Inter" font-weight="900" font-size="32" fill="${C.cream}" letter-spacing="6">? ? ?</text></g>` +
    `<g id="${id}-real" opacity="0"><rect x="-264" y="-470" width="528" height="70" fill="${C.red}"/><circle cx="-214" cy="-437" r="22" fill="${C.cream}" stroke="${C.goldTan}" stroke-width="3"/><circle cx="-214" cy="-437" r="11" fill="none" stroke="${C.red}" stroke-width="3"/><text x="-178" y="-425" font-family="Inter" font-weight="800" font-size="32" fill="${C.cream}">Anokhi Reet</text></g>` +
    `<text x="0" y="-336" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${C.red}">${shop}</text>`;
  [['🎨', 'Colour'], ['📏', 'Size'], ['🏷️', 'Rent']].forEach(([e, n], i) => {
    const x = -246 + i * 168;
    s += `<rect x="${x}" y="-306" width="156" height="58" rx="29" fill="#fff" stroke="${C.goldTan}" stroke-width="3"/>` +
      `<g id="${id}-c${i}-on" opacity="0"><rect x="${x}" y="-306" width="156" height="58" rx="29" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>` +
      `<text x="${x + 78}" y="-268" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${C.text}">${e} ${n}</text>`;
  });
  looks.forEach(([c, d, p], i) => {
    const x = -246 + (i % 2) * 250, y = -226 + Math.floor(i / 2) * 340;
    s += `<rect x="${x}" y="${y}" width="242" height="320" rx="20" fill="#fff" stroke="#E6DDD2" stroke-width="3"/>` +
      `<g transform="translate(${x + 121},${y + 112})">${lehengaHangerSVG('', { c, d, dupatta: p }, .55)}</g>` +
      `<text x="${x + 16}" y="${y + 296}" font-family="Inter" font-weight="800" font-size="24" fill="${C.text}">${names[i]}</text>`;
    if (i === 1) s += `<g id="${id}-sel" opacity="0"><rect x="${x - 4}" y="${y - 4}" width="250" height="328" rx="22" fill="none" stroke="${C.red}" stroke-width="7"/>` +
      `<rect x="${x + 70}" y="${y + 228}" width="160" height="40" rx="20" fill="${C.emerald}"/><text x="${x + 150}" y="${y + 256}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#fff">Size M ✓</text></g>` +
      `<g id="${id}-h" opacity="0" transform="translate(${x + 206},${y + 38})">${heartPath(0, 0, 1.4)}</g>`;
  });
  return s;
}

// ===== Aunty pichli baar (2026-12-10): four wedding looks, a scoreboard badge, a pillar, "seen" tags =====
// weddingThemeBG(id, theme): one wedding backdrop per theme so a reel can hop between weddings: 'marigold' (yellow
// marigold drapes), 'pink' (pink floral arch), 'blue' (navy hall with blue fairy lights), 'white' (white-gold arch and
// chandelier). Floor at FLOOR. Hanging strings of bulbs `.twinkle` on 'blue'.
function weddingThemeBG(id, theme = 'marigold') {
  if (theme === 'marigold') return weddingHallBG(id);
  if (theme === 'white') return flowerVenueBG(id) + chandelierSVG(220, 150, .55) + chandelierSVG(860, 150, .55);
  if (theme === 'pink') return archStageBG(id, { wall: '#F9DCE4', low: '#F2C4D2', arch: '#E8A6BC', flowers: ['#F06A9A', '#FFFFFF', '#F7A8C0'], lights: 520, floor: '#E9C3CE', carpet: '#F7D3DE' }) +
    [120, 960].map(x => `<g transform="translate(${x},0)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${(i % 2) * 30 - 15}" cy="${120 + i * 70}" r="30" fill="${i % 3 ? '#F06A9A' : '#FFFFFF'}" stroke="${OL}" stroke-width="3"/>`).join('')}</g>`).join('');
  // blue lights
  let s = archStageBG(id, { wall: '#22325E', low: '#1A2648', arch: '#3A4E86', flowers: ['#9CC8F2', '#FFFFFF'], lights: 520, floor: '#2C3B66', carpet: '#3E5A9A' });
  for (let r = 0; r < 3; r++) {
    const y0 = 140 + r * 150; s += `<path d="M0,${y0} Q540,${y0 + 110} 1080,${y0}" fill="none" stroke="#0F1830" stroke-width="3"/>`;
    for (let i = 1; i < 14; i++) { const x = i * 1080 / 14, y = y0 + 110 * 4 * (x / 1080) * (1 - x / 1080) * .5 * 2;
      s += `<circle class="twinkle" cx="${x}" cy="${y + 10}" r="9" fill="${i % 2 ? '#9CD3FF' : '#FFFFFF'}" style="animation-delay:${((i * .37 + r * .2) % 1.6).toFixed(2)}s"/>`; }
  }
  return s;
}
// counterBadgeSVG(id, label, w): a big scoreboard badge centred on (0,0) (white card, thick outline, red label on top,
// a big number `${id}-n` and an emoji `${id}-e`); counterSet(id, n, emoji) changes them. Keep it in the same corner all
// reel long so viewers track it (e.g. "Pakdi gayi: 1 → 2 → 0").
function counterBadgeSVG(id, label, w = 330) {
  return `<g id="${id}"><rect x="${-w / 2}" y="-90" width="${w}" height="180" rx="30" fill="#fff" stroke="${OL}" stroke-width="7"/>` +
    `<path d="M${-w / 2},-60 Q${-w / 2},-90 ${-w / 2 + 30},-90 L${w / 2 - 30},-90 Q${w / 2},-90 ${w / 2},-60 L${w / 2},-30 L${-w / 2},-30 Z" fill="${C.red}" stroke="${OL}" stroke-width="7"/>` +
    `<text y="-46" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">${label}</text>` +
    `<text id="${id}-n" x="-30" y="62" text-anchor="middle" font-family="Inter" font-weight="900" font-size="100" fill="${C.text}">0</text>` +
    `<text id="${id}-e" x="70" y="52" text-anchor="middle" font-size="72">😎</text></g>`;
}
function counterSet(id, n, emoji) { const a = $(`${id}-n`), b = $(`${id}-e`); if (a) a.textContent = n; if (b && emoji) b.textContent = emoji; }
// pillarSVG(x, col, cap): a tall decorated pillar standing on the floor at x (someone can hide or peek out behind it)
function pillarSVG(x, col = '#E9E2D6', cap = C.gold) {
  return `<g transform="translate(${x},0)"><rect x="-70" y="120" width="140" height="${FLOOR - 120}" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    [0, 1, 2].map(i => `<path d="M${-34 + i * 34},150 V${FLOOR - 60}" stroke="#00000018" stroke-width="10"/>`).join('') +
    `<rect x="-96" y="90" width="192" height="44" rx="8" fill="${cap}" stroke="${OL}" stroke-width="${OW}"/><rect x="-96" y="${FLOOR - 50}" width="192" height="50" rx="8" fill="${cap}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-70,300 Q0,360 70,300 M-70,520 Q0,580 70,520" fill="none" stroke="#F06A9A" stroke-width="14" stroke-linecap="round"/></g>`;
}
// seenTagSVG(text, col): a small paper tag hanging on a string, (0,0) = the top of the string (put it on a hanger)
function seenTagSVG(text = 'Aunty ne dekha ✓', col = '#FFF4C8') {
  const w = text.length * 13 + 40;
  return `<path d="M0,0 L0,30" stroke="${OL}" stroke-width="3"/><g transform="rotate(-6)"><path d="M${-w / 2},40 L${w / 2 - 14},40 L${w / 2},58 L${w / 2 - 14},76 L${-w / 2},76 Z" fill="${col}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<text x="-8" y="65" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="${C.red}">${text}</text></g>`;
}

// ===== Biwi boli sherwani bech do (2026-12-10) =====
// versusBoardSVG(id, left, right, w): a "VS" scoreboard centred on (0,0): two score panels (names `left`/`right`,
// values in `${id}-l` / `${id}-r` text, colours blue / pink) and a gold VS badge; versusSet(id, side, text) writes a
// value (side 'l' or 'r'). For couple and family "competition" moments.
function versusBoardSVG(id, left, right, w = 900) {
  const pw = w / 2 - 50, ph = 230;
  const panel = (x, name, col, colD, side) => `<g transform="translate(${x},0)"><rect x="${-pw / 2}" y="${-ph / 2}" width="${pw}" height="${ph}" rx="28" fill="${col}" stroke="${OL}" stroke-width="6"/>` +
    `<rect x="${-pw / 2 + 14}" y="${-ph / 2 + 14}" width="${pw - 28}" height="70" rx="18" fill="${colD}"/>` +
    `<text y="${-ph / 2 + 64}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff" letter-spacing="2">${name}</text>` +
    `<text id="${id}-${side}" y="${ph / 2 - 36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="#fff" stroke="${OL}" stroke-width="10" paint-order="stroke"></text></g>`;
  return `<g id="${id}">` + panel(-w / 4 - 8, left, '#3F7CC4', '#2F62A0', 'l') + panel(w / 4 + 8, right, '#D9577A', '#B33F60', 'r') +
    `<g><circle r="62" fill="${C.gold}" stroke="${OL}" stroke-width="6"/><text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="${C.red}">VS</text></g></g>`;
}
function versusSet(id, side, text) { const el = $(`${id}-${side}`); if (el && el.textContent !== text) el.textContent = text; }
// shopBagSVG(col, label, sc): a coloured shopping bag with rope handles, base on (0,0); label = a short word or emoji
function shopBagSVG(col = C.pink, label = '🛍️', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-40,-150 Q-40,-205 0,-205 Q40,-205 40,-150" fill="none" stroke="${OL}" stroke-width="12"/><path d="M-40,-150 Q-40,-205 0,-205 Q40,-205 40,-150" fill="none" stroke="#fff" stroke-width="5"/>` +
    `<path d="M-80,-160 L80,-160 L92,0 L-92,0 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-80,-160 L-60,-130 L60,-130 L80,-160" fill="none" stroke="${OL}" stroke-width="3" opacity=".4"/>` +
    `<text y="-52" text-anchor="middle" font-size="58">${label}</text></g>`;
}

// ===== Best friend, album cover (2026-12-10) =====
// laptopFrontSVG(id, inner, sc): an open laptop facing us, base on (0,0); the screen (760 x 480, centred on (0,-290))
// shows `inner` (drawn around 0,0 and clipped to the screen)
function laptopFrontSVG(id, inner = '', sc = 1) {
  return `<g transform="scale(${sc})"><clipPath id="${id}-cp"><rect x="-380" y="-530" width="760" height="480" rx="8"/></clipPath>` +
    `<rect x="-410" y="-560" width="820" height="540" rx="26" fill="#2A2A30" stroke="${OL}" stroke-width="${OW}"/>` +
    `<g clip-path="url(#${id}-cp)"><rect x="-380" y="-530" width="760" height="480" fill="#F4F1EC"/><g transform="translate(0,-290)">${inner}</g></g>` +
    `<path d="M-480,-20 H480 L520,22 Q520,34 506,34 H-506 Q-520,34 -520,22 Z" fill="#BFC4CC" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><rect x="-70" y="-14" width="140" height="12" rx="6" fill="#9AA0A8"/></g>`;
}
// albumLayoutScreen(id, photos): a photo-album editor for laptopFrontSVG: a big empty "COVER PHOTO" slot on the left
// (`${id}-slot`; the chosen photo goes in `${id}-cov`, hidden, with `${id}-tick`) and photo thumbs on the right
// (`${id}-p<i>`, photos[i] = SVG drawn in a 400x300 frame like lookPhoto); a mouse cursor `${id}-cur` (move with tf)
function albumLayoutScreen(id, photos = [], cover = 0) {
  const ph = (inner, i) => `<clipPath id="${id}-c${i}"><rect x="-200" y="-150" width="400" height="300" rx="10"/></clipPath><g clip-path="url(#${id}-c${i})">${inner}</g>`;
  let s = `<rect x="-380" y="-240" width="760" height="44" fill="#3A3A44"/><circle cx="-352" cy="-218" r="8" fill="#F26B5B"/><circle cx="-326" cy="-218" r="8" fill="#F2C14E"/><circle cx="-300" cy="-218" r="8" fill="#5BC27A"/>` +
    `<text x="0" y="-210" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#fff">Shaadi Album · Layout</text>`;
  s += `<g transform="translate(-130,20)"><g id="${id}-slot"><rect x="-210" y="-160" width="420" height="320" rx="14" fill="#fff" stroke="#B8B2A8" stroke-width="5" stroke-dasharray="16 12"/>` +
    `<text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#A8A29A">COVER PHOTO</text></g>` +
    `<g id="${id}-cov" opacity="0"><g transform="scale(1.02)">${ph(photos[cover] || '', 'cv')}</g><rect x="-206" y="-155" width="412" height="310" rx="12" fill="none" stroke="${C.gold}" stroke-width="10"/></g>` +
    `<g id="${id}-tick" opacity="0" transform="translate(0,-196)"><rect x="-150" y="-26" width="300" height="52" rx="26" fill="${C.emerald}"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">COVER PHOTO ✓</text></g></g>`;
  photos.forEach((p, i) => { s += `<g transform="translate(${215},${-95 + i * 160})"><g id="${id}-p${i}"><g transform="scale(.5)">${ph(p, i)}<rect x="-200" y="-150" width="400" height="300" rx="10" fill="none" stroke="${OL}" stroke-width="6"/></g></g></g>`; });
  s += `<g id="${id}-cur"><path d="M0,0 L0,46 L12,34 L22,56 L32,52 L22,30 L38,30 Z" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/></g>`;
  return s;
}
// countdownRingSVG(id, r): a round countdown ("3 · 2 · 1"): a ring that empties (`${id}-ring`) and a big number
// (`${id}-n`); countdownRing(id, t, t0, n) runs it from n down over n seconds starting at t0
function countdownRingSVG(id, r = 110) {
  const c = 2 * Math.PI * r;
  return `<g id="${id}"><circle r="${r + 18}" fill="#fff" stroke="${OL}" stroke-width="6"/><circle r="${r}" fill="none" stroke="#EDE3D6" stroke-width="22"/>` +
    `<circle id="${id}-ring" r="${r}" fill="none" stroke="${C.red}" stroke-width="22" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90)"/>` +
    `<text id="${id}-n" y="${r * .36}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${r}" fill="${C.text}">3</text></g>`;
}
function countdownRing(id, t, t0, n = 3, r = 110) {
  const k = clamp((t - t0) / n), c = 2 * Math.PI * r, ring = $(id + '-ring'), num = $(id + '-n');
  if (ring) ring.setAttribute('stroke-dashoffset', (c * k).toFixed(1));
  if (num) { const v = String(Math.max(1, n - Math.floor((t - t0)))); if (num.textContent !== v) num.textContent = v; }
}
// boutiqueBG(id, sign): a designer boutique: blush wall, the shop name in gold script, glass shelves with folded
// clothes, two dressed mannequins in spotlights, a white marble counter line and a light floor
function boutiqueBG(id, sign = 'Designer Boutique') {
  let s = `<rect width="${W}" height="${H}" fill="#F7E4E4"/><rect y="${FLOOR - 260}" width="${W}" height="260" fill="#F0D6D6"/>` +
    `<text x="540" y="420" text-anchor="middle" font-family="Arya, serif" font-size="70" fill="#B8862F" font-style="italic">${sign}</text><path d="M330,446 H750" stroke="#D6B97A" stroke-width="4"/>`;
  [[150, 420], [930, 420]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y + 260}" r="230" fill="url(#glow)" opacity=".8"/>`; });
  s += `<g transform="translate(150,${FLOOR + 30})">${mannequinSVG('#1F7A4D', '#165C39', '#E8C25E', .82)}</g><g transform="translate(930,${FLOOR + 30})">${mannequinSVG('#C0262D', '#97151B', '#F2A08F', .82)}</g>`;
  [560, 700].forEach(y => { s += `<rect x="330" y="${y}" width="420" height="14" rx="4" fill="#DDEFF7" stroke="#9FB6C2" stroke-width="3" opacity=".9"/>`;
    [['#7A4FA0', 360], ['#F2A33A', 450], ['#2F7F7A', 540], ['#D9577A', 630]].forEach(([c, x], i) => { s += `<rect x="${x + (y > 600 ? 20 : 0)}" y="${y - 34}" width="70" height="34" rx="6" fill="${c}" stroke="${OL}" stroke-width="3"/>`; }); });
  s += `<rect y="${FLOOR + 40}" width="${W}" height="${H - FLOOR - 40}" fill="#E9DCD3"/><path d="M0,${FLOOR + 40} H${W}" stroke="#CDBEB2" stroke-width="6"/>`;
  return s;
}

// ===== Mehendi wali teesri baar (2026-12-10) =====
// mehendiDrapesBG(id): a mehendi function under yellow-orange fabric drapes: draped swags across the top, long side
// curtains, marigold strings, a mustard floor with scattered floor cushions (mehendiCushionSVG)
function mehendiDrapesBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#FCE3A6"/><rect y="${FLOOR - 280}" width="${W}" height="280" fill="#F7D488"/><circle cx="540" cy="720" r="480" fill="#fff" opacity=".25"/>`;
  [[0, '#F2A33A'], [1, '#F7C548']].forEach(([k, c]) => { s += [...Array(4)].map((_, i) => { const x = i * 270 - k * 135;
    return `<path d="M${x},${60 + k * 30} Q${x + 135},${260 + k * 40} ${x + 270},${60 + k * 30} L${x + 270},${20 + k * 30} L${x},${20 + k * 30} Z" fill="${c}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; }).join(''); });
  [0, W].forEach((x, i) => { const sx = i ? -1 : 1; s += `<path d="M${x},0 L${x + sx * 170},0 Q${x + sx * 90},500 ${x + sx * 150},${FLOOR - 40} L${x},${FLOOR - 40} Z" fill="#E8822E" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M${x + sx * 60},20 Q${x + sx * 30},500 ${x + sx * 70},${FLOOR - 50}" stroke="#C96A1E" stroke-width="6" fill="none"/>`; });
  s += [...Array(8)].map((_, i) => `<path d="M${200 + i * 97},0 V${330 + (i % 3) * 70}" stroke="${i % 2 ? C.marigold : '#E8962E'}" stroke-width="20" stroke-dasharray="18 6" stroke-linecap="round"/>`).join('');
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#E0B04A"/><path d="M0,${FLOOR} H${W}" stroke="#B8862F" stroke-width="6"/>`;
  [[120, FLOOR + 70, C.pink], [960, FLOOR + 70, '#2F7F7A']].forEach(([x, y, c]) => { s += `<g transform="translate(${x},${y})">${mehendiCushionSVG(c)}</g>`; });
  return s;
}
// mehendiHandSVG(skin, sc, o): an open palm facing us with a mehendi design (o.ink colour; o.plain: no design), wrist at
// (0,0), fingers up, about 260 tall at sc 1; o.bangles adds two bangles at the wrist
function mehendiHandSVG(skin = C.skin, sc = 1, o = {}) {
  const ink = o.ink || '#8A3A1A';
  let s = `<g transform="scale(${sc})">` + [[-58, -150, 26, 92, -10], [-22, -178, 28, 110, -3], [16, -172, 28, 104, 3], [50, -146, 24, 84, 10]].map(([x, y, w, h, r]) =>
    `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${w / 2}" fill="${skin}" stroke="${OL}" stroke-width="4" transform="rotate(${r} ${x} ${y + h / 2})"/>`).join('') +
    `<path d="M-74,-104 Q-112,-150 -118,-120 Q-112,-76 -70,-40 Z" fill="${skin}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-74,-110 Q-80,-20 -42,0 L42,0 Q78,-20 70,-110 Z" fill="${skin}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  if (!o.plain) s += `<g fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"><circle cx="0" cy="-60" r="24"/><circle cx="0" cy="-60" r="12"/><circle cx="0" cy="-60" r="3" fill="${ink}"/>` +
    [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${(Math.cos(a) * 26).toFixed(1)},${(-60 + Math.sin(a) * 26).toFixed(1)} Q${(Math.cos(a + .3) * 40).toFixed(1)},${(-60 + Math.sin(a + .3) * 40).toFixed(1)} ${(Math.cos(a) * 46).toFixed(1)},${(-60 + Math.sin(a) * 46).toFixed(1)}"/>`; }).join('') +
    `<path d="M-50,-14 Q0,4 50,-14" stroke-dasharray="2 7"/><path d="M-44,-24 Q0,-8 44,-24"/>` +
    [[-58, -150], [-22, -178], [16, -172], [50, -146]].map(([x, y]) => `<path d="M${x - 8},${y - 30} h16 M${x - 8},${y - 14} h16"/><circle cx="${x}" cy="${y + 12}" r="6"/>`).join('') + `</g>`;
  if (o.bangles) s += [6, 22].map(y => `<rect x="-52" y="${y}" width="104" height="14" rx="7" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`).join('');
  return s + `</g>`;
}
// mehendiHandPhoto(look, bg, skin, ink, hx, hr): a 400x300 photo (hand at x = hx, tilted hr degrees) (for phoneGalleryScreen / dslr screens): a lehenga skirt
// (look = { c, d, b }) filling the back with its border band visible, and a mehendi hand in front
function mehendiHandPhoto(look, bg = '#F7D9A8', skin = C.skin, ink, hx = -70, hr = -12) {
  return `<rect x="-200" y="-150" width="400" height="300" fill="${bg}"/>` + skirtSVG({ c: look.c, d: look.d, b: look.b, w: 230 }, 40, -330, 1.05) +
    `<g transform="translate(${hx},170) rotate(${hr})">${mehendiHandSVG(skin, .95, { ink, bangles: true })}</g>`;
}

// ===== Mameru 11 sarees (2026-12-10) =====
// packedSareeSVG(sr, tag, sc): a folded saree still in its clear shop packing (plastic shine, a gold shop sticker), centred
// on (0,0), about 220x150 at sc 1; sr = { c, d, b } (body, shade, border); tag = text on a small hanging tag below the
// right corner (o.tagId gives the tag its own id to show/hide)
function packedSareeSVG(sr, tag = '', sc = 1, o = {}) {
  let s = `<g transform="scale(${sc})"><rect x="-110" y="-70" width="220" height="140" rx="10" fill="${sr.c}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-110,-14 H110 M-110,30 H110" stroke="${sr.d}" stroke-width="6"/><rect x="-110" y="40" width="220" height="22" fill="${sr.b}"/>` +
    `<path d="M-110,46 H110" stroke="${sr.d}" stroke-width="3" stroke-dasharray="6 6"/>` +
    `<path d="M-80,-50 q20,-14 40,0 q20,14 40,0 q20,-14 40,0 q20,14 40,0" fill="none" stroke="${sr.b}" stroke-width="4" opacity=".8"/>` +
    `<rect x="-118" y="-78" width="236" height="156" rx="14" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-opacity=".9" stroke-width="4"/>` +
    `<path d="M-96,-62 L-40,-62 L-96,-10 Z" fill="#fff" opacity=".45"/><circle cx="76" cy="-42" r="20" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><text x="76" y="-35" text-anchor="middle" font-size="20">✨</text>`;
  if (tag) s += `<g${o.tagId ? ` id="${o.tagId}"` : ''}><path d="M96,70 L112,104" stroke="${OL}" stroke-width="3"/><g transform="translate(118,128) rotate(8)"><rect x="-74" y="-26" width="148" height="52" rx="10" fill="#FFF8EC" stroke="${OL}" stroke-width="3"/>` +
    `<circle cx="-60" cy="0" r="6" fill="${OL}"/><text x="6" y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">${tag}</text></g></g>`;
  return s + `</g>`;
}
// sareeRackSVG(id, sarees, w): a wooden stand with sarees draped over the rail (each `${id}-s<i>`, hang = c/d/b), base at (0,0),
// about 520 tall; use it for "the ones to rent" and hide one each time it's booked
function sareeRackSVG(id, sarees, w = 760) {
  const n = sarees.length, step = (w - 80) / Math.max(1, n - 1);
  let s = `<g id="${id}"><path d="M${-w / 2 + 20},0 V-520 M${w / 2 - 20},0 V-520" stroke="${C.woodDark}" stroke-width="18" stroke-linecap="round"/><path d="M${-w / 2 + 20},-520 H${w / 2 - 20}" stroke="${C.wood}" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M${-w / 2 - 20},0 H${-w / 2 + 60} M${w / 2 - 60},0 H${w / 2 + 20}" stroke="${C.woodDark}" stroke-width="16" stroke-linecap="round"/>`;
  sarees.forEach((sr, i) => { const x = -w / 2 + 40 + i * step;
    s += `<g id="${id}-s${i}" transform="translate(${x},-520)"><path d="M-34,0 Q-40,180 -30,320 L30,320 Q40,180 34,0 Z" fill="${sr.c}" stroke="${OL}" stroke-width="4"/>` +
      `<path d="M-30,300 H30" stroke="${sr.b}" stroke-width="18"/><path d="M-10,10 Q-14,160 -8,290" stroke="${sr.d}" stroke-width="6" fill="none"/></g>`; });
  return s + `</g>`;
}

// ===== Aath shagun lifafe (2026-12-10) =====
// shagunEnvelopeSVG(id, sc): a white shagun envelope with a red-gold band and a small "शगुन" label, centred on (0,0),
// about 200x130 at sc 1. It starts empty; envelopeFill(id, k) (0..1) raises plain green notes and gold coins out of
// the top (`${id}-in`) and pops a green tick (`${id}-ok`) when full. No amounts on the notes (brand).
function shagunEnvelopeSVG(id, sc = 1) {
  const note = (x, r, c) => `<g transform="translate(${x},0) rotate(${r})"><rect x="-34" y="-62" width="68" height="110" rx="6" fill="${c}" stroke="${OL}" stroke-width="3"/><rect x="-24" y="-50" width="48" height="86" rx="4" fill="none" stroke="#3E8E4A" stroke-width="2.5"/><circle cy="-8" r="12" fill="#E6F2D8" stroke="#3E8E4A" stroke-width="2.5"/></g>`;
  return `<g transform="scale(${sc})"><defs><clipPath id="${id}-cp"><rect x="-110" y="-200" width="220" height="200"/></clipPath></defs>` +
    `<g clip-path="url(#${id}-cp)"><g id="${id}-in" transform="translate(0,70)">${note(-40, -12, '#9FD08F')}${note(0, 3, '#B6DDA3')}${note(40, 14, '#9FD08F')}` +
    `${coinSVG(-62, -10, 18)}${coinSVG(66, -18, 18)}${coinSVG(-8, -44, 16)}</g></g>` +
    `<rect x="-100" y="-62" width="200" height="124" rx="10" fill="#FFFDF7" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-100,-56 L0,8 L100,-56" fill="none" stroke="#E2D9C6" stroke-width="4"/><rect x="-100" y="24" width="200" height="18" fill="${C.red}"/><path d="M-100,24 H100 M-100,42 H100" stroke="${C.gold}" stroke-width="4"/>` +
    `<text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.red}">शगुन</text>` +
    `<g id="${id}-ok" opacity="0"><circle cx="86" cy="-54" r="22" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M75,-54 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g>`;
}
function envelopeFill(id, k) {
  k = clamp(k); const el = $(id + '-in'); if (el) el.setAttribute('transform', `translate(0,${(70 - E.back(k) * 115).toFixed(1)})`);
  const ok = $(id + '-ok'); if (ok) { op(ok, k >= 1 ? 1 : 0); }
}

// ===== Online lehenga aur jo aaya (2026-12-11) =====
// deliveryBoxSVG(id, w): an open cardboard delivery box, base on (0,0), w wide; the two top flaps `${id}-fl` / `${id}-fr`
// fold open with boxOpen(id, k) (0 shut .. 1 open); a shipping label and tape on the front
function deliveryBoxSVG(id, w = 380) {
  const h = w * .62, x0 = -w / 2;
  return `<g id="${id}"><rect x="${x0}" y="${-h}" width="${w}" height="${h}" rx="6" fill="#C9955A" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${x0},${-h + 18} H${-x0}" stroke="#B07D45" stroke-width="5"/><rect x="${-24}" y="${-h}" width="48" height="${h}" fill="#E3C08E" opacity=".75"/>` +
    `<g transform="translate(${x0 + w * .28},${-h * .45})"><rect x="-60" y="-34" width="120" height="68" rx="6" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M-46,-16 h70 M-46,0 h92 M-46,16 h56" stroke="#9A8F86" stroke-width="5"/></g>` +
    `<g id="${id}-fl"><path d="M${x0},${-h} L${x0 + w / 2},${-h} L${x0 + w / 2 - 20},${-h - 70} L${x0 - 20},${-h - 70} Z" fill="#B88448" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>` +
    `<g id="${id}-fr"><path d="M${-x0},${-h} L0,${-h} L20,${-h - 70} L${-x0 + 20},${-h - 70} Z" fill="#B88448" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g></g>`;
}
function boxOpen(id, k) {
  const h = 380 * .62; k = clamp(k);
  const fl = $(id + '-fl'), fr = $(id + '-fr');
  if (fl) fl.setAttribute('transform', `translate(0,${(-k * 10).toFixed(1)}) rotate(${(-k * 150).toFixed(1)} ${-190} ${-h})`);
  if (fr) fr.setAttribute('transform', `translate(0,${(-k * 10).toFixed(1)}) rotate(${(k * 150).toFixed(1)} ${190} ${-h})`);
}
// cheapLehengaSVG(id, k): the "ghar pe aaya" online lehenga: a thin, flat, too-shiny skirt and blouse on a hanger, hook
// at (0,0), about 380 tall; k (0..1) collapses it (the skirt goes limp and flat, `${id}-sk`); plastic shine streaks
function cheapLehengaSVG(id, c = '#F06AA0', d = '#D04C82') {
  return `<g id="${id}"><path d="M0,0 v18 M-50,40 L0,18 L50,40" fill="none" stroke="#7A6E66" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="-48" y="40" width="96" height="70" rx="10" fill="${d}" stroke="${OL}" stroke-width="4"/>` +
    `<g id="${id}-sk"><path d="M-46,110 L46,110 L70,380 L-70,380 Z" fill="${c}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-30,130 L-44,360 M0,130 V370 M30,130 L44,360" stroke="#FFFFFF" stroke-width="6" opacity=".55"/><path d="M-66,362 H66" stroke="#F7E26B" stroke-width="10" opacity=".9"/>` +
    `<path d="M-40,160 l10,-14 l10,14 l-10,14 z M20,240 l8,-12 l8,12 l-8,12 z M-14,300 l8,-12 l8,12 l-8,12 z" fill="#FFFFFF" opacity=".9"/></g></g>`;
}
function cheapLehengaFlop(id, k) {
  const sk = $(id + '-sk'); if (!sk) return; k = clamp(k);
  sk.setAttribute('transform', `translate(0,110) scale(${(1 - k * .35).toFixed(3)},${(1 - k * .55).toFixed(3)}) skewX(${(k * 8).toFixed(1)}) translate(0,-110)`);
}
// websiteCardSVG(id, w, h, inner): a browser window (dots, an address bar with no real site name) centred on (0,0); draw
// `inner` around (0,0) in the page area; `${id}-tag` is a "Designer ✨" ribbon to pop in
function websiteCardSVG(id, w, h, inner) {
  return `<g id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${-w / 2},${-h / 2 + 22} Q${-w / 2},${-h / 2} ${-w / 2 + 22},${-h / 2} H${w / 2 - 22} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 22} V${-h / 2 + 70} H${-w / 2} Z" fill="#EDE7E1" stroke="${OL}" stroke-width="4"/>` +
    [0, 1, 2].map(i => `<circle cx="${-w / 2 + 34 + i * 30}" cy="${-h / 2 + 35}" r="9" fill="${['#F26B5B', '#F7C548', '#5BC27A'][i]}"/>`).join('') +
    `<rect x="${-w / 2 + 130}" y="${-h / 2 + 18}" width="${w - 160}" height="34" rx="17" fill="#fff" stroke="#D6CEC6" stroke-width="3"/><text x="${-w / 2 + 150}" y="${-h / 2 + 42}" font-family="Inter" font-weight="700" font-size="20" fill="#9A8F86">www.lehenga-shop…</text>` +
    `<defs><clipPath id="${id}-cp"><rect x="${-w / 2 + 6}" y="${-h / 2 + 72}" width="${w - 12}" height="${h - 78}" rx="16"/></clipPath></defs><g clip-path="url(#${id}-cp)">${inner}</g>` +
    `<g id="${id}-tag" opacity="0"><g transform="translate(${w / 2 - 110},${-h / 2 + 120}) rotate(8)"><rect x="-96" y="-28" width="192" height="56" rx="12" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">Designer ✨</text></g></g></g>`;
}

// ===== Tag abhi tak laga (2026-12-11) =====
// taggedLehengaSVG(id, look, sc, text): a lehenga on a hanger (look as for lehengaHangerSVG), hook at (0,0), with a shop
// tag on a string from the waist (`${id}-tag`, pivot at its string top; swing it with tagSwing(id, t)); the tag shows
// text (default "NEW", never a price) and a little barcode
function taggedLehengaSVG(id, look, sc = 1, text = 'NEW') {
  return `<g id="${id}" transform="scale(${sc})">${lehengaHangerSVG('', look)}` +
    `<g id="${id}-tag"><path d="M60,40 Q90,70 96,110" fill="none" stroke="${OL}" stroke-width="3"/>` +
    `<g transform="translate(96,150) rotate(-8)"><rect x="-46" y="-42" width="92" height="120" rx="10" fill="#FFF8EC" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-26" r="7" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
    `<text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.red}">${text}</text>` +
    [...Array(9)].map((_, i) => `<rect x="${-30 + i * 7}" y="34" width="${i % 3 ? 3 : 5}" height="26" fill="${OL}"/>`).join('') + `</g></g></g>`;
}
function tagSwing(id, t, amp = 10) { const el = $(id + '-tag'); if (el) el.setAttribute('transform', `rotate(${(Math.sin(t * 3.2) * amp).toFixed(2)} 60 40)`); }
// garmentBagSVG(c): a zipped garment bag on a hanger (hook at (0,0)), about 470 tall, with just a lehenga hem (c = { c, b })
// peeking out at the bottom and a small "NEW 🏷️" tag on the zip
function garmentBagSVG(c = { c: '#F6B49A', b: C.gold }) {
  return `<path d="M0,0 v24 M-60,52 L0,24 L60,52" fill="none" stroke="#7A6E66" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M${-30},${440} Q0,476 30,440 L40,470 Q0,500 -40,470 Z" fill="${c.c}" stroke="${OL}" stroke-width="4"/><path d="M-36,466 Q0,492 36,466" stroke="${c.b}" stroke-width="7" fill="none"/>` +
    `<path d="M-70,50 L70,50 L110,440 Q0,470 -110,440 Z" fill="#5E6A78" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M0,56 V450" stroke="#3E4854" stroke-width="5" stroke-dasharray="7 5"/><rect x="-8" y="96" width="16" height="30" rx="5" fill="#C9CED4" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M-60,90 L-90,400" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".25"/>` +
    `<g transform="translate(26,150) rotate(10)"><rect x="-30" y="-16" width="60" height="32" rx="6" fill="#FFF8EC" stroke="${OL}" stroke-width="3"/><text y="7" text-anchor="middle" font-family="Inter" font-weight="900" font-size="16" fill="${C.red}">NEW</text></g>`;
}

// ===== Gujarati shaadi 7 outfits (2026-12-11) =====
// marigoldBorderBG(id, col, col2): a bright flat colour (col, with a soft lighter centre col2) framed all round by a
// marigold-and-leaf border (orange/yellow flowers, small green leaves), for fast "one function per beat" cuts
function marigoldBorderBG(id, col = '#F7C548', col2 = '#FFE38A') {
  let s = `<rect width="${W}" height="${H}" fill="${col}"/><circle cx="540" cy="900" r="620" fill="${col2}" opacity=".55"/>`;
  const fl = (x, y, i) => `<g transform="translate(${x},${y})"><circle r="26" fill="${i % 3 ? '#F28C1E' : '#F7B500'}" stroke="${OL}" stroke-width="3"/><circle r="12" fill="${i % 3 ? '#D96A0C' : '#E89A00'}"/></g>` +
    (i % 2 ? `<path d="M${x + 20},${y + 18} q22,4 30,22 q-24,0 -30,-22 Z" fill="#4E9A3A" stroke="${OL}" stroke-width="2.5"/>` : '');
  let i = 0;
  for (let x = 30; x <= W; x += 56) { s += fl(x, 28, i++) + fl(x, H - 28, i++); }
  for (let y = 84; y < H - 56; y += 56) { s += fl(28, y, i++) + fl(W - 28, y, i++); }
  return `<g id="${id}">${s}</g>`;
}
// rentStackScreen(id, looks, labels): a phone screen (for phoneSVG 560x1000) with the "? ? ?" header and a 2-column
// stack of small rental cards `${id}-k0..n-1` (each a hanger look, a label and a green "Rent ✓"); pop them in one by one
// (op / tf) and show `${id}-real` at the reveal. A look with saree: true shows a folded saree (look.c / look.b) instead.
function rentStackScreen(id, looks, labels) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>`;
  looks.forEach((lk, k) => {
    const x = k === 6 ? 0 : -122 + (k % 2) * 244, y = -250 + (k / 2 | 0) * 186;
    s += `<g transform="translate(${x},${y})"><g id="${id}-k${k}" opacity="0"><rect x="-112" y="-82" width="224" height="170" rx="18" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<rect x="-100" y="-70" width="84" height="146" rx="12" fill="#F7E3D3"/>` + (lk.saree ? `<g transform="translate(-58,4)">${foldedSilkSVG(lk.c, lk.b || C.gold, .36)}</g>` : `<g transform="translate(-58,-38)">${lehengaHangerSVG('', lk, .24)}</g>`) +
      `<text x="-6" y="-24" font-family="Inter" font-weight="900" font-size="24" fill="${C.text}">${labels[k]}</text>` +
      `<g transform="translate(50,44)"><rect x="-52" y="-22" width="104" height="44" rx="22" fill="${C.emerald}"/><text y="8" text-anchor="middle" font-family="Inter" font-weight="900" font-size="21" fill="#fff">Rent ✓</text></g></g></g>`;
  });
  return s;
}

// ===== Udhaar lehenga (2026-12-11) =====
// lehengaFlawSVG(kind, sc): damage drawn over a lehengaHangerSVG (same origin and scale sc): 'stain' (a brown blot on the
// skirt), 'latkan' (the dupatta's tassels with one missing: a dashed gap and a red ✕), 'stitch' (an open side seam with
// loose threads). Put it right after the hanger, inside an id to pop it in.
function lehengaFlawSVG(kind, sc = 1) {
  let s = '';
  if (kind === 'stain') s = `<path d="M-70,150 q20,-30 50,-14 q34,-6 36,22 q22,18 -2,36 q-10,30 -44,16 q-34,10 -44,-16 q-22,-18 4,-44 Z" fill="#7A4A26" opacity=".85" stroke="#5A3418" stroke-width="3"/><circle cx="30" cy="210" r="10" fill="#7A4A26" opacity=".8"/>`;
  if (kind === 'latkan') {
    [[84, 262], [106, 268]].forEach(([x, y]) => { s += `<path d="M${x},${y - 14} V${y + 18}" stroke="${OL}" stroke-width="3"/><circle cx="${x}" cy="${y + 30}" r="12" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`; });
    s += `<circle cx="128" cy="300" r="14" fill="none" stroke="#D9363E" stroke-width="4" stroke-dasharray="6 5"/><path d="M118,290 l20,20 M138,290 l-20,20" stroke="#D9363E" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (kind === 'stitch') s = `<path d="M118,60 L104,110 L124,140 L100,190 L122,230" fill="#FFF8EC" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M104,110 q30,10 40,40 M100,190 q-24,20 -16,50 M124,140 q24,4 34,24" fill="none" stroke="${C.gold}" stroke-width="3"/>`;
  return `<g transform="scale(${sc})">${s}</g>`;
}
// reachArmSVG(skin, sleeve): a grabby arm pointing along +x from (0,0) (sleeve first, then the forearm and an open hand
// at about x 300); rotate / move it into the frame from an edge, and wiggle it
function reachArmSVG(skin = '#C98B62', sleeve = '#F49AB8') {
  return `<path d="M-40,-34 H120 Q140,0 120,34 H-40 Z" fill="${sleeve}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M118,-22 H250 Q262,0 250,22 H118 Z" fill="${skin}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M246,-26 Q268,-40 290,-36 L330,-52 Q340,-46 334,-38 L302,-22 L344,-26 Q352,-18 344,-12 L304,-6 L342,4 Q348,12 340,16 L300,10 L330,24 Q334,34 324,34 L290,24 Q262,30 246,22 Z" fill="${skin}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
}
// bookingRowsScreen(id, look, title, rows): a phone screen (for phoneSVG 560x1000): "? ? ?" header (`${id}-real` = the
// real header), the outfit card on top, then rows `${id}-r0..` (text + green ✓) to pop one by one, e.g. Booked / Deposit / Rent
function bookingRowsScreen(id, look, title, rows) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<rect x="-230" y="-350" width="460" height="300" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-212" y="-332" width="170" height="264" rx="16" fill="#E6ECF7"/>` +
    `<g transform="translate(-127,-300)">${lehengaHangerSVG('', look, .38)}</g>` +
    `<text x="-20" y="-240" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${title[0]}</text><text x="-20" y="-196" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${title[1]}</text>`;
  rows.forEach((r, i) => { const y = 30 + i * 110;
    s += `<g id="${id}-r${i}" opacity="0"><rect x="-230" y="${y - 40}" width="460" height="80" rx="40" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<text x="-190" y="${y + 12}" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${r}</text>` +
      `<circle cx="180" cy="${y}" r="26" fill="${C.emerald}"/><path d="M167,${y} l9,10 l18,-20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`; });
  return s;
}

// ===== Baraat matching sherwani (2026-12-11) =====
// baraatRoadBG(id): a baraat road at night: deep blue sky, zig-zag strings of bulbs (class twinkle), lit building
// silhouettes, a marigold gate on the right, a road with a red carpet strip; floor at FLOOR
function baraatRoadBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#1C2347"/><circle cx="540" cy="700" r="560" fill="#2E3A6E" opacity=".7"/>`;
  [[0, 520, 200, '#2A3260'], [180, 420, 240, '#323B6E'], [400, 560, 180, '#2A3260'], [560, 460, 260, '#323B6E'], [800, 520, 280, '#2A3260']].forEach(([x, y, w, c]) => {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${FLOOR - y}" fill="${c}"/>`;
    for (let r = y + 40; r < FLOOR - 60; r += 90) for (let q = x + 30; q < x + w - 30; q += 70) s += `<rect x="${q}" y="${r}" width="30" height="40" rx="4" fill="${(q + r) % 3 ? '#F7D774' : '#3E4880'}" opacity=".85"/>`;
  });
  for (let k = 0; k < 3; k++) { const y0 = 180 + k * 120;
    s += `<path d="M0,${y0} Q270,${y0 + 70} 540,${y0} Q810,${y0 + 70} 1080,${y0}" fill="none" stroke="#0E1330" stroke-width="3"/>`;
    for (let i = 0; i <= 20; i++) { const x = i * 54, y = y0 + 70 * 4 * ((x % 540) / 540) * (1 - (x % 540) / 540) * .5;
      s += `<circle class="twinkle" cx="${x}" cy="${(y + 8).toFixed(1)}" r="9" fill="${['#F7C548', '#F49AB8', '#FFFFFF', '#8FD3E8'][(i + k) % 4]}" style="animation-delay:${((i * .29 + k * .4) % 1.6).toFixed(2)}s"/>`; } }
  s += `<rect y="${FLOOR - 20}" width="${W}" height="${H - FLOOR + 20}" fill="#4A4A55"/><rect y="${FLOOR - 20}" width="${W}" height="14" fill="#6A6A75"/>` +
    `<path d="M300,${FLOOR - 6} L780,${FLOOR - 6} L980,${H} L100,${H} Z" fill="#B3202A"/><path d="M300,${FLOOR - 6} L780,${FLOOR - 6}" stroke="${C.gold}" stroke-width="8"/>`;
  return `<g id="${id}">${s}</g>`;
}
// dholSVG(): a dhol drum on a strap, centred on (0,0), about 200 wide (put it at a drummer's waist; bob it on the beat)
function dholSVG() {
  return `<path d="M-60,-120 Q0,-40 60,-120" fill="none" stroke="#C0262D" stroke-width="10"/>` +
    `<rect x="-100" y="-60" width="200" height="120" rx="20" fill="#C0262D" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-100,-60 L-40,60 L20,-60 L80,60" fill="none" stroke="${C.gold}" stroke-width="6"/>` +
    `<ellipse cx="-100" cy="0" rx="22" ry="60" fill="#F3E6CC" stroke="${OL}" stroke-width="5"/><ellipse cx="100" cy="0" rx="22" ry="60" fill="#F3E6CC" stroke="${OL}" stroke-width="5"/>`;
}
// sherwaniSizeScreen(id, c, sizes): a phone screen (for phoneSVG 560x1000) with the "? ? ?" header (`${id}-real` = the
// real header), filter chips "👔 Men" / "🎨 Peach" (`${id}-f0/1`, show them in turn) and one sherwani card per size
// (`${id}-k0..`, each a peach sherwani on a hanger with its size and a green ✓); a "Same shade ✓" banner `${id}-same`
function sherwaniSizeScreen(id, c, sizes = ['S', 'M', 'L', 'XL', 'XXL'], o = {}) { // o.filters = [two chip labels], o.banner = banner text
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>`;
  (o.filters || ['👔 Men', '🎨 Peach']).map((t, i) => [t, i ? 110 : -110]).forEach(([t, x], i) => { s += `<g id="${id}-f${i}" opacity="0"><rect x="${x - 95}" y="-366" width="190" height="60" rx="30" fill="${C.red}"/><text x="${x}" y="-325" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">${t}</text></g>`; });
  sizes.forEach((z, k) => {
    const x = k === 4 ? 0 : -122 + (k % 2) * 244, y = -205 + (k / 2 | 0) * 200;
    s += `<g transform="translate(${x},${y})"><g id="${id}-k${k}" opacity="0"><rect x="-112" y="-88" width="224" height="180" rx="18" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<g transform="translate(-50,-20)">${sherwaniHangerSVG('', c.c, c.d, .3)}</g>` +
      `<text x="48" y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">${z}</text>` +
      `<circle cx="80" cy="-58" r="18" fill="${C.emerald}"/><path d="M71,-58 l6,7 l12,-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></g>`;
  });
  s += `<g id="${id}-same" opacity="0"><rect x="-200" y="330" width="400" height="76" rx="38" fill="${C.emerald}"/><text y="380" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">${o.banner || 'Same shade ✓'}</text></g>`;
  return s;
}

// ===== Sherwani ab kab pehnunga (2026-12-11) =====
// monthPagesSVG(id, pages): a stack of month calendar pages (each a bookingCalendarSVG, 600 x 600, centred on (0,0));
// pages = [['MAHINA 1', 2], ['MAHINA 2', 3]] = page title and how many dates get a booking tick. Pages `${id}-p0..`,
// ticks `${id}-p<i>-t<k>`. monthPages(id, n, t, times, tickGap) flips to page i at times[i] (the old page tears up and
// away) and pops its ticks in one by one.
function monthPagesSVG(id, pages) {
  return pages.map(([title, n], i) => `<g id="${id}-p${i}" opacity="${i ? 0 : 1}">${bookingCalendarSVG(`${id}-p${i}`, title, n, [3, 9, 14, 20, 26, 29])}</g>`).reverse().join('');
}
function monthPages(id, n, t, times, tickGap = .3) {
  for (let i = 0; i < n; i++) {
    const el = $(`${id}-p${i}`); if (!el) continue;
    const on = t >= times[i], next = i + 1 < n ? P(t, times[i + 1], .35, E.in) : 0;
    op(el, on ? 1 - next : 0); tf(el, 0, -next * 500, 1, -next * 25);
    for (let k = 0; k < 6; k++) { const tk = $(`${id}-p${i}-t${k}`); if (tk) { const a = P(t, times[i] + .3 + k * tickGap, .25, E.back); op(tk, a > 0 ? 1 : 0); tf(tk, 0, 0, lerp(.3, 1, a)); } }
  }
}

// ===== Ek shaadi teen rishte (2026-12-11) =====
// ringPhoneSVG(id, sc): a ringing mobile (dark phone, green call screen with a 📞) with ring arcs either side, centred on
// (0,0); ringPhone(id, t, t0, dur) pops it in at t0 and shakes it with pulsing arcs while it rings (dur seconds).
function ringPhoneSVG(id, sc = 1) {
  return `<g id="${id}" opacity="0"><g transform="scale(${sc})"><g id="${id}-b"><rect x="-46" y="-80" width="92" height="160" rx="16" fill="#2A2A2A" stroke="${OL}" stroke-width="5"/>` +
    `<rect x="-36" y="-66" width="72" height="124" rx="8" fill="#5BC48A"/><text y="16" text-anchor="middle" font-size="46">📞</text></g>` +
    `<g id="${id}-w" fill="none" stroke="${C.red}" stroke-width="7" stroke-linecap="round"><path d="M-70,-30 Q-86,0 -70,30 M-90,-48 Q-114,0 -90,48 M70,-30 Q86,0 70,30 M90,-48 Q114,0 90,48"/></g></g></g>`;
}
function ringPhone(id, t, t0, dur = 1.5) {
  const el = $(id); if (!el) return; const k = P(t, t0, .3, E.back), on = t > t0, ringing = on && t < t0 + dur;
  op(el, on ? 1 : 0); tf($(`${id}-b`), 0, 0, lerp(.3, 1, k), ringing ? Math.sin(t * 40) * 9 : 0);
  op($(`${id}-w`), ringing ? .4 + .6 * Math.abs(Math.sin(t * 8)) : 0);
}

// ===== Saas ki 40 sarees (2026-12-11) =====
// jhoolaSVG(id, w, len): a wooden swing (jhoola) hanging on two chains from the top; seat centre at (0,0), chains go up
// len px. Draw a person's bust between `${id}-back` (call first) and the seat front: jhoolaSVG returns both parts as
// { back, front } (back opens the `${id}` group, front closes it, so a bust drawn between swings with it).
// jhoolaSway(id, t, a) rocks it a px side to side.
function jhoolaSVG(id, w = 520, len = 900) {
  const ch = x => `<path d="M${x},${-len} V-10" stroke="#5A4A3A" stroke-width="10" stroke-dasharray="22 8" stroke-linecap="round"/>`;
  return { back: `<g id="${id}">` + ch(-w / 2 + 30) + ch(w / 2 - 30) + `<rect x="${-w / 2}" y="-150" width="${w}" height="130" rx="18" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>` +
      [-.3, 0, .3].map(k => `<path d="M${w * k},-140 V-30" stroke="${C.woodDark}" stroke-width="8"/>`).join(''),
    front: `<rect x="${-w / 2 - 14}" y="-24" width="${w + 28}" height="44" rx="12" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
      `<path d="M${-w / 2 + 10},20 q30,40 60,0 q30,40 60,0" fill="none" stroke="${C.gold}" stroke-width="6"/></g>` };
}
function jhoolaSway(id, t, a = 18) { tf($(id), Math.sin(t * 1.6) * a, 0, 1); }
// foldedSilkSVG(c, b, sc): a folded silk saree (cloth colour c, zari border b), centred on (0,0), 200 x 90 at sc 1
function foldedSilkSVG(c, b, sc = 1) {
  return `<g transform="scale(${sc})"><rect x="-100" y="-45" width="200" height="90" rx="10" fill="${c}" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="-100" y="20" width="200" height="16" fill="${b}"/><path d="M-100,-12 H100" stroke="#ffffff55" stroke-width="5"/>` +
    [-60, -20, 20, 60].map(x => `<circle cx="${x}" cy="-28" r="5" fill="${b}"/>`).join('') + `</g>`;
}
// sareeRowsScreen(id, rows, badge): an app screen for phoneSVG(…, 560, 1000, inner): "? ? ?" header (`${id}-real`
// hidden real header to flip in) and one row per saree (`${id}-r<i>`, hidden) with a folded silk, its title and a
// green badge (`${id}-b<i>`, hidden) saying badge ("Rent par ✓", "Booked ✓"). rows = [[cloth, border, title], …]
function sareeRowsScreen(id, rows, badge = 'Booked ✓') {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<text x="-220" y="-326" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">Meri sarees 🥻</text>`;
  rows.forEach(([c, b, title], i) => { const y = -210 + i * 170;
    s += `<g id="${id}-r${i}" opacity="0"><rect x="-236" y="${y - 70}" width="472" height="140" rx="22" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<g transform="translate(-150,${y})">${foldedSilkSVG(c, b, .6)}</g><text x="-50" y="${y - 12}" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">${title}</text>` +
      `<g id="${id}-b${i}" opacity="0"><rect x="-50" y="${y + 6}" width="200" height="48" rx="24" fill="${C.emerald}"/><text x="50" y="${y + 40}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">${badge}</text></g></g>`; });
  return s;
}

// ===== Buffet kurta fit nahi (2026-12-11) =====
// buffetCounterSVG(x, y, w): a wedding buffet counter (white cloth with a marigold swag, 4 steel chafing dishes with
// steam and food colours, a "BUFFET 🍛" sign), table top at y, centred on x
function buffetCounterSVG(x, y, w = 900) {
  const food = ['#E8A33D', '#C0262D', '#F2E6C9', '#2E8B57'];
  let s = `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="0" width="${w}" height="260" rx="10" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${-w / 2},20 ` + [...Array(6)].map((_, i) => `Q${-w / 2 + w / 12 + i * w / 6},90 ${-w / 2 + (i + 1) * w / 6},20`).join(' ') + `" fill="none" stroke="#F2A03D" stroke-width="16" stroke-linecap="round"/>`;
  food.forEach((f, i) => { const cx = -w / 2 + w / 8 + i * w / 4;
    s += `<ellipse cx="${cx}" cy="-6" rx="${w / 10}" ry="18" fill="#B9C2CB" stroke="${OL}" stroke-width="4"/><path d="M${cx - w / 10},-6 Q${cx},${-60} ${cx + w / 10},-6" fill="${f}" stroke="${OL}" stroke-width="4"/>` +
      [-20, 10].map(dx => `<path class="steam" d="M${cx + dx},-70 q-12,-24 0,-48 q12,-24 0,-48" fill="none" stroke="#ffffffcc" stroke-width="8" stroke-linecap="round"/>`).join(''); });
  return s + `<rect x="-130" y="-250" width="260" height="80" rx="16" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><text y="-196" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">BUFFET 🍛</text></g>`;
}
// kurtaButtonSVG(id): one kurta button (gold, 4 holes), centred on (0,0); fly it with buttonFly(id, t, t0, from, to)
// (it spins along an arc from from=[x,y] to to=[x,y] in 0.7 s, then bounces once on the floor)
function kurtaButtonSVG(id) { return `<g id="${id}" opacity="0"><circle r="20" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>` + [[-6, -6], [6, -6], [-6, 6], [6, 6]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.5" fill="${OL}"/>`).join('') + `</g>`; }
function buttonFly(id, t, t0, from, to) {
  const k = clamp((t - t0) / .7); op($(id), t > t0 ? 1 : 0);
  const x = lerp(from[0], to[0], k), y = lerp(from[1], to[1], k) - Math.sin(k * Math.PI) * 260 - (k === 1 ? Math.abs(Math.sin((t - t0 - .7) * 9)) * 40 * Math.max(0, 1 - (t - t0 - .7) * 2) : 0);
  tf($(id), x, y, 1, (t - t0) * 900);
}

// ===== Lehenge ki EMI (2026-12-11) =====
// smsCardSVG(id, title, text, kind, w): a generic phone message banner (no bank name, no logo), centred on (0,0).
// kind 'emi' = grey envelope icon 📩, 'booking' = green bell 🔔. Hidden (`${id}`, opacity 0): pop it in with data-k or op.
function smsCardSVG(id, title, text, kind = 'emi', w = 600) {
  const ic = kind === 'booking' ? `<circle cx="${-w / 2 + 60}" cy="0" r="36" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><text x="${-w / 2 + 60}" y="14" text-anchor="middle" font-size="38">🔔</text>`
    : `<circle cx="${-w / 2 + 60}" cy="0" r="36" fill="#8C96A3" stroke="${OL}" stroke-width="3"/><rect x="${-w / 2 + 38}" y="-15" width="44" height="30" rx="4" fill="#fff"/><path d="M${-w / 2 + 38},-15 l22,17 l22,-17" fill="none" stroke="#8C96A3" stroke-width="4"/>`;
  return `<g id="${id}" opacity="0"><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="28" fill="#fff" stroke="${OL}" stroke-width="4"/>` + ic +
    `<text x="${-w / 2 + 116}" y="-12" font-family="Inter" font-weight="700" font-size="26" fill="#655C57">${title}</text>` +
    `<text x="${-w / 2 + 116}" y="30" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${text}</text></g>`;
}
// dustSVG(id, w): a few grey dust puffs and a cobweb corner over something w wide (centred on (0,0)); hidden, fade in
function dustSVG(id, w = 400) {
  return `<g id="${id}" opacity="0">` + [[-.35, -.1], [0, .1], [.3, -.15], [-.1, .3], [.38, .25]].map(([a, b], i) => `<g transform="translate(${a * w},${b * w})"><circle r="${22 + i * 3}" fill="#BDB5AA" opacity=".55"/><circle cx="18" cy="-8" r="${16 + i * 2}" fill="#BDB5AA" opacity=".5"/></g>`).join('') +
    `<path d="M${w / 2},${-w / 2} q-60,10 -80,70 M${w / 2},${-w / 2} q-30,40 -40,90 M${w / 2 - 60},${-w / 2 + 40} q20,-10 40,10" fill="none" stroke="#9C948A" stroke-width="3"/></g>`;
}

// ===== Mummy ki 7 sarees, Papa ka BP (2026-12-11) =====
// bpMachineSVG(id): a home BP monitor (white box, grey cuff tube going off to the left), centred on (0,0), 300 x 220;
// the reading `${id}-n` and its label `${id}-l`; bpSet(id, n) shows n and turns the screen green (≤ 125, "NORMAL"),
// amber (≤ 150) or red with a 🚨 (above); bpShake(id, t, k) jiggles it by k (0…1).
function bpMachineSVG(id) {
  return `<g id="${id}"><path d="M-150,40 Q-260,60 -300,160" fill="none" stroke="#6F7884" stroke-width="12" stroke-linecap="round"/>` +
    `<rect x="-150" y="-110" width="300" height="220" rx="28" fill="#FBFBF6" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect id="${id}-scr" x="-120" y="-84" width="240" height="120" rx="14" fill="#CFEBD6" stroke="${OL}" stroke-width="4"/>` +
    `<text id="${id}-n" x="0" y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="76" fill="${C.text}">120</text>` +
    `<text id="${id}-l" x="0" y="80" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">BP</text>` +
    `<circle cx="100" cy="72" r="16" fill="${C.red}" stroke="${OL}" stroke-width="3"/></g>`;
}
function bpSet(id, n) {
  const a = $(`${id}-n`), l = $(`${id}-l`), r = $(`${id}-scr`); if (!a) return;
  a.textContent = Math.round(n);
  const ok = n <= 125, mid = n <= 150;
  r.setAttribute('fill', ok ? '#CFEBD6' : mid ? '#FBE3A6' : '#F6B3B0');
  l.textContent = ok ? 'NORMAL ✅' : mid ? 'BP 📈' : 'BP 🚨';
}
function bpShake(id, t, k) { tf($(id), Math.sin(t * 40) * 6 * k, 0, 1, Math.sin(t * 33) * 3 * k); }

// ===== Watchman teesri baar (2026-12-11) =====
// partyGateBG(id): night at a party plot gate: dark blue sky, a tall flower arch (marigold and rose strings, fairy bulbs
// with class twinkle, a "SWAGAT 🙏" board), the open gate leaf on each side, a red carpet going in; floor at FLOOR
function partyGateBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#1E2A4A"/><circle cx="900" cy="260" r="60" fill="#F6E7B8" opacity=".9"/>` +
    `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#5A5048"/><path d="M420,${FLOOR} L660,${FLOOR} L780,${H} L300,${H} Z" fill="${C.red}" opacity=".9"/>`;
  s += [130, 950].map(x => `<rect x="${x - 50}" y="380" width="100" height="${FLOOR - 380}" fill="#E8C25E" stroke="${OL}" stroke-width="${OW}"/>` +
    [...Array(9)].map((_, i) => `<circle cx="${x}" cy="${410 + i * 82}" r="26" fill="${i % 2 ? '#E5408A' : '#F2A03D'}" stroke="${OL}" stroke-width="3"/>`).join('')).join('');
  s += `<path d="M80,420 Q540,120 1000,420" fill="none" stroke="#E8C25E" stroke-width="70" stroke-linecap="round"/><path d="M80,420 Q540,120 1000,420" fill="none" stroke="${OL}" stroke-width="4" stroke-dasharray="0" opacity=".6"/>` +
    [...Array(13)].map((_, i) => { const k = i / 12, x = 80 + k * 920, y = 420 - Math.sin(k * Math.PI) * 300 * .97; return `<circle cx="${x}" cy="${y}" r="24" fill="${i % 2 ? '#E5408A' : '#F2A03D'}" stroke="${OL}" stroke-width="3"/>`; }).join('') +
    [...Array(14)].map((_, i) => { const k = (i + .5) / 14, x = 80 + k * 920, y = 470 - Math.sin(k * Math.PI) * 290; return `<circle class="twinkle" cx="${x}" cy="${y}" r="9" fill="#FFE38A"/>`; }).join('') +
    `<rect x="380" y="150" width="320" height="90" rx="18" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><text x="540" y="210" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#FFE38A">SWAGAT 🙏</text>`;
  s += [[-1, 0], [1, W]].map(([k, x]) => `<g transform="translate(${x},${FLOOR})">` + [...Array(5)].map((_, i) => `<path d="M${-k * (10 + i * 34)},0 V-360" stroke="#4A4A52" stroke-width="10"/>`).join('') + `<path d="M${-k * 10},-340 H${-k * 160} M${-k * 10},-40 H${-k * 160}" stroke="#4A4A52" stroke-width="12"/></g>`).join('');
  return s;
}
// gateRegisterSVG(id, rows): the watchman's open register, centred on (0,0), 760 x 540: a "GATE ENTRY" heading and one
// handwritten row per entry rows = [[day, text], …] (`${id}-r<i>`, hidden) with a yellow highlighter `${id}-h<i>` (hidden).
// gateRegisterMark(id, i, t, t0) pops row i in at t0 and sweeps its highlighter across over 0.4 s
function gateRegisterSVG(id, rows) {
  let s = `<g id="${id}"><path d="M-380,-270 Q-190,-300 0,-262 Q190,-300 380,-270 L380,270 Q190,240 0,278 Q-190,240 -380,270 Z" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M0,-262 V278" stroke="${OL}" stroke-width="4" opacity=".5"/><text x="0" y="-200" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.red}" letter-spacing="3">GATE ENTRY 📒</text>` +
    [...Array(5)].map((_, i) => `<path d="M-340,${-130 + i * 90} H340" stroke="#C9D6EA" stroke-width="3"/>`).join('');
  rows.forEach(([day, text], i) => { const y = -150 + i * 90;
    s += `<g id="${id}-r${i}" opacity="0"><rect id="${id}-h${i}" x="-340" y="${y - 30}" width="680" height="56" rx="10" fill="#FFE45C" opacity=".75" transform="scale(0,1)"/>` +
      `<text x="-320" y="${y + 10}" font-family="Comic Sans MS, Inter" font-weight="700" font-size="38" fill="#2E4A7A">${day}</text>` +
      `<text x="-140" y="${y + 10}" font-family="Comic Sans MS, Inter" font-weight="700" font-size="38" fill="#2E4A7A">${text}</text></g>`; });
  return s + `</g>`;
}
function gateRegisterMark(id, i, t, t0) {
  op($(`${id}-r${i}`), t > t0 ? 1 : 0);
  const h = $(`${id}-h${i}`); if (h) h.setAttribute('transform', `translate(-340,0) scale(${clamp((t - t0 - .2) / .4)},1) translate(340,0)`);
}

// ===== Lehenga bechne gayi (2026-12-11) =====
// secondHandShopBG(id): a cramped second-hand clothes shop: a peeling green wall, a crooked "PURANE KAPDE · KHAREED-BECH"
// board, shelves stuffed with folded clothes, a hanging rail of faded kurtas, a tube light, a wooden counter top at
// y FLOOR-140 across the bottom (draw people before it is NOT needed: the counter is drawn by shopCounterFrontSVG)
function secondHandShopBG(id) {
  const fade = ['#B9A68C', '#9FAFB8', '#C4A3A3', '#A8B79A', '#BFB08A', '#A9A0C2'];
  let s = `<rect width="${W}" height="${H}" fill="#9DB59A"/>` + [[120, 520], [860, 760], [300, 980]].map(([x, y]) => `<path d="M${x},${y} q30,-20 60,0 q20,30 -10,40 q-40,10 -50,-40" fill="#C9D6C4"/>`).join('') +
    `<g transform="translate(540,250) rotate(-3)"><rect x="-330" y="-60" width="660" height="120" rx="10" fill="#F2E6C9" stroke="${OL}" stroke-width="${OW}"/><text y="-6" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.red}">PURANE KAPDE</text><text y="40" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="${C.text}">KHAREED · BECH</text></g>` +
    `<rect x="760" y="360" width="260" height="20" rx="10" fill="#FFFDF2" stroke="${OL}" stroke-width="4"/>`;
  [440, 600, 760].forEach((y, r) => { s += `<rect x="40" y="${y}" width="360" height="16" fill="${C.woodDark}" stroke="${OL}" stroke-width="3"/>` +
    [...Array(5)].map((_, i) => `<rect x="${50 + i * 70}" y="${y - 52 - (i % 2) * 8}" width="64" height="${52 + (i % 2) * 8}" rx="6" fill="${fade[(i + r) % 6]}" stroke="${OL}" stroke-width="3"/>`).join(''); });
  s += `<rect x="640" y="470" width="400" height="12" rx="6" fill="#8C959E" stroke="${OL}" stroke-width="3"/>` +
    [...Array(5)].map((_, i) => `<g transform="translate(${680 + i * 80},482)"><path d="M0,-10 v10" stroke="${OL}" stroke-width="4"/><path d="M-34,0 L34,0 L40,190 L-40,190 Z" fill="${fade[(i + 2) % 6]}" stroke="${OL}" stroke-width="4"/></g>`).join('');
  return s + floorSVG('#8A7A64');
}
// shopCounterFrontSVG(y): a worn wooden shop counter, top edge at y, full width (draw it over people's legs)
function shopCounterFrontSVG(y = FLOOR - 140) {
  return `<rect x="-20" y="${y}" width="${W + 40}" height="${H - y}" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="-20" y="${y}" width="${W + 40}" height="34" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    [180, 540, 900].map(x => `<rect x="${x - 120}" y="${y + 70}" width="240" height="150" rx="10" fill="none" stroke="${C.woodDark}" stroke-width="6"/>`).join('');
}
// compareCardSVG(id, left, right): a big two-column comparison card, centred on (0,0), 900 x 620. left / right =
// [title, [line, …], mark] (mark '❌' gives a grey-red column, '✅' a green one). Columns `${id}-L` / `${id}-R` (hidden).
function compareCardSVG(id, left, right) {
  const col = ([title, lines, mark], x, good) => `<g id="${id}-${x < 0 ? 'L' : 'R'}" opacity="0"><rect x="${x - 215}" y="-300" width="430" height="600" rx="30" fill="${good ? '#E3F4E8' : '#F6E3E1'}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${x - 215}" y="-300" width="430" height="110" rx="30" fill="${good ? C.emerald : '#B04A4A'}" stroke="${OL}" stroke-width="${OW}"/><text x="${x}" y="-228" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="#fff">${title}</text>` +
    lines.map((l, i) => `<text x="${x}" y="${-110 + i * 90}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38" fill="${C.text}">${l}</text>`).join('') +
    `<text x="${x}" y="240" text-anchor="middle" font-size="90">${mark}</text></g>`;
  return `<g id="${id}">` + col(left, -230, left[2] === '✅') + col(right, 230, right[2] === '✅') +
    `<circle r="56" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">VS</text></g>`;
}

// ===== Socha vs Kiya (2026-12-12): two shops on one street, a growing second floor, a paper tower =====
// twoShopStreetBG(id, o): two shopfronts side by side (left x 20-520, right x 560-1060; roof at y 500, sidewalk at 1180).
// o.left / o.right = sign text, o.sub = a small second line on both signs (e.g. 'Rental Boutique'). Ids: `${id}-shL` (left shutter: scale it 1,k from the top), `${id}-in<L|R>` (interiors),
// `${id}-fl2` (right second floor: scale 1,k from its base at y 500), `${id}-scaf` (scaffolding), `${id}-tag` (a chip
// on the right sign). Left side looks faded, right side bright.
function twoShopStreetBG(id, o = {}) {
  const roof = (x) => `<rect x="${x - 10}" y="470" width="520" height="40" fill="#C8643B" stroke="${OL}" stroke-width="${OW}"/>` + [...Array(13)].map((_, i) => `<path d="M${x + i * 40},472 v36" stroke="#9E4A2A" stroke-width="3"/>`).join('');
  const shop = (x, sign, bright) => `<rect x="${x}" y="500" width="500" height="680" fill="${bright ? '#F6E6C8' : '#E2D6C2'}" stroke="${OL}" stroke-width="${OW}"/>` + roof(x) +
    `<rect x="${x + 60}" y="535" width="380" height="84" rx="10" fill="${bright ? C.woodDark : '#8C7A6A'}" stroke="${OL}" stroke-width="${OW}"/>` + (o.sub ? `<text x="${x + 250}" y="575" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${bright ? C.gold : '#E2D6C2'}">${sign}</text><text x="${x + 250}" y="604" text-anchor="middle" font-family="Inter" font-weight="700" font-size="22" fill="${bright ? '#FFF2DF' : '#E2D6C2'}">${o.sub}</text>` : `<text x="${x + 250}" y="591" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${bright ? C.gold : '#E2D6C2'}">${sign}</text>`) +
    `<path d="M${x + 20},640 H${x + 480} L${x + 500},705 H${x} Z" fill="${bright ? C.red : '#A9A097'}" stroke="${OL}" stroke-width="${OW}"/>` + [...Array(6)].map((_, i) => `<path d="M${x + 40 + i * 80},640 L${x + 30 + i * 80 + 40},640 L${x + 30 + i * 80 + 50},705 L${x + 20 + i * 80 + 10},705 Z" fill="${bright ? '#FFF2DF' : '#CFC8BF'}"/>`).join('') +
    `<rect x="${x + 40}" y="715" width="420" height="465" fill="${bright ? '#F3D29C' : '#5A463A'}" stroke="${OL}" stroke-width="${OW}"/>`;
  const rack = (x, cols, dull) => `<path d="M${x + 60},770 H${x + 440}" stroke="${C.woodDark}" stroke-width="8"/>` + cols.map((c, i) => `<g transform="translate(${x + 105 + i * 98},770)" opacity="${dull ? .55 : 1}">${lehengaHangerSVG('', { c: c[0], d: c[1] }, .3)}</g>`).join('');
  let fl2 = `<g id="${id}-fl2"><rect x="560" y="210" width="500" height="290" fill="#F6E6C8" stroke="${OL}" stroke-width="${OW}"/><rect x="550" y="180" width="520" height="40" fill="#C8643B" stroke="${OL}" stroke-width="${OW}"/>`;
  [640, 860].forEach(x => { fl2 += `<path d="M${x},440 V320 Q${x + 80},250 ${x + 160},320 V440 Z" fill="#9CCFE0" stroke="${OL}" stroke-width="${OW}"/><path d="M${x + 80},275 V440 M${x},370 H${x + 160}" stroke="${OL}" stroke-width="4"/><rect x="${x - 10}" y="440" width="180" height="16" fill="${C.woodLight}" stroke="${OL}" stroke-width="3"/>`; });
  fl2 += `</g>`;
  let scaf = `<g id="${id}-scaf" stroke="#7A5A3A" stroke-width="10" stroke-linecap="round" fill="none">` + [575, 810, 1045].map(x => `<path d="M${x},500 V170"/>`).join('') + [440, 330, 220].map(y => `<path d="M575,${y} H1045"/>`).join('') + `<path d="M575,440 L810,330 L1045,220" stroke-width="6"/></g>`;
  return `<rect width="${W}" height="${H}" fill="#BFE3F2"/><rect y="760" width="${W}" height="${H}" fill="#D7EEF6" opacity=".5"/>` +
    [[160, 170], [480, 110], [900, 150]].map(([x, y]) => `<g fill="#fff" opacity=".9"><ellipse cx="${x}" cy="${y}" rx="70" ry="26"/><ellipse cx="${x + 40}" cy="${y - 14}" rx="44" ry="24"/></g>`).join('') +
    scaf + fl2 + shop(20, o.left || 'RAMESH DRESSES', false) + shop(560, o.right || 'MEENA RENTALS', true) +
    `<rect x="520" y="500" width="40" height="680" fill="#CDBFA8" stroke="${OL}" stroke-width="4"/>` +
    `<g id="${id}-inL">${rack(20, [['#8C8A86', '#6E6C68'], ['#A39C92', '#857E74'], ['#8C8A86', '#6E6C68'], ['#A39C92', '#857E74']], true)}</g>` +
    `<g id="${id}-inR">${rack(560, [[C.red, C.redDark], [C.pink, C.pinkDark], [C.teal, C.tealDark], [C.marigold, '#C9821E']])}</g>` +
    `<g transform="translate(60,715)"><g id="${id}-shL">${shutterSVG(id + 'L', 420, 465)}</g></g>` +
    `<g transform="translate(950,498)"><g id="${id}-tag" opacity="0"><rect x="-80" y="-24" width="160" height="48" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="9" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="${C.red}">Anokhi Reet ✓</text></g></g>` +
    `<rect y="1180" width="${W}" height="70" fill="#CFC3B0" stroke="${OL}" stroke-width="4"/><rect y="1250" width="${W}" height="${H}" fill="#8F877F"/>`;
}
// paperTowerSVG(id, n): a stack of n paper sheets (`${id}-s<i>`, bottom first) standing on (0,0); show `count` sheets with
// paperTowerUpd(id, n, count, fall): fall 0..1 tips the tower over to the right and throws the top sheets into the air
function paperTowerSVG(id, n = 40) {
  return `<g id="${id}">` + [...Array(n)].map((_, i) => `<g id="${id}-s${i}"><rect x="-60" y="-14" width="120" height="14" rx="2" fill="${i % 5 === 4 ? '#F3E3C0' : '#FFFFFF'}" stroke="${OL}" stroke-width="2.5"/></g>`).join('') + `</g>`;
}
function paperTowerUpd(id, n, count, fall = 0) {
  for (let i = 0; i < n; i++) {
    const el = $(`${id}-s${i}`), on = i < count, wob = Math.sin(i * 1.7) * 6;
    if (fall <= 0) { tf(el, wob, -i * 14, 1); op(el, on ? 1 : 0); continue; }
    const fly = i > n * .55, a = fall * 80 * Math.PI / 180, r = i * 14;
    let x = Math.sin(a) * r + wob, y = -Math.cos(a) * r, rot = fall * 80;
    if (fly) { const k = fall; x += Math.sin(i * 2.3) * 220 * k; y -= Math.sin(k * Math.PI) * (120 + (i % 7) * 30) - k * 200; rot += i * 47 * k; }
    tf(el, x, Math.min(y, 0), 1, rot); op(el, on ? 1 : 0);
  }
}

// ===== Canada cousin 23 kg (2026-12-14) =====
// airportBG(id, o): an airport hall: pale blue wall, a big window with a plane taking off, an "ARRIVALS ✈️" board
// (o.departures: "DEPARTURES ✈️"), shiny floor at FLOOR
function airportBG(id, o = {}) {
  return `<rect width="${W}" height="${H}" fill="#E4EEF6"/><rect x="60" y="420" width="960" height="560" rx="20" fill="#BFE3F2" stroke="${OL}" stroke-width="${OW}"/>` +
    [300, 540, 780].map(x => `<path d="M${x},420 V980" stroke="${OL}" stroke-width="6"/>`).join('') +
    `<g transform="translate(700,640) rotate(-14)"><path d="M-160,0 Q-150,-26 -100,-26 L150,-26 Q190,-20 200,0 Q190,20 150,24 L-100,24 Q-150,24 -160,0 Z" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-20,-24 L40,-110 L70,-110 L50,-24 Z M-20,24 L40,100 L70,100 L50,24 Z M-150,-20 L-170,-70 L-140,-70 L-110,-24 Z" fill="#D94F4F" stroke="${OL}" stroke-width="4"/></g>` +
    `<rect x="300" y="250" width="480" height="110" rx="18" fill="#22344F" stroke="${OL}" stroke-width="${OW}"/><text x="540" y="322" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="#FFD25C" letter-spacing="3">${o.departures ? 'DEPARTURES' : 'ARRIVALS'} ✈️</text>` +
    `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#C9D3DD"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${i * 216},${FLOOR} L${i * 216 - 120},${H}" stroke="#B3BFCB" stroke-width="5"/>`).join('') +
    `<path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="${OW}"/>`;
}
// suitcaseSVG(id, col, w): a big hard-shell suitcase standing on wheels, base on (0,0), w wide (h = 1.3 w), handle up.
// `${id}-lid` is the front shell (tf it to swing open); `${id}-in` (hidden) shows what's inside: put things in it.
function suitcaseSVG(id, col = '#D94F4F', w = 300) {
  const h = w * 1.3;
  return `<g id="${id}"><path d="M${-w * .15},${-h} V${-h - 120} H${w * .15} V${-h}" fill="none" stroke="#4A4A52" stroke-width="12"/>` +
    `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h - 16}" rx="26" fill="#F2E6C9" stroke="${OL}" stroke-width="${OW}"/><g id="${id}-in" opacity="0"></g>` +
    `<g id="${id}-lid"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h - 16}" rx="26" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    [-.25, 0, .25].map(k => `<path d="M${w * k},${-h + 20} V-36" stroke="#00000033" stroke-width="10"/>`).join('') +
    `<rect x="${-w / 2 + 30}" y="${-h * .55}" width="90" height="56" rx="8" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="${-w / 2 + 75}" y="${-h * .55 + 38}" text-anchor="middle" font-size="30">🍁</text></g>` +
    [-1, 1].map(k => `<circle cx="${k * w * .35}" cy="-8" r="14" fill="#2E2E33" stroke="${OL}" stroke-width="3"/>`).join('') + `</g>`;
}
// luggageScaleSVG(id): an airport check-in scale (a grey platform, a post with a digital screen `${id}-n` and status
// `${id}-l`), platform top on (0,0), 380 wide; scaleSet(id, kg) shows kg: red with ⚠️ above 23, green ✅ otherwise.
function luggageScaleSVG(id) {
  return `<g id="${id}"><rect x="-190" y="0" width="380" height="40" rx="10" fill="#8C96A3" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="170" y="-260" width="30" height="270" fill="#6F7884" stroke="${OL}" stroke-width="4"/><g transform="translate(185,-300)"><rect id="${id}-scr" x="-120" y="-70" width="240" height="140" rx="18" fill="#CFEBD6" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text id="${id}-n" y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="60" fill="${C.text}">0 KG</text><text id="${id}-l" y="54" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}"></text></g></g>`;
}
function scaleSet(id, kg) {
  const a = $(`${id}-n`), l = $(`${id}-l`), r = $(`${id}-scr`); if (!a) return;
  a.textContent = Math.round(kg) + ' KG'; const over = kg >= 23;
  r.setAttribute('fill', over ? '#F6B3B0' : '#CFEBD6'); l.textContent = kg < 1 ? '' : over ? 'LIMIT ⚠️' : 'OK ✅';
}

// ===== Husband gift rent pe (2026-12-14) =====
// balloonBunchSVG(id, cols): a bunch of 5 shiny balloons on curly strings, strings meeting at (0,0); `${id}` bobs
function balloonBunchSVG(id, cols = ['#F06A9A', '#F2C14E', '#E7A79A', '#C9BEF0', '#E2384D']) {
  const pos = [[-70, -330], [0, -380], [70, -330], [-35, -260], [40, -250]];
  return `<g id="${id}">` + pos.map(([x, y], i) => `<path d="M0,0 C${x * .3},${y * .3} ${x * .8},${y * .5} ${x},${y + 56}" fill="none" stroke="${OL}" stroke-width="3"/>` +
    `<ellipse cx="${x}" cy="${y}" rx="48" ry="58" fill="${cols[i % cols.length]}" stroke="${OL}" stroke-width="4"/><path d="M${x - 8},${y + 56} l8,10 l8,-10 Z" fill="${cols[i % cols.length]}" stroke="${OL}" stroke-width="3"/>` +
    `<ellipse cx="${x - 16}" cy="${y - 20}" rx="10" ry="16" fill="#fff" opacity=".6"/>`).join('') + `</g>`;
}
// anniversaryBannerSVG(text): a bunting of pastel flags with a "Happy Anniversary 💕" card under it, centred on (0,0)
function anniversaryBannerSVG(text = 'Happy Anniversary 💕') {
  const cols = ['#F06A9A', '#F2C14E', '#C9BEF0', '#E7A79A'];
  return `<path d="M-460,-60 Q0,10 460,-60" fill="none" stroke="${OL}" stroke-width="4"/>` +
    [...Array(11)].map((_, i) => { const x = -440 + i * 88, y = -60 + 70 * (1 - Math.pow((x / 460), 2)) * .9; return `<path d="M${x - 30},${y - 4} L${x + 30},${y - 4} L${x},${y + 52} Z" fill="${cols[i % 4]}" stroke="${OL}" stroke-width="3"/>`; }).join('') +
    `<rect x="-300" y="70" width="600" height="96" rx="48" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><text y="134" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.red}">${text}</text>`;
}
// watchSVG(sc): a men's wristwatch lying open (strap + round gold dial), centred on (0,0), about 300 x 110 at sc 1
function watchSVG(sc = 1) {
  return `<g transform="scale(${sc})"><rect x="-150" y="-24" width="300" height="48" rx="20" fill="#5A3B26" stroke="${OL}" stroke-width="4"/>` +
    [-110, -80, 80, 110].map(x => `<circle cx="${x}" cy="0" r="5" fill="#2A1B12"/>`).join('') +
    `<circle r="58" fill="${C.gold}" stroke="${OL}" stroke-width="5"/><circle r="46" fill="#FFFDF5" stroke="${OL}" stroke-width="3"/>` +
    [0, 1, 2, 3].map(i => `<path d="M0,-40 V-32" stroke="${OL}" stroke-width="4" transform="rotate(${i * 90})"/>`).join('') +
    `<path d="M0,0 V-30 M0,0 L20,8" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="${OL}"/></g>`;
}

// ===== Guess the lehenga (2026-12-14) =====
// slotTagSVG(id, items, w): a big price tag whose window is a slot-machine reel of items (text or emoji), centred on
// (0,0), w wide. slotTagSet(id, items, pos, spin) shows item `pos` (fractional while rolling; spin 0..1 adds blur).
function slotTagSVG(id, items, w = 340) {
  const h = 150, L = -w / 2;
  return `<g id="${id}"><path d="M0,${-h / 2 - 70} V${-h / 2}" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="${-h / 2 - 76}" r="10" fill="none" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M${L + 20},${-h / 2} H${-L - 20} L${-L + 30},0 L${-L - 20},${h / 2} H${L + 20} Q${L},${h / 2} ${L},${h / 2 - 20} V${-h / 2 + 20} Q${L},${-h / 2} ${L + 20},${-h / 2} Z" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<circle cx="${-L - 6}" cy="0" r="10" fill="${C.cream}" stroke="${OL}" stroke-width="4"/>` +
    `<clipPath id="${id}-cp"><rect x="${L + 22}" y="${-h / 2 + 22}" width="${w - 70}" height="${h - 44}" rx="14"/></clipPath><rect x="${L + 22}" y="${-h / 2 + 22}" width="${w - 70}" height="${h - 44}" rx="14" fill="#FFFDF5" stroke="${OL}" stroke-width="4"/>` +
    `<g clip-path="url(#${id}-cp)"><g id="${id}-strip">` + items.concat([items[0]]).map((it, i) => `<text x="${(w - 70) / 2 + L + 22}" y="${i * 110 + 22}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${C.red}">${it}</text>`).join('') +
    `</g></g><rect id="${id}-blur" x="${L + 22}" y="${-h / 2 + 22}" width="${w - 70}" height="${h - 44}" rx="14" fill="#FFFDF5" opacity="0"/></g>`;
}
function slotTagSet(id, items, pos, spin = 0) {
  const n = items.length, p = ((pos % n) + n) % n; tf($(`${id}-strip`), 0, -p * 110, 1); op($(`${id}-blur`), clamp(spin) * .55);
}

// ===== Beti ki shaadi ke liye (2026-12-14) =====
// plasticCoverSVG(w, h): a clear plastic garment cover with a zip, hook at (0,0); draw it over a lehengaHangerSVG
function plasticCoverSVG(w = 300, h = 470) {
  return `<path d="M${-w * .22},40 L${w * .22},40 L${w / 2},${h} Q0,${h + 26} ${-w / 2},${h} Z" fill="#DDEFF7" fill-opacity=".45" stroke="#8FB6C8" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M0,46 V${h + 8}" stroke="#8FB6C8" stroke-width="4" stroke-dasharray="8 5"/><path d="M${-w * .3},90 L${-w * .4},${h - 40}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
}
// futureCardSVG(id, year): a big "future" card centred on (0,0), 860 x 900: night sky with stars, the year in neon, a
// flying car, robots and a saucer (pieces `${id}-car` / `${id}-ufo` for bobbing). Put a dusty lehenga in `${id}-slot`.
function futureCardSVG(id, year = '2051') {
  const stars = [...Array(26)].map((_, i) => `<circle cx="${-400 + (i * 137) % 800}" cy="${-420 + (i * 71) % 300}" r="${2 + i % 3}" fill="#fff" opacity=".8"/>`).join('');
  return `<g id="${id}"><rect x="-430" y="-450" width="860" height="900" rx="40" fill="#1B1F4A" stroke="${OL}" stroke-width="${OW}"/>${stars}` +
    `<text y="-250" text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="#7FF3FF" stroke="#2BD4E8" stroke-width="3" letter-spacing="8">${year}</text>` +
    `<g id="${id}-car"><text x="-260" y="-110" text-anchor="middle" font-size="110">🚗</text><path d="M-330,-80 h-60 M-330,-60 h-40" stroke="#7FF3FF" stroke-width="6" stroke-linecap="round"/></g>` +
    `<g id="${id}-ufo"><text x="280" y="-120" text-anchor="middle" font-size="100">🛸</text></g>` +
    `<text x="-290" y="330" text-anchor="middle" font-size="140">🤖</text><text x="300" y="330" text-anchor="middle" font-size="120">🤖</text>` +
    `<rect x="-430" y="360" width="860" height="90" rx="0" fill="#2A2F66"/><g id="${id}-slot"></g></g>`;
}

// ===== Pre-wedding 4 looks (2026-12-14) =====
// shootLocationBG(id, kind): four pre-wedding shoot spots, ground at FLOOR: 'fort' (sandstone walls, arches, domes),
// 'lake' (hills, still water, a wooden jetty), 'field' (golden field, low sun, a lone tree), 'cafe' (brick wall, fairy
// lights, a cafe window and a small round table)
function shootLocationBG(id, kind = 'fort') {
  let s = '';
  if (kind === 'fort') {
    s = `<rect width="${W}" height="${H}" fill="#F7D9B0"/><circle cx="820" cy="340" r="80" fill="#FFE7A8"/>` +
      `<rect x="0" y="420" width="${W}" height="${FLOOR - 420}" fill="#D99A5B" stroke="${OL}" stroke-width="${OW}"/>` +
      [140, 400, 680, 940].map(x => `<path d="M${x - 90},${FLOOR} V700 Q${x},560 ${x + 90},700 V${FLOOR} Z" fill="#B9773E" stroke="${OL}" stroke-width="${OW}"/><path d="M${x - 60},${FLOOR} V720 Q${x},620 ${x + 60},720 V${FLOOR}" fill="#7A4A26"/>`).join('') +
      [200, 540, 880].map(x => `<path d="M${x - 70},420 Q${x - 70},320 ${x},300 Q${x + 70},320 ${x + 70},420 Z" fill="#E7B27A" stroke="${OL}" stroke-width="${OW}"/><path d="M${x},300 V270" stroke="${OL}" stroke-width="5"/>`).join('') +
      [...Array(12)].map((_, i) => `<rect x="${i * 92}" y="400" width="52" height="30" fill="#D99A5B" stroke="${OL}" stroke-width="3"/>`).join('') + floorSVG('#C98A55');
  } else if (kind === 'lake') {
    s = `<rect width="${W}" height="${H}" fill="#CFE8F2"/><path d="M0,620 L200,420 L380,560 L600,380 L820,560 L1080,440 V760 H0 Z" fill="#8DB5A0" stroke="${OL}" stroke-width="4"/>` +
      `<rect y="760" width="${W}" height="${FLOOR - 760}" fill="#7FB8D6"/>` + [820, 900, 980].map((y, i) => `<path d="M${100 + i * 160},${y} h${180 - i * 30} M${600 - i * 80},${y + 40} h120" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`).join('') +
      `<path d="M0,${FLOOR - 20} H${W}" stroke="${OL}" stroke-width="${OW}"/>` + floorSVG('#B48A5C') +
      [...Array(10)].map((_, i) => `<path d="M${i * 120},${FLOOR + 10} V${H}" stroke="#8C6A44" stroke-width="5"/>`).join('');
  } else if (kind === 'field') {
    s = `<rect width="${W}" height="${H}" fill="#FCE3B8"/><circle cx="300" cy="640" r="130" fill="#FFB65C" opacity=".9"/>` +
      `<rect y="700" width="${W}" height="${FLOOR - 700}" fill="#E8B94E"/>` + [...Array(30)].map((_, i) => `<path d="M${(i * 41) % W},${720 + (i * 37) % (FLOOR - 740)} q6,-26 0,-40" stroke="#C9952E" stroke-width="5" fill="none"/>`).join('') +
      `<g transform="translate(880,700)"><rect x="-14" y="-220" width="28" height="220" fill="#7A5A3A" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-260" r="110" fill="#6E9A5A" stroke="${OL}" stroke-width="${OW}"/></g>` +
      floorSVG('#D8A63E');
  } else {
    s = `<rect width="${W}" height="${H}" fill="#B65C45"/>` + [...Array(28)].map((_, r) => [...Array(9)].map((_, c) => `<rect x="${c * 130 - (r % 2) * 65}" y="${300 + r * 40}" width="122" height="34" fill="#C46A51" stroke="#9E4B37" stroke-width="3"/>`).join('')).join('') +
      `<rect x="140" y="520" width="380" height="420" rx="16" fill="#FFE9B8" stroke="${OL}" stroke-width="${OW}"/><path d="M330,520 V940 M140,730 H520" stroke="${OL}" stroke-width="6"/>` +
      `<text x="790" y="530" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="#FFF2DF">CAFE ☕</text>` + fairyLightsSVG(420) +
      `<g transform="translate(820,${FLOOR - 120})"><ellipse rx="110" ry="22" fill="#5A3B26" stroke="${OL}" stroke-width="4"/><path d="M0,0 V120" stroke="${OL}" stroke-width="10"/><text y="-30" text-anchor="middle" font-size="50">☕</text></g>` + floorSVG('#6B4A3A');
  }
  return s;
}

// ===== Har second ek truck (2026-12-14): garbage truck, landfill, smoke, stopwatch, fact card, dustbin, share icon =====
// garbageTruckSVG(id, col): a garbage truck facing right, standing on its wheels' line (0,0), about 560 wide. The tipper
// bed `${id}-bed` pivots at its back-bottom corner (-250,-70): tf($(id+'-bed'), 0, 0, 1, -angle, -250, -70) tips it.
// `${id}-spill` (inside the bed, hidden) is the heap of clothes that slides out.
function garbageTruckSVG(id, col = '#5E8C6A') {
  const wheel = x => `<g transform="translate(${x},-34)"><circle r="40" fill="#2E2E33" stroke="${OL}" stroke-width="${OW}"/><circle r="16" fill="#9AA0A6" stroke="${OL}" stroke-width="3"/></g>`;
  const cloth = (x, y, c, r) => `<path d="M${x - 34},${y + 10} Q${x - 20},${y - 26} ${x},${y - 12} Q${x + 24},${y - 30} ${x + 36},${y + 6} Q${x + 10},${y + 24} ${x - 34},${y + 10} Z" fill="${c}" stroke="${OL}" stroke-width="3" transform="rotate(${r},${x},${y})"/>`;
  return `<g id="${id}"><rect x="-260" y="-110" width="520" height="40" rx="8" fill="#4A4A52" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M150,-110 V-250 H230 L278,-180 V-110 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M168,-236 H222 L258,-184 H168 Z" fill="#BFE3F2" stroke="${OL}" stroke-width="4"/>` +
    `<g id="${id}-bed"><g id="${id}-spill" opacity="0">${cloth(-170, -296, '#C2185B', -10)}${cloth(-90, -300, '#F2B544', 14)}${cloth(-10, -296, '#3D7FC1', -6)}${cloth(70, -292, '#7FB069', 8)}${cloth(-130, -320, '#9C6ADE', 4)}${cloth(30, -322, '#E8714A', -12)}</g>` +
    `<path d="M-250,-70 V-280 H140 V-70 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-220,-250 H110 M-220,-200 H110 M-220,-150 H110" stroke="${OL}" stroke-width="3" opacity=".3"/>` +
    `<text x="-55" y="-160" text-anchor="middle" font-size="64">🗑️</text></g>` + wheel(-170) + wheel(-60) + wheel(200) + `</g>`;
}
// clothesPileSVG(w, muted): a heap of crumpled clothes, base centred on (0,0), w wide (muted = greyer colours)
function clothesPileSVG(w = 600, muted = true) {
  const cols = muted ? ['#8E7F86', '#9C9077', '#7D8C99', '#8C9A84', '#A08A7C', '#7F7488'] : ['#C2185B', '#F2B544', '#3D7FC1', '#7FB069', '#E8714A', '#9C6ADE'];
  let s = `<path d="M${-w / 2},0 Q${-w / 4},${-w * .42} 0,${-w * .46} Q${w / 4},${-w * .42} ${w / 2},0 Z" fill="#7A6F66" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let i = 0; i < 26; i++) { const a = (i * 137.5) % 360, rr = (i % 7) / 7, x = Math.cos(a * Math.PI / 180) * w * .38 * rr, y = -w * .05 - Math.abs(Math.sin(a * Math.PI / 180)) * w * .32 * (1 - rr * .6);
    s += `<path d="M${x - 30},${y + 8} Q${x - 16},${y - 20} ${x},${y - 8} Q${x + 18},${y - 24} ${x + 30},${y + 4} Q${x + 8},${y + 20} ${x - 30},${y + 8} Z" fill="${cols[i % 6]}" stroke="${OL}" stroke-width="3" transform="rotate(${(i * 47) % 60 - 30},${x},${y})"/>`; }
  return s;
}
// landfillBG(id, o): a grey landfill: hazy sky, distant heaps, a dirt road at FLOOR, a big clothes pile on the left and
// (o.fire) a smouldering heap on the right with smoke puffs `${id}-sm0..4` (smokeRise moves them). Muted on purpose.
function landfillBG(id, o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#C9C6C0"/><circle cx="820" cy="360" r="70" fill="#E3DED3" opacity=".8"/>` +
    `<path d="M0,760 Q160,600 330,700 Q520,560 700,690 Q880,600 1080,720 V${FLOOR} H0 Z" fill="#A39D94"/>` +
    `<rect y="${FLOOR - 40}" width="${W}" height="${H - FLOOR + 40}" fill="#8F877C"/><path d="M0,${FLOOR - 40} H${W}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M140,520 l18,-10 l18,10 M220,480 l14,-8 l14,8" fill="none" stroke="#5F5A54" stroke-width="5" stroke-linecap="round"/>`;
  s += `<g transform="translate(${o.pileX || 250},${FLOOR - 40})">${clothesPileSVG(o.pileW || 560)}</g>`;
  if (o.fire) s += `<g transform="translate(860,${FLOOR - 40})">${clothesPileSVG(380)}<path d="M-40,-150 Q-20,-200 0,-170 Q20,-220 40,-160 Q30,-130 0,-140 Q-30,-125 -40,-150 Z" fill="#E8714A" stroke="${OL}" stroke-width="3"/></g>` +
    [0, 1, 2, 3, 4].map(i => `<g id="${id}-sm${i}"><circle r="${60 + i * 12}" fill="#6E6A66" opacity=".55"/></g>`).join('');
  return s;
}
function smokeRise(id, t, x = 860, y = 920) { for (let i = 0; i < 5; i++) { const k = ((t * .35 + i / 5) % 1); tf($(`${id}-sm${i}`), x + Math.sin(k * 6 + i) * 40, y - k * 620, .6 + k * .9); op($(`${id}-sm${i}`), (1 - k) * .9); } }
// stopwatchSVG(id): a round stopwatch with a sweeping hand `${id}-h` and a seconds number `${id}-n` (<text>, set .textContent)
function stopwatchSVG(id) {
  return `<g id="${id}"><rect x="-16" y="-104" width="32" height="22" rx="6" fill="#4A4A52" stroke="${OL}" stroke-width="4"/><circle r="86" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><circle r="70" fill="none" stroke="#E2384D" stroke-width="6" stroke-dasharray="6 16"/>` +
    `<path id="${id}-h" d="M0,0 V-60" stroke="#E2384D" stroke-width="7" stroke-linecap="round"/><circle r="8" fill="${OL}"/><text id="${id}-n" y="44" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">1s</text></g>`;
}
// factCardSVG(id, lines, src, w): a clean white fact card centred on (0,0): quote lines (big) and a source line
function factCardSVG(id, lines, src, w = 860) {
  const h = 70 + lines.length * 62 + 60;
  return `<g id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="28" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><rect x="${-w / 2 + 26}" y="${-h / 2 + 30}" width="10" height="${h - 60}" rx="5" fill="${C.red}"/>` +
    lines.map((l, i) => `<text x="${-w / 2 + 64}" y="${-h / 2 + 88 + i * 62}" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">${l}</text>`).join('') +
    `<text x="${-w / 2 + 64}" y="${h / 2 - 34}" font-family="Inter" font-weight="700" font-size="32" fill="#767676">${src}</text></g>`;
}
// dustbinSVG(sc): a grey dustbin with a lid, standing on (0,0), about 200 tall at sc 1
function dustbinSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-70,-170 L-56,0 H56 L70,-170 Z" fill="#8A9096" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-30,-140 V-24 M0,-140 V-24 M30,-140 V-24" stroke="${OL}" stroke-width="4" opacity=".35"/>` +
    `<rect x="-84" y="-196" width="168" height="28" rx="10" fill="#6E747A" stroke="${OL}" stroke-width="${OW}"/><rect x="-22" y="-212" width="44" height="18" rx="6" fill="#6E747A" stroke="${OL}" stroke-width="4"/></g>`;
}
// shareIconSVG(r): Instagram-style share (paper plane) in a white circle, centred on (0,0)
function shareIconSVG(r = 60) {
  return `<circle r="${r}" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M${-r * .5},${-r * .05} L${r * .5},${-r * .42} L${r * .18},${r * .5} L${r * .02},${r * .08} Z M${r * .02},${r * .08} L${r * .5},${-r * .42}" fill="#3D7FC1" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
}

// ===== Phone memories same lehenga (2026-12-16) =====
// memoryCardSVG(id, w, h, head, scene, o): a generic phone "Memories" photo card centred on (0,0), no app logo: story
// bars at the top (o.bars count, o.cur = how many are full), a "✨ Memories" line and a head text (e.g. "3 saal pehle
// aaj"), and the photo: `scene` is drawn in full-frame coordinates (W x H) and scaled to the card's width, showing the
// floor part (people stand on FLOOR); a year tag bottom-left (o.year, `${id}-yr`).
function memoryCardSVG(id, w, h, head, scene, o = {}) {
  const pw = w - 40, ph = h - 170, sc = pw / W, ty = ph - (FLOOR + 70) * sc, bars = o.bars || 3, cur = o.cur || 1, bw = (pw - (bars - 1) * 10) / bars;
  return `<g id="${id}"><rect x="${-w / 2 + 8}" y="${-h / 2 + 12}" width="${w}" height="${h}" rx="34" fill="${OL}" opacity=".25"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="34" fill="#1E1E24" stroke="${OL}" stroke-width="5"/>` +
    [...Array(bars)].map((_, i) => `<rect x="${-pw / 2 + i * (bw + 10)}" y="${-h / 2 + 22}" width="${bw}" height="8" rx="4" fill="#fff" opacity="${i < cur ? 1 : .35}"/>`).join('') +
    `<text x="${-pw / 2}" y="${-h / 2 + 78}" font-family="Inter" font-weight="900" font-size="34" fill="#fff">✨ Memories</text><text x="${-pw / 2}" y="${-h / 2 + 122}" font-family="Inter" font-weight="700" font-size="30" fill="#D8D2E8">${head}</text>` +
    `<clipPath id="${id}-cp"><rect x="${-pw / 2}" y="${-h / 2 + 150}" width="${pw}" height="${ph}" rx="20"/></clipPath><g clip-path="url(#${id}-cp)"><g transform="translate(${-pw / 2},${-h / 2 + 150 + ty}) scale(${sc})">${scene}</g></g>` +
    (o.year ? `<g id="${id}-yr" transform="translate(${-pw / 2 + 90},${h / 2 - 60})"><rect x="-74" y="-34" width="148" height="68" rx="34" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${o.year}</text></g>` : '') + `</g>`;
}
// nightOverlaySVG(cx, cy): a dark-blue night veil over the whole frame with a soft phone-glow hole at (cx, cy)
function nightOverlaySVG(id, cx, cy, r = 260) {
  return `<radialGradient id="${id}-g" cx="${cx}" cy="${cy}" r="${r}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0E1330" stop-opacity="0"/><stop offset=".55" stop-color="#0E1330" stop-opacity=".25"/><stop offset="1" stop-color="#0E1330" stop-opacity=".62"/></radialGradient><rect id="${id}" width="${W}" height="${H}" fill="url(#${id}-g)"/>`;
}

// ===== Baby ka 1st birthday (2026-12-16): a baby, a birthday cake, a birthday room =====
// babySVG(id, sc, col): a baby about one year old in a onesie (col), centred on its tummy (0,0), about 200 tall at sc 1:
// open eyes `${id}-eo`, sleeping eyes `${id}-ec`, smile `${id}-ms`, crying mouth `${id}-mc`, tears `${id}-tr`,
// a "Zzz" `${id}-z`; babyMood(id, t, mood) with mood = happy | cry | sleep. Hold it with atHand at a parent's hand.
function babySVG(id, sc = 1, col = '#8FC3EC') {
  return `<g id="${id}"><g transform="scale(${sc})">` +
    `<path d="M-46,10 Q-60,80 -30,96 L30,96 Q60,80 46,10 Q40,-30 0,-30 Q-40,-30 -46,10 Z" fill="${col}" stroke="${OL}" stroke-width="4"/>` +
    `<ellipse cx="-26" cy="100" rx="20" ry="12" fill="#E3A37E" stroke="${OL}" stroke-width="3"/><ellipse cx="26" cy="100" rx="20" ry="12" fill="#E3A37E" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M-44,0 Q-70,20 -62,44" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M-44,0 Q-70,20 -62,44" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round"/><circle cx="-62" cy="48" r="11" fill="#E3A37E" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M44,0 Q70,20 62,44" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M44,0 Q70,20 62,44" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round"/><circle cx="62" cy="48" r="11" fill="#E3A37E" stroke="${OL}" stroke-width="3"/>` +
    `<circle cx="0" cy="-74" r="52" fill="#E3A37E" stroke="${OL}" stroke-width="4"/><path d="M-12,-124 Q0,-140 10,-124" fill="none" stroke="#2A1A10" stroke-width="6" stroke-linecap="round"/>` +
    `<ellipse cx="-30" cy="-60" rx="10" ry="6" fill="#FF9BB0" opacity=".7"/><ellipse cx="30" cy="-60" rx="10" ry="6" fill="#FF9BB0" opacity=".7"/>` +
    `<g id="${id}-eo"><circle cx="-17" cy="-80" r="7" fill="${OL}"/><circle cx="17" cy="-80" r="7" fill="${OL}"/><circle cx="-15" cy="-82" r="2.5" fill="#fff"/><circle cx="19" cy="-82" r="2.5" fill="#fff"/></g>` +
    `<g id="${id}-ec" opacity="0"><path d="M-25,-80 Q-17,-72 -9,-80 M9,-80 Q17,-72 25,-80" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/></g>` +
    `<path id="${id}-ms" d="M-12,-56 Q0,-44 12,-56" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>` +
    `<ellipse id="${id}-mc" cx="0" cy="-50" rx="12" ry="10" fill="#8A2A2A" stroke="${OL}" stroke-width="3" opacity="0"/>` +
    `<g id="${id}-tr" opacity="0"><path d="M-24,-72 q-6,14 0,20 q6,-6 0,-20 Z M24,-72 q-6,14 0,20 q6,-6 0,-20 Z" fill="#7FC4F0" stroke="${OL}" stroke-width="2"/></g>` +
    `<text id="${id}-z" x="40" y="-120" font-family="Inter" font-weight="900" font-size="34" fill="#5E6BB0" opacity="0">Zzz</text></g></g>`;
}
function babyMood(id, t, mood = 'happy') {
  const cry = mood === 'cry', sl = mood === 'sleep';
  op($(id + '-eo'), sl || cry ? 0 : 1); op($(id + '-ec'), sl || cry ? 1 : 0); op($(id + '-ms'), cry ? 0 : 1); op($(id + '-mc'), cry ? 1 : 0);
  op($(id + '-tr'), cry ? 1 : 0); op($(id + '-z'), sl ? .6 + .4 * Math.sin(t * 3) : 0);
  if (cry) tf($(id + '-mc'), 0, 0, 1, 0, 0, -50, 1, .8 + .3 * Math.abs(Math.sin(t * 9)));
}
// birthdayCakeSVG(n): a two-tier birthday cake with a big candle number n (flame flickers via `.flicker` if any), base (0,0)
function birthdayCakeSVG(n = 1) {
  return `<rect x="-130" y="-120" width="260" height="120" rx="20" fill="#F7C7D8" stroke="${OL}" stroke-width="5"/><path d="M-130,-96 Q-98,-70 -66,-96 Q-34,-70 0,-96 Q34,-70 66,-96 Q98,-70 130,-96" fill="none" stroke="#fff" stroke-width="10"/>` +
    `<rect x="-90" y="-210" width="180" height="94" rx="18" fill="#FFF2DF" stroke="${OL}" stroke-width="5"/><circle cx="-50" cy="-160" r="8" fill="#E2384D"/><circle cx="0" cy="-150" r="8" fill="#3D7FC1"/><circle cx="50" cy="-160" r="8" fill="#F2C14E"/>` +
    `<text x="0" y="-222" text-anchor="middle" font-family="Inter" font-weight="900" font-size="110" fill="#3D7FC1" stroke="${OL}" stroke-width="4">${n}</text>` +
    `<path d="M0,-338 Q-14,-310 0,-298 Q14,-310 0,-338 Z" fill="#F2B544" stroke="${OL}" stroke-width="3"/>` +
    `<rect x="-200" y="0" width="400" height="22" rx="8" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/>`;
}
// birthdayRoomBG(id, text): a party room: pastel wall, bunting with a "Happy 1st Birthday" card, two balloon bunches
// (`${id}-b0/-b1` bob), confetti dots, a floor at FLOOR; o.noBanner leaves only a string (keeps faces clear)
function birthdayRoomBG(id, text = 'Happy 1st Birthday 🎂', o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#FDEFF4"/><rect y="${FLOOR - 220}" width="${W}" height="220" fill="#F9E0EA"/>` +
    [...Array(40)].map((_, i) => `<circle cx="${(i * 197) % W}" cy="${380 + (i * 113) % (FLOOR - 420)}" r="${5 + i % 4}" fill="${['#F06A9A', '#F2C14E', '#8FC3EC', '#A8E0C8'][i % 4]}" opacity=".55"/>`).join('') +
    (o.noBanner ? `<path d="M60,420 Q540,500 1020,420" fill="none" stroke="${OL}" stroke-width="4"/>` : `<g transform="translate(540,470) scale(.92)">${anniversaryBannerSVG(text)}</g>`) +
    `<g transform="translate(110,${FLOOR - 60})">${balloonBunchSVG(id + '-b0', ['#8FC3EC', '#F2C14E', '#F06A9A', '#A8E0C8', '#C9BEF0'])}</g>` +
    `<g transform="translate(970,${FLOOR - 60})">${balloonBunchSVG(id + '-b1', ['#F06A9A', '#A8E0C8', '#8FC3EC', '#F2C14E', '#E7A79A'])}</g>` + floorSVG('#E2C6A8');
  return s;
}

// ===== Shaadi mein crush (2026-12-17) =====
// collegeCorridorBG(id): a college corridor: cream wall with tall windows, a notice board with pinned papers, a row of
// lockers on the right, pillars, a stone floor at FLOOR
function collegeCorridorBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#F4EBD9"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#E5D6BC"/>`;
  [80, 400].forEach(x => { s += `<rect x="${x}" y="430" width="220" height="380" rx="8" fill="#CFE6F2" stroke="${OL}" stroke-width="${OW}"/><path d="M${x + 110},430 V810 M${x},620 H${x + 220}" stroke="${OL}" stroke-width="6"/>`; });
  s += `<g transform="translate(860,560)"><rect x="-150" y="-110" width="300" height="220" rx="10" fill="#C9955E" stroke="${OL}" stroke-width="${OW}"/>` +
    [[-90, -50, '#FFF'], [10, -60, '#F9E08A'], [-60, 40, '#BFE3F2'], [60, 30, '#F7C7D8']].map(([x, y, c]) => `<rect x="${x - 40}" y="${y - 34}" width="80" height="68" fill="${c}" stroke="${OL}" stroke-width="3" transform="rotate(${x / 20},${x},${y})"/><circle cx="${x}" cy="${y - 28}" r="6" fill="${C.red}"/>`).join('') + `</g>`;
  for (let i = 0; i < 3; i++) s += `<g transform="translate(${740 + i * 110},${FLOOR - 330})"><rect x="0" y="0" width="100" height="330" rx="6" fill="#8FA9C2" stroke="${OL}" stroke-width="4"/><path d="M20,30 h60 M20,46 h60 M20,62 h60" stroke="${OL}" stroke-width="3"/><circle cx="82" cy="170" r="7" fill="${OL}"/></g>`;
  s += [330, 700].map(x => `<rect x="${x - 20}" y="380" width="40" height="${FLOOR - 380}" fill="#EADFC8" stroke="${OL}" stroke-width="4"/>`).join('');
  return s + floorSVG('#BFB3A2');
}
// tagPillSVG(text, col): a small rounded label with a pin dot, centred on (0,0) (for "Usne dekha ✓" style tags)
function tagPillSVG(text, col = '#FFFFFF') {
  const w = text.length * 17 + 46;
  return `<rect x="${-w / 2}" y="-26" width="${w}" height="52" rx="26" fill="${col}" stroke="${OL}" stroke-width="4"/><circle cx="${-w / 2 + 20}" cy="0" r="7" fill="${C.red}"/><text x="12" y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${text}</text>`;
}

// ===== Ghar se door, PG (2026-12-17): PG room, kitchen, video-call card, distance map line, kurta hangers =====
// pgRoomBG(id): a small PG room: pale blue wall, a single bed on each side (headboards at the edges), a backpack on the
// floor, a tiny wall shelf (top-left) with a water bottle, a calendar (top-right) and a window; floor at FLOOR
function pgRoomBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#DCE8EF"/><rect y="${FLOOR - 250}" width="${W}" height="250" fill="#C9DAE4"/>` +
    `<rect x="430" y="440" width="220" height="250" rx="8" fill="#CFE6F2" stroke="${OL}" stroke-width="${OW}"/><path d="M540,440 V690 M430,565 H650" stroke="${OL}" stroke-width="6"/>` +
    `<rect x="40" y="470" width="150" height="16" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="4"/><rect x="70" y="400" width="34" height="70" rx="10" fill="#6FB7E0" stroke="${OL}" stroke-width="4"/><rect x="124" y="420" width="44" height="50" rx="4" fill="#F2C14E" stroke="${OL}" stroke-width="4"/>` +
    `<g transform="translate(960,540) rotate(-4)"><rect x="-60" y="-70" width="120" height="140" rx="8" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-60" y="-70" width="120" height="34" rx="8" fill="${C.red}"/><text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="${C.text}">17</text></g>`;
  s += `<g transform="translate(150,${FLOOR - 120})">${bedSVG(0, 0, 300, '#7FA7C9').replace('<g transform="translate(0,0)">', '<g>')}</g>`;
  s += `<g transform="translate(930,${FLOOR - 120}) scale(-1,1)">${bedSVG(0, 0, 300, '#E39AAE')}</g>`;
  s += `<g transform="translate(330,${FLOOR - 10})"><path d="M-55,0 V-110 Q-55,-150 0,-150 Q55,-150 55,-110 V0 Z" fill="#3E6E8E" stroke="${OL}" stroke-width="${OW}"/><rect x="-36" y="-80" width="72" height="54" rx="10" fill="#2F5670" stroke="${OL}" stroke-width="4"/><path d="M-30,-150 Q0,-185 30,-150" fill="none" stroke="${OL}" stroke-width="6"/></g>`;
  return s + floorSVG('#B8A58C');
}
// kitchenBG(id): a home kitchen: tiled wall, a counter with a gas stove and a pressure cooker, a shelf of steel jars,
// floor at FLOOR (for a parent on a video call)
function kitchenBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#F5EEDC"/>`;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 120 + 4}" y="${560 + r * 70}" width="112" height="62" rx="4" fill="#E7F0EC" stroke="#C9D6CF" stroke-width="3"/>`;
  s += `<rect x="80" y="430" width="920" height="18" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>` +
    [140, 240, 340, 760, 860, 960].map((x, i) => `<rect x="${x - 34}" y="${350}" width="68" height="80" rx="10" fill="${i % 2 ? '#C9CED6' : '#B8BEC8'}" stroke="${OL}" stroke-width="4"/><rect x="${x - 38}" y="340" width="76" height="14" rx="6" fill="#9AA2AE" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<rect x="0" y="${FLOOR - 200}" width="${W}" height="200" fill="#C9955E" stroke="${OL}" stroke-width="${OW}"/><rect x="0" y="${FLOOR - 220}" width="${W}" height="30" fill="#E8E1D3" stroke="${OL}" stroke-width="${OW}"/>` +
    `<g transform="translate(820,${FLOOR - 220})"><rect x="-120" y="-24" width="240" height="24" rx="6" fill="#2E2E33" stroke="${OL}" stroke-width="4"/><path d="M-50,-24 v-8 h-40 v8 M90,-24 v-8 h-40 v8" stroke="${OL}" stroke-width="4" fill="none"/>` +
    `<rect x="-90" y="-110" width="80" height="78" rx="18" fill="#C9CED6" stroke="${OL}" stroke-width="4"/><rect x="-70" y="-130" width="40" height="22" rx="6" fill="#2E2E33" stroke="${OL}" stroke-width="3"/></g>`;
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#BFA98A"/>`;
}
// videoCallSVG(id, w, h, name, scene, o): a generic video-call card centred on (0,0) (no app logo): the caller's name and
// a call timer at the top, the caller's `scene` (full-frame W x H, people on FLOOR) clipped inside and scaled to the
// card's width, a small self-view box (o.self: inner SVG, drawn 1080-wide) and a red hang-up button at the bottom
function videoCallSVG(id, w, h, name, scene, o = {}) {
  const pw = w - 30, ph = h - 30, sc = pw / W, ty = ph - (FLOOR + 90) * sc;
  return `<g id="${id}"><rect x="${-w / 2 + 8}" y="${-h / 2 + 12}" width="${w}" height="${h}" rx="40" fill="${OL}" opacity=".25"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="40" fill="#1E1E24" stroke="${OL}" stroke-width="5"/>` +
    `<clipPath id="${id}-cp"><rect x="${-pw / 2}" y="${-ph / 2}" width="${pw}" height="${ph}" rx="30"/></clipPath><g clip-path="url(#${id}-cp)"><g transform="translate(${-pw / 2},${-ph / 2 + ty}) scale(${sc})">${scene}</g>` +
    `<rect x="${-pw / 2}" y="${-ph / 2}" width="${pw}" height="110" fill="#000" opacity=".35"/></g>` +
    `<text x="0" y="${-ph / 2 + 50}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">${name}</text><text x="0" y="${-ph / 2 + 88}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="26" fill="#D8D2E8">📹 ${o.sub || 'Video call · 00:42'}</text>` +
    (o.self ? `<g transform="translate(${pw / 2 - 110},${-ph / 2 + 200})"><rect x="-80" y="-110" width="160" height="220" rx="18" fill="#DCE8EF" stroke="#fff" stroke-width="5"/><clipPath id="${id}-sc"><rect x="-80" y="-110" width="160" height="220" rx="18"/></clipPath><g clip-path="url(#${id}-sc)">${o.self}</g></g>` : '') +
    `<g transform="translate(0,${ph / 2 - 70})"><circle r="44" fill="#E23D3D" stroke="${OL}" stroke-width="4"/><path d="M-24,4 Q0,-16 24,4" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></g></g>`;
}
// mapLineSVG(a, b, km): a "home —— 300 km —— city" pill centred on (0,0): two end labels and a dashed line with a pin
function mapLineSVG(a, b, km, w = 900) {
  return `<rect x="${-w / 2}" y="-46" width="${w}" height="92" rx="46" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    `<text x="${-w / 2 + 30}" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${a}</text><text x="${w / 2 - 30}" y="12" text-anchor="end" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${b}</text>` +
    `<path d="M-150,0 H150" stroke="${C.red}" stroke-width="6" stroke-dasharray="14 12"/><rect x="-70" y="-24" width="140" height="48" rx="24" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${km}</text>`;
}
// kurtaHangerSVG(col, sc): a plain kurti on a hanger (hook at (0,0)); jeansFoldSVG(col): a pair of folded jeans
function kurtaHangerSVG(col = '#E2A93B', sc = 1, col2 = '#C48C24') {
  return `<g transform="scale(${sc})"><path d="M0,0 v14 M-40,40 L0,14 L40,40" fill="none" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-44,40 L-74,70 L-60,96 L-40,80 L-46,250 H46 L40,80 L60,96 L74,70 L44,40 Q0,58 -44,40 Z" fill="${col}" stroke="${OL}" stroke-width="5"/><path d="M0,48 V120" stroke="${col2}" stroke-width="6"/></g>`;
}
function jeansFoldSVG(col = '#3F5A82') {
  return `<rect x="-70" y="-22" width="140" height="44" rx="10" fill="${col}" stroke="${OL}" stroke-width="4"/><path d="M-50,-4 h100" stroke="#C9A24A" stroke-width="3" stroke-dasharray="6 6"/>`;
}

// ===== Bridesmaid indradhanush (2026-12-17): rainbow glow, theme-wardrobe sign, booking card stack =====
// rainbowGlowSVG(id, r): a soft rainbow fan of 6 arcs centred on (0,0) (opening upward), hidden; grow it with
// tf(el, 0, 0, k) and fade with op (a wardrobe that "bursts" into colour)
function rainbowGlowSVG(id, r = 360) {
  const cols = ['#E5484D', '#F5A524', '#F5D524', '#5CC489', '#4C8CE0', '#9A6BE0'];
  return `<g id="${id}" opacity="0">` + cols.map((c, i) => `<path d="M${-(r - i * 34)},0 A${r - i * 34},${r - i * 34} 0 0 1 ${r - i * 34},0" fill="none" stroke="${c}" stroke-width="30" stroke-linecap="round" opacity=".85"/>`).join('') + `</g>`;
}
// hangSignSVG(text, w): a little wooden sign hanging from two strings, centred on (0,0) (e.g. "🌈 Theme Wardrobe")
function hangSignSVG(text, w = 420) {
  return `<path d="M${-w / 2 + 40},-80 L${-w / 2 + 60},-34 M${w / 2 - 40},-80 L${w / 2 - 60},-34" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-86" r="8" fill="${OL}"/><path d="M${-w / 2 + 40},-80 Q0,-100 ${w / 2 - 40},-80" fill="none" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="${-w / 2}" y="-36" width="${w}" height="72" rx="14" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${text}</text>`;
}

// ===== Dukaan online kyun (2026-12-17): shop fronts on a street, a shop list screen, a "top strip" label =====
// shopFrontSVG(name, o): a rental shop front, 460 wide, its bottom on (0,0): sign board (name), striped awning (o.awn),
// a glass window with a small rack of outfits, an open door; o.wall colour
function shopFrontSVG(name, o = {}) {
  const wall = o.wall || '#E8A33D', awn = o.awn || '#C0262D';
  let s = `<rect x="-230" y="-760" width="460" height="760" fill="${wall}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-200" y="-730" width="400" height="100" rx="12" fill="url(#mar)" stroke="${OL}" stroke-width="${OW}"/><text y="-666" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#F7E6C4">${name}</text>`;
  for (let i = 0; i < 8; i++) s += `<path d="M${-240 + i * 60},-610 h60 l-8,70 h-44 z" fill="${i % 2 ? '#FFF8EC' : awn}" stroke="${OL}" stroke-width="4"/>`;
  s += `<rect x="-200" y="-520" width="230" height="330" rx="8" fill="#CFE6F2" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-190,-490 H20" stroke="${C.goldTan}" stroke-width="6"/>` +
    [[C.lehenga, C.lehengaDark], [C.emerald, C.emeraldDark], [C.pink, C.pinkDark]].map(([c, d], i) => `<g transform="translate(${-150 + i * 65},-440)">${lehengaHangerSVG('', { c, d }, .36)}</g>`).join('') +
    `<rect x="60" y="-460" width="140" height="460" rx="8" fill="#5B3A1E" stroke="${OL}" stroke-width="${OW}"/><circle cx="180" cy="-230" r="8" fill="${C.gold}"/>`;
  return s;
}
// shopListScreen(id, names): a phone search-results screen for phoneSVG(…, 560, 1000, inner): a "? ? ?" header, the
// query, filter chips Outfit / Size / Rent and three shop cards `${id}-k0..2` (hidden; pop them) with a small rack
// picture, the shop name and "Lehenga · Sherwani"; `${id}-tap` is a tap ring on card 0 (hidden)
function shopListScreen(id, names = ['Shop 1', 'Shop 2', 'Shop 3']) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FFFDF7"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-380 L-264,-380 Z" fill="#7A1B2A"/><text x="-230" y="-420" font-family="Inter" font-weight="900" font-size="30" fill="#F7E6C4">? ? ?</text>` +
    `<rect x="-234" y="-356" width="468" height="64" rx="32" fill="#F1ECE4" stroke="${OL}" stroke-width="3"/><text x="-206" y="-314" font-family="Inter" font-weight="700" font-size="24" fill="#655C57">🔍 lehenga on rent near me</text>` +
    ['Outfit', 'Size', 'Rent'].map((c, i) => `<rect x="${-234 + i * 158}" y="-272" width="144" height="52" rx="26" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="${-162 + i * 158}" y="-238" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${C.text}">${c}</text>`).join('');
  names.forEach((n, i) => {
    const y = -190 + i * 210;
    s += `<g id="${id}-k${i}" opacity="0"><rect x="-234" y="${y}" width="468" height="188" rx="22" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
      `<rect x="-216" y="${y + 18}" width="150" height="152" rx="14" fill="#FBE7D4"/>` +
      [[C.lehenga, C.lehengaDark], [C.emerald, C.emeraldDark]].map(([c, d], j) => `<g transform="translate(${-176 + j * 70},${y + 120})">${lehengaHangerSVG('', { c, d }, .28)}</g>`).join('') +
      `<text x="-44" y="${y + 80}" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">🏪 ${n}</text><text x="-44" y="${y + 126}" font-family="Inter" font-weight="700" font-size="24" fill="#655C57">Lehenga · Sherwani</text></g>`;
  });
  return s + `<circle id="${id}-tap" cx="0" cy="-96" r="60" fill="none" stroke="${C.gold}" stroke-width="10" opacity="0"/>`;
}

// ===== Husband jasoos (2026-12-17): a half-open bedroom door to peek through =====
// peekDoorSVG(x, part): a bedroom doorway on the room's wall (renamed from roomDoorSVG, which clashed with the older
// roomDoorSVG(id, x, y) door): a bedroom doorway on the room's wall, left edge at x, 230 wide, 600 tall, floor at FLOOR.
// part 'back' = the dark corridor seen through it (draw the peeking people after it), part 'front' = the frame and the
// door panel swung half open towards us on the right hinge (it hides a sliver of whoever stands in the doorway).
function peekDoorSVG(x, part) {
  const top = FLOOR - 600;
  if (part === 'back') return `<rect x="${x}" y="${top}" width="230" height="600" fill="#5A4636"/><rect x="${x}" y="${top}" width="230" height="600" fill="#2A1F18" opacity=".35"/>`;
  return `<path d="M${x - 16},${FLOOR} V${top - 16} H${x + 246} V${FLOOR}" fill="none" stroke="${C.woodDark}" stroke-width="30"/><path d="M${x - 16},${FLOOR} V${top - 16} H${x + 246} V${FLOOR}" fill="none" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M${x + 230},${top} L${x + 300},${top - 30} L${x + 300},${FLOOR + 30} L${x + 230},${FLOOR} Z" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><circle cx="${x + 288}" cy="${FLOOR - 290}" r="9" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
}

// ===== Office party best dressed (2026-12-17): trophy, hand mic, office party hall, a big mail window =====
// trophySVG(sc): a gold cup trophy on a dark base, base on (0,0), about 230 tall at sc 1
function trophySVG(sc = 1) {
  return `<g transform="scale(${sc})"><rect x="-56" y="-46" width="112" height="46" rx="6" fill="#4A3426" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-14" y="-96" width="28" height="52" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-70,-230 L70,-230 Q66,-120 0,-100 Q-66,-120 -70,-230 Z" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-68,-214 Q-120,-210 -104,-170 Q-94,-146 -56,-140 M68,-214 Q120,-210 104,-170 Q94,-146 56,-140" fill="none" stroke="${OL}" stroke-width="12"/>` +
    `<path d="M-68,-214 Q-120,-210 -104,-170 Q-94,-146 -56,-140 M68,-214 Q120,-210 104,-170 Q94,-146 56,-140" fill="none" stroke="${C.gold}" stroke-width="6"/>` +
    `<path d="M-40,-216 Q-36,-150 -10,-124" fill="none" stroke="#FFF3C4" stroke-width="8" stroke-linecap="round" opacity=".8"/>` +
    `<text y="-152" text-anchor="middle" font-size="44">⭐</text></g>`;
}
// micSVG(sc): a hand-held microphone, the grip end on (0,0), pointing up
function micSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-9,0 L-13,-80 L13,-80 L9,0 Z" fill="#2E2E33" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="0" cy="-100" r="24" fill="#9AA1AB" stroke="${OL}" stroke-width="${OW}"/><path d="M-18,-108 H18 M-20,-98 H20 M-18,-88 H18" stroke="#6B7280" stroke-width="3"/></g>`;
}
// officePartyBG(id, banner): an office party hall: plum wall with string lights, a banner `banner` (y 428-512), balloon
// bunches at both sides (`${id}-b0/-b1`, they bob) and a low stage platform from x 140 to 940 standing on the floor
function officePartyBG(id, banner = 'YEAR-END PARTY 🎉') {
  return `<rect width="${W}" height="${H}" fill="#4B2A5C"/><rect y="${FLOOR - 260}" width="${W}" height="260" fill="#3C2149"/>` +
    [...Array(16)].map((_, i) => `<circle cx="${30 + i * 68}" cy="${250 + Math.sin(i) * 14}" r="9" fill="${i % 2 ? C.gold : '#FFB3C7'}" class="twinkle" data-i="${i}"/>`).join('') +
    `<path d="M0,250 Q540,300 1080,250" fill="none" stroke="#2A1530" stroke-width="3"/>` +
    `<g transform="translate(540,470)"><rect x="-270" y="-42" width="540" height="84" rx="18" fill="${C.cream}" stroke="${C.gold}" stroke-width="7"/>` +
    `<text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.maroon}">${banner}</text></g>` +
    `<rect x="140" y="${FLOOR - 40}" width="800" height="40" fill="#7A4A2E" stroke="${OL}" stroke-width="${OW}"/><rect x="140" y="${FLOOR - 40}" width="800" height="10" fill="#9C6A45"/>` +
    `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#2E1A38"/>` +
    `<g transform="translate(70,${FLOOR - 40})">${balloonBunchSVG(id + '-b0', ['#F06A9A', '#F2C14E', '#8FC3EC', '#C9BEF0', '#A8E0C8'])}</g>` +
    `<g transform="translate(1010,${FLOOR - 40})">${balloonBunchSVG(id + '-b1', ['#F2C14E', '#A8E0C8', '#F06A9A', '#8FC3EC', '#E7A79A'])}</g>`;
}
// mailWindowSVG(id, from, subject, lines): a big desktop mail window centred on (0,0), 820 x 560; the body lines are
// `${id}-l0..n-1` (hidden; reveal them one by one)
function mailWindowSVG(id, from, subject, lines) {
  let s = `<g id="${id}"><rect x="-410" y="-280" width="820" height="560" rx="24" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-410,-216 V-256 Q-410,-280 -386,-280 H386 Q410,-280 410,-256 V-216 Z" fill="#3B6FB5" stroke="${OL}" stroke-width="${OW}"/>` +
    [0, 1, 2].map(i => `<circle cx="${-370 + i * 34}" cy="-248" r="10" fill="${['#FF6B6B', '#F2C14E', '#7CE38B'][i]}"/>`).join('') +
    `<text x="-250" y="-236" font-family="Inter" font-weight="900" font-size="30" fill="#fff">📧 Inbox</text>` +
    `<text x="-370" y="-160" font-family="Inter" font-weight="700" font-size="28" fill="#6B7280">From: ${from}</text>` +
    `<text x="-370" y="-108" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">${subject}</text>` +
    `<path d="M-370,-80 H370" stroke="#E3E8EE" stroke-width="4"/>`;
  lines.forEach((l, i) => { s += `<g id="${id}-l${i}" opacity="0"><rect x="-370" y="${-50 + i * 96}" width="740" height="76" rx="18" fill="${i === lines.length - 1 ? '#FFF3C4' : '#F2F5F9'}"/>` +
    `<text x="-340" y="${-1 + i * 96}" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${l}</text></g>`; });
  return s + '</g>';
}

// ===== Colleague shaadi sharara (2026-12-17): a wedding card with the couple's names =====
// namedInviteSVG(a, b, sc): an upright wedding card (maroon, gold border, kalash) reading "a weds b 💍", centred on (0,0)
function namedInviteSVG(a, b, sc = 1) {
  return `<g transform="scale(${sc})"><rect x="-150" y="-200" width="300" height="400" rx="16" fill="#7A1B2A" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-132" y="-182" width="264" height="364" rx="10" fill="none" stroke="${C.gold}" stroke-width="5"/>` +
    `<path d="M-30,-110 Q-40,-50 0,-40 Q40,-50 30,-110 Z" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><path d="M-16,-110 Q0,-150 16,-110" fill="#3E8E4A" stroke="${OL}" stroke-width="3"/>` +
    `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.gold}">${a}</text>` +
    `<text y="70" text-anchor="middle" font-family="Inter" font-weight="700" font-size="30" fill="#F7E3B5">weds</text>` +
    `<text y="124" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.gold}">${b} 💍</text></g>`;
}

// ===== Doosri almari (2026-12-18): delivery truck, furniture catalogue, a fallen-clothes heap =====
// deliveryTruckSVG(cargo, label): a small open delivery truck facing left, wheels' line on (0,0), about 520 wide; `cargo`
// (SVG drawn with its base on the bed at (60,-110)) rides in the back; `label` is painted on the cab door.
function deliveryTruckSVG(cargo = '', label = '🚚') {
  const wheel = x => `<g transform="translate(${x},-34)"><circle r="38" fill="#2E2E33" stroke="${OL}" stroke-width="${OW}"/><circle r="15" fill="#9AA0A6" stroke="${OL}" stroke-width="3"/></g>`;
  return `<g><g transform="translate(60,-110)">${cargo}</g>` +
    `<rect x="-80" y="-130" width="330" height="70" rx="8" fill="#3E7CB1" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-90,-60 L-90,-200 Q-90,-220 -110,-220 L-200,-220 Q-240,-220 -250,-180 L-260,-110 L-260,-60 Z" fill="#F2C14E" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-120,-205 L-205,-205 Q-228,-205 -234,-180 L-240,-145 L-120,-145 Z" fill="#BFE3F2" stroke="${OL}" stroke-width="4"/>` +
    `<text x="-170" y="-82" text-anchor="middle" font-size="40">${label}</text>` +
    `<rect x="-265" y="-72" width="530" height="20" rx="8" fill="#5A5A5A" stroke="${OL}" stroke-width="4"/>` + wheel(-180) + wheel(170) + `</g>`;
}
// catalogueSVG(sc): an open furniture catalogue (a sofa and an almari pictured), centred on (0,0)
function catalogueSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,-70 L-130,-84 L-130,70 L0,84 Z" fill="#FFF8EC" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M0,-70 L130,-84 L130,70 L0,84 Z" fill="#FFFDF7" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<rect x="-104" y="-40" width="80" height="34" rx="10" fill="${C.red}" stroke="${OL}" stroke-width="3"/><rect x="-110" y="-20" width="92" height="20" rx="8" fill="#A31D1D" stroke="${OL}" stroke-width="3"/>` +
    `<rect x="40" y="-54" width="56" height="86" rx="4" fill="${C.woodDark}" stroke="${OL}" stroke-width="3"/><path d="M68,-50 V28" stroke="${OL}" stroke-width="3"/>` +
    `<text x="-64" y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="16" fill="${C.text}">SOFA</text><text x="68" y="56" text-anchor="middle" font-family="Inter" font-weight="900" font-size="16" fill="${C.text}">ALMARI</text></g>`;
}

// ===== Dadi ka gharchola (2026-12-18): an old sepia photograph =====
// sepiaPhotoSVG(id, w, h, scene): an old photo print (cream border, slightly rotated feel left to the caller) centred on
// (0,0), w x h; `scene` is drawn in full-frame coordinates (W x H) scaled to the photo's width, showing the floor part
// (people stand on FLOOR), and toned to sepia with a soft vignette.
function sepiaPhotoSVG(id, w, h, scene) {
  const pw = w - 40, ph = h - 40, sc = pw / W, ty = ph - (FLOOR + 70) * sc;
  return `<g id="${id}"><defs><filter id="${id}-sep" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".39 .77 .19 0 0 .35 .69 .17 0 0 .27 .53 .13 0 0 0 0 0 1 0"/></filter>` +
    `<radialGradient id="${id}-vig" cx=".5" cy=".5" r=".7"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3A2A1A" stop-opacity=".45"/></radialGradient>` +
    `<clipPath id="${id}-cp"><rect x="${-pw / 2}" y="${-ph / 2}" width="${pw}" height="${ph}"/></clipPath></defs>` +
    `<rect x="${-w / 2 + 8}" y="${-h / 2 + 12}" width="${w}" height="${h}" fill="${OL}" opacity=".25"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#F3E9D6" stroke="${OL}" stroke-width="5"/>` +
    `<g clip-path="url(#${id}-cp)"><g filter="url(#${id}-sep)" transform="translate(${-pw / 2},${-ph / 2 + ty}) scale(${sc})">${scene}</g>` +
    `<rect x="${-pw / 2}" y="${-ph / 2}" width="${pw}" height="${ph}" fill="url(#${id}-vig)"/></g>` +
    `<rect x="${-pw / 2}" y="${-ph / 2}" width="${pw}" height="${ph}" fill="none" stroke="#8A7458" stroke-width="3"/></g>`;
}
// ===== Shop aur Renter (2026-12-17): big "comment WORD" pop-up =====
// commentPopSVG(word, w): a big Instagram-style comment card centred on (0,0): avatar, "Comment karo 👇" and the
// keyword huge in maroon, with a tail at the bottom left. For the last seconds of a "comment DETAIL" reel.
function commentPopSVG(word = 'DETAIL', w = 780) {
  const h = 330;
  return `<rect x="${-w / 2 + 10}" y="${-h / 2 + 18}" width="${w}" height="${h}" rx="48" fill="#1A0402" opacity=".3"/>` +
    `<path d="M${-w / 2 + 70},${h / 2 - 4} L${-w / 2 + 40},${h / 2 + 70} L${-w / 2 + 150},${h / 2 - 4} Z" fill="#fff" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="48" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 + 60}" y="${h / 2 - 12}" width="100" height="16" fill="#fff"/>` +
    `<circle cx="${-w / 2 + 80}" cy="${-h / 2 + 76}" r="36" fill="url(#mar)" stroke="${OL}" stroke-width="4"/><text x="${-w / 2 + 80}" y="${-h / 2 + 90}" text-anchor="middle" font-size="36">💬</text>` +
    `<text x="${-w / 2 + 136}" y="${-h / 2 + 88}" font-family="Inter" font-weight="800" font-size="38" fill="#655C57">Comment karo 👇</text>` +
    `<text y="${h / 2 - 60}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" letter-spacing="4" fill="${C.red}" stroke="${OL}" stroke-width="3">${word}</text>`;
}

// ===== Dadi laal saree (2026-12-18) =====
// walkingStickSVG(h): a wooden walking stick with a curved handle; the handle top at (0,0), the tip h px below. Put it
// at a person's hand (toScene) so they lean on it.
function walkingStickSVG(h = 330) {
  return `<g><path d="M0,0 q-34,-6 -40,22" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M0,0 q-34,-6 -40,22" fill="none" stroke="${C.woodDark}" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M0,0 V${h}" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M0,0 V${h}" stroke="${C.wood}" stroke-width="12" stroke-linecap="round"/></g>`;
}
// personChatScreen(name, pic, sent, reply, ats): a generic chat with one person (no app logo, plain colours), for phoneSVG:
// a header with the person's round picture (`pic`: any svg drawn around (0,0) at ~60 px) and name; `sent` = svg of a photo
// message (drawn in a 300 x 300 box centred on (0,0)) that pops at ats[0]; `reply` = their text (lines split on |) that
// pops at ats[1] with "typing…" just before it.
function personChatScreen(name, pic, sent, reply, ats = ['-1', '-1']) {
  const lines = reply.split('|');
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#F3EEE6"/>` +
    `<path d="M-264,-442 Q-264,-484 -222,-484 L222,-484 Q264,-484 264,-442 L264,-360 L-264,-360 Z" fill="#5E4B8B"/>` +
    `<g transform="translate(-196,-418)"><clipPath id="pcs-${name}"><circle r="32"/></clipPath><circle r="34" fill="#fff"/><g clip-path="url(#pcs-${name})">${pic}</g></g>` +
    `<text x="-148" y="-412" font-family="Inter" font-weight="800" font-size="34" fill="#fff">${name}</text><text x="-148" y="-380" font-family="Inter" font-weight="600" font-size="22" fill="#DCD3EE">online</text>`;
  s += `<g transform="translate(70,-150)"><g data-t="${ats[0]}"><rect x="-170" y="-170" width="340" height="360" rx="22" fill="#DCEFD0" stroke="#BCD8AE" stroke-width="3"/>` +
    `<g transform="translate(0,-10)">${sent}</g><path d="M106,166 l7,7 13,-13 M117,166 l7,7 13,-13" stroke="#3E9BD6" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;
  const h = 40 + lines.length * 40;
  s += `<g transform="translate(-40,${150 + h / 2})"><g data-t="${ats[1]}-0.9" data-out="${ats[1]}"><rect x="-200" y="-34" width="180" height="68" rx="22" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><text x="-110" y="10" text-anchor="middle" font-family="Inter" font-weight="700" font-size="26" fill="#8C847E">typing…</text></g>` +
    `<g data-t="${ats[1]}"><rect x="-210" y="${-h / 2}" width="440" height="${h}" rx="22" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
    lines.map((l, i) => `<text x="-186" y="${-h / 2 + 50 + i * 40}" font-family="Inter" font-weight="700" font-size="29" fill="#141110">${l}</text>`).join('') + `</g></g>`;
  return s + `<rect x="-244" y="400" width="400" height="64" rx="32" fill="#fff"/><circle cx="210" cy="432" r="34" fill="#5E4B8B"/><path d="M196,416 L230,432 L196,448 L202,432 Z" fill="#fff"/>`;
}

// ===== Shop aur Renter round 2 (2026-12-17): three fresh sets, so this reel doesn't reuse the usual shop and street =====
// gujShopBG(id, o): a Gujarati rental-shop interior: turquoise bandhani-dot wall, three cream arched niches with
// mannequins in chaniya cholis, a marigold toran, brass lanterns, a ceiling fan (`${id}-fan`, spin it), patterned
// floor tiles. o.sign = a small maroon board above the middle niche. Characters stand/bust at x 540 in front.
function gujShopBG(id, o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#2E8A84"/>`;
  for (let y = 40; y < 1100; y += 54) for (let x = (y / 54) % 2 ? 27 : 0; x < W; x += 54) s += `<circle cx="${x}" cy="${y}" r="5" fill="#FFF2DF" opacity=".28"/><circle cx="${x}" cy="${y}" r="2" fill="#2E8A84"/>`;
  s += `<rect y="1000" width="${W}" height="${H}" fill="#E9D6B4"/>`;
  for (let x = 0; x < W; x += 90) for (let y = 1000; y < 1260; y += 90) s += `<path d="M${x + 45},${y} L${x + 90},${y + 45} L${x + 45},${y + 90} L${x},${y + 45} Z" fill="${((x + y) / 90) % 2 ? '#C98B4A' : '#D9A766'}" opacity=".55"/>`;
  s += `<rect y="990" width="${W}" height="16" fill="${C.woodDark}" stroke="${OL}" stroke-width="4"/>`;
  const niche = (x, c, d, dup) => `<path d="M${x - 150},1000 V560 Q${x - 150},400 ${x},380 Q${x + 150},400 ${x + 150},560 V1000 Z" fill="#7A2E1E" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${x - 128},1000 V566 Q${x - 128},424 ${x},404 Q${x + 128},424 ${x + 128},566 V1000 Z" fill="#F6E6C8" stroke="${C.gold}" stroke-width="6"/>` +
    `<g transform="translate(${x},990)">${mannequinSVG(c, d, dup, .52)}</g>`;
  s += niche(190, C.red, C.redDark, '#E8C25E') + niche(540, '#7A4FA0', '#5D3A7E', '#F2C14E') + niche(890, C.marigold, '#C77F22', C.pink);
  [[360, 330], [720, 330]].forEach(([x, y]) => { s += `<path d="M${x},140 V${y - 40}" stroke="${C.woodDark}" stroke-width="4"/><path d="M${x - 30},${y - 40} H${x + 30} L${x + 22},${y + 30} H${x - 22} Z" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="70" fill="url(#glow)" opacity=".7"/>`; });
  s += `<g transform="translate(540,130)"><path d="M0,-130 V-10" stroke="${OL}" stroke-width="8"/><g id="${id}-fan">` + [0, 120, 240].map(a => `<g transform="rotate(${a})"><path d="M0,0 L190,-14 Q205,0 190,14 Z" fill="#E8DCC8" stroke="${OL}" stroke-width="4"/></g>`).join('') + `</g><circle r="22" fill="${C.goldTan}" stroke="${OL}" stroke-width="4"/></g>`;
  s += toranSVG(W, 230);
  if (o.sign) s += `<g transform="translate(540,${o.signY || 330})"><rect x="-260" y="-38" width="520" height="76" rx="14" fill="url(#mar)" stroke="${OL}" stroke-width="${OW}"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.gold}">${o.sign}</text></g>`;
  return s;
}
function gujShopUpd(id, t) { const f = $(`${id}-fan`); if (f) f.setAttribute('transform', `rotate(${(t * 140) % 360})`); }

// polStreetBG(id): an old-city "pol" lane: tall painted houses with carved wooden balconies (jharokhas), a line of
// bandhani dupattas drying across the lane, stone paving. A character walks along y ≈ 820 (stand, feet near 1120).
function polStreetBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#F7D9A8"/><circle cx="820" cy="240" r="90" fill="#FFE9B8" opacity=".9"/>`;
  const house = (x, w, top, col, dark) => {
    let h = `<rect x="${x}" y="${top}" width="${w}" height="${1100 - top}" fill="${col}" stroke="${OL}" stroke-width="${OW}"/><rect x="${x - 10}" y="${top - 26}" width="${w + 20}" height="30" fill="${dark}" stroke="${OL}" stroke-width="4"/>`;
    h += `<g transform="translate(${x + w / 2},${top + 170})"><rect x="-90" y="-70" width="180" height="140" rx="10" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><path d="M-70,-50 Q-35,-90 0,-50 Q35,-90 70,-50 V50 H-70 Z" fill="#F3C27A" stroke="${OL}" stroke-width="4"/><path d="M-35,-60 V50 M0,-50 V50 M35,-60 V50" stroke="${C.woodDark}" stroke-width="5"/><rect x="-104" y="70" width="208" height="18" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>` +
      [-80, -40, 0, 40, 80].map(px => `<path d="M${px},88 v26" stroke="${C.woodDark}" stroke-width="6"/>`).join('') + `</g>`;
    h += `<path d="M${x + w / 2 - 70},1100 V${1100 - 230} Q${x + w / 2},${1100 - 300} ${x + w / 2 + 70},${1100 - 230} V1100 Z" fill="${dark}" stroke="${OL}" stroke-width="${OW}"/>`;
    return h;
  };
  s += house(-20, 380, 360, '#3F5A9A', '#2C4170') + house(360, 360, 300, '#E3963E', '#B8732A') + house(720, 380, 400, '#D9577A', '#A93D5D');
  s += `<path d="M0,560 Q540,640 ${W},560" fill="none" stroke="#5A463A" stroke-width="4"/>`;
  [[90, 575, C.red], [260, 598, '#2E8A84'], [470, 610, C.marigold], [690, 606, C.pink], [900, 585, '#7A4FA0']].forEach(([x, y, c]) => {
    s += `<g transform="translate(${x},${y})"><path d="M-60,0 H60 L52,190 Q0,210 -52,190 Z" fill="${c}" stroke="${OL}" stroke-width="4"/>` +
      [...Array(12)].map((_, i) => `<circle cx="${-40 + (i % 4) * 27}" cy="${30 + Math.floor(i / 4) * 52}" r="5" fill="#fff" opacity=".85"/>`).join('') + `</g>`; });
  s += `<rect y="1100" width="${W}" height="${H}" fill="#CDBBA0"/>`;
  for (let y = 1100; y < H; y += 70) for (let x = (y / 70) % 2 ? 0 : 60; x < W; x += 120) s += `<rect x="${x}" y="${y}" width="116" height="66" rx="8" fill="none" stroke="#B3A084" stroke-width="3"/>`;
  return s;
}

// stageBannerBG(id, title, sub): a small launch stage: maroon backdrop with marigold strings at the sides, fairy
// lights, a big cream banner centred at y `by` (title in maroon, sub line), a wooden stage floor from y 1180. Characters on y ≈ 965.
function stageBannerBG(id, title = 'ANOKHI REET', sub = '', by = 520) {
  let s = `<rect width="${W}" height="${H}" fill="#5A0A0C"/><rect width="${W}" height="1190" fill="url(#mar)" opacity=".85"/>`;
  for (let x = 60; x < W; x += 120) s += `<path d="M${x},0 V1190" stroke="#3A0507" stroke-width="10" opacity=".35"/>`;
  [40, 120, 960, 1040].forEach(x => { for (let y = 20; y < 1150; y += 44) s += `<circle cx="${x}" cy="${y}" r="20" fill="${y % 88 ? C.marigold : '#F2C14E'}" stroke="${OL}" stroke-width="3"/>`; });
  s += fairyLightsSVG(300);
  s += `<g transform="translate(540,${by})"><rect x="-380" y="-120" width="760" height="240" rx="26" fill="#FFF2DF" stroke="${C.gold}" stroke-width="10"/><rect x="-380" y="-120" width="760" height="240" rx="26" fill="none" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="${sub ? 10 : 34}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="96" fill="${C.red}">${title}</text>` + (sub ? `<text y="78" text-anchor="middle" font-family="Inter" font-weight="700" font-size="34" fill="#655C57">${sub}</text>` : '') + `</g>`;
  s += `<rect y="1180" width="${W}" height="${H}" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let y = 1240; y < H; y += 70) s += `<path d="M0,${y} H${W}" stroke="${C.woodDark}" stroke-width="4" opacity=".5"/>`;
  return s;
}

// ===== Packers teen dabbe (2026-12-18): moving boxes =====
// movingBoxSVG(label, sc, o): a taped cardboard moving box, base centre on (0,0), 260 x 200 at sc 1, with a marker
// label (o.red: the label in red marker; o.emo: a big emoji under it; o.open: flaps open instead of taped shut).
function movingBoxSVG(label = '', sc = 1, o = {}) {
  const top = o.open ? `<path d="M-130,-200 L-170,-250 L-20,-250 L0,-200 Z M130,-200 L170,-250 L20,-250 L0,-200 Z" fill="#C99A62" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`
    : `<rect x="-26" y="-200" width="52" height="96" fill="#E8D7A8" opacity=".9"/>`;
  return `<g transform="scale(${sc})"><rect x="-130" y="-200" width="260" height="200" rx="6" fill="#D2A670" stroke="${OL}" stroke-width="6"/>` +
    `<path d="M-130,-150 H130" stroke="#B88A55" stroke-width="4"/>` + top +
    `<text y="-60" text-anchor="middle" font-family="Caveat, 'Comic Sans MS', cursive" font-weight="800" font-size="${label.length > 8 ? 40 : 50}" fill="${o.red ? C.red : '#2A1A12'}">${label}</text>` +
    (o.emo ? `<text y="-14" text-anchor="middle" font-size="40">${o.emo}</text>` : '') + `</g>`;
}
// tapeRollSVG(sc): a roll of brown packing tape (to hold in a hand), centred on (0,0)
function tapeRollSVG(sc = 1) {
  return `<g transform="scale(${sc})"><circle r="34" fill="#C9A15E" stroke="${OL}" stroke-width="5"/><circle r="16" fill="#F7EEDC" stroke="${OL}" stroke-width="4"/><path d="M30,10 L70,24 L66,36 L26,22 Z" fill="#E3C27F" stroke="${OL}" stroke-width="3"/></g>`;
}

// ===== Mummy ko laga bech rahi (2026-12-18) =====
// cashFanSVG(n, sc): a small fan of n plain banknotes (no amount printed), held at the bottom centre (0,0)
function cashFanSVG(n = 3, sc = 1) {
  return `<g transform="scale(${sc})">` + [...Array(n)].map((_, i) => { const a = (i - (n - 1) / 2) * 14;
    return `<g transform="rotate(${a}) translate(0,-50)"><rect x="-56" y="-30" width="112" height="60" rx="7" fill="#8FCB98" stroke="${OL}" stroke-width="4"/><rect x="-46" y="-20" width="92" height="40" rx="5" fill="none" stroke="#3E8E4A" stroke-width="3"/><circle r="12" fill="#3E8E4A" opacity=".5"/></g>`; }).join('') + `</g>`;
}
// ladleSVG(len): a steel kitchen ladle (karchhi), handle end at (0,0), the bowl at the top; hold it with atHand
function ladleSVG(len = 170) {
  return `<rect x="-7" y="${-len}" width="14" height="${len}" rx="7" fill="#D8DEE4" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-34,${-len - 4} Q0,${-len + 40} 34,${-len - 4} Z" fill="#C3CBD3" stroke="${OL}" stroke-width="4"/>`;
}
// chipsPacketSVG(sc): a crinkly yellow chips packet (no brand), centred on (0,0)
function chipsPacketSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-46,-66 L46,-66 L40,-52 L44,52 L50,66 L-50,66 L-44,52 L-40,-52 Z" fill="#F7C548" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<ellipse cy="4" rx="28" ry="20" fill="#E9A23B" stroke="${OL}" stroke-width="3"/><path d="M-40,-52 H40 M-44,52 H44" stroke="#D9A52E" stroke-width="4"/></g>`;
}
// ===== Pichli Shaadi Wala Lehenga (2026-12-17): a couple's bedroom, rupee eyes =====
// coupleRoomBG(id): peach bedroom: window with teal curtains (left), a framed wedding photo, a bed corner (bottom left),
// a tall wardrobe (right, x 760-1040) whose doors `${id}-wdL` / `${id}-wdR` open with doorOpen-style scaling (hinges
// at x 760 / 1040) to show a gold sherwani inside (`${id}-sher`), a small oval mirror on the left door, wooden floor.
function coupleRoomBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#F6DCCB"/>`;
  for (let y = 60; y < 900; y += 120) for (let x = (y / 120) % 2 ? 60 : 0; x < W; x += 120) s += `<path d="M${x},${y - 16} L${x + 12},${y} L${x},${y + 16} L${x - 12},${y} Z" fill="#E9C4AE" opacity=".7"/>`;
  s += `<rect y="900" width="${W}" height="14" fill="#E0B79C"/><rect y="1000" width="${W}" height="${H}" fill="#B98055"/>` + [...Array(10)].map((_, i) => `<path d="M0,${1040 + i * 90} H${W}" stroke="#9E6A44" stroke-width="4"/>`).join('');
  s += `<rect x="60" y="300" width="240" height="380" fill="#BFE3F2" stroke="${OL}" stroke-width="${OW}"/><path d="M180,300 V680 M60,490 H300" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M40,270 H320" stroke="${C.woodDark}" stroke-width="10" stroke-linecap="round"/><path d="M40,270 Q90,480 50,720 L110,720 Q120,480 100,270 Z" fill="#2E8A84" stroke="${OL}" stroke-width="4"/><path d="M320,270 Q270,480 310,720 L250,720 Q240,480 260,270 Z" fill="#2E8A84" stroke="${OL}" stroke-width="4"/>`;
  s += `<g transform="translate(540,380)"><rect x="-110" y="-90" width="220" height="180" rx="8" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}"/><rect x="-92" y="-72" width="184" height="144" fill="#F7E3CF"/>` +
    `<circle cx="-30" cy="-14" r="20" fill="#B97A55"/><path d="M-60,72 Q-60,14 -30,12 Q0,14 0,72 Z" fill="#E9CF8E"/><circle cx="30" cy="-10" r="18" fill="#C98B62"/><path d="M0,72 Q0,18 30,16 Q60,18 60,72 Z" fill="#8E1B2A"/><path d="M-40,-38 Q-30,-46 -20,-38" stroke="#1E140F" stroke-width="10" fill="none"/></g>`;
  s += `<rect x="-40" y="860" width="380" height="260" rx="20" fill="#F4B6C2" stroke="${OL}" stroke-width="${OW}"/><rect x="-40" y="760" width="120" height="360" rx="18" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><ellipse cx="200" cy="860" rx="110" ry="40" fill="#fff" stroke="${OL}" stroke-width="4"/>`;
  s += `<rect x="750" y="250" width="300" height="760" rx="10" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><rect x="765" y="265" width="270" height="730" fill="#2A1A14"/>` +
    `<g id="${id}-sher"><path d="M900,300 V330" stroke="#888" stroke-width="5"/><path d="M850,340 L900,320 L950,340 L965,700 Q900,720 835,700 Z" fill="#E9CF8E" stroke="${OL}" stroke-width="4"/><path d="M900,330 V700" stroke="${C.goldTan}" stroke-width="4"/>${[380, 440, 500, 560].map(y => `<circle cx="900" cy="${y}" r="7" fill="${C.gold}" stroke="${OL}" stroke-width="2"/>`).join('')}</g>` +
    `<g transform="translate(765,265)"><g id="${id}-wdL"><rect width="135" height="730" fill="${C.wood}" stroke="${OL}" stroke-width="4"/><ellipse cx="68" cy="280" rx="44" ry="90" fill="#CFE6EE" stroke="${C.goldTan}" stroke-width="6"/><circle cx="120" cy="400" r="8" fill="${C.gold}"/></g></g>` +
    `<g transform="translate(1035,265)"><g id="${id}-wdR"><rect x="-135" width="135" height="730" fill="${C.wood}" stroke="${OL}" stroke-width="4"/><rect x="-115" y="40" width="95" height="250" rx="6" fill="none" stroke="${C.woodDark}" stroke-width="5"/><rect x="-115" y="330" width="95" height="250" rx="6" fill="none" stroke="${C.woodDark}" stroke-width="5"/><circle cx="-120" cy="400" r="8" fill="${C.gold}"/></g></g>`;
  return s;
}
// rupeeEyesSVG(): a pair of spinning "₹" coins to lay over a character's eyes (centre between the eyes at 0,0)
function rupeeEyesSVG() {
  return [-38, 38].map(x => `<g transform="translate(${x},0)"><circle r="26" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${C.redDark}">₹</text></g>`).join('');
}

// ===== 50 Saal Baad Dulhan (2026-12-17): bridal boutique, potli, black-and-white flashback, tears =====
// bridalBoutiqueBG(id, o): an ivory-and-gold bridal rental boutique: a crystal chandelier (`${id}-ch` sways), three tall
// arched glass windows with red / pink / maroon bridal lehengas on mannequins in spotlights, gold mouldings, a cream
// marble floor from y 1000. o.sign: a gold-script name board on top.
function bridalBoutiqueBG(id, o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#FBF1E2"/><rect y="0" width="${W}" height="120" fill="#F1DDBE"/><path d="M0,120 H${W}" stroke="${C.goldTan}" stroke-width="8"/>`;
  for (let x = 60; x < W; x += 160) s += `<path d="M${x},150 V960" stroke="#EFDCC0" stroke-width="6"/>`;
  [[190, '#B5121B', '#8C0C14'], [540, '#F4B6C2', '#E08FA0'], [890, '#7A1030', '#5A0A22']].forEach(([x, c, d]) => {
    s += `<path d="M${x - 130},960 V420 Q${x - 130},280 ${x},280 Q${x + 130},280 ${x + 130},420 V960 Z" fill="#FFF8EC" stroke="${C.goldTan}" stroke-width="10"/>` +
      `<path d="M${x - 112},950 V424 Q${x - 112},300 ${x},300 Q${x + 112},300 ${x + 112},424 V950 Z" fill="#F6E4CC"/><path d="M${x - 60},300 L${x - 90},950 H${x + 90} L${x + 60},300 Z" fill="#FFFFFF" opacity=".55"/>` +
      `<path d="M${x - 80},330 L${x - 30},440 M${x + 40},330 L${x + 80},420" stroke="#fff" stroke-width="8" opacity=".7" stroke-linecap="round"/>` +
      `<g transform="translate(${x},930)">${mannequinSVG(c, d, '#E8C25E', .62)}</g>`;
  });
  s += `<rect y="960" width="${W}" height="40" fill="${C.goldTan}"/><rect y="1000" width="${W}" height="${H - 1000}" fill="#F4E9D8"/>` +
    [...Array(6)].map((_, i) => `<path d="M${i * 220 - 60},1000 L${i * 220 - 260},${H}" stroke="#E3D3BC" stroke-width="5"/>`).join('') + `<path d="M0,1180 H${W} M0,1420 H${W}" stroke="#E3D3BC" stroke-width="5"/>`;
  s += `<g id="${id}-ch"><path d="M540,0 V70" stroke="${C.goldTan}" stroke-width="6"/><path d="M430,90 Q540,150 650,90" fill="none" stroke="${C.gold}" stroke-width="10"/>` +
    [-90, -45, 0, 45, 90].map((dx, i) => `<path d="M${540 + dx},${100 + Math.abs(dx) * -.2} v${i % 2 ? 40 : 60}" stroke="#E8DCC8" stroke-width="3"/><path d="M${540 + dx},${150 + (i % 2 ? -20 : 0)} l-10,18 10,18 10,-18 z" fill="#E9F6FB" stroke="${C.goldTan}" stroke-width="2"/>`).join('') +
    `<circle cx="540" cy="80" r="16" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>`;
  if (o.sign) s += `<g transform="translate(540,190)"><rect x="-260" y="-44" width="520" height="88" rx="44" fill="#FFF8EC" stroke="${C.goldTan}" stroke-width="6"/><text y="17" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="48" fill="${C.goldTan}">${o.sign}</text></g>`;
  return s;
}
function bridalBoutiqueUpd(id, t) { tf($(id + '-ch'), 0, 0, 1, Math.sin(t * 1.2) * 1.2, 540, 0); }
// glassCounterSVG(y): a glass-topped display counter across the frame at y (front edge), with folded dupattas inside
function glassCounterSVG(y = FLOOR) {
  return `<rect x="-20" y="${y}" width="${W + 40}" height="${H - y}" fill="#E9DCC6" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="30" y="${y + 24}" width="${W - 60}" height="150" rx="10" fill="#DFF1F4" stroke="${C.goldTan}" stroke-width="5"/>` +
    ['#B5121B', '#E8C25E', '#F4B6C2', '#1F7A4D', '#7A1030'].map((c, i) => `<rect x="${70 + i * 200}" y="${y + 104}" width="150" height="50" rx="8" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M${80 + i * 200},${y + 120} H${210 + i * 200}" stroke="${C.gold}" stroke-width="4"/>`).join('') +
    `<path d="M40,${y + 40} L120,${y + 160} M200,${y + 40} L250,${y + 120}" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/><rect x="-20" y="${y - 12}" width="${W + 40}" height="16" fill="${C.goldTan}"/>`;
}
// potliSVG(id): a small cloth bundle (potli) tied with a red string. `${id}-shut` is the closed bundle, `${id}-open` the
// opened cloth with coins and folded notes on it; potliOpen(id, k) cross-fades them (k 0…1).
function potliSVG(id) {
  return `<g id="${id}-open" opacity="0"><path d="M-170,30 Q-150,-40 -60,-50 Q0,-70 60,-50 Q150,-40 170,30 Q0,70 -170,30 Z" fill="#E7D3AE" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-120,10 Q0,-30 120,10" fill="none" stroke="#C9B48C" stroke-width="4"/>` +
    [[-90, -6, -10], [-30, -18, 8], [40, -10, -6]].map(([x, y, r]) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-46" y="-20" width="92" height="40" rx="4" fill="#BFD9B4" stroke="${OL}" stroke-width="3"/><circle r="10" fill="none" stroke="#7FA672" stroke-width="3"/></g>`).join('') +
    [[-110, 20], [-60, 26], [10, 22], [70, 18], [120, 24], [100, -8], [-10, 4]].map(([x, y]) => coinSVG(x, y, 15)).join('') + `</g>` +
    `<g id="${id}-shut"><path d="M-90,40 Q-110,-30 -40,-50 Q0,-58 40,-50 Q110,-30 90,40 Q0,64 -90,40 Z" fill="#E7D3AE" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-40,-50 Q-30,-90 -50,-110 M40,-50 Q30,-90 50,-110 M0,-56 V-104" stroke="#E7D3AE" stroke-width="22" stroke-linecap="round"/><path d="M-40,-52 Q0,-40 40,-52" stroke="${C.red}" stroke-width="8" fill="none"/>` +
    `<path d="M-60,0 Q0,16 60,0" stroke="#C9B48C" stroke-width="4" fill="none"/></g>`;
}
function potliOpen(id, k) { op($(id + '-shut'), 1 - clamp(k * 2)); op($(id + '-open'), clamp(k * 2 - .6)); tf($(id + '-open'), 0, 0, lerp(.7, 1, E.back(clamp(k)))); }
// BW_DEFS: put once in a scene's svg, then wrap a flashback in <g filter="url(#bw)"> for an old black-and-white photo
// look (with flashbackFrameSVG or filmGrainSVG on top).
const BW_DEFS = `<defs><filter id="bw"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".9" intercept=".06"/><feFuncG type="linear" slope=".9" intercept=".05"/><feFuncB type="linear" slope=".85" intercept=".04"/></feComponentTransfer></filter></defs>`;
// filmGrainSVG(id): old-film scratches and dust (`${id}-g`; filmGrainUpd jumps them around every frame)
function filmGrainSVG(id) { return `<g id="${id}-g" opacity=".55">${[...Array(6)].map((_, i) => `<path id="${id}-s${i}" d="M0,0 V${300 + i * 90}" stroke="#2A2420" stroke-width="2"/>`).join('')}${[...Array(14)].map((_, i) => `<circle id="${id}-d${i}" r="${2 + i % 3}" fill="#2A2420"/>`).join('')}</g>`; }
function filmGrainUpd(id, t) {
  const f = Math.floor(t * 12);
  for (let i = 0; i < 6; i++) { const r = Math.sin(f * 12.9 + i * 78.2) * 43758.5 % 1; tf($(`${id}-s${i}`), Math.abs(r) * W, Math.abs(r * 7 % 1) * 900, 1); op($(`${id}-s${i}`), Math.abs(r) > .5 ? 1 : 0); }
  for (let i = 0; i < 14; i++) { const r = Math.sin(f * 4.1 + i * 31.7) * 9999.1 % 1; tf($(`${id}-d${i}`), Math.abs(r) * W, Math.abs(r * 13 % 1) * H, 1); }
}
// tears(id, t, on): shiny tears that well up and roll down from a character's eyes (adds them to the head once)
function tears(id, t, on) {
  if (!$(id + '-tr')) $(id + '-eyes').insertAdjacentHTML('afterend', `<g id="${id}-tr">${[-1, 1].map(s => `<path id="${id}-tr${s < 0 ? 'L' : 'R'}" d="M0,-12 Q10,4 0,12 Q-10,4 0,-12 Z" fill="#9EDCF6" stroke="${OL}" stroke-width="2.5"/>`).join('')}<path d="M-54,-362 Q-38,-356 -22,-362 M22,-362 Q38,-356 54,-362" stroke="#9EDCF6" stroke-width="6" fill="none" stroke-linecap="round"/></g>`);
  op($(id + '-tr'), on ? 1 : 0); if (!on) return;
  ['L', 'R'].forEach((s, i) => { const k = (t * .55 + i * .45) % 1; tf($(`${id}-tr${s}`), (s === 'L' ? -40 : 40), -350 + k * 70, .8 + k * .3); op($(`${id}-tr${s}`), Math.sin(k * Math.PI)); });
}

// ===== Almari se Kamai (2026-12-17): typewriter text for faceless text-only reels =====
// typewriterUpd(el, t, o): types the caption chunk being spoken into `el` (an HTML element), letter by letter at the
// pace of the voice (CHUNKS / STARTS / WORDS from captions.js), *gold* words in o.gold (default brand gold), with a
// blinking cursor. Returns the index of the chunk shown (-1 before the first). Use with noCap: true.
function typewriterUpd(el, t, o = {}) {
  if (!el) return -1; let i = -1;
  for (let k = 0; k < STARTS.length; k++) if (t >= STARTS[k]) i = k;
  if (i < 0 || (o.until && t > o.until)) { el.innerHTML = ''; return -1; }
  const raw = CHUNKS[i][1], s = STARTS[i];
  const w = (typeof WORDS !== 'undefined' && WORDS[i]) ? WORDS[i] : null;
  const next = i + 1 < STARTS.length ? STARTS[i + 1] : (typeof VOICE_END !== 'undefined' ? VOICE_END : s + 2);
  const te = Math.min(next - .1, w ? w[w.length - 1] + .35 : next - .2);
  const plain = raw.replace(/\*/g, ''), n = Math.round(plain.length * clamp((t - s) / Math.max(.3, te - s)));
  let out = '', c = 0, gold = false;
  for (const ch of raw) {
    if (ch === '*') { gold = !gold; continue; }
    if (c >= n) break;
    out += gold ? `<span style="color:${o.gold || '#F8D36A'}">${ch}</span>` : ch; c++;
  }
  const typing = n < plain.length, blink = typing || Math.floor(t * 2.6) % 2 === 0;
  // one inner block, so a flex-centred box doesn't split the letters into items (which drops the spaces)
  el.innerHTML = `<div style="white-space:pre-wrap">${out}<span style="color:${o.gold || '#F8D36A'};opacity:${blink ? 1 : 0}">|</span></div>`;
  return i;
}

// ===== Mummy kitty queen (2026-12-19) =====
// queenSashSVG(text): a satin sash worn from the right shoulder to the left hip, drawn for a standing figure at scale 1
// with feet on (0,0) (put it in the same transform as the person: translate(x, feet) scale(sc)); text along the band.
function queenSashSVG(text = 'Kitty Queen 👑') {
  return `<g><path d="M48,-330 L86,-300 L-64,-150 L-96,-178 Z" fill="#F4C6D2" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<text transform="translate(-6,-236) rotate(-44)" text-anchor="middle" font-family="Inter" font-weight="900" font-size="20" fill="${C.red}">${text}</text></g>`;
}
// samosaPlateSVG(): a plate with three samosas, centred on (0,0)
function samosaPlateSVG() {
  const sam = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M-26,14 L0,-26 L26,14 Z" fill="#E6A64A" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-12,6 L0,-12 L12,6" fill="none" stroke="#C9822E" stroke-width="3"/></g>`;
  return `<ellipse rx="84" ry="26" fill="#fff" stroke="${OL}" stroke-width="5"/>` + sam(-34, -18, -8) + sam(30, -18, 10) + sam(0, -30, 0);
}

// ===== 15 kurte (2026-12-19) =====
// beanBagSVG(col, sc): a slouchy bean bag, bottom centre at (0,0)
function beanBagSVG(col = '#E8642C', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-150,0 Q-180,-120 -90,-170 Q0,-210 90,-170 Q180,-120 150,0 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-90,-60 Q0,-110 90,-60" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="8" stroke-linecap="round"/></g>`;
}
// boysRoomBG(id): homeBG plus a posters wall (made-up abstract posters, no names) and a bean bag at the right
function boysRoomBG(id) {
  const poster = (x, y, w, h, bg, fg, r) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${bg}" stroke="${OL}" stroke-width="5"/>` +
    `<circle cy="${-h * .1}" r="${w * .24}" fill="${fg}"/><rect x="${-w * .32}" y="${h * .22}" width="${w * .64}" height="14" rx="7" fill="${fg}"/></g>`;
  return homeBG(id, { noShelf: true, noClock: true }) + poster(520, 520, 150, 200, '#22313F', '#F2C14E', -3) + poster(720, 500, 130, 170, '#C0262D', '#FBFBF6', 4) +
    poster(900, 540, 150, 190, '#1E8C8A', '#E8642C', -2) + `<g transform="translate(900,${FLOOR + 30})">${beanBagSVG('#E8642C', .9)}</g>`;
}
// kurtaRowSVG(cols, w, sc): a rail of kurtas on hangers spread over width w, rail centred at (0,0); `${id}-h${i}` per kurta
function kurtaRowSVG(id, cols, w = 560, sc = .5) {
  const n = cols.length; return `<path d="M${-w / 2},0 H${w / 2}" stroke="${C.woodDark}" stroke-width="8" stroke-linecap="round"/>` +
    cols.map((c, i) => `<g transform="translate(${-w / 2 + (i + .5) * w / n},0)"><g id="${id}-h${i}">${kurtaHangerSVG(c, sc, 'rgba(0,0,0,.25)')}</g></g>`).join('');
}

// ===== Wedding Tax (2026-12-18): comic pop look, lehenga market lane, cubby shop, comic caption box =====
// popBG(id, col): a flat comic backdrop: one bright colour, white burst lines from (540, 900) (`${id}-burst` turns),
// a black-and-white zig-zag edge on top (o.noEdge hides it), a light floor from y 1190 and a blue floor shadow ellipse under (540, 1190).
const POP = { red: '#E2574C', pink: '#F7B6C2', yellow: '#F9D976', mint: '#A8E6C4', blue: '#A9D6F5', peach: '#FBD3B0' };
function popBG(id, col = POP.yellow, o = {}) {
  let s = `<rect y="-400" width="${W}" height="${H + 400}" fill="${col}"/><g id="${id}-burst" opacity=".28">` +
    [...Array(24)].map((_, i) => { const a = i / 24 * Math.PI * 2, b = a + .07; return `<path d="M540,900 L${540 + Math.cos(a) * 1500},${900 + Math.sin(a) * 1500} L${540 + Math.cos(b) * 1500},${900 + Math.sin(b) * 1500} Z" fill="#fff"/>`; }).join('') + `</g>`;
  s += `<rect y="1190" width="${W}" height="${H - 1190}" fill="${o.floor || '#D9D4CC'}"/><path d="M0,1190 H${W}" stroke="${OL}" stroke-width="6"/>`;
  if (!o.noShadow) s += `<ellipse cx="${o.sx || 540}" cy="1196" rx="${o.sw || 300}" ry="34" fill="#1F3FD1"/>`;
  if (!o.noEdge) s += `<rect width="${W}" height="36" fill="#141110"/>` + [...Array(28)].map((_, i) => `<path d="M${i * 40},36 l20,-20 l20,20 Z" fill="#fff"/>`).join('');
  return s;
}
function popUpd(id, t) { tf($(id + '-burst'), 540, 900, 1, t * 6, 0, 0); }
// lehengaGaliBG(id): a narrow lehenga market lane: shop fronts on both sides with bright lehengas hanging on rods,
// colourful bunting across, round shop boards, a paved lane narrowing to a sunny end; `${id}-bunt` sways.
function lehengaGaliBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#FCE9C8"/><path d="M380,400 H700 V1000 H380 Z" fill="#FFF6DE"/><circle cx="540" cy="560" r="120" fill="#FFE29A" opacity=".8"/>`;
  s += `<path d="M0,1000 L380,1000 L700,1000 L${W},1000 L${W},${H} L0,${H} Z" fill="#D8C7AE"/><path d="M380,1000 L0,${H} M700,1000 L${W},${H} M540,1000 V${H}" stroke="#C4B08F" stroke-width="5"/>` +
    [1080, 1200, 1360, 1560].map(y => `<path d="M0,${y} H${W}" stroke="#C4B08F" stroke-width="4"/>`).join('');
  const cols = [['#E23D5A', '#B82540'], ['#F06AA4', '#D24E88'], ['#2E9E6A', '#1F7A4D'], ['#F2A93B', '#C9821E'], ['#7A4FA0', '#5D3A7E'], ['#1FA3A0', '#16807D'], ['#D9363E', '#A82028']];
  [-1, 1].forEach(sd => {
    const x0 = sd < 0 ? 0 : W, xi = sd < 0 ? 380 : 700;
    s += `<path d="M${x0},120 L${xi},400 L${xi},1000 L${x0},1180 Z" fill="${sd < 0 ? '#E9B55A' : '#E08A5E'}" stroke="${OL}" stroke-width="${OW}"/>`;
    s += `<path d="M${x0},230 L${xi},460" stroke="${OL}" stroke-width="10"/>`;
    [0, 1, 2, 3].forEach(i => { const f = .12 + i * .21, x = x0 + (xi - x0) * f, y = 230 + (460 - 230) * f, sc = 1 - f * .55, c = cols[(i + (sd > 0 ? 3 : 0)) % cols.length];
      s += `<g transform="translate(${x},${y + 40 * sc}) scale(${(sc * .62).toFixed(2)})">${lehengaHangerSVG('', { c: c[0], d: c[1], b: C.gold }, 1)}</g>`; });
    s += `<g transform="translate(${x0 + (xi - x0) * .5},${sd < 0 ? 640 : 620})"><circle r="56" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.red}">${sd < 0 ? 'SALE' : 'NEW'}</text></g>`;
  });
  s += `<g id="${id}-bunt">` + [300, 360].map((y, j) => `<path d="M0,${y} Q540,${y + 90} ${W},${y}" fill="none" stroke="${OL}" stroke-width="3"/>` +
    [...Array(14)].map((_, i) => { const x = 40 + i * 76, yy = y + 90 * (1 - Math.pow((x - 540) / 540, 2)) * .98; return `<path d="M${x - 22},${yy} L${x + 22},${yy} L${x},${yy + 40} Z" fill="${['#E23D5A', '#F9D976', '#1FA3A0', '#F06AA4', '#2E9E6A'][(i + j) % 5]}" stroke="${OL}" stroke-width="2"/>`; }).join('')).join('') + `</g>`;
  return s;
}
function lehengaGaliUpd(id, t) { tf($(id + '-bunt'), 0, Math.sin(t * 2) * 4, 1); }
// cubbyShopBG(id): a lehenga shop from inside: a warm yellow wall of wooden cubbies stacked with folded lehengas in
// bright colours, a shop board on top (o.sign; false hides it), hanging tube lights, and a long wooden counter front from y 1060.
function cubbyShopBG(id, o = {}) {
  const cols = ['#E23D5A', '#F06AA4', '#2E9E6A', '#F2A93B', '#7A4FA0', '#1FA3A0', '#D9363E', '#F9D976', '#3E64A8'];
  let s = `<rect width="${W}" height="${H}" fill="#F7D37C"/><rect x="40" y="300" width="1000" height="720" rx="10" fill="#9A6234" stroke="${OL}" stroke-width="${OW}"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const x = 60 + c * 196, y = 320 + r * 172;
    s += `<rect x="${x}" y="${y}" width="180" height="156" rx="6" fill="#6E4223" stroke="${OL}" stroke-width="4"/>`;
    for (let k = 0; k < 3; k++) { const col = cols[(r * 5 + c + k * 2) % cols.length]; s += `<rect x="${x + 16}" y="${y + 104 - k * 40}" width="148" height="38" rx="8" fill="${col}" stroke="${OL}" stroke-width="3"/><path d="M${x + 22},${y + 116 - k * 40} H${x + 158}" stroke="${C.gold}" stroke-width="4"/>`; }
  }
  if (o.sign !== false) s += `<g transform="translate(540,215)"><rect x="-330" y="-60" width="660" height="120" rx="16" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="#FFF2DF">${o.sign || 'LEHENGA HOUSE'}</text></g>`;
  s += [240, 840].map(x => `<rect x="${x - 80}" y="70" width="160" height="18" rx="9" fill="#fff" stroke="${OL}" stroke-width="3"/>`).join('');
  return s;
}
// woodCounterSVG(y): a chunky wooden shop counter across the frame from y down (front panel with two inset boxes)
function woodCounterSVG(y = 1060) {
  return `<rect x="-20" y="${y}" width="${W + 40}" height="${H - y}" fill="#B9773E" stroke="${OL}" stroke-width="${OW}"/><rect x="-20" y="${y - 22}" width="${W + 40}" height="30" fill="#D9934E" stroke="${OL}" stroke-width="${OW}"/>` +
    [60, 580].map(x => `<rect x="${x}" y="${y + 50}" width="440" height="200" rx="10" fill="none" stroke="#7E4A22" stroke-width="7"/>`).join('');
}
// flipTagSVG(id, a, b): a big swinging price tag on a string; tagFlip(id, k) flips it from text a to text b (k 0…1)
function flipTagSVG(id, a, b) {
  const face = (txt, col, k) => `<g id="${id}-${k}"><path d="M-130,-80 L90,-80 L150,0 L90,80 L-130,80 Z" fill="#fff" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><circle cx="92" cy="0" r="12" fill="${POP.yellow}" stroke="${OL}" stroke-width="4"/><text x="-26" y="22" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="${col}">${txt}</text></g>`;
  return `<g id="${id}"><path d="M104,0 Q180,-120 120,-260" fill="none" stroke="${OL}" stroke-width="4"/>${face(a, '#141110', 'a')}${face(b, C.red, 'b')}</g>`;
}
function tagFlip(id, k) { const e = clamp(k); tf($(id + '-a'), 0, 0, 1, 0, 0, 0, Math.max(.01, 1 - e * 2)); op($(id + '-a'), e < .5 ? 1 : 0); tf($(id + '-b'), 0, 0, 1, 0, 0, 0, Math.max(.01, e * 2 - 1)); op($(id + '-b'), e >= .5 ? 1 : 0); }
// comicCaptionUpd(el, t, o): shows the caption chunk being spoken in a comic box (yellow / pink / blue in turn,
// thick outline, hard dark shadow) with an optional small black speaker tag: o.tags = { c5: 'Raju', … },
// o.colors = { c3: 'pink', … }. Words in *stars* are drawn red. Use with noCap: true.
function comicCaptionUpd(el, t, o = {}) {
  if (!el) return -1; let i = -1;
  for (let k = 0; k < STARTS.length; k++) if (t >= STARTS[k]) i = k;
  if (i < 0 || (o.until && t > o.until)) { el.innerHTML = ''; return -1; }
  const id = CHUNKS[i][0], pal = { yellow: '#F9E15C', pink: '#F9B8D0', blue: '#9FD3F7' };
  const col = pal[(o.colors && o.colors[id]) || ['yellow', 'pink', 'blue'][i % 3]], tag = o.tags && o.tags[id];
  const k = clamp((t - STARTS[i]) / .22), sc = .6 + .4 * E.back(k);
  const txt = CHUNKS[i][1].replace(/\*([^*]+)\*/g, `<span style="color:#C8102E">$1</span>`);
  el.innerHTML = `<div style="display:inline-block;transform:scale(${sc.toFixed(3)}) rotate(${i % 2 ? 1.5 : -1.5}deg);transform-origin:50% 100%">` +
    (tag ? `<div style="display:inline-block;background:#141110;color:#fff;font:800 30px Inter;padding:4px 16px;border-radius:8px;margin-bottom:8px">${tag}</div><br>` : '') +
    `<div style="display:inline-block;background:${col};border:5px solid #141110;box-shadow:10px 10px 0 #141110;border-radius:10px;padding:16px 30px;font:900 56px/1.18 Inter;color:#141110;max-width:880px">${txt}</div></div>`;
  return i;
}

// ===== Do behnein ek lehenga (2026-12-19) =====
// dayPlanSVG(id, day, rows, w): a desk-calendar page for one day: a red band with the day, then rows of events
// (`${id}-r0..`, hidden; pop them in) — e.g. two weddings on the same day. Centred on (0,0).
function dayPlanSVG(id, day = 'SATURDAY', rows = [], w = 620) {
  const h = 200 + rows.length * 110;
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M${-w / 2},${-h / 2 + 26} Q${-w / 2},${-h / 2} ${-w / 2 + 26},${-h / 2} H${w / 2 - 26} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 26} V${-h / 2 + 120} H${-w / 2} Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<text y="${-h / 2 + 80}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="#fff">📅 ${day}</text>`;
  rows.forEach((r, i) => { const y = -h / 2 + 190 + i * 110;
    s += `<g id="${id}-r${i}" opacity="0"><rect x="${-w / 2 + 30}" y="${y - 40}" width="${w - 60}" height="80" rx="40" fill="#FFF3D6" stroke="${OL}" stroke-width="4"/>` +
      `<text x="0" y="${y + 13}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">${r}</text></g>`; });
  return s;
}

// ===== Insta no repeat (2026-12-19) =====
// ringLightSVG(sc): a creator's ring light on a tall stand with a phone clipped in the middle; base at (0,0)
function ringLightSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,0 V-640 M-90,0 L0,-160 L90,0" stroke="#3A3A3A" stroke-width="10" stroke-linecap="round" fill="none"/>` +
    `<circle cx="0" cy="-780" r="150" fill="none" stroke="#FFF8D8" stroke-width="44"/><circle cx="0" cy="-780" r="150" fill="none" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="0" cy="-780" r="172" fill="none" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-780" r="128" fill="none" stroke="${OL}" stroke-width="4"/>` +
    `<rect x="-34" y="-840" width="68" height="120" rx="12" fill="#22262B" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-820" r="8" fill="#5A6470"/></g>`;
}
// outfitGridSVG(id, looks, cols, tile): a photo-app profile grid of outfit tiles (looks: [{c, d}]), centred on (0,0);
// tile `${id}-t${i}` (hidden; pop in) and a red "RETIRED" stamp over it `${id}-x${i}` (hidden).
function outfitGridSVG(id, looks, cols = 3, tile = 150) {
  const g = 8, rows = Math.ceil(looks.length / cols), w = cols * tile + (cols - 1) * g, h = rows * tile + (rows - 1) * g;
  return looks.map((L, i) => { const x = -w / 2 + (i % cols) * (tile + g) + tile / 2, y = -h / 2 + Math.floor(i / cols) * (tile + g) + tile / 2;
    return `<g transform="translate(${x},${y})"><g id="${id}-t${i}" opacity="0">${outfitTile(L.c, L.d, tile)}</g>` +
      `<g id="${id}-x${i}" opacity="0" transform="rotate(-18)"><rect x="${-tile * .46}" y="-20" width="${tile * .92}" height="40" rx="6" fill="none" stroke="${C.red}" stroke-width="5"/>` +
      `<text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${tile * .17}" fill="${C.red}">RETIRED</text></g></g>`; }).join('');
}

// ===== Roka sherwani (2026-12-19) =====
// oldBlazerSVG(sc): a tired old blazer on a hanger (hook at (0,0)), faded with a patch on the elbow
function oldBlazerSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,0 v14 M-44,40 L0,14 L44,40" fill="none" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-48,40 L-84,74 L-76,250 L-50,250 L-52,96 L-48,270 H48 L52,96 L50,250 L76,250 L84,74 L48,40 L0,130 Z" fill="#7D7A72" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-48,40 L0,130 L48,40" fill="none" stroke="#5E5B55" stroke-width="6"/><circle cx="0" cy="170" r="7" fill="#4A4743"/><circle cx="0" cy="205" r="7" fill="#4A4743"/>` +
    `<rect x="-80" y="190" width="24" height="30" rx="5" fill="#9C8F78" stroke="${OL}" stroke-width="3"/></g>`;
}
// mothSVG(): a small grey moth, centred on (0,0) — flap it with tf(…, rotate) or scaleX
function mothSVG() {
  return `<path d="M0,0 Q-30,-28 -40,-6 Q-30,14 0,4 Q30,14 40,-6 Q30,-28 0,0 Z" fill="#B9B2A6" stroke="${OL}" stroke-width="3"/><ellipse rx="5" ry="14" fill="#6E675D"/>`;
}
// rokaTableSVG(w): a low table with a red cloth, a mithai box, a coconut with a red thread and a small thali; top at (0,0)
function rokaTableSVG(w = 520) {
  return `<rect x="${-w / 2}" y="0" width="${w}" height="26" rx="6" fill="#8A5A34" stroke="${OL}" stroke-width="${OW}"/><path d="M${-w / 2 + 20},26 v130 M${w / 2 - 20},26 v130" stroke="${OL}" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M${-w / 2 - 6},-4 H${w / 2 + 6} V60 Q0,90 ${-w / 2 - 6},60 Z" fill="#C0262D" stroke="${OL}" stroke-width="4"/><path d="M${-w / 2},48 Q0,78 ${w / 2},48" fill="none" stroke="${C.gold}" stroke-width="5"/>` +
    `<g transform="translate(${-w * .28},-4)"><rect x="-70" y="-60" width="140" height="60" rx="8" fill="#F2C14E" stroke="${OL}" stroke-width="4"/><path d="M-70,-40 H70" stroke="#C0262D" stroke-width="6"/>` +
    [-40, 0, 40].map(x => `<circle cx="${x}" cy="-70" r="15" fill="#F7E7B4" stroke="${OL}" stroke-width="3"/>`).join('') + `</g>` +
    `<g transform="translate(${w * .02},-4)"><ellipse cy="-36" rx="38" ry="40" fill="#7A4E2D" stroke="${OL}" stroke-width="4"/><path d="M-36,-40 Q0,-26 36,-40" fill="none" stroke="#C0262D" stroke-width="5"/><path d="M-8,-74 q8,-20 16,0" fill="#5B8A3A" stroke="${OL}" stroke-width="3"/></g>` +
    `<g transform="translate(${w * .3},-6)"><ellipse rx="70" ry="16" fill="#D9A52E" stroke="${OL}" stroke-width="4"/><circle cx="-24" cy="-8" r="8" fill="#C0262D"/><circle cx="10" cy="-8" r="10" fill="#F2C14E" stroke="${OL}" stroke-width="2"/><path d="M34,-10 q4,-16 8,0" fill="#F27A2C"/></g>`;
}

// ===== Kharida nahi, Rent kiya (2026-12-18): a "3D feel" try-on in a bedroom mirror =====
// mirrorRoomBG(id): a bright bedroom drawn in perspective: back wall with a window and soft light rays, a door, a
// cream bed with cushions on the left, a plant, a marble floor with perspective lines from y 1010, a round rug, and a
// tall arched gold-framed standing mirror on the right (glass x 690-950, y 330-1240). The reflection goes in
// `${id}-refl` (clipped to the glass); `${id}-glint` is a light streak that can slide across the glass.
function mirrorRoomBG(id) {
  let s = `<defs><linearGradient id="${id}-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6EDE2"/><stop offset="1" stop-color="#EADBC8"/></linearGradient>` +
    `<linearGradient id="${id}-flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9E1D6"/><stop offset="1" stop-color="#D3C6B4"/></linearGradient>` +
    `<radialGradient id="${id}-sun" cx=".25" cy=".25" r=".8"><stop offset="0" stop-color="#FFF6DC" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6DC" stop-opacity="0"/></radialGradient>` +
    `<clipPath id="${id}-glass"><path d="M690,1240 V470 Q690,330 820,330 Q950,330 950,470 V1240 Z"/></clipPath></defs>`;
  s += `<rect width="${W}" height="${H}" fill="url(#${id}-wall)"/><rect y="1010" width="${W}" height="${H - 1010}" fill="url(#${id}-flr)"/>`;
  // floor perspective lines toward a vanishing point at (540, 640)
  for (let i = -6; i <= 6; i++) s += `<path d="M${540 + i * 90},1010 L${540 + i * 520},${H}" stroke="#C9BBA8" stroke-width="3"/>`;
  [1080, 1180, 1320, 1520, 1780].forEach(y => s += `<path d="M0,${y} H${W}" stroke="#C9BBA8" stroke-width="3"/>`);
  s += `<path d="M0,1010 H${W}" stroke="#BFAE98" stroke-width="6"/><rect y="990" width="${W}" height="22" fill="#FBF6EE" stroke="#BFAE98" stroke-width="3"/>`;
  // window with light rays
  s += `<rect x="60" y="250" width="300" height="420" rx="10" fill="#DDEFF7" stroke="#B9A98F" stroke-width="10"/><path d="M210,250 V670 M60,460 H360" stroke="#B9A98F" stroke-width="8"/>` +
    `<path d="M60,250 Q120,380 80,670 L60,670 Z M360,250 Q300,380 340,670 L360,670 Z" fill="#F3D9C4"/>` +
    `<g id="${id}-rays" opacity=".45"><path d="M120,670 L360,1400 L620,1400 L340,670 Z" fill="url(#${id}-sun)"/></g>`;
  // door (back right, behind the mirror)
  s += `<rect x="520" y="420" width="190" height="590" fill="#8A5A3A" stroke="#5E3B24" stroke-width="6"/><circle cx="690" cy="720" r="9" fill="${C.gold}"/>`;
  // bed (left, in perspective) with cushions and a throw
  s += `<path d="M-40,780 H330 L390,860 V1060 H-40 Z" fill="#F7F4EF" stroke="#BFB2A0" stroke-width="5"/><path d="M-40,700 H300 V790 H-40 Z" fill="#E4D8C8" stroke="#BFB2A0" stroke-width="5"/>` +
    `<rect x="20" y="730" width="120" height="80" rx="24" fill="#FFFFFF" stroke="#CFC3B2" stroke-width="4"/><rect x="150" y="730" width="120" height="80" rx="24" fill="#F2D8DE" stroke="#CFC3B2" stroke-width="4"/>` +
    `<path d="M-40,900 H360 L390,960 H-40 Z" fill="#C9A6B0" opacity=".8"/><path d="M-40,1060 H390 V1090 H-40 Z" fill="#A9896C"/>`;
  // plant
  s += `<g transform="translate(470,1010)"><path d="M-40,0 L-30,-90 H30 L40,0 Z" fill="#E7DED2" stroke="#BFB2A0" stroke-width="4"/>` +
    [[-60, -230], [-10, -270], [50, -220], [-80, -160], [70, -150]].map(([x, y]) => `<path d="M0,-90 Q${x * .4},${(y - 90) / 2} ${x},${y}" stroke="#4E8B5A" stroke-width="7" fill="none"/><ellipse cx="${x}" cy="${y}" rx="26" ry="12" transform="rotate(${x / 2} ${x} ${y})" fill="#62A36E"/>`).join('') + `</g>`;
  // rug
  s += `<ellipse cx="460" cy="1330" rx="430" ry="120" fill="#B8A9C9" opacity=".55"/><ellipse cx="460" cy="1330" rx="380" ry="96" fill="none" stroke="#F4EEF8" stroke-width="6" stroke-dasharray="10 12" opacity=".8"/>`;
  // the mirror: soft shadow, glass (with the reflection), glint, ornate gold frame, feet
  s += `<ellipse cx="830" cy="1262" rx="190" ry="26" fill="#3B2418" opacity=".18"/>` +
    `<path d="M690,1240 V470 Q690,330 820,330 Q950,330 950,470 V1240 Z" fill="#D9E6EA"/>` +
    `<g clip-path="url(#${id}-glass)"><rect x="690" y="330" width="260" height="910" fill="#E6DCCF"/><rect x="690" y="980" width="260" height="260" fill="#D8CCBC"/><g id="${id}-refl"></g>` +
    `<g id="${id}-glint"><path d="M700,330 L760,330 L700,1240 L640,1240 Z" fill="#fff" opacity=".35"/></g><rect x="690" y="330" width="260" height="910" fill="#BFD6DD" opacity=".18"/></g>` +
    `<path d="M690,1240 V470 Q690,330 820,330 Q950,330 950,470 V1240 Z" fill="none" stroke="#B8862E" stroke-width="30"/><path d="M690,1240 V470 Q690,330 820,330 Q950,330 950,470 V1240 Z" fill="none" stroke="${C.gold}" stroke-width="14" stroke-dasharray="18 8"/>` +
    `<path d="M690,1240 V470 Q690,330 820,330 Q950,330 950,470 V1240" fill="none" stroke="${OL}" stroke-width="5" transform="translate(0,0)"/>` +
    `<circle cx="820" cy="318" r="24" fill="${C.gold}" stroke="#B8862E" stroke-width="6"/><rect x="670" y="1236" width="300" height="30" rx="10" fill="#B8862E" stroke="${OL}" stroke-width="4"/>`;
  return s;
}
function mirrorRoomUpd(id, t) { tf($(id + '-glint'), ((t * 60) % 520) - 60, 0, 1); op($(id + '-rays'), .35 + .12 * Math.sin(t * 1.3)); }
// backView(id, cover, hair): adds (once) a back-of-head overlay to a person: `${id}-bkc` covers the face with hair
// (the back of the head) and `${id}-bkh` lets long open hair fall over the back to the waist. backSet(id, face, back)
// shows them: face = 1 hides the face (pure back view), back = 1 shows the hair down the back (also for a look over
// the shoulder, with face = 0). Use with a turn: tf the figure's group with scaleX = cos(angle).
function backView(id, hair = '#2A1A14') {
  if (!$(id + '-head') || $(id + '-bk')) return;
  $(id + '-head').insertAdjacentHTML('beforeend', `<g id="${id}-bk"><g id="${id}-bkh"><path d="M-92,-420 Q-118,-260 -84,-90 Q0,-60 84,-90 Q118,-260 92,-420 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M-40,-300 Q-50,-200 -36,-110 M10,-300 Q14,-200 6,-100 M50,-300 Q60,-200 44,-110" stroke="#ffffff22" stroke-width="6" fill="none"/></g>` +
    `<g id="${id}-bkl" opacity="0"><path d="M-88,-292 Q-112,-200 -84,-90 Q0,-60 84,-90 Q112,-200 88,-292 Q0,-270 -88,-292 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}"/></g>` +
    `<g id="${id}-bkc"><ellipse cx="0" cy="-400" rx="98" ry="104" fill="${hair}" stroke="${OL}" stroke-width="${OW}"/><path d="M-60,-470 Q0,-500 60,-470" stroke="#ffffff30" stroke-width="10" fill="none"/></g></g>`);
}
// low = 1 shows only the hair below the chin (for a look back over the shoulder: face visible, hair down the back)
function backSet(id, face, back, low = 0) { op($(id + '-bkc'), face); op($(id + '-bkh'), back); op($(id + '-bkl'), low); }
// pricePopHTML(tOld, tNew, oldP, newP, x, top): a big price reveal centred on x: the old price drops in at tOld and
// is struck through just before tNew, then the new price stamps in below with a gold glow at tNew (for prices a
// character says about her own outfit, or real app prices)
function pricePopHTML(tOld, tNew, oldP, newP, x = 540, top = 430, out = null) {
  // pass times as numbers (seconds), e.g. T('c5').toFixed(2); positions are centred on x (pop-ins centre on left)
  const o = out ? ` data-out="${out}"` : '', ts = (+tNew - .35).toFixed(2);
  const old = (st, a, b) => `<div style="position:absolute;left:${x}px;width:800px;top:${top}px;text-align:center" data-t="${a}" data-out="${b}" data-k="${st ? 'pop' : 'drop'}"><span style="font:900 84px Inter;color:#fff;-webkit-text-stroke:3px #2b0001;text-shadow:6px 6px 0 #2b0001${st ? ';text-decoration:line-through;text-decoration-color:#E21B23;text-decoration-thickness:14px' : ''}">${oldP}</span></div>`;
  return old(false, tOld, ts) + old(true, ts, out || 9999) +
    `<div style="position:absolute;left:${x}px;width:800px;top:${top + 110}px;text-align:center" data-t="${tNew}"${o} data-k="pop"><span style="display:inline-block;font:900 132px Inter;color:${C.gold};-webkit-text-stroke:5px #2b0001;text-shadow:8px 8px 0 #890304, 0 0 40px #F8D36A">${newP}</span></div>`;
}

// ===== Husband shopping bags (2026-12-20) =====
// statementScreen(id): a bank-style phone screen (no bank name): a credit card, "Statement" and four dim rows; `${id}-q`
// (hidden) is a big red "?" over the rows; `${id}-scan` a highlight bar to slide down the rows (set its y). Screen 528 x 968.
function statementScreen(id) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#F4F6FA"/><rect x="-264" y="-484" width="528" height="110" rx="42" fill="#2B3A67"/>` +
    `<text x="0" y="-412" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">Credit Card</text>` +
    `<g transform="translate(0,-230)"><rect x="-210" y="-120" width="420" height="250" rx="26" fill="#3C4E86" stroke="${OL}" stroke-width="4"/><rect x="-170" y="-60" width="70" height="52" rx="10" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>` +
    `<text x="-170" y="60" font-family="Inter" font-weight="800" font-size="30" fill="#DDE4F6" letter-spacing="4">•••• •••• ••••</text><circle cx="140" cy="80" r="26" fill="#E8642C" opacity=".9"/><circle cx="172" cy="80" r="26" fill="${C.gold}" opacity=".85"/></g>` +
    `<text x="-220" y="-40" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Statement</text>` +
    `<rect id="${id}-scan" x="-240" y="0" width="480" height="84" rx="18" fill="#FFE7A8"/>`;
  ['🛍️', '🛍️', '🛍️', '🛍️'].forEach((e, i) => { const y = 0 + i * 96;
    s += `<g><rect x="-230" y="${y + 4}" width="460" height="76" rx="18" fill="#fff" stroke="#D6DCE8" stroke-width="3"/><text x="-206" y="${y + 56}" font-size="36">${e}</text>` +
      `<rect x="-140" y="${y + 26}" width="200" height="16" rx="8" fill="#C9D0DE"/><rect x="-140" y="${y + 50}" width="130" height="12" rx="6" fill="#E1E5EE"/><rect x="120" y="${y + 30}" width="90" height="22" rx="11" fill="#C9D0DE"/></g>`; });
  return s + `<g id="${id}-q" opacity="0"><circle cx="0" cy="190" r="110" fill="${C.red}" stroke="${OL}" stroke-width="6"/><text x="0" y="232" text-anchor="middle" font-family="Inter" font-weight="900" font-size="140" fill="#fff">?</text></g>`;
}
// returnsScreen(id, looks, names): app list of your own outfits, each card `${id}-r${i}` with "Rent ✓" and a
// "Wapas aaya ✓" chip `${id}-w${i}` (both hidden; show them in turn). Mystery header with `${id}-real` to flip in.
function returnsScreen(id, looks, names) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<text x="-220" y="-326" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">Mere outfits 👗</text>`;
  looks.forEach((lk, i) => { const y = -270 + i * 250;
    s += `<g id="${id}-r${i}" opacity="0"><rect x="-230" y="${y}" width="460" height="224" rx="22" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-214" y="${y + 14}" width="140" height="196" rx="14" fill="#F7E3D3"/>` +
      `<g transform="translate(-144,${y + 40})">${lk.bandh ? bandhgalaHangerSVG(lk.c, lk.d, .42) : lk.old ? oldSherwaniSVG(lk.c, lk.d, .3) : lk.sherwani ? sherwaniHangerSVG('', lk.c, lk.d, .28) : lk.kurta ? kurtaHangerSVG(lk.c, .42, lk.d) : lk.saree ? sareeHangerSVG(lk.c, lk.d, lk.b, .4) : lehengaHangerSVG('', lk, .3)}</g><text x="-56" y="${y + 60}" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">${names[i]}</text>` +
      `<g transform="translate(10,${y + 112})"><rect x="-66" y="-26" width="132" height="52" rx="26" fill="${C.emerald}"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="#fff">Rent ✓</text></g>` +
      `<g id="${id}-w${i}" opacity="0" transform="translate(70,${y + 176})"><rect x="-136" y="-26" width="272" height="52" rx="26" fill="#FFE7A8" stroke="${OL}" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="${C.text}">↩️ Wapas aaya ✓</text></g></g>`; });
  return s;
}
// bagPileSVG(cols): a heap of shopping bags by the door, base on (0,0)
function bagPileSVG(cols = [C.pink, '#4F86C6', C.marigold, C.emerald, '#7A4FA0']) {
  const at = [[-120, 0, -8], [10, 0, 4], [130, 0, 10], [-60, -120, -4], [70, -110, 8]];
  return cols.slice(0, 5).map((c, i) => `<g transform="translate(${at[i][0]},${at[i][1]}) rotate(${at[i][2]})">${shopBagSVG(c, '🛍️', .72)}</g>`).join('');
}

// ===== Mummy ka lehenga shaadi mein (2026-12-20) =====
// voiceNoteSVG(id, w): a chat-style voice note bubble centred on (0,0): play button, 18 wave bars `${id}-b${i}`, a time
// label and a small face sticker slot `${id}-av` (fill it yourself). voiceNotePlay(id, t, t0, t1) animates the bars
// and a play head while it plays (t0…t1).
function voiceNoteSVG(id, w = 620) {
  let s = `<g id="${id}"><rect x="${-w / 2 + 6}" y="-56" width="${w}" height="120" rx="60" fill="${OL}" opacity=".18"/>` +
    `<rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="60" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
    `<circle cx="${-w / 2 + 64}" cy="0" r="38" fill="${C.tealDark}"/><path d="M${-w / 2 + 54},-18 L${-w / 2 + 82},0 L${-w / 2 + 54},18 Z" fill="#fff"/>`;
  const x0 = -w / 2 + 128, gap = (w - 250) / 18;
  for (let i = 0; i < 18; i++) s += `<rect id="${id}-b${i}" x="${(x0 + i * gap).toFixed(1)}" y="-10" width="${(gap * .55).toFixed(1)}" height="20" rx="4" fill="#9FB7B1"/>`;
  s += `<circle id="${id}-ph" cx="${x0}" cy="0" r="10" fill="${C.tealDark}"/><text x="${w / 2 - 40}" y="40" text-anchor="end" font-family="Inter" font-weight="700" font-size="22" fill="#7A746C">0:06</text>` +
    `<g id="${id}-av" transform="translate(${w / 2 - 64},-8)"></g></g>`;
  return s;
}
function voiceNotePlay(id, t, t0, t1) {
  const w = 620, x0 = -w / 2 + 128, gap = (w - 250) / 18, k = clamp((t - t0) / (t1 - t0));
  for (let i = 0; i < 18; i++) {
    const el = $(`${id}-b${i}`); if (!el) continue;
    const h = 16 + Math.abs(Math.sin(i * 1.7 + 1)) * 44 * (t > t0 && t < t1 ? (.55 + .45 * Math.abs(Math.sin(t * 9 + i))) : .7);
    el.setAttribute('y', (-h / 2).toFixed(1)); el.setAttribute('height', h.toFixed(1)); el.setAttribute('fill', i / 18 < k ? C.tealDark : '#9FB7B1');
  }
  const ph = $(`${id}-ph`); if (ph) ph.setAttribute('cx', (x0 + k * gap * 17.5).toFixed(1));
}

// ===== Padosan aunty roz shaadi (2026-12-20) =====
// societyCorridorBG(id, o): a housing-society corridor seen from the front: two flat doors side by side (roomDoorSVG,
// ids `${id}-dA` left at x 90 and `${id}-dB` right at x 730, open them with doorOpen), a nameplate over each
// (o.names = ['Shah', 'Kokila']), a marigold toran on each door, a window to the sky between them, a shoe rack and a
// plant, a tiled floor at FLOOR. o.night dims the sky.
function societyCorridorBG(id, o = {}) {
  const names = o.names || ['Shah', 'Patel'];
  let s = wallSVG('#EFE3CF', '#E2D2B8') + floorSVG('#B9A58A');
  for (let c = 0; c < 10; c++) s += `<path d="M${c * 120},${FLOOR + 40} L${c * 120 - 60},${H}" stroke="#A8957A" stroke-width="3"/>`;
  s += `<g transform="translate(540,470)"><rect x="-110" y="-120" width="220" height="240" rx="10" fill="${o.night ? '#2B3A67' : '#BFE3F2'}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M0,-120 V120 M-110,0 H110" stroke="${OL}" stroke-width="6"/><circle cx="50" cy="-60" r="${o.night ? 22 : 30}" fill="${o.night ? '#F2E3B0' : '#FFE08A'}"/></g>`;
  [[90, 'dA', names[0]], [730, 'dB', names[1]]].forEach(([x, k, nm]) => {
    s += roomDoorSVG(`${id}-${k}`, x, FLOOR, 260, 620) +
      `<g transform="translate(${x + 130},${FLOOR - 680})"><rect x="-90" y="-26" width="180" height="52" rx="10" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${nm}</text></g>` +
      `<g transform="translate(${x - 14},${FLOOR - 634})">` + [...Array(9)].map((_, i) => `<circle cx="${i * 36}" cy="${8 + Math.sin(i * 1.3) * 4}" r="14" fill="${i % 2 ? C.marigold : '#F27A2C'}" stroke="${OL}" stroke-width="2"/>`).join('') + `</g>`;
  });
  s += `<g transform="translate(480,${FLOOR + 20})"><rect x="-70" y="-90" width="140" height="90" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="4"/><path d="M-70,-45 H70" stroke="${OL}" stroke-width="3"/>` +
    `<ellipse cx="-30" cy="-60" rx="24" ry="10" fill="#7A4E2D"/><ellipse cx="25" cy="-14" rx="24" ry="10" fill="#C0262D"/></g>` +
    `<g transform="translate(640,${FLOOR + 20})"><path d="M-36,0 L-28,-70 H28 L36,0 Z" fill="#C46A3B" stroke="${OL}" stroke-width="4"/>` +
    [-40, -10, 20, 45].map(a => `<path d="M0,-70 Q${a},-150 ${a * 1.6},-200" fill="none" stroke="#3E8E5E" stroke-width="12" stroke-linecap="round"/>`).join('') + `</g>`;
  return s;
}

// ===== Family matching haldi (2026-12-20) =====
// haldiSplashSVG(sc, col): a yellow haldi splash blob centred on (0,0) — pop it in with popIn
function haldiSplashSVG(sc = 1, col = '#F6C64A') {
  return `<g transform="scale(${sc})"><path d="M0,-60 Q30,-70 34,-38 Q66,-44 56,-10 Q86,6 56,28 Q66,60 30,52 Q14,82 -6,56 Q-36,78 -44,44 Q-80,40 -60,10 Q-86,-14 -54,-28 Q-62,-64 -26,-50 Q-20,-74 0,-60 Z" fill="${col}" opacity=".92"/>` +
    [[70, -60, 10], [-84, -50, 8], [88, 50, 9], [-70, 70, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('') + `</g>`;
}
// matchingRailSVG(n, col, col2): n matching kurtas on hangers in a row (for an almirahSVG's `${id}-inside`, 300 wide)
function matchingRailSVG(n = 8, col = '#F2C94C', col2 = '#D9A92E') {
  return `<path d="M-140,-470 H140" stroke="#C9A24A" stroke-width="8"/>` +
    [...Array(n)].map((_, i) => `<g transform="translate(${-120 + i * (240 / (n - 1))},-470)">${kurtaHangerSVG(i % 2 ? '#FFF8EC' : col, .46, i % 2 ? '#E8DCC8' : col2)}</g>`).join('');
}

// outfitSetScreen(id, look, n, title): app screen listing n same outfits as tiles (2 per row) under one title, each
// tile `${id}-t${i}` (hidden; show them in turn) with "Rent ✓". Mystery header with `${id}-real` to flip in. For kurtas
// pass a look with kurta: true (or sherwani: true), else a lehenga look.
function outfitSetScreen(id, look, n = 8, title = 'Family Haldi Set') {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<text x="-220" y="-326" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${title} (${n}) ✨</text>`;
  for (let i = 0; i < n; i++) { const x = -116 + (i % 2) * 232, y = -230 + (i / 2 | 0) * 172;
    s += `<g id="${id}-t${i}" opacity="0"><rect x="${x - 108}" y="${y - 74}" width="216" height="160" rx="16" fill="#fff" stroke="${OL}" stroke-width="3"/>` +
      `<rect x="${x - 98}" y="${y - 64}" width="90" height="140" rx="10" fill="#FFF3D6"/><g transform="translate(${x - 53},${y - 56})">${look.kurta ? kurtaHangerSVG(i % 2 ? '#FFF8EC' : look.c, .4, i % 2 ? '#E8DCC8' : look.d) : look.sherwani ? sherwaniHangerSVG('', look.c, look.d, .25) : lehengaHangerSVG('', look, .26)}</g>` +
      `<g transform="translate(${x + 48},${y + 34})"><rect x="-50" y="-20" width="100" height="40" rx="20" fill="${C.emerald}"/><text y="8" text-anchor="middle" font-family="Inter" font-weight="900" font-size="20" fill="#fff">Rent ✓</text></g>` +
      `<text x="${x + 2}" y="${y - 24}" font-family="Inter" font-weight="800" font-size="20" fill="${C.text}">${i + 1}/${n}</text></g>`; }
  return s;
}

// ===== Pin Pe Lehenga Dikha (2026-12-19): paper-texture explainer look =====
// paperBG(id, dark): a crumpled paper sheet: beige (or dark smoky grey when dark) with a soft noise texture, a few
// fold lines and a vignette. Fills the frame.
function paperBG(id, dark = false) {
  const base = dark ? '#2B2826' : '#E6D9BF', fold = dark ? '#ffffff10' : '#00000012', hi = dark ? '#ffffff08' : '#ffffff40';
  return `<defs><filter id="${id}-tx" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${dark ? '.006' : '.9'}" numOctaves="${dark ? 3 : 2}" seed="7"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="${dark ? '.55' : '.16'}"/></feComponentTransfer><feComposite operator="in" in2="SourceGraphic"/></filter>` +
    `<radialGradient id="${id}-vg" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${dark ? '.55' : '.22'}"/></radialGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="${base}"/><rect width="${W}" height="${H}" fill="${dark ? '#000' : '#7A6A50'}" filter="url(#${id}-tx)"/>` +
    [[250, 0, 230, H], [720, 0, 760, H], [0, 760, W, 700], [0, 1420, W, 1460]].map(([a, b, c, d]) => `<path d="M${a},${b} L${c},${d}" stroke="${fold}" stroke-width="10"/><path d="M${a + 6},${b} L${c + 6},${d}" stroke="${hi}" stroke-width="3"/>`).join('') +
    `<rect width="${W}" height="${H}" fill="url(#${id}-vg)"/>`;
}
// paperHeadHTML(fig, small, big, t0, dark): the reference-style headline, top-left under the safe zone: a tiny label
// strip ("SMALL … FIG. n" with a thin rule), a small black line and a big red line. The big line is drawn grey and
// fills to red from left to right over ~1.1 s after t0 (paperHeadUpd).
function paperHeadHTML(n, small, big, dark = false) {
  const ink = dark ? '#F2EAD8' : '#141110', grey = dark ? '#6B6460' : '#B8AC97';
  return `<div style="position:absolute;left:56px;top:262px;width:968px;font-family:Inter">` +
    `<div style="display:flex;justify-content:space-between;font:700 18px Inter;letter-spacing:2px;color:${ink};opacity:.6;border-bottom:2px solid ${ink}33;padding-bottom:6px"><span>${small.replace(/…$/, '').slice(0, 26)}</span><span>FIG. ${n}</span></div>` +
    `<div style="font:900 40px/1.1 Inter;letter-spacing:-1px;color:${ink};margin-top:14px">${small}</div>` +
    `<div style="position:relative;font:900 86px/1.02 Inter;letter-spacing:-3px;margin-top:4px"><div style="color:${grey}">${big}</div>` +
    `<div class="ph-fill" style="position:absolute;left:0;top:0;color:#C8102E;clip-path:inset(0 100% 0 0)">${big}</div></div></div>`;
}
function paperHeadUpd(el, t, t0) { const f = el && el.querySelector('.ph-fill'); if (f) f.style.clipPath = `inset(0 ${(100 - 100 * E.out(clamp((t - t0 - .25) / 1.1))).toFixed(1)}% 0 0)`; }
// paperTagHTML(x, y, t0, text, r): a small white paper label with a red dot, slightly rotated (pops in at t0)
function paperTagHTML(x, y, t0, text, r = -3, out = null) {
  return `<div style="position:absolute;left:${x}px;top:${y}px" data-t="${t0}"${out ? ` data-out="${out}"` : ''} data-k="pop"><div style="transform:rotate(${r}deg);background:#FBF7EE;border:2px solid #D9CDB5;box-shadow:3px 4px 0 #0002;padding:8px 18px;font:800 26px Inter;letter-spacing:2px;color:#C8102E;white-space:nowrap">• ${text}</div></div>`;
}
// glossyHeartSVG(id, sc): a shiny red 3D-look heart (gradient body, white highlight), centred on (0,0)
function glossyHeartSVG(id, sc = 1) {
  return `<g id="${id}"><defs><radialGradient id="${id}-g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF6B78"/><stop offset=".55" stop-color="#E0182E"/><stop offset="1" stop-color="#8E0A18"/></radialGradient></defs>` +
    `<g transform="scale(${sc})"><path d="M0,120 C-60,70 -170,10 -170,-70 C-170,-140 -110,-175 -60,-160 C-30,-152 -10,-130 0,-110 C10,-130 30,-152 60,-160 C110,-175 170,-140 170,-70 C170,10 60,70 0,120 Z" fill="url(#${id}-g)"/>` +
    `<path d="M-120,-100 Q-110,-140 -70,-140" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none" opacity=".75"/><ellipse cx="-50" cy="-110" rx="14" ry="9" fill="#fff" opacity=".6"/></g></g>`;
}
// bookmarkSVG(id): a big bookmark outline; bookmarkFill(id, k) fills it red from the bottom (k 0…1)
function bookmarkSVG(id) {
  const p = 'M-110,-160 H110 V170 L0,90 L-110,170 Z';
  return `<g id="${id}"><defs><clipPath id="${id}-c"><path d="${p}"/></clipPath></defs><path d="${p}" fill="#FBF7EE"/><g clip-path="url(#${id}-c)"><rect id="${id}-f" x="-120" y="180" width="240" height="0" fill="#C8102E"/></g><path d="${p}" fill="none" stroke="#141110" stroke-width="12" stroke-linejoin="round"/></g>`;
}
function bookmarkFill(id, k) { const h = 350 * clamp(k); const r = $(id + '-f'); if (r) { r.setAttribute('y', 180 - h); r.setAttribute('height', h); } }
// weddingCardSVG(line1, line2): a cream wedding card with a maroon border, a gold motif and two lines of text
function weddingCardSVG(line1, line2) {
  return `<rect x="-210" y="-140" width="420" height="280" rx="12" fill="#FFF8EA" stroke="${OL}" stroke-width="${OW}"/><rect x="-190" y="-120" width="380" height="240" rx="8" fill="none" stroke="#890304" stroke-width="5"/>` +
    `<path d="M0,-96 q20,20 0,40 q-20,-20 0,-40 Z" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><text y="0" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#890304">${line1}</text>` +
    `<text y="56" text-anchor="middle" font-family="Inter" font-weight="800" font-size="32" fill="#141110">${line2}</text>`;
}
// measureTapeSVG(sc): a yellow measuring tape roll with a strip pulled out to the right
function measureTapeSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M30,10 H190 V40 H30 Z" fill="#F2D23A" stroke="${OL}" stroke-width="4"/>${[...Array(8)].map((_, i) => `<path d="M${50 + i * 18},10 v${i % 2 ? 10 : 16}" stroke="${OL}" stroke-width="3"/>`).join('')}` +
    `<circle r="56" fill="#F2D23A" stroke="${OL}" stroke-width="5"/><circle r="30" fill="#FFF6C8" stroke="${OL}" stroke-width="4"/><circle r="10" fill="${OL}"/></g>`;
}

// ===== Aaj Koi Bina Outfit Nahi Jayega (2026-12-19): mascot comment reel on sunburst backdrops =====
// sunburstBG(id, c1, c2, hill): bright rays from (540, 980) in two shades (`${id}-rays` turns slowly) and a dark
// curved hill from y ~1240 (colour hill). sunburstUpd(id, t) turns the rays.
function sunburstBG(id, c1, c2, hill = '#7A1E32') {
  let s = `<rect width="${W}" height="${H}" fill="${c1}"/><g id="${id}-rays">` + [...Array(18)].map((_, i) => { const a = i / 18 * Math.PI * 2, b = a + Math.PI / 18; return `<path d="M0,0 L${Math.cos(a) * 1700},${Math.sin(a) * 1700} L${Math.cos(b) * 1700},${Math.sin(b) * 1700} Z" fill="${c2}"/>`; }).join('') + `</g>`;
  s += `<radialGradient id="${id}-gl"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><circle cx="540" cy="980" r="520" fill="url(#${id}-gl)"/>`;
  return s + `<path d="M-60,1270 Q540,1150 1140,1270 L1140,${H} L-60,${H} Z" fill="${hill}"/><path d="M-60,1270 Q540,1150 1140,1270" fill="none" stroke="#00000030" stroke-width="10"/>`;
}
function sunburstUpd(id, t) { tf($(id + '-rays'), 540, 980, 1, t * 8); }
// avatarSVG(o): a round face avatar: o.bg circle, o.skin, o.hair, o.girl (longer hair + bindi), o.r radius
function avatarSVG(o = {}) {
  const r = o.r || 46, sk = o.skin || '#E0A882', h = o.hair || '#24160F';
  return `<circle r="${r}" fill="${o.bg || '#F9C93A'}" stroke="#141110" stroke-width="5"/><g transform="scale(${r / 46})">` +
    (o.girl ? `<path d="M-30,-6 Q-34,30 -24,34 L24,34 Q34,30 30,-6 Z" fill="${h}"/>` : '') +
    `<circle cy="2" r="24" fill="${sk}" stroke="#141110" stroke-width="3"/><path d="M-25,-4 Q-22,-30 0,-30 Q22,-30 25,-4 Q10,-16 -25,-4 Z" fill="${h}"/>` +
    `<circle cx="-9" cy="4" r="3.5" fill="#141110"/><circle cx="9" cy="4" r="3.5" fill="#141110"/><path d="M-7,13 Q0,19 7,13" stroke="#141110" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    (o.girl ? `<circle cy="-7" r="2.6" fill="#C8102E"/>` : '') + `</g>`;
}
// commentRowsHTML(rows, x, top, tag, col, t0, gap): a stack of white comment pills [[handle, avatarOpts], ...] that
// pop in one by one (gap s apart) from t0 (seconds), each with a coloured keyword chip (tag, col) on the right
function commentRowsHTML(rows, x, top, tag, col, t0, gap = .45) {
  return rows.map(([h, av], i) => `<div style="position:absolute;left:${x}px;top:${top + i * 96}px" data-t="${(+t0 + i * gap).toFixed(2)}" data-k="pop">` +
    `<div style="display:flex;align-items:center;gap:16px;width:640px;background:#fff;border:5px solid #141110;border-radius:44px;padding:8px 12px 8px 10px;box-shadow:0 6px 0 #0003;font-family:Inter">` +
    `<svg width="62" height="62" viewBox="-50 -50 100 100">${avatarSVG(av)}</svg><span style="flex:1;font:800 32px Inter;color:#141110;text-align:left">${h}</span>` +
    `<span style="background:${col};color:#fff;font:900 28px Inter;padding:8px 24px;border-radius:30px;border:3px solid #141110">${tag}</span></div></div>`).join('');
}
// yellowPillHTML(text, top): the reference-style top pill (yellow, dark outline, bold caps)
function yellowPillHTML(text, top = 300) {
  return `<div style="position:absolute;left:0;width:${W}px;top:${top}px;text-align:center"><span style="display:inline-block;background:#F9C93A;border:5px solid #141110;border-radius:44px;padding:12px 40px;font:900 38px Inter;letter-spacing:.5px;color:#141110;box-shadow:0 7px 0 #00000040">${text}</span></div>`;
}
// devCapHTML(text, top): a dark rounded caption box with a Devanagari line (Arya); *words* are drawn yellow
// attrs: extra attributes for the outer div (e.g. data-t / data-out; timed elements centre on left, so left is 540)
function devCapHTML(text, top = 1300, attrs = '') {
  return `<div style="position:absolute;left:540px;width:960px;top:${top}px;text-align:center" ${attrs}><span style="display:inline-block;max-width:900px;background:#1B1420;border:5px solid #F9C93A;border-radius:26px;padding:18px 34px;font:700 50px/1.3 Arya, serif;color:#fff;box-shadow:0 8px 0 #00000050">${text.replace(/\*([^*]+)\*/g, '<span style="color:#F9C93A">$1</span>')}</span></div>`;
}
// matchCardSVG(av1, av2, label): a dark rounded card with two avatars, a red heart between and a yellow label
function matchCardSVG(av1, av2, label = 'PERFECT MATCH', head = 'NEW MATCH') {
  return `<rect x="-300" y="-170" width="600" height="340" rx="36" fill="#1B1420" stroke="#F9C93A" stroke-width="6"/><text y="-108" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#F2EAD8" letter-spacing="3">${head}</text>` +
    `<g transform="translate(-160,0)">${avatarSVG(Object.assign({ r: 70 }, av1))}</g><g transform="translate(160,0)">${avatarSVG(Object.assign({ r: 70 }, av2))}</g>` +
    `<path transform="translate(0,4) scale(.9)" d="M0,30 C-20,14 -46,0 -46,-22 C-46,-40 -28,-48 -16,-44 C-8,-41 -3,-36 0,-30 C3,-36 8,-41 16,-44 C28,-48 46,-40 46,-22 C46,0 20,14 0,30 Z" fill="#E0182E"/>` +
    `<rect x="-170" y="98" width="340" height="56" rx="28" fill="#F9C93A"/><text y="136" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#141110">${label}</text>`;
}

// ===== 6 Wedding Guest Looks (2026-12-19): illustrated lookbook on cream with lotus flowers =====
// lotusSVG(sc, open): one pink lotus flower (petals in two pinks, a gold centre); lotusCornerSVG(id, flip): a cluster of
// lotuses with long thin stems and buds for a corner (flip = -1 mirrors it); the group `${id}` can be swayed.
function lotusSVG(sc = 1, open = 1) {
  const pet = (r, c, len, wd) => `<path transform="rotate(${r})" d="M0,0 Q${-wd},${-len * .55} 0,${-len} Q${wd},${-len * .55} 0,0 Z" fill="${c}" stroke="#D9668F" stroke-width="2"/>`;
  return `<g transform="scale(${sc})">` + [-62, 62].map(r => pet(r * open, '#F7B7CC', 70, 26)).join('') + [-34, 34].map(r => pet(r * open, '#F49AB8', 82, 28)).join('') + pet(0, '#F7B7CC', 92, 30) +
    `<path d="M-30,-6 Q0,10 30,-6" stroke="#E68AA8" stroke-width="3" fill="none"/><ellipse cy="-14" rx="12" ry="7" fill="#F2C14E"/></g>`;
}
function lotusCornerSVG(id, flip = 1) {
  const stem = (x1, y1, x2, y2) => `<path d="M${x1},${y1} Q${(x1 + x2) / 2 + 30},${(y1 + y2) / 2} ${x2},${y2}" stroke="#7FA05A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const bud = `<path d="M0,0 Q-16,-26 0,-50 Q16,-26 0,0 Z" fill="#F49AB8" stroke="#D9668F" stroke-width="2"/>`;
  return `<g id="${id}" transform="scale(${flip},1)">` + stem(0, 0, 120, -250) + stem(30, 0, 220, -150) + stem(-10, 0, 40, -330) + stem(60, 0, 300, -60) +
    `<g transform="translate(120,-250) rotate(-10)">${lotusSVG(1.1)}</g><g transform="translate(220,-150) rotate(15)">${lotusSVG(.8, .8)}</g>` +
    `<g transform="translate(40,-330) rotate(-6)">${bud}</g><g transform="translate(300,-60) rotate(30) scale(.8)">${bud}</g></g>`;
}
// lookBookBG(id): the cream page with lotus corners (top-left hanging down, bottom-right growing up) and a soft glow
// behind the figure; lookBookUpd(id, t) sways the flowers gently
function lookBookBG(id) {
  return `<rect width="${W}" height="${H}" fill="#FBF1EA"/><radialGradient id="${id}-g"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient><ellipse cx="540" cy="1000" rx="520" ry="700" fill="url(#${id}-g)"/>` +
    `<g transform="translate(-60,330) rotate(12) scale(.8)">${lotusCornerSVG(id + '-tl')}</g>` +
    `<g transform="translate(1110,1920)">${lotusCornerSVG(id + '-br', -1)}</g>`;
}
function lookBookUpd(id, t) { tf($(id + '-tl'), 0, 0, 1, Math.sin(t * 1.3) * 2.5); const br = $(id + '-br'); if (br) br.setAttribute('transform', `scale(-1,1) rotate(${Math.sin(t * 1.1 + 1) * 2.5})`); }
// lookTitleHTML(n, l1, l2, t0, top): "— LOOK 0n —" small label + a two-line maroon title (Inter bold italic) with
// twinkling ✦ sparkles, popping in at t0 (seconds)
function lookTitleHTML(n, l1, l2, t0, top = 250) {
  return `<div style="position:absolute;left:540px;top:${top}px;width:900px;text-align:center" data-t="${(+t0).toFixed(2)}" data-k="drop">` +
    (n ? `<div style="font:600 24px Inter;letter-spacing:6px;color:#B08A55">——  LOOK 0${n}  ——</div>` : '') +
    `<div style="font:italic 700 66px/1.08 Inter;color:#7A0E1E;margin-top:6px"><span style="color:#D6A23A;font-size:40px;vertical-align:middle">✦ </span>${l1}<span style="color:#D6A23A;font-size:40px;vertical-align:middle"> ✦</span><br>${l2}</div></div>`;
}
// rentPillHTML(t0, top, text): the maroon "+ Available on Rent" pill
function rentPillHTML(t0, top = 1640, text = 'Available on Rent') {
  return `<div style="position:absolute;left:540px;top:${top}px" data-t="${(+t0).toFixed(2)}" data-k="pop"><span style="display:inline-block;white-space:nowrap;background:#890304;color:#FFF2DF;font:700 34px Inter;padding:14px 40px;border-radius:40px;box-shadow:0 6px 16px #89030440">✦ ${text}</span></div>`;
}
// archFrameSVG(w, h, fill): a soft arch frame (rounded top) with a thin gold line, for small look cards
function archFrameSVG(w, h, fill = '#FFFFFF') {
  const r = w / 2; return `<path d="M${-r},${h / 2} V${-h / 2 + r} A${r},${r} 0 0 1 ${r},${-h / 2 + r} V${h / 2} Z" fill="${fill}" stroke="#D6B47A" stroke-width="4"/>`;
}

// ===== Didi ne naukri chhod di (2026-12-21) =====
// tripodPhoneSVG(sc): a phone on a small tripod, feet at (0,0), the phone's back (lens) faces the viewer's right
function tripodPhoneSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,-300 L-90,0 M0,-300 L90,0 M0,-300 L0,0" stroke="#3A3A42" stroke-width="10" stroke-linecap="round"/>` +
    `<rect x="-12" y="-330" width="24" height="40" rx="4" fill="#3A3A42"/><rect x="-46" y="-440" width="92" height="150" rx="14" fill="#2E323A" stroke="${OL}" stroke-width="5"/>` +
    `<circle cx="22" cy="-414" r="11" fill="#6FA8DC" stroke="${OL}" stroke-width="3"/><circle cx="-18" cy="-414" r="5" fill="#F6D365"/></g>`;
}
// sareeHangerSVG(c, d, b, sc): a saree hanging folded over a hanger, hook at (0,0)
function sareeHangerSVG(c = '#2E8B57', d = '#1F6B42', b = C.gold, sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,0 v16 M-90,52 L0,16 L90,52" fill="none" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-96,52 H96 L110,320 Q0,340 -110,320 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-40,58 L-50,326 M0,58 V332 M40,58 L50,326" stroke="${d}" stroke-width="5" opacity=".7"/>` +
    `<path d="M-106,290 Q0,312 106,290" fill="none" stroke="${b}" stroke-width="16"/><path d="M-96,62 H96" stroke="${b}" stroke-width="10"/>` +
    [-70, -20, 30, 80].map((x, i) => `<circle cx="${x}" cy="${150 + (i % 2) * 70}" r="7" fill="${b}"/>`).join('') + `</g>`;
}
// chipsPacketSVG(sc): a crisp packet centred on (0,0)
function chipsPacketSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-40,-60 L40,-60 L46,60 L-46,60 Z" fill="#F2C230" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-40,-60 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8" fill="none" stroke="${OL}" stroke-width="4"/>` +
    `<ellipse cx="0" cy="4" rx="26" ry="20" fill="#E85D3C" stroke="${OL}" stroke-width="3"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="20" fill="#fff">CHIPS</text></g>`;
}
// chipSVG(): one falling chip
function chipSVG() { return `<ellipse rx="14" ry="10" fill="#F6D365" stroke="${OL}" stroke-width="3"/>`; }
// laptopCallSVG(sc, title): a laptop seen from the front with an office video call (4 tiles), base at (0,0)
function laptopCallSVG(sc = 1, title = 'Team meeting 💼') {
  const tile = (x, y, skin, hair, top) => `<g transform="translate(${x},${y})"><rect x="-74" y="-50" width="148" height="100" rx="8" fill="#DCE5EC"/>` +
    `<path d="M-34,50 Q0,10 34,50 Z" fill="${top}"/><circle cy="-6" r="22" fill="${skin}"/><path d="M-22,-12 Q0,-40 22,-12 Q10,-26 -22,-12 Z" fill="${hair}"/></g>`;
  return `<g transform="scale(${sc})"><rect x="-180" y="-260" width="360" height="240" rx="14" fill="#2E323A" stroke="${OL}" stroke-width="5"/>` +
    `<rect x="-166" y="-246" width="332" height="212" rx="6" fill="#1E1E24"/>` +
    tile(-82, -186, '#C08460', '#1A120D', '#3E7CB1') + tile(82, -186, '#D3A07A', '#4A4540', '#8A9A5B') + tile(-82, -82, '#B97A55', '#2A1A12', '#C2185B') + tile(82, -82, '#C98B62', '#1A120D', '#E0A82E') +
    `<rect x="-120" y="-292" width="240" height="30" rx="15" fill="#fff" stroke="${OL}" stroke-width="3"/><text y="-270" text-anchor="middle" font-family="Inter" font-weight="900" font-size="18" fill="${C.text}">${title}</text>` +
    `<path d="M-220,-20 H220 L240,10 H-240 Z" fill="#B9C3CC" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
}

// ===== Almari bhari, kuch nahi (2026-12-21) =====
// mirrorSVG(sc): a tall standing oval mirror on two legs, feet at (0,0)
function mirrorSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-60,0 L-30,-120 M60,0 L30,-120" stroke="${C.woodDark}" stroke-width="12" stroke-linecap="round"/>` +
    `<ellipse cx="0" cy="-360" rx="120" ry="250" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><ellipse cx="0" cy="-360" rx="98" ry="226" fill="#D6ECF5"/>` +
    `<path d="M-50,-480 L-10,-520 M-60,-430 L10,-500" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/></g>`;
}
// rentTrialScreen(id, look, title): app screen for renting one outfit: a big card, then chips `${id}-c0` "Rent ✓" and
// `${id}-c1` "Trial: kal ✓" (hidden; show them in turn). Mystery header with `${id}-real` to flip in.
function rentTrialScreen(id, look, title = ['Lilac', 'Lehenga']) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<rect x="-230" y="-330" width="460" height="460" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-212" y="-312" width="200" height="424" rx="16" fill="#F1E9F8"/>` +
    `<g transform="translate(-112,-280)">${lehengaHangerSVG('', look, .5)}</g>` +
    `<text x="10" y="-240" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title[0]}</text><text x="10" y="-192" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title[1]}</text>` +
    `<text x="10" y="-130" font-family="Inter" font-weight="700" font-size="26" fill="#6B6460">Size M · Paas mein</text>`;
  [['Rent ✓', C.emerald, '#fff'], ['📅 Trial: kal ✓', '#FFE7A8', C.text]].forEach(([t, bg, fg], i) => {
    s += `<g id="${id}-c${i}" opacity="0" transform="translate(0,${210 + i * 100})"><rect x="-200" y="-36" width="400" height="72" rx="36" fill="${bg}" stroke="${OL}" stroke-width="3"/>` +
      `<text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${fg}">${t}</text></g>`; });
  return s;
}

// ===== Shaadi wala lehenga, ek hi sawaal (2026-12-21) =====
// bigQuestionSVG(sc, col): a giant outlined question mark centred on (0,0), about 600 tall at sc 1 — put a character
// in the hook's opening ("stuck in the middle")
function bigQuestionSVG(sc = 1, col = '#F6C64A') {
  return `<g transform="scale(${sc})"><path d="M-150,-170 Q-150,-320 0,-320 Q160,-320 160,-180 Q160,-80 50,-40 Q10,-20 10,40 V80" fill="none" stroke="${OL}" stroke-width="96" stroke-linecap="round"/>` +
    `<path d="M-150,-170 Q-150,-320 0,-320 Q160,-320 160,-180 Q160,-80 50,-40 Q10,-20 10,40 V80" fill="none" stroke="${col}" stroke-width="72" stroke-linecap="round"/>` +
    `<circle cx="10" cy="230" r="54" fill="${col}" stroke="${OL}" stroke-width="12"/></g>`;
}

// ===== Mummy vs meri pasand (2026-12-21) =====
// indoWesternHangerSVG(c, d, cape, sc): a women's Indo-western on a hanger (crop top, sheer cape, flared pants), hook at (0,0)
function indoWesternHangerSVG(c = '#BFE3D0', d = '#9CCBB4', cape = '#E9DDF5', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,0 v16 M-70,46 L0,16 L70,46" fill="none" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-60,46 Q0,64 60,46 L64,130 Q0,142 -64,130 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-74,46 L-120,360 Q-90,370 -70,350 L-60,130 M74,46 L120,360 Q90,370 70,350 L60,130" fill="${cape}" fill-opacity=".75" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-58,134 L-84,380 L-10,380 L0,200 L10,380 L84,380 L58,134 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-30,150 L-46,376 M30,150 L46,376" stroke="${d}" stroke-width="4" opacity=".7"/>` +
    [[-40, 80], [0, 90], [40, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('') + `</g>`;
}
// scoreboardSVG(id, a, b): a "MUMMY 1 · PIHU 1"-style scoreboard centred on (0,0); a = [name, score], b = [name, score];
// the two scores are `${id}-a` and `${id}-b` (text you can change)
function scoreboardSVG(id, a, b) {
  return `<rect x="-260" y="-70" width="520" height="140" rx="22" fill="#1E2A3A" stroke="${OL}" stroke-width="6"/><path d="M0,-56 V56" stroke="#3B4B60" stroke-width="4"/>` +
    [[a, -130, 'a'], [b, 130, 'b']].map(([[n, v], x, k]) => `<text x="${x}" y="-18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#F6C64A">${n}</text>` +
      `<text id="${id}-${k}" x="${x}" y="48" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="#fff">${v}</text>`).join('');
}
// filterRentScreen(id, look, title, filters) (look.iw: true draws an Indo-western, with look.cape; look.sharara: true a sharara set, with look.print): app screen: filter chips `${id}-f<i>` (ticked), then a result card
// `${id}-card` with "Rent ✓". Mystery header with `${id}-real` to flip in.
function filterRentScreen(id, look, title = ['Peach', 'Lehenga'], filters = ['Traditional ✓', 'Light ✓']) {
  let s = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<text x="-220" y="-326" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">Filters 🔍</text>`;
  filters.forEach((f, i) => { s += `<g id="${id}-f${i}" opacity="0" transform="translate(${-110 + i * 230},-250)"><rect x="-104" y="-32" width="208" height="64" rx="32" fill="#FFE7A8" stroke="${OL}" stroke-width="3"/>` +
    `<text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">${f}</text></g>`; });
  s += `<g id="${id}-card" opacity="0"><rect x="-230" y="-180" width="460" height="560" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-212" y="-162" width="200" height="420" rx="16" fill="#FBEDE4"/>` +
    `<g transform="translate(-112,-130)">${look.sharara ? shararaHangerSVG(look.c, look.d, look.print, .8) : look.iw ? indoWesternHangerSVG(look.c, look.d, look.cape, .5) : lehengaHangerSVG('', look, .5)}</g>` +
    `<text x="10" y="-90" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title[0]}</text><text x="10" y="-44" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title[1]}</text>` +
    `<g transform="translate(0,310)"><rect x="-200" y="-36" width="400" height="72" rx="36" fill="${C.emerald}"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">Rent ✓</text></g></g>`;
  return s;
}

// ===== Saas ko laga maayke (2026-12-21) =====
// curtainPanelSVG(h, col): a tall gathered curtain hanging from a rod, top-centre at (0,0) — a character can peek
// beside it (keep their whole body visible next to it)
function curtainPanelSVG(h = 700, col = '#A3262A') {
  return `<path d="M-120,0 H120" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>` +
    `<path d="M-100,8 Q-110,${h * .5} -90,${h} H90 Q110,${h * .5} 100,8 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    [-50, 0, 50].map(x => `<path d="M${x},14 Q${x - 8},${h * .5} ${x},${h - 6}" stroke="${OL}" stroke-width="3" opacity=".35" fill="none"/>`).join('') +
    `<path d="M-96,${h * .55} Q0,${h * .6} 96,${h * .55}" stroke="${C.gold}" stroke-width="10" fill="none"/>`;
}
// bagRevealSVG(id, look, col): a big zipped duffel bag, base centre at (0,0). `${id}-lid` is the top flap (rotate it
// open), `${id}-in` the neatly folded lehenga inside (hidden; scale/pop it up out of the bag).
function bagRevealSVG(id, look, col = '#6B4F8C') {
  const fold = `<g id="${id}-in" opacity="0"><rect x="-120" y="-90" width="240" height="90" rx="10" fill="${look.c}" stroke="${OL}" stroke-width="5"/>` +
    `<rect x="-120" y="-20" width="240" height="20" fill="${look.b || C.gold}"/><path d="M-120,-60 H120" stroke="${look.d}" stroke-width="4"/>` +
    [-80, -30, 20, 70].map(x => `<circle cx="${x}" cy="-50" r="6" fill="${look.pc || C.gold}"/>`).join('') +
    `<rect x="-110" y="-118" width="220" height="30" rx="8" fill="${look.dupatta || look.c}" stroke="${OL}" stroke-width="4" opacity=".9"/></g>`;
  return `<path d="M-150,0 Q-160,-150 -120,-170 H120 Q160,-150 150,0 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-60,-170 Q-60,-240 0,-240 Q60,-240 60,-170" fill="none" stroke="${OL}" stroke-width="12"/>` + fold +
    `<g id="${id}-lid"><path d="M-128,-168 H128 L118,-140 H-118 Z" fill="${col}" stroke="${OL}" stroke-width="5"/><path d="M-110,-154 H110" stroke="#E8C25E" stroke-width="5" stroke-dasharray="10 6"/></g>`;
}

// ===== Mummy ko laga lottery (2026-12-21) =====
// voiceAlertSVG(id): a phone lying on a table/counter, screen glowing, with sound waves `${id}-w0..2` (animate their
// opacity to make it "speak"); centred on (0,0). No app logo.
function voiceAlertSVG(id) {
  return `<g id="${id}"><circle r="110" fill="url(#glow)" opacity=".8"/><rect x="-70" y="-18" width="140" height="30" rx="10" fill="#2A2A33" stroke="${OL}" stroke-width="5"/>` +
    `<rect x="-60" y="-14" width="120" height="16" rx="5" fill="#BFF3D9"/><text x="0" y="-1" text-anchor="middle" font-family="Inter" font-weight="900" font-size="12" fill="#1F6B42">₹ ✓</text>` +
    [0, 1, 2].map(i => `<path id="${id}-w${i}" d="M${84 + i * 22},${-40 - i * 12} Q${100 + i * 26},-6 ${84 + i * 22},${28 + i * 12}" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>`).join('') + `</g>`;
}
// skyWindowSVG(id, w, h): a window whose sky changes with the time of day: `${id}-sky` (set fill), `${id}-sun`,
// `${id}-moon` (move/fade them); curtains either side. Top-left at (0,0).
function skyWindowSVG(id, w = 230, h = 250) {
  return `<rect x="-14" y="-14" width="${w + 28}" height="${h + 28}" rx="8" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<svg x="0" y="0" width="${w}" height="${h}"><rect id="${id}-sky" width="${w}" height="${h}" fill="#FFD9A0"/>` +
    `<g id="${id}-sun"><circle cx="${w * .3}" cy="${h * .7}" r="34" fill="#FFC93C" stroke="#F2A33A" stroke-width="5"/></g>` +
    `<g id="${id}-moon" opacity="0"><circle cx="${w * .65}" cy="${h * .35}" r="30" fill="#F7F1D8"/><circle cx="${w * .65 + 14}" cy="${h * .35 - 8}" r="28" fill="#1E2A4A" class="mcut"/>` +
    [[.2, .2], [.4, .55], [.85, .7], [.3, .85]].map(([a, b]) => `<circle cx="${w * a}" cy="${h * b}" r="3" fill="#fff"/>`).join('') + `</g></svg>` +
    `<path d="M${w / 2},0 V${h} M0,${h / 2} H${w}" stroke="${C.woodDark}" stroke-width="8"/>` +
    `<path d="M-30,-20 Q-10,${h / 2} -36,${h + 30} H10 Q30,${h / 2} 14,-20 Z M${w + 30},-20 Q${w + 10},${h / 2} ${w + 36},${h + 30} H${w - 10} Q${w - 30},${h / 2} ${w - 14},-20 Z" fill="#A3262A" stroke="${OL}" stroke-width="5"/>`;
}
// popcornSVG(sc): a striped popcorn tub, base centre at (0,0)
function popcornSVG(sc = 1) {
  return `<g transform="scale(${sc})">` + [[-30, -100], [-8, -112], [16, -104], [34, -96], [-18, -90], [6, -94], [26, -88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#FFF6DC" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<path d="M-46,-90 L-34,0 H34 L46,-90 Z" fill="#fff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    [-24, 0, 24].map(x => `<path d="M${x - 6},-88 L${x * .76 - 6},-2 H${x * .76 + 6} L${x + 6},-88 Z" fill="${C.red}"/>`).join('') + `</g>`;
}

// ===== Mehendi 6 kilo lehenga (2026-12-21) =====
// lehengaPoolSVG(look, sc): the skirt of a girl sitting on the floor in a lehenga, pooled around her: draw it AFTER a
// skirt look that is stood `drop` px lower than usual (e.g. stand(id, look, x, feet(sc) + 150 * sc, sc)); centre it at
// (x, FLOOR + 10). Her whole body stays visible; the pool replaces the hidden hem. look = { c, d, b }.
function lehengaPoolSVG(look, sc = 1) {
  const w = 300 * sc, h = 80 * sc;
  return `<path d="M${-w},${h * .4} Q${-w * .9},${-h} 0,${-h * .9} Q${w * .9},${-h} ${w},${h * .4} Q0,${h * 1.3} ${-w},${h * .4} Z" fill="${look.c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M${-w * .55},${-h * .5} Q${-w * .4},${h * .2} ${-w * .5},${h * .7} M${w * .55},${-h * .5} Q${w * .4},${h * .2} ${w * .5},${h * .7}" fill="none" stroke="${look.d}" stroke-width="5" opacity=".7"/>` +
    `<path d="M${-w + 14},${h * .3} Q0,${h * 1.15} ${w - 14},${h * .3}" fill="none" stroke="${look.b || C.gold}" stroke-width="${16 * sc}" stroke-linecap="round"/>`;
}
// fallingDupattaSVG(c, b): a dupatta draped over a shoulder, top at (0,0); slide it down/rotate it to make it fall
function fallingDupattaSVG(c = '#F2C14E', b = C.gold) {
  return `<path d="M-30,0 Q40,-10 60,30 Q80,140 50,300 Q20,320 -10,300 Q20,150 -30,0 Z" fill="${c}" fill-opacity=".92" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M50,300 Q20,320 -10,300" fill="none" stroke="${b}" stroke-width="10"/>` + [0, 1, 2, 3].map(i => `<circle cx="${30 + (i % 2) * 10}" cy="${60 + i * 55}" r="5" fill="${b}"/>`).join('');
}
// kiloWeightSVG(text): a cartoon gym weight "6 KG" tag, centred on (0,0)
function kiloWeightSVG(text = '6 KG') {
  return `<path d="M-70,-40 L70,-40 L90,50 L-90,50 Z" fill="#3A3A44" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-30,-40 Q-30,-80 0,-80 Q30,-80 30,-40" fill="none" stroke="#3A3A44" stroke-width="14"/>` +
    `<text y="26" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">${text}</text>`;
}

// ===== Rich vs wealthy bride (2026-12-21): comparison-reel kit =====
// infoPanelSVG(id, x, y, w, h): a black rounded info panel with a thin light border, a gold heading `${id}-h` (set
// its textContent) and a vertical divider: left half for one person, right half for the other. Top-left at (x, y).
function infoPanelSVG(id, x = 60, y = 260, w = 960, h = 320) {
  return `<g id="${id}"><rect x="${x + 6}" y="${y + 10}" width="${w}" height="${h}" rx="30" fill="#000" opacity=".25"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="#111014" stroke="#E9E2D6" stroke-width="5"/>` +
    `<text id="${id}-h" x="${x + w / 2}" y="${y + 54}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#F2C14E"></text>` +
    `<path d="M${x + w / 2},${y + 78} V${y + h - 22}" stroke="#E9E2D6" stroke-width="3" opacity=".7"/></g>`;
}
// panelIconSVG(icon, label, sc): an emoji icon with a small white caps label under it, centred on (0,0)
function panelIconSVG(icon, label = '', sc = 1) {
  return `<g transform="scale(${sc})"><text y="22" text-anchor="middle" font-size="76">${icon}</text>` +
    (label ? `<text y="78" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff" letter-spacing="1">${label}</text>` : '') + `</g>`;
}
// panelPillSVG(text, fill): a small filled label pill (e.g. red "18% GST*", green "5% GST*"), centred on (0,0)
function panelPillSVG(text, fill = '#2E9E4F', fs = 26) {
  const w = text.length * fs * .62 + 36;
  return `<rect x="${-w / 2}" y="${-fs * .9}" width="${w}" height="${fs * 1.8}" rx="${fs * .4}" fill="${fill}" stroke="#fff" stroke-width="3"/>` +
    `<text y="${fs * .35}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="#fff">${text}</text>`;
}
// upiPillSVG(): a plain "UPI" payment badge (generic, no real logo), centred on (0,0)
function upiPillSVG() {
  return `<rect x="-62" y="-34" width="124" height="68" rx="14" fill="#2B2B33" stroke="#E9E2D6" stroke-width="4"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-style="italic" font-size="40" fill="#fff">UPI</text>`;
}
// necklaceIconSVG(sc): a small heavy gold necklace set icon, centred on (0,0)
function necklaceIconSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-46,-30 Q0,46 46,-30" fill="none" stroke="#E8B23A" stroke-width="12" stroke-linecap="round"/>` +
    [-36, -18, 0, 18, 36].map((x, i) => `<circle cx="${x}" cy="${-20 + [8, 22, 28, 22, 8][i]}" r="8" fill="#F2C14E" stroke="#8A5A10" stroke-width="2"/>`).join('') +
    `<path d="M-16,24 L0,52 L16,24 Z" fill="#F2C14E" stroke="#8A5A10" stroke-width="3"/><circle cy="34" r="6" fill="#C0262D"/></g>`;
}
// goldBarSVG(sc): a gold bar icon, centred on (0,0)
function goldBarSVG(sc = 1) {
  return `<g transform="scale(${sc})"><path d="M-46,22 L-30,-18 L30,-18 L46,22 Z" fill="#F2C14E" stroke="#8A5A10" stroke-width="4" stroke-linejoin="round"/><path d="M-30,-18 L-20,-4 L20,-4 L30,-18" fill="none" stroke="#FFE7A0" stroke-width="3"/>` +
    `<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="16" fill="#8A5A10">24K</text></g>`;
}
// nameCardSVG(name, l1, l2, col): a name tag above a person's head: a coloured tab with the name on a white card with
// two coloured lines (e.g. "Rich Bride" / "Mindset"); bottom-centre at (0,0)
function nameCardSVG(name, l1, l2, col) {
  return `<rect x="-116" y="-86" width="232" height="80" rx="12" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    `<text y="-52" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${col}">${l1}</text><text y="-20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${col}">${l2}</text>` +
    `<rect x="-76" y="-126" width="152" height="42" rx="8" fill="${col}" stroke="${OL}" stroke-width="4"/><text y="-95" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">${name}</text>`;
}
// panelledRoomBG(id): a cream living room with panelled walls, wainscot, a wooden floor and a plant in each corner
function panelledRoomBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#F1E6D3"/>`;
  for (let i = 0; i < 4; i++) { const x = 40 + i * 255; s += `<rect x="${x}" y="300" width="230" height="420" rx="6" fill="none" stroke="#DCCBAE" stroke-width="8"/><rect x="${x}" y="780" width="230" height="300" rx="6" fill="none" stroke="#DCCBAE" stroke-width="8"/>`; }
  s += `<rect y="740" width="${W}" height="18" fill="#E2D2B6"/><rect y="${FLOOR - 30}" width="${W}" height="30" fill="#D8C4A2"/>` +
    `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#B98A5E"/>` + [...Array(6)].map((_, i) => `<path d="M0,${FLOOR + 60 + i * 120} H${W}" stroke="#A97A50" stroke-width="5"/>`).join('');
  [[70, 1], [1010, -1]].forEach(([x, k]) => { s += `<g transform="translate(${x},${FLOOR + 20})"><path d="M-40,0 L-30,-90 H30 L40,0 Z" fill="#C9955E" stroke="${OL}" stroke-width="5"/>` +
    [[-60, -260], [-20, -320], [20, -300], [55, -240], [0, -220]].map(([lx, ly]) => `<path d="M0,-90 Q${lx * .5 * k},${ly * .6} ${lx * k},${ly} Q${lx * .9 * k + 14},${ly * .55} 0,-90 Z" fill="#5E8C3A" stroke="${OL}" stroke-width="4"/>`).join('') + `</g>`; });
  return s;
}
// loveseatSVG(x0, x1, seatY, c): a two-seater sofa from x0 to x1 whose seat top is at seatY; draw it BEFORE seated
// (sit: true) characters so their shins stand in front of it
function loveseatSVG(x0, x1, seatY, c = '#7E9C8A') {
  const w = x1 - x0, d = '#5F7D6B';
  return `<rect x="${x0 + 30}" y="${seatY - 330}" width="${w - 60}" height="350" rx="50" fill="${c}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${x0 + 30}" y="${seatY - 10}" width="${w - 60}" height="130" rx="30" fill="${d}" stroke="${OL}" stroke-width="${OW}"/>` +
    [x0, x1 - 90].map(x => `<rect x="${x}" y="${seatY - 190}" width="90" height="310" rx="36" fill="${c}" stroke="${OL}" stroke-width="${OW}"/>`).join('') +
    [x0 + 60, x1 - 60].map(x => `<rect x="${x - 12}" y="${seatY + 120}" width="24" height="60" fill="#5A3A28" stroke="${OL}" stroke-width="4"/>`).join('');
}

// ===== Naani shaadi pakki (2026-12-22) =====
// breakingNewsSVG(text, w): a TV-style "BREAKING NEWS" strip (generic, no channel logo), centred on (0,0): a red tab
// and a white strip with the headline
function breakingNewsSVG(text, w = 900) {
  return `<rect x="${-w / 2}" y="-14" width="${w}" height="84" rx="10" fill="#fff" stroke="${OL}" stroke-width="5"/><rect x="${-w / 2}" y="-66" width="330" height="56" rx="8" fill="#D32F2F" stroke="${OL}" stroke-width="5"/>` +
    `<circle cx="${-w / 2 + 32}" cy="-38" r="10" fill="#fff"/><text x="${-w / 2 + 54}" y="-26" font-family="Inter" font-weight="900" font-size="32" fill="#fff">BREAKING NEWS</text>` +
    `<text y="42" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">${text}</text>`;
}
// travelBagSVG(c): a small old-style travel bag with two handles, top of the handles at (0,0) (hang it from a hand)
function travelBagSVG(c = '#8A5A34') {
  return `<path d="M-40,60 Q-40,0 0,0 Q40,0 40,60" fill="none" stroke="${OL}" stroke-width="10"/><rect x="-90" y="52" width="180" height="120" rx="22" fill="${c}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-90,90 H90" stroke="#E8C25E" stroke-width="6" stroke-dasharray="12 7"/><rect x="-16" y="80" width="32" height="24" rx="5" fill="#E8C25E" stroke="${OL}" stroke-width="3"/>`;
}

// ===== Office se reception (2026-12-22) =====
// routeMapSVG(id, stops): a route card 900x340 centred on (0,0): up to 3 stops [emoji, label, note under the next leg];
// a dashed road joins them, and `${id}-car` (an emoji car) can be moved along it with routeCar(id, k), k = 0..1.
function routeMapSVG(id, stops) {
  const xs = [-340, 0, 340], ys = [40, -50, 40];
  return `<rect x="-450" y="-170" width="900" height="340" rx="34" fill="#E9F3E4" stroke="${OL}" stroke-width="6"/>` +
    [[-380, -120, 150, 60], [160, -140, 170, 50], [-120, 90, 220, 50]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#D3E6C9"/>`).join('') +
    `<path d="M-340,40 Q-170,-90 0,-50 Q170,-90 340,40" fill="none" stroke="#8C8F96" stroke-width="30" stroke-linecap="round"/><path d="M-340,40 Q-170,-90 0,-50 Q170,-90 340,40" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="16 12"/>` +
    stops.map(([e, l], i) => `<g transform="translate(${xs[i]},${ys[i]})"><circle r="50" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="20" text-anchor="middle" font-size="54">${e}</text><text y="92" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${l}</text></g>`).join('') +
    `<g id="${id}-car"><text y="14" text-anchor="middle" font-size="50">🚗</text></g>`;
}
function routeCar(id, k) {
  const q = (a, b, c, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c, h = k < .5, u = h ? k * 2 : k * 2 - 1;
  tf($(id + '-car'), h ? q(-340, -170, 0, u) : q(0, 170, 340, u), (h ? q(40, -90, -50, u) : q(-50, -90, 40, u)) - 20);
}
// nearbyRentScreen(id, col, title): app screen "shops near the venue": a small map with a venue pin and shop pins
// (`${id}-pin`), then a saree result card `${id}-card` with "Paas mein" and "Rent ✓". col = [c, d, border] of the saree.
function nearbyRentScreen(id, col, title = ['Wine', 'Saree']) {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>` +
    `<text x="-220" y="-326" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">📍 Venue ke paas</text>` +
    `<rect x="-230" y="-296" width="460" height="270" rx="22" fill="#E1EFD8" stroke="${OL}" stroke-width="4"/><path d="M-228,-120 H228 M-60,-294 V-28 M120,-294 L60,-28" stroke="#fff" stroke-width="16"/>` +
    `<text x="-120" y="-190" text-anchor="middle" font-size="52">💐</text><text x="-120" y="-150" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="${C.text}">Venue</text>` +
    `<g id="${id}-pin" opacity="0"><g transform="translate(20,-90)">${mapPinSVG(C.red, 26)}</g><g transform="translate(160,-170) scale(.8)">${mapPinSVG('#8C8F96', 26)}</g></g>` +
    `<g id="${id}-card" opacity="0"><rect x="-230" y="0" width="460" height="400" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-212" y="18" width="190" height="270" rx="16" fill="#F6E4E8"/><g transform="translate(-117,50)">${sareeHangerSVG(col[0], col[1], col[2], .55)}</g>` +
    `<text x="0" y="80" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">${title[0]}</text><text x="0" y="128" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">${title[1]}</text><text x="0" y="190" font-family="Inter" font-weight="700" font-size="28" fill="#6B6460">📍 Paas mein</text>` +
    `<g transform="translate(0,342)"><rect x="-200" y="-34" width="400" height="68" rx="34" fill="${C.emerald}"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">Rent ✓</text></g></g>`;
}

// ===== Custom lehenga, 4 ghante (2026-12-22) =====
// tailorShopBG(id): inside a tailor's shop: shelves of fabric rolls, a sewing machine on a table at the right, floor
function tailorShopBG(id) {
  const cols = ['#C0262D', '#F4B8C4', '#2E8B57', '#E0A82E', '#5B2A86', '#4F86C6', '#E8822E', '#2F7F7A', '#E5679A', '#8A5A34'];
  let s = `<rect width="${W}" height="${H}" fill="#F3E4CB"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#E8D2AE"/>`;
  [0, 1].forEach(r => { const y = 560 + r * 150; s += `<rect x="40" y="${y}" width="1000" height="18" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>` +
    [...Array(10)].map((_, i) => { const c = cols[(i + r * 3) % 10], x = 90 + i * 98; return `<rect x="${x - 38}" y="${y - 92}" width="76" height="92" rx="12" fill="${c}" stroke="${OL}" stroke-width="4"/><ellipse cx="${x}" cy="${y - 92}" rx="38" ry="12" fill="${c}" stroke="${OL}" stroke-width="4"/><ellipse cx="${x}" cy="${y - 92}" rx="13" ry="5" fill="#FFF8EC" stroke="${OL}" stroke-width="3"/>`; }).join(''); });
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#A47648"/>` + [1, 2, 3, 4, 5].map(i => `<path d="M0,${FLOOR + i * 120} H${W}" stroke="#93683D" stroke-width="5"/>`).join('');
}
// sewingTableSVG(): a sewing machine on a small table, feet at (0,0), about 280 wide
function sewingTableSVG() {
  return `<path d="M-110,0 V-190 M110,0 V-190" stroke="${C.woodDark}" stroke-width="16"/><rect x="-140" y="-210" width="280" height="24" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-90,-212 V-232 H90 V-320 Q90,-344 66,-344 H-70 Q-92,-344 -92,-320 V-276 H-60 V-304 H40 V-232" fill="#2E2E36" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><circle cx="104" cy="-300" r="24" fill="#8C8F96" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-76,-276 V-236" stroke="#C9CED6" stroke-width="5"/><rect x="-20" y="-368" width="22" height="26" rx="4" fill="#E5679A" stroke="${OL}" stroke-width="3"/><path d="M-60,-326 H30" stroke="${C.gold}" stroke-width="5"/>`;
}
// lehengaSketchSVG(look): a sheet of paper with a pencil sketch of a lehenga and colour swatches, centred on (0,0), 300x380
function lehengaSketchSVG(look) {
  return `<rect x="-150" y="-190" width="300" height="380" rx="10" fill="#FFFDF7" stroke="${OL}" stroke-width="6"/><g opacity=".9"><g transform="translate(-10,-150)">${lehengaHangerSVG('', look, .72)}</g></g>` +
    `<path d="M70,-120 h54 M76,-20 h50 M70,80 h54" stroke="#6B6460" stroke-width="4" stroke-dasharray="6 5"/>` +
    [look.c, look.b, look.dupatta].map((c, i) => `<rect x="${-120 + i * 44}" y="142" width="34" height="34" rx="6" fill="${c}" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<g transform="translate(120,150) rotate(40)"><rect x="-8" y="-60" width="16" height="90" fill="#F2C14E" stroke="${OL}" stroke-width="3"/><path d="M-8,30 L0,52 L8,30 Z" fill="#FBE3C8" stroke="${OL}" stroke-width="3"/></g>`;
}
// fittingCardSVG(id, n): a wall calendar card listing "Fitting 1..n" with green ticks `${id}-t<i>`, centred on (0,0), 270 wide
function fittingCardSVG(id, n = 3) {
  const h = 90 + n * 62;
  return `<rect x="-135" y="${-h / 2}" width="270" height="${h}" rx="18" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M-135,${-h / 2 + 62} V${-h / 2 + 18} Q-135,${-h / 2} -117,${-h / 2} H117 Q135,${-h / 2} 135,${-h / 2 + 18} V${-h / 2 + 62} Z" fill="${C.red}" stroke="${OL}" stroke-width="5"/>` +
    `<text y="${-h / 2 + 43}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">2 MAHINE</text>` +
    [...Array(n)].map((_, i) => { const y = -h / 2 + 108 + i * 62; return `<text x="-112" y="${y}" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">Fitting ${i + 1}</text><g id="${id}-t${i}"><circle cx="92" cy="${y - 11}" r="20" fill="${C.emerald}"/><path d="M81,${y - 11} l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`; }).join('');
}

// ===== Teacher ne meri saree (2026-12-23) =====
// schoolCorridorBG(id, cls): a school corridor: two-tone wall, a classroom door frame (open, blackboard and desks
// inside) on the left with a class sign, a notice board and a bell on the right, tiled floor
function schoolCorridorBG(id, cls = 'CLASS 8-B') {
  let s = `<rect width="${W}" height="${H}" fill="#F7EFD9"/><rect y="${FLOOR - 260}" width="${W}" height="260" fill="#8FB8A8"/><rect y="${FLOOR - 268}" width="${W}" height="12" fill="#6E9A89"/>`;
  s += `<rect x="50" y="${FLOOR - 680}" width="430" height="680" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="76" y="${FLOOR - 654}" width="378" height="654" fill="#EFE3C4"/>` +
    `<rect x="100" y="${FLOOR - 610}" width="330" height="190" fill="#2F6B4F" stroke="${C.woodDark}" stroke-width="10"/><text x="265" y="${FLOOR - 530}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#F4F7EF">HOMEWORK</text><path d="M130,${FLOOR - 490} H400 M130,${FLOOR - 455} H340" stroke="#CFE0D2" stroke-width="5" stroke-dasharray="26 10"/>` +
    [120, 300].map(x => `<rect x="${x}" y="${FLOOR - 170}" width="120" height="18" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/><path d="M${x + 14},${FLOOR - 152} V${FLOOR - 20} M${x + 106},${FLOOR - 152} V${FLOOR - 20}" stroke="${C.woodDark}" stroke-width="10"/>`).join('') +
    `<rect x="165" y="${FLOOR - 744}" width="200" height="54" rx="8" fill="#2F6290" stroke="${OL}" stroke-width="5"/><text x="265" y="${FLOOR - 707}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">${cls}</text>`;
  s += `<rect x="700" y="${FLOOR - 660}" width="300" height="200" rx="8" fill="#C99B62" stroke="${C.woodDark}" stroke-width="12"/>` + [[724, 0, '#FFFDF7'], [820, 14, '#FBE3A8'], [910, 4, '#D3E6F2']].map(([x, dy, c]) => `<rect x="${x}" y="${FLOOR - 630 + dy}" width="72" height="96" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M${x + 12},${FLOOR - 600 + dy} h48 m-48,20 h48 m-48,20 h34" stroke="#8C8F96" stroke-width="4"/><circle cx="${x + 36}" cy="${FLOOR - 630 + dy}" r="6" fill="${C.red}"/>`).join('');
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#D9CDB8"/>` + [...Array(6)].map((_, i) => `<path d="M0,${FLOOR + 60 + i * 120} H${W}" stroke="#C4B69E" stroke-width="5"/>`).join('') + [...Array(8)].map((_, i) => `<path d="M${540 + (i - 3.5) * 110},${FLOOR} L${540 + (i - 3.5) * 260},${H}" stroke="#C4B69E" stroke-width="5"/>`).join('');
}
// homeworkCopySVG(): an exercise book page "Homework" with a red tick and 10/10, centred on (0,0), 260x320
function homeworkCopySVG() {
  return `<rect x="-130" y="-160" width="260" height="320" rx="10" fill="#FFFDF7" stroke="${OL}" stroke-width="6"/><path d="M-90,-160 V160" stroke="#E89A9A" stroke-width="4"/>` +
    [...Array(6)].map((_, i) => `<path d="M-130,${-70 + i * 38} H130" stroke="#B9CDE0" stroke-width="3"/>`).join('') + `<text x="16" y="-100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#2F4BA8">Homework</text>` +
    `<path d="M-60,10 L-20,56 L70,-50" fill="none" stroke="#D9363E" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><text x="30" y="130" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="#D9363E">10/10</text>`;
}

// ===== Reception gown in sasural (2026-12-23) =====
// gownTrailSVG(c, d, dir): the long trail of a gown, flowing along the floor to one side (dir -1 left, 1 right); the
// wearer's feet at (0,0); draw it BEFORE her. About 420 long at scale 1.
function gownTrailSVG(c = '#F3E3C3', d = '#DCC79C', dir = -1) {
  return `<g transform="scale(${dir},1)"><path d="M-40,-190 Q120,-110 250,-46 Q350,-10 420,6 Q300,34 140,26 Q20,24 -60,10 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M20,-130 Q150,-40 330,2 M0,-80 Q110,-14 230,14 M-20,-40 Q50,4 130,18" fill="none" stroke="${d}" stroke-width="5"/>` +
    [[90, -62], [170, -34], [250, -12], [320, 0], [120, -16], [200, 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('') + `</g>`;
}
// gownHangerSVG(c, d, sc, trail): a sleeveless ball gown on a hanger, hook at (0,0), about 420 tall; trail: true lets
// its long trail spill out to the left at the bottom
function gownHangerSVG(c = '#F3E3C3', d = '#DCC79C', sc = 1, trail = true) {
  return `<g transform="scale(${sc})">` + (trail ? `<g transform="translate(-20,424)">${gownTrailSVG(c, d, -1)}</g>` : '') +
    `<path d="M0,16 V0 Q0,-18 16,-14" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-62,44 L0,16 L62,44" fill="none" stroke="${C.woodDark}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M-46,44 Q-26,70 0,58 Q26,70 46,44 L54,72 Q46,120 40,160 H-40 Q-46,120 -54,72 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-40,160 Q-150,270 -178,420 Q0,452 178,420 Q150,270 40,160 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-20,170 Q-70,290 -84,428 M20,170 Q70,290 84,428 M0,170 V434" stroke="${d}" stroke-width="5" fill="none"/>` +
    `<path d="M-42,160 H42" stroke="${C.gold}" stroke-width="10"/>` + [[-90, 330], [-40, 280], [40, 300], [96, 350], [-60, 390], [60, 396], [0, 350], [-20, 100], [20, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="${d}" stroke-width="1.5"/>`).join('') + `</g>`;
}
// kathaSetSVG(): a home katha / pooja corner (no deity picture): a low chowki with a red cloth, a kalash with a coconut
// and mango leaves, banana stems either side, marigolds, a thali and two diyas; base centre at (0,0), about 420 wide
function kathaSetSVG() {
  const stem = x => `<g transform="translate(${x},0)"><path d="M0,0 V-420" stroke="#7FA65A" stroke-width="22" stroke-linecap="round"/>` + [[-1, -400], [1, -410], [-1, -330], [1, -340]].map(([k, y]) => `<path d="M0,${y} Q${k * 70},${y - 80} ${k * 120},${y + 10} Q${k * 60},${y - 20} 0,${y + 20} Z" fill="#5E8C3A" stroke="${OL}" stroke-width="4"/>`).join('') + `</g>`;
  return stem(-200) + stem(200) + `<path d="M-200,-370 Q0,-270 200,-370" fill="none" stroke="${C.marigold}" stroke-width="20" stroke-dasharray="4 18" stroke-linecap="round"/>` +
    `<rect x="-150" y="-120" width="300" height="24" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="5"/><path d="M-150,-112 H150 L138,-30 Q0,-14 -138,-30 Z" fill="${C.red}" stroke="${OL}" stroke-width="5"/><path d="M-138,-40 Q0,-24 138,-40" stroke="${C.gold}" stroke-width="8" fill="none"/><path d="M-130,-30 V0 M130,-30 V0" stroke="${C.woodDark}" stroke-width="16"/>` +
    `<path d="M-46,-122 Q-64,-176 -28,-196 H28 Q64,-176 46,-122 Z" fill="#D98B3A" stroke="${OL}" stroke-width="5"/>` + [-40, -20, 20, 40].map(r => `<path d="M0,-196 Q${r * .6},-240 ${r * 1.5},-236 Q${r},-206 0,-196 Z" fill="#5E8C3A" stroke="${OL}" stroke-width="3"/>`).join('') + `<ellipse cy="-226" rx="24" ry="28" fill="#8A5A34" stroke="${OL}" stroke-width="4"/>` +
    [-104, 104].map(x => `<g transform="translate(${x},-124) scale(.7)">${diyaSVG()}</g>`).join('');
}

// ===== College batch shaadi (2026-12-23) =====
// canteenBG(id): a college canteen: tiled wall, a serving counter with a menu board and samosa tray on the right, a tea
// kettle, a long table with stools behind the people, chequered floor
function canteenBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#FBEFD5"/><rect y="${FLOOR - 300}" width="${W}" height="300" fill="#9CC3D5"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 98},${FLOOR - 300} V${FLOOR}" stroke="#86B0C4" stroke-width="4"/>`).join('') + `<path d="M0,${FLOOR - 200} H${W} M0,${FLOOR - 100} H${W}" stroke="#86B0C4" stroke-width="4"/><rect y="${FLOOR - 310}" width="${W}" height="14" fill="#6F9BB0"/>`;
  s += `<rect x="640" y="${FLOOR - 700}" width="360" height="250" rx="10" fill="#2F3A3A" stroke="${C.woodDark}" stroke-width="12"/><text x="820" y="${FLOOR - 646}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#F2C14E">CANTEEN</text>` +
    ['Chai ☕', 'Samosa 🥟', 'Maggi 🍜'].map((m, i) => `<text x="680" y="${FLOOR - 590 + i * 48}" font-family="Inter" font-weight="700" font-size="32" fill="#F4F0E4">${m}</text>`).join('');
  s += `<rect x="600" y="${FLOOR - 230}" width="480" height="230" fill="#C9955E" stroke="${OL}" stroke-width="${OW}"/><rect x="580" y="${FLOOR - 250}" width="500" height="30" rx="6" fill="#E8E1D3" stroke="${OL}" stroke-width="${OW}"/>` +
    `<g transform="translate(980,${FLOOR - 250})"><path d="M-50,0 Q-62,-70 -30,-84 H30 Q62,-70 50,0 Z" fill="#B9BEC6" stroke="${OL}" stroke-width="5"/><path d="M50,-50 L86,-74" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><circle cy="-92" r="9" fill="#2E2E33"/></g>` +
    `<g transform="translate(120,${FLOOR})"><rect x="-90" y="-170" width="240" height="22" rx="6" fill="${C.woodLight}" stroke="${OL}" stroke-width="5"/><path d="M-60,-148 V0 M120,-148 V0" stroke="${C.woodDark}" stroke-width="14"/></g>`;
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#E9DFCB"/>`;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) if ((r + c) % 2) s += `<rect x="${c * 120}" y="${FLOOR + r * 105}" width="120" height="105" fill="#D8CBB1"/>`;
  return s;
}
// photoCornersSVG(x, y, w, h): white camera viewfinder corners and a REC-style dot around a group photo; top-left (x, y)
function photoCornersSVG(x, y, w, h) {
  const l = 70; return `<path d="M${x},${y + l} V${y} H${x + l} M${x + w - l},${y} H${x + w} V${y + l} M${x + w},${y + h - l} V${y + h} H${x + w - l} M${x + l},${y + h} H${x} V${y + h - l}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="${x + w - 40}" cy="${y + 42}" r="12" fill="#E23D3D"/>`;
}

// ===== Pehli naukri, pehla invite (2026-12-23) =====
// balanceScreen(id, amount): a plain bank-balance phone screen (no bank name or logo) for phoneSVG(…, 560, 1000): the
// balance `${id}-amt`, three plain entries, and a hidden green "Salary credited ✓" card `${id}-sal`
function balanceScreen(id, amount = '₹847') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#EEF3F7"/><path d="M-264,-300 V-442 Q-264,-484 -222,-484 H222 Q264,-484 264,-442 V-300 Z" fill="#33506B"/><text x="-214" y="-372" font-family="Inter" font-weight="900" font-size="42" fill="#fff">My Account</text>` +
    `<rect x="-224" y="-250" width="448" height="250" rx="28" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="-180" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="#6B6460">Balance</text><text id="${id}-amt" y="-66" text-anchor="middle" font-family="Inter" font-weight="900" font-size="104" fill="${C.text}">${amount}</text>` +
    [70, 150, 230].map((y, k) => `<rect x="-224" y="${y}" width="448" height="62" rx="16" fill="#fff"/><circle cx="-184" cy="${y + 31}" r="18" fill="${['#F2C14E', '#8FD3F4', '#F06A9A'][k]}"/><rect x="-150" y="${y + 22}" width="${[180, 140, 200][k]}" height="16" rx="8" fill="#C6CDD4"/><rect x="130" y="${y + 22}" width="70" height="16" rx="8" fill="#E2A0A0"/>`).join('') +
    `<g id="${id}-sal" opacity="0"><rect x="-236" y="40" width="472" height="190" rx="28" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="118" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">Pehli SALARY</text><text y="182" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">credited ✓ 🎉</text></g>`;
}

// ===== Papa ki online kamaai (2026-12-24) =====
// bandhgalaHangerSVG(c, d, sc): a men's bandhgala coat on a hanger (hook at (0,0)): closed collar, gold buttons, pocket
// square, about 290 tall. returnsScreen takes look.bandh: true.
function bandhgalaHangerSVG(c = '#F1E4C6', d = '#D3C096', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,14 V0 Q0,-18 16,-14" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-80,46 L0,14 L80,46" fill="none" stroke="${C.woodDark}" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M-26,24 L-82,48 L-116,190 L-84,200 L-66,120 L-72,290 Q0,304 72,290 L66,120 L84,200 L116,190 L82,48 L26,24 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-28,34 V8 Q0,20 28,8 V34 Q0,48 -28,34 Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M0,44 V296" stroke="${d}" stroke-width="5"/>` +
    [70, 112, 154, 196, 238].map(y => `<circle cx="9" cy="${y}" r="6" fill="${C.gold}" stroke="${OL}" stroke-width="2"/>`).join('') + `<path d="M24,102 H56 V108 H24 Z" fill="${d}"/><path d="M28,102 L34,84 L42,98 L50,82 L54,102 Z" fill="#B3121E" stroke="${OL}" stroke-width="2.5"/><path d="M-58,216 H-22 M22,216 H58" stroke="${d}" stroke-width="7"/></g>`;
}
// societyGateBG(id, name): a housing-society gate by day: two buildings, a compound wall, a name arch, open gate leaves,
// a watchman's cabin on the right, trees; floor (road) at FLOOR
function societyGateBG(id, name = 'SHANTI SOCIETY') {
  const bld = (x, w, h, c) => `<rect x="${x}" y="${FLOOR - 190 - h}" width="${w}" height="${h}" fill="${c}" stroke="#B9A88F" stroke-width="5"/>` + [...Array(4)].map((_, r) => [...Array(3)].map((_, k) => `<rect x="${x + 28 + k * (w - 40) / 3}" y="${FLOOR - 160 - h + r * 100}" width="${(w - 90) / 3}" height="58" fill="#BFE0EE" stroke="#8FB3C4" stroke-width="4"/>`).join('')).join('');
  let s = `<rect width="${W}" height="${H}" fill="#CDE8F4"/><circle cx="900" cy="330" r="62" fill="#FFD75E"/>` + bld(40, 330, 440, '#F3DFC1') + bld(700, 330, 500, '#EBD0BE') + [430, 650].map(x => `<rect x="${x - 9}" y="${FLOOR - 330}" width="18" height="150" fill="#8A5A34"/><circle cx="${x}" cy="${FLOOR - 370}" r="74" fill="#7FB069" stroke="#5E8C3A" stroke-width="5"/>`).join('');
  s += `<rect y="${FLOOR - 200}" width="${W}" height="200" fill="#E3C9A0" stroke="${OL}" stroke-width="5"/><rect y="${FLOOR - 216}" width="${W}" height="22" fill="#C99B62" stroke="${OL}" stroke-width="4"/><rect x="250" y="${FLOOR - 230}" width="560" height="230" fill="#D9E3E8"/>` +
    [236, 790].map(x => `<rect x="${x}" y="${FLOOR - 670}" width="54" height="670" fill="#C9865A" stroke="${OL}" stroke-width="5"/>`).join('') + `<rect x="210" y="${FLOOR - 742}" width="660" height="92" rx="14" fill="#2F6290" stroke="${OL}" stroke-width="6"/><text x="540" y="${FLOOR - 679}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="#fff">${name}</text>`;
  s += [[290, 1], [790, -1]].map(([x, k]) => `<g transform="translate(${x},${FLOOR}) scale(${k},1)"><path d="M0,-300 L96,-250 V20 L0,0 Z" fill="none" stroke="#3B4B60" stroke-width="12" stroke-linejoin="round"/>` + [24, 48, 72].map(v => `<path d="M${v},${-288 + v * .5} V${v * .2}" stroke="#3B4B60" stroke-width="8"/>`).join('') + `</g>`).join('');
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#B8B4AB"/><rect y="${FLOOR}" width="${W}" height="16" fill="#8F8A80"/>` + [...Array(6)].map((_, i) => `<path d="M${i * 210 - 40},${FLOOR + 330} h120" stroke="#fff" stroke-width="12" opacity=".6"/>`).join('');
}
// photoFailSVG(kind, inner): a small printed photo (220x270, centred on (0,0)) gone wrong: kind 'flip' (upside down),
// 'flash' (washed out by the flash), 'thumb' (a thumb over the lens), 'ok' (a good one with a green tick); inner = the
// thing photographed, drawn around (0,-110) with its hook on top
function photoFailSVG(kind, inner) {
  const pic = kind === 'flip' ? `<g transform="translate(0,-20) rotate(180)">${inner}</g>` : `<g transform="translate(0,-20)">${inner}</g>`, cid = 'pf' + kind;
  return `<rect x="-110" y="-135" width="220" height="270" rx="8" fill="#fff" stroke="${OL}" stroke-width="5"/><clipPath id="${cid}"><rect x="-96" y="-121" width="192" height="200"/></clipPath><rect x="-96" y="-121" width="192" height="200" fill="#CFE3EA"/><g clip-path="url(#${cid})">${pic}` +
    (kind === 'flash' ? `<rect x="-96" y="-121" width="192" height="200" fill="#fff" opacity=".78"/><circle cx="20" cy="-60" r="60" fill="#FFF6C8"/><circle cx="20" cy="-60" r="34" fill="#fff"/>` : '') +
    (kind === 'thumb' ? `<path d="M-110,100 V-20 Q-60,-90 20,-50 Q70,-20 60,40 Q50,90 20,110 Z" fill="#B97A55" stroke="${OL}" stroke-width="5"/><path d="M-10,-44 Q30,-36 46,0 Q20,8 -8,-10 Z" fill="#E3B79A" stroke="${OL}" stroke-width="3"/>` : '') + `</g>` +
    `<text y="122" text-anchor="middle" font-size="34">${{ flip: '🙃', flash: '💥', thumb: '👍', ok: '✅' }[kind]}</text>`;
}

// ===== Reception gown, round 2 (2026-12-24) =====
// rangoliSVG(rx): a flower rangoli lying on the floor, centred on (0,0), rx wide each side
function rangoliSVG(rx = 200) {
  const ring = (k, n, c, r) => [...Array(n)].map((_, i) => { const a = i / n * Math.PI * 2; return `<ellipse cx="${Math.cos(a) * rx * k}" cy="${Math.sin(a) * rx * k * .26}" rx="${r}" ry="${r * .45}" fill="${c}" stroke="${OL}" stroke-width="2"/>`; }).join('');
  return `<ellipse rx="${rx}" ry="${rx * .26}" fill="#FFF7E6" stroke="${C.red}" stroke-width="5"/>` + ring(.84, 18, C.marigold, 15) + ring(.58, 12, '#E5679A', 15) + ring(.32, 8, '#3E8E4A', 13) + `<ellipse rx="26" ry="9" fill="${C.red}"/>`;
}
// newHouseBG(id, o): the front of a brand-new house by day, dressed for its muhurat / griha pravesh: blue sky, peach
// walls, two windows, marigold strings on the roof edge, a double door with a toran, a nameplate (o.name), a doorstep.
// The door is in the middle (x 415-665); floor at FLOOR.
function newHouseBG(id, o = {}) {
  const win = x => `<rect x="${x - 75}" y="600" width="150" height="190" rx="8" fill="#BFE3F2" stroke="#fff" stroke-width="16"/><rect x="${x - 84}" y="591" width="168" height="208" rx="10" fill="none" stroke="${OL}" stroke-width="4"/><path d="M${x},600 V790 M${x - 75},695 H${x + 75}" stroke="#fff" stroke-width="10"/>`;
  const leaf = x => `<rect x="${x}" y="650" width="115" height="${FLOOR - 650}" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="${x + 20}" y="686" width="75" height="180" rx="6" fill="none" stroke="${C.woodDark}" stroke-width="6"/><rect x="${x + 20}" y="900" width="75" height="230" rx="6" fill="none" stroke="${C.woodDark}" stroke-width="6"/>`;
  let s = `<rect width="${W}" height="${H}" fill="#CFEAF6"/>` + [[150, 250, 1], [900, 200, .8]].map(([x, y, k]) => `<g transform="translate(${x},${y}) scale(${k})" fill="#fff"><ellipse rx="100" ry="34"/><circle cx="-34" cy="-24" r="38"/><circle cx="26" cy="-32" r="48"/></g>`).join('');
  s += `<rect x="50" y="500" width="980" height="${FLOOR - 500}" fill="#F9DDBF" stroke="${OL}" stroke-width="${OW}"/><rect x="26" y="456" width="1028" height="48" rx="8" fill="#C9694A" stroke="${OL}" stroke-width="${OW}"/><rect x="50" y="${FLOOR - 90}" width="980" height="90" fill="#E9BF97"/>` + win(190) + win(890);
  s += `<g transform="translate(50,494)">${toranSVG(980, 0)}</g>`;
  s += `<rect x="395" y="634" width="290" height="${FLOOR - 634}" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>` + leaf(425) + leaf(540) + [526, 554].map(x => `<circle cx="${x}" cy="920" r="9" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`).join('') + `<g transform="translate(400,640) scale(.5)">${toranSVG(560, 0)}</g>`;
  s += `<rect x="430" y="574" width="220" height="50" rx="8" fill="${C.red}" stroke="${C.gold}" stroke-width="5"/><text x="540" y="609" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.gold}">${o.name || 'NAYA GHAR'}</text>`;
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#D9C3A5"/><rect y="${FLOOR}" width="${W}" height="14" fill="#B89C78"/><rect x="370" y="${FLOOR - 14}" width="340" height="28" rx="5" fill="#EFE2CC" stroke="${OL}" stroke-width="4"/>`;
}

// ===== Office mein meri sherwani (2026-12-26) =====
// officeLunchBG(id): an office lunch area by day: grey-blue wall, a big window with a skyline, a "LUNCH AREA" sign, a
// counter with a microwave and a water cooler, light tiles. Put highTableSVG in front for a standing lunch.
function officeLunchBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#E6EDF0"/><rect y="${FLOOR - 280}" width="${W}" height="280" fill="#CFDDE2"/>`;
  s += `<rect x="330" y="530" width="420" height="220" rx="8" fill="#BFE3F2" stroke="${OL}" stroke-width="${OW}"/>` + [[350, 110], [420, 160], [500, 90], [580, 190], [670, 130]].map(([x, h]) => `<rect x="${x}" y="${750 - h}" width="60" height="${h - 4}" fill="#9DBFD0"/>`).join('') + `<path d="M540,530 V750" stroke="#fff" stroke-width="10"/>`;
  s += `<g transform="translate(540,494)"><rect x="-115" y="-34" width="230" height="68" rx="12" fill="#2F6290" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">LUNCH AREA</text></g>`;
  s += `<rect x="780" y="${FLOOR - 210}" width="320" height="210" fill="#F3F0E8" stroke="${OL}" stroke-width="${OW}"/><rect x="766" y="${FLOOR - 230}" width="334" height="26" rx="6" fill="#8A9AA5" stroke="${OL}" stroke-width="4"/><path d="M940,${FLOOR - 200} V${FLOOR}" stroke="#CFC9BB" stroke-width="5"/>` +
    `<g transform="translate(980,${FLOOR - 230})"><rect x="-84" y="-110" width="168" height="108" rx="8" fill="#4A4F57" stroke="${OL}" stroke-width="${OW}"/><rect x="-70" y="-94" width="104" height="76" rx="6" fill="#8FD3E8"/><circle cx="58" cy="-76" r="8" fill="#F7C548"/><circle cx="58" cy="-46" r="8" fill="#fff"/></g>`;
  s += `<g transform="translate(60,${FLOOR})"><rect x="-44" y="-210" width="88" height="210" rx="8" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M-34,-212 V-290 Q-34,-320 0,-320 Q34,-320 34,-290 V-212 Z" fill="#8FD3E8" stroke="${OL}" stroke-width="4"/><rect x="-22" y="-170" width="44" height="34" rx="4" fill="#4A4F57"/></g>`;
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#C9CFD0"/>`;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) if ((r + c) % 2) s += `<rect x="${c * 120}" y="${FLOOR + r * 105}" width="120" height="105" fill="#BCC4C6"/>`;
  return s;
}
// highTableSVG(w): a tall standing-lunch table with two tiffins, a steel glass and rotis; feet at (0,0), top at y -250.
// People stand around it and stay visible from head to toe.
function highTableSVG(w = 330) {
  const tiffin = (x, c) => `<g transform="translate(${x},-262)">` + [0, 1, 2].map(i => `<rect x="-34" y="${-30 - i * 28}" width="68" height="28" rx="6" fill="${i === 2 ? c : '#C9CED4'}" stroke="${OL}" stroke-width="4"/>`).join('') + `<path d="M-26,-86 Q0,-116 26,-86" fill="none" stroke="${OL}" stroke-width="6"/></g>`;
  return `<ellipse cx="0" cy="0" rx="100" ry="16" fill="#6B7278" stroke="${OL}" stroke-width="4"/><rect x="-13" y="-240" width="26" height="238" fill="#8A9298" stroke="${OL}" stroke-width="4"/><rect x="${-w / 2}" y="-264" width="${w}" height="28" rx="14" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    tiffin(-w * .3, '#E8642C') + tiffin(w * .3, '#3E8E5E') + `<ellipse cx="0" cy="-268" rx="44" ry="9" fill="#fff" stroke="${OL}" stroke-width="3"/><ellipse cx="0" cy="-275" rx="32" ry="8" fill="#E9C48A" stroke="${OL}" stroke-width="3"/>`;
}

// ===== Saheliyan aage aao (2026-12-26) =====
// varmalaSVG(sc): a flower garland in a U (roses and marigolds, a big rose at the bottom), hanging from (0,0); follows a
// neck or hangs between two hands. stagePlatformSVG(x, w, h): a low carpeted wedding stage standing on the floor.
function varmalaSVG(sc = 1) {
  let s = ''; const n = 15;
  for (let i = 0; i < n; i++) { const a = Math.PI * i / (n - 1), x = -Math.cos(a) * 58, y = Math.sin(a) * 170; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${i % 3 === 1 ? '#F7A32C' : i % 3 ? '#FFFFFF' : '#D9304A'}" stroke="${OL}" stroke-width="3"/>`; }
  return `<g transform="scale(${sc})">${s}<circle cy="176" r="24" fill="#D9304A" stroke="${OL}" stroke-width="3.5"/><path d="M-10,176 q10,-14 20,0 q-10,12 -20,0" fill="none" stroke="#8E1428" stroke-width="4"/></g>`;
}
function stagePlatformSVG(x, w, h = 70) {
  return `<rect x="${x - w / 2}" y="${FLOOR - h}" width="${w}" height="${h + 14}" rx="8" fill="#9E1B24" stroke="${OL}" stroke-width="${OW}"/><rect x="${x - w / 2 - 10}" y="${FLOOR - h - 12}" width="${w + 20}" height="24" rx="8" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`;
}
// framedPhotoSVG(id, x, y, w, h, inner): a gold-framed photo centred on (x, y); inner is drawn in scene coordinates and
// clipped to the picture, so people can be placed with stand().
function framedPhotoSVG(id, x, y, w, h, inner = '', bg = '#FBEBD0') {
  return `<rect x="${x - w / 2 - 22}" y="${y - h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="12" fill="${C.gold}" stroke="${OL}" stroke-width="${OW}"/><clipPath id="${id}-cp"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}"/></clipPath>` +
    `<g clip-path="url(#${id}-cp)"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${bg}"/>${inner}</g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="none" stroke="${OL}" stroke-width="4"/>`;
}

// ===== Papa ki 2 purani sherwani (2026-12-28) =====
// oldSherwaniSVG(c, d, sc): a faded, out-of-style old sherwani on a hanger (hook near (0,-98)): wide 90s collar, washed-out
// patches, a missing button, a small mothball bag. Not torn. functionCardSVG(emoji, text, col): a small tilted function card.
function oldSherwaniSVG(c = '#A0656A', d = '#85494F', sc = 1) {
  return `<g transform="scale(${sc})"><path d="M0,-80 Q0,-100 14,-98 Q26,-94 20,-82" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-80,-40 L0,-80 L80,-40" fill="none" stroke="${C.woodDark}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M-80,-40 L-22,-54 L0,-30 L22,-54 L80,-40 L128,120 L98,132 L72,40 L96,345 Q0,364 -96,345 L-72,40 L-98,132 L-128,120 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<g fill="#fff" opacity=".22"><ellipse cx="-38" cy="70" rx="26" ry="40"/><ellipse cx="44" cy="180" rx="24" ry="46"/><ellipse cx="-34" cy="216" rx="22" ry="20"/></g>` +
    `<path d="M-50,-50 L-12,-4 L0,-30 L12,-4 L50,-50 L22,-56 L0,-32 L-22,-56 Z" fill="${d}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M0,-28 V350" stroke="${d}" stroke-width="6"/>` +
    [20, 66, 158, 204].map(y => `<circle cx="10" cy="${y}" r="7" fill="#B9A67A" stroke="${OL}" stroke-width="2.5"/>`).join('') + `<path d="M8,108 q8,8 2,18" fill="none" stroke="${OL}" stroke-width="2.5"/>` +
    `<path d="M-90,318 Q0,337 90,318" fill="none" stroke="#B9A67A" stroke-width="7" stroke-dasharray="14 8"/></g>`;
}
function functionCardSVG(emoji, text, col = '#F7C548', w = 210) {
  return `<rect x="${-w / 2 + 5}" y="-49" width="${w}" height="108" rx="18" fill="${OL}" opacity=".18"/><rect x="${-w / 2}" y="-54" width="${w}" height="108" rx="18" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M${-w / 2 + 2},-24 V-36 Q${-w / 2 + 2},-52 ${-w / 2 + 18},-52 H${w / 2 - 18} Q${w / 2 - 2},-52 ${w / 2 - 2},-36 V-24 Z" fill="${col}"/>` +
    `<text y="12" text-anchor="middle" font-size="34">${emoji}</text><text y="44" text-anchor="middle" font-family="Inter" font-weight="900" font-size="27" fill="${C.text}">${text}</text>`;
}
// fourLooksScreen(id, looks): app screen for phoneSVG(…, 560, 1000): four outfit tiles (2x2) `${id}-t0..3` (hidden), each
// [svg, function name, outfit name] with "Rent ✓". Mystery header with `${id}-real` to flip in.
function fourLooksScreen(id, looks, title = 'Papa ke liye 🤵') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-330" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">${title}</text>` +
    looks.map(([g, fn, nm], i) => { const x = i % 2 ? 122 : -122, y = i < 2 ? -112 : 268;
      return `<g transform="translate(${x},${y})"><g id="${id}-t${i}" opacity="0"><rect x="-114" y="-178" width="228" height="360" rx="22" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-100" y="-164" width="200" height="206" rx="14" fill="#F7E3D3"/>${g}` +
        `<text y="72" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="${C.text}">${fn}</text><text y="102" text-anchor="middle" font-family="Inter" font-weight="700" font-size="22" fill="#7A6A5E">${nm}</text>` +
        `<rect x="-68" y="118" width="136" height="48" rx="24" fill="${C.emerald}"/><text y="151" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="#fff">Rent ✓</text></g></g>`; }).join('');
}

// ===== Mummy ka dhoop ritual (2026-12-28) =====
// terraceBG(id): a sunny home terrace: sky, sun `${id}-sun`, far buildings, a water tank, a parapet wall, tiled floor at FLOOR.
// clotheslineSVG(id, y, items, sc): a rope across the frame with hangers `${id}-i${n}` (sway them); items = lehenga looks or
// { saree: true, c, d, b }. drapedSareeSVG(c, b, w, h): a saree spread over a wall, top-left at (0,0). stairsSVG(x, n): steps
// climbing to the right. naphthaleneSVG(): white mothballs. charpaiSVG(id, n): a rope cot with papads `${id}-p${i}`, feet at (0,0).
// wakeClockSVG(id): an alarm clock at 7:00. lehengaGridScreen(id, looks): app screen, ten small tiles `${id}-t${i}`.
function terraceBG(id) {
  let s = `<rect width="${W}" height="${H}" fill="#A9DDF2"/><rect y="420" width="${W}" height="600" fill="#CDEBF5"/><g transform="translate(930,250)"><g id="${id}-sun"><circle r="150" fill="#FFE68A" opacity=".45"/><circle r="92" fill="#FFD23F" stroke="${OL}" stroke-width="5"/></g></g>`;
  [[0, 640, 190, '#E7D5BE'], [200, 720, 150, '#DDC6A8'], [720, 700, 170, '#E3CFB4'], [900, 620, 200, '#D9C2A6']].forEach(([x, y, w, c]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${FLOOR - y}" fill="${c}"/>` + [0, 1, 2].map(r => [0, 1].map(k => `<rect x="${x + 28 + k * (w / 2)}" y="${y + 40 + r * 90}" width="34" height="44" fill="#A9C4CF"/>`).join('')).join(''); });
  s += `<g transform="translate(445,690)"><rect x="-70" y="-90" width="140" height="130" rx="18" fill="#3F4650" stroke="${OL}" stroke-width="5"/><path d="M-70,-50 H70 M-70,-10 H70" stroke="#59616C" stroke-width="6"/><path d="M-50,40 V140 M50,40 V140" stroke="${OL}" stroke-width="10"/></g>`;
  s += `<rect x="-10" y="${FLOOR - 300}" width="${W + 20}" height="300" fill="#F3DFC0" stroke="${OL}" stroke-width="5"/><rect x="-10" y="${FLOOR - 326}" width="${W + 20}" height="36" fill="#E2C59B" stroke="${OL}" stroke-width="5"/>`;
  return s + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#C9744A"/><path d="M0,${FLOOR + 90} H${W} M0,${FLOOR + 230} H${W} M0,${FLOOR + 420} H${W} M200,${FLOOR} L90,${H} M540,${FLOOR} V${H} M880,${FLOOR} L990,${H}" stroke="#B2623B" stroke-width="6"/><rect x="-10" y="${FLOOR - 6}" width="${W + 20}" height="12" fill="${OL}" opacity=".5"/>`;
}
function clotheslineSVG(id, y, items, sc = .5) {
  const st = W / items.length;
  return `<path d="M-10,${y - 14} Q540,${y + 14} ${W + 10},${y - 14}" fill="none" stroke="${OL}" stroke-width="7"/>` + items.map((l, i) => `<g transform="translate(${(st * (i + .5)).toFixed(0)},${y - 4})"><g id="${id}-i${i}">${l.saree ? sareeHangerSVG(l.c, l.d, l.b, sc * .95) : `<g transform="translate(0,${98 * sc})">${lehengaHangerSVG('', l, sc)}</g>`}</g></g>`).join('');
}
function drapedSareeSVG(c, b = C.gold, w = 150, h = 210) {
  return `<path d="M0,0 H${w} V${h} Q${w * .75},${h + 16} ${w / 2},${h} T0,${h} Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M4,${h - 28} Q${w * .25},${h - 14} ${w / 2},${h - 28} T${w - 4},${h - 28}" fill="none" stroke="${b}" stroke-width="14"/><path d="M${w * .33},6 V${h - 40} M${w * .66},6 V${h - 40}" stroke="#00000022" stroke-width="6"/>`;
}
function stairsSVG(x = 120, n = 6, w = 170, h = 62) {
  return [...Array(n)].map((_, i) => `<rect x="${x + i * w}" y="${FLOOR + 20 - (i + 1) * h}" width="${W}" height="${(i + 1) * h}" fill="${i % 2 ? '#D9B68C' : '#E6C79F'}" stroke="${OL}" stroke-width="5"/>`).join('');
}
function naphthaleneSVG() {
  return [[-52, 20, 30], [0, 26, 32], [54, 20, 30], [-26, -22, 30], [28, -22, 31]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FDFDFF" stroke="${OL}" stroke-width="5"/><circle cx="${x - 9}" cy="${y - 10}" r="7" fill="#DCE7F2"/>`).join('');
}
function charpaiSVG(id, n = 8, w = 520) {
  return [-w / 2 + 26, w / 2 - 26].map(x => `<rect x="${x - 14}" y="-190" width="28" height="190" rx="10" fill="${C.woodDark}" stroke="${OL}" stroke-width="5"/>`).join('') + `<path d="M${-w / 2 + 40},-250 H${w / 2 - 40} L${w / 2},-130 H${-w / 2} Z" fill="#FFF8EC" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><rect x="${-w / 2}" y="-134" width="${w}" height="26" rx="12" fill="${C.wood}" stroke="${OL}" stroke-width="5"/>` +
    [...Array(n)].map((_, i) => { const r = i < n / 2 ? 0 : 1, k = i % (n / 2); return `<g transform="translate(${(-w / 2 + 88 + k * (w - 176) / (n / 2 - 1)).toFixed(0)},${-218 + r * 50})"><g id="${id}-p${i}"><ellipse rx="44" ry="20" fill="#F4D58A" stroke="${OL}" stroke-width="4"/><g fill="#A9772E"><circle cx="-14" cy="-4" r="3"/><circle cx="10" cy="5" r="3"/><circle cx="18" cy="-6" r="3"/><circle cx="-4" cy="8" r="3"/></g></g></g>`; }).join('');
}
function wakeClockSVG(id) {
  return `<g id="${id}"><path d="M-60,-66 Q-92,-92 -62,-108 Q-30,-112 -26,-82 Z M60,-66 Q92,-92 62,-108 Q30,-112 26,-82 Z" fill="${C.gold}" stroke="${OL}" stroke-width="5"/><path d="M-46,64 L-64,92 M46,64 L64,92" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><circle r="80" fill="${C.red}" stroke="${OL}" stroke-width="6"/><circle r="62" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M0,0 V-46 M0,0 L-16,28" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><circle r="7" fill="${OL}"/></g>`;
}
function lehengaGridScreen(id, looks, title = 'Mere outfits 👗') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-334" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title}</text>` +
    looks.map((l, i) => `<g transform="translate(${i % 2 ? 122 : -122},${-236 + (i / 2 | 0) * 152})"><g id="${id}-t${i}" opacity="0"><rect x="-114" y="-70" width="228" height="142" rx="18" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-104" y="-60" width="96" height="122" rx="12" fill="#F7E3D3"/>${l.saree ? `<g transform="translate(-56,-54)">${sareeHangerSVG(l.c, l.d, l.b, .33)}</g>` : `<g transform="translate(-56,-22)">${lehengaHangerSVG('', l, .3)}</g>`}<rect x="0" y="-20" width="104" height="44" rx="22" fill="${C.emerald}"/><text x="52" y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff">Listed ✓</text></g></g>`).join('');
}

// ===== Mummy ki diary (2026-12-29) =====
// HAND_F = handwriting font. penSVG(): a blue pen, tip at (0,0). openDiarySVG(): an open fat red diary to hold (pages face us,
// 400x280, centred). closedDiarySVG(label): the red diary shut (210x270). diaryPageSVG(id, title, rows): a big diary page
// (860x700, centred); rows = [svg with its hook at (0,0) and ~110 tall, outfit, function], each `${id}-r${i}` with a tick
// `${id}-k${i}`, a new column `${id}-col` (KAMAAI) and "Booked" `${id}-b${i}` (all hidden). fullPageSVG(id): the last page, lines
// `${id}-l0..8` (hidden). openAlmariSVG(id, items): a wide open wardrobe (620x640, feet at (0,0)) with six outfits; tags
// `${id}-d${i}` (Dekha hua) and `${id}-n${i}` (NAYA) hidden. outfitGridScreen(id, items): app screen, six tiles `${id}-t${i}`.
const HAND_F = "Caveat, 'Segoe Print', 'Comic Sans MS', cursive";
function penSVG() {
  return `<g transform="rotate(35)"><path d="M0,0 L-9,-24 H9 Z" fill="#E8D3A5" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><rect x="-10" y="-130" width="20" height="108" rx="5" fill="#2F5BB7" stroke="${OL}" stroke-width="4"/><rect x="-10" y="-138" width="20" height="26" rx="6" fill="${C.gold}" stroke="${OL}" stroke-width="4"/></g>`;
}
function openDiarySVG() {
  let s = `<rect x="-212" y="-146" width="424" height="296" rx="20" fill="#B3121E" stroke="${OL}" stroke-width="6"/><path d="M0,-126 Q-100,-146 -196,-130 V132 Q-100,116 0,134 Q100,116 196,132 V-130 Q100,-146 0,-126 Z" fill="#FFFBEF" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M0,-126 V134" stroke="#C9B9A0" stroke-width="5"/>`;
  s += `<text x="-98" y="-52" text-anchor="middle" font-family="${HAND_F}" font-weight="800" font-size="50" fill="#B3121E">Riya ke</text><text x="-98" y="4" text-anchor="middle" font-family="${HAND_F}" font-weight="800" font-size="50" fill="#B3121E">outfits</text><text x="-98" y="80" text-anchor="middle" font-size="56">👗</text>`;
  return s + [0, 1, 2, 3].map(i => `<path d="M22,${-66 + i * 52} H136" stroke="#2F4BA8" stroke-width="8" stroke-linecap="round" opacity=".75"/><path d="M150,${-70 + i * 52} l10,12 l20,-26" fill="none" stroke="#1F7A4D" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
}
function closedDiarySVG(label = 'HISAAB') {
  return `<rect x="-97" y="-127" width="206" height="266" rx="12" fill="#FFFBEF" stroke="${OL}" stroke-width="5"/><rect x="-105" y="-135" width="206" height="266" rx="16" fill="#B3121E" stroke="${OL}" stroke-width="6"/><path d="M-74,-132 V128" stroke="#7E0C16" stroke-width="9"/><rect x="-54" y="-76" width="136" height="74" rx="10" fill="#FFF4C8" stroke="${OL}" stroke-width="4"/><text x="14" y="-28" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#B3121E">${label}</text><path d="M60,131 V168 L72,156 L84,168 V131" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`;
}
function pageBase(title, w = 860, h = 700) {
  return `<rect x="${-w / 2 - 16}" y="${-h / 2 - 16}" width="${w + 32}" height="${h + 32}" rx="30" fill="#B3121E" stroke="${OL}" stroke-width="8"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="18" fill="#FFFBEF" stroke="${OL}" stroke-width="5"/>` + [...Array(6)].map((_, i) => `<circle cx="${-w / 2 + 26}" cy="${-h / 2 + 70 + i * 112}" r="11" fill="#D8C7A6" stroke="${OL}" stroke-width="4"/>`).join('') +
    `<text x="0" y="${-h / 2 + 78}" text-anchor="middle" font-family="${HAND_F}" font-weight="800" font-size="62" fill="#B3121E">${title}</text><path d="M${-w / 2 + 56},${-h / 2 + 106} H${w / 2 - 24}" stroke="#B3121E" stroke-width="6"/>`;
}
function diaryPageSVG(id, title, rows) {
  return pageBase(title) + `<g id="${id}-col" opacity="0"><rect x="176" y="-238" width="238" height="572" rx="14" fill="#FFE7A8" stroke="${C.gold}" stroke-width="7"/><text x="295" y="-186" text-anchor="middle" font-family="${HAND_F}" font-weight="800" font-size="46" fill="#1F7A4D">KAMAAI</text></g>` +
    rows.map(([g, a, b], i) => { const y = -80 + i * 176; return `<g id="${id}-r${i}" opacity="0"><path d="M-374,${y + 88} H406" stroke="#D9C8A8" stroke-width="4"/><g transform="translate(-306,${y - 72})">${g}</g><text x="-226" y="${y - 4}" font-family="${HAND_F}" font-weight="800" font-size="48" fill="#22336B">${a}</text><text x="-226" y="${y + 52}" font-family="${HAND_F}" font-weight="600" font-size="36" fill="#6B4A33">${b}</text></g>` +
      `<g transform="translate(360,${y})"><g id="${id}-k${i}" opacity="0"><path d="M-28,2 L-6,26 L34,-28" fill="none" stroke="#1F7A4D" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(295,${y})"><g id="${id}-b${i}" opacity="0"><rect x="-104" y="-38" width="208" height="76" rx="38" fill="#1F7A4D" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">Booked ✓</text></g></g>`; }).join('');
}
function fullPageSVG(id, title = 'Aakhri panna') {
  const w = [520, 440, 560, 480, 540, 420, 550, 500, 460], c = ['#22336B', '#2F4BA8'];
  return pageBase(title) + w.map((x, i) => { const y = -196 + i * 62; return `<path d="M-374,${y + 26} H406" stroke="#D9C8A8" stroke-width="3"/><g id="${id}-l${i}" opacity="0"><path d="M-356,${y} ${[...Array(Math.floor(x / 40))].map((_, k) => `q10,${k % 3 ? -22 : -30} 20,0 q10,${k % 2 ? 16 : 10} 20,0`).join(' ')}" fill="none" stroke="${c[i % 2]}" stroke-width="7" stroke-linecap="round"/><path d="M330,${y - 4} l14,16 l28,-36" fill="none" stroke="#1F7A4D" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`; }).join('');
}
function openAlmariSVG(id, items) {
  return `<rect x="-322" y="-660" width="644" height="660" rx="14" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><rect x="-298" y="-636" width="596" height="612" rx="8" fill="#5A4526"/><path d="M-298,-326 H298" stroke="${C.wood}" stroke-width="22"/><path d="M-290,-606 H290 M-290,-296 H290" stroke="${C.goldTan}" stroke-width="9"/><rect x="-340" y="-684" width="680" height="34" rx="10" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    items.map((g, i) => `<g transform="translate(${-196 + (i % 3) * 196},${i < 3 ? -602 : -292})">${g}<g transform="translate(0,120) scale(.86)"><g id="${id}-d${i}" opacity="0">${seenTagSVG('Dekha hua')}</g><g id="${id}-n${i}" opacity="0"><rect x="-82" y="32" width="164" height="54" rx="27" fill="#1F7A4D" stroke="${OL}" stroke-width="4"/><text y="69" text-anchor="middle" font-family="Inter" font-weight="900" font-size="29" fill="#fff">NAYA ✨</text></g></g></g>`).join('');
}
function outfitGridScreen(id, items, title = 'Mere outfits 👗') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-334" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title}</text>` +
    items.map((g, i) => `<g transform="translate(${i % 2 ? 122 : -122},${-188 + (i / 2 | 0) * 250})"><g id="${id}-t${i}" opacity="0"><rect x="-114" y="-116" width="228" height="236" rx="20" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-102" y="-104" width="204" height="152" rx="14" fill="#F7E3D3"/><g transform="translate(0,-94)">${g}</g><rect x="-66" y="60" width="132" height="46" rx="23" fill="${C.emerald}"/><text y="92" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="#fff">Listed ✓</text></g></g>`).join('');
}

// ===== Pehli baar saree (2026-12-30) =====
// tangleSVG(id, c, d, b): six metres of saree wound badly round a standing person (person's own coordinates: put it in a
// group with the same translate + scale as stand()); the falling end is `${id}-pallu`. sareePileSVG(c, d, b): a fallen heap,
// (0,0) = floor. tutorialPhoneSVG(n): a phone on its side playing "Saree tutorial" (260x150, centred). foldedAlmariSVG(id,
// sarees): an open wardrobe (560x600, feet at (0,0)) with four folded sarees `${id}-f0..3`, sarees = [[c, border], …].
// readySareeScreen(id, c, d, b): app page of a ready-to-wear saree, ticks `${id}-t0..2`, "Rent ✓" `${id}-rent`, `${id}-real`.
// feeBannerSVG(id): hanging board "Apna outfit list karo / ₹49 / per outfit" (`${id}-fee` pops); ₹49 = the real listing fee.
function tangleSVG(id, c, d, b = C.gold) {
  // wide flat cloth, not bands (teammate, 2026-12-31: "looks like rope"): crooked skirt, lopsided pleat fan, chest drape, bunched waist, long pallu
  const sh = (p, f = c) => `<path d="${p}" fill="${f}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  const fold = (p, w = 7) => `<path d="${p}" fill="none" stroke="${d}" stroke-width="${w}" stroke-linecap="round"/>`;
  const zari = (p, w = 13) => `<path d="${p}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linejoin="round"/>`;
  return sh('M-116,-6 Q-140,150 -214,318 Q-300,340 -330,372 Q-200,392 -90,366 Q40,396 176,300 Q142,150 118,-6 Z') + zari('M-324,366 Q-200,382 -92,356 Q40,384 172,292') + fold('M-84,20 Q-104,170 -178,330 M-52,30 Q-60,180 -96,340 M94,20 Q104,150 138,296 M-214,330 Q-250,340 -280,362') +
    sh('M-34,10 L-70,306 L-28,340 L4,300 L36,352 L66,296 L104,322 L118,262 L40,6 Z') + fold('M-20,24 L-28,328 M2,24 L6,292 M16,24 L38,340 M26,20 L68,288 M34,16 L104,308') + zari('M-68,298 L-28,330 L4,290 L36,342 L66,286 L104,312', 10) +
    sh('M-118,14 Q-126,-60 -106,-112 Q-30,-150 24,-268 L112,-250 Q124,-140 116,14 Z') + fold('M-92,-84 Q10,-130 58,-254 M-100,-46 Q30,-100 86,-240 M-96,-10 Q50,-60 106,-190 M-20,0 Q70,-40 112,-110') + zari('M-104,-108 Q-28,-146 28,-262') +
    sh('M-206,-214 Q-160,-252 -104,-226 Q-118,-90 -70,-20 L-116,40 Q-176,60 -206,10 Q-240,-90 -206,-214 Z') + fold('M-184,-216 Q-206,-80 -168,24 M-156,-226 Q-168,-90 -132,20 M-128,-224 Q-142,-90 -100,4') + zari('M-200,-212 Q-232,-90 -200,8 Q-174,50 -120,34', 11) +
    sh('M-136,-22 Q-100,-46 -64,-22 Q-30,-50 6,-20 Q44,-48 78,-22 Q110,-44 136,-14 Q146,22 124,44 Q90,28 62,50 Q26,26 -8,52 Q-46,28 -78,50 Q-112,30 -134,40 Q-150,8 -136,-22 Z') + fold('M-104,-22 Q-96,8 -108,32 M-62,-14 Q-52,14 -64,38 M-26,-26 Q-18,8 -30,34 M10,-12 Q20,14 8,40 M48,-28 Q58,6 46,34 M86,-14 Q96,10 86,30', 6) +
    `<g id="${id}-pallu">` + sh('M22,-268 Q80,-304 128,-252 Q196,-190 214,-40 Q232,140 300,300 L150,344 Q120,180 122,20 Q118,-150 22,-268 Z') + fold('M70,-266 Q150,-170 158,0 Q164,160 206,320 M104,-262 Q182,-170 190,-10 Q202,150 252,306') + zari('M128,-248 Q190,-186 207,-38 Q226,140 292,298', 11) + `<path d="M292,280 L145,324 M284,254 L141,296" stroke="${b}" stroke-width="15"/><path d="M300,300 l5,24 M270,309 l5,24 M240,318 l5,24 M210,327 l5,24 M180,336 l5,24 M154,343 l5,24" stroke="${b}" stroke-width="6" stroke-linecap="round"/></g>`;
}
function sareePileSVG(c, d, b = C.gold) {
  return `<path d="M-210,0 Q-220,-46 -150,-52 Q-120,-104 -50,-82 Q0,-124 60,-84 Q130,-100 150,-50 Q220,-44 210,0 Q0,24 -210,0 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-150,-44 Q-90,-10 -50,-70 M-20,-14 Q40,-30 60,-76 M80,-8 Q130,-20 146,-44" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round"/><path d="M-204,-4 Q0,18 204,-4" fill="none" stroke="${b}" stroke-width="10"/>`;
}
function tutorialPhoneSVG(n = '20/20') {
  return `<rect x="-136" y="-84" width="272" height="168" rx="22" fill="#23232B" stroke="${OL}" stroke-width="5"/><rect x="-120" y="-70" width="240" height="140" rx="10" fill="#F7E3D3"/><text y="-36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="${C.text}">Saree tutorial</text><circle cy="4" r="26" fill="${C.red}" stroke="${OL}" stroke-width="4"/><path d="M-8,-9 L14,4 L-8,17 Z" fill="#fff"/><text y="58" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="${C.red}">Video ${n}</text>`;
}
function foldedAlmariSVG(id, sarees) {
  return `<rect x="-284" y="-610" width="568" height="610" rx="14" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><rect x="-262" y="-588" width="524" height="564" rx="8" fill="#5A4526"/><rect x="-302" y="-634" width="604" height="34" rx="10" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` + [-314, -40].map(y => `<path d="M-262,${y} H262" stroke="${C.wood}" stroke-width="24"/>`).join('') +
    sarees.map(([c, b], i) => `<g transform="translate(${i % 2 ? 130 : -130},${i < 2 ? -382 : -108})"><g id="${id}-f${i}">${foldedSilkSVG(c, b, 1.08)}</g></g>`).join('');
}
function readySareeScreen(id, c, d, b = C.gold) {
  const tick = (i, y, tx) => `<g id="${id}-t${i}" opacity="0"><rect x="-236" y="${y}" width="472" height="70" rx="35" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="-198" cy="${y + 35}" r="22" fill="${C.emerald}"/><path d="M-208,${y + 35} l8,9 l14,-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="-162" y="${y + 47}" font-family="Inter" font-weight="900" font-size="33" fill="${C.text}">${tx}</text></g>`;
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><rect x="-236" y="-366" width="472" height="446" rx="24" fill="#FBE4E9" stroke="${OL}" stroke-width="4"/><g transform="translate(0,56)">${sareeMannequinSVG(c, d, b, c, .66)}</g>` +
    `<text x="0" y="134" text-anchor="middle" font-family="Inter" font-weight="900" font-size="37" fill="${C.text}">Ready-to-wear saree</text>` + tick(0, 164, 'Pleats pre-stitched') + tick(1, 248, 'Pallu pehle se set') + `<g transform="translate(0,398)"><rect x="-236" y="-46" width="472" height="92" rx="46" fill="${C.red}" stroke="${OL}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="#fff">Rent karo</text><g id="${id}-rent" opacity="0"><rect x="-236" y="-46" width="472" height="92" rx="46" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="#fff">Rent ✓</text></g></g>`;
}
function feeBannerSVG(id) {
  return `<path d="M-250,-250 V-420 M250,-250 V-420" stroke="${C.goldTan}" stroke-width="10"/><rect x="-400" y="-260" width="800" height="560" rx="44" fill="${C.cream}" stroke="${C.gold}" stroke-width="14"/><rect x="-372" y="-232" width="744" height="504" rx="30" fill="none" stroke="${C.red}" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/><text y="-130" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="${C.text}">Apna outfit LIST karo</text><g transform="translate(0,60)"><g id="${id}-fee"><text y="58" text-anchor="middle" font-family="Inter" font-weight="900" font-size="230" fill="${C.red}">₹49</text><text y="164" text-anchor="middle" font-family="Inter" font-weight="800" font-size="52" fill="#6B4A33">per outfit</text></g></g>`;
}

// ===== Husband ko laga naukri (2026-12-31) =====
// jobPartyBG(id, text): a decorated living room: bunting, a big banner card (text), balloon bunches both sides (`${id}-b1/-b2`).
// jobCakeSVG(lines): a wide two-tier cake with a message plaque (3 short lines), base (0,0), ~420 wide. laptopRentScreen(id,
// cards): inner for laptopFrontSVG (760x480): "? ? ?" bar (`${id}-real` = Anokhi Reet) and lehenga cards, "Booked ✓"
// `${id}-b<i>` hidden; cards = [[svg hook at (0,0) ~190 tall, name], …]. companySignSVG(text): an office name board.
function jobPartyBG(id, text = 'NEW JOB PARTY 🎉') {
  const cols = ['#F06A9A', '#F2C14E', '#4FB0C6', '#7CC47F', '#C9A6E8'];
  return `<rect width="${W}" height="${H}" fill="#FFF1D9"/><rect y="${FLOOR - 230}" width="${W}" height="230" fill="#FBE0C0"/><rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#A77A4C"/><path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="6"/>` + [90, 200, 310].map(k => `<path d="M0,${FLOOR + k} H${W}" stroke="#946A40" stroke-width="4"/>`).join('') +
    `<path d="M0,120 Q540,330 1080,120" fill="none" stroke="${OL}" stroke-width="5"/>` + [...Array(11)].map((_, i) => { const x = 60 + i * 96, y = 120 + 105 * (1 - ((x - 540) / 540) ** 2); return `<path d="M${x - 32},${y} H${x + 32} L${x},${y + 62} Z" fill="${cols[i % 5]}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; }).join('') +
    `<g transform="translate(95,800) scale(.8)">${balloonBunchSVG(id + '-b1')}</g><g transform="translate(985,800) scale(.8)">${balloonBunchSVG(id + '-b2', ['#4FB0C6', '#F06A9A', '#F2C14E', '#7CC47F', '#E2384D'])}</g>` +
    (text ? `<rect x="290" y="470" width="500" height="92" rx="24" fill="${C.red}" stroke="${C.gold}" stroke-width="8"/><text x="540" y="531" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="#fff">${text}</text>` : '');
}
function jobCakeSVG(lines = ['Congratulations', 'on your NEW JOB,', 'Nisha!']) {
  const drip = (x0, x1, y) => { let p = `M${x0},${y}`; for (let x = x0; x < x1; x += 40) p += ` q20,34 40,0`; return `<path d="${p}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`; };
  return `<rect x="-230" y="0" width="460" height="22" rx="8" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/><rect x="-205" y="-190" width="410" height="190" rx="26" fill="#F7B9CB" stroke="${OL}" stroke-width="5"/>` + drip(-200, 200, -164) + `<rect x="-120" y="-270" width="240" height="88" rx="20" fill="#FFF2DF" stroke="${OL}" stroke-width="5"/>` + drip(-116, 116, -248) +
    [-60, 0, 60].map(x => `<rect x="${x - 6}" y="-318" width="12" height="50" rx="4" fill="#4FB0C6" stroke="${OL}" stroke-width="3"/><path d="M${x},-348 Q${x - 12},-326 ${x},-318 Q${x + 12},-326 ${x},-348 Z" fill="#F2B544" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<rect x="-184" y="-138" width="368" height="126" rx="18" fill="#fff" stroke="${C.gold}" stroke-width="6"/>` + lines.map((l, i) => `<text y="${-100 + i * 37}" text-anchor="middle" font-family="${HAND_F}" font-weight="800" font-size="${i === 1 ? 37 : 36}" fill="${i === 1 ? '#B3121E' : '#3B2418'}">${l}</text>`).join('');
}
function laptopRentScreen(id, cards) {
  const w = 760 / cards.length;
  return `<rect x="-380" y="-240" width="760" height="480" fill="${C.cream}"/><rect x="-380" y="-240" width="760" height="84" fill="${C.red}"/><text x="-346" y="-182" font-family="Inter" font-weight="900" font-size="44" fill="${C.cream}" letter-spacing="8">? ? ?</text><g id="${id}-real" opacity="0"><rect x="-380" y="-240" width="760" height="84" fill="${C.red}"/><text x="-346" y="-182" font-family="Inter" font-weight="900" font-size="44" fill="${C.cream}">Anokhi Reet</text></g>` +
    cards.map(([g, n], i) => `<g transform="translate(${-380 + w * (i + .5)},0)"><rect x="${-w / 2 + 14}" y="-136" width="${w - 28}" height="360" rx="22" fill="#fff" stroke="${OL}" stroke-width="4"/><g transform="translate(0,-112)">${g}</g><text y="128" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${n}</text><g id="${id}-b${i}" opacity="0"><rect x="-104" y="146" width="208" height="62" rx="31" fill="${C.emerald}"/><text y="189" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">Booked ✓</text></g></g>`).join('');
}
function companySignSVG(text = 'NISHA & CO.') {
  return `<rect x="-210" y="-50" width="420" height="100" rx="16" fill="#1F3D5C" stroke="${C.gold}" stroke-width="9"/><rect x="-216" y="-56" width="432" height="112" rx="20" fill="none" stroke="${OL}" stroke-width="4"/><text y="19" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="${C.gold}">${text}</text>`;
}

// ===== Transition reel, 3 outfits (2026-12-30) =====
// reelBoardSVG(id, sketches): a pinned storyboard (840x560, centred) with three sketch cards 1 → 2 → 3 (`${id}-c0..2`);
// sketches = [[svg hook at (0,0) ~230 tall, label], …]. reelFrameSVG(id): recording overlay for a full scene: corner marks,
// red REC dot `${id}-dot`, three progress bars `${id}-p0..2` (scale x with tf). rentRowsScreen(id, rows, title, badge): app
// page with up to 3 tall rows `${id}-r<i>` (hidden), badge `${id}-b<i>` (hidden), `${id}-real`; rows = [[svg ~190 tall, a, b], …].
function reelBoardSVG(id, sketches) {
  return `<rect x="-420" y="-280" width="840" height="560" rx="22" fill="#D9A86C" stroke="${C.woodDark}" stroke-width="20"/><rect x="-431" y="-291" width="862" height="582" rx="28" fill="none" stroke="${OL}" stroke-width="5"/><text y="-196" text-anchor="middle" font-family="${HAND_F}" font-weight="800" font-size="66" fill="#3B2418">Transition reel plan</text>` +
    sketches.map(([g, l], i) => `<g transform="translate(${-268 + i * 268},48)"><g id="${id}-c${i}"><rect x="-114" y="-192" width="228" height="384" rx="10" fill="#FFFBEF" stroke="${OL}" stroke-width="5" transform="rotate(${[-2, 1.5, -1][i]})"/><circle cy="-186" r="13" fill="${C.red}" stroke="${OL}" stroke-width="4"/><g transform="translate(0,-148)">${g}</g><text y="164" text-anchor="middle" font-family="${HAND_F}" font-weight="800" font-size="42" fill="#B3121E">${l}</text></g></g>`).join('') +
    [-134, 134].map(x => `<path d="M${x - 24},48 h44 m-16,-16 l18,16 l-18,16" fill="none" stroke="#3B2418" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
}
function reelFrameSVG(id) {
  const c = (x, y, a, b) => `<path d="M${x},${y + b * 90} V${y} H${x + a * 90}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<g style="filter:drop-shadow(0 3px 5px #0009)">` + c(56, 470, 1, 1) + c(1024, 470, -1, 1) + c(56, 1240, 1, -1) + c(1024, 1240, -1, -1) + `<g id="${id}-dot"><circle cx="112" cy="526" r="17" fill="#F0303C"/></g><text x="142" y="540" font-family="Inter" font-weight="900" font-size="38" fill="#fff">REC</text></g>` +
    [0, 1, 2].map(i => `<rect x="${230 + i * 210}" y="438" width="196" height="16" rx="8" fill="#ffffff77"/><g transform="translate(${230 + i * 210},438)"><g id="${id}-p${i}"><rect width="196" height="16" rx="8" fill="${C.gold}"/></g></g>`).join('');
}
function rentRowsScreen(id, rows, title = 'Mere outfits 👗', badge = 'Rent ✓') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-326" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">${title}</text>` +
    rows.map(([g, a, b], i) => `<g transform="translate(0,${-172 + i * 248})"><g id="${id}-r${i}" opacity="0"><rect x="-240" y="-114" width="480" height="230" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-226" y="-100" width="190" height="202" rx="16" fill="#F7E3D3"/><g transform="translate(-131,-90)">${g}</g><text x="-16" y="-48" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">${a}</text><text x="-16" y="-4" font-family="Inter" font-weight="800" font-size="34" fill="#6B4A33">${b}</text><g id="${id}-b${i}" opacity="0"><rect x="-18" y="28" width="200" height="60" rx="30" fill="${C.emerald}"/><text x="82" y="70" text-anchor="middle" font-family="Inter" font-weight="900" font-size="33" fill="#fff">${badge}</text></g></g></g>`).join('');
}

// ===== Naye saal almari safai (2026-12-31) =====
// fireworksSVG(id, spots): bursts `${id}-f<i>` for a night sky, spots = [[x, y, colour, r], …]; fireworksAnim(id, n, t, t0)
// makes them bloom and fade again and again. optionCardsSVG(id, items): stacked choice cards (430x150 each, centred), items =
// [[emoji, label], …]; `${id}-c<i>` cards, `${id}-x<i>` red cross and `${id}-k<i>` green tick (both hidden, pop them in).
function fireworksSVG(id, spots) {
  return spots.map(([x, y, col, r], i) => `<g transform="translate(${x},${y})"><g id="${id}-f${i}" opacity="0">` + [...Array(14)].map((_, k) => { const a = k * Math.PI / 7, c = Math.cos(a), q = Math.sin(a); return `<path d="M${(c * r * .35).toFixed(1)},${(q * r * .35).toFixed(1)} L${(c * r * .86).toFixed(1)},${(q * r * .86).toFixed(1)}" stroke="${k % 2 ? col : '#FFF3C4'}" stroke-width="9" stroke-linecap="round"/><circle cx="${(c * r).toFixed(1)}" cy="${(q * r).toFixed(1)}" r="8" fill="${col}"/>`; }).join('') + `</g></g>`).join('');
}
function fireworksAnim(id, n, t, t0) { for (let i = 0; i < n; i++) { const k = t - t0 - i * .28, f = k < 0 ? -1 : (k % 1.5) / 1.5; op($(`${id}-f${i}`), f < 0 ? 0 : f < .55 ? 1 : Math.max(0, 1 - (f - .55) / .4)); tf($(`${id}-f${i}`), 0, Math.max(0, f) * 24, f < 0 ? .1 : .15 + .85 * E.out(Math.min(1, f / .5)), i * 11); } }
function optionCardsSVG(id, items) {
  return items.map(([e, l], i) => `<g transform="translate(0,${(i - (items.length - 1) / 2) * 180})"><g id="${id}-c${i}" opacity="0"><rect x="-225" y="-75" width="450" height="150" rx="30" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="-150" y="27" text-anchor="middle" font-size="78">${e}</text><text x="-88" y="20" font-family="Inter" font-weight="900" font-size="50" fill="${C.text}">${l}</text><g transform="translate(176,0)"><g id="${id}-x${i}" opacity="0"><circle r="38" fill="#D7263D" stroke="${OL}" stroke-width="5"/><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g><g id="${id}-k${i}" opacity="0"><circle r="38" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><path d="M-16,1 l11,13 l21,-27" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g></g></g></g>`).join('');
}
// outfitMountainSVG(w): a big heap of real outfits (draped cloths with borders and folds), base centred on (0,0), w wide,
// about .46 w tall. Use this, not clothesPileSVG, for wedding clothes on a bed or floor.
function outfitMountainSVG(w = 800) {
  const cols = [['#F0619A', '#C93F78', '#F7D774'], ['#2546B8', '#182F85', '#F2C14E'], ['#F2C230', '#CF9C16', '#C0262D'], ['#2E8B57', '#1F6B42', '#F7D774'], ['#C0262D', '#8E1520', '#F2C14E'], ['#9B7BD0', '#7859AD', '#FFFFFF'], ['#2F9E9A', '#1F7572', '#F7D774'], ['#F4A98A', '#D07F5E', '#FFF3D6']];
  const rows = [[.40, .24, 1], [.31, .27, 3], [.21, .29, 4], [.11, .30, 5], [.02, .29, 6]], h = w * .15; let s = '', n = 0;
  rows.forEach(([y, cw, k], r) => { for (let i = 0; i < k; i++) {
    const [c, dk, b] = cols[(n++ * 3 + r) % 8], W2 = w * cw / 2, span = w * (1 - y * 1.75) - w * cw * .72, x = k === 1 ? 0 : -span / 2 + span * i / (k - 1), rot = (x / w) * 46 + ((n * 37) % 9 - 4);
    s += `<g transform="translate(${x.toFixed(1)},${(-w * y - h * .1).toFixed(1)}) rotate(${rot.toFixed(1)})"><path d="M${-W2},${h * .12} Q${-W2 * .92},${-h * .62} ${-W2 * .3},${-h * .6} Q${W2 * .1},${-h * .82} ${W2 * .5},${-h * .55} Q${W2 * 1.02},${-h * .45} ${W2},${h * .14} Q${W2 * .5},${h * .42} 0,${h * .28} Q${-W2 * .5},${h * .44} ${-W2},${h * .12} Z" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M${-W2 * .93},${h * .02} Q${-W2 * .5},${h * .3} 0,${h * .15} Q${W2 * .5},${h * .28} ${W2 * .93},${h * .03}" fill="none" stroke="${b}" stroke-width="${(w * .012).toFixed(1)}" stroke-linecap="round"/><path d="M${-W2 * .5},${-h * .42} Q${-W2 * .42},${-h * .15} ${-W2 * .55},${h * .04} M${-W2 * .02},${-h * .5} Q${W2 * .06},${-h * .2} ${-W2 * .04},${h * .02} M${W2 * .5},${-h * .4} Q${W2 * .42},${-h * .15} ${W2 * .52},${h * .02}" fill="none" stroke="${dk}" stroke-width="5" stroke-linecap="round"/></g>`; } });
  return s;
}
// wornGridScreen(id, looks, title): app page with four big listing photos of a person WEARING the outfit (teammate, 2026-12-31:
// listings show worn photos, not hangers or mannequins); looks = [[person look, wall colour], …]; tiles `${id}-t<i>` hidden,
// `${id}-real` header. Call wornGridPose(id, n) in upd to pose the people in the photos.
function wornGridScreen(id, looks, title = 'Mere outfits 👗') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-334" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title}</text>` +
    looks.map(([o, bg], i) => `<g transform="translate(${i % 2 ? 124 : -124},${-124 + (i / 2 | 0) * 390})"><g id="${id}-t${i}" opacity="0"><rect x="-118" y="-186" width="236" height="374" rx="22" fill="#fff" stroke="${OL}" stroke-width="4"/><clipPath id="${id}-cp${i}"><rect x="-106" y="-174" width="212" height="290" rx="14"/></clipPath><g clip-path="url(#${id}-cp${i})"><rect x="-106" y="-174" width="212" height="290" fill="${bg}"/><rect x="-106" y="76" width="212" height="40" fill="#00000018"/><g transform="translate(0,-12) scale(.29)">${person(id + '-m' + i, o)}</g></g><rect x="-74" y="128" width="148" height="48" rx="24" fill="${C.emerald}"/><text y="161" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">Listed ✓</text></g></g>`).join('');
}
function wornGridPose(id, n) {
  const P4 = [{ L: [9, -14], R: [58, -128] }, { L: [12, -96], R: [12, -96] }, { L: [58, -128], R: [9, -14] }, { L: [9, -14], R: [118, 42] }];
  for (let i = 0; i < n; i++) life(id + '-m' + i, 1 + i, Object.assign({ mouth: 'grin', brows: 'up', look: [0, 0], tilt: i % 2 ? 3 : -3, hL: 'open', hR: 'open', sway: 0, seed: 3 + i }, P4[i % 4]));
}

// ===== Same colour clash (2026-12-31) =====
// wornPhotoSVG(id, look, w, h, wall, sc): a photo print (white border) centred on (0,0) of a full-body person `${id}-m` WEARING
// an outfit; pose them with life(id + '-m', …) in upd.
function wornPhotoSVG(id, look, w = 260, h = 340, wall = '#CFE6F2', sc = (h - 40) / 960) {
  return `<g id="${id}"><rect x="${-w / 2 + 6}" y="${-h / 2 + 8}" width="${w}" height="${h}" rx="14" fill="${OL}" opacity=".2"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
    `<clipPath id="${id}-pc"><rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="8"/></clipPath><g clip-path="url(#${id}-pc)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${wall}"/><rect x="${-w / 2}" y="${h / 2 - 60}" width="${w}" height="60" fill="#00000018"/>` +
    `<g transform="translate(0,${28 * sc}) scale(${sc})">${person(id + '-m', look)}</g></g></g>`;
}
// socialStoryScreen(id, look, name, caption, wall): a generic full-screen story (no logo) for phoneSVG(…, 560, 1000, inner):
// progress bar `${id}-bar` (scale x 0…1), avatar + name, a full-body person `${id}-m` wearing the outfit, a caption pill.
function socialStoryScreen(id, look, name = 'tanya ✨', caption = 'Ready for bhai ki shaadi ❤️', wall = '#F6D7C3') {
  return `<clipPath id="${id}-sc"><rect x="-264" y="-484" width="528" height="968" rx="42"/></clipPath><g clip-path="url(#${id}-sc)"><rect x="-264" y="-484" width="528" height="968" fill="${wall}"/><rect x="-264" y="300" width="528" height="184" fill="#00000018"/>` +
    [[-190, 60, 14], [200, -40, 10], [-200, -160, 10], [195, 170, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".6"/>`).join('') + `<g transform="translate(0,62) scale(.78)">${person(id + '-m', look)}</g></g>` +
    `<rect x="-236" y="-438" width="472" height="9" rx="5" fill="#fff" opacity=".55"/><g transform="translate(-236,-438)"><rect id="${id}-bar" width="472" height="9" rx="5" fill="#fff" transform="scale(.001,1)"/></g>` +
    `<circle cx="-204" cy="-390" r="30" fill="${C.pink}" stroke="#fff" stroke-width="5"/><text x="-204" y="-378" text-anchor="middle" font-size="30">💁‍♀️</text><text x="-160" y="-379" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${name}</text>` +
    `<rect x="-240" y="386" width="480" height="70" rx="35" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="431" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">${caption}</text>`;
}
// clothesRailSVG(id, items, w, h): a standing metal rail, base on (0,0); each item hangs in `${id}-i<i>` (hook at its (0,0))
function clothesRailSVG(id, items, w = 640, h = 560) {
  return `<path d="M${-w / 2},0 V${-h} H${w / 2} V0 M${-w / 2 - 40},0 h80 M${w / 2 - 40},0 h80" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M${-w / 2},0 V${-h} H${w / 2} V0" fill="none" stroke="#C9CED6" stroke-width="11" stroke-linejoin="round"/>` +
    items.map((g, i) => `<g transform="translate(${-w / 2 + (i + .5) * w / items.length},${-h})"><g id="${id}-i${i}">${g}</g></g>`).join('');
}

// ===== Didi ke lehenge maayke mein (2026-12-31) =====
// taggedAlmariSVG(id, items, tags): openAlmariSVG with a warm glow `${id}-glow` and a function tag `${id}-g<i>` (hidden, pop it) on
// each of the six outfits. Feet at (0,0), 680 x 684.
function taggedAlmariSVG(id, items, tags) {
  return `<g id="${id}-glow" opacity=".6"><circle cy="-340" r="470" fill="url(#glow)"/></g>` + openAlmariSVG(id, items) +
    tags.map((x, i) => `<g transform="translate(${-196 + (i % 3) * 196},${i < 3 ? -372 : -62})"><g id="${id}-g${i}" opacity="0"><rect x="-92" y="-28" width="184" height="56" rx="28" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">${x}</text></g></g>`).join('');
}
// wornGrid6Screen(id, looks, title): like wornGridScreen but six smaller listing photos (2 x 3); tiles `${id}-t<i>`, header `${id}-real`;
// pose with wornGridPose(id, 6).
function wornGrid6Screen(id, looks, title = 'Mere outfits 👗') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-334" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title}</text>` +
    looks.map(([o, bg], i) => `<g transform="translate(${i % 2 ? 122 : -122},${-184 + (i / 2 | 0) * 262})"><g id="${id}-t${i}" opacity="0"><rect x="-114" y="-126" width="228" height="252" rx="20" fill="#fff" stroke="${OL}" stroke-width="4"/><clipPath id="${id}-cp${i}"><rect x="-104" y="-116" width="208" height="190" rx="12"/></clipPath><g clip-path="url(#${id}-cp${i})"><rect x="-104" y="-116" width="208" height="190" fill="${bg}"/><rect x="-104" y="50" width="208" height="24" fill="#00000018"/><g transform="translate(0,-14) scale(.19)">${person(id + '-m' + i, o)}</g></g><rect x="-66" y="80" width="132" height="38" rx="19" fill="${C.emerald}"/><text y="108" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="#fff">Listed ✓</text></g></g>`).join('');
}
// incomingCallScreen(name): generic incoming-call page for phoneSVG(…, 560, 1000, inner): photo circle, name, green and red buttons
function incomingCallScreen(id, name = 'Didi 💕', look) {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#2B2440"/><clipPath id="${id}-cc"><circle cy="-140" r="150"/></clipPath><circle cy="-140" r="162" fill="${C.gold}" stroke="${OL}" stroke-width="5"/><g clip-path="url(#${id}-cc)"><rect x="-150" y="-290" width="300" height="300" fill="#F9D9E3"/><g transform="translate(0,120) scale(.72)">${person(id + '-m', look)}</g></g>` +
    `<text y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#fff">${name}</text><text y="156" text-anchor="middle" font-family="Inter" font-weight="700" font-size="34" fill="#D8D2E8">Incoming call…</text>` +
    [[-120, '#E23D3D', 135], [120, '#25A55F', 0]].map(([x, c, r]) => `<g transform="translate(${x},330)"><circle r="64" fill="${c}" stroke="${OL}" stroke-width="5"/><g transform="rotate(${r})"><path d="M-24,-24 Q-30,8 0,24 Q18,32 28,22 L14,6 L4,12 Q-10,4 -12,-10 L-4,-18 L-14,-32 Z" fill="#fff"/></g></g>`).join('');
}

// ===== Mummy ki pehli kamaai (2027-01-01) =====
// bothHandsPhoneSVG(id, skin): a phone held at the chest with both thumbs on it, centred on (0,0), 150 x 230; screen shows a bell
// and `${id}-ok` (green tick, hidden). Pair with CLASP arms. cookStationSVG(id): small gas counter with a steaming pot, base (0,0),
// steam `${id}-st`. jhaaduSVG(): a broom, grip at (0,0). bookingNotifScreen(id, date): lock screen for phoneSVG(…, 560, 1000,
// inner) with a date and a big "Booking confirmed ✓" card `${id}-n` (hidden).
function bothHandsPhoneSVG(id, skin = '#BE8058') {
  return `<g id="${id}"><rect x="-75" y="-115" width="150" height="230" rx="22" fill="#23232B" stroke="${OL}" stroke-width="5"/><rect x="-63" y="-100" width="126" height="200" rx="12" fill="#FFF6E3"/><text y="-22" text-anchor="middle" font-size="58">🔔</text><g transform="translate(0,42)"><g id="${id}-ok" opacity="0"><circle r="38" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M-18,0 l13,15 l23,-28" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g></g>` +
    [-1, 1].map(s => `<g transform="translate(${s * 72},62) rotate(${s * -24})"><ellipse rx="17" ry="32" fill="${skin}" stroke="${OL}" stroke-width="4"/></g>`).join('') + `</g>`;
}
function cookStationSVG(id) {
  return `<rect x="-85" y="-190" width="170" height="190" rx="8" fill="#C9955E" stroke="${OL}" stroke-width="${OW}"/><rect x="-95" y="-212" width="190" height="26" rx="6" fill="#E8E1D3" stroke="${OL}" stroke-width="${OW}"/><rect x="-62" y="-232" width="124" height="20" rx="5" fill="#2E2E33" stroke="${OL}" stroke-width="4"/><path d="M-24,-234 q8,-16 14,0 q8,-18 14,0 q8,-16 14,0" fill="#F2A03D"/>` +
    `<path d="M-56,-300 H56 V-262 Q56,-240 30,-240 H-30 Q-56,-240 -56,-262 Z" fill="#B8BEC8" stroke="${OL}" stroke-width="5"/><path d="M-76,-292 h20 M56,-292 h20" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><g id="${id}-st" opacity=".8"><path d="M-24,-316 q-14,-22 0,-42 q14,-20 0,-40 M20,-316 q-14,-22 0,-42 q14,-20 0,-40" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`;
}
function jhaaduSVG() {
  return `<path d="M0,-40 V70" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M0,-40 V70" stroke="#C0262D" stroke-width="12" stroke-linecap="round"/><path d="M-12,66 L-46,230 Q0,250 46,230 L12,66 Z" fill="#E3C06A" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-6,80 L-24,226 M0,80 V232 M6,80 L24,226" stroke="#B8923E" stroke-width="5"/><path d="M-14,86 H14" stroke="#C0262D" stroke-width="10"/>`;
}
function bookingNotifScreen(id, date = '1 January 2027') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#5B2A4A"/><clipPath id="${id}-bg"><rect x="-264" y="-484" width="528" height="968" rx="42"/></clipPath><g clip-path="url(#${id}-bg)"><circle cx="150" cy="-330" r="190" fill="#F2C14E" opacity=".18"/><circle cx="-190" cy="330" r="230" fill="#F0619A" opacity=".18"/></g><text y="-250" text-anchor="middle" font-family="Inter" font-weight="900" font-size="120" fill="#fff">11:00</text><text y="-180" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#FBE3C0">${date} 🎆</text>` +
    `<g transform="translate(0,20)"><g id="${id}-n" opacity="0"><rect x="-236" y="-120" width="472" height="240" rx="36" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-172" cy="-58" r="36" fill="${C.red}" stroke="${OL}" stroke-width="4"/><text x="-172" y="-43" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="#fff">?</text><text x="-118" y="-46" font-family="Inter" font-weight="800" font-size="36" fill="#655C57">? ? ? · abhi</text><text y="36" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">Booking confirmed</text><text y="92" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="${C.emerald}">Shaadi ki saree ✓</text></g></g>`;
}

// ===== Sunday ko 3 functions (2026-12-31) =====
// dressingCarSVG(id, inner, col): a big family car facing right, wheels' bottom on y = 0, 680 x 390; `inner` hangs inside the back
// window (window centre (0,0), 215 x 130); a curtain `${id}-cur` covers it: carCurtain(id, k) with k = 1 closed, 0 open.
// dayPlannerSVG(id, day, events): a calendar page 560 x 600 centred on (0,0) with stacked events `${id}-e<i>` (hidden), events =
// [[time, label, colour], …]. wornRowsScreen(id, rows, title, badge): app page, one row per outfit with a photo of it being worn,
// rows = [[look, wall, name], …]; rows `${id}-r<i>`, badges `${id}-b<i>` (hidden), `${id}-real` header; pose with wornGridPose(id, n).
function dressingCarSVG(id, inner = '', col = '#C8443A') {
  return `<path d="M-340,-60 V-190 Q-336,-214 -300,-220 L-264,-362 Q-256,-388 -226,-388 H120 Q150,-388 168,-362 L232,-222 L310,-202 Q340,-192 340,-160 V-60 Q340,-40 318,-40 H-318 Q-340,-40 -340,-60 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M0,-358 H114 Q134,-358 144,-340 L196,-226 H0 Z" fill="#9FC3D6" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M24,-250 L70,-336 M54,-244 L100,-330" stroke="#fff" stroke-width="9" opacity=".6" stroke-linecap="round"/>` +
    `<clipPath id="${id}-wc"><rect x="-240" y="-358" width="215" height="132" rx="12"/></clipPath><rect x="-240" y="-358" width="215" height="132" rx="12" fill="#5A4526"/><g clip-path="url(#${id}-wc)"><g transform="translate(-132,-292)">${inner}</g><g transform="translate(-240,-358)"><g id="${id}-cur"><rect width="215" height="132" fill="#F0B84A"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${18 + i * 36},0 Q${8 + i * 36},66 ${18 + i * 36},132" fill="none" stroke="#C98F22" stroke-width="7"/>`).join('')}</g></g></g><rect x="-240" y="-358" width="215" height="132" rx="12" fill="none" stroke="${OL}" stroke-width="6"/>` +
    `<path d="M-12,-222 V-50 M-300,-150 H330" stroke="${OL}" stroke-width="4" opacity=".55"/><rect x="-70" y="-190" width="44" height="12" rx="6" fill="#F3E9DA" stroke="${OL}" stroke-width="3"/><rect x="24" y="-190" width="44" height="12" rx="6" fill="#F3E9DA" stroke="${OL}" stroke-width="3"/><rect x="304" y="-170" width="36" height="30" rx="8" fill="#FFF2B0" stroke="${OL}" stroke-width="4"/><rect x="-340" y="-170" width="22" height="36" rx="6" fill="#FF8A6B" stroke="${OL}" stroke-width="4"/>` +
    [-205, 205].map(x => `<circle cx="${x}" cy="-58" r="60" fill="#2A2522" stroke="${OL}" stroke-width="${OW}"/><circle cx="${x}" cy="-58" r="26" fill="#B8BEC8" stroke="${OL}" stroke-width="4"/>`).join('');
}
function carCurtain(id, k) { tf($(id + '-cur'), 0, 0, Math.max(.12, k), 0, 0, 0, 1); }
function dayPlannerSVG(id, day, events) {
  return `<rect x="-272" y="-288" width="560" height="600" rx="26" fill="${OL}" opacity=".2"/><rect x="-280" y="-300" width="560" height="600" rx="26" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><path d="M-280,-190 V-274 Q-280,-300 -254,-300 H254 Q280,-300 280,-274 V-190 Z" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` + [-150, 150].map(x => `<circle cx="${x}" cy="-306" r="14" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('') +
    `<text y="-222" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#fff" letter-spacing="6">${day}</text>` +
    events.map(([h, l, c], i) => `<g transform="translate(0,${-112 + i * 146})"><g id="${id}-e${i}" opacity="0"><rect x="-250" y="-60" width="500" height="122" rx="22" fill="${c}" stroke="${OL}" stroke-width="5"/><text x="-224" y="17" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">${h}</text><text x="232" y="17" text-anchor="end" font-family="Inter" font-weight="900" font-size="${l.length > 11 ? 38 : 46}" fill="${C.text}">${l}</text></g></g>`).join('');
}
function wornRowsScreen(id, rows, title = 'Mere looks 👗', badge = 'Rent ✓') {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-334" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">${title}</text>` +
    rows.map(([o, bg, name], i) => `<g transform="translate(0,${-184 + i * 262})"><g id="${id}-r${i}" opacity="0"><rect x="-238" y="-122" width="476" height="246" rx="22" fill="#fff" stroke="${OL}" stroke-width="4"/><clipPath id="${id}-cp${i}"><rect x="-226" y="-110" width="200" height="222" rx="14"/></clipPath><g clip-path="url(#${id}-cp${i})"><rect x="-226" y="-110" width="200" height="222" fill="${bg}"/><rect x="-226" y="84" width="200" height="30" fill="#00000018"/><g transform="translate(-126,8) scale(.225)">${person(id + '-m' + i, o)}</g></g>` +
      `<text x="106" y="-24" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">${name}</text><g transform="translate(106,44)"><g id="${id}-b${i}" opacity="0"><rect x="-108" y="-36" width="216" height="72" rx="36" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#fff">${badge}</text></g></g></g></g>`).join('');
}
// ===== Sunday teen function, round 1 (2027-01-01): a rental shop near every venue, trial cubicle =====
// venueShopsScreen(id, stops): app map for phoneSVG(…, 560, 1000, inner): a winding road with up to 3 venues [emoji, label];
// next to each a shop card `${id}-s<i>` (hidden, pop it in). `${id}-real` = the real header.
function venueShopsScreen(id, stops) {
  const ys = [-190, 70, 330];
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#E3F0DA"/>` + [[-250, -320, 130, 70], [110, -60, 130, 60], [-250, 180, 120, 70], [120, 400, 120, 60]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#CFE4C4"/>`).join('') +
    `<path d="M-150,-300 Q-150,-240 -150,-190 Q-150,-60 -150,70 Q-150,200 -150,330 V470" fill="none" stroke="#9DA1A8" stroke-width="34"/><path d="M-150,-300 V470" stroke="#fff" stroke-width="5" stroke-dasharray="18 14"/>` +
    arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g><text x="-230" y="-330" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">📍 Venue ke paas</text>` +
    stops.map(([e, l], i) => `<g transform="translate(-150,${ys[i]})"><circle r="62" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="22" text-anchor="middle" font-size="62">${e}</text><rect x="-96" y="66" width="192" height="46" rx="23" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="99" text-anchor="middle" font-family="Inter" font-weight="900" font-size="29" fill="${C.text}">${l}</text></g>` +
      `<g transform="translate(92,${ys[i] + 10})"><g id="${id}-s${i}" opacity="0"><rect x="-136" y="-84" width="290" height="176" rx="24" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="-82" y="16" text-anchor="middle" font-size="72">🛍️</text><text x="50" y="-20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Rental</text><text x="50" y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Shop</text><rect x="-22" y="36" width="146" height="44" rx="22" fill="${C.emerald}"/><text x="51" y="67" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="#fff">Paas mein</text></g></g>`).join('');
}
// trialBackSVG(x, top, w) behind the person, trialFrontSVG(id, x, top, w, col, dark) in front: a trial-room cubicle with two
// curtains; trialOpen(id, x, w, k) opens them (k 0 closed .. 1 open).
function trialBackSVG(x, top, w = 420) { return `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${FLOOR + 30 - top}" fill="#FFF1DA" stroke="${OL}" stroke-width="${OW}"/><rect x="${x - w / 2}" y="${FLOOR - 30}" width="${w}" height="60" fill="#8C6239" stroke="${OL}" stroke-width="4"/>`; }
function trialFrontSVG(id, x, top, w = 420, col = C.red, dark = '#6E0A0C') {
  const pan = sd => { const a = x + sd * w / 2; return `<g id="${id}-${sd < 0 ? 'L' : 'R'}"><path d="M${a},${top} H${x} V${FLOOR + 4} q${sd * w / 16},14 ${sd * w / 8},0 t${sd * w / 8},0 t${sd * w / 8},0 t${sd * w / 8},0 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` + [1, 2, 3].map(k => `<path d="M${lerp(a, x, k / 4)},${top + 10} V${FLOOR - 6}" stroke="${dark}" stroke-width="7" opacity=".45"/>`).join('') + '</g>'; };
  return pan(-1) + pan(1) + `<rect x="${x - w / 2 - 24}" y="${top - 16}" width="${w + 48}" height="28" rx="14" fill="${C.goldTan}" stroke="${OL}" stroke-width="5"/>`;
}
function trialOpen(id, x, w, k) { const q = lerp(1, .2, k); tf($(id + '-L'), 0, 0, q, 0, x - w / 2, 0, 1); tf($(id + '-R'), 0, 0, q, 0, x + w / 2, 0, 1); }
// ===== Bartan-wali lehenga (2027-01-01) =====
// steelDabbaSVG(): a shiny steel dabba with a lid, 130 x 130, centred on (0,0). bartanBasketSVG(): a cane basket full of steel
// utensils, 340 wide, bottom centre on (0,0) (on a head or on the floor). featherDusterSVG(): a duster, grip at (0,0), feathers up.
// frontDoorBG(id): a home entrance, open door on the right (x 640-1060) with the lane outside, a marigold toran and a mat.
function steelDabbaSVG() {
  return `<path d="M-60,-34 V52 Q-60,68 0,68 Q60,68 60,52 V-34 Z" fill="#C9D0D9" stroke="${OL}" stroke-width="5"/><path d="M-66,-36 Q-66,-52 0,-52 Q66,-52 66,-36 V-22 Q0,-8 -66,-22 Z" fill="#E4E9EF" stroke="${OL}" stroke-width="5"/><path d="M-14,-52 Q0,-74 14,-52" fill="none" stroke="${OL}" stroke-width="8"/><path d="M-40,-6 V48" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".85"/><path d="M34,0 V46" stroke="#9AA3B0" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;
}
function bartanBasketSVG() {
  const st = '#C9D0D9', hi = '#EEF2F6';
  return `<circle cx="-78" cy="-128" r="62" fill="${hi}" stroke="${OL}" stroke-width="5"/><circle cx="-78" cy="-128" r="42" fill="none" stroke="#A9B2BE" stroke-width="5"/><circle cx="88" cy="-122" r="54" fill="${hi}" stroke="${OL}" stroke-width="5"/><circle cx="88" cy="-122" r="36" fill="none" stroke="#A9B2BE" stroke-width="5"/>` +
    `<path d="M-46,-196 H46 V-80 H-46 Z" fill="${st}" stroke="${OL}" stroke-width="5"/><path d="M-54,-206 H54 V-186 H-54 Z" fill="${hi}" stroke="${OL}" stroke-width="5"/><path d="M-26,-176 V-100" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M118,-176 l34,0 l-6,84 h-22 Z" fill="${st}" stroke="${OL}" stroke-width="5"/><path d="M-148,-168 l30,0 l-4,76 h-22 Z" fill="${st}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-168,-92 H168 L128,-4 Q0,10 -128,-4 Z" fill="#D9A860" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-158,-66 H158 M-148,-38 H148" stroke="#A87A3A" stroke-width="6"/>` + [-110, -66, -22, 22, 66, 110].map(x => `<path d="M${x},-90 L${x * .8},-4" stroke="#A87A3A" stroke-width="5"/>`).join('') + `<rect x="-178" y="-106" width="356" height="24" rx="12" fill="#E8BE7A" stroke="${OL}" stroke-width="5"/>`;
}
function featherDusterSVG() {
  return `<path d="M0,40 V-90" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><path d="M0,40 V-90" stroke="#8C5F3C" stroke-width="10" stroke-linecap="round"/>` + [[-62, '#F0619A'], [62, '#9B7BD0'], [-40, '#F2C14E'], [40, '#2F9E9A'], [-20, '#F28C28'], [20, '#F0619A'], [0, '#F2C14E']].map(([r, c]) => `<path d="M0,-84 Q-34,-150 0,-232 Q34,-150 0,-84 Z" transform="rotate(${r},0,-84)" fill="${c}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`).join('') + `<rect x="-13" y="-98" width="26" height="26" rx="8" fill="#8C5F3C" stroke="${OL}" stroke-width="4"/>`;
}
function frontDoorBG(id) {
  const x = 640, w = 420, y = 430;
  return wallSVG(C.wall, C.wallLow) + floorSVG('#A47648') + `<rect x="${x - 26}" y="${y - 26}" width="${w + 52}" height="${FLOOR - y + 26}" fill="#8C5F3C" stroke="${OL}" stroke-width="${OW}"/><clipPath id="${id}-dc"><rect x="${x}" y="${y}" width="${w}" height="${FLOOR - y}"/></clipPath><g clip-path="url(#${id}-dc)"><rect x="${x}" y="${y}" width="${w}" height="${FLOOR - y}" fill="#CFE6EE"/>` +
    `<rect x="${x + 20}" y="600" width="180" height="600" fill="#F2D27A" stroke="${OL}" stroke-width="4"/><rect x="${x + 60}" y="660" width="90" height="100" rx="8" fill="#9FC3D6" stroke="${OL}" stroke-width="4"/><rect x="${x + 200}" y="540" width="240" height="660" fill="#F3B6C8" stroke="${OL}" stroke-width="4"/><rect x="${x + 260}" y="610" width="100" height="110" rx="8" fill="#9FC3D6" stroke="${OL}" stroke-width="4"/><rect x="${x}" y="${FLOOR - 90}" width="${w}" height="90" fill="#C9BBA6" stroke="${OL}" stroke-width="4"/></g><rect x="${x}" y="${y}" width="${w}" height="${FLOOR - y}" fill="none" stroke="${OL}" stroke-width="5"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${x + 12 + i * 44}" cy="${y + 8 + (i % 2) * 14}" r="20" fill="${i % 2 ? C.marigold2 : C.marigold}" stroke="${OL}" stroke-width="3"/>`).join('');
}
// ===== Sasural ek almari (2027-01-01) =====
// smallAlmariSVG(id, inner): one small almari, feet on (0,0), 340 x 560, `inner` drawn inside (rod at y -490); two doors
// `${id}-dL` / `${id}-dR`: almariDoors(id, k), k = 0 closed .. 1 open.
// lyingSuitcaseSVG(col, w): a suitcase lying flat, 120 high, base on (0,0), for stacks. openSuitcaseSVG(id, col, item): an open suitcase,
// 250 wide, base on (0,0); `item` (a hanger drawing, hook at (0,0)) springs out of it: suitcasePop(id, k).
// tinyShirtSVG(col): a man's shirt on a hanger, hook at (0,0), 130 x 170. foldedSareeSVG(c, b): a folded saree, 150 x 56, centred.
function smallAlmariSVG(id, inner = '') {
  const door = sd => `<g id="${id}-${sd < 0 ? 'dL' : 'dR'}"><rect x="${sd < 0 ? -150 : 0}" y="-530" width="150" height="500" rx="6" fill="#B07A48" stroke="${OL}" stroke-width="5"/><rect x="${sd < 0 ? -132 : 18}" y="-508" width="114" height="210" rx="6" fill="none" stroke="#7E5530" stroke-width="5"/><rect x="${sd < 0 ? -132 : 18}" y="-276" width="114" height="222" rx="6" fill="none" stroke="#7E5530" stroke-width="5"/><circle cx="${sd * 20}" cy="-288" r="10" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>`;
  return `<path d="M-140,-10 V16 M140,-10 V16" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><rect x="-170" y="-550" width="340" height="550" rx="12" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/><rect x="-150" y="-530" width="300" height="500" rx="6" fill="#5A4526"/><path d="M-146,-490 H146" stroke="${C.goldTan}" stroke-width="9"/>${inner}<rect x="-186" y="-574" width="372" height="32" rx="10" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` + door(-1) + door(1);
}
function almariDoors(id, k) { const q = lerp(1, -.42, k); tf($(id + '-dL'), 0, 0, q, 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, q, 0, 150, 0, 1); }
function lyingSuitcaseSVG(col = '#D94F4F', w = 300) {
  return `<path d="M-34,-114 V-130 H34 V-114" fill="none" stroke="${OL}" stroke-width="12" stroke-linejoin="round"/><rect x="${-w / 2}" y="-116" width="${w}" height="112" rx="22" fill="${col}" stroke="${OL}" stroke-width="${OW}"/><path d="M${-w / 2 + 6},-60 H${w / 2 - 6}" stroke="${OL}" stroke-width="5"/>` + [-.3, .3].map(k => `<rect x="${w * k - 14}" y="-76" width="28" height="32" rx="6" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`).join('');
}
function openSuitcaseSVG(id, col, item) {
  return `<path d="M-118,-120 L-100,-250 H100 L118,-120 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-98,-132 L-84,-234 H84 L98,-132 Z" fill="#F2E6C9" stroke="${OL}" stroke-width="4"/><clipPath id="${id}-c"><rect x="-260" y="-900" width="520" height="800"/></clipPath><g clip-path="url(#${id}-c)"><g id="${id}-it">${item}</g></g><rect x="-125" y="-122" width="250" height="118" rx="20" fill="${col}" stroke="${OL}" stroke-width="${OW}"/><rect x="-24" y="-118" width="48" height="26" rx="6" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`;
}
function suitcasePop(id, k, rise = 400, wob = 0) { tf($(id + '-it'), 0, lerp(-90, -rise, k), 1, wob); }
function tinyShirtSVG(col = '#9CC3E6') {
  return `<path d="M0,0 q-2,-16 10,-16 q12,2 6,14 q-4,6 -16,10 V18" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-46,40 L0,16 L46,40" fill="none" stroke="#8C5F3C" stroke-width="9" stroke-linecap="round"/><path d="M-22,28 L-66,50 L-78,104 L-50,110 L-46,84 V172 H46 V84 L50,110 L78,104 L66,50 L22,28 L0,48 Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-22,28 L0,48 L-12,64 Z M22,28 L0,48 L12,64 Z" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` + [84, 112, 140].map(y => `<circle cy="${y}" r="5" fill="${OL}"/>`).join('');
}
function foldedSareeSVG(c, b = C.gold) { return `<rect x="-75" y="-28" width="150" height="56" rx="16" fill="${c}" stroke="${OL}" stroke-width="5"/><path d="M-70,8 H70" stroke="${b}" stroke-width="11"/><path d="M-66,-8 H66" stroke="#00000030" stroke-width="5"/>`; }
// ===== Dulhe ne meri sherwani (2027-01-02) =====
// flowerStageBG(id, x, w, h): a wedding hall in rose with drapes, fairy lights (`${id}-l<i>`, flowerStageLights(id, t) makes them
// twinkle), a round flower arch centred on x and a low stage with two steps, w wide, h high: a person on it stands at feet(sc) - h - 22.
function flowerStageBG(id, x = 540, w = 600, h = 100) {
  const R = 285, cy = FLOOR - h - 330, F = ['#FFFFFF', '#F7B6C8', '#E8476B', C.marigold];
  let s = `<rect width="${W}" height="${H}" fill="#EBB4C3"/><path d="M0,0 H${W} V150 ${[...Array(6)].map((_, i) => `Q${W - 90 - i * 180},300 ${W - 180 - i * 180},150`).join(' ')} Z" fill="#C95F7F" stroke="${OL}" stroke-width="5"/>`;
  s += `<path d="M0,250 ${[...Array(4)].map((_, i) => `Q${135 + i * 270},350 ${270 + i * 270},250`).join(' ')}" fill="none" stroke="#8A3B5C" stroke-width="5"/>` + [...Array(16)].map((_, i) => { const u = (i % 4 + .5) / 4, y = 250 + 4 * 50 * u * (1 - u); return `<circle id="${id}-l${i}" cx="${((i / 4 | 0) + u) * 270}" cy="${y + 12}" r="13" fill="#FFE08A" stroke="${OL}" stroke-width="3"/>`; }).join('');
  s += `<circle cx="${x}" cy="${cy}" r="${R}" fill="#F8DCE4" stroke="#C9A24A" stroke-width="16"/>` + [...Array(34)].map((_, i) => { const a = i / 34 * Math.PI * 2; return `<circle cx="${(x + Math.cos(a) * R).toFixed(0)}" cy="${(cy + Math.sin(a) * R).toFixed(0)}" r="${26 + i * 7 % 9}" fill="${F[i % 4]}" stroke="${OL}" stroke-width="4"/>`; }).join('');
  s += `<rect y="${FLOOR - 40}" width="${W}" height="${H}" fill="#A9584A"/><rect y="${FLOOR - 40}" width="${W}" height="12" fill="#8C4438"/>`;
  return s + `<rect x="${x - w / 2}" y="${FLOOR - h}" width="${w}" height="${h + 10}" rx="8" fill="#9E1B24" stroke="${OL}" stroke-width="${OW}"/><rect x="${x - w / 2 - 12}" y="${FLOOR - h - 14}" width="${w + 24}" height="26" rx="9" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>` + [...Array(Math.round(w / 70))].map((_, i, a) => `<circle cx="${x - w / 2 + (i + .5) * w / a.length}" cy="${FLOOR - h + 42}" r="15" fill="${i % 2 ? '#FFFFFF' : C.marigold}" stroke="${OL}" stroke-width="3"/>`).join('');
}
function flowerStageLights(id, t) { for (let i = 0; i < 16; i++) op($(`${id}-l${i}`), .55 + .45 * Math.abs(Math.sin(t * 2.4 + i * 1.3))); }
// ===== Gaon ki aunties ka scanner, Bhabhi ka video, Ex ki shaadi (2027-01-02) =====
// villageCourtyardBG(id, o): a village aangan: sky, neem tree, thatched mud house with white rangoli, marigold toran, clay ground.
// o.night: evening with lights. scanBeamSVG(id) is an empty beam; scanBeam(id, a, b, w, col, o) draws it from point a to b, w wide at b.
// sitSaree(o): a saree look made to sit (use with sitting y = FLOOR + 30 - 340 * sc, seat top about 228 * sc high).
// rentListingScreen(id, look, bg, name, place, badge): for phoneSVG(…, 560, 1000): one big listing photo of `${id}-m` WEARING the outfit,
// name, place, button `${id}-b`; "? ? ?" header until `${id}-real`. weddingVideoScreen(id, look): a wedding video playing, dancer `${id}-m`.
// bookingCardScreen(id, look, bg, rows): a booking card with rows `${id}-r<i>` of [emoji, text] and a green tick `${id}-ok`.
function villageCourtyardBG(id, o = {}) {
  const n = o.night, hut = x => `<rect x="${x}" y="690" width="470" height="${FLOOR - 690}" fill="${n ? '#B9774C' : '#D9925C'}" stroke="${OL}" stroke-width="${OW}"/><path d="M${x - 50},720 L${x + 90},520 H${x + 380} L${x + 520},720 Z" fill="#D8B25A" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` + [...Array(9)].map((_, i) => `<path d="M${x + 100 + i * 34},534 L${x - 10 + i * 61},708" stroke="#A8832F" stroke-width="6"/>`).join('') +
    `<path d="M${x + 165},${FLOOR} V860 Q${x + 235},790 ${x + 305},860 V${FLOOR} Z" fill="#5E3A22" stroke="${OL}" stroke-width="${OW}"/>` + [x + 60, x + 400].map(c => `<g transform="translate(${c},900)" fill="none" stroke="#FFF8EC" stroke-width="6"><circle r="30"/><circle r="12"/><path d="M0,-46 V46 M-46,0 H46 M-32,-32 L32,32 M32,-32 L-32,32"/></g>`).join('') + `<path d="M${x + 10},${FLOOR - 50} h450" stroke="#FFF8EC" stroke-width="8" stroke-dasharray="18 12"/>`;
  return `<rect width="${W}" height="${H}" fill="${n ? '#4B4A86' : '#BFE3EE'}"/>` + (n ? [[120, 200], [420, 130], [700, 220], [960, 140], [300, 330]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FFF3C4"/>`).join('') + `<circle cx="900" cy="300" r="52" fill="#FFF3C4"/>` : `<circle cx="900" cy="230" r="70" fill="#FFD76A"/>`) +
    `<path d="M0,900 Q260,800 560,880 T1080,850 V${FLOOR} H0 Z" fill="${n ? '#4F7A4A' : '#9CCB7A'}"/><path d="M905,${FLOOR} L925,720 H985 L1005,${FLOOR} Z" fill="#8A5A34" stroke="${OL}" stroke-width="${OW}"/>` + [[955, 600, 150], [860, 680, 100], [1050, 680, 105]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${n ? '#3F7340' : '#5FA653'}" stroke="${OL}" stroke-width="${OW}"/>`).join('') + hut(150) +
    `<rect y="${FLOOR - 10}" width="${W}" height="${H}" fill="${n ? '#A8714A' : '#D9A36C'}"/>` + [[120, 1420], [420, 1560], [760, 1440], [960, 1620], [230, 1720]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="9" fill="#00000014"/>`).join('') +
    `<path d="M0,440 Q270,520 540,440 T1080,440" fill="none" stroke="#7A4A22" stroke-width="5"/>` + [...Array(27)].map((_, i) => { const x = i * 41.5, u = (x % 540) / 540, up = x < 540 ? 1 : -1; return `<circle cx="${x}" cy="${(440 + up * 160 * u * (1 - u)).toFixed(0)}" r="15" fill="${n && i % 3 === 0 ? '#FFE98A' : i % 2 ? C.marigold : '#F7C548'}" stroke="${OL}" stroke-width="3"/>`; }).join('');
}
function scanBeamSVG(id) { return `<path id="${id}" d="" fill="#FF3B30" opacity="0"/>`; }
function scanBeam(id, a, b, w, col = '#FF3B30', o = .4) { const e = $(id), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; e.setAttribute('d', `M${a[0] + nx * 5},${a[1] + ny * 5} L${b[0] + nx * w},${b[1] + ny * w} L${b[0] - nx * w},${b[1] - ny * w} L${a[0] - nx * 5},${a[1] - ny * 5} Z`); e.setAttribute('fill', col); op(e, o); }
function sitSaree(o) { return Object.assign({}, o, { skirt: Object.assign({}, o.skirt, { sit: true }), drape: undefined }); }
function appTop(id) { return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<g id="${id}-real" opacity="0">${arHeader()}</g>`; }
function wornBox(id, look, bg, x, y, w, h, sc, dy = 0) { return `<clipPath id="${id}-bx"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/></clipPath><g clip-path="url(#${id}-bx)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/><rect x="${x}" y="${y + h - 44}" width="${w}" height="44" fill="#00000018"/><g transform="translate(${x + w / 2},${y + h / 2 + 40 * sc / .46 + dy}) scale(${sc})">${person(id + '-m', look)}</g></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="none" stroke="${OL}" stroke-width="5"/>`; }
function rentListingScreen(id, look, bg, name, place, badge = 'Rent ✓') {
  return appTop(id) + wornBox(id, look, bg, -232, -356, 464, 500, .5) + `<text y="208" text-anchor="middle" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">${name}</text><g id="${id}-pl" opacity="0"><rect x="-238" y="234" width="476" height="64" rx="32" fill="#FCE3B0" stroke="${OL}" stroke-width="4"/><text y="277" text-anchor="middle" font-family="Inter" font-weight="800" font-size="31" fill="${C.text}">${place}</text></g><g transform="translate(0,372)"><g id="${id}-b" opacity="0"><rect x="-170" y="-46" width="340" height="92" rx="46" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="17" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="#fff">${badge}</text></g></g>`;
}
function weddingVideoScreen(id, look) {
  return `<clipPath id="${id}-vc"><rect x="-264" y="-484" width="528" height="968" rx="42"/></clipPath><g clip-path="url(#${id}-vc)"><rect x="-264" y="-484" width="528" height="968" fill="#7A3E8E"/><circle cy="-20" r="300" fill="#fff" opacity=".16"/>` + [...Array(7)].map((_, i) => `<path d="M${-240 + i * 80},-484 V${-300 - (i % 2) * 50}" stroke="${C.marigold}" stroke-width="18" stroke-dasharray="16 5" stroke-linecap="round"/>`).join('') + `<rect x="-264" y="270" width="528" height="220" fill="#552A66"/><g transform="translate(0,70) scale(.74)"><g id="${id}-dn">${person(id + '-m', look)}</g></g></g><g transform="translate(-170,-430)"><rect x="-74" y="-28" width="148" height="56" rx="28" fill="${C.red}"/><circle cx="-44" r="10" fill="#fff"/><text x="14" y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">VIDEO</text></g><rect x="-220" y="420" width="440" height="12" rx="6" fill="#ffffff66"/><rect id="${id}-bar" x="-220" y="420" width="10" height="12" rx="6" fill="#fff"/>`;
}
function bookingCardScreen(id, look, bg, rows) {
  return appTop(id) + `<text y="-300" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.text}">Booking</text><g transform="translate(150,-315)"><g id="${id}-ok" opacity="0"><circle r="32" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M-14,0 l10,12 l20,-24" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></g>` + wornBox(id, look, bg, -150, -262, 300, 350, .345) + rows.map(([e, x], i) => `<g transform="translate(0,${156 + i * 104})"><g id="${id}-r${i}" opacity="0"><rect x="-232" y="-44" width="464" height="88" rx="24" fill="#fff" stroke="${OL}" stroke-width="4"/><text x="-196" y="17" font-size="46">${e}</text><text x="-116" y="16" font-family="Inter" font-weight="900" font-size="42" fill="${C.text}">${x}</text></g></g>`).join('');
}
// eyesCoverSVG(id, look, x, y, sc): arms with both hands over the eyes (`${id}-c`) or slid down to peek (`${id}-k`), for a person standing
// at x, y, sc; draw it right after them, hide their own arms (op `-armL`, `-armR` to 0) and call eyesCover(id, peeking).
function eyesCoverSVG(id, o, x, y, sc) {
  const A = (hx, hy, r) => [-1, 1].map(k => { const sh = `M${k * 102},-226 L${k * 168},-176`, d = sh + ` L${k * hx},${hy + 34}`; return `<path d="${d}" fill="none" stroke="${OL}" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${o.skin}" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/><path d="M${k * 102},-226 L${k * 148},-191" stroke="${OL}" stroke-width="56" stroke-linecap="round"/><path d="M${k * 102},-226 L${k * 148},-191" stroke="${o.top}" stroke-width="44" stroke-linecap="round"/>` +
    `<g transform="translate(${k * hx},${hy}) rotate(${-k * r})">` + [-24, -8, 8, 24].map((f, i) => `<rect x="${f - 9}" y="${[-48, -56, -56, -48][i]}" width="18" height="54" rx="9" fill="${o.skin}" stroke="${OL}" stroke-width="4"/>`).join('') + `<rect x="-35" y="-20" width="70" height="52" rx="24" fill="${o.skin}" stroke="${OL}" stroke-width="4"/><path d="M-31,-12 H31" stroke="${o.skin}" stroke-width="9"/></g>`; }).join('');
  return `<g transform="translate(${x},${y}) scale(${sc})"><g id="${id}-c">${A(40, -362, 8)}</g><g id="${id}-k" opacity="0">${A(72, -296, 14)}</g></g>`;
}
function eyesCover(id, peek) { op($(id + '-c'), peek ? 0 : 1); op($(id + '-k'), peek ? 1 : 0); }
// ===== Blouse fit nahi hua (2027-01-02) =====
// stuckBlouseSVG(o, col, dark): arms straight up, trapped in a tight blouse stuck on the forehead, hands poking out of the sleeves. In person
// coordinates: draw it inside the same translate/scale as a standing person (stuckBlouseAt does that) and hide their own arms.
function stuckBlouseSVG(o, col, dark) {
  const arm = k => { const d = `M${k * 98},-222 L${k * 146},-330 L${k * 128},-470`; return `<path d="${d}" fill="none" stroke="${OL}" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${o.skin}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/><path d="M${k * 98},-222 L${k * 128},-290" stroke="${OL}" stroke-width="58" stroke-linecap="round"/><path d="M${k * 98},-222 L${k * 128},-290" stroke="${o.top}" stroke-width="46" stroke-linecap="round"/>`; };
  const hand = k => `<g transform="translate(${k * 104},-668) rotate(${k * 10})">` + [-20, -7, 7, 20].map((f, i) => `<rect x="${f - 8}" y="${[-44, -52, -52, -42][i]}" width="16" height="48" rx="8" fill="${o.skin}" stroke="${OL}" stroke-width="4"/>`).join('') + `<rect x="-29" y="-18" width="58" height="50" rx="22" fill="${o.skin}" stroke="${OL}" stroke-width="4"/><path d="M-25,-11 H25" stroke="${o.skin}" stroke-width="8"/></g>`;
  return arm(-1) + arm(1) + hand(-1) + hand(1) +
    `<path d="M-148,-432 Q0,-408 148,-432 L158,-560 L150,-648 L62,-648 Q50,-596 0,-592 Q-50,-596 -62,-648 L-150,-648 L-158,-560 Z" fill="${col}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-147,-446 Q0,-422 147,-446" fill="none" stroke="${C.gold}" stroke-width="13"/><path d="M-148,-634 H-66 M66,-634 H148" stroke="${C.gold}" stroke-width="11"/><path d="M-120,-470 q20,-40 6,-86 M120,-470 q-20,-40 -6,-86 M-56,-456 q10,-30 0,-64 M56,-456 q-10,-30 0,-64" fill="none" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>` +
    [[-40, -540], [0, -520], [40, -540], [-84, -580], [84, -580]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${C.gold}"/>`).join('');
}
function stuckBlouseAt(id, o, col, dark, x, y, sc) { return `<g transform="translate(${x},${y}) scale(${sc})"><g id="${id}">${stuckBlouseSVG(o, col, dark)}</g></g>`; }

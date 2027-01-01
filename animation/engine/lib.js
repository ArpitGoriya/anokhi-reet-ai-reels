// ===== Anokhi Reet 2D story reel engine: timing helpers, characters, props, rooms =====
// Everything is drawn as SVG strings once, then moved every frame from render(t).

const W = 1080, H = 1920, FLOOR = 1190;
const OL = '#3B2418';            // outline colour (dark brown, like the reference)
const OW = 5;                    // outline width
const C = {
  red: '#890304', redDark: '#4a0002', maroonDeep: '#2b0001', cream: '#FFF2DF', beige: '#E8E5C3',
  goldTan: '#D6B97A', gold: '#F8D36A', brown: '#7A5C2E', text: '#1A1A1A', white: '#FFFFFF',
  wall: '#F6E7CF', wallLow: '#EFDCBF', wood: '#9A6B3F', woodDark: '#7A5C2E', woodLight: '#B07E4C',
  floor: '#8C6239', skin: '#C98B62', skin2: '#B9784F', skinLight: '#D9A07A', hair: '#2A1A14',
  teal: '#2F7F7A', tealDark: '#22605C', lehenga: '#8A0F1A', lehengaDark: '#650A12', pink: '#D9577A',
  pinkDark: '#B33F60', emerald: '#1F7A4D', emeraldDark: '#165C39', sky: '#CFE6EE', leaf: '#5E8C4A', leafDark: '#476F37',
  marigold: '#F2A33A', marigold2: '#F7C548', grey: '#B9B2A8', blush: '#E98F86'
};

// ---------- timing ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const E = {
  lin: k => k,
  out: k => 1 - Math.pow(1 - k, 3),
  in: k => k * k * k,
  io: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  back: k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
  soft: k => { const c1 = 1.1, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
};
// progress 0..1 between t0 and t0+d with easing
const P = (t, t0, d, e = E.out) => e(clamp((t - t0) / d));
// keyframes [[t,v],...] -> value
function KF(t, keys, e = E.io) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
      return lerp(v0, v1, e((t - t0) / (t1 - t0)));
    }
  }
  return keys[keys.length - 1][1];
}
// pop in: returns {s, o} scale and opacity for an element appearing at t0
function pop(t, t0, d = .38) { const k = clamp((t - t0) / d); return { s: k <= 0 ? 0 : lerp(.55, 1, E.soft(k)), o: clamp(k * 2.2) }; }
const wave = (t, f = 1, ph = 0) => Math.sin((t * f + ph) * Math.PI * 2);
// smooth pseudo-random noise for small natural sway
function noise(t, seed = 0) { return (Math.sin(t * 1.3 + seed) + Math.sin(t * 2.1 + seed * 1.7) * .5 + Math.sin(t * .7 + seed * 3.1) * .7) / 2.2; }

// ---------- DOM helpers ----------
const NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);
function tf(el, x = 0, y = 0, s = 1, r = 0, ox = 0, oy = 0, sy) {
  if (!el) return;
  const syv = sy === undefined ? s : sy;
  el.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${r.toFixed(2)},${ox},${oy}) translate(${ox},${oy}) scale(${s.toFixed(4)},${syv.toFixed(4)}) translate(${-ox},${-oy})`);
}
function op(el, o) { if (el) el.setAttribute('opacity', clamp(o).toFixed(3)); }
function show(el, on) { if (el) el.style.display = on ? '' : 'none'; }

// ---------- character ----------
// A waist-up (or full lehenga) Indian character drawn in the flat outlined cartoon style.
// Local origin = waist centre. Head centre at (0,-385). Parts get ids `${id}-xxx` to animate.
const MOUTH = {
  smile: 'M-20,-328 Q0,-312 20,-328',
  smirk: 'M-18,-324 Q4,-318 24,-334',
  grit: 'M-24,-328 Q0,-322 24,-328', // clenched, tense (an unknown mouth name now falls back to flat instead of vanishing, 2026-12-19) // a one-sided smile (Ex ki shaadi, 2026-12-09)
  big: 'M-26,-332 Q0,-296 26,-332 Q0,-322 -26,-332 Z',
  grin: 'M-28,-334 Q0,-292 28,-334 Z',
  o: 'M-9,-326 Q0,-340 9,-326 Q12,-314 0,-310 Q-12,-314 -9,-326 Z',
  flat: 'M-16,-322 Q0,-320 16,-322',
  sad: 'M-17,-314 Q0,-330 17,-314',
  worry: 'M-18,-318 Q-9,-326 0,-319 Q9,-312 18,-320',
  talk: 'M-18,-330 Q0,-306 18,-330 Q0,-324 -18,-330 Z',
  shy: 'M-12,-322 Q0,-314 12,-323',
  shock: 'M-20,-338 Q0,-352 20,-338 Q26,-300 0,-290 Q-26,-300 -20,-338 Z', // jaw drop (Last minute invitation)
};
const BROWS = {
  norm: ['M-56,-418 Q-38,-428 -22,-420', 'M22,-420 Q38,-428 56,-418'],
  up: ['M-56,-428 Q-38,-442 -22,-432', 'M22,-432 Q38,-442 56,-428'],
  worry: ['M-56,-416 Q-40,-420 -24,-430', 'M24,-430 Q40,-420 56,-416'],
  angry: ['M-56,-430 Q-38,-424 -22,-414', 'M22,-414 Q38,-424 56,-430'],
  sure: ['M-56,-420 Q-38,-424 -22,-418', 'M22,-418 Q38,-424 56,-420'],
};

const PERS = {};
function person(id, o = {}) {
  PERS[id] = { tw: (o.buff ? 158 : o.wide ? 135 : (o.male ? 118 : 108)) - 8, skin: o.skin || C.skin, sleeveTo: o.sleeveTo };
  const skin = o.skin || C.skin, skin2 = o.skin2 || C.skin2, hair = o.hair || C.hair;
  const top = o.top || C.teal, topD = o.topD || C.tealDark, border = o.border || C.gold;
  const style = o.hairStyle || (o.male ? 'crop' : 'bun'); // men: short crop (no bun) unless told otherwise
  let s = `<g id="${id}">`;
  s += `<g id="${id}-body">`;
  // full lehenga skirt (standing figure)
  // skirt option sit: true = sitting in a saree or lehenga, feet at y 340 like seated pants (Gaon ki aunties, 2027-01-02)
  if (o.skirt && o.skirt.sit) s += `<ellipse cx="-50" cy="340" rx="42" ry="16" fill="#5A3A28" stroke="${OL}" stroke-width="4"/><ellipse cx="50" cy="340" rx="42" ry="16" fill="#5A3A28" stroke="${OL}" stroke-width="4"/><path d="M-106,-6 Q-168,60 -156,128 L-140,318 Q0,342 140,318 L156,128 Q168,60 106,-6 Z" fill="${o.skirt.c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-156,128 Q0,160 156,128 M-60,150 L-52,316 M0,154 V322 M60,150 L52,316" fill="none" stroke="${o.skirt.d}" stroke-width="6"/><path d="M-141,302 Q0,326 141,302" fill="none" stroke="${o.skirt.b || C.gold}" stroke-width="13"/>`;
  else if (o.skirt) s += skirtSVG(o.skirt, 0, 0, 1);
  // kurta-pajama for a standing man: o.pants = { c, d } (pajama colours); the kurta hem uses o.top
  if (o.pants) s += pantsSVG(o.pants, o.top || C.teal, o.topD || C.tealDark);
  // a saree's long pallu hanging behind from the shoulder to the floor (look option drape: { c, b }) (Viral cousin)
  if (o.drape) s += `<path d="M70,-250 Q150,-60 170,372 L80,380 Q90,60 40,-250 Z" fill="${o.drape.c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M70,-250 Q150,-60 168,366" fill="none" stroke="${o.drape.b || C.gold}" stroke-width="9"/>`;
  // back hair
  // 'wavy': long open wavy hair past the shoulders, with front locks over each shoulder (6 Wedding Guest Looks, 2026-12-19)
  if (style === 'wavy') s += `<path d="M-94,-430 Q-132,-330 -112,-250 Q-136,-200 -112,-150 Q-128,-110 -100,-80 L100,-80 Q128,-110 112,-150 Q136,-200 112,-250 Q132,-330 94,-430 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  // 'openlong': straight open hair down to the waist, with a lock in front of each shoulder (Naye saal almari safai, 2026-12-31)
  if (style === 'openlong') s += `<path d="M-70,-350 Q-134,-290 -128,-120 Q-122,-44 -92,-26 L92,-26 Q122,-44 128,-120 Q134,-290 70,-350 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  // 'bob': short hair to the chin (Ex ki shaadi mera lehenga, 2027-01-02)
  if (style === 'bob') s += `<path d="M-88,-450 Q-140,-360 -124,-268 Q-62,-246 0,-250 Q62,-246 124,-268 Q140,-360 88,-450 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  if (style === 'long' || style === 'braid') s += `<path d="M-92,-420 Q-120,-300 -96,-215 L96,-215 Q120,-300 92,-420 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}"/>`;
  if (style === 'braid') s += `<path d="M70,-300 Q96,-200 80,-120" fill="none" stroke="${OL}" stroke-width="34" stroke-linecap="round"/><path d="M70,-300 Q96,-200 80,-120" fill="none" stroke="${hair}" stroke-width="24" stroke-linecap="round"/>`;
  // torso
  const male = o.male;
  const tw = o.buff ? 158 : o.wide ? 135 : (male ? 118 : 108);
  // a gym body (look option buff: true): broad shoulders tapering to a narrow waist, chest lines (Gym wala bhai, 2026-12-04)
  const wb = o.buff ? 52 : 14;
  s += `<path d="M${-tw},-205 Q${-tw - 6},-250 -60,-262 L60,-262 Q${tw + 6},-250 ${tw},-205 L${tw - wb},0 L${-tw + wb},0 Z" fill="${top}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  if (o.buff && !o.buttons) s += `<path d="M-92,-170 Q-46,-140 -6,-168 M92,-170 Q46,-140 6,-168" fill="none" stroke="${topD}" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
  // puff: colour, big 90s puffed sleeves on the shoulders (Beti ki shaadi ke liye, 2026-12-14)
  if (o.puff) s += [-1, 1].map(k => `<ellipse cx="${k * (tw + 4)}" cy="-232" rx="46" ry="40" fill="${o.puff}" stroke="${OL}" stroke-width="${OW}"/><path d="M${k * (tw - 24)},-250 q${k * 26},-18 ${k * 52},0" fill="none" stroke="#ffffff88" stroke-width="6"/>`).join('');
  // checks: colour, a checked shirt: a grid of thin lines over the torso (Lehenga bechne gayi, 2026-12-11)
  if (o.checks) s += [...Array(7)].map((_, i) => `<path d="M${-tw + 14 + i * (2 * tw - 28) / 6},-250 L${-tw + wb + 8 + i * (2 * tw - 2 * wb - 16) / 6},-4" stroke="${o.checks}" stroke-width="7" opacity=".55"/>`).join('') +
    [...Array(6)].map((_, i) => { const y = -236 + i * 42, w = tw - (wb - 14) * (y + 236) / 236 - 10; return `<path d="M${-w},${y} H${w}" stroke="${o.checks}" stroke-width="7" opacity=".55"/>`; }).join('');
  if (o.wide) s += `<path d="M-60,-120 Q0,-60 60,-120 Q70,-40 0,-20 Q-70,-40 -60,-120 Z" fill="${topD}" opacity=".35"/>`;
  if (o.apron) s += `<path d="M-62,-200 L62,-200 L72,0 L-72,0 Z" fill="${o.apron}" stroke="${OL}" stroke-width="${OW}"/>`;
  // vest: colour, a sleeveless Nehru-style waistcoat over the kurta, open in a V with gold buttons (Wedding tax, 2026-12-18)
  if (o.vest) s += [-1, 1].map(k => `<path d="M${k * (tw - 16)},-214 Q${k * (tw - 14)},-252 ${k * 52},-258 L${k * 12},-150 L${k * 10},4 L${k * (tw - wb - 4)},4 Z" fill="${o.vest}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`).join('') +
    [-120, -80, -40].map(y => `<circle cx="-18" cy="${y}" r="6" fill="${C.gold}" stroke="${OL}" stroke-width="2"/>`).join('') + `<path d="M${-tw + 40},-60 h40 M${tw - 80},-60 h40" stroke="${OL}" stroke-width="4" opacity=".5"/>`;
  // hoodie: an oversized hoodie: hood round the neck, drawstrings, a front pocket; use with sleeveTo: 1 (Ex ki shaadi, 2026-12-09)
  if (o.hoodie) s += `<path d="M-96,-250 Q-100,-300 -40,-296 L40,-296 Q100,-300 96,-250 Q50,-226 0,-226 Q-50,-226 -96,-250 Z" fill="${topD}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-20,-232 V-160 M20,-232 V-160" stroke="#FFFDF7" stroke-width="6" stroke-linecap="round"/><circle cx="-20" cy="-156" r="6" fill="#FFFDF7" stroke="${OL}" stroke-width="2"/><circle cx="20" cy="-156" r="6" fill="#FFFDF7" stroke="${OL}" stroke-width="2"/>` +
    `<path d="M-66,-104 L66,-104 L84,-24 L-84,-24 Z" fill="${topD}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-92,-8 H92" stroke="${topD}" stroke-width="14"/>`;
  // cape: colour, an open floor-length Indo-western cape / long jacket over the outfit, panels at both sides (Photographer influencer, 2026-12-09)
  // fringeCape: colour, a short embroidered cape over the shoulders (high collar, scalloped edge to the ribs) with a
  // silver fringe hanging below it, like a designer cape blouse (Kharida nahi rent kiya, 2026-12-18)
  if (o.fringeCape) { const fc = o.fringeCape, ew = tw + 30;
    s += [...Array(23)].map((_, i) => { const x = -ew + 10 + i * (2 * ew - 20) / 22, y0 = -150 + Math.abs(x) * .22; return `<path d="M${x.toFixed(1)},${y0.toFixed(1)} v${(70 - Math.abs(x) * .12).toFixed(1)}" stroke="#CFC8BC" stroke-width="5" stroke-linecap="round"/>`; }).join('') +
      `<path d="M-34,-300 L-30,-262 Q${-ew},-250 ${-ew - 6},-170 Q${-ew + 30},-140 ${-ew * .6},-150 Q${-ew * .3},-120 0,-140 Q${ew * .3},-120 ${ew * .6},-150 Q${ew - 30},-140 ${ew + 6},-170 Q${ew},-250 30,-262 L34,-300 Z" fill="${fc}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
      [-1, 1].map(k => `<path d="M${k * 40},-240 q${k * 30},20 ${k * 20},50 q${k * -20},20 ${k * 10},40 M${k * 90},-230 q${k * 20},25 0,55" fill="none" stroke="#2A2A2A" stroke-width="5" stroke-linecap="round"/><circle cx="${k * 66}" cy="-200" r="9" fill="none" stroke="#2A2A2A" stroke-width="4"/><circle cx="${k * 115}" cy="-180" r="6" fill="#2A2A2A"/>`).join('') +
      `<path d="M-30,-262 V-150 M30,-262 V-150" stroke="#2A2A2A" stroke-width="3" opacity=".5"/>`; }
  if (o.cape) s += [-1, 1].map(k => `<path d="M${k * (tw - 6)},-246 Q${k * (tw + 40)},40 ${k * (tw + 70)},300 L${k * (tw - 10)},320 Q${k * (tw - 30)},40 ${k * 40},-250 Z" fill="${o.cape}" fill-opacity=".88" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M${k * (tw + 66)},296 L${k * (tw - 8)},314" stroke="${C.gold}" stroke-width="8"/>`).join('');
  // brushBelt: a make-up artist's belt with brushes in it, at the waist (Makeup artist, 2026-12-09)
  if (o.brushBelt) s += [[-44, '#E8A0A8', -10], [-22, '#F2C14E', -4], [22, '#B9A2DB', 4], [44, '#C98B62', 10]].map(([bx, c, r]) => `<g transform="translate(${bx},-14) rotate(${r})">${makeupBrushSVG(70, c)}</g>`).join('') + `<rect x="-80" y="-34" width="160" height="34" rx="8" fill="${o.brushBelt}" stroke="${OL}" stroke-width="4"/><rect x="-14" y="-30" width="28" height="26" rx="4" fill="none" stroke="${C.gold}" stroke-width="5"/>`;
  // saree pallu / dupatta across the chest
  if (o.pallu) {
    s += `<path d="M-${tw - 4},-214 Q-60,-262 -30,-262 L${tw - 20},-20 L${tw - 60},0 Z" fill="${o.pallu}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
    s += `<path d="M-30,-262 L${tw - 20},-20" stroke="${border}" stroke-width="12" fill="none"/>`;
    if (o.embroidery) for (let i = 0; i < 6; i++) s += `<circle cx="${-40 + i * 22}" cy="${-205 + i * 34}" r="5" fill="${C.gold}"/>`;
  }
  // a tailor's measuring tape round the neck (look option tape: true) (Kal pakka)
  if (o.tape) s += `<path d="M-44,-262 Q-60,-200 -52,-110" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M-44,-262 Q-60,-200 -52,-110" fill="none" stroke="#F2D23A" stroke-width="14" stroke-linecap="round" stroke-dasharray="3 9"/><path d="M-44,-262 Q-60,-200 -52,-110" fill="none" stroke="#F2D23A" stroke-width="12" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M44,-262 Q66,-190 56,-80" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M44,-262 Q66,-190 56,-80" fill="none" stroke="#F2D23A" stroke-width="12" stroke-linecap="round" opacity=".85"/><path d="M44,-262 Q66,-190 56,-80" fill="none" stroke="#3B2418" stroke-width="12" stroke-dasharray="2 12" opacity=".6"/>`;
  // a gamchha / towel over one shoulder (look option shoulderTowel: colour), e.g. a rickshaw driver (Rickshaw chhatha customer, 2026-12-10)
  if (o.shoulderTowel) { const d = `M20,-268 Q${tw - 10},-284 ${tw + 8},-226 Q${tw + 14},-150 ${tw - 4},-70`;
    s += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="34" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.shoulderTowel}" stroke-width="26" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#C0262D" stroke-width="26" stroke-dasharray="6 18" opacity=".7"/>`; }
  // a coat's lapels (look option lapels: colour), e.g. a detective's trench coat (Shaadi scam)
  if (o.lapels) s += `<path d="M-60,-262 L-8,-150 L-40,-120 L-92,-230 Z M60,-262 L8,-150 L40,-120 L92,-230 Z" fill="${o.lapels}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-${tw - 18},-96 H${tw - 18}" stroke="${o.lapels}" stroke-width="22"/>`;
  // a sherwani / bandhgala front: gold buttons down the middle (look option buttons: true)
  if (o.buttons) for (let i = 0; i < 5; i++) s += `<circle cx="0" cy="${-215 + i * 46}" r="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  if (o.embroidery && !o.pallu) for (let i = 0; i < 5; i++) s += `<circle cx="${-60 + i * 30}" cy="-150" r="5" fill="${C.gold}"/>`;
  if (male) s += `<path d="M-26,-262 L0,-226 L26,-262" fill="none" stroke="${OL}" stroke-width="${OW}"/>`;
  // an office tie (look option tie: colour), knot under the collar (Boss ne Instagram pe pakad liya, 2026-12-04)
  if (o.tie) s += `<path d="M-13,-256 L13,-256 L8,-232 L-8,-232 Z" fill="${o.tie}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-8,-232 L8,-232 L18,-120 L0,-98 L-18,-120 Z" fill="${o.tie}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-4,-200 L10,-186 M-8,-166 L12,-146" stroke="#fff" stroke-width="4" opacity=".35"/>`;
  // neck
  s += `<path d="M-24,-300 L-24,-258 Q0,-244 24,-258 L24,-300 Z" fill="${skin2}" stroke="${OL}" stroke-width="${OW}"/>`;
  // a shirt collar (look option collar: colour) and a mangalsutra (look option mangalsutra: true) (Pati-patni)
  if (o.collar) s += `<path d="M-34,-266 L-70,-236 L-20,-214 L0,-250 Z M34,-266 L70,-236 L20,-214 L0,-250 Z" fill="${o.collar}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M0,-250 V-60" stroke="${OL}" stroke-width="3" opacity=".5"/>` + [-200, -150, -100].map(y => `<circle cx="8" cy="${y}" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/>`).join('');
  if (o.mangalsutra) s += `<path d="M-30,-262 Q0,-200 30,-262" fill="none" stroke="#1A1A1A" stroke-width="5" stroke-dasharray="4 4"/><path d="M-8,-224 L8,-224 L0,-206 Z" fill="${C.gold}" stroke="${OL}" stroke-width="2"/>`;
  if (o.necklace) s += `<path d="M-30,-262 Q0,-226 30,-262" fill="none" stroke="${C.gold}" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-238" r="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  // an office ID card on a lanyard (look option lanyard: true, or a colour)
  if (o.lanyard) s += `<path d="M-28,-262 L-10,-178 M28,-262 L10,-178" fill="none" stroke="${o.lanyard === true ? '#2F6290' : o.lanyard}" stroke-width="6" stroke-linecap="round"/>` +
    `<rect x="-22" y="-182" width="44" height="58" rx="6" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="-22" y="-182" width="44" height="14" rx="4" fill="${o.lanyard === true ? '#2F6290' : o.lanyard}"/><circle cx="0" cy="-152" r="9" fill="#C9B8A6"/><path d="M-12,-134 H12" stroke="#9AA3AD" stroke-width="4"/>`;
  // a police uniform's body parts (look option police: true): shoulder straps with stars, two pocket flaps, a name
  // badge and a brown belt with a gold buckle; give the look a khaki top (Chori ho gayi, 2026-12-02)
  if (o.police) {
    const pd = o.topD || C.tealDark;
    s += [-1, 1].map(sx => `<rect x="${sx > 0 ? tw - 64 : -tw + 14}" y="-258" width="50" height="20" rx="7" fill="${pd}" stroke="${OL}" stroke-width="3"/><path d="M${sx * (tw - 39)},-256 l3,6 7,1 -5,5 1,7 -6,-3 -6,3 1,-7 -5,-5 7,-1 z" fill="${C.gold}"/>` +
      `<path d="M${sx * 30},-196 H${sx * 82} L${sx * 80},-170 Q${sx * 56},-160 ${sx * 32},-170 Z" fill="${pd}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`).join('');
    s += `<rect x="38" y="-150" width="58" height="18" rx="4" fill="#fff" stroke="${OL}" stroke-width="2.5"/><path d="M46,-141 H88" stroke="#3B3B3B" stroke-width="3"/>`;
    s += `<path d="M${-tw + 8},-48 H${tw - 8} L${tw - 10},-18 H${-tw + 10} Z" fill="#5A3A22" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><rect x="-18" y="-50" width="36" height="34" rx="5" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  }
  // head
  // peplum: 'colour': a short flared ruffle below the waist of a top (use with pants hem 20)
  if (o.peplum) s += `<path d="M-96,-26 L-136,58 Q-104,82 -70,60 Q-36,84 0,62 Q36,84 70,60 Q104,82 136,58 L96,-26 Z" fill="${top}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-62,-8 L-76,54 M-22,-6 L-26,58 M22,-6 L26,58 M62,-8 L76,54" stroke="${topD}" stroke-width="5" stroke-linecap="round"/><path d="M-97,-24 H97" stroke="${OL}" stroke-width="22"/><path d="M-94,-24 H94" stroke="${o.peplum}" stroke-width="13"/>`;
  s += `<g id="${id}-head">`;
  // the side hair and front locks sit inside the head group, so they turn with the head (teammate, 2026-12-31: a still lock looked broken)
  if (style === 'openlong') s += [-1, 1].map(k => `<path d="M${k * 60},-470 Q${k * 118},-440 ${k * 122},-350 Q${k * 136},-250 ${k * 112},-160 Q${k * 92},-124 ${k * 68},-148 Q${k * 84},-240 ${k * 62},-310 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`).join('');
  if (style === 'bob') s += [-1, 1].map(k => `<path d="M${k * 60},-468 Q${k * 124},-440 ${k * 126},-350 Q${k * 130},-300 ${k * 112},-268 Q${k * 86},-262 ${k * 80},-292 Q${k * 96},-360 ${k * 58},-420 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`).join('');
  if (style === 'bun' || style === 'greybun') s += `<circle cx="0" cy="-498" r="44" fill="${style === 'greybun' ? '#8F8A84' : hair}" stroke="${OL}" stroke-width="${OW}"/>`;
  if (style === 'bun' && o.scrunchie) s += `<path d="M-38,-506 Q0,-544 38,-506" fill="none" stroke="${OL}" stroke-width="25" stroke-linecap="round"/><path d="M-38,-506 Q0,-544 38,-506" fill="none" stroke="${o.scrunchie}" stroke-width="17" stroke-linecap="round"/>`;
  if (style === 'bun' && o.gajra) s += `<path d="M-40,-520 Q0,-560 40,-520" fill="none" stroke="#FFF8EC" stroke-width="12" stroke-dasharray="2 11" stroke-linecap="round"/>`;
  if (style === 'wavy') s += [-1, 1].map(k => `<path d="M${k * 78},-420 Q${k * 112},-360 ${k * 96},-300 Q${k * 82},-260 ${k * 102},-215 Q${k * 118},-175 ${k * 96},-130 L${k * 72},-136 Q${k * 92},-178 ${k * 78},-215 Q${k * 62},-262 ${k * 76},-305 Q${k * 90},-360 ${k * 62},-410 Z" fill="${hair}" stroke="${OL}" stroke-width="${OW * .8}" stroke-linejoin="round"/>`).join('');
  if (style === 'pony') s += `<path d="M60,-470 Q130,-430 110,-330" fill="none" stroke="${OL}" stroke-width="44" stroke-linecap="round"/><path d="M60,-470 Q130,-430 110,-330" fill="none" stroke="${hair}" stroke-width="34" stroke-linecap="round"/>`;
  // ears
  for (const sx of [-1, 1]) {
    s += `<ellipse cx="${sx * 97}" cy="-378" rx="17" ry="22" fill="${skin}" stroke="${OL}" stroke-width="${OW}"/>`;
    if (!male && o.jhumka) s += `<g transform="translate(${sx * 100},-352)"><circle r="6" fill="#B9BEC6" stroke="${OL}" stroke-width="3"/><path d="M-18,28 Q-16,4 0,4 Q16,4 18,28 Z" fill="#C9CED6" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>${[-12, 0, 12].map(x => `<circle cx="${x}" cy="33" r="4" fill="#AEB4BC" stroke="${OL}" stroke-width="2"/>`).join('')}</g>`;
    else if (!male && o.earrings !== false) s += o.hoops ? `<circle cx="${sx * 99}" cy="-336" r="18" fill="none" stroke="${C.gold}" stroke-width="6"/>` : `<circle cx="${sx * 99}" cy="-350" r="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/>`;
  }
  s += `<ellipse cx="0" cy="-385" rx="98" ry="106" fill="${skin}" stroke="${OL}" stroke-width="${OW}"/>`;
  // hair front
  const hc = style === 'greybun' ? '#8F8A84' : hair;
  if (male && style === 'quiff') {
    // styled hair: a swept-up quiff (look option hairStyle: 'quiff') (Pati-patni)
    s += `<path d="M-98,-388 Q-108,-470 -60,-500 Q-10,-560 70,-530 Q110,-505 100,-450 Q104,-420 98,-388 Q86,-440 40,-454 Q-6,-446 -40,-462 Q-80,-440 -98,-388 Z" fill="${hc}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-30,-500 Q20,-530 70,-516" fill="none" stroke="#4A3A30" stroke-width="5" opacity=".7"/>`;
  } else if (male) {
    s += `<path d="M-98,-392 Q-104,-500 -20,-505 Q60,-512 92,-470 Q104,-430 98,-392 Q80,-440 40,-452 Q-10,-430 -60,-450 Q-90,-430 -98,-392 Z" fill="${hc}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  } else if (style === 'short') {
    s += `<path d="M-100,-360 Q-112,-500 0,-500 Q112,-500 100,-360 Q92,-430 50,-450 Q0,-440 -50,-450 Q-92,-430 -100,-360 Z" fill="${hc}" stroke="${OL}" stroke-width="${OW}"/>`;
  } else {
    s += `<path d="M-99,-372 Q-108,-492 0,-494 Q108,-492 99,-372 Q92,-440 40,-458 Q8,-450 0,-470 Q-8,-450 -40,-458 Q-92,-440 -99,-372 Z" fill="${hc}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
    if (o.sindoor) s += `<path d="M0,-470 L0,-450" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>`;
  }
  // face
  s += `<g id="${id}-brows" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"><path id="${id}-bl" d="${BROWS.norm[0]}"/><path id="${id}-br" d="${BROWS.norm[1]}"/></g>`;
  s += `<g id="${id}-stars" opacity="0"><path transform="translate(-38,-378)" d="M0,-24 L7,-8 L24,-7 L11,4 L15,22 L0,12 L-15,22 L-11,4 L-24,-7 L-7,-8 Z" fill="#F7C548" stroke="${OL}" stroke-width="3"/><path transform="translate(38,-378)" d="M0,-24 L7,-8 L24,-7 L11,4 L15,22 L0,12 L-15,22 L-11,4 L-24,-7 L-7,-8 Z" fill="#F7C548" stroke="${OL}" stroke-width="3"/></g>`;
  s += `<g id="${id}-eyes"><g id="${id}-eyeL"><ellipse cx="-38" cy="-378" rx="13" ry="17" fill="#2A1A14"/><circle cx="-34" cy="-384" r="5" fill="#fff"/></g><g id="${id}-eyeR"><ellipse cx="38" cy="-378" rx="13" ry="17" fill="#2A1A14"/><circle cx="42" cy="-384" r="5" fill="#fff"/></g></g>`;
  s += `<path id="${id}-lids" d="" fill="${skin}" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M-4,-360 Q4,-346 -6,-340" fill="none" stroke="${skin2}" stroke-width="5" stroke-linecap="round"/>`;
  // a short trimmed beard along the jaw (look option beard: true) (Pati-patni)
  if (o.beard) s += `<path d="M-96,-380 Q-98,-300 -50,-286 Q0,-270 50,-286 Q98,-300 96,-380 Q90,-330 60,-320 Q30,-306 0,-306 Q-30,-306 -60,-320 Q-90,-330 -96,-380 Z" fill="${hair}" opacity=".92"/><path d="M-30,-334 Q-14,-346 0,-338 Q14,-346 30,-334 Q14,-330 0,-334 Q-14,-330 -30,-334 Z" fill="${hair}"/>`;
  // mustache: 'big' = a thick handlebar moustache with curled ends (Shaadi hacks, 2026-12-09)
  if (o.mustache === 'big') s += `<path d="M-62,-322 Q-74,-340 -56,-346 Q-30,-356 0,-342 Q30,-356 56,-346 Q74,-340 62,-322 Q50,-336 30,-332 Q12,-328 0,-334 Q-12,-328 -30,-332 Q-50,-336 -62,-322 Z" fill="${hair}" stroke="${OL}" stroke-width="3"/>`;
  else if (o.mustache) s += `<path d="M-30,-334 Q-14,-346 0,-338 Q14,-346 30,-334 Q14,-330 0,-334 Q-14,-330 -30,-334 Z" fill="${hair}"/>`;
  s += `<path id="${id}-mouth" d="${MOUTH.smile}" fill="#6E2A22" stroke="${OL}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<ellipse cx="-60" cy="-340" rx="16" ry="9" fill="${C.blush}" opacity=".35"/><ellipse cx="60" cy="-340" rx="16" ry="9" fill="${C.blush}" opacity=".35"/>`;
  s += `<g id="${id}-tear" opacity="0"><path d="M-46,-356 Q-56,-338 -46,-330 Q-36,-338 -46,-356 Z" fill="#9FD3F0" stroke="${OL}" stroke-width="2.5"/><circle cx="-49" cy="-339" r="2.5" fill="#fff"/></g>`;
  s += `<g id="${id}-blush" opacity="0"><ellipse cx="-58" cy="-342" rx="24" ry="13" fill="#E26A5E" opacity=".55"/><ellipse cx="58" cy="-342" rx="24" ry="13" fill="#E26A5E" opacity=".55"/><path d="M-70,-346 l8,-8 M-58,-346 l8,-8 M50,-346 l8,-8 M62,-346 l8,-8" stroke="#C24B44" stroke-width="3"/></g>`;
  // bindi: 'big' = a large round bindi with a gold ring, for loud aunties (Aunty: papa ki kamaai, 2026-12-09)
  if (o.bindi !== false && !male) s += o.bindi === 'big' ? `<circle cx="0" cy="-420" r="13" fill="${C.red}" stroke="${C.gold}" stroke-width="3"/>` : `<circle cx="0" cy="-418" r="7" fill="${C.red}"/>`;
  // a pandit's tilak (look option tilak: true): three sandal lines with a red dot (Dulha gayab, 2026-12-02)
  if (o.tilak) s += `<path d="M-30,-452 H30 M-34,-438 H34 M-30,-424 H30" stroke="#F3D9A4" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-438" r="7" fill="${C.red}"/>`;
  // a maang tikka (look option tikka: colour of the stone): a gold chain down the parting to a pendant on the forehead (Guess the lehenga, 2026-12-14)
  if (o.tikka) s += `<path d="M0,-478 V-440" stroke="${C.gold}" stroke-width="4"/><circle cx="0" cy="-432" r="10" fill="${o.tikka}" stroke="${C.gold}" stroke-width="4"/><circle cx="0" cy="-417" r="4" fill="${C.gold}"/>`;
  // specsUp: reading glasses pushed up on the head (Beti ki shaadi ke liye, 2026-12-14)
  if (o.specsUp) s += `<g fill="none" stroke="${OL}" stroke-width="5"><circle cx="-34" cy="-466" r="22"/><circle cx="34" cy="-466" r="22"/><path d="M-12,-468 Q0,-474 12,-468"/></g>`;
  if (o.glasses) s += `<g fill="none" stroke="${OL}" stroke-width="5"><circle cx="-38" cy="-378" r="27"/><circle cx="38" cy="-378" r="27"/><path d="M-11,-380 Q0,-388 11,-380"/></g>`;
  // a beaded chain from the glasses down round the neck (look option glassesChain: colour), e.g. a sharp-eyed aunty (Aunty pichli baar, 2026-12-10)
  if (o.glasses && o.glassesChain) s += `<path d="M-64,-372 Q-86,-300 -34,-262 Q0,-250 34,-262 Q86,-300 64,-372" fill="none" stroke="${o.glassesChain}" stroke-width="5" stroke-dasharray="3 7" stroke-linecap="round"/>`;
  s += `<g id="${id}-sweat" opacity="0"><path d="M86,-452 Q100,-428 96,-414 Q88,-402 78,-414 Q74,-428 86,-452 Z" fill="#9BD3EA" stroke="${OL}" stroke-width="3.5"/></g>`;
  // sunglasses (look option shades: true), over the eyes (Viral cousin)
  if (o.shades) s += `<g id="${id}-shades"><path d="M-74,-396 H-6 Q-4,-360 -38,-352 Q-72,-356 -74,-396 Z M6,-396 H74 Q72,-356 38,-352 Q4,-360 6,-396 Z" fill="#1E1A22" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-6,-392 Q0,-398 6,-392 M-74,-394 L-98,-386 M74,-394 L98,-386" fill="none" stroke="${OL}" stroke-width="5"/><path d="M-60,-388 L-44,-372 M20,-388 L36,-372" stroke="#fff" stroke-width="4" opacity=".6"/></g>`;
  // a groom's safa (look option safa: colour), with a gold band and a kalgi (Dulhe ke 7 dost)
  if (o.safa) s += `<path d="M-108,-400 Q-118,-540 0,-552 Q118,-540 108,-400 Q60,-440 0,-436 Q-60,-440 -108,-400 Z" fill="${o.safa}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-104,-430 Q0,-470 104,-430 M-96,-480 Q0,-520 96,-480" fill="none" stroke="${C.gold}" stroke-width="8"/><circle cx="34" cy="-520" r="14" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><path d="M34,-530 Q60,-600 30,-640 Q50,-590 34,-530 Z" fill="#FFF8EC" stroke="${OL}" stroke-width="3"/><path d="M108,-420 Q150,-380 130,-300" fill="none" stroke="${o.safa}" stroke-width="22" stroke-linecap="round"/>`;
  // a towel wrapped round the hair after a bath (look option towel: colour) (Kal pakka)
  if (o.towel) s += `<path d="M-106,-392 Q-116,-520 0,-530 Q116,-520 106,-392 Q70,-452 0,-450 Q-70,-452 -106,-392 Z" fill="${o.towel}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-70,-470 Q0,-500 70,-470 M-50,-505 Q10,-520 60,-500" fill="none" stroke="#D8D2CA" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="-548" rx="62" ry="40" fill="${o.towel}" stroke="${OL}" stroke-width="${OW}"/><path d="M10,-556 Q40,-572 70,-552" fill="none" stroke="#D8D2CA" stroke-width="5"/>`;
  // a fedora hat (look option hat: colour); `${id}-hat` can be lifted to tip it (Shaadi scam)
  if (o.hat) s += `<g id="${id}-hat"><path d="M-80,-470 Q-86,-560 0,-566 Q86,-560 80,-470 Z" fill="${o.hat}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-80,-500 Q0,-488 80,-500 L80,-476 Q0,-464 -80,-476 Z" fill="${C.redDark}"/><ellipse cx="0" cy="-468" rx="148" ry="24" fill="${o.hat}" stroke="${OL}" stroke-width="${OW}"/></g>`;
  // a baseball cap (look option cap: colour), peak to the front (Photographer ne mera lehenga pehchaan liya, 2026-12-01)
  // a police peaked cap (look option police: true): khaki crown, dark band, black visor, gold badge (Chori ho gayi, 2026-12-02)
  if (o.police) s += `<path d="M-112,-452 Q-126,-548 0,-560 Q126,-548 112,-452 Z" fill="${o.top || '#C9A86A'}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-104,-470 H104 L106,-440 H-106 Z" fill="#3A2A1E" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M-100,-442 Q0,-452 100,-442 L118,-418 Q0,-430 -118,-418 Z" fill="#1E1A1A" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>` +
    `<circle cx="0" cy="-494" r="17" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><path d="M0,-504 l3,7 8,1 -6,5 2,8 -7,-4 -7,4 2,-8 -6,-5 8,-1 z" fill="${C.red}"/>`;
  // topi: colour, a white Gandhi topi (boat-shaped cotton cap with a centre crease) (50 Saal Baad Dulhan, 2026-12-17)
  if (o.topi) s += `<path d="M-104,-436 L-92,-506 Q0,-530 92,-506 L104,-436 Q0,-452 -104,-436 Z" fill="${o.topi}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-92,-506 Q0,-478 92,-506" fill="none" stroke="${OL}" stroke-width="3" opacity=".45"/>`;
  if (o.cap) s +=`<path d="M-98,-430 Q-104,-548 0,-552 Q104,-548 98,-430 Z" fill="${o.cap}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M0,-552 V-432" stroke="${OL}" stroke-width="3" opacity=".5"/><circle cx="0" cy="-552" r="9" fill="${o.cap}" stroke="${OL}" stroke-width="3"/><path d="M-100,-436 Q0,-452 100,-436 L124,-414 Q0,-424 -124,-414 Z" fill="${o.cap}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `</g>`; // head
  // arms (paths updated each frame)
  for (const side of ['L', 'R']) {
    s += `<g id="${id}-arm${side}"><path id="${id}-a${side}o" fill="none" stroke="${OL}" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path id="${id}-a${side}s" fill="none" stroke="${skin}" stroke-width="37" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path id="${id}-a${side}c" fill="none" stroke="${o.sleeve || top}" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (o.bangles !== false && !male) s += `<path id="${id}-a${side}b" fill="none" stroke="${C.gold}" stroke-width="40" stroke-dasharray="4 6"/>`;
    s += `<g id="${id}-h${side}"></g></g>`;
  }
  s += `</g></g>`;
  return s;
}

// kurta-pajama legs for a standing man (feet at y = 372, like the lehenga skirt): pajama legs, shoes, the kurta hem
// (p.hem = how far the kurta/sherwani hangs below the waist, default 150; small = an outgrown sherwani)
function pantsSVG(p, top, topD) {
  const c = p.c || '#F2EADF', d = p.d || '#D8CDBE', hm = p.hem || 150;
  // a sharara (p.flare: true): two wide flared legs with a small print (p.print colour) (Viral cousin)
  // a knee-flare sharara (p.flare: true, p.knee: true): two separate legs, fitted to the knee with a gota band, then
  // wide flares to the floor, a long kurti over them (Mehendi artist ne poochha, 2026-12-01)
  if (p.flare && p.knee) {
    const pc = p.print || C.gold;
    let f = [-1, 1].map(sx => `<path d="M${sx * 6},96 L${sx * 84},0 L${sx * 78},200 Q${sx * 150},290 ${sx * 178},360 Q${sx * 100},386 ${sx * 14},360 Q${sx * 26},280 ${sx * 20},200 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
      `<path d="M${sx * 20},200 L${sx * 78},200" stroke="${pc}" stroke-width="14"/><path d="M${sx * 20},200 L${sx * 78},200" stroke="${OL}" stroke-width="2" opacity=".4"/>` +
      `<path d="M${sx * 40},214 Q${sx * 60},300 ${sx * 60},366 M${sx * 64},214 Q${sx * 110},300 ${sx * 128},370" fill="none" stroke="${d}" stroke-width="5" opacity=".7"/>` +
      `<path d="M${sx * 172},352 Q${sx * 100},376 ${sx * 18},352" fill="none" stroke="${pc}" stroke-width="10"/>`).join('');
    for (let i = 0; i < 10; i++) { const sx = i % 2 ? 1 : -1, x = sx * (40 + (i * 37) % 110), y = 240 + (i * 53) % 100; f += `<circle cx="${x}" cy="${y}" r="7" fill="${pc}" opacity=".85"/>`; }
    return f + `<path d="M-96,-6 L-108,${hm} Q0,${hm + 16} 108,${hm} L96,-6 Z" fill="${top}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-104,${hm - 10} Q0,${hm + 6} 104,${hm - 10}" fill="none" stroke="${pc}" stroke-width="8"/>`;
  }
  if (p.flare) {
    let f = `<path d="M-84,0 L-170,360 Q-90,384 -6,360 L0,120 L6,360 Q90,384 170,360 L84,0 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M0,120 V360" stroke="${d}" stroke-width="5"/>`;
    for (let i = 0; i < 14; i++) { const x = ((i * 53) % 300) - 150, y = 150 + ((i * 71) % 200); f += `<circle cx="${x}" cy="${y}" r="9" fill="${p.print || C.gold}" opacity=".85"/><circle cx="${x + 14}" cy="${y + 10}" r="5" fill="${C.leaf}" opacity=".8"/>`; }
    f += `<path d="M-166,350 Q-90,374 -10,350 M10,350 Q90,374 166,350" fill="none" stroke="${p.print || C.gold}" stroke-width="8"/>`;
    return f + `<path d="M-96,-6 L-104,${hm} Q0,${hm + 16} 104,${hm} L96,-6 Z" fill="${top}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  }
  // seated legs (pants option sit: true): the lap on the seat, then the shins down to the feet (Pre-wedding shoot, 2026-11-30)
  if (p.sit) return `<path d="M-92,0 L-100,112 Q0,128 100,112 L92,0 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M0,10 V118" stroke="${d}" stroke-width="5" opacity=".7"/>` +
    `<path d="M-92,104 L-86,330 L-24,330 L-30,104 Z M92,104 L86,330 L24,330 L30,104 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<ellipse cx="-56" cy="340" rx="44" ry="17" fill="#5A3A28" stroke="${OL}" stroke-width="4"/><ellipse cx="56" cy="340" rx="44" ry="17" fill="#5A3A28" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-96,-6 L-104,${Math.min(hm, 100)} Q0,${Math.min(hm, 100) + 16} 104,${Math.min(hm, 100)} L96,-6 Z" fill="${top}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M0,0 V${Math.min(hm, 100)}" stroke="${topD}" stroke-width="5" opacity=".6"/>`;
  // shorts (pants option shorts: '<skin colour>'): knee-length shorts, bare shins, slippers (Didi ne naukri chhod di, 2026-12-21)
  if (p.shorts) return `<path d="M-72,150 L-70,346 L-26,346 L-22,150 Z M72,150 L70,346 L26,346 L22,150 Z" fill="${p.shorts}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-84,0 L-84,178 L-12,178 L-4,90 L4,90 L12,178 L84,178 L84,0 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<ellipse cx="-50" cy="356" rx="44" ry="14" fill="#3E7CB1" stroke="${OL}" stroke-width="4"/><ellipse cx="50" cy="356" rx="44" ry="14" fill="#3E7CB1" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-96,-6 L-104,${hm} Q0,${hm + 16} 104,${hm} L96,-6 Z" fill="${top}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  return `<path d="M-84,0 L-80,346 L-16,346 L-4,90 L4,90 L16,346 L80,346 L84,0 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<path d="M-48,180 V340 M48,180 V340" stroke="${d}" stroke-width="5" opacity=".7"/>` +
    `<ellipse cx="-50" cy="356" rx="46" ry="18" fill="#5A3A28" stroke="${OL}" stroke-width="4"/><ellipse cx="50" cy="356" rx="46" ry="18" fill="#5A3A28" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-96,-6 L-104,${hm} Q0,${hm + 16} 104,${hm} L96,-6 Z" fill="${top}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M0,0 V${hm}" stroke="${topD}" stroke-width="5" opacity=".6"/>`;
}
// lehenga skirt shape (used on the character and on hangers)
let SKIRT_N = 0;
function skirtSVG(sk, x, y, sc) {
  const c = sk.c || C.lehenga, d = sk.d || C.lehengaDark, b = sk.b || C.gold, h = sk.h || 330, w = sk.w || 235;
  if (sk.saree) return sareeSkirtSVG(sk, x, y, sc);
  let s = `<g transform="translate(${x},${y}) scale(${sc})">` + (sk.gid ? `<g id="${sk.gid}">` : '');
  // sk.ombre: a second colour; the skirt fades from c (waist) to ombre (hem) (6 Wedding Guest Looks, 2026-12-19)
  let fc = c; if (sk.ombre) { const gid = 'omb' + (SKIRT_N++); s += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="${c}"/><stop offset=".85" stop-color="${sk.ombre}"/></linearGradient></defs>`; fc = `url(#${gid})`; }
  s += `<path d="M-92,0 C-140,${h * .45} -${w - 20},${h * .8} -${w},${h} Q0,${h + 34} ${w},${h} C${w - 20},${h * .8} 140,${h * .45} 92,0 Z" fill="${fc}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  for (let i = -3; i <= 3; i++) if (i) s += `<path d="M${i * 20},6 Q${i * 34},${h * .6} ${i * 62},${h + 12}" stroke="${d}" stroke-width="5" fill="none" opacity=".7"/>`;
  // skirt patterns (sk.pattern): 'polka' dots, 'leheriya' diagonal waves, 'sequin' sparkles, 'border' a heavy wide
  // border band (Sangeet ka matching drama, 2026-12-01); sk.pc = pattern colour
  if (sk.pattern) {
    const id = 'skp' + (SKIRT_N++), pc = sk.pc || '#fff', shape = `M-92,0 C-140,${h * .45} -${w - 20},${h * .8} -${w},${h} Q0,${h + 34} ${w},${h} C${w - 20},${h * .8} 140,${h * .45} 92,0 Z`;
    let g = '';
    // 'bandhani' tiny tie-dye dot clusters, 'chikan' white floral sprigs, 'net' soft tulle lines with tiny sparkles (2026-12-19)
    if (sk.pattern === 'bandhani') for (let r = 0; r < 11; r++) for (let q = -9; q <= 9; q++) { const x = q * 28 + (r % 2) * 14, y = 18 + r * 30; g += `<g fill="${pc}"><circle cx="${x}" cy="${y}" r="3.2"/><circle cx="${x + 6}" cy="${y + 5}" r="2.4"/><circle cx="${x - 6}" cy="${y + 5}" r="2.4"/></g>`; }
    if (sk.pattern === 'chikan') for (let r = 0; r < 6; r++) for (let q = -5; q <= 5; q++) { const x = q * 46 + (r % 2) * 23, y = 34 + r * 54; g += `<g transform="translate(${x},${y})" fill="none" stroke="${pc}" stroke-width="3" stroke-linecap="round"><path d="M0,10 V-6"/><ellipse cx="-6" cy="-8" rx="5" ry="3" transform="rotate(-30 -6 -8)"/><ellipse cx="6" cy="-8" rx="5" ry="3" transform="rotate(30 6 -8)"/><circle cy="-14" r="3"/></g>`; }
    if (sk.pattern === 'net') { for (let k = -12; k <= 12; k++) g += `<path d="M${k * 8},0 Q${k * 16},${h * .6} ${k * 22},${h + 20}" stroke="${pc}" stroke-width="2.5" fill="none" opacity=".45"/>`; for (let i = 0; i < 40; i++) g += `<circle cx="${((i * 61) % 420) - 210}" cy="${30 + (i * 83) % (h - 40)}" r="3" fill="#fff" opacity=".8"/>`; }
    if (sk.pattern === 'polka') for (let r = 0; r < 7; r++) for (let q = -6; q <= 6; q++) g += `<circle cx="${q * 42 + (r % 2) * 21}" cy="${30 + r * 46}" r="9" fill="${pc}"/>`;
    if (sk.pattern === 'leheriya') for (let k = -8; k <= 8; k++) g += `<path d="M${k * 44 - 140},0 q30,${h * .25} 0,${h * .5} t0,${h * .5} t0,${h * .5}" transform="rotate(-28 ${k * 44} 0)" stroke="${pc}" stroke-width="12" fill="none" opacity=".85"/>`;
    if (sk.pattern === 'sequin') for (let i = 0; i < 70; i++) { const x = ((i * 53) % 440) - 220, y = 20 + ((i * 71) % (h - 30)); g += `<path d="M${x},${y - 7} L${x + 6},${y} L${x},${y + 7} L${x - 6},${y} Z" fill="${pc}" opacity="${.6 + (i % 3) * .15}"/>`; }
    if (sk.pattern === 'border') g += `<path d="M-${w},${h - 110} Q0,${h - 70} ${w},${h - 110} L${w},${h + 40} L-${w},${h + 40} Z" fill="${b}"/>` + [...Array(13)].map((_, i) => { const x = (i - 6) * (w / 6.5); return `<path d="M${x},${h - 70} l14,22 l-14,22 l-14,-22 Z" fill="${pc}" stroke="${OL}" stroke-width="2"/>`; }).join('') + `<path d="M-${w},${h - 112} Q0,${h - 72} ${w},${h - 112}" stroke="${OL}" stroke-width="4" fill="none"/>`;
    s += `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})">${g}</g>`;
  }
  // satin (sk.satin: an id): a 3D feel for a shiny satin skirt: round shading (dark sides, light middle) and two soft
  // shine streaks in a group `${sk.satin}` that can be slid sideways (Kharida nahi rent kiya, 2026-12-18)
  if (sk.satin) { const id = 'sat' + (SKIRT_N++), shape = `M-92,0 C-140,${h * .45} -${w - 20},${h * .8} -${w},${h} Q0,${h + 34} ${w},${h} C${w - 20},${h * .8} 140,${h * .45} 92,0 Z`;
    s += `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".38" stop-color="#000" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
      `<g clip-path="url(#${id})"><rect x="${-w - 10}" y="-10" width="${2 * w + 20}" height="${h + 50}" fill="url(#${id}g)"/><g id="${sk.satin}"><path d="M-40,0 Q-70,${h * .5} -120,${h + 30} L-60,${h + 30} Q-30,${h * .5} -14,0 Z" fill="url(#${id}s)"/><path d="M40,0 Q70,${h * .5} 110,${h + 30} L80,${h + 30} Q50,${h * .5} 30,0 Z" fill="url(#${id}s)" opacity=".7"/></g></g>`; }
  s += `<path d="M-${w - 8},${h - 34} Q0,${h - 2} ${w - 8},${h - 34}" stroke="${b}" stroke-width="18" fill="none"/>`;
  // sk.peplum: {c, d, pc}: a short flared peplum top over the skirt, embroidered dots in pc (2026-12-19)
  if (sk.peplum) { const pp = sk.peplum, ph = h * .34; s += `<path d="M-90,-4 C-120,${ph * .5} -150,${ph * .8} -170,${ph} Q-110,${ph + 22} -56,${ph - 4} Q0,${ph + 26} 56,${ph - 4} Q110,${ph + 22} 170,${ph} C150,${ph * .8} 120,${ph * .5} 90,-4 Z" fill="${pp.c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    [-2, -1, 0, 1, 2].map(i => `<path d="M${i * 24},4 Q${i * 40},${ph * .6} ${i * 62},${ph + 6}" stroke="${pp.d || pp.c}" stroke-width="4" fill="none" opacity=".7"/>`).join('') +
    [...Array(14)].map((_, i) => `<circle cx="${((i * 47) % 260) - 130}" cy="${16 + ((i * 29) % (ph - 20))}" r="4" fill="${pp.pc || C.gold}"/>`).join(''); }
  s += `<path d="M-${w - 2},${h - 6} Q0,${h + 26} ${w - 2},${h - 6}" stroke="${b}" stroke-width="6" fill="none" opacity=".9"/>`;
  for (let i = 0; i < 9; i++) { const k = (i - 4) / 4; s += `<circle cx="${k * (w - 60)}" cy="${h * .55 + Math.abs(k) * -14 + 20}" r="7" fill="${b}"/>`; }
  for (let i = 0; i < 6; i++) { const k = (i - 2.5) / 2.5; s += `<circle cx="${k * 120}" cy="${h * .28}" r="5.5" fill="${b}"/>`; }
  s += `<rect x="-96" y="-12" width="192" height="22" rx="8" fill="${b}" stroke="${OL}" stroke-width="4"/>`;
  s += (sk.gid ? `</g>` : '') + `</g>`;
  return s;
}

// sk.saree: true draws a saree's lower half instead of a lehenga: fitted through the hips to the knee, then a soft
// flare to the floor (sk.sw = hem half-width, default 190); the pleated front panel is marked off by a bordered edge
// running from the left hip down to the hem on the right, with long folds and a border all along the hem; no lehenga
// dots (Sasural ki pehli shaadi, 2026-12-04, after the maker's saree reference)
function sareeSkirtSVG(sk, x, y, sc) {
  const c = sk.c || C.lehenga, d = sk.d || C.lehengaDark, b = sk.b || C.gold, h = sk.h || 330, w = sk.sw || 190;
  const shape = `M-90,0 C-96,${h * .3} -78,${h * .55} -86,${h * .68} Q-${w - 30},${h * .9} -${w},${h} Q0,${h + 18} ${w},${h} Q${w - 30},${h * .9} 86,${h * .68} C78,${h * .55} 96,${h * .3} 90,0 Z`;
  const id = 'sar' + (SKIRT_N++);
  let s = `<g transform="translate(${x},${y}) scale(${sc})"><path d="${shape}" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  s += `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})">`;
  // the pleated front panel (right of the diagonal edge) a shade darker, with long folds flaring to the hem
  s += `<path d="M-84,6 Q-10,${h * .45} ${w * .55},${h + 20} L${w + 20},${h + 20} L${w + 20},0 Z" fill="${d}" opacity=".28"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${-30 + i * 22},${h * .25 + i * 18} Q${-10 + i * 30},${h * .7} ${w * .62 + i * 26 - 10},${h + 10}" stroke="${d}" stroke-width="4" fill="none" opacity=".75"/>`;
  for (let i = 0; i < 3; i++) s += `<path d="M${-70 + i * 20},${h * .72} Q${-90 + i * 18},${h * .88} ${-w + 40 + i * 40},${h + 8}" stroke="${d}" stroke-width="3.5" fill="none" opacity=".6"/>`;
  // the bordered pleat edge: left hip → hem on the right, with little sparkle dots
  s += `<path d="M-86,4 Q-12,${h * .45} ${w * .52},${h + 10}" fill="none" stroke="${b}" stroke-width="14"/>`;
  for (let k = 1; k < 8; k++) { const t = k / 8, px = (1 - t) * (1 - t) * -86 + 2 * (1 - t) * t * -12 + t * t * w * .52, py = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * h * .45 + t * t * (h + 10); s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3" fill="#FFF6DA"/>`; }
  s += `</g>`;
  // hem border with sparkles, and a slim waist line
  s += `<path d="M-${w - 6},${h - 10} Q0,${h + 8} ${w - 6},${h - 10}" stroke="${b}" stroke-width="15" fill="none"/>`;
  for (let i = 0; i < 11; i++) { const k = (i - 5) / 5; s += `<circle cx="${(k * (w - 20)).toFixed(1)}" cy="${(h - 8 + (1 - k * k) * 8).toFixed(1)}" r="3" fill="#FFF6DA"/>`; }
  s += `<rect x="-92" y="-8" width="184" height="12" rx="5" fill="${d}" stroke="${OL}" stroke-width="3"/></g>`;
  return s;
}

// arm pose: a1 shoulder angle (0 = hanging down, + = out/up), a2 elbow bend (+ = out, - = in)
function arm(id, side, a1, a2, hand = 'open', o = {}) {
  const sd = side === 'L' ? -1 : 1;
  const pr = PERS[id] || {};
  const tw = o.tw || pr.tw || 100;
  if (!o.skin && pr.skin) o = Object.assign({}, o, { skin: pr.skin });
  const S = [sd * tw, -228], L1 = 118, L2 = 112;
  const r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180;
  const Eb = [S[0] + sd * L1 * Math.sin(r1), S[1] + L1 * Math.cos(r1)];
  const Hd = [Eb[0] + sd * L2 * Math.sin(r2), Eb[1] + L2 * Math.cos(r2)];
  const d = `M${S[0].toFixed(1)},${S[1].toFixed(1)} L${Eb[0].toFixed(1)},${Eb[1].toFixed(1)} L${Hd[0].toFixed(1)},${Hd[1].toFixed(1)}`;
  $(`${id}-a${side}o`).setAttribute('d', d);
  $(`${id}-a${side}s`).setAttribute('d', d);
  const k = o.sleeve === undefined ? .55 : o.sleeve;
  const sx = lerp(S[0], Eb[0], k), sy = lerp(S[1], Eb[1], k);
  // long sleeves (look option sleeveTo: 0 = to the elbow, 1 = to the wrist), e.g. a sherwani; else a short sleeve
  if (pr.sleeveTo !== undefined) { const fx = lerp(Eb[0], Hd[0], pr.sleeveTo * .82), fy = lerp(Eb[1], Hd[1], pr.sleeveTo * .82); $(`${id}-a${side}c`).setAttribute('d', `M${S[0]},${S[1]} L${Eb[0].toFixed(1)},${Eb[1].toFixed(1)} L${fx.toFixed(1)},${fy.toFixed(1)}`); }
  else $(`${id}-a${side}c`).setAttribute('d', `M${S[0]},${S[1]} L${sx.toFixed(1)},${sy.toFixed(1)}`);
  const bg = $(`${id}-a${side}b`);
  if (bg) { const bx = lerp(Eb[0], Hd[0], .78), by = lerp(Eb[1], Hd[1], .78), bx2 = lerp(Eb[0], Hd[0], .9), by2 = lerp(Eb[1], Hd[1], .9); bg.setAttribute('d', `M${bx.toFixed(1)},${by.toFixed(1)} L${bx2.toFixed(1)},${by2.toFixed(1)}`); }
  const hg = $(`${id}-h${side}`);
  if (hg.dataset.k !== hand) { hg.dataset.k = hand; hg.innerHTML = handSVG(hand, o.skin || C.skin); }
  const ang = Math.atan2(Hd[1] - Eb[1], Hd[0] - Eb[0]) * 180 / Math.PI - 90;
  hg.setAttribute('transform', `translate(${Hd[0].toFixed(1)},${Hd[1].toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${sd},1)`);
  return Hd;
}
function handSVG(kind, skin) {
  if (kind === 'point') return `<path d="M-18,-6 Q-22,18 -6,24 L22,26 Q30,24 24,16 L4,14 L4,48 Q4,58 -6,56 Q-14,54 -14,44 Z" fill="${skin}" stroke="${OL}" stroke-width="4.5" stroke-linejoin="round"/>`;
  if (kind === 'fist') return `<circle cx="0" cy="8" r="22" fill="${skin}" stroke="${OL}" stroke-width="${OW}"/>`;
  // thumbs up: a fist with the thumb along the forearm's direction (raise the forearm so it points up) (Sawal bahut hain)
  if (kind === 'thumb') return `<rect x="-14" y="14" width="22" height="46" rx="11" fill="${skin}" stroke="${OL}" stroke-width="4.5"/><circle cx="0" cy="8" r="22" fill="${skin}" stroke="${OL}" stroke-width="${OW}"/><path d="M-12,4 H14 M-12,14 H14" stroke="${OL}" stroke-width="3" opacity=".5"/>`;
  // two fingers up (counting "2", or a V): raise the forearm so the fingers point up (Customer kahan)
  if (kind === 'two') return `<path d="M-14,30 L-22,74 Q-22,84 -12,84 Q-4,84 -2,74 L2,40 M10,30 L16,74 Q18,84 26,82 Q34,80 32,70 L22,30" fill="${skin}" stroke="${OL}" stroke-width="4.5" stroke-linejoin="round"/><circle cx="0" cy="12" r="24" fill="${skin}" stroke="${OL}" stroke-width="${OW}"/><path d="M-12,4 H14" stroke="${OL}" stroke-width="3" opacity=".5"/>`;
  // open palm (waving)
  return `<path d="M-20,-4 Q-26,20 -16,34 L-18,52 Q-16,58 -10,54 L-6,38 L-4,58 Q0,64 6,58 L6,38 L12,56 Q18,60 20,54 L16,34 Q24,22 20,-4 Z" fill="${skin}" stroke="${OL}" stroke-width="4.5" stroke-linejoin="round"/>`;
}

// face + idle life (blink, breath, sway). Call every frame.
function face(id, t, f = {}) {
  const seed = f.seed || 0;
  // blink every ~3.6 s, 0.16 s long
  const per = 3.6 + (seed % 3) * .4, ph = ((t + seed * 1.3) % per);
  const blink = ph < .16 ? Math.sin(ph / .16 * Math.PI) : 0;
  // squint: 0..1 narrows both eyes (a sly, knowing look) (Ex ki shaadi, 2026-12-09)
  const closed = f.closed ? 1 : Math.max(blink, (f.squint || 0) * .55);
  // look: [x, y] from -1 to 1 moves the pupils (look at the phone, at another character, up in thought)
  const lx = f.look ? f.look[0] * 10 : 0, ly = f.look ? f.look[1] * 8 : 0;
  tf($(`${id}-eyeL`), lx, ly, 1, 0, -38, -378, 1 - closed * .92);
  tf($(`${id}-eyeR`), lx, ly, 1, 0, 38, -378, 1 - (f.wink ? 1 : closed) * .92); // wink: right eye shut
  if (f.mouth) { const m = $(`${id}-mouth`); if (m.dataset.k !== f.mouth) { m.dataset.k = f.mouth; m.setAttribute('d', MOUTH[f.mouth] || MOUTH.flat); m.setAttribute('fill', /big|grin|o|talk/.test(f.mouth) ? '#6E2A22' : 'none'); } }
  if (f.brows) { const b = BROWS[f.brows]; $(`${id}-bl`).setAttribute('d', b[0]); $(`${id}-br`).setAttribute('d', b[1]); }
  op($(`${id}-blush`), f.blush || 0);
  // stars: 0..1 swaps the eyes for gold stars (dazzled, 'aankhein chamak gayi') (Shaadi hacks, 2026-12-09)
  { const st = $(`${id}-stars`); if (st) { op(st, f.stars || 0); op($(`${id}-eyes`), 1 - (f.stars || 0)); } }
  op($(`${id}-sweat`), f.sweat || 0);
  // tear: 0..1, a tear wells under the left eye (0..0.3) and then rolls down the cheek (Mummy kharcha mat karo, 2026-12-08)
  if ($(`${id}-tear`)) { const k = f.tear || 0; op($(`${id}-tear`), k > 0 ? Math.min(1, k / .3) : 0); tf($(`${id}-tear`), 0, Math.max(0, k - .3) * 60, 1); }
  if (f.sweat) tf($(`${id}-sweat`), 0, ((t * 1.2) % 1) * 18, 1);
  // breathing + gentle head sway
  const br = 1 + wave(t, .28, seed) * .008;
  tf($(`${id}-body`), 0, 0, 1, 0, 0, 0, br);
  const tilt = (f.tilt || 0) + noise(t * .8, seed) * 2.2;
  tf($(`${id}-head`), 0, (f.nod || 0), 1, tilt, 0, -290);
}
// loudness of the voice-over at time t, 0..1 (VOICE_ENV is built in by tools/build_reel.py from the reel's voice)
function voiceLevel(t) {
  if (typeof VOICE_ENV === 'undefined' || !VOICE_ENV.length) return -1;
  const i = t * ENV_FPS, a = Math.max(0, Math.min(VOICE_ENV.length - 1, Math.floor(i))), b = Math.min(VOICE_ENV.length - 1, a + 1);
  return lerp(VOICE_ENV[a], VOICE_ENV[b], clamp(i - a));
}
// talking mouth: opens with the real voice when the envelope is there (lip sync), else a gentle open/close loop
function talkMouth(t, speaking) {
  if (!speaking) return 'smile';
  const v = voiceLevel(t);
  if (v >= 0) return v > .5 ? 'talk' : (v > .18 ? 'flat' : 'shy');
  const w = Math.abs(Math.sin(t * 11)) + Math.abs(Math.sin(t * 7.3)) * .6; return w > .9 ? 'talk' : 'flat';
}

// ---------- props ----------
function windowSVG(x, y, w = 200, h = 230, o = {}) {
  let s = `<g transform="translate(${x},${y})">`;
  s += `<rect x="0" y="0" width="${w}" height="${h}" rx="6" fill="${o.night ? '#2E3D63' : C.sky}" stroke="${OL}" stroke-width="${OW}"/>`;
  if (o.night) s += `<path d="M${w * .62},${h * .2} a26,26 0 1,0 18,40 a20,20 0 1,1 -18,-40 Z" fill="${C.gold}"/>`;
  else s += `<path d="M${w * .15},${h * .32} q12,-14 28,-6 q10,-12 26,0 q14,2 10,12 h-62 z" fill="#fff" opacity=".9"/><circle cx="${w * .74}" cy="${h * .3}" r="22" fill="${C.gold}" opacity=".95"/>`;
  s += `<path d="M${w / 2},0 V${h} M0,${h / 2} H${w}" stroke="${OL}" stroke-width="${OW}"/>`;
  s += `<rect x="-14" y="${h - 4}" width="${w + 28}" height="16" rx="4" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/>`;
  if (o.curtain) {
    s += `<path d="M-30,-14 L36,-14 Q24,${h * .5} 40,${h + 6} L-30,${h + 6} Z" fill="${o.curtain}" stroke="${OL}" stroke-width="${OW}"/>`;
    s += `<path d="M${w + 30},-14 L${w - 36},-14 Q${w - 24},${h * .5} ${w - 40},${h + 6} L${w + 30},${h + 6} Z" fill="${o.curtain}" stroke="${OL}" stroke-width="${OW}"/>`;
    s += `<rect x="-44" y="-24" width="${w + 88}" height="12" rx="6" fill="${C.woodDark}" stroke="${OL}" stroke-width="3"/>`;
  }
  return s + `</g>`;
}
function plantSVG(x, y, sc = 1) {
  return `<g transform="translate(${x},${y}) scale(${sc})"><g class="sway">` +
    `<path d="M0,-20 Q-50,-80 -44,-130 Q-10,-90 0,-20 Z" fill="${C.leaf}" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M0,-20 Q40,-90 20,-150 Q-6,-90 0,-20 Z" fill="${C.leafDark}" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M0,-20 Q60,-60 70,-100 Q20,-90 0,-20 Z" fill="${C.leaf}" stroke="${OL}" stroke-width="4"/></g>` +
    `<path d="M-34,-24 L34,-24 L26,40 L-26,40 Z" fill="#C9673F" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<rect x="-40" y="-32" width="80" height="16" rx="5" fill="#D9774D" stroke="${OL}" stroke-width="4"/></g>`;
}
function lampSVG(x, len = 200) {
  return `<g transform="translate(${x},0)"><path d="M0,0 V${len}" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-46,${len + 40} Q-40,${len} 0,${len} Q40,${len} 46,${len + 40} Z" fill="#2F5D57" stroke="${OL}" stroke-width="${OW}"/>` +
    `<circle cx="0" cy="${len + 44}" r="10" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>`;
}
function shelfSVG(x, y) {
  let s = `<g transform="translate(${x},${y})"><rect x="0" y="0" width="230" height="16" rx="4" fill="${C.wood}" stroke="${OL}" stroke-width="4"/>`;
  const cols = [C.red, C.goldTan, C.teal, C.pink, C.marigold];
  for (let i = 0; i < 5; i++) s += `<rect x="${14 + i * 43}" y="${-34 - (i % 2) * 10}" width="28" height="${34 + (i % 2) * 10}" rx="5" fill="${cols[i]}" stroke="${OL}" stroke-width="3.5"/>`;
  return s + `</g>`;
}
function almirahSVG(id, x, y, sc = 1) {
  // wardrobe: body + two doors (doors animated via ids)
  let s = `<g id="${id}" transform="translate(${x},${y}) scale(${sc})">`;
  s += `<rect x="-170" y="-560" width="340" height="560" rx="12" fill="${C.woodDark}" stroke="${OL}" stroke-width="${OW}"/>`;
  s += `<rect x="-150" y="-540" width="300" height="520" rx="6" fill="#4E3A1E"/>`;
  s += `<path d="M-140,-470 H140" stroke="${C.goldTan}" stroke-width="6"/>`;
  s += `<g id="${id}-inside"></g>`;
  s += `<g id="${id}-dL"><rect x="-150" y="-540" width="150" height="520" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="-128" y="-510" width="106" height="200" rx="8" fill="none" stroke="${C.woodDark}" stroke-width="5"/><rect x="-128" y="-280" width="106" height="230" rx="8" fill="none" stroke="${C.woodDark}" stroke-width="5"/><circle cx="-20" cy="-290" r="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>`;
  s += `<g id="${id}-dR"><rect x="0" y="-540" width="150" height="520" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="22" y="-510" width="106" height="200" rx="8" fill="none" stroke="${C.woodDark}" stroke-width="5"/><rect x="22" y="-280" width="106" height="230" rx="8" fill="none" stroke="${C.woodDark}" stroke-width="5"/><circle cx="20" cy="-290" r="8" fill="${C.gold}" stroke="${OL}" stroke-width="3"/></g>`;
  s += `<rect x="-184" y="-578" width="368" height="26" rx="8" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>`;
  return s + `</g>`;
}
// lehenga on a hanger (blouse + skirt + dupatta)
function lehengaHangerSVG(id, sk = {}, sc = 1) {
  const c = sk.c || C.lehenga, b = sk.b || C.gold;
  let s = `<g id="${id}"><g transform="scale(${sc})">`;
  s += `<path d="M0,-80 Q0,-100 14,-98 Q26,-94 20,-82" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M-80,-40 L0,-80 L80,-40" fill="none" stroke="${C.woodDark}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M-78,-40 Q-60,-48 -40,-50 Q0,-30 40,-50 Q60,-48 78,-40 L70,10 L-70,10 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>`;
  s += `<path d="M-40,-50 Q0,-24 40,-50" fill="none" stroke="${b}" stroke-width="8"/>`;
  s += skirtSVG(sk, 0, 30, .72);
  s += `<path d="M58,-44 Q120,60 96,260 L70,250 Q86,80 40,-30 Z" fill="${sk.dupatta || C.goldTan}" stroke="${OL}" stroke-width="4" opacity=".95"/>`;
  s += `</g></g>`;
  return s;
}
function priceTagSVG(id, text, x, y, o = {}) {
  const fs = o.fs || 34, w = Math.max(150, text.length * fs * .62 + 70), L = -w / 2 - 10, R = w / 2 - 10;
  return `<g id="${id}" transform="translate(${x},${y})"><g id="${id}-in"><path d="M0,0 L0,40" stroke="${OL}" stroke-width="3"/>` +
    `<path d="M${L + 10},40 L${R},40 L${R + 30},74 L${R},108 L${L + 10},108 Q${L},108 ${L},98 L${L},50 Q${L},40 ${L + 10},40 Z" fill="${o.fill || C.white}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
    `<circle cx="${R + 4}" cy="74" r="7" fill="${C.cream}" stroke="${OL}" stroke-width="3"/>` +
    `<text x="${(L + R) / 2}" y="${74 + fs * .36}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${fs}" fill="${o.color || C.red}">${text}</text></g></g>`;
}
function cardSVG(id, x, y, n) {
  return `<g id="${id}" transform="translate(${x},${y})"><g id="${id}-in">` +
    `<rect x="-95" y="-130" width="190" height="260" rx="14" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-78" y="-113" width="156" height="226" rx="8" fill="none" stroke="${C.gold}" stroke-width="4"/>` +
    `<circle cx="0" cy="-38" r="36" fill="none" stroke="${C.gold}" stroke-width="5"/><circle cx="0" cy="-38" r="22" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="3 5"/>` +
    `<text x="0" y="40" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="${C.gold}" letter-spacing="2">SHAADI</text>` +
    `<text x="0" y="82" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="${C.cream}">${n}</text></g></g>`;
}
function torSVG(y, w = W) {
  // marigold toran with leaves
  let s = `<g transform="translate(0,${y})"><path d="M0,0 H${w}" stroke="${OL}" stroke-width="4"/>`;
  for (let x = 30; x < w; x += 90) {
    s += `<path d="M${x - 20},6 Q${x},44 ${x + 20},6 Z" fill="${C.leaf}" stroke="${OL}" stroke-width="3"/>`;
    for (let k = 0; k < 4; k++) s += `<circle cx="${x + 45}" cy="${14 + k * 30}" r="15" fill="${k % 2 ? C.marigold2 : C.marigold}" stroke="${OL}" stroke-width="3"/>`;
  }
  return s + `</g>`;
}
function fairyLightsSVG(y, w = W) {
  let s = `<path d="M0,${y} Q${w / 4},${y + 60} ${w / 2},${y} Q${w * 3 / 4},${y + 60} ${w},${y}" fill="none" stroke="${OL}" stroke-width="3"/>`;
  for (let i = 1; i < 16; i++) { const x = i * w / 16; const k = (x % (w / 2)) / (w / 2); const yy = y + Math.sin(k * Math.PI) * 45; s += `<circle class="twinkle" data-i="${i}" cx="${x}" cy="${yy + 10}" r="8" fill="${C.gold}" stroke="${OL}" stroke-width="2.5"/>`; }
  return s;
}
function phoneSVG(id, x, y, w = 420, h = 820, inner = '') {
  return `<g id="${id}" transform="translate(${x},${y})"><g id="${id}-in">` +
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="56" fill="#1E1715" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="${-w / 2 + 16}" y="${-h / 2 + 16}" width="${w - 32}" height="${h - 32}" rx="42" fill="${C.white}"/>` +
    `<rect x="-40" y="${-h / 2 + 30}" width="80" height="20" rx="10" fill="#1E1715"/>` +
    `<g id="${id}-screen">${inner}</g></g></g>`;
}
function sofaSVG(x, y) {
  return `<g transform="translate(${x},${y})"><rect x="-300" y="-150" width="600" height="160" rx="40" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-340" y="-90" width="90" height="150" rx="34" fill="#A31D1D" stroke="${OL}" stroke-width="${OW}"/><rect x="250" y="-90" width="90" height="150" rx="34" fill="#A31D1D" stroke="${OL}" stroke-width="${OW}"/></g>`;
}
function counterSVG(y = FLOOR, col = C.wood) {
  return `<rect x="-20" y="${y}" width="${W + 40}" height="${H - y}" fill="${col}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<rect x="-20" y="${y - 18}" width="${W + 40}" height="30" rx="6" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
    `<path d="M0,${y + 120} H${W} M0,${y + 330} H${W}" stroke="#86593A" stroke-width="5" opacity=".6"/>`;
}
function wallSVG(top = C.wall, low = C.wallLow) {
  return `<rect x="0" y="0" width="${W}" height="${H}" fill="${top}"/><rect x="0" y="${FLOOR - 260}" width="${W}" height="260" fill="${low}"/>` +
    `<path d="M0,${FLOOR - 260} H${W}" stroke="#E2CBA6" stroke-width="6"/>`;
}
function coinSVG(x, y, r = 26) { return `<g transform="translate(${x},${y})"><circle r="${r}" fill="${C.gold}" stroke="${OL}" stroke-width="4"/><text y="${r * .36}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${r}" fill="#A16F35">₹</text></g>`; }

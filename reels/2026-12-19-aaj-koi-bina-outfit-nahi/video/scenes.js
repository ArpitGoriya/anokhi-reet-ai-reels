// ===== Aaj Koi Bina Outfit Nahi Jayega!: the mascot comment reel on sunburst backdrops (reference look) =====
// Each beat = one caption chunk: a new sunburst colour, a yellow pill on top, the Devanagari line in a dark box at
// the bottom. New in the library: sunburstBG/sunburstUpd, avatarSVG, commentRowsHTML, yellowPillHTML, devCapHTML,
// matchCardSVG; cast AK_MASCOT (+.glam).
const BEATS = [
  ['#FF7A1A', '#FF9A3C', '#7A2A12', '19 DECEMBER', 'रुको! आज *उन्नीस दिसंबर* है!'],
  ['#F2557E', '#F7799A', '#7A1E32', 'AAJ KOI BINA OUTFIT NAHI JAYEGA!', 'शादी का season है... आज कोई भी *बिना outfit* के शादी में नहीं जाएगा!'],
  ['#B045D8', '#C66BE6', '#4A1A5E', 'OUTFIT CHAHIYE? LIKHO "LEHENGA"', 'अगर आपको शादी के लिए outfit चाहिए, तो comment में लिखो... *"lehenga"!*'],
  ['#2F6BE0', '#4D86F0', '#162A5E', 'ALMIRAH BHARI HAI? LIKHO "EARN"', 'और अगर आपकी almirah में lehenga पड़ा है, तो लिखो... *"EARN"!*'],
  ['#8A4BE6', '#A06BF0', '#3A1E66', 'ANOKHI REET MATCHMAKER', 'हम ढूंढेंगे आपके *size, budget और शहर* का outfit!'],
  ['#9A4BD8', '#B36BE8', '#3E1A5A', 'NEW MATCH!', 'Outfit वाला और पहनने वाला... *perfect match!*'],
  ['#FF7A1A', '#FF9A3C', '#7A2A12', 'ON ANOKHI REET APP', 'आपका match हम अपनी *app* पर लगाएंगे!'],
  ['#F2A51C', '#F7BD45', '#7A4A10', 'ONE GETS THE LOOK, ONE GETS THE MONEY!', 'एक को मिलेगा dream lehenga, दूसरे को *कमाई!*'],
  ['#F7C21C', '#FAD350', '#7A5A10', 'BAS YAAD RAHE!', 'बस याद रखना... *follow करके* ही comment करना है!'],
  ['#F2557E', '#F7799A', '#7A1E32', 'FOLLOW KARKE COMMENT!', 'इसलिए पहले *follow* कर लेना!'],
];
const MS = AK_MASCOT, MSC = .58, MY = 1250 - 372 * MSC;     // mascot: feet on the hill at y 1250
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const G = (o = {}) => Object.assign({ girl: true }, o);
const AV = [G({ bg: '#F9C93A' }), { bg: '#7FD3F7', hair: '#3A2A20' }, G({ bg: '#F7A1C4', skin: '#C98B62' }), { bg: '#A8E6C4', skin: '#B97A55' }, G({ bg: '#FBD3B0', hair: '#5A3A22' }), { bg: '#C9B8F5' }];
const conf = id => confettiSVG(id, 36);
let N = 0;
function beat(o) {
  const n = ++N, b = BEATS[n - 1], a = 'c' + n, e = n < BEATS.length ? 'c' + (n + 1) : 9999, u = o.upd;
  o.svg = sunburstBG('sb' + n, b[0], b[1], b[2]) + (o.svg || '');
  o.html = yellowPillHTML(b[3], 290) + (o.html || '') + devCapHTML(b[4], 1310, `data-t="0" data-out="${(VOICE_END + .3).toFixed(2)}"`);
  o.noCap = true;
  o.upd = (t, lt, s) => { sunburstUpd('sb' + n, t); if (u) u(t, lt, s); };
  addScene(a, e, o);
}
const mascot = (id, look = MS, x = 540) => stand(id, look, x, MY, MSC);

// 1: "Ruko! Aaj 19 December hai!"
beat({
  svg: `<g transform="translate(540,560) rotate(-6)"><g data-t="c1+0.1" data-k="stamp">${burstSVG('', '#FFE15C', 210, 10, '#141110')}<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="#141110">19</text><text y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#C8102E">DECEMBER</text></g></g>` + mascot('m1'),
  upd(t) { life('m1', t, { look: [0, -0.5], mouth: 'shock', brows: 'up', tilt: -4, L: [150, 50], hL: 'open', R: [150, 50], hR: 'open', y: hop(t, T('c1') + .2, 30) }); }
});
// 2: outfits pair up with people, a heart over each pair
const PAIR = (x, y, i, t0) => `<g transform="translate(${x},${y})"><g data-t="${t0}" data-k="pop"><g transform="translate(-52,0)">${avatarSVG(AV[i])}</g><circle cx="52" r="46" fill="#fff" stroke="#141110" stroke-width="5"/>${at(52, 8, lehengaHangerSVG('', [{ c: '#F06AA4', d: '#D24E88' }, { c: '#E5A82E', d: '#C9821E' }, { c: '#2E9E6A', d: '#1F7A4D' }][i % 3], .2))}` +
  `<path transform="translate(0,-74) scale(.55)" d="M0,30 C-20,14 -46,0 -46,-22 C-46,-40 -28,-48 -16,-44 C-8,-41 -3,-36 0,-30 C3,-36 8,-41 16,-44 C28,-48 46,-40 46,-22 C46,0 20,14 0,30 Z" fill="#E0182E" stroke="#141110" stroke-width="5"/></g></g>`;
beat({
  svg: PAIR(220, 520, 0, 'c2+0.3') + PAIR(540, 480, 1, 'c2+0.9') + PAIR(860, 520, 2, 'c2+1.5') + mascot('m2'),
  upd(t) { life('m2', t, { look: [0, -0.4], mouth: 'talk', brows: 'up', tilt: Math.sin(t * 3) * 5, L: [140, 60], hL: 'open', R: [140, 60], hR: 'open' }); }
});
// 3: comments "LEHENGA"
beat({
  html: commentRowsHTML([['@riya_07', AV[0]], ['@anu.xo', AV[2]], ['@pooja_s', AV[4]]], 540, 440, 'LEHENGA', '#E8457A', (T('c3') + .5).toFixed(2), .55),
  svg: mascot('m3'),
  upd(t) { life('m3', t, { look: [0.2, -0.7], mouth: t < T('c4') - .2 ? 'talk' : 'grin', brows: 'up', tilt: 5, R: [160, 20], hR: 'point', L: [20, -10], hL: 'open' }); }
});
// 4: comments "EARN"
beat({
  html: commentRowsHTML([['@neha_k', AV[1]], ['@krupa.p', AV[5]], ['@meera_07', AV[3]]], 540, 440, 'EARN', '#2F6BE0', (T('c4') + .6).toFixed(2), .55),
  svg: mascot('m4'),
  upd(t) { life('m4', t, { look: [-0.2, -0.7], mouth: 'talk', brows: 'up', tilt: -5, L: [160, 20], hL: 'point', R: [20, -10], hR: 'open' }); }
});
// 5: matchmaker: a grid of outfits and faces, a magnifying glass searching
const GRID5 = `<rect x="-260" y="-170" width="520" height="340" rx="28" fill="#fff" stroke="#141110" stroke-width="6"/>` +
  [...Array(8)].map((_, i) => { const x = -195 + (i % 4) * 130, y = -78 + Math.floor(i / 4) * 156; return i % 2 ? `<g transform="translate(${x},${y})">${avatarSVG(Object.assign({ r: 46 }, AV[i % 6]))}</g>` : `<g transform="translate(${x},${y})"><circle r="46" fill="#FFF2DF" stroke="#141110" stroke-width="5"/>${at(0, 8, lehengaHangerSVG('', [{ c: '#F06AA4', d: '#D24E88' }, { c: '#2E9E6A', d: '#1F7A4D' }, { c: '#E5A82E', d: '#C9821E' }, { c: '#890304', d: '#5E0203' }][(i / 2) % 4], .2))}</g>`; }).join('');
beat({
  svg: `<g transform="translate(540,560)"><g data-t="c5" data-k="pop">${GRID5}</g><g id="s5-mg"><circle r="62" fill="#ffffff55" stroke="#141110" stroke-width="12"/><circle r="62" fill="none" stroke="#F9C93A" stroke-width="5"/><path d="M44,44 L100,100" stroke="#141110" stroke-width="22" stroke-linecap="round"/><path d="M48,48 L96,96" stroke="#B8862E" stroke-width="12" stroke-linecap="round"/></g></g>` + mascot('m5'),
  upd(t) { const q = (t - T('c5')) * 1.6; tf($('s5-mg'), Math.sin(q) * 180, Math.cos(q * 1.3) * 70, 1);
    life('m5', t, { look: [Math.sin(q) * .6, -0.7], mouth: 'talk', brows: 'sure', tilt: Math.sin(q) * 4, L: THINK, hL: 'fist', R: [20, -10], hR: 'open' }); }
});
// 6: NEW MATCH card + confetti
beat({
  svg: conf('s6c') + `<g transform="translate(540,560)"><g data-t="c6+0.2" data-k="stamp">${matchCardSVG({ bg: '#FFF2DF', r: 70 }, G({ bg: '#F7A1C4' }), 'PERFECT MATCH', 'NEW MATCH!')}</g></g>` +
    `<g transform="translate(380,560)">${at(0, 14, lehengaHangerSVG('', { c: '#F06AA4', d: '#D24E88', b: C.gold }, .34))}</g>` + mascot('m6'),
  upd(t) { confettiFall('s6c', t, T('c6') + .3, 36); life('m6', t, { look: [0, -0.6], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 4) * 6, L: [150, 40], hL: 'open', R: [150, 40], hR: 'open', y: hop(t, T('c6') + .3, 22) }); }
});
// 7: the match card slides into the app on a phone
beat({
  svg: at(540, 820, phoneSVG('s7p', 0, 0, 560, 1000, arHeader(-430) + `<text y="-300" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#141110">Matches for you</text>` +
    `<g id="s7-card"><g transform="scale(.8)">${matchCardSVG({ bg: '#FFF2DF' }, G({ bg: '#F7A1C4' }), 'PERFECT MATCH', 'YOUR MATCH')}</g><g transform="translate(-128,0) scale(.8)">${at(0, 14, lehengaHangerSVG('', { c: '#F06AA4', d: '#D24E88', b: C.gold }, .34))}</g></g>` +
    `<rect x="-220" y="200" width="440" height="80" rx="20" fill="#F2EEE9"/><rect x="-220" y="300" width="440" height="80" rx="20" fill="#F2EEE9"/>`), .82) + stand('m7', MS, 920, 1250 - 372 * .5, .5),
  upd(t) { const k = E.back(clamp((t - T('c7') - .4) / .6)); tf($('s7-card'), lerp(700, 0, k), -100, 1);
    life('m7', t, { look: [-0.8, -0.4], mouth: 'talk', brows: 'up', tilt: -6, L: [120, 40], hL: 'point', R: [20, -10], hR: 'open' }); }
});
// 8: one gets the look, one gets the money
beat({
  svg: stand('m8', MS.glam, 330, MY, MSC) + stand('d8', PR_DIDI, 760, MY, MSC) + `<g id="s8-card"><g transform="scale(.55)">${weddingCardSVG('Shaadi', 'Invite')}</g></g>` +
    [...Array(6)].map((_, i) => `<g id="s8c${i}">${coinSVG(0, 0, 24)}</g>`).join(''),
  html: `<div style="position:absolute;left:330px;top:1200px" data-t="c8+0.3" data-k="pop"><span style="background:#fff;border:4px solid #141110;border-radius:20px;padding:6px 18px;font:900 28px Inter">THE LOOK ✨</span></div>` +
    `<div style="position:absolute;left:760px;top:1200px" data-t="c8+1.2" data-k="pop"><span style="background:#fff;border:4px solid #141110;border-radius:20px;padding:6px 18px;font:900 28px Inter">THE MONEY 💰</span></div>`,
  upd(t) { const k = clamp((t - T('c8')) / 2.6); tf($('s8-card'), lerp(-150, 1230, k), 520 - Math.sin(k * Math.PI) * 120, 1, k * 40);
    life('m8', t, { look: [0.2, -0.3], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 4) * 8, L: [150 + Math.sin(t * 4) * 12, 40], hL: 'open', R: [150 - Math.sin(t * 4) * 12, 40], hR: 'open', y: Math.abs(Math.sin(t * 4)) * -10 });
    const h = life('d8', t, { look: [-0.3, -0.2], mouth: 'grin', brows: 'up', tilt: 5, R: [100, 30], hR: 'fist', L: [100, 30], hL: 'fist' });
    [...Array(6)].forEach((_, i) => { const q = ((t - T('c8') - .9) * .8 + i / 6) % 1; tf($('s8c' + i), 650 + (i * 47) % 230, lerp(420, 700, q), 1, q * 300); op($('s8c' + i), t > T('c8') + .9 ? Math.sin(q * Math.PI) : 0); }); }
});
// 9: + FOLLOW → FOLLOWED
beat({
  html: `<div style="position:absolute;left:0;width:${W}px;top:470px;text-align:center"><span id="s9-b" style="display:inline-block;background:#fff;border:6px solid #141110;border-radius:60px;padding:22px 70px;font:900 60px Inter;color:#141110;box-shadow:0 8px 0 #0004">+ FOLLOW</span></div>` +
    `<div id="s9-h" style="position:absolute;left:640px;top:560px;font-size:110px">👆</div>`,
  svg: mascot('m9'),
  upd(t) { const tap = T('c9') + 1.3, done = t > tap + .12, b = $('s9-b'), hd = $('s9-h'), k = E.out(clamp((t - T('c9') - .4) / .8));
    hd.style.transform = `translate(${lerp(260, 0, k)}px,${lerp(400, 0, k) + (t > tap && t < tap + .2 ? 14 : 0)}px)`; hd.style.opacity = t < tap + .8 ? 1 : 0;
    b.textContent = done ? 'FOLLOWED ✓' : '+ FOLLOW'; b.style.background = done ? '#1F9D55' : '#fff'; b.style.color = done ? '#fff' : '#141110'; b.style.transform = `scale(${t > tap && t < tap + .2 ? .94 : 1})`;
    life('m9', t, { look: [0.3, -0.7], mouth: 'talk', brows: 'up', tilt: 5, R: [160, 30], hR: 'point', L: [20, -10], hL: 'open' }); }
});
// 10: LEHENGA + EARN bubbles with a heart, then the logo and the end card
beat({
  svg: conf('s10c') + stand('m10', MS, 540, MY, MSC),
  html: `<div style="position:absolute;left:280px;top:470px" data-t="c10" data-k="pop"><span style="background:#E8457A;color:#fff;border:5px solid #141110;border-radius:40px;padding:14px 34px;font:900 40px Inter">LEHENGA</span></div>` +
    `<div style="position:absolute;left:540px;top:440px;font-size:80px" data-t="c10+0.4" data-k="pop">❤️</div>` +
    `<div style="position:absolute;left:800px;top:470px" data-t="c10+0.2" data-k="pop"><span style="background:#2F6BE0;color:#fff;border:5px solid #141110;border-radius:40px;padding:14px 34px;font:900 40px Inter">EARN</span></div>` +
    `<div style="position:absolute;left:540px;top:600px" data-t="c10+1.0" data-k="pop"><img src="${SEAL()}" style="width:150px;height:150px;border-radius:50%;border:5px solid #141110"></div>` +
    `<div style="position:absolute;left:540px;top:1300px" data-t="${(VOICE_END + .4).toFixed(2)}" data-k="pop"><span style="display:inline-block;background:#1B1420;border:5px solid #F9C93A;border-radius:26px;padding:14px 34px;font:900 40px Inter;color:#fff;white-space:nowrap">Anokhi Reet app · <span style="color:#F9C93A">link in bio</span></span></div>` +
    `<div class="follow" style="left:540px;top:1440px" data-t="${(VOICE_END + .7).toFixed(2)}"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="s10-fb"><span id="s10-ff">Follow</span></span></div>`,
  noWm: true,
  upd(t) { confettiFall('s10c', t, VOICE_END + .3, 36);
    life('m10', t, { look: [0, -0.4], mouth: t < VOICE_END ? 'talk' : 'grin', brows: 'up', tilt: Math.sin(t * 3) * 5, R: t > VOICE_END ? WAVE(t, VOICE_END) : [140, 60], hR: 'open', L: [140, 60], hL: 'open' });
    const fp = VOICE_END + 2, fb = $('s10-fb'), fd = t > fp + .12; fb.style.display = 'inline-block'; fb.style.transform = `scale(${t > fp && t < fp + .25 ? .92 : 1})`;
    $('s10-ff').textContent = fd ? 'Following ✓' : 'Follow'; fb.style.background = fd ? '#E3F3EA' : '#890304'; fb.style.color = fd ? '#1F7A4D' : '#FFF2DF'; }
});

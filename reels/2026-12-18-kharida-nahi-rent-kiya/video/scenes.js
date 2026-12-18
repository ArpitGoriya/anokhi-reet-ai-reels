// ===== Kharida nahi, Rent kiya: one continuous try-on shot in her bedroom mirror, with a "3D feel" =====
// (teammate asked for 3D; the 2D look is an owner rule, so: depth shading, satin shine, a real turn with a back
// view, a mirror reflection that shows the other side, a room in perspective, a slow camera push-in.)
// New in the library: mirrorRoomBG/mirrorRoomUpd, backView/backSet, skirt options satin + gid, look option
// fringeCape, pricePopHTML, cast KN_GIRL.
const GX = 400, GS = 1.08, GY = 1330 - 372 * GS;   // the girl: feet at y 1330
const MX = 820, MY = 999, MS = .62;      // her reflection in the mirror: feet at y 1230
PL.g = { x: GX, y: GY, sc: GS }; PL.m = { x: MX, y: MY, sc: MS };
const ROOM = mirrorRoomBG('rm').replace(`<g id="rm-refl"></g>`, `<g id="rm-refl"><ellipse cx="${MX}" cy="1232" rx="130" ry="14" fill="#3B2418" opacity=".14"/><g id="rm-mg">${person('m', KN_GIRL('m'))}</g></g>`);

// the turn: angle in degrees over time (0 = facing us, 180 = back to us)
function turnAngle(t) {
  const a = T('c3') + .15, b = T('c4') + .85, sp = T('c6') - .45;
  // back to us, then a three-quarter turn back toward us for the look over the shoulder (c4), then round to the front
  let d = 180 * E.io(clamp((t - a) / 1.1)) - 55 * E.io(clamp((t - T('c4')) / .35)) + 235 * E.io(clamp((t - b) / .8));
  d += 360 * E.io(clamp((t - sp) / .9));          // the twirl as the price lands
  return d;
}
const sparks = (t0, pts) => pts.map(([x, y, s]) => `<div style="position:absolute;left:${x}px;top:${y}px;font-size:${s}px" data-t="${t0}" data-out="${t0}+1.4" data-k="pop">✨</div>`).join('');
const PIN = `<div data-t="c7+0.2" data-k="rise" style="position:absolute;left:540px;top:300px;width:780px;background:#fff;border-radius:28px;box-shadow:0 10px 30px #0003;padding:20px 26px;font-family:Inter"><div style="display:flex;gap:18px;align-items:center">` +
  `<img src="${SEAL()}" style="width:84px;height:84px;border-radius:50%"><div style="text-align:left"><div style="font:800 28px Inter;color:#655C57">📌 Pinned · <b style="color:#890304">anokhireet</b></div>` +
  `<div style="font:800 38px Inter;color:#1A1A1A;margin-top:4px">Ye lehenga yahan milega 👉 <span style="color:#890304">link</span></div></div></div></div>`;

addScene(0, 9999, {
  svg: ROOM + `<ellipse id="g-sh" cx="${GX}" cy="1332" rx="230" ry="26" fill="#3B2418" opacity=".22"/><g id="g-fig">${person('g', KN_GIRL('g'))}</g>`,
  cam: [1, 1.1], fy: 900,
  html: pillH(540, 330, 0.1, '📸 <b style="color:#F8D36A">SCREENSHOT</b> LE LO', 'maroon big', 'c3') +
    pillH(540, 330, 'c3', 'Kharida nahi…', 'maroon big', 'c4') +
    pillH(540, 330, 'c4', '…<b style="color:#F8D36A">RENT</b> kiya ✨', 'maroon big', 'c5') +
    sparks('c4+0.1', [[160, 560, 64], [560, 520, 54], [610, 820, 46], [120, 900, 50]]) +
    pricePopHTML(T('c5').toFixed(2), (T('c6') + .15).toFixed(2), '₹8,000', '₹2,500', 790, 420, T('c7').toFixed(2)) +
    sparks('c6+0.2', [[110, 1050, 66], [620, 1120, 60], [80, 760, 48], [660, 760, 52]]) +
    PIN +
    `<div class="follow" style="left:540px;top:1420px" data-t="${(VOICE_END + .4).toFixed(2)}"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="kf-b"><span id="kf-f">Follow</span></span></div>`,
  init() { backView('g'); backView('m'); },
  upd(t) {
    mirrorRoomUpd('rm', t);
    const ang = turnAngle(t), cs = Math.cos(ang * Math.PI / 180);
    const sx = Math.sign(cs || 1) * Math.max(.22, Math.abs(cs));
    const backNow = cs < 0;
    // a look over the shoulder (c4 → the turn back): the face shows while the body is still back to us
    const shoulder = t > T('c4') && t < T('c4') + 1.2;
    // the flare: the skirt swings out on the twirl and when she holds it out
    const hold = t > T('c5') + .2 && t < T('c7') - .1;
    const fl = 1 + .3 * Math.sin(clamp((t - T('c6') + .45) / 1.1) * Math.PI) + (hold ? .1 : 0);
    const bob = Math.sin(t * 2.1) * 3;
    tf($('g-fig'), GX, GY + bob, GS * sx, 0, 0, 0, GS);
    tf($('g-sh'), 0, 0, 1); $('g-sh').setAttribute('rx', (150 + 80 * Math.abs(cs) + (fl - 1) * 200).toFixed(1));
    tf($('g-skirt'), 0, 0, fl, 0, 0, 0, 1 + (fl - 1) * .15);
    tf($('g-sat'), Math.sin(t * 1.6) * 40 + (ang % 360) * .3, 0, 1);
    backSet('g', backNow && !shoulder ? 1 : 0, backNow && !shoulder ? 1 : 0, 0);
    // her reflection: mirrored, and it sees her other side (her back while she faces us)
    tf($('rm-mg'), MX, MY + bob * MS, -MS * sx, 0, 0, 0, MS);
    tf($('m-skirt'), 0, 0, fl, 0, 0, 0, 1 + (fl - 1) * .15);
    backSet('m', !backNow ? 1 : 0, !backNow ? 1 : 0);
    // acting
    const talking = t < VOICE_END - .1;
    let pose;
    if (t < T('c3')) pose = { L: [70 + Math.sin(t * 5) * 10, 95], hL: 'open', R: [65 + Math.sin(t * 4.3 + 1) * 12, 100], hR: 'open', brows: 'up', mouth: talking ? 'talk' : 'grin', look: [0, -0.1], tilt: Math.sin(t * 3) * 4 };
    else if (t < T('c5')) pose = { L: [18, -8], hL: 'open', R: [18, -8], hR: 'open', brows: 'up', mouth: shoulder ? 'grin' : 'smile', look: shoulder ? [0.9, -0.1] : [0, 0], tilt: shoulder ? 10 : 0 };
    else if (t < T('c7')) pose = { L: [38, 12], hL: 'fist', R: [38, 12], hR: 'fist', brows: 'up', mouth: 'talk', look: [0, -0.1], tilt: Math.sin(t * 2.5) * 5 };
    else if (talking) pose = { L: [18, -8], hL: 'open', R: [30, -40], hR: 'point', brows: 'up', mouth: 'talk', look: [0.2, 0.5], tilt: 6 };
    else pose = { L: [18, -8], hL: 'open', R: WAVE(t, VOICE_END), hR: 'open', brows: 'up', mouth: 'grin', look: [0, -0.1], tilt: 4 };
    if (pose.mouth === 'talk' && !talking) pose.mouth = 'grin';
    life('g', t, Object.assign({ pivot: 0 }, pose));
    life('m', t, Object.assign({ pivot: 0 }, pose, { mouth: pose.mouth === 'talk' ? 'smile' : pose.mouth }));
    // follow button press
    const tp = VOICE_END + 1.6, b = $('kf-b'), done = t > tp + .12;
    b.style.display = 'inline-block'; b.style.transform = `scale(${t > tp && t < tp + .25 ? .92 : 1})`;
    $('kf-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});

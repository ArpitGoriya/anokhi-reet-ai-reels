// ===== Almari se Kamai Before 2027: a faceless text-only reel (teammate: "only text and voice") =====
// Dark maroon screen, the spoken words type out in the middle band (typewriterUpd, new in the library), fixed banner on
// top and a fixed line at the bottom. No characters, no drawings. noCap: the typed text is the caption.
const GOLD = '#F8D36A';
const BAND = { calm: 'linear-gradient(180deg, #570000 0%, #3B0000 100%)', dim: 'linear-gradient(180deg, #2E0303 0%, #1E0202 100%)',
  brand: 'linear-gradient(91.51deg, #9A0000 -0.55%, #5D0000 100.55%)' };

addScene(0, 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#120000"/>`,
  html: `<div style="position:absolute;left:0;top:285px;width:${W}px;text-align:center;font:800 64px Inter;color:#FFF2DF;letter-spacing:1px">EARN BEFORE 2027 🚨</div>` +
    `<div style="position:absolute;left:0;top:372px;width:${W}px;text-align:center;font:600 32px Inter;color:#FF6B5E">watch before 31 december</div>` +
    `<div id="tw-band" style="position:absolute;left:0;top:520px;width:${W}px;height:760px;background:${BAND.calm};box-shadow:0 20px 60px rgba(74,0,2,.35)"></div>` +
    `<div id="tw" style="position:absolute;left:80px;top:520px;width:920px;height:760px;display:flex;align-items:center;justify-content:center;text-align:center;font:700 68px/1.28 Inter;color:#FFFFFF"></div>` +
    `<div id="tw-end" style="position:absolute;left:0;top:520px;width:${W}px;height:760px;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;text-align:center">` +
    `<div style="font:800 76px Inter;color:#FFF2DF">Comment</div><div style="font:900 150px Inter;color:${GOLD};letter-spacing:6px">"LIST"</div><div style="font:800 64px Inter;color:#FFF2DF">👇</div>` +
    `<div style="margin-top:34px;font:700 44px Inter;color:#FFF2DF">Anokhi Reet app · <span style="color:${GOLD}">anokhireet.in</span></div></div>` +
    `<div id="tw-save" style="position:absolute;left:0;top:1340px;width:${W}px;text-align:center;font:700 44px Inter;color:#FFF2DF">save karlo varna kho jayegi</div>` +
    `<div class="follow" style="left:540px;top:1440px" data-t="${(VOICE_END + .6).toFixed(2)}"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="tw-b"><span id="tw-f">Follow</span></span></div>`,
  noCap: true,
  upd(t) {
    const endT = VOICE_END + .3;
    const i = typewriterUpd($('tw'), t, { gold: GOLD, until: endT });
    // the band's mood: calm callout, dim while the struggle is told (c9-c24), brand maroon from "But don't worry" (c25)
    $('tw-band').style.background = i >= 24 ? BAND.brand : (i >= 8 ? BAND.dim : BAND.calm);
    // a soft breath of the band on every new line
    const s = i >= 0 ? STARTS[i] : 0, pulse = 1 + .015 * Math.max(0, 1 - (t - s) / .35);
    $('tw-band').style.transform = `scaleY(${pulse.toFixed(3)})`;
    // "save karlo" pulses while the voice asks to save and share (c7-c8)
    const sv = i === 6 || i === 7; $('tw-save').style.color = sv ? GOLD : '#FFF2DF';
    $('tw-save').style.transform = `scale(${sv ? 1 + Math.abs(Math.sin(t * 4)) * .08 : 1})`;
    // end card inside the band after the voice
    const e = clamp((t - endT) / .5); $('tw-end').style.opacity = e; $('tw-save').style.opacity = 1 - e; $('tw-end').style.transform = `scale(${(.9 + .1 * E.out(e)).toFixed(3)})`;
    const tp = VOICE_END + 2.0, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('tw-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('tw-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});

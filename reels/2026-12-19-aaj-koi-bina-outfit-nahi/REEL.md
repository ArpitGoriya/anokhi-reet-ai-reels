# Aaj Koi Bina Outfit Nahi Jayega! (2026-12-19)

- **Status:** voice take 1 approved; video 1 (high quality) rendered → `output/2026-12-19-aaj-koi-bina-outfit-nahi-HQ.mp4`
- **Voice:** female
- **Length:** about 28-30 s (85 words)
- **Source:** PDF "Anokhireet Reel Script - Aaj Koi Bina Outfit Nahi Jayega" + a WhatsApp reference (2026-12-19,
  28 s: a cartoon mascot standing on a dark curved hill, a bright sunburst backdrop that changes colour every beat
  (orange, pink, purple, blue, orange, yellow), a yellow pill on top, a dark caption box at the bottom with the
  Hindi line (keywords in yellow), comment lists that fill up, a magnifying glass over a grid of faces, a "match"
  card, confetti, a FOLLOW button that turns green).

## Teammate changes

- From the PDF: style "cartoon mascot on bright sunburst backgrounds (same as reference)"; an English pill on top
  + the **Hindi caption in Devanagari at the bottom** that the voice reads (so this reel shows Devanagari captions
  in a dark box, in Arya, instead of our usual Roman captions); background colour per scene; scenes 1-10; the
  caption and hashtags; reply to "LEHENGA" / "EARN" commenters after posting; change the date to the posting day.
- The mascot is our own: a cute girl in a maroon-and-gold chaniya choli (new cast `AK_MASCOT`).
- Brand fixes:
  - "हम ढूंढेंगे आपके साइज़, बजट और शहर का परफेक्ट आउटफिट" → "…शहर का outfit" (no "perfect outfit" promise; the
    playful "perfect match" card stays).
  - Comment handles are made up (@riya_07, @anu.xo …), as in the PDF.
- No sound effects (brand).

## Script + storyboard

| # | Voice / bottom caption (Devanagari) | Backdrop | On screen | Top pill |
|---|---|---|---|---|
| 1 | रुको! आज उन्नीस दिसंबर है! | Orange sunburst | A "19 DECEMBER" burst slams in; the mascot jumps, shocked | 19 DECEMBER |
| 2 | शादी का season है... आज कोई भी बिना outfit के शादी में नहीं जाएगा! | Pink | Outfit icons (lehenga, chaniya choli) fly in and pair up with face avatars, a heart over each pair | AAJ KOI BINA OUTFIT NAHI JAYEGA! |
| 3 | अगर आपको शादी के लिए outfit चाहिए, तो comment में लिखो... "lehenga"! | Purple | Comment list fills up: @riya_07 · @anu.xo · @pooja_s — LEHENGA; mascot points up | OUTFIT CHAHIYE? LIKHO "LEHENGA" |
| 4 | और अगर आपकी almirah में lehenga पड़ा है, तो लिखो... "EARN"! | Blue | Second list: @neha_k · @krupa.p · @meera_07 — EARN | ALMIRAH BHARI HAI? LIKHO "EARN" |
| 5 | हम ढूंढेंगे आपके size, budget और शहर का outfit! | Purple | A card with a grid of outfits and faces; a magnifying glass searches across it | ANOKHI REET MATCHMAKER |
| 6 | Outfit वाला और पहनने वाला... perfect match! | Purple + confetti | "NEW MATCH!" card: lehenga + ❤ + girl avatar | NEW MATCH! |
| 7 | आपका match हम अपनी app पर लगाएंगे! | Orange | A phone with the Anokhi Reet app; the match card slides into the screen ("PERFECT MATCH") | ON ANOKHI REET APP |
| 8 | एक को मिलेगा dream lehenga, दूसरे को कमाई! | Golden | Two girls side by side: one dances in the lehenga, the other smiles holding ₹ coins; a wedding card flies over | ONE GETS THE LOOK, ONE GETS THE MONEY! |
| 9 | बस याद रखना... follow करके ही comment करना है! | Yellow | A cursor taps "+ FOLLOW" → green "FOLLOWED ✓" | BAS YAAD RAHE! |
| 10 | इसलिए पहले follow कर लेना! | Pink | "LEHENGA" and "EARN" bubbles with a ❤ between them, then the Anokhi Reet logo; "Anokhi Reet app · link in bio" | FOLLOW KARKE COMMENT! |

## Added to the library

- `sunburstBG(id, c1, c2, hill)` / `sunburstUpd`: turning sunburst rays with a dark curved hill.
- `devCapHTML(text, top, attrs)`: dark caption box with a Devanagari line in Arya, *keywords* yellow.
- `commentRowsHTML(rows, x, top, tag, col, t0)`: comment pills that pop in one by one with a keyword chip.
- `yellowPillHTML`, `avatarSVG(o)` (round face avatar), `matchCardSVG(av1, av2, label, head)`.
- Cast `AK_MASCOT` (+`.glam`).

## Feedback rounds

## Lessons

- With content at the top and a caption box on the hill, keep the mascot small (scale ~.58) so lists and cards never cover her face.
- Anything with data-t / data-out is centred on its left: give such wrappers left 540 and a width.

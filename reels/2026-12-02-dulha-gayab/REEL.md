# Reel: Shaadi ke din dulha gayab!

- **Date started:** 2026-12-02
- **Made by:** Dhruvi
- **Status:** video sent

## Brief

- **About:** A comedy-thriller story. The baraat is ready but the groom Aakash is missing; Mama ji, Chacha ji, the
  bride's family and Pandit ji panic. Twist: his tailor-made sherwani tore that morning, the darzi's phone was off,
  so he found a royal sherwani at a nearby rental shop on Anokhi Reet and came back in forty minutes.
- **For:** Grooms and families before a wedding; anyone who needs a last-minute outfit.
- **One message:** Last-minute outfit? Rent it on Anokhi Reet. Comment OUTFIT.
- **Voice:** male
- **Characters:** `AAKASH` (new), `MAMAJI`, `CHACHA` (new), `PANDIT` (new), `SASUR` (new, the bride's father),
  `JIGNESH` (shop owner)
- **Length:** about 55 s
- **Music:** none (teammate's script asked for thriller music; decided voice-only, 2026-12-02)
- **Special wishes:** CTA "LOOK" (was OUTFIT, changed in round 2); app name revealed only at the end.

## Teammate changes (override the brand defaults for this reel only)

- Never frame Anokhi Reet as a last-minute or backup option.
- The app is "ek app" until the end; "Anokhi Reet…" is said only in the CTA. CTA: comment LOOK.
- No music.
- Trial wording softened (same-day trial at the shop not confirmed): "Shop pe jaake dekhi… perfect fit", no
  "trial" in the voice or on screen.
- Listing card is a drawn app card without a price (brand rule: no prices in our words).

## Script and storyboard (approved: yes, 2026-12-02)

| # | Voice line (caption) | On screen (scene, characters and what they do) | Label / title |
|---|---|---|---|
| 1 | Baraat ready. Ghodi ready. Band baja ready… aur dulha gayab! | Baraat at the gate, ghodi, band drummer, an empty spotlight where the groom should be | **DULHA GAYAB! 😱** |
| 2 | Aur dulha kahan gaya tha… aap has padoge. | Close on the confused ghodi | Dulha kahan gaya? End mein 😂 |
| 3 | Mama ji poore hotel mein dhoondh rahe the. Chacha ji ne parking tak check kar li. | Hotel corridor (Mama ji running) → dark parking lot (Chacha ji with a torch) | 🔦 |
| 4 | Ladki waale shaq karne lage, "Kahin bhaag toh nahi gaya?" | The bride's father and an auntie whispering | Kahin bhaag toh nahi gaya? 🤨 |
| 5 | Pandit ji baar-baar ghadi dekh rahe the. | Pandit ji at the mandap tapping his watch | ⏰ Muhurat: 30 min |
| 6 | Aap shaadi mein kabhi… Comment mein batao! | Red banner over the family | Musibat mein phase ho? 👀 · Haan 😭 · Darzi ne dhoka diya 😤 · Haan bhai 🙈 |
| 7 | Lekin asli twist toh ab aaya. | Dark red card | Asli TWIST! 🔥 |
| 8 | Subah taiyaar hote waqt… sherwani kandhe se phat gayi. | Flashback "⏪ Subah 8 baje…": hotel room, Aakash pulls on the sherwani, RRRIP! at the shoulder | ₹50,000 (Udaharan) |
| 9 | Darzi ka phone band. Time sirf ek ghanta. | Phone "Darzi: switched off ❌", big clock | 1 GHANTA ⏰ |
| 10 | Aakash ne Anokhi Reet kholi… aur bhaag gaya. | App: "Paas ki dukaan 📍 · Royal Sherwani" → Aakash runs down a street in kurta-pyjama | |
| 11 | Shop pe jaake dekhi… perfect fit. Chaalis minute mein wapas. | Rental shop mirror, maroon sherwani, Jigneshbhai thumbs-up | PERFECT FIT ✓ · ⏱ 40 min |
| 12 | Aur jab woh ghodi pe chadha… "Kya royal lag raha hai!" | Venue: Aakash on the ghodi in maroon sherwani + safa, WOW bursts, Mama ji | Kya royal lag raha hai! 😍 |
| 13 | Sherwani phati… par izzat bach gayi. | Aakash grins | Sherwani phati… par IZZAT bach gayi 😂 · Phati wali? Silwa ke RENT pe daal di 😎 |
| 14 | Agar aapko bhi last minute outfit chahiye… comment karo "OUTFIT"! | Drawn sherwani listing card (no price) → dark red end card, chips 🤵 Sherwani · ✨ Indo-western, comment box typing OUTFIT | |

## Voice-over

- File: `output/male-dulha-gayab-take3.mp3` (take 3, round 2 lines; no burst) (on the maker's computer) — approved: no
- Captions timed with `tools/caption_timing.py` (redo after every new take)

## Feedback rounds

1. The dhol player (first frame) and the shop owner had no lower body → gave `GUEST_M` and `JIGNESH` pajamas
   with `dress(…, { pants })`. The CTA "last minute outfit chahiye" made the app sound like a backup → new last
   line: "अगर आपको भी outfits rent पर चाहिए, तो comment करो OUTFIT... और ये reel अपने दोस्त को भेजना मत भूलना!"
   (take 2, burst after the last word trimmed at 47.30 s); end card adds "📤 Apne dost ko bhejo!".
2. App name hidden until the end: "आकाश ने एक app पर check किया, size, colour select किया..." (phone shows a plain
   "Sherwani on rent" header, size and colour chips turn green). New ending: "Anokhi Reet... अगर आपको भी अपने outfits
   rent पर चाहिए, तो comment करो LOOK!" (the friend line left the voice; the "📤 Apne dost ko bhejo!" label stays on
   the end card). CTA word OUTFIT → LOOK. Take 3 (main voice model, no burst at the end).

## Caption

```
Shaadi ke din DULHA GAYAB! 😱
Baraat ready, ghodi ready… aur dulha? Sherwani phat gayi thi 😅
Paas ki rental shop, royal sherwani, 40 minute mein wapas 🤵
Outfits rent par chahiye? Comment LOOK 👇
Ye reel apne dost ko bhejna mat bhoolna 📤
#Sherwani #GroomStyle #OutfitOnRent #ShaadiSeason #AnokhiReet
```

## Added to the library (at least two per reel)

- sets: `hotelCorridorBG`, `parkingLotBG` + `carSVG`, `streetBG`
- props: `tearSVG`; engine: `tilak: true`
- cast: `AAKASH`, `CHACHA`, `PANDIT`, `SASUR`

## Suggested default (for the owner)

- Teammate: don't present the app as a "last-minute / backup" option in CTAs (feels negative).
- Optional quiet music under the voice (teammate asked for thriller music; needs a free track + mixing in
  `render_reel.py`, owner's OK).

## Lessons

- Whisper timed several captions too early on this take; set STARTS by hand from `silencedetect` pauses (each
  chunk starts where a pause ends).
- The 3.8 voice model added a loud burst after the last word again: always check and trim the end.
- `GUEST_M` and `JIGNESH` have no pants: add them with `dress()` before `stand()`.
- `showroomBG` has an "AC SHOWROOM" sign: cover it with the shop's own name.

# 6 Wedding Guest Looks: sab RENT par! (2026-12-19)

- **Status:** video 2 (voice, no music) rendered → `output/2026-12-19-six-wedding-guest-looks-HQ.mp4`
- **Voice:** female (round 1: "i want voice as per our reference video"); video 1 used only the music from the
  teammate's own video
- **Length:** 28 s (voice take 1 `output/female-six-wedding-guest-looks-take1.mp3`, 25 s)
- **Source:** the teammate's video `lehenga.mp4` (6 real looks: title, one look per beat with "Available on Rent", a
  numbered grid, a "Follow & Comment LOOK" end card) + a WhatsApp reference (2026-12-19 12.24: the same kind of
  lookbook, but each outfit drawn as an illustrated girl on a cream page with pink lotus corners, a script title
  with ✦ sparkles popping in above her, a grid of all looks, a cute "Follow & Comment" sticker).

## Teammate changes

- "As per the reference, make the final video": each of their 6 looks redrawn as our illustrated girl (long wavy open
  hair) on a cream page with lotus flowers; the look's name pops in above her; their text kept word for word
  (including the Gujarati line "તમે કયો look rent કરશો? 1–6 comment કરો").
- **Voice like the reference, no music** (round 1): a casual female voice naming each look as it appears.
- Titles in Inter bold italic (brand: Inter only), not the reference's script font.

## Storyboard

| Time | On screen |
|---|---|
| 0-2 s | "6 ✦ Wedding Guest Looks / sab RENT par!" + three arch cards with girls fanning in |
| 2-6 s | Look 01 Sunset Bandhani Lehenga (orange-to-pink bandhani, red blouse) |
| 6-9 s | Look 02 Lemon Chikankari Lehenga (lemon with white chikan sprigs) |
| 9-13 s | Look 03 Blush Peplum Lehenga Set (peplum over a peach net skirt) |
| 13-16 s | Look 04 Mehendi Green Lehenga (purple blouse and dupatta) |
| 16-20 s | Look 05 Royal Blue Anarkali Set |
| 20-24 s | Look 06 Ivory Jacket Anarkali (navy jacket) |
| 24-26 s | Grid of all six with numbers 1-6: "તમે કયો look rent કરશો? 1–6 comment કરો 👇" |
| 26-29 s | Logo + "Follow & Comment "LOOK"" sticker with bows, "App link in bio · anokhireet.in", a bag bouncing |

Each look: the girl slides in from the right, poses and sways; ✦ sparkles twinkle; "✦ Available on Rent" pill below.

## Added to the library

- lib.js: `hairStyle: 'wavy'` (long open wavy hair with front locks); skirt `ombre` (fade to a second colour);
  skirt patterns `bandhani`, `chikan`, `net`; skirt `peplum` ({c, d, pc}).
- props.js: `lotusSVG`, `lotusCornerSVG`, `lookBookBG`/`lookBookUpd`, `lookTitleHTML`, `rentPillHTML`, `archFrameSVG`.
- cast.js: `WG_BASE` + `WG_LOOKS[0..5]` (the six looks).

## Feedback rounds

- **Round 1 (2026-12-19): "great but i want voice as per our referance video".** The reference has a casual female
  voice naming each outfit ("…ise kehte hain Wine Cape Lehenga Set… aur ye hai…") and ending "follow karke comment
  karo". New script (`script.txt`, female, ~70 words): one line per beat, the same pattern; the beats retime to the
  voice.
- **Round 1b: "i don't want music, i want voice as per reference video".** No music; female voice take 1 recorded
  (25 s); beats retimed so each look appears as it's named; titles pop 0.4 s into each beat. Video 2 rendered.

## Lessons

- A lookbook reel can be voiced like the reference: one short line per look ("…ise kehte hain…"), beats timed to it.
- A lookbook reel can follow the teammate's own video cut for cut: set STARTS by hand (no voice), use their music
  as the "voice" file.

# Kharida nahi, Rent kiya (2026-12-18)

- **Status:** voice take 1 approved; video 1 (high quality) rendered → `output/2026-12-18-kharida-nahi-rent-kiya-HQ.mp4`
- **Voice:** female (she tells her own story in first person, straight to camera)
- **Length:** about 12-14 s (36 words) + a short end card
- **Source:** PDF "Anokhireet Reel Script - Kharida nahi Rent kiya" + a WhatsApp reference (2026-12-18, 10 s,
  live action: a girl in a maroon satin skirt and a silver fringed cape blouse in front of a gold-framed full-length
  mirror in a bright bedroom; talks to camera, slow turn to show the back, looks over the shoulder, holds the skirt
  out in a flare, ends talking to camera. One continuous shot, no cuts).

## Teammate changes

- **"I want this video in 3D visual"** (teammate, 2026-12-18): the 2D cartoon look is an owner rule, so this reel
  stays 2D but with a **3D feel**: soft shading and a satin shine on the lehenga, a real turn (front → side → back
  → front), a mirror with her reflection, a room drawn in perspective, a slow camera push-in, soft floor shadows.
- **Suggested default (for the owner, ArpitGoriya):** the teammate asked for real 3D visuals. That needs new free
  software (for example Blender) and changes the "2D look stays" rule, so only the owner can decide.
- From the PDF: shot-by-shot beats and on-screen labels (📸 SCREENSHOT LE LO, Kharida nahi…, …RENT kiya ✨,
  ~~₹8,000~~ → ₹2,500, Link in comments 📌), the price lands on the flare, under 12 s if possible, text in brand
  maroon / gold, the caption and hashtags.
- Brand notes:
  - ₹8,000 / ₹2,500 are her own story numbers (her lehenga, first person), from the listing the PDF names; kept.
  - Pinned comment: "1000+ outfits" and "0% commission" dropped (number and percentage claims).
- No sound effects (brand).

## Script + storyboard (one shot in her room, like the reference)

| # | Time | Voice (caption) | On screen | Label |
|---|---|---|---|---|
| 1 | 0-2.5 s | Screenshot le lo, warna wedding season mein dhoondti reh jaogi! | NEW bright bedroom in perspective (bed, rug, door, plant, window light), a tall gold-framed mirror; she stands full body in a maroon satin lehenga with a silver fringed cape blouse, open hair; excited, talks to camera; slow push-in | 📸 SCREENSHOT LE LO |
| 2 | 2.5-4.5 s | Ye lehenga maine kharida nahi hai... | She turns slowly: front → side → back (back of the cape and the dupatta); the mirror shows her front | Kharida nahi… |
| 3 | 4.5-6.5 s | Anokhi Reet se rent kiya hai! | Looks back over her shoulder with a smile, then turns to the front; sparkles | …RENT kiya ✨ |
| 4 | 6.5-9 s | Aath hazaar ka lehenga... sirf dhaai hazaar rent mein. | Holds the skirt out and gives it a flare; the satin shines; the price lands on the flare: ~~₹8,000~~ → ₹2,500 | ~~₹8,000~~ → ₹2,500 |
| 5 | 9-13 s | Link comment mein pin hai... jaldi book karo aur follow karo! | Front again, points down to the comments; a pinned-comment card slides up; follow card | Link in comments 📌 |

## Pinned comment (brand-safe)

> Ye lehenga aur bahut saare outfits yahan milenge 👉 onelink.fewtone.com/anokhireet
> Apne paas pada lehenga hai? List karo aur kamao 💸

## Added to the library

- `mirrorRoomBG` / `mirrorRoomUpd`: a bright bedroom in perspective with a tall gold mirror; the reflection goes in
  `${id}-refl`, a light glint slides across the glass.
- `backView` / `backSet`: a back-of-head + hair-down-the-back overlay so a person can turn around (tf scaleX = cos).
- Skirt options `satin` (round shading + sliding shine) and `gid` (a group to flare the skirt); look option
  `fringeCape` (short embroidered cape with a fringe).
- `pricePopHTML(tOld, tNew, …)`: old price drops in, gets struck through, new price pops below.
- Cast `KN_GIRL(p)` (the try-on girl, ids per copy so the mirror can show a second one).

## Feedback rounds

## Lessons

- A mirror makes a 2D turn read as 3D: the reflection shows her other side (back while she faces us, face while
  she shows her back).
- For the look over the shoulder, stop the turn at three-quarters and show the face without the back hair; hair
  over a mirrored front body reads as a bib.
- HTML pop-ins centre on `left`, and `data-k="stamp"` doesn't hide HTML before its time: use `pop` and numeric times.

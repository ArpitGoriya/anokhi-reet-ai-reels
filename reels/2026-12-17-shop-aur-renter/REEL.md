# Shop aur Renter (2026-12-17)

- **Status:** FINAL, approved by the teammate ("Looks good", 2026-12-17)
- **Voice take 1:** `output/male-shop-aur-renter-take1.mp3` (41.9 s) — approved: yes (2026-12-17)
- **Voice:** male (chosen 2026-12-17)
- **Length:** about 42 s
- **Source:** PDF "Anokhireet Reel Script - Shop and Renters" + a WhatsApp reference video (2026-12-17, 47 s, a
  business-idea explainer: male voice, fast cuts every 1-2 s, big "Detail" pop-up at the end, "comment DETAIL").
  We keep only the pace and the ending; story, drawings and words are ours.

## Brief

- **About:** rental shops have outfits but no customers; renters can't find their size in their budget. Anokhi Reet
  connects both: list outfits, near-me + budget filter, direct chat, try in shop or home delivery, booking + tracking.
- **For:** rental shop owners and renters. **One message:** Anokhi Reet is for both; comment DETAIL.

## Teammate changes

- (round 2) Backgrounds must look **new**, not the usual rental shop / street / shop front seen in every reel: use
  fresh sets made for this reel (Gujarati shop interior, old-city pol lane, launch stage).
- From the PDF: hook text "Rental shop owners, ye dekho!"; "500 lehenge" is a hook number; big centred DETAIL pop-up
  in the last 4 s; caption and hashtags as in the PDF.
- Brand fixes in our words: "Anokhireet" → "Anokhi Reet"; "perfect look, kam kharche mein" → "apna look, apne budget
  mein" (no superlative or price claim); "roz nayi inquiries" → "nayi inquiries" (no promise).

## Script + storyboard

| # | Voice line (caption) | On screen (fast cuts) |
|---|---|---|
| 1 | Dukaan mein 500 lehenge... par customer kahan hai? | Hook title **"Rental shop owners, ye dekho!"**; Kaka in his rental shop, racks full, yawning; fly buzzes; clock ticks |
| 2 | Aur udhar customer pareshan... mere budget mein, mere size ka lehenga kahan milega? | Street outside: Riya (pink kurti, braid) walks past scrolling; thought bubbles "Size?" "Budget?" |
| 3 | Dukaan aur customer paas-paas... par ek doosre ko pata hi nahi! | Split screen: Kaka inside / Riya outside, a wall between them; both shrug |
| 4 | Tab aaya Anokhi Reet. | Bulb pops over Kaka; he opens the app (logo burst) |
| 5 | Shop ke outfits app pe list karo... photo, size aur rent ke saath. | Kaka photographs a lehenga; tiles fill: photo, size chips, rent; "Shop listed ✓" |
| 6 | Ab renter ko paas ki shops dikhti hain... uske budget ke hisaab se. | Riya's phone: "Near me" map, shop pin drops; budget slider slides |
| 7 | Shop se direct chat... contact share... sab clear. | Chat: "M size hai?" → "Haan ji!" → contact card shared |
| 8 | Shop pe jaake try karo... ya ghar pe mangwao. | Split: Riya in the trial room / a parcel at her door |
| 9 | Online booking... aur full tracking, app mein. | Tracking card: Booked → Ready → Delivered ticks |
| 10 | Use mila apna look... apne budget mein. | Riya twirls at garba under lights |
| 11 | Aur shop ko mile naye customers... nayi inquiries... aur Anokhi Reet ke reels se naye followers bhi! | Shop busy; "New inquiry" notifications on Kaka's phone; an Anokhi Reet reel card, followers counting up |
| 12 | Shop owner ho ya renter... Anokhi Reet sabke liye. Jaanna hai kaise? Comment karo DETAIL. | Kaka and Riya in front of an Anokhi Reet banner, phones up; big centred **DETAIL** pop-up; follow card |

## Added to the library

- Characters: `SR_KAKA` (rental-shop owner: grey hair and moustache, cream kurta) and `SR_RENTER` (`.kurti` pink
  kurti + braid, `.garba` mirror-work chaniya choli).
- Sets (round 2): `gujShopBG` (turquoise bandhani wall, arched niches with mannequins, toran, fan, tiles),
  `polStreetBG` (old-city lane, jharokhas, bandhani dupattas drying), `stageBannerBG` (launch stage with banner).
- Prop: `commentPopSVG(word)`: a big "Comment karo 👇 DETAIL" card for the last seconds.
- Reused: rentalShopBG, streetBG, splitSVG, ideaBulbSVG, outfitTile/sizeChips, cityMapSVG/mapPinSVG, rangeSlider,
  groupChatScreen, trialRoomBG, doorstepSVG, appStepsSVG, bokehBG, fairyLightsSVG, notifSVG, instaPostSVG.

## Feedback rounds

1. Video 1: 13 quick cuts, `--hq` → `output/2026-12-17-shop-aur-renter-HQ.mp4` (46 s; DETAIL card held ~4 s).
2. Feedback: "rental shop background is same in all videos, give unique" → new `gujShopBG`, `polStreetBG`,
   `stageBannerBG`; Kaka got trousers for standing shots; final `--hq`.

## Lessons

- The audience notices repeated backgrounds: give each reel at least one set of its own (Suggested default for the
  owner: "no reel reuses the same main shop/street set as the last few reels").

- Shop name on screen "Jay Ambe Rentals" (not in the PDF); change it if the team wants a real partner's name.
- Labels at y 1340 collide with captions (top 1352): keep scene labels at the top (y 360) or ≤ 1250.
- instaPostSVG's `inner` is in scene coordinates: place a full-frame set with at(x, y + 60, set, w / 1080).

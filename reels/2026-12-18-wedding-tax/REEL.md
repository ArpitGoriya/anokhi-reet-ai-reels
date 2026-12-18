# Shaadi ki shopping ka "Wedding Tax" (2026-12-18)

- **Status:** voice take 1 approved; video 1 (high quality) rendered → `output/2026-12-18-wedding-tax-HQ.mp4`
- **Voice:** male (one narrator voice that also says Raju's and the dukandar's quoted lines, like the reference)
- **Length:** about 60-65 s (190 words)
- **Source:** PDF "Anokhireet Wedding Tax Reel Script" + a WhatsApp reference (2026-12-18, 59 s: flat cartoon, a
  new flat colour backdrop for every beat (red, pink, yellow, mint, blue) with burst lines, a yellow text box with a
  dark shadow at the top and a small black speaker tag, characters standing on a blue floor shadow, a hazard-stripe
  edge on top, a new text box every 1-2 s).

## Teammate changes

- **Unique backgrounds and a clearer, sharper picture** (teammate, 2026-12-18): new sets made for this reel (a
  lehenga market lane, a lehenga shop with a wall of cubbies, comic pop backdrops in flat colours with burst lines),
  bolder outlines, bigger characters, flat bright colours, fewer small details; render in high quality.
- From the PDF: characters Raju (teal T-shirt, jeans), behen (mustard kurti, pink dupatta), dukandar (mustard
  jacket, white kurta, moustache, measuring tape); text in yellow / pink / blue boxes with a dark shadow at the top,
  speaker name in a small black tag; story beats 1-14 + the bonus line; caption + hashtags.
- Brand fixes in our words ("Never say" list):
  - "0% commission" dropped (percentage claim).
  - "har outfit ka rent pehle se likha hai" → "outfit ka rent pehle se likha hota hai" (no "every" promise).
  - Split screen "Rent: kuch hazaar" → "Rent ✓" (no price in our words); "Khareedo: ₹35,000" stays (the story's shop
    price, like the ₹20,000 → ₹35,000 tag).
- No sound effects (brand: no swish / whoosh / riser); the "ting!" and cash-register moments are shown as pop text.

## Script + storyboard

| # | Voice (caption box at the top) | On screen (new backdrop each beat) | Tag / box |
|---|---|---|---|
| 1 | Shaadi ki shopping mein sabse badi galti? | NEW lehenga market lane: lehengas hanging on both sides, bunting; Raju and behen walk in with shopping bags | yellow box · HOOK |
| 2 | Dukaan mein ghuste hi... "shaadi hai" bolna! Galti! | Red pop backdrop, burst lines: Raju close-up, hand on mouth, big red ✗, "GALTI!" stamp | pink box |
| 3 | Maan lo lehenga dekhne gaye... "Bhaiya, behen ki shaadi hai!" | NEW lehenga shop (wall of cubbies with folded lehengas, wooden counter); behen holds up a red lehenga, Raju points at her | tag "Raju" |
| 4 | Bas! Aankhein chamak gayi! "Shaadi hai? Ye wala dikhata hoon!" | Yellow pop backdrop: dukandar close-up, star eyes, hands folded, "TING!" | tag "Dukandar" |
| 5 | Bees hazaar ka tha... achanak paintees hazaar ka ho gaya! | Pink backdrop: lehenga on a mannequin, the tag flips ₹20,000 → ₹35,000; Raju and behen shocked | blue box |
| 6 | Ise kehte hain... wedding tax! | Red backdrop: dukandar with a giant calculator and a small crown; Raju sad; "KA-CHING!" | yellow box "WEDDING TAX!" |
| 7 | Aur sabse bada dard? ₹35,000 ka lehenga... ek din. Phir saalon tak almari mein. | Raju opens an almirah full of heavy lehengas, dust and cobwebs, a moth flies out | |
| 8 | Isliye... smart log ab khareedte nahi... rent karte hain! | Mint backdrop: Raju smirks, pulls out his phone (Anokhi Reet screen) | TWIST |
| 9 | Trick number ek... pehle daam dikhega, kahani baad mein... koi "shaadi hai?" wala tax nahi! | Phone: outfit cards with "Rent ✓" labels and a budget slider | "TRICK 1" |
| 10 | Trick number do... wahi designer lehenga, rent par. Rent vs Buy calculator se khud dekh lo bachat! | Split screen: "Khareedo ₹35,000 ✗" vs "Rent ✓"; Raju with a money bag | "TRICK 2" |
| 11 | Seedhe owner se chat karo, size confirm karo... delivery ghar tak. | Chat on the phone ("M size? ✓"), then a delivery boy at the door with a box | |
| 12 | Trick number teen... saari shopping ek jagah se! Poori family ke outfits... mehendi, makeup, photographer bhi. | Phone: outfit tiles for bride, behen, mummy + icons 🌿 💄 📸 | "TRICK 3" |
| 13 | Ab dukandar sochega... wedding tax kisse lein? | Blue backdrop: dukandar scratches his head, sweating; Raju and behen walk out happy | |
| 14 | Jiski shaadi aane wali hai, use abhi bhejo! Anokhi Reet app download karo... link bio mein. | Wedding venue at night, fairy lights: behen in a pink lehenga, Raju shows his phone with a thumbs up | CTA |
| 15 | Aur jinki almari mein purana lehenga pada hai? List karo, kamao! Rent. Earn. Repeat. | Behen holds her old lehenga, coins rain from her phone; end card + follow card | Rent. Earn. Repeat. |

## Added to the library

- New sets: a lehenga market lane, a lehenga shop with a wall of cubbies, a comic "pop" backdrop (flat colour, burst
  lines, hazard edge, blue floor shadow). A comic caption box (yellow / pink / blue, dark shadow, speaker tag) that
  shows the line being spoken. Look option `vest` (Nehru waistcoat, added). New cast: Raju, behen, dukandar.
  Names: `popBG/popUpd`, `lehengaGaliBG/lehengaGaliUpd`, `cubbyShopBG` (sign: false hides the board), `woodCounterSVG`,
  `flipTagSVG/tagFlip`, `comicCaptionUpd`, cast `WT_RAJU`, `WT_BEHEN` (+`.glam`), `WT_DUKANDAR`.
- Clearer picture: every scene is drawn 1.2x with the floor moved down to y 1500 (no caption bar at the bottom,
  the comic box sits on top), so characters are bigger and the bottom isn't empty.

## Feedback rounds

## Lessons

- With the caption in a box at the top, the usual floor at y 1190 left the bottom 40% empty: scale the scene
  1.2x around the floor and move it to y 1500.
- Big stickers and price tags at x > 760 get cut off once scaled: keep them within x 150-850.

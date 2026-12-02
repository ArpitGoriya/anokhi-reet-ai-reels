# Reel: Ek hi gali, do pareshaaniyan

- **Date started:** 2026-12-02
- **Made by:** Dhruvi
- **Status:** video sent

## Brief

- **About:** A split-screen parallel story. Hareshbhai's rental shop sits empty while Pooja, just 200 metres away,
  can't find a lehenga for her brother's sangeet. The same night her friend says "Anokhi Reet pe dekh" and his son
  lists the shop; next morning she walks in and books.
- **For:** Rental shop owners (SHOP) and people who need an outfit (OUTFIT).
- **One message:** Shops and customers near each other miss each other until they're on Anokhi Reet.
- **Voice:** male
- **Characters:** `HARESH`, `POOJA.suit`, `HARESH_BETA` (new, his son), `DIMPLE.home` (Pooja's friend), `MAHESH`
  (the "size nahi hai" shopkeeper)
- **Length:** about 60 s
- **Music:** none
- **Special wishes:** split screen (left = shop, right = customer), same-time clocks on both sides, merges into one
  frame at the end. Two CTAs: SHOP and OUTFIT.

## Teammate changes (override the brand defaults for this reel only)

- No music.
- Trial wording softened (same-day trial not confirmed): "लहंगा देखा, पसंद आया... booking हो गई", tag "👗 Pasand aaya ✓".
- Listing card without a price (brand rule).

## Script and storyboard (approved: yes, 2026-12-02)

| # | Voice line (caption) | On screen | Label / title |
|---|---|---|---|
| 1 | Ek hi gali. Ek hi din. Do log… do pareshaaniyan. | Split screen: shop left, street right | EK HI GALI · DO PARESHAANIYAN 😩 |
| 2 | Left side: Hareshbhai… customer ka intezaar. | LEFT: Hareshbhai at the counter, racks full | Customer ka intezaar ⏳ |
| 3 | Right side: Pooja… nahi mil raha. | RIGHT: Pooja with bags, worried | Sangeet PARSO 😰 |
| 4 | Subah 11 baje… "size nahi hai" sun rahi hai. | Both 🕚 11:00 AM: chai #3 / "Madam, size nahi hai 😕" | |
| 5 | Dopahar 3 baje… thak ke ghar wapas. | Both 🕒 3:00 PM: fly buzzing / Pooja trudging home | |
| 6 | Aur sabse badi baat? … 200 meter ka faasla tha. | Map, two pins, dotted line | 200 METRE 😳 |
| 7 | Aapke saath bhi aisa hua hai? Comment mein HAAN likho! | Red banner | Aapke saath bhi hua hai? HAAN likho 👇 |
| 8 | Raat ko Pooja ki dost… Anokhi Reet pe list ki thi. | Night: friend "Anokhi Reet pe dekh! 📲" / son lists the shop | Hareshbhai Rentals · LISTED ✓ |
| 9 | Pooja ne phone pe dekha… 200 meter door! | Phone listing, Size M ✓, 📍 200 m door; jaw drop | |
| 10 | Agli subah… booking ho gayi. | Split wipes away; one frame in the shop | 👗 Pasand aaya ✓ · 📅 Booking ✓ |
| 11 | "Itne saal se yahin thi…" / "Uncle, aap dikhe hi nahi!" | Both laughing | |
| 12 | Rental dukaan hai? Comment karo SHOP. Outfit rent pe chahiye? Comment karo OUTFIT. | End card | 🏪 SHOP · 👗 OUTFIT |

## Voice-over

- File: `output/male-ek-hi-gali-take1.mp3` (on the maker's computer) — approved: no
- Captions timed by hand from pauses + whisper words

## Feedback rounds

1. At ~50 s both dialogue bubbles covered the faces → Hareshbhai's bubble moved above his head (y 390),
   Pooja's below hers (y 1120, left of the Instagram buttons).

## Caption

```
Ek hi gali, do pareshaaniyan 😩
Dukaan khaali… customer pareshaan… aur dono ke beech sirf 200 metre 😳
Anokhi Reet pe aaye, aur mil gaye 🤝
🏪 Rental dukaan hai? Comment SHOP
👗 Outfit rent pe chahiye? Comment OUTFIT
#LehengaOnRent #RentalShop #ShopLocal #ShaadiSeason #AnokhiReet
```

## Added to the library (at least two per reel)

- engine/props: `splitPanel` + `splitX` + `splitLineSVG` (left/right split screen)
- props: `flySVG` + `flyBuzz`
- cast: `HARESH_BETA`

## Suggested default (for the owner)

- —

## Lessons

- Many cast looks (`HARESH`, `MAHESH`, `GUEST_M`, `JIGNESH`, `GUEST_W1/2`) have no pants or skirt: always `dress()`
  them before `stand()`, or they float with no lower body.
- `shopBG` defaults to the sign "KAVITA RENTALS": always pass `sign`.
- Put speech bubbles above the heads or below the chest of standing characters, never at face height (~y 520-720
  at scale .8).
- `rentalShopBG` draws its sign behind the racks: keep `signY` around 470.

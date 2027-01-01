# 2D animation: what got better, and what to improve next

Every reel adds at least one improvement to the engine or library and writes it here (newest first).
See [GUIDE.md](GUIDE.md) section 8.






## 2027-01-02: Blouse fit nahi hua

- **Stuck blouse:** `stuckBlouseAt(id, look, colour, dark, x, y, scale)`: arms straight up, trapped in a tight blouse on the forehead, hands
  poking out of the sleeves. Draw it over a standing person in the same place, hide their own arms, and wiggle both together.
- Learned: a person taller than scale .87 in a scene with a label touches the label when the camera zooms in.

## 2027-01-02: Gaon ki aunties ka scanner, Bhabhi ke video mein mera lehenga, Ex ki shaadi mera lehenga

- **Village:** `villageCourtyardBG(id, {night})`: mud house with a thatched roof, neem tree, marigold toran. `sitSaree(look)` seats anyone in a
  saree or lehenga (skirt option `sit: true`); before this only people in trousers could sit.
- **Scanner beams:** `scanBeamSVG` / `scanBeam(id, from, to, width, colour, opacity)`. Draw them before the people they start from, so they
  pass behind faces.
- **Phone screens:** `rentListingScreen` (one big worn photo), `weddingVideoScreen` (a dancer in a video), `bookingCardScreen` (city, function, date).
- **Hands over the eyes:** `eyesCoverSVG` / `eyesCover(id, peeking)`; the normal arms can't reach the face. New hair style `bob`.
- Learned: a caption of more than about 16 words runs to 5 lines; split it into two captions.

## 2027-01-02: Dulhe ne meri sherwani pehni thi

- props: `flowerStageBG` (rose wedding hall, drapes, twinkling lights, round flower arch, a stage people can stand on) and
  `flowerStageLights`. On a 100-high stage keep a groom with a safa at scale .77 or smaller, or the label covers it.
- cast: `YASH_DU`, `ROHAN_DU`, `DOST_DU`, `BHAI_DU`.

## 2027-01-01: Sasural mein almari sirf ek

- props: `smallAlmariSVG` (small almari whose two doors really open and shut: `almariDoors`), `lyingSuitcaseSVG` (for stacks),
  `openSuitcaseSVG` / `suitcasePop` (outfits spring out), `tinyShirtSVG`, `foldedSareeSVG`.
- acting: pushing a door shut with the whole body, then thrown back; a saree avalanche with one landing on the head.
- cast: `NISHA_EA` (+ `.worn`), `SAAS_EA`, `LEH_EA`.

## 2027-01-01: Mummy mera lehenga bartan-wali ko de rahi thi

- props: `bartanBasketSVG` (cane basket of steel utensils, on a head or the floor), `steelDabbaSVG`, `featherDusterSVG`, `frontDoorBG`
  (home entrance, open door with the lane outside).
- acting: two-prop double take (look left, look right, head tilt follows) for "dabba… lehenga…".
- cast: `KAVYA_BW` (+ `_WORN`), `AUNTY_BW`.

## 2027-01-01: Sunday teen function, round 1

- props: `venueShopsScreen` (app map: a rental shop card next to each venue); `trialBackSVG` + `trialFrontSVG` + `trialOpen` (trial-room
  cubicle, curtains open on a new look).

## 2026-12-31: Sunday ko 3 functions

- props: `dressingCarSVG` + `carCurtain` (a big car with a curtained back window; outfits hang inside), `dayPlannerSVG` (one day with
  stacked events), `wornRowsScreen` (app page, one row per worn outfit with a badge).
- scene idea: quick-change montage = look, shaking car with things flying out, next look; about 0.7 s each with a flash.
- cast: `MEERA_TF` (.office / .haldi / .sagai / .recep), `DISHA_TF_WORN`.

## 2027-01-01: Mummy ki pehli kamaai

- props: `bothHandsPhoneSVG` (phone held at the chest, with CLASP arms), `cookStationSVG`, `jhaaduSVG`, `bookingNotifScreen` (lock
  screen with a big "Booking confirmed" card).
- scene idea: a silent beat = add 1.5 s of silence to the voice, repeat the scene with `noCap: true` and continue the camera zoom.
- cast: `HETAL_NY` (+ `.kid`), `MUMMY_NY` (.home / .wedding).

## 2026-12-31: Didi ke lehenge maayke mein

- props: `taggedAlmariSVG` (open almari with a glow and a function tag on each of six outfits), `wornGrid6Screen` (app page with
  six worn photos; pose with `wornGridPose(id, 6)`), `incomingCallScreen` (generic ringing phone with the caller's photo).
- `videoCallSVG` tip: lift the caller's scene (about -235) so the feet stay above the red button, and fill the wall above it.
- cast: `PIHU_DL`, `RIYA_DL` (.saree / .bride / .worn), `LEH_DL`.

## 2026-12-31: Naye saal almari safai

- props: `outfitMountainSVG` (a heap of real outfits; use it instead of the grey `clothesPileSVG` for wedding clothes),
  `fireworksSVG` + `fireworksAnim` (night-sky bursts), `optionCardsSVG` (choice cards with a cross or tick).
- props: `wornGridScreen` + `wornGridPose`: app page whose listing photos show a person wearing the outfit (cast `KOMAL_WORN`).
- hair: `hairStyle: 'openlong'` (straight open hair to the waist, locks in front); `jhumka: true` silver jhumkas; `peplum: colour`
  a flared short top over jeans (pants hem 20).
- hair: `scrunchie: colour` on a bun. Calendar page flip = squash two `calendarSVG`s in turn.
- cast: `KOMAL_NS`.

## 2026-12-30: Transition reel, 3 outfits

- props: `reelBoardSVG` (storyboard with three sketch cards), `reelFrameSVG` (recording frame: corners, REC dot, 3 progress
  bars), `rentRowsScreen` (app page with up to 3 outfit rows and badges).
- scene idea: snap = white flash + new outfit + new wedding set (`weddingThemeBG`) + small hop. Add silence between the
  spoken "snap"s so each look stays about a second.
- cast: `KRUPA_TR` (home + 3 looks), `LEH_TR`, `DIDI_TR`.

## 2026-12-31: Husband ko laga naukri

- props: `jobPartyBG` (decorated home with bunting, banner, balloons), `jobCakeSVG` (cake with any 3-line message),
  `laptopRentScreen` (rental page for `laptopFrontSVG`), `companySignSVG`.
- arms: phone at the ear or hand on the cheek = `[122, 127]`, arm thrown up happily = `[118, 42]` (life L / R are angles:
  shoulder from straight down, then the elbow bend).
- cast: `KARAN_HN`, `PARTY_HN` (five relatives), `LEH_HN`.

## 2026-12-30: Pehli baar saree

- props: `tangleSVG` (saree wound badly round a standing person), `sareePileSVG`, `tutorialPhoneSVG`, `foldedAlmariSVG`,
  `readySareeScreen` (app page of a ready-to-wear saree), `feeBannerSVG` (hanging board with the ₹49 listing fee).
- cast: `ISHA_PB`, `MUMMY_PB`, `BEHEN_PB`, `SAR_PB` (four folded sarees).

## 2026-12-29: Mummy ki diary

- props: `openDiarySVG`, `closedDiarySVG`, `penSVG`, `diaryPageSVG` (big handwritten page: rows, ticks, a new column,
  "Booked"), `fullPageSVG` (page that fills up), `openAlmariSVG` (six outfits, tags flip "Dekha hua" to "NAYA"),
  `outfitGridScreen` (app screen with any six outfits), handwriting font `HAND_F`.
- cast: `RIYA_DI`, `MUMMY_DI`, `OUT_DI(i, height)` = six outfits on hangers at any size.

## 2026-12-28: Mummy ka dhoop ritual

- props: `terraceBG` (sunny home terrace), `clotheslineSVG`, `drapedSareeSVG`, `stairsSVG`, `naphthaleneSVG`,
  `charpaiSVG` (cot with papads), `wakeClockSVG`, `lehengaGridScreen` (app screen with ten listed outfits).
- cast: `SHRUTI_DH`, `MUMMY_DH`, `GUESTS_DH`, `LEH_DH` (ten lehengas).
- Someone lying in bed: a `stand` figure inside a group rotated -90 over `bedSVG`; hide its floor shadow.

## 2026-12-28: Papa ki 2 purani sherwani

- props: `oldSherwaniSVG` (faded, out-of-style sherwani on a hanger), `functionCardSVG` (small function cards),
  `fourLooksScreen` (app screen with four outfits, one per function); `returnsScreen` takes `look.old: true`.
- cast: `YASH_P2S`, `PAPA_P2S`, `RIYA_P2S`, `OLD_P2S`.
- Next time: when `caption_timing.py` matches few words, set STARTS and WORDS from the silences in the audio.

## 2026-12-25: Saheliyan aage aao

- props.js: `varmalaSVG`, `stagePlatformSVG`, `framedPhotoSVG`.
- Cast `DIYA_SA`, `SAHELI_SA`, `ROYAL_SA`, `SUIT_SA`.

## 2026-12-25: Office mein meri sherwani

- props.js: `officeLunchBG`, `highTableSVG`. sets.js: `sherwaniHangerSVG` can drop the red stole (`stole = false`, `look.stole` in `listScreen`).
- Cast `RAHUL_OM`, `KUNAL_OM`, `TEAM_OM`, `NAVY_OM`.

## 2026-12-24: Reception gown, video 3

- props.js: `newHouseBG(id, {name})` (front of a new house by day, dressed for its muhurat), `rangoliSVG(rx)`.

## 2026-12-19: 6 Wedding Guest Looks (illustrated lookbook)

- lib.js: `hairStyle: 'wavy'`; skirt `ombre`, patterns `bandhani` / `chikan` / `net`, `peplum`.
- props.js: `lotusSVG`, `lotusCornerSVG`, `lookBookBG` / `lookBookUpd`, `lookTitleHTML`, `rentPillHTML`, `archFrameSVG`.
- Cast `WG_BASE` + `WG_LOOKS` (six outfits).

## 2026-12-19: Aaj Koi Bina Outfit Nahi Jayega (mascot comment reel)

- `sunburstBG` / `sunburstUpd`, `devCapHTML` (Devanagari caption box), `commentRowsHTML`, `yellowPillHTML`, `avatarSVG`, `matchCardSVG`.
- Cast `AK_MASCOT` (+`.glam`).

## 2026-12-19: Pin Pe Lehenga Dikha (paper-texture explainer)

- `paperBG(id, dark)`, `paperHeadHTML` + `paperHeadUpd` (FIG strip, small black + big red fill-in headline), `paperTagHTML`.
- `glossyHeartSVG`, `bookmarkSVG` / `bookmarkFill`, `weddingCardSVG`, `measureTapeSVG`.
- Cast `PR_RIYA` (+`.glam`, `.loose`), `PR_DIDI`.

## 2026-12-18: Kharida nahi, Rent kiya (2D with a 3D feel)

- `mirrorRoomBG` / `mirrorRoomUpd`: bedroom in perspective with a tall gold mirror and a reflection layer.
- `backView(id)` / `backSet(id, face, back, low)`: lets a person turn around (back of the head, hair down the back).
- Skirt `satin: id` (round shading + sliding shine) and `gid: id` (flare group); look option `fringeCape`.
- `pricePopHTML(tOld, tNew, oldP, newP, x, top, out)`: a price reveal with a strike-through.
- Cast `KN_GIRL(p)`.

## 2026-12-18: Wedding Tax (comic pop look)

- `popBG(id, col, {noEdge, noShadow, sx, sw, floor})` + `popUpd`: flat comic backdrop in one bright colour (`POP.red/pink/yellow/mint/blue/peach`), turning white burst lines, a zig-zag edge, a blue floor shadow.
- `lehengaGaliBG` / `lehengaGaliUpd`: a lehenga market lane with lehengas on rods, two rows of swaying bunting, SALE / NEW boards.
- `cubbyShopBG(id, {sign})`: a lehenga shop's wall of cubbies with folded lehengas; `woodCounterSVG(y)`: a chunky shop counter.
- `flipTagSVG(id, a, b)` + `tagFlip(id, k)`: a price tag that flips from one price to another.
- `comicCaptionUpd(el, t, {tags, colors})`: the spoken line in a comic box (yellow / pink / blue, hard shadow) with a speaker tag; use with `noCap`.
- Look option `vest` (Nehru waistcoat). Cast: WT_RAJU, WT_BEHEN (+.glam), WT_DUKANDAR.

## 2026-12-17: typewriter text for text-only reels (Almari se Kamai)

- **New engine helper:** `typewriterUpd(el, t, {gold, until})` types the caption chunk being spoken into an HTML
  element, letter by letter at the pace of the voice (uses CHUNKS / STARTS / WORDS), `*gold*` words in gold, with a
  blinking cursor. Use with `noCap: true` for faceless "text + voice only" reels.
- **Tip:** the letters must sit in one inner block; inside a flex box each letter span becomes its own item and the
  spaces disappear.

## 2026-12-17: bridal boutique, black-and-white flashback, tears, potli, Gandhi topi (50 Saal Baad Dulhan)

- **New set:** `bridalBoutiqueBG(id, {sign})` + `bridalBoutiqueUpd` (ivory-and-gold boutique, chandelier, three arched
  glass windows with bridal lehengas), `glassCounterSVG(y)` (glass display counter with folded dupattas).
- **Flashback look:** put `BW_DEFS` in the svg and wrap the memory in `<g filter="url(#bw)">`; add `filmGrainSVG(id)` +
  `filmGrainUpd(id, t)` for old-film scratches.
- **Emotion:** `tears(id, t, on)`: wet eyes and tears rolling down, added to any character's head.
- **New prop:** `potliSVG(id)` + `potliOpen(id, k)`: a cloth bundle that opens to show coins and notes.
- **New look option:** `topi: colour` (white Gandhi topi).
- **New cast:** `DS_DADA` (+.young), `DS_DADI` (+.bride, .young), `DS_OWNER`.
- **Tip:** a pinned top line ("50 Years Of Love ❤️") in every scene's html keeps the reel's promise on screen the
  whole time; slow emotional reels need 0.8-1 s pauses before the key line.

## 2026-12-17: two-voice dialogue, couple's bedroom, rupee eyes (Pichli Shaadi Wala Lehenga)

- **Two-voice dialogue reels:** record all of one character's lines in one take (male / female), then join them in
  script order with `reels/2026-12-17-pichli-shaadi-wala-lehenga/dialog_join.py` (cut points + gaps). In scenes.js a
  `SPK` string (one letter per caption chunk) + `talkMouth` makes only the speaker's mouth move.
- **New set:** `coupleRoomBG(id)`: peach bedroom, window, wedding photo, bed corner, a wardrobe whose doors
  (`-wdL` / `-wdR`) open with `doorOpen` to show a sherwani (`-sher`).
- **New prop:** `rupeeEyesSVG()`: spinning ₹ coins over a character's eyes (insert after `${id}-eyes`, at y -378).
- **New cast:** `PP_PATI` (.shirt / .sherwani), `PP_PATNI` (.old / .glam).

## 2026-12-10: wedding themes, scoreboard badge, pillar, seen tags, glasses chain (Aunty pichli baar)

- **New props:** `weddingThemeBG(id, theme)`, `counterBadgeSVG(id, label)` + `counterSet(id, n, emoji)`, `pillarSVG(x)`,
  `seenTagSVG(text)`.
- **New look option:** `glassesChain: colour`.
- **New cast:** `SHREYA_H` (blue / pink / emerald / home), `HANSA_A`.
- **Tip:** a running counter keeps viewers to the end; keep it in one corner, same size, and pulse it when it changes.

## 2026-12-10: chat bubbles, chats list, battery, shop page with filters (WhatsApp 200 photos)

- **New props:** `waBubblesScreen(id, title, msgs, o)`, `chatListScreen(id, rows)`, `batterySVG(id)` + `batterySet(id, k)`,
  `shopBrowseScreen(id, shop)`.
- **New cast:** `JIGNESH_W`, `HETAL_W`, `KRUPA_W`, `KRUPA_MOM_W`.

## 2026-12-10: galli set, customer screenshots, map arrows, shoulder towel (Rickshaw chhatha customer)

- **New props:** `galliBG(id, o)`, `customerShotsScreen(id, shop, items)`, `pinArrowsSVG(id, pts, target)` + `pinArrows(id, n, t, ats)`.
- **New look option:** `shoulderTowel: colour`.
- **New cast:** `RAMESHBHAI_G`, `SANJAY_R` (cap / nocap), `CUST_RC`.
- **Tip:** to move a character in `upd`, wrap its `stand()` in its own `<g id>` and move the wrapper; check for
  name clashes with older globals (`SHOP_LEH` already exists).

## 2026-12-10: comic boxes, face stickers, group search, trial booths (Pastel lilac squad)

- **New props:** `gridPanelsSVG(id, cells)`, `faceStickerSVG(id, look, r)`, `squadResultsScreen(id, items, o)`,
  `boothRowSVG(id, n, x0, x1, top, bottom, col)` + `boothOpen(id, n, x0, x1, i, k)`.
- **New cast:** `SQUAD_L` (five friends, home and lilac looks), `LILACS` + `lilacLook(base, i)` (five lilac shades), `ANANYA_L`.
- **Tip:** keep speech bubbles to the side of the speaker's head (x about 700 when she stands at 260-300).

## 2026-12-10: mandap set, photo-in-chat reveal, listing screen (Bridal lehenga, doosri dulhan)

- **New props:** `mandapBG(id, o)`, `photoChatScreen(id, photo, name, msg, o)` + `photoOpen(id, k)`, `listScreen(id, look, title)`.
- **New cast:** `NIDHI_B` (home / bride), `KARAN_B`, `POOJA_B`, `MAROON_BRIDAL`.
- **Tip:** for an emotional beat, open the photo slowly (about 2.5 s) and show no label: the caption is enough.

## 2026-12-09: flat sticker style, star eyes, big moustache (Shaadi hacks)

- **New props:** `tapeBorderSVG()` (black-and-white tape top and bottom), `flatBG(col)`, `burstStickerSVG(text, col, fs)`,
  `crownSVG(sc)`, `coverBagSVG(look, sc)`.
- **New look options:** `mustache: 'big'`, face `stars: 0..1`.
- **New cast:** `CHINTU_S`, `KOMAL_S` (suit / red / pink), `SETH_JI`.
- **Tip:** a thumbs-up reads best with the arm straight up: `R: [150, -30], hR: 'thumb'`.
- **Next:** a real "carry a bag" hand pose.

## 2026-12-09: Indo-western cape, blue home, camera photo of a look (Photographer influencer)

- **New look option:** `cape: colour` (open floor-length cape / long jacket; drop it for busts with `cape: null`).
- **New props:** `blueHomeBG(id, {winX, frameX})`, `lookPhoto(id, look, label, bg)` for `dslrBackSVG`.
- **New cast:** `RIYA_I` (home / mint / saree / lilac), `MEHUL_P`.
- **Next:** a proper drape for saree looks.

## 2026-12-09: bedroom, white-flower venue, slow-mo entry, hoodie, smirk (Ex ki shaadi)

- **New props:** `girlsBedroomBG(id, {noBed})`, `inviteScreen(a, b)` (an e-invite for phoneSVG), `jaimalaSVG(w, drop)`,
  `flowerVenueBG(id, {stage})`, `guestRowSVG(id, xs, y, sc)` + `guestRowTurn(id, n, t, t0, gap)`,
  `sparkleTrailSVG(id, n)` + `sparkleTrail(id, n, t, x, y, r)`, `venueGateBG(id)`.
- **New look options:** `hoodie: true` (use with `sleeveTo: 1`), mouth `'smirk'`, face `squint: 0..1`.
- **New cast:** `TANVI_X`, `SIMRAN_X`, `NEHA_X`, `ROHAN_X`, `ROHAN_MOM`, `PRIYA_X`.
- **Next:** flowing hair for slow-motion shots.

## 2026-12-09: wedding lunch area, big bindi, My Rentals screen (Aunty: papa ki kamaai)

- **New props:** `lunchAreaBG(id, o)` (marigold canopy, back tables with guests `${id}-g0..3` who turn round with
  `guestsTurn(id, k)`, a buffet), `marigoldCanopySVG(y)`, `buffetCounterSVG(x, y, w)`, `spoonSVG(len)`,
  `rentalsScreen(id, looks, labels, {mystery})` (rows `${id}-r0..4`, "Rented ✓").
- **New look option:** `bindi: 'big'`.
- **New cast:** `DISHA_R` (mehendi / sangeet / shaadi / reception / sky), `MUMMY_DS`, `KOKILA`, `KOKILA_SON`.
- **Next:** a sitting-at-table pose would suit lunch scenes.

## 2026-12-09: chai splash, slow motion, disco stage (Sangeet se pehle chai)

- **New props:** `teaCupSVG(steam)`, `chaiTraySVG(n)`, `chaiSplashSVG(id)` + `splashUpd(id, t, t0)` (drops fly, a brown
  stain spreads; put it on a skirt), `callScreenSVG(name, sub, emoji)`, `discoBallSVG(id)`, `discoStageBG(id, sign)` +
  `discoUpd(id, t)` (spinning sparkles, flickering neon sign, swaying beams).
- **Tip:** slow motion = move an object along its path with a slowed clock, then freeze it short of the hit with a
  white flash and a light tint. A watermark that starts mid-reel = split the scene in two with the same picture (hard cut).
- **New cast:** `KINJAL_C` (not the married `KINJAL`), `BHUMI`.

## 2026-12-09: a bridal getting-ready room (Makeup artist: chauthi baar)

- **New props:** `bridalRoomBG(id, o)` (blush wall, marigold strings, bulb mirror over a make-up table, dupatta rack),
  `vanityMirrorSVG(id, x, y, w, h)` (round bulbs, `${id}-glow` to pulse; plain glass, no reflection),
  `makeupTableSVG`, `dupattaRackSVG`, `makeupBrushSVG(len, tip)`, `portfolioPhoneSVG(id, photos)` (flip with `dslrShow`).
- **New look option:** `brushBelt: colour` (brushes in a belt at the waist; pairs with `apron`).
- **New cast:** `MANSI.wine` / `.mint`, Komal the make-up artist (`KOMAL_MUA`), `MUA_GIRLS`.
- **Next:** a sitting pose (on a stool at the vanity) would make getting-ready scenes feel truer.

## 2026-12-07: a generic dream-board app (Dream board vs Real life)

- **New props:** `pinCardSVG(c, d, dup, w, h, bg)` (a saved pin with a lookalike lehenga on a dress form),
  `pinBoardScreen(id, pins, title)` (our own purple pin-board app screen, two-column masonry, pins `${id}-p${k}`).
- **New cast:** Sakshi (`SAKSHI_D`, `DREAM_L`), Nidhi (`NIDHI_D`).
- **Tip:** waist-up in bed = bedSVG + bust() + a blanket path over the waist; a twirl = scale-x 1 → -1 → 1.

## 2026-12-07: Paisa Wasool Meter, newspaper, removable specs (Papa: itna mehenga kyun liya)

- **New props:** `paisaMeterSVG(id, h, goal)` + `meterSet(id, k, t, h)` (vertical thermometer meter, red → gold, rays
  and glow past the top), `newspaperSVG(w, h)` (open newspaper to hold up), `faceSpecsSVG()` (specs to take off).
- **New cast:** Nirali (`NIRALI_P`), her Papa (`PAPA_N`), her Mummy (`MUMMY_N`).
- **Tip:** one small reaction per beat (peek, lower the paper, wipe the specs, jaw drop) keeps a fill-up reel moving.

## 2026-12-07: event badges, outfit thumbnails, look cards (Mera Wedding Season Wrapped 2026)

- **New props:** `eventIconsSVG(id, items, cols, gap)` (round event badges with labels, in rows; `${id}-i${k}`),
  `thumbRowSVG(id, looks, s)` (a row of outfit thumbnails with tick badges `${id}-t${k}`), `lookFrameSVG(label, w, h,
  bg)` (a polaroid-style look card; draw a small stand() inside).
- **New cast:** Pooja with seven wedding looks (`POOJA_W`).
- **Tip:** a fast collage = tilted look cards popping in 0.2 s apart.

## 2026-12-07: the lehenga's travel kit (Mera lehenga 9 shaadiyon mein)

- **New props:** `PINK_LOOK` (pink lehenga look for `laaliSVG`), `travelBagSVG(col, sc)` (tiny trolley bag with
  stickers), `passportSVG(id, title)` + `passportOpen(id, k)` (a booklet that flips open; stamp slots `${id}-s0..5`),
  `tvSVG(id, w)` + `tvUpd(id, t)` (TV on a cabinet, moving screen, glow).
- **New cast:** young Rajkot Hetal in a pyjama set (`HETAL_R`), her Mummy (`MUMMY_H`).
- **Tip:** a garment character lies down by rotating its hanger group -90° on the bed.

## 2026-12-07: year-end Wrapped slides, a face on a hanger tag (Lehenga Wrapped 2026)

- **New props:** `wrappedBG(id, c1, c2, c3, bars)` (bold gradient stat slide in our own look, soft floating blobs,
  story-style progress bars), `wrappedUpd(id, t)`, `wrappedBars(id, n)`; `faceTagLehengaSVG(id, sc, look)` (a
  lehenga whose round hanger tag has a face; laaliMood drives it, `cool` = sunglasses).
- **New cast:** Khushi in a white kurta (`KHUSHI_W`).
- **Tip:** big slide words read on any gradient with a dark outline drawn under the fill (`paint-order="stroke"`).

## 2026-12-04: buff body (Gym wala bhai, size hi nahi milta)

- **Engine:** look option `buff: true` in `person()`: broad shoulders tapering to a narrow waist, chest lines on a
  plain top; the arms attach to the wider shoulders.
- **New cast:** Vikram (`VIKRAM.gym / .tight / .sherwani`), the sherwani shopkeeper (`DUKAANDAR_V`), the tailor
  (`DARZI_V`), two gym friends (`GYM_D1`, `GYM_D2`).
- **Tip:** to show an outfit that doesn't fit, draw it inside the character's group, narrower than the body, with red
  strain marks (see the reel's `STUCK` and `standX`).

## 2026-12-04: Laali, a lehenga with a face (Rack number 7 ka lehenga)

- **New props:** `laaliSVG(id, sc, {plastic, look})` (a lehenga on a hanger with a face on the skirt, optional
  plastic cover), `laaliFaceSVG(id)` (the face alone, to draw on a worn skirt), `laaliMood(id, t, mood, o)` (sad,
  worry, shy, star, happy, cool; blinks, looks, tear, sway on the hook), `garmentStandSVG(x, topY)`,
  `sunBeamSVG(id, x0, x1, tx, w)`; `bookingCalendarSVG` takes a `dayList` (e.g. one tick a week).
- **New cast:** Mukeshbhai (`MUKESH_R`), Ishani (`ISHANI_R.home / .lehenga`).
- **Tip:** to put a face on a worn lehenga, insert `laaliFaceSVG` inside the character's own group (see the reel's
  `standL`) so it sways with her.

## 2026-12-04: courtroom, gavel, case file (Adalat mein case: Customer vs Dukaan)

- **New props:** `courtroomBG(id)` (wood panels, judge's raised bench, clock), `courtBenchSVG(label)`,
  `witnessBoxSVG(x, w)` (open spindles so legs stay visible), `gavelSVG(id)` + `gavelHit(id, t, t0)` (swing and
  bounce), `caseFileSVG(id, title)` + `fileOpen(id, k)` (the cover folds to zero width, no mirrored text).
- **New cast:** Judge sahab (`JUDGE_S`), Nisha (`NISHA_C.court / .lehenga`), Bhaveshbhai (`BHAVESH_D`), two lawyers
  (`VAKIL_N`, `VAKIL_B`).
- **Tip:** thought clouds and tags leave (`data-out`) before a speech bubble comes in at the same height.

## 2026-12-04: society corridor, engagement ring (Aunty ki beti ne mera lehenga pehna)

- **New props:** `societyCorridorBG(id, names)` (two flat doors with nameplates and torans, a shoe rack, tiled floor;
  `doorPeek(id, k)` swings the left door open so a neighbour drawn behind it peeks out), `ringSVG(sc)`.
- **New cast:** Riya (`RIYA_P.home / .lehenga`), Pushpa aunty (`PUSHPA`), her daughter (`KRUPA_P`), the fiance
  (`MANGETAR_K`), Riya's Mummy (`MUMMY_RP`).
- **Tip:** for a couple side by side, keep reaching arms low (`[50, -20]`): a raised arm crosses the partner's face.

## 2026-12-04: reel screen, flying comments (Lehenga mera tha)

- **New props:** `reelScreenSVG(id, handle, inner, likes)` (a generic vertical-video screen for `phoneSVG`, with a like
  counter `${id}-likes` to count up; no real app logo), `commentChipsSVG(id, texts)` + `commentChips(id, n, t, t0)`
  (viewers' comments floating up the screen).
- **New cast:** Aditi (`ADITI.home / .lehenga`), the influencer (`TANVI_I`), the roommate (`POOJA_R`).
- **Tip:** floating hearts drift upward: start them beside faces, never under them.

## 2026-12-04: tie, cabin, glass door (Boss ne Instagram pe pakad liya)

- **New look option:** `tie: colour` draws an office tie under the collar.
- **New props:** `cabinBG(id)` (a manager's cabin), `glassDoorSVG(x, y, w, h, part, label)` (draw part 'back', then the
  people peeking, then part 'front' for the glass; squash their busts a little to look pressed to the glass),
  `glassesInHand(sc)`.
- **New cast:** Prerna (`PRERNA.office / .mehendi / .sangeet / .reception`), her boss (`MR_SHAH`, `MR_SHAH_NG`),
  three colleagues (`COLLEAGUES_P`).

## 2026-12-04: gift box, hills, dumbbell, specs (Mere lehenge ne kya-kya dilaya)

- **New props:** `giftBoxSVG(id, col, ribbon)` (lift `${id}-lid`, fade in `${id}-pop` sparkles), `hillsBG(id)` (a
  weekend-trip view with hills, pines and a railing; FLOOR stays the ground), `dumbbellSVG(sc)`, `specsSVG(sc)`.
- **New cast:** Mitali (`MITALI.home / .gym / .trip`), her Mummy (`MUMMY_MT`), her sister (`RIYA_M`).
- **Tip:** a scene wrapped in `filter="url(#sepia)"` needs `SEPIA_DEF` in its svg, or the wrapped part is not drawn.

## 2026-12-04: laptop, desk, dressing mirror (Sasural ki pehli shaadi)

- **New props:** `laptopSVG(sc)`, `deskSVG(x, y, w)` (a bust behind it reads as sitting at work), `standMirrorSVG(id)`
  (tall oval mirror; put a reflection in `${id}-ref`).
- **New cast:** Dhwani (`DHWANI.home / .lehenga`), her husband (`KUNAL_D`), her Saas (`USHABEN`).
- **Tip:** saree looks with `drape` need `dress(look, { drape: null })` for busts.
- **Real saree:** `skirt: { saree: true, c, d, b, sw }` draws a saree instead of a lehenga: fitted to the knee, soft
  flare to the floor, bordered diagonal pleat edge, hem border, no lehenga dots (after the maker's reference). Use it
  for a slim saree look. (In Sasural ki pehli shaadi the maker preferred the flared lehenga look, so that reel went
  back to it.)

## 2026-12-04: wedding photo album (Bhai ki shaadi ke 6 outfit)

- **New props:** `photoAlbumSVG(id, photos, title)` (open album, four clipped photo frames you fill with busts) +
  `albumOpen(id, k)` (maroon covers fold to the spine).
- **New cast:** Diya (`DIYA_B`, not `DIYA`), her Bhabhi (`BHABHI_D`).

## 2026-12-17: shop owner + renter, comment pop-up (Shop aur Renter)

- **New characters:** `SR_KAKA` (rental-shop owner, grey moustache, cream kurta), `SR_RENTER.kurti / .garba` (braid).
- **New prop:** `commentPopSVG(word, w)`: a big "Comment karo 👇 WORD" card for "comment DETAIL" endings.
- **New sets (round 2, so reels stop looking alike):** `gujShopBG(id, {sign})` + `gujShopUpd` (Gujarati shop interior:
  turquoise bandhani wall, arched niches with mannequins, toran, brass lanterns, spinning fan, patterned tiles),
  `polStreetBG(id)` (old-city pol lane: painted houses, jharokhas, bandhani dupattas drying), `stageBannerBG(id, title,
  sub, by)` (maroon stage, marigold strings, big cream banner). `SR_KAKA` now has trousers for standing shots.
- Note: `roomDoorSVG` is now defined twice by teammates (the later one wins); not changed.

## 2026-12-12: two shops on one street, paper tower (Socha vs Kiya)

- **New sets/props:** `twoShopStreetBG(id, o)` (two shopfronts side by side for "one does, one waits" time-lapses:
  left shutter `${id}-shL`, right second floor `${id}-fl2`, scaffolding `${id}-scaf`, chip `${id}-tag`),
  `paperTowerSVG(id, n)` + `paperTowerUpd(id, n, count, fall)` (papers pile up, then topple).
- Note: `buffetCounterSVG` is defined twice by teammates (the later one wins); not changed.

## 2026-12-10: market street from above, QR standee (Reel wali shop)

- **New props:** `marketTopBG(id, n)` + `marketTopUpd(id, t, t0, n)` (a market street seen from above with a small
  "MEENA" shop and a big "SHOWROOM"; the crowd walks past and turns into the showroom), `qrStandeeSVG(label)`.
- Reused: `instaPostSVG`, `notifSVG`, `appStepsSVG`, `barSVG`/`barSet` (a weekly chart with one spike), `oldBoardSVG`.

## 2026-12-05: dressed mannequin, mini shop front (Boutique full, booking zero)

- **New props:** `mannequinSVG(c, d, dup, sc)` (a dress form wearing lehenga, blouse, dupatta and necklace: "complete
  look"), `miniShopSVG(col, label)` (a small shop front with an awning).
- **Watch out:** `caseFileSVG` and `streetBG` are each defined twice (props.js / sets.js, by different reels). In JS the
  later definition replaces the earlier one everywhere, so one of those reels may look different: rename one of each.

## 2026-11-28: sepia flashback, tearing board, AC showroom, Gujarat map, chalkboard (Dukaan ka secret)

- **New props:** `SEPIA_DEF` + `<g filter="url(#sepia)">` (flashback), `tearBoardSVG(id, lines)` (halves `${id}-L/-R`
  fly apart), `showroomBG(id)`, `gujaratMapSVG(id, cities)`, `chalkboardSVG(w, h)`.
- **New cast:** Jigneshbhai (`JIGNESH`), `COLLEGE_GIRL`, `SHOWROOM_SETH`.
- **Secret-reveal format:** corner tags and a "SECRET" lock badge in a scene-0 overlay; the brand pill stays hidden
  (`noWm` on every scene) until the lock cracks open into "Anokhi Reet".

## 2026-11-28: high-quality render (`--hq`)

- `PY tools/render_reel.py reels/<reel> --hq` → `output/<reel>-HQ.mp4`: lossless PNG frames (no JPEG step, so outlines
  and flat colours stay crisp, no banding), x264 `-crf 12 -preset slow -tune animation`, same 1080x1920 30 fps and
  -14 LUFS voice, colours converted and tagged as HD (bt709, TV range). Slower (several minutes per minute of video) and a bigger file; use it for the version you post.
  The normal render is unchanged.

## 2026-11-28: thought cloud, labelled jars, fixed counter, Priya (Lehenga aaya… phir almirah mein)

- **New props:** `thoughtCloudSVG(w, h)`, `labelJarSVG(id, label, col, n)`.
- **Fixed on-screen counter** pattern (a box that stays for the whole reel and updates): add a scene FIRST with
  `addScene(0, 9999, {html, upd})` so every later scene is still the "current" one.
- **New cast:** Priya (`PRIYA.home`, `.lehenga`).

## 2026-12-01: shop door with a bell, outfit pile, Rameshbhai's rental shop (Season mein dukaan full)

- **New props:** `shopDoorSVG(id, x, y, w, h)` (a glass shop door with an OPEN sign and a bell, `${id}-bell` swings) and
  `outfitPileSVG(id, n)` (a heap of folded lehengas on the counter, items pop in one by one).
- **New cast:** `RAMESH_SHOP` (rental-shop owner; not the tailor `RAMESH`), `KARTIK` (his son), `SHOPPER_F` (the
  customer who comes ready to try) and `SHOPPERS` (six customers).

## 2026-12-01: sangeet stage, guests row, app-steps checklist, the cousin squad (Sangeet ka matching drama)

- **Engine:** lehenga skirt patterns: `skirt: { …, pattern: 'polka' | 'leheriya' | 'sequin' | 'border', pc }`; `MATCH(look, i)`
  gives the same baby-pink lehenga choli in those four designs.
- **New props:** `sangeetStageBG(id)` + `stageSway(id, t)` (a night stage with marigold strings and swaying spotlight
  beams), `guestsRowSVG(y, n)` (an audience seen from behind) and `appStepsSVG(steps, ats, w)` (a checklist card of app
  steps, each row popping in with a tick).
- **New cast:** `RIDDHI_C` (the organiser cousin), `COUSINS` (nine everyday looks) with `MATCH(look)` for the matching
  pink-gold sangeet set, `CHOREO` (the choreographer) and `PRAKASH` (Prakashbhai, rental shop owner).

## 2026-12-01: office, diyas, Kunal and Rohit (Blazer bhai)

- **New props:** `officeBG(id)` (an office: window blinds, desks with monitors, a coffee machine) and `diyaSVG()` (a lit
  clay diya; line several up along the floor for Diwali).
- **New cast:** Kunal (`KUNAL.blazer`, `.indo`, `.home`) and Rohit (`ROHIT.office`, `.blazer`).

## 2026-11-30: Instagram-style story frames, story rings, Mansi and Diya (Har story mein wahi outfit)

- **New props:** `storyFrameSVG(id, handle, n, i, bg, inner, w, h)` + `storyProgress(id, k, n, w)` (a story card with
  progress bars, a profile circle and @handle, a clipped picture and a "Send message" bar; no real app logo) and
  `storyRingSVG(id, x, y, r, inner, bg)` (a story-ring profile circle with a gradient ring).
- **New cast:** Mansi (`MANSI.pink`, `.lavender`, `.home`) and Diya (`DIYA.mehendi`, `.sangeet`, `.shaadi`, `.home`).

## 2026-11-30: week planner, loop cycle, Ishita's seven function looks (Dulhan ki behen ka 7-din ka schedule)

- **New props:** `weekPlannerSVG(id, days, w, ats)` (a wall planner, one tile per day with the function name and emoji,
  `${id}-d<i>` to pop or highlight) and `loopCycleSVG(id, labels, r, ats)` (three steps on a circle joined by arrows,
  `${id}-spin` to turn them).
- A one-look-per-colour montage (seven looks timed to the voice) in the reel's scene 8.
- **New cast:** `ISHITA_B` (the bride's sister: `.home` and seven function looks `.mehendi` … `.puja`); reuse:
  `JHALAK.bride` as Didi, `SUDHA` as Mummy.

## 2026-11-30: camera viewfinder, album cover frame, Mehul and tall Mama ji (Photo se gayab ladka)

- **New props:** `viewfinderSVG(x, y, w, h)` (white corner brackets, a centre cross and "● REC" over a group shot) and
  `albumCoverSVG(w, h, title)` (a maroon album cover frame with a gold line and a title plate; put the photo behind it).
- Reuse: the "Repeat wala ladka" stage, banner and comment box; the bride (`JHALAK.bride`) and groom (`AARAV`).
- **New cast:** Mehul (`MEHUL.kurta`, `.bandhgala`) and `TALL_MAMA`.

## 2026-11-30: long receipt that unrolls, mood-board screen, piggy bank, Dev and Anjali (Pre-wedding shoot)

- **Engine:** a seated pose: `pants: { …, sit: true }` draws the lap on the seat and the shins down to the feet (put the
  figure with `stand()` so its waist sits on the cushion; draw the sofa first).
- **New props:** `receiptSVG(id, rows, total, len, w)` + `receiptUnroll(id, k, len)` (a long paper bill that unrolls),
  `moodBoardScreen(looks, ats)` (a phone screen with a 2x2 pinned "Shoot looks ✨" board), `piggyBankSVG()`.
- **New cast:** Dev (`DEV.home`, `.traditional`, `.suit`, `.indo`, `.kurta`) and Anjali (`ANJALI.home`, `.traditional`,
  `.gown`, `.indo`, `.saree`): four matching couple looks for shoots.

## 2026-11-29: comic captions, blue-dots background, search bar, empty hanger, the groom and Karan (Dulha main tha)

- **Comic captions:** `CAPS_COMIC` (put it in each scene's html): captions as black text in a white box with a hard
  shadow, key words in red.
- **New props:** `blueDotsBG(id, col)` (bright blue halftone comic background), `searchBarSVG(id, w)` +
  `searchType(id, t, t0, text)` (a search bar that types a query), `emptyHangerSVG()`.
- Reel helper `tag()` (a tilted black-bordered comic label with a hard shadow).
- **New cast:** `DULHA_D` (the groom, cream sherwani, red safa) and `KARAN.home` / `.blue` (his younger brother).

## 2026-11-29: bunting, flashback frame, Neha (blue suit / pink lehenga) and the pink-lehenga girl (Same lehenga)

- **New props:** `buntingSVG(y, n)` (a festive string of triangle flags across a room) and `flashbackFrameSVG(col)`
  (a soft cream vignette with a dotted rounded border for "pichle saal…" memories; put it last in the scene's svg).
- First purple screen ("Asli baat 👇") with two message cards.
- **New cast:** `NEHA_L.suit` / `.lehenga` (Neha, blue suit / pink lehenga; not the team member `NEHA`) and
  `PINK_GIRL` (the girl who rented Neha's lehenga).

## 2026-11-29: notepad, almari full of outfits that empties, Ira and her Mummy (Almari itni khaali)

- **New props:** `notepadSVG(id)` (a spiral notepad; scribbled lines `${id}-l0..4` appear one by one) and
  `almirahOutfitsInside(id)` (fills an `almirahSVG` with 6 lehengas, 4 folded sarees and 3 chaniya cholis, each
  `${id}-o0..12`, so the almari can empty item by item).
- First yellow end card: a light-gold gradient with the maroon lockup and red rosettes.
- **New cast:** Ira (`IRA`, purple suit) and her Mummy (`IRA_MUMMY`, green suit, glasses).

## 2026-11-28: phrase captions, stage curtains, Jay's blue kurta (Jay bhai, new version)

- **Engine:** phrase captions: `const PHRASE = true;` in a reel's `captions.js` shows each caption line whole at once
  (no word-by-word highlight).
- **New prop:** `stageCurtainsSVG(col, dark)` (red velvet stage curtains with gold tie-backs and a fringed pelmet; put
  it over any set, e.g. `archStageBG`).
- **Cast:** `JAY.kurta` (blue kurta for the chai tapri).

## 2026-11-28: room door, pressure cooker, newspaper bundle, Shreya and Sudha (Beta, inki bhi photo achhi kheechna)

- **New props:** `roomDoorSVG(id, x, y, w, h)` + `doorOpen(id, k)` (a room door seen from inside that swings open onto
  a dark hallway), `pressureCookerSVG()` and `newspaperBundleSVG()` (the "sab bech do" pile).
- First pink end card: a light-pink gradient with the maroon lockup (`AnokhiReet_logo_maroon.svg`) and red rosettes.
- **New cast:** Shreya (`SHREYA`, pink suit, ponytail) and her Mummy, Sudha (`SUDHA`, orange saree, bun).

## 2026-11-27: wedding arch stage, camera, scissors crop, comment box typing, Kabir and friends (Repeat wala ladka)

- **New props:** `archStageBG(id, {x, w, top, wall})` (peach wedding stage: double marigold toran, a red-and-gold arch
  with marigold strings, a red carpet), `cameraSVG()` (a photographer's DSLR), `scissorsSVG(id)` + `scissorsSnip(id, t)`
  (snipping scissors, used to crop someone out of a group photo), `commentBoxSVG(id, w)` + `commentType(id, t, t0, word)`
  (an Instagram-style comment box that types a word, then "Post" turns blue).
- Reel helper `banner()` (a tilted ribbon banner, red or gold) and a dashed cross-out line drawn with `stroke-dashoffset`.
- **New cast:** Kabir (`KABIR.maroon`, `.blue`, `.home`), his friends `KABIR_DOST` (Sahil, Manav, Jigar), Tanvi (`TANVI`,
  pink suit) and a `PHOTOGRAPHER`.

## 2026-11-27: app walkthrough kit (Meena Rentals walkthrough)

- **For feature walkthrough reels:** `bokehBG(id)` + `bokehUpd(id, t)` (dark maroon-brown ground, drifting gold bokeh),
  `uiCard(w, h)` (cream card, soft maroon shadow), `outfitTile(c, d, s)`, `sizeChips(id)` + `chipOn(id, size, on)`,
  `availCal(id, booked)` (dates `${id}-d<n>`), `rangeSlider(id, w)` + `rangeSet(id, w, a, b)`, `doorstepSVG()`.
- Section tags: a green `.pill` with the number in a dark-green highlight (see the reel's `tag()` helper).
- Per-reel caption colours (karaoke grey → white): a `<style>` tag in a scene's html.

## 2026-11-27: beard, shirt collar, styled hair, mangalsutra, hoops, a two-voice reel, Kinjal and Nirav (Pati-patni)

- **Engine:** look options `beard` (a short trimmed beard), `collar` (a shirt collar with buttons), `hairStyle: 'quiff'`
  for men (styled hair), `mangalsutra`, `hoops` (hoop earrings).
- **Two voices in one reel:** record each character's lines in one go per voice (female, male), cut at the pauses and
  join them in script order (see the reel's `voice-parts.txt`); set the caption times by hand, since the automatic
  timing gets confused by two voices.
- **New cast:** Kinjal (`KINJAL.home`, `.yellow`, `.purple`, `.red`) and Nirav (`NIRAV.home`, `.sherwani`).

## 2026-11-26: Instagram-style post, floating hearts, photo booth, sunglasses, Ishani, Nidhi and Badi Mummy (Viral cousin)

- **New props:** `instaPostSVG(id, x, y, w, inner, likes, handle)` (a social post card: header, a clipped square photo,
  icons and a like count `${id}-likes`), `floatHeartsSVG(id, n, x, y)` + `floatHearts(id, n, t, t0)` (hearts drifting
  up), `photoBoothBG(id)` (a floral booth with "#ShaadiVibes" and a ring light).
- **Engine:** look options `shades` (sunglasses), `drape: { c, b }` (a saree's long pallu to the floor, for `stand()`), and
  `pants.flare` + `pants.print` (a flared, printed sharara).
- **New cast:** Ishani (`ISHANI.pastel`, `.mint`, `.gown`, `.saree`, `.home`), Nidhi (`NIDHI`), Badi Mummy (`BADI_MUMMY`).

## 2026-11-26: groom's safa, ledger card, Aarav, his squad of seven, Mama ji and Fua ji (Dulhe ke 7 dost)

- **Engine:** look option `safa` (a groom's turban with a gold band and kalgi).
- **New props:** `ledgerCardSVG(rows, total, w)` (a comic ledger: rows of label + value, an optional bold total).
- **New cast:** Aarav the groom (`AARAV`), his seven friends (`GROOM_SQUAD`, `{ name, look }` in seven sherwani colours),
  Mama ji (`MAMAJI`) and Fua ji (`FUAJI`). `ghodiSVG(AARAV)` puts the groom on the ghodi (animate `ghodi-groom`).

## 2026-11-26: group chat, polaroid, to-do list, mehendi cone, Jhalak, Maya and six bridesmaids (Dulhan ka dress code)

- **New props:** `groupChatScreen(title, sub, msgs)` (a chat-app group for `phoneSVG`; each bubble pops at its own time,
  `me` bubbles are green, `typing` bubbles come and go), `polaroidSVG(w, h, caption)` (a photo frame with a hole for the
  picture), `todoListSVG(title, lines)`, `mehendiConeSVG()`.
- **New cast:** Jhalak (`JHALAK.prep`, `.bride`), Maya (`MAYA.home`, `.haldi`, `.mehendi`, `.sangeet`, `.shaadi`) and
  six bridesmaids (`BRIDESMAIDS`, an array of `{ name, look }` in pink).
- A freeze-frame: keep calling `life()` with a fixed time after the flash, then show a polaroid frame and zoom out with
  `cam: (t, lt) => …`.

## 2026-11-24: countdown clock, tailor's shop front, handwritten board, towel wrap, measuring tape, Prachi and Rameshbhai (Kal pakka)

- **New props:** `countdownClockSVG(id, label, r)` (a big alarm clock with a red label plate; turn `${id}-m` / `${id}-h`),
  `tailorShopFrontSVG(id, name)` (a tailor's shop with its shutter down and steps), `handBoardSVG(lines)` (a taped,
  handwritten cardboard sign).
- **Engine:** look options `towel` (a towel wrapped round the hair) and `tape` (a tailor's measuring tape round the neck).
- **New cast:** Prachi (`PRACHI.morning`, `.lehenga`, `.home`) and Rameshbhai the darzi (`RAMESH`).

## 2026-11-24: comic-book kit, chai tapri, booking calendar, Jay, Harsh and Mitesh (Har shaadi mein nayi sherwani)

- **New props:** `comicPanel(id, x, y, w, h, bg, inner)` (a comic panel with halftone dots; its contents are clipped,
  so a bust can sit with its waist below the panel edge), `burstSVG(text, fill)` (spiky "WOW!" / "KA-CHING!" bursts),
  `chaiTapriBG(id)` (a roadside chai stall at night), `bookingCalendarSVG(id, month, n)` (ticks `${id}-t0..` to pop in).
- **New cast:** Jay (`JAY.maroon`, `.ivory`, `.bandhgala`, `.jodhpuri`, `.casual`), Harsh (`HARSH`), Mitesh (`MITESH`).
  Grown-up sherwanis use the kids' options: `buttons`, `sleeveTo`, `pants.hem`.
- First reel with the approved male voice in this 2D series.

## 2026-11-24: crime-show kit, fedora and lapels, Inspector Bindiya (Shaadi season ka sabse bada scam)

- **New props:** `sirenLightsSVG(id)` + `sirenUpd(id, t)` (red and blue alert beams), `caseFileSVG(label)`,
  `rubberStampSVG(text, col)` (a slanted stamp mark, e.g. CONFIDENTIAL, SOLUTION, CASE CLOSED), `crimeBoardSVG(x, y)`
  + `boardCardSVG(text)` (cork board with pinned cards; red strings drawn with `pathLength="1"`), `evidenceTagSVG(text)`,
  `hangingLampSVG(id)` (an interrogation lamp with a light cone), `torchSVG()` + `torchBeamSVG(len)`.
- **Engine:** look options `hat` (a fedora; lift `${id}-hat` to tip it) and `lapels` (a coat's lapels and belt).
- **New cast:** Inspector Bindiya (`BINDIYA`). Hetal ben (`HETAL.home`, `.pink`) back from the first reel.
- Tip: a bust whose waist is below the frame (`bust(…, y ≈ 1940)`) needs no table in front.

## 2026-11-24: presenter studio, day-to-night window, pamphlets, status phone, scrolling app feed, Riya (Customer kahan hain?)

- **New props:** `studioBG(id)` (a presenter studio: beige backdrop with gold rings `${id}-ring`, ring light, plant),
  `dayNightWindowSVG(id, x, y)` + `dayNight(id, k)` (the sky goes from noon to night), `pamphletSVG()` (a stack of
  shop flyers), `statusPhoneSVG()` (a chat "status" with very few views), `arFeedScreen(id)` (the app scrolling
  through shops and outfits: scroll `${id}-feed`, swap `${id}-q` for `${id}-real` to reveal the name).
- **Engine:** a two-finger hand `hR: 'two'` (counting "2").
- **New cast:** Riya (`RIYA`), a presenter from the Anokhi Reet team. For a talking-to-camera presenter: `bust(…, 1.45)`
  at `FLOOR + 260` behind a desk (`counterSVG(FLOOR + 170)`), so the waist is hidden.

## 2026-11-24: the first kids, long sleeves, chest of drawers, kids' outfits, age tag, two houses at night (₹6,000 ki sherwani)

- **Engine fix:** a scene's `cam` option (the slow push-in, or a zoom) was being overwritten by its camera group, so
  no scene zoomed (the browser got `scale(NaN)`). Now kept as `s.zoom`; every scene pushes in gently again, and `cam`
  can also be a function `(t, lt) => zoom` (used to zoom into a window).
- **Engine:** look options `sleeveTo` (long sleeves: 0 = to the elbow, 1 = to the wrist), `buttons: true` (gold
  buttons down a sherwani or bandhgala), and `pants.hem` (how long the kurta/sherwani hangs; small = outgrown).
- **New props:** `kidOutfitSVG(kind, c, d)` (sherwani, kurta, bandhgala or jodhpuri laid flat), `dresserSVG(id)` +
  `dresserOpen(id, k)` (a chest of drawers whose top drawer slides out; fill `${id}-in`), `ageTagSVG(text)`,
  `nightHousesSVG(id)` (two houses at night with lit windows `${id}-wL` / `${id}-wR`).
- **New cast:** Riddhi (`RIDDHI`), Krupa (`KRUPA`), and the first kids: Vihaan (`VIHAAN.tight`, `.home`) and Krupa's
  son (`KRUPA_BETA.vest`, `.sherwani`). Kids: `stand(…, .5)` next to adults at `.8`.

## 2026-11-24: wedding hall, banquet chair, round table, bank screen, invite card, Ishita (Asli price)

- **New props:** `weddingHallBG(id)` (marigold drapes, fairy lights, flower arch), `chairBackSVG`/`chairFrontSVG` (a
  banquet chair a bust sits in), `roundTableSVG(x, y, w, cloth)`, `bankScreen(balance)` (a plain made-up bank app),
  `inviteCardSVG()`.
- **New cast:** Ishita (`ISHITA.wedding`, `ISHITA.home`). Mausi reuses the cast's `MAUSI`.

## 2026-11-23: toran, BUSY stamp, wedding cake, magnifier, rupee note, ghodi (Shaadi season 2026)

- **New props:** `toranSVG(w, y)` (marigold and mango-leaf toran), `busyStampSVG(text)`, `weddingCakeSVG(id, labels, tiny)`
  (three labelled tiers and a tiny slice `${id}-tiny`), `magnifierSVG(r)`, `rupeeNoteSVG()`, `ghodiSVG(groom)` (a
  wedding horse with a small groom).
- Note: html elements with `data-t` are centred on their left/top (use the centre point, e.g. `left:540px`).

## 2026-11-23: half-closed shutter, crossed-out thought, Maheshbhai and Kiranben (Do dukaan, do kahaniyan)

- **New props:** `halfShutterSVG(cx, w, y0, h)` (a shutter pulled half down over a shop opening, e.g. on `twoShopsBG`),
  `crossThoughtSVG(id, text, w)` (a thought cloud with a guess; fade in `${id}-x` to cross it out).
- **New cast:** Maheshbhai (`MAHESH`), Kiranben (`KIRAN`).
- **Engine:** `pants: { c, d }` on a man's look draws kurta-pajama legs and shoes for `stand()` (men had no lower body);
  `NOSKIRT` drops it for busts.

## 2026-11-23: notification banner, link message, sigh cloud, camera flash, Meenaben (Ek link, poori dukaan)

- **New props:** `notifSVG(name, text)` (phone notification banner), `linkMsgSVG(id, shop, lines)` (chat message with a
  shop link preview; hidden app name with `${id}-real` to flip in), `sighCloudSVG`, `flashSVG` (camera flash burst).
- `waChatScreen(ats, name)`: new `name` for the chat title ("? ? ?" keeps the app a secret).
- **New cast:** Meenaben (`MEENABEN`).

## 2026-11-20: jam jar, film grid, tally board, dizzy swirl, Shital and Khushi (3 options)

- **New props:** `jamJarSVG`, `filmGridScreen`, `tallyBoardSVG`, `dizzySVG`.
- **New cast:** Shital (`SHITAL`), Khushi (`KHUSHI`).

## 2026-11-20: bed, clothes pile, crammed almirah, hidden-name app screen, Kavya and Mummy (Cupboard full)

- **New props:** `bedSVG`, `foldedClothSVG`, `clothesStackSVG`, `stuffedInside`, `arMysteryHeader`, `arPickScreen`,
  `chipOnAR` (the last three generalise Dukaan-dukaan's reel-only mystery screen).
- **New cast:** Kavya (`KAVYA`), Mummy (`MUMMY`).

## 2026-11-20: calendar page, Booked tag, full almirah (Nisha Part 2)

- **New props:** `monthPageSVG(month, circled)`, `bookedTagSVG()`, `almirahFill(n)`.

## 2026-11-19: café, study bars, dust, Bhaveshbhai and Chintu (Mehenga lehenga)

- **New props:** `coffeeCupSVG(k)`, `cafeMenuSVG(items, w, note)`, `planCardSVG(id, title, price, col)`,
  `barSVG(id, col)` + `barSet(id, h, label)` (bars that grow and change for study results), `dustPuffsSVG(id, n, w, h)`,
  `ribbonSVG(text)`.
- **New cast:** Bhaveshbhai (`BHAVESH`), Chintu (`CHINTU`).

## 2026-11-19: extra caption chunks (Dukaan-dukaan video 3)

- A caption chunk can be added between two others without renumbering: name it `c2b` (a-d after the number).
  `T('c2b+0.2')` and `tools/caption_timing.py` both accept it; `c8e` still means "end of c8".

## 2026-11-27: trial room, visit notebook, mood faces, rotation board, Save icon (Sab pehle se PATA hai)

- **New set:** `trialRoomBG(id)` (two curtained trial cubicles with a mirror between).
- **New props:** `notebookVisitsSVG(id, rows, marks)` (customer visit notebook; X marks `${id}-x<r>-<c>` start hidden),
  `moodFaceSVG('happy'|'okay'|'bored')`, `rotationBoardSVG(id, [[label, colour], ...])` (weekly collection board,
  rows `${id}-r<i>`), `saveIconSVG()` (Instagram-style save bookmark for "Save karo" end cards).
- Meena (`MEENA`) reused for a second reel; she's becoming a recurring rental-shop character.

## 2026-11-18: covered lehengas, lock, plain book, pocket, Nisha (₹2.5 lakh ki almari)

- **New props:** `coveredLehengaSVG(c, d, sc)` (lehenga in a clear plastic cover with a zip line), `lockSVG()`,
  `plainBookSVG(lines)` (a plain hardback with only a title, for "a line from a book" beats, never real cover art),
  `pocketSVG(col)` (coins dropping in = asset, flying out = expense).
- **New cast:** Nisha (`NISHA`), homemaker.
- Reused: `almirahSVG` doors, `coinJarSVG`/`jarFill`, `splitSVG`, `ledgerSVG`, `toastSVG`, `IDEA`/`THINK`.

## 2026-11-18: coin jar, map spotlight, Anokhi Didi (Lehenga 2X)

- **New props:** `coinJarSVG(id, n, label)` + `jarFill(id, n, t, t0, d)` (coins drop into a jar up to a dashed target
  line, e.g. "paid back" / "2X"); `mapSpotSVG(id)` + `mapSpot(id, x, y, r)` (grey veil over `cityMapSVG` with a lit
  circle around one shop; grow it and fade the veil to "show the whole city").
- **New cast:** Anokhi Didi (`DIDI`), an on-screen presenter who talks to camera with lip sync (owner to confirm).

## 2026-11-17: shop front, split screen, Papa and beti (Papa aur beti)

- **New sets** in `engine/sets.js`: `shopFrontBG(id, {cx, sign, since})` (a shop seen from the street: building,
  open shutter, lehengas inside, painted board, footpath, road), `oldBoardSVG(name, since)`, and
  `splitSVG(id, left, right)` (split screen; each side drawn in full-frame coordinates and clipped).
- **New cast:** Papa (`PAPA.shop`, `.young`, `.night`) and beti (`BETI`).
- Caption timing: whisper lost its place after 25 s on the male take; the rest was set from pauses (see the reel).

## 2026-11-17: hotel room, city map, chat screen, Meena (Meena ki dukaan)

- **New set** `hotelRoomBG(id, {night})`: an empty hotel room (bed, window, numbered door), for "an empty room
  tonight is income lost forever".
- **New props** in `engine/props.js`: `cityMapSVG(id, areas)` (flat city map with river, parks, roads, area names)
  + `mapPinSVG(col)`; `chatScreen(id, n)` (a generic chat with photo messages `${id}-m${i}`, for phoneSVG);
  `chaiSVG()`; `toastSVG(text)` (a booking notification); `cobwebSVG()` for stock that hasn't moved.
- **Reused** the teammates' `rentalShopBG`, `glide`, `arHeader` (app screens) and Kavita's `shopBG`, `ledgerSVG`,
  `personIcon`, `calendarSVG` flying pages: the library is paying off.
- **New cast:** Meena (`MEENA.shop`, `.night`) and her husband (`PATI`).

## 2026-11-18: Ek lehenge ka hisaab (dhruvifewtone-wq)

- **New set: chalkboard** (`chalkboardBG(id, {x0, y0, x1, y1})`): a big green board on a shop wall, wood frame,
  chalk tray, faint smudges.
- **Hand-drawn chalk** (`chalkSVG(d, {ct, cd, col, w})` + `chalkAuto(s, t)`): SVG paths draw themselves at a caption
  time; ready shapes in `CHALK` (lehenga, phone, person, coin, box, ring, underline), moved with `chalkAt(d, x, y, sc)`;
  `chalkDust(x, y, at)` for a tap. Chalk words: `.chalk nc` + `data-k="write"`. Keep the camera still
  (`cam: [1, 1], noSettle: true`) so HTML chalk and SVG chalk stay lined up.
- **New cast:** `HEMABEN` (rental shop owner, glasses, marigold kurta, maroon dupatta) talking to camera with lip sync.
## 2026-11-17: Last minute invitation (dhruvifewtone-wq)

- **New set: street** (`streetBG(id, {sign, dress})`): office building on the main road, a side lane beside it, and a
  small rental shop just round the corner (awning, sign board, an outfit in the window), footpath and road.
- **Big sofa a character sits in** (`sofaBackSVG` before the bust, `sofaFrontSVG` after, same x and waist y):
  backrest to the shoulders, seat cushion and armrests over the lap. The old `sofaSVG` was too small to sit in.
- **Countdown timer** (`timerHTML(id, at)` + `timerSet(id, hours)`, CSS `.pill.timer`): small, top-left, HH:MM:SS.
- **Rewind / fast-forward streaks** (`streaksSVG` + `streaks(id, t, t0, d, dir)`).
- **Split-screen video call** (`callPanelSVG(id, y, h, name, inner, bg)` + `callEndSVG`).
- **Expressions:** `wink: true` in `life()`/`face()` (right eye shut), mouth `'shock'` (jaw drop).
- **Props:** `phoneBackSVG` (screen hidden from the viewer), `arOutfitScreen({chips, look, title, shop})` (app
  screen: chips, one outfit card from a shop, Book button → "Booked ✓").
- **New cast:** `AARTI` (.office/.home/.sangeet), `DIMPLE` (.home/.sangeet), `HETALBEN` (rental shop owner,
  Ahmedabad; not Surat's Hetal ben).
- Caption timing again needed hand-fixing after 23 s (93 of 230 words matched). The matcher re-anchoring is now
  the top "Next improvement".

## 2026-11-17: Season ka sapna (dhruvifewtone-wq)

- **New set: rental shop** (`rentalShopBG` in `sets.js`): racks of lehengas and sherwanis (`rackSVG`, each hanger
  `<rack>-i<n>` can be "rented out"), mirror, optional sign and clock. New prop `sherwaniHangerSVG`.
- **Dream look** (`dreamSVG` + `dreamUpd`): soft gold glow, cream wavy edges that ripple, drifting sparkles; and a
  **glass shatter** wake-up (`shardsSVG` + `shatter`). A ripple-into-dream transition with an SVG displacement filter
  (see the reel's S2).
- **Walking in** (`glide` in `sets.js`): a character glides in with a step bob (from "Next improvements").
- **Props** (`props.js`): `registerSVG` + `registerFill` (a booking register that fills row by row), `bulbSVG`
  (idea), `buzzSVG` (phone ringing), `sparkleSVG`, and **Anokhi Reet app screens in the flat style**:
  `arPostScreen(line1, line2)` and `arBrowseScreen()` (City / Occasion / Budget chips, outfit cards).
- **New cast:** `PANKAJ` (Pankaj bhai, rental shop owner) and `CUSTOMER_W` (young customer with a ponytail).
- **Thinking pose:** hand on chin = `R: [-73, -110]`, `hR: 'fist'` with `look: [.5, -.8]`.
- Caption timing: whisper's script matcher lost its place after 31 s on this take (only 59 of 145 words matched);
  the last 12 captions were set by hand from whisper's own word times. Worth making the matcher re-anchor.

## 2026-11-19: two shops, restaurant row, study props (Rent kam rakha, Dukaan ka Funda)

- **Sets** in `engine/sets.js`: `twoShopsBG(id, {left, right})` + `twoShopsFront(id)`: two rental shops side by side
  (sign, lehenga rail, a tag under each lehenga `${id}-L-t0..3` / `-R-t0..3`, low counters in front);
  `restaurantRowBG(id, {cheap})`: an empty cheap restaurant with a "Thali ₹49" board beside a full one.
- **Props** in `engine/props.js`: `drinkGlassSVG(tag)` (plain glass of a red drink with a price tag, no bottle: fine for
  Gujarat audiences), `brainSVG(id)` (with `${id}-glow`), `shopBoardSVG(text, 'sale' | 'premium')`, `starSVG(r)`.
- **New cast**: Rekhaben and Jignaben.

## 2026-11-19: bazaar street, moving split screen, Komal (Dukaan-dukaan ki bhaag-daud)

- **Bazaar street** in `engine/sets.js`: `bazaarBG(id, {n})` (hot sky, sun, a row of shops "DUKAAN 1..n", heat haze,
  footpath and road) and `bazaarScroll(id, x, t)` to slide the shops past a walker who stays in place (walking feel).
- **Moving split screen**: `splitDynSVG(id, left, right)` + `splitAt(id, x)`: the divider can move to widen one side;
  each side stays centred in its half.
- **Props**: `sunSVG(r)`, `autoSVG()` (auto-rickshaw), `tumbleweedSVG(r)` in `engine/props.js`.
- **New cast**: Komal, two looks (`KOMAL.purani`, `KOMAL.smart`) for "old way vs smart way" comparisons.

## 2026-11-19: question bubbles, stamp and app screens (Sawal bahut hain)

- **Question bubbles** in `engine/props.js`: `qBubbleSVG(id, text, {fs, tail})` (white pill, marigold "?" disc, tail
  dots towards the head) and `bubblePop(id, t, tPop)` (wobble, swell, burst into confetti with a gold ring).
- **Stamp**: `stampSVG(text)` + `stampIn(el, t, t0, x, y)` slams a gold word down. `computerSVG()`, `crossSVG(r)`.
- **Flat app screens** for `phoneSVG(…, 560, 1000, inner)`: `arPlansScreen(id)` (plan cards, no prices),
  `waChatScreen(ats)` (WhatsApp-style chat, generic colours, no logo), `arShopScreen(name, liveAt)` (shop page + Live badge).
- **Three-way split**: `split3SVG(id, a, b, c)` in `engine/sets.js`.
- **New poses**: `ARMS_X` (arms crossed), and a `thumb` hand (thumbs up: raise the forearm, e.g. `R: [80, 100]`).
- **New cast**: Hareshbhai and Neha.
- Lesson: with `bust()` behind `counterSVG()`, keep the waist about FLOOR + 80-100 (scale ~1) so shoulders and arms
  show above the counter; at FLOOR + 190 or lower the arms are hidden.

## 2026-11-17: rental shop, mall and Kavita (Kavita aur Bargain)

- **New sets** in `engine/sets.js`: `shopBG(id, {night, noRail, noSign, sign, lamp})`, a lehenga rental shop with a
  sign board and two rails of lehengas (each hanger has an id, so lehengas can go out on rent); `mallBG(id)`, a
  bright mall clothes shop with a kurti rack.
- **New props** in `engine/props.js`: `kurtiSVG`, `gallaSVG` (cash box with an opening drawer), `calculatorSVG`
  (screen text you can change), `ledgerSVG` (open account book), `jewelBoxSVG` (lid opens), `chocolateSVG`, `toffeeSVG`, `noteSVG`,
  `personIcon` (small customers for counts like "8 out of 10"), `ideaBulbSVG` (big bulb with rays), `shutterSVG` (rolls up), `dryCleanIcon`,
  `needleIcon`.
- **New poses**: `THINK` (hand under the chin) and `IDEA` (finger up) for `life(..., {R: THINK})`.
- **Crowd that changes sides**: a row of `personIcon`s walks from one side to the other (the chocolate/toffee
  experiment). Kavita walks into the mall with `glide`.
- Two rental shop sets now exist: `rentalShopBG` (racks, mirror) and `shopBG` (sign board, two lehenga rails).
  Pick the one that fits; both are kept.
- **New cast**: Kavita (`KAVITA.shop`, `.night`, `.mall`).

## 2026-11-14 (later): captions in sync with the voice

- Owner: the voice runs ahead of the picture. Caption times inside long sentences were estimated and ran late
  (fixed below). **Still open:** the owner sees the whole video behind the voice, not only the captions, although
  a file check showed cuts on the right frame and the audio unshifted. Paused by the owner (2026-11-14); look into
  it if it shows up again (check on a phone, and with real word times).
- `tools/caption_timing.py` now uses **faster-whisper** to hear when every word is said (falls back to pauses if
  it isn't installed or memory is short) and writes `WORDS`, so the word-by-word highlight follows the voice.
  Captions appear 0.08 s before the word.
- Not yet re-checked by ear on a rendered reel.

## 2026-11-14: shared library and our own renderer (owner + Claude)

- The engine from Deep's reel became a **shared library** in `animation/`: `engine/` (rig, timing, scenes, captions,
  sets, props, page), `cast/` (reusable characters + sheet), `starter/` (copy to start a reel).
- **Rendering on the computer** with Edge/Chrome + ffmpeg: `tools/render_reel.py` (`--sheet`, `--at`, `--draft`,
  final MP4, `--cover`) with a **layout check** (safe zones, right-side buttons, text size).
- **Caption timing from the voice**: `tools/caption_timing.py` anchors the script's breaks to the real pauses.
- **Lip sync**: `life(id, t, {speak: true})` (and `talkMouth`) open the mouth with the real voice's loudness.
- **Eyes**: `look: [x, y]` in `life()`/`face()` so characters look at each other, the phone, the board.
- **Transitions**: `tin` + `trans` (`fade`, `zoom`, `slide`, `rise`, `iris`) for big moments; hard cuts stay default.
- **Captions** kept clear of Instagram's right-side buttons (narrower column) and with real gaps between words.
- **Men no longer get a hair bun** by default (`hairStyle` defaults to a short crop for `male`).

## 2026-11-13: first 2D reel (Deep)

- Flat outlined cartoon style, character rig (`person`, `arm`, `face` with blink, breath and sway), rooms, props,
  word-by-word captions with gold keywords, label pills, titles, speech bubbles, follow card, reel cover.

## Next improvements (pick at least one per reel)

- **Walking / entering:** characters walk in and out (legs for full figures, or a glide with a step bob).
- **Head turns:** a three-quarter view (face features shifted, one ear) to turn towards another character.
- **More expressions:** laugh (eyes closed, big mouth), cry, angry, thinking (hand on chin), shock (jaw drop).
- **Cloth follow-through:** dupatta and pallu swing a little after a move.
- **Hands holding things:** a helper that keeps a prop in a hand while the arm moves (phone, bag, plate, card).
- **New sets:** street and market, kitchen, office, college, garba ground, auto-rickshaw, Anokhi Reet
  app screens drawn in the flat style.
- **New cast:** see `cast/CAST.md` ideas.
- **Shot variety:** close-up face shots, over-the-shoulder, top-down table, split screen helpers.
- **Optional music:** a quiet track under the voice (free, owner-approved), mixed by `render_reel.py`.
- **Faster renders:** render several frames in parallel pages.

## 2026-12-01 Bhaiya ki shaadi, mera budget sirf ₹3,000

- props: `walletSVG` + `walletMoth` (an empty wallet, a moth flies out), `budgetMeterSVG` + `budgetMeter` (a filling budget bar), `functionBG(kind)` (haldi yellow, mehendi green, sangeet purple, shaadi red backdrops).
- cast: Aman (5 looks), Aman's Papa `PAPA_A`, Bhaiya the groom `BHAIYA_G`.

## 2026-12-01 Photographer ne mera lehenga pehchaan liya

- engine: look option `cap: colour` (baseball cap).
- props: `dslrBackSVG` + `dslrShow` (a camera back whose screen flips through photos, with an "i / n" counter).
- cast: Pooja, `PHOTOG_CAP`, `BRIDES_T`, `TEAL_LEH`.

## 2026-12-01 Bhaiya ki girlfriend ne mera lehenga pehna tha

- props: `heartBurstSVG` + `heartBurst` (hearts pop out in a ring), `bookingHistoryScreen` (phone list of bookings, one row highlighted).
- cast: Sneha, Rohan, `KAVYA_G`, `MUMMY_S`, `PINK_LEH_S`.

## 2026-12-01 Mehendi artist ne poochha

- props: `mehendiSetBG` + `gaddiFrontSVG` (floor seating; draw the gaddi front after seated characters at y = FLOOR - 60), `mehendiCushionSVG`, `phoneGalleryScreen` (phone photo viewer; flip with `dslrShow`).
- cast: `KRUPA_M`, `SHABNAM`, `BRIDES_S`, `GREEN_SHARARA`.
- engine: a real sharara: pants `flare: true, knee: true` (fitted to the knee with a gota band, then wide flares, long kurti); props: `shararaHangerSVG` (teammate: the sharara looked like a lehenga).

## 2026-12-02 Chori ho gayi! Almari khaali!

- engine: look option `police: true` (peaked police cap with a gold badge, shoulder straps with stars, pocket flaps,
  name badge, brown belt); give the look a khaki top.
- props: `emptyAlmirahInside(id, n)` + `swingHangers(id, t, n, a)` (an almari with only bare hangers, swinging).
- cast: `INSPECTOR` (Inspector Patel), `ISHITA_P` (purple suit), `PAPA_W` (the cast's Papa in a white kurta-pajama).
- picked from "Next improvements": walking in (a slide with a step bob for the inspector and Ishita) and a laugh
  (grin + closed eyes + bounce, the `LAUGH()` helper in the reel).

## 2026-12-02 Shaadi ke din dulha gayab!

- sets: `hotelCorridorBG` (one-point perspective corridor), `parkingLotBG` (night basement parking) + `carSVG`,
  `streetBG` (shop fronts, footpath, road).
- props: `tearSVG` (a torn-cloth rip with threads, for a shoulder).
- engine: look option `tilak: true` (a pandit's tilak).
- cast: `AAKASH` (`.kurta` / `.cream` / `.royal`), `CHACHA`, `PANDIT`, `SASUR`.
- picked from "Next improvements": new sets (street) and walking/running across a scene (`RUN()` arm swing + bob in
  the reel).

## 2026-12-02 Ek hi gali, do pareshaaniyan

- engine/props: `splitPanel(side, id, inner)` + `splitX(side)` + `splitLineSVG(id)`: a left/right split screen where
  each half is drawn in full-frame coordinates and clipped; `${id}-dim` dims the inactive half; scale the line away to
  merge into one frame.
- props: `flySVG` + `flyBuzz(el, t, cx, cy)` (a buzzing fly for an empty shop).
- cast: `HARESH_BETA` (Hareshbhai's son).
- picked from "Next improvements": shot variety (split screen helper) and walking (Pooja trudging, walking in).

## 2026-12-02 Quiz time!

- sets: `quizStageBG` + `quizBeams` (a generic TV quiz set: blue-purple light beams, back screen, round floor).
- props: `quizOptionSVG` + `quizOptionState` (A/B/C/D answer boxes: off / on / lock / right / dim), `hotSeatSVG`
  (draw after a bust to seat it), `confettiSVG` + `confettiFall`.
- cast: `RAVI` (quiz host), `MEERA_Q` (home / mehendi / sangeet / shaadi), `PRAKASH_S` (Prakashbhai standing).
- reused: `splitPanel` for the phone-a-friend call and the result.

## 2026-12-03 Kabhi toh pehnungi…

- props: `dustSpecksSVG` + `dustFloat` (soft dust floating around something unused for years).
- cast: `RINKAL`, `RINKAL_PATI`, `BRIDE_O`, `ORANGE_LEH` (the orange lehenga colours).
- reel pattern: one `excuse(n, year, from, to, label)` helper builds the repeated "year after year" beats (calendar
  page, invite, lift the outfit out and put it back) so each year is one line.

## 2026-12-08: Photographer chauthi baar (repost)

- props: `archStageBG(id, o)` takes colour options: `arch`, `flowers: [c1, c2]`, `carpet`, `floor`, and `lights: y`
  (two strings of fairy lights instead of the marigold toran). Defaults unchanged.
- reel pattern: a repost recolours cast looks inside the reel's scenes.js with `dress(POOJA_BASE, {...})` /
  `Object.assign({}, PHOTOG_CAP, {...})`, so the shared cast stays as approved.

## 2026-12-08: Mummy kharcha mat karo

- engine: face option `tear: 0..1` (lib.js): a tear wells under the left eye (0-0.3), then rolls down the cheek.
- props: `steelTrunkSVG(id, w)` + `trunkOpen(id, k)`, `sareeMannequinSVG(c, d, b, pallu, sc)`, `curtainPairSVG(id, col)` +
  `curtainOpen(id, k)`.
- cast: `RIDDHI_M`, `MUMMY_RD.cotton / .maroon`, `MAROON_SAREE`, `BHAI_RD`.
- reel pattern: a silent beat is a few seconds of silence spliced into the voice (ffmpeg) plus a scene with `noCap: true`.

## 2026-12-08: Dost ki shaadi, 1 kurta

- props: `chairClothesSVG(x, y, sc)`, `crumpledKurtaSVG(c, d)`, `chandelierSVG(x, y, sc)`, `receptionBG(id)` (deep blue hall,
  chandelier, fairy lights).
- cast: `YASH_R.home / haldi / indo / sherwani / jodhpuri`, `HARSH_Y`, `DEV_Y` (.home / .party), `ROHIT_D`, `PIHU`, `GIRL_10`.
- reel pattern: four quick venue shots as four short scenes made in one `SHOTS.forEach`, with a fast 0.12 s fade.

## 2026-12-10: Biwi boli sherwani bech do

- props: `versusBoardSVG(id, left, right, w)` + `versusSet(id, side, text)`: a blue-vs-pink "VS" scoreboard for couple
  or family competitions; `shopBagSVG(col, label, sc)`: coloured shopping bags with an emoji.
- props: `listScreen(id, look, title)` draws a sherwani with `look.sherwani: true`; `rentalsScreen(..., o)` takes `o.tag`.
- cast: `AMAN_S.home / .groom`, `PRIYA_S`, `MUMMY_SH`, `SETH_SB`, `GROOMS_SB`.

## 2026-12-10: Best friend, album cover

- props: `laptopFrontSVG(id, inner, sc)` + `albumLayoutScreen(id, photos, cover)`: a laptop facing us with a photo-album
  editor (empty COVER PHOTO slot, thumbs, cursor `-cur`, chosen photo `-cov`, tick `-tick`).
- props: `countdownRingSVG(id, r)` + `countdownRing(id, t, t0, n)`: a 3-2-1 ring for a silent "comment now" beat.
- props: `boutiqueBG(id, sign)`: a designer boutique (gold script sign, glass shelves, two mannequins).
- cast: `ANJALI_B.home / .lilac`, `SNEHA_B.home / .gold`, `BOUTIQUE_DIDI`, `DULHAN_BF`.

## 2026-12-10: Mehendi wali teesri baar

- props: `mehendiDrapesBG(id)`: a mehendi function under yellow-orange fabric drapes (swags, side curtains, marigold
  strings, floor cushions).
- props: `mehendiHandSVG(skin, sc, o)`: an open palm with a mehendi design (o.ink, o.plain, o.bangles);
  `mehendiHandPhoto(look, bg, skin, ink, hx, hr)`: a 400x300 photo of a mehendi hand in front of a lehenga border.
- cast: `KINJAL_M.green / .home`, `SONAL_M`, `GREEN_LEH_M`.

## 2026-12-10: Mameru 11 sarees

- props: `packedSareeSVG(sr, tag, sc, o)`: a folded saree still in clear shop packing (shine, shop sticker), with an
  optional hanging tag ("Masi ki 💛").
- props: `sareeRackSVG(id, sarees, w)`: a wooden stand with sarees draped over the rail (`${id}-s<i>`; hide one per booking).
- cast: `BHAVNA_M`, `JALPA_M`, `MASI_M`, `SAREES_M`.

## 2026-12-10: Aath shagun lifafe

- props: `shagunEnvelopeSVG(id, sc)` + `envelopeFill(id, k)`: a white shagun envelope that fills with plain notes and
  coins (no amounts on them) and pops a green tick when full.
- cast: `KOMAL_L` (sea-green kurti, open hair).

## 2026-12-11: Online lehenga aur jo aaya

- props: `deliveryBoxSVG(id, w)` + `boxOpen(id, k)`: a cardboard delivery box whose top flaps fold open.
- props: `cheapLehengaSVG(id)` + `cheapLehengaFlop(id, k)`: a thin, too-shiny online lehenga on a hanger that goes limp.
- props: `websiteCardSVG(id, w, h, inner)`: a browser window (no real site name) with a "Designer ✨" ribbon.
- cast: `TANVI_O.home / .leh`, `PRACHI_O`, `MODEL_O`.

## 2026-12-11: Tag abhi tak laga

- props: `taggedLehengaSVG(id, look, sc, text)` + `tagSwing(id, t)`: a lehenga on a hanger with a swinging shop tag
  ("NEW" and a barcode, never a price).
- props: `garmentBagSVG(c)`: a zipped garment bag on a hanger with the lehenga hem peeking out.
- cast: `SHRUTI_T`, `DIDI_T`, `RENTER_T`.

## 2026-12-11: Gujarati shaadi 7 outfits

- props: `marigoldBorderBG(id, col, col2)`: a bright flat colour framed all round by marigolds and leaves (fast cuts).
- props: `rentStackScreen(id, looks, labels)`: a phone screen with up to 7 small rental cards, each "Rent ✓".
- cast: `KRUPA_G` with seven function looks (Sagai, Mameru, Mandvo, Pithi, Garba, Lagan, Reception), `KRUPA_G_LEH`.

## 2026-12-11: Udhaar lehenga

- props: `lehengaFlawSVG(kind, sc)`: a stain, a missing latkan or open stitching drawn over a hanger lehenga.
- props: `reachArmSVG(skin, sleeve)`: a grabby arm reaching in from the edge of the frame.
- props: `bookingRowsScreen(id, look, title, rows)`: a phone booking screen whose rows tick one by one (no amounts).
- cast: `AESHA_U`, `RIDDHI_U`, `PADOSAN_U`, `NAVY_LEH_U`.

## 2026-12-11: Baraat matching sherwani

- props: `baraatRoadBG(id)`: a baraat road at night (bulb strings, lit buildings, red carpet).
- props: `dholSVG()`: a dhol drum on a strap.
- props: `sherwaniSizeScreen(id, c, sizes)`: a phone screen with Men / colour chips and a sherwani card per size.
- cast: `AMAN_B`, `BARAAT_SQUAD` (five friends with home and peach-sherwani looks and a height factor), `PEACH_SH_B`.

## 2026-12-11: Sherwani ab kab pehnunga

- props: `monthPagesSVG(id, pages)` / `monthPages(id, n, t, times)`: month calendar pages that tear away to the next
  month, each with booking ticks that pop in one by one.
- cast: `NIKHIL_S` (white vest, light pyjama), `POOJA_S` (yellow kurti, open hair), `IVORY_SH_K` (ivory-gold sherwani).

## 2026-12-11: Ek shaadi teen rishte

- props: `ringPhoneSVG(id, sc)` / `ringPhone(id, t, t0, dur)`: a ringing mobile that pops in, shakes with ring arcs.
- cast: `HETVI_R`, `MUMMY_R`, `AUNTIES_R`, `YELLOW_LEH_R`.

## 2026-12-11: Saas ki 40 sarees

- props: `jhoolaSVG` / `jhoolaSway` (wooden swing that carries a bust), `foldedSilkSVG` (folded silk saree),
  `sareeRowsScreen` (app screen of saree rows with Rent par / Booked badges).
- cast: `DISHA_K`, `KOKILA_K`, `KOKILA_KB`, `SILKS_K`.

## 2026-12-11: Buffet kurta fit nahi

- props: `buffetCounterSVG` (wedding buffet counter), `kurtaButtonSVG` / `buttonFly` (a popping, flying button);
  `sherwaniSizeScreen` gained `o.filters` / `o.banner`.
- cast: `ROHAN_F`, `KUNAL_F`, `NAVY_IW_F`.

## 2026-12-11: Lehenge ki EMI

- props: `smsCardSVG` (generic EMI / booking message banner), `dustSVG` (dust and cobweb).
- cast: `NIRALI_E`, `WINE_LEH_E`.

## 2026-12-11: Mummy ki 7 sarees, Papa ka BP

- props: `bpMachineSVG` / `bpSet` / `bpShake` (BP monitor with colour-coded reading); `rentStackScreen` saree cards
  (`saree: true`).
- cast: `HANSA_B`, `RAMESH_B`, `NISHA_B`, `SAMDHAN_B`, `SAREES_B`.

## 2026-12-11: Watchman teesri baar

- props: `partyGateBG` (party plot gate at night), `gateRegisterSVG` / `gateRegisterMark` (entry register with
  highlighted rows).
- cast: `AVNI_W`, `MOHAN_W`.

## 2026-12-11: Lehenga bechne gayi

- props: `secondHandShopBG`, `shopCounterFrontSVG`, `compareCardSVG` (two-column ❌ vs ✅ card).
- engine: `checks` look option (checked shirt).
- cast: `AVNI_W.red`, `RED_GOTA_P`, `PRAVIN_P`, `KRUPA_LB`.

## 2026-12-14: Canada cousin 23 kg

- props: `airportBG` (arrivals / departures), `suitcaseSVG` (lid opens on its contents), `luggageScaleSVG` + `scaleSet`.
- cast: `MAHI_N` (NRI cousin, hoodie + six function looks), `DHWANI_N` (green kurti).

## 2026-12-14: Husband gift rent pe

- props: `balloonBunchSVG`, `anniversaryBannerSVG`, `watchSVG`.
- cast: `PAYAL_A` (lilac kurti / rose-gold lehenga), `ROSEGOLD_A`, `VIVEK_A` (blue shirt).

## 2026-12-14: Guess the lehenga

- props: `slotTagSVG` + `slotTagSet` (slot-machine price tag, items can be text or emoji).
- engine: `tikka` look option (maang tikka).
- cast: `DIYA_G`, `BLUSH_G`, `MAUSI_G`, `CHACHI_G`, `NEEL_G`.

## 2026-12-14: Beti ki shaadi ke liye

- props: `plasticCoverSVG`, `futureCardSVG` ("2051" card).
- engine: `puff` (puffed sleeves) and `specsUp` (glasses on the head) look options.
- cast: `SNEHA_M` (peach kurti / mint lehenga / 1998 orange lehenga), `MUMMY_M` (+ `.down`), `MINT_M`, `ORANGE98_M`.

## 2026-12-14: Pre-wedding 4 looks

- props: `shootLocationBG` (fort, lake, field, cafe).
- cast: `JANVI_P` (gown, pastel lehenga, black Indo-western, yellow saree), `RAJ_P` (suit, kurta, bandhgala, sherwani), `PW_LOOKS`.

## 2026-12-14: Har second ek truck

- props: `garbageTruckSVG`, `clothesPileSVG`, `landfillBG` + `smokeRise`, `stopwatchSVG`, `factCardSVG`, `dustbinSVG`, `shareIconSVG`.
- grey-to-colour turn with a CSS saturate filter on a scene group.
- cast: `ANAYA_T`, `TRUCK_GIRLS`, `TRUCK_RED`.

## 2026-12-16: Phone memories same lehenga

- props: `memoryCardSVG` (generic Memories photo card), `nightOverlaySVG` (night veil with phone glow).
- cast: `KINJAL_PM` (pyjamas / magenta lehenga / emerald-gold lehenga), `PIHU_PM`, `MAG_PM`, `EM_PM`.

## 2026-12-16: Baby ka 1st birthday

- props: `babySVG` + `babyMood` (first baby in the cast), `birthdayCakeSVG`, `birthdayRoomBG`.
- cast: `KRISHA_B`, `ANARKALI_B`, `AMIT_B`.

## 2026-12-17: Shaadi mein crush

- props: `collegeCorridorBG`, `tagPillSVG`.
- cast: `AVNI_C` (oversized tee / dusty-rose lehenga), `ROSE_C`, `POOJA_C`, `AARAV_C` (denim shirt / ivory sherwani).

## 2026-12-17: Ghar se door, PG

- props: `pgRoomBG`, `kitchenBG`, `videoCallSVG` (full-body caller inside a call card), `mapLineSVG`, `kurtaHangerSVG`, `jeansFoldSVG`.
- cast: `RIDDHI_P`, `TEAL_P`, `TANVI_P`, `SHRUTI_P`, `MUMMY_P`.

## 2026-12-17: Bridesmaid indradhanush

- props: `rainbowGlowSVG`, `hangSignSVG`.
- cast: `PIHU_B` (four theme looks incl. a gown and a sharara), `BM_THEMES`, `BM_FRIENDS` + `bmDress()` for matching squads.

## 2026-12-17: Dukaan online kyun

- props: `shopFrontSVG`, `shopListScreen`.
- cast: `RAKESH_S`, `DISHA_S`, `SHOP_WALKINS`.

## 2026-12-17: Husband jasoos lehenga

- props: `roomDoorSVG` (half-open door to peek through).
- cast: `NISHA_J`, `BRIDAL_J`, `KARAN_J` (own face, quiff + moustache), `SAAS_J` (+ `.up`).

## 2026-12-17: Office party best dressed

- props: `trophySVG`, `micSVG`, `officePartyBG`, `mailWindowSVG`.
- cast: `RIYA_O`, `SHWETA_O`, `MEHTA_O`, `OFFICE_MATES`.

## 2026-12-17: Colleague shaadi sharara

- props: `namedInviteSVG` (wedding card with the couple's names).
- cast: `RIYA_S`, `SHWETA_S`, `HEAVY_S`, `KUNAL_S`, `PRIYA_OS`, `MEHTA_S`, `AMIT_S`.

## 2026-12-18: Doosri almari

- props: `deliveryTruckSVG`, `catalogueSVG`.
- cast: `POOJA_A`, `AMIT_A`.

## 2026-12-18: Dadi ka gharchola

- props: `sepiaPhotoSVG` (old sepia photo of any scene).
- cast: `HETAL_G`, `DADI_G` (+ `.young`), `DADAJI_G`, `RELATIVES_G`, `GHARCHOLA`.

## 2026-12-18: Dadi laal saree

- props: `walkingStickSVG`, `personChatScreen` (one-to-one chat with a sent photo and a reply).
- cast: `HETAL_L`, `DADI_L_YOUNG`, `SILK_RED`.

## 2026-12-18: Packers teen dabbe

- props: `movingBoxSVG` (labelled moving box), `tapeRollSVG`.
- cast: `NIDHI_P`, `SONU_P` (packer).

## 2026-12-18: Mummy ko laga bech rahi

- props: `cashFanSVG` (plain notes, no amount), `ladleSVG`, `chipsPacketSVG`.
- cast: `KRUPA_MB`, `MUMMY_MB`, `PAPA_MB`, `HARSH_MB`, `RENTERS_MB`, `BLUE_LEH_MB`.
- fix: `roomDoorSVG(x, part)` (Husband jasoos) renamed `peekDoorSVG`; it had overridden the older `roomDoorSVG(id, x, y)` door.

## 2026-12-19: Mummy kitty queen

- props: `queenSashSVG(text)` (a "Kitty Queen" sash for a standing figure), `samosaPlateSVG()`.
- cast: `KRISHA_K`, `JYOTSNA_K` (.cotton / .royal), `SHARDA_K`, `MEENA_K`.

## 2026-12-19: 15 kurte

- props: `boysRoomBG`, `beanBagSVG`, `kurtaRowSVG`; `listScreen` takes `look.kurta: true` (men's kurta on the listing card).
- cast: `NIKHIL_KU`, `HARSH_KU`, `DEV_KU` (.home / .kurta), `KU_KURTA`, `KURTA_RAINBOW`.

## 2026-12-19: Do behnein ek lehenga

- props: `dayPlanSVG` (one day's calendar page with event rows).
- cast: `ISHA_DB`, `RITU_DB`, `MUMMY_DB`, `RED_LEH_DB`, `PEACH_LEH_DB`.
- fix (lib): unknown mouth names fall back to `flat` (they used to draw no mouth); new `grit` mouth. Valid mouths: smile, smirk, big, grin, o, flat, sad, worry, talk, shy, shock, norm, grit.

## 2026-12-19: Insta no repeat

- props: `ringLightSVG` (creator ring light with phone), `outfitGridSVG` (photo-app grid of outfit tiles with RETIRED stamps).
- cast: `TANYA_IR` (.home / .teal), `MAHI_IR`, `RIYA_IR`, `TEAL_LEH_IR`.

## 2026-12-19: Roka sherwani

- props: `oldBlazerSVG`, `mothSVG`, `rokaTableSVG` (roka table with mithai, coconut, thali).
- `arPickScreen` / `listScreen` cards draw a sherwani or kurta when the look has `sherwani: true` / `kurta: true`.
- cast: `YASH_RS` (.home / .sherwani), `PARTH_RS`, `RAMESH_RS`, `KHUSHI_RS`, `NAVY_SHER_RS`.

## 2026-12-20: Husband shopping bags

- props: `statementScreen` (credit card statement phone screen, no bank name), `returnsScreen` (own outfits with "Rent ✓" / "Wapas aaya ✓"), `bagPileSVG`.
- cast: `POOJA_HB` (.home / .wine), `KARAN_HB`, `RENTERS_HB`, `RENTER_WINE_HB`, lehenga looks `WINE_LEH_HB`, `PEACH_LEH_HB`, `EMERALD_LEH_HB`.

## 2026-12-20: Mummy ka lehenga shaadi mein

- props: `voiceNoteSVG` + `voiceNotePlay` (chat voice-note bubble with moving wave bars and play head).
- cast: `HETAL_ML` (.home / .suit), `MUMMY_ML`, `MUMMY_ML_BRIDE`, `RIYA_ML`, `AUNTIES_ML`, `VINTAGE_LEH_ML`.
- Note: `brows` must be one of the real shapes (e.g. up, worry, angry); an unknown name like 'flat' stops the scene drawing.

## 2026-12-20: Padosan aunty roz shaadi

- props: `societyCorridorBG` (two flat doors with nameplates and torans, window, shoe rack, plant); `returnsScreen` draws sherwani / kurta cards.
- cast: `KRISHA_PA`, `KOKILA_PA`, `RENTERS_PA`, `SHER_PA`.
- Note: when a character walks inside a moving group, add the group's x to `atHand` (toScene ignores the parent offset), or held props stay behind.

## 2026-12-20: Family matching haldi

- props: `haldiSplashSVG`, `matchingRailSVG` (matching kurtas on an almari rail), `outfitSetScreen` (n same outfits as tiles under one title).
- cast: `FAMILY_FM` (8 in matching haldi outfits), `MEERA_FM`, `PAPA_FM`, `MUMMY_FM`, `RENT_FAM_FM`, `HALDI_KURTA_FM`.

## 2026-12-21: Boss ki beti, mera lehenga

- engine: look option `lanyard` (office ID card on a lanyard).
- cast: `NIDHI_BB`, `DESAI_BB`, `RIYA_BB`, `GUESTS_BB`, `PEACH_GOTA_BB` / `PEACH_GOTA_DRESS_BB` (one lehenga for hangers, app cards and wearing, so it reads as the same outfit everywhere).

## 2026-12-21: Didi ne naukri chhod di

- engine: pants option `shorts` (knee-length shorts with bare shins).
- props: `tripodPhoneSVG`, `sareeHangerSVG`, `chipsPacketSVG` / `chipSVG`, `laptopCallSVG`; `returnsScreen` draws saree cards (`saree: true`).
- cast: `RIYA_DN`, `HARSH_DN`, `MUMMY_DN`, `PAPA_DN`.

## 2026-12-21: Almari bhari, kuch nahi

- props: `mirrorSVG` (standing mirror), `rentTrialScreen` (rent one outfit + next-day trial chips).
- cast: `KRISHA_AK`, `PIHU_AK`, `LILAC_LEH_AK`, `KUCH_NAHI_AK`; Mummy reuses `MUMMY_DN`.

## 2026-12-21: Shaadi wala lehenga, ek hi sawaal

- props: `bigQuestionSVG` (giant question mark).
- cast: `NISHA_SW`, `SAAS_SW`, `MAUSI_SW`, `CHACHI_SW`, `KARAN_SW`, `BRIDES_SW`, `RED_BRIDAL_SW` / `RED_BRIDAL_DRESS_SW`.
- Note: a reel-level `const` must not reuse a cast name (e.g. `NS`); scenes.js and cast.js share one scope.

## 2026-12-21: Mummy vs meri pasand

- props: `indoWesternHangerSVG`, `scoreboardSVG`, `filterRentScreen`.
- cast: `PIHU_MP`, `PEACH_LEH_MP`, `HEAVY_RED_MP`, `IW_MP`, `MUMMY_HEAVY_MP`; Mummy reuses `MUMMY_DN`.

## 2026-12-21: Saas ko laga maayke

- props: `curtainPanelSVG`, `bagRevealSVG`.
- cast: `KARAN_SM`, `PRIYA_SM`, `RENT_GIRLS_SM`, `NISHA_LEH_SM`; reuses `NISHA_SW`, `SAAS_SW`.

## 2026-12-21: Mummy ko laga lottery

- props: `voiceAlertSVG`, `skyWindowSVG`, `popcornSVG`.
- cast: `KINJAL_LT`, `MUMMY_LT`, `BHAI_LT`, `WINE_LT`, `MUSTARD_LT`; reuses `PAPA_DN`.

## 2026-12-21: Mehendi 6 kilo lehenga

- props: `lehengaPoolSVG` (sitting on the floor in a lehenga, full body), `fallingDupattaSVG`, `kiloWeightSVG`.
- cast: `ANKITA_MK`, `RIYA_MK`, `DIDI_MK`, `COUSINS_MK`, `HEAVY_MK`, `ANAR_MK`; reuses `MUMMY_DN`.

## 2026-12-21: Rich vs wealthy bride

- props (comparison-reel kit): `infoPanelSVG`, `panelIconSVG`, `panelPillSVG`, `upiPillSVG`, `necklaceIconSVG`, `goldBarSVG`, `nameCardSVG`, `panelledRoomBG`, `loveseatSVG`.
- cast: `PAYAL_RW`, `HETAL_RW`, `SIX_LEH_RW`.
- Caption key words can be recoloured per reel with a `<style>` in a scene's html (red in this reel).

## 2026-12-22: Naani shaadi pakki

- props: `breakingNewsSVG`, `travelBagSVG`.
- cast: `TANVI_NS`, `NAANI_NS`, `CALLERS_NS`, `FRIENDS_NS`, `LEHS_NS`; reuses `MUMMY_LT`.

## 2026-12-22: Office se reception

- props: `routeMapSVG` + `routeCar`, `nearbyRentScreen`.
- cast: `MEERA_OR`, `DISHA_OR`, `FRIENDS_OR`, `WINE_OR`, `EMERG_OR`; reuses `MUMMY_LT`.

## 2026-12-22: Custom lehenga, 4 ghante

- props: `tailorShopBG`, `sewingTableSVG`, `lehengaSketchSVG`, `fittingCardSVG`.
- cast: `KRUPA_CL` (with three fitting stages), `RENTERS_CL`, `LEH_CL`; reuses `DARZI_V`, `MUMMY_DN`.

## 2026-12-23: Teacher ne meri saree

- props: `schoolCorridorBG`, `homeworkCopySVG`.
- cast: `KOMAL_TC`, `SHARMA_TC`, `DIDI_TC`, `BLUE_TC`; reuses `MUMMY_LT`.
- **Fix (`stand()` in sets.js):** every person now sits in a `<id>w` group; move them with `tf($(id + 'w'), dx, dy)`.
  Five earlier reels used this without a wrapper, so the move silently didn't happen in their videos: Didi ne naukri
  (s10), Mehendi 6 kilo lehenga (being pulled up, standing up), Saas ko laga maayke (girls and Priya walking in), Shaadi
  wala lehenga sawaal (s10), Naani shaadi pakki (Naani arriving). Rendering them again fixes it.

## 2026-12-23: Reception gown in sasural

- props: `gownHangerSVG`, `gownTrailSVG`, `kathaSetSVG`; `listScreen` takes `look.gown: true`.
- cast: `NIDHI_RG`, `SAAS_RG`, `DADI_RG`, `MAUSI_RG`, `BRIDES_RG`, `GOWN_RG`.

## 2026-12-23: College batch shaadi

- props: `canteenBG`, `photoCornersSVG`; `filterRentScreen` takes `look.iw: true`.
- cast: `PRIYA_CB`, `RIYA_CB`, `KUNAL_CB`, `SNEHA_CB`, `AVNI_CB`, `EMERALD_IW_CB`, `RIYA_LEHS_CB`.
- Splitting a caption row by hand: edit `CHUNKS`, run `tools/caption_timing.py` again, then set `STARTS`. (In Rich vs
  wealthy bride the row was split without this, so the word highlight runs one line late from 44 s in its video;
  fixed in its video 2.)

## 2026-12-23: Pehli naukri, pehla invite

- props: `balanceScreen`; `filterRentScreen` takes `look.sharara: true`.
- cast: `ISHA_PN`, `POOJA_PN`, `SHREYA_PN`, `SENIORS_PN`, `PEACH_SH_PN`, `FAREWELL_PN`; reuses `MUMMY_LT`.

## 2026-12-24: Papa ki online kamaai

- props: `bandhgalaHangerSVG`, `societyGateBG`, `photoFailSVG`; `returnsScreen` takes `look.bandh: true`.
- cast: `HETAL_PK`, `PAPA_PK`, `NEIGH_PK`, `UNCLES_PK`, `BANDH_PK`.

## 2026-12-31: Same colour clash

- props: `wornPhotoSVG` (photo print of a person wearing an outfit), `socialStoryScreen` (generic story, no logo), `clothesRailSVG`.
- cast: `MANSI_SC`, `TANYA_SC`, `MUMMY_SC`, `LEH_SC`.

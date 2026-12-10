# The Anokhi Reet cast

Reusable characters for 2D reels. Code: [`cast.js`](cast.js). Picture: [`cast-sheet.png`](cast-sheet.png)
(re-make it with `PY tools/render_reel.py animation/cast/sheet --at 0.5 --out animation/cast/cast-sheet.png`).

Reuse a character when the story fits: a recurring cast makes the channel feel like a show. Put them in a new
situation, usually in a new outfit (`dress(LOOK, {...})`), and write their acting fresh for each reel. New
characters are added here after their first reel (add them to `cast.js`, to the sheet's `scenes.js`, and below).

| Name in code | Who | Look | Appeared in |
|---|---|---|---|
| `HETAL.home` / `.lehenga` / `.pink` / `.emerald` | **Hetal ben**, Surat, 40s. Warm, a little proud, learns fast; our lead. | Bun with gajra on special days, bindi + sindoor, teal saree at home, maroon-gold lehenga, pink and emerald looks | Hetal's lehenga (2026-11-13) |
| `MAUSI` | **Mausi**, 60s. Notices everything and says it out loud. | Grey bun, round glasses, green saree | Hetal's lehenga |
| `BRIDE` | A bride, 20s. | Red lehenga, peach dupatta, gajra | Hetal's lehenga |
| `GUEST_M` | **Uncle**, wedding guest, buffet lover. | Short hair, moustache, mustard kurta | Hetal's lehenga |
| `GUEST_W1`, `GUEST_W2` | **Aunties**, wedding guests and crowd. | Long hair in purple / bun in orange saree | Hetal's lehenga |
| `PANKAJ` | **Pankaj bhai**, 40s, rental shop owner. Hardworking and hopeful; dreams of a busy season. | Short hair, moustache, indigo kurta with gold buttons | Season ka sapna (2026-11-17) |
| `CUSTOMER_W` | A young customer, 20s, who shows the outfit she wants on her phone. | Ponytail, pink kurti (add a skirt with `dress` for standing shots) | Season ka sapna |
| `AARTI.office` / `.home` / `.sangeet` | **Aarti**, 20s, young working woman, Ahmedabad. Gets last-minute invitations. | Long hair; blue office kurti, mint tee at home, yellow chaniya choli with pink dupatta at the sangeet | Last minute invitation (2026-11-17) |
| `DIMPLE.home` / `.sangeet` | **Dimple**, 20s, Aarti's best friend. Calm, always has a plan. | Short hair, round glasses, emerald top; pink lehenga at the sangeet | Last minute invitation |
| `HETALBEN` | **Hetalben**, 50s, friendly rental shop owner near Aarti's office, Ahmedabad (not Surat's Hetal ben). | Bun, sindoor, wine-red saree with gold pallu | Last minute invitation |
| `HEMABEN` | **Hemaben**, 40s, rental shop owner. Confident and practical; works out the numbers on a chalkboard and talks to camera. | Bun, round glasses, sindoor, marigold kurta with maroon dupatta, maroon skirt | Ek lehenge ka hisaab (2026-11-18) |
| `LAB_M`, `LAB_W` | **Researchers** for "a study found…" beats. | White coats, glasses | Hetal's lehenga |
| `KAVITA.shop` / `.night` / `.mall` | **Kavita**, 30s, owns a lehenga rental shop. Soft-hearted, said yes to every bargain until she learned. | Long braid, marigold kurta with red dupatta and red lehenga skirt at the shop; purple with glasses for late-night accounts; teal at the mall | Kavita aur Bargain (2026-11-17) |
| `MEENA.shop` / `.night` | **Meena**, 30s-40s, runs a lehenga rental shop in Ahmedabad. Hardworking; learns to put her stock online. | Bun, sindoor, emerald kurta with pink dupatta and pink lehenga skirt; marigold at night | Meena ki dukaan (2026-11-17), Sab pehle se pata hai, Meena Rentals walkthrough (2026-11-27), Reel wali shop (2026-12-10) |
| `PATI` | **Meena's husband**, 40s. Calm; asks the simple question that matters. | Short hair, blue shirt | Meena ki dukaan |
| `PAPA.shop` / `.young` / `.night` | **Papa**, 50s-60s, has run his rental shop since 1998. Proud, warm, trusts face to face. | Grey hair, moustache, cream kurta (black hair when young; glasses at night) | Papa aur beti (2026-11-17) |
| `BETI` | **Beti**, 20s, his daughter. Puts the shop online. | Ponytail, teal kurti, yellow dupatta | Papa aur beti |
| `DIDI` | **Anokhi Didi**, 30s, presenter who talks to camera ("Toh guys…"). Owner to confirm her name and look. | Long hair, maroon kurta, gold dupatta, necklace | Lehenga 2X (2026-11-18) |
| `NISHA` | **Nisha**, 30s, homemaker in Surat with 12 lehengas in her almirah; learns to rent them out. | Braid, sindoor, blue kurta, yellow dupatta, blue skirt | ₹2.5 lakh ki almari (2026-11-18) |
| `PRIYA.home` / `.lehenga` | **Priya**, 20s, buys a new lehenga for every wedding until she starts renting. | Long hair, rose kurti with yellow dupatta; maroon-gold lehenga | Lehenga almirah (2026-11-28) |
| `JIGNESH` | **Jigneshbhai**, 40s, small rental shop owner in Surat ("Jalaram Rental"). Patient, tired, then quietly proud. | Moustache, green-grey kurta | Dukaan ka secret (2026-11-28) |
| `COLLEGE_GIRL` | A college girl, 20s, who checks shops on her phone first. | Ponytail, blue kurti, cream skirt | Dukaan ka secret |
| `SHOWROOM_SETH` | The AC showroom owner across the road, 50s. | Glasses, dark blazer | Dukaan ka secret |
| `HARESH` | **Hareshbhai**, 50s, rental shop owner. Careful, a little doubtful; asks every question before he says yes. | Glasses, moustache, rust kurta (no pants: add with `dress()` for `stand()`) | Sawal bahut hain (2026-11-19), Ek hi gali (2026-12-02) |
| `NEHA` | **Neha**, 20s, friendly Anokhi Reet team member who answers shop owners' questions. | Ponytail, cream kurta, maroon dupatta | Sawal bahut hain |
| `KOMAL.purani` / `.smart` | **Komal**, 20s, shopping for a reception outfit; shown as two versions of herself (old way vs Anokhi Reet). | Long hair; marigold kurta with pink dupatta (Purani), pink kurta with necklace (Smart) | Dukaan-dukaan ki bhaag-daud (2026-11-19) |
| `REKHA` | **Rekhaben**, 40s, rental shop owner who priced everything cheap, then learned to set a fair rent. | Bun, sindoor, green saree with yellow pallu | Rent kam rakha (2026-11-19) |
| `JIGNA` | **Jignaben**, 40s, confident rental shop owner across the street. | Bun, sindoor, necklace, deep blue saree with gold pallu | Rent kam rakha |
| `BHAVESH` | **Bhaveshbhai**, 40s-50s, calm and clever rental shop owner; keeps one premium lehenga on purpose. | Moustache, plum kurta with gold embroidery | Mehenga lehenga (2026-11-19) |
| `CHINTU` | **Chintu**, late teens, Bhaveshbhai's quick, chatty helper. | Short hair, orange tee | Mehenga lehenga |
| `KAVYA` | **Kavya**, 25-30, cupboard full but "nothing to wear"; finds a new look on Anokhi Reet. | Long hair, lilac kurti (peach lehenga at the function) | Cupboard full (2026-11-20) |
| `MUMMY` | **Mummy**, 50s, Kavya's mother; says the famous line. | Greying bun, sindoor, orange saree | Cupboard full |
| `SHITAL` | **Shital**, late 20s, young rental shop owner; learns that fewer, better options sell. | Braid, teal kurti, coral dupatta | 3 options (2026-11-20) |
| `KHUSHI` | **Khushi**, 20s, a customer who can't decide when shown too much. | Ponytail, yellow top, pink dupatta | 3 options |
| `MEENABEN` | **Meenaben**, 40s, busy rental shop owner; stops sending 30 photos and sends one shop link. | Bun with gajra, plum kurta, marigold dupatta, sindoor | Ek link, poori dukaan (2026-11-23) |
| `MAHESH` | **Maheshbhai**, 40s-50s, rental shop owner, not online; customers find him only by his board. | Teal kurta, glasses, moustache | Do dukaan, do kahaniyan (2026-11-23) |
| `KIRAN` | **Kiranben**, 30s-40s, rental shop owner next door, on Anokhi Reet; calm and smiling. | Braid, marigold kurti, red dupatta, maroon skirt | Do dukaan, do kahaniyan |
| `dress(PAPA.shop, {…})` | **Kavya's Papa** (Shaadi season): the cast's Papa in a white kurta-pajama with glasses. | White kurta-pajama, glasses | Shaadi season 2026 (2026-11-23) |
| `ISHITA.wedding` / `.home` | **Ishita**, 20s, a wedding guest who rents a heavy maroon lehenga on a small budget. | Long hair; maroon lehenga with gold dupatta / blue top at home | Asli price (2026-11-24) |
| `RIDDHI` | **Riddhi**, 30s, a mother whose son outgrows every wedding outfit after one wear; lists them for rent from home. | Bun, rani-pink top, pink dupatta, sindoor | ₹6,000 ki sherwani (2026-11-24) |
| `KRUPA` | **Krupa**, 30s, another mother in the same city, panicking before a wedding next week. | Long hair, green top, yellow dupatta | ₹6,000 ki sherwani |
| `VIHAAN.tight` / `.home` | **Vihaan**, 5, Riddhi's son (the cast's first kid). | Outgrown cream sherwani (short sleeves and hem) / orange tee, blue pants | ₹6,000 ki sherwani |
| `KRUPA_BETA.vest` / `.sherwani` | **Krupa's son**, 4, jumps on the bed; looks like a little raja in Riddhi's sherwani. | White vest / cream sherwani with long sleeves | ₹6,000 ki sherwani |
| `RIYA` | **Riya**, 20s, a friendly presenter from the Anokhi Reet team who talks straight to the camera. | Long open hair, brand-maroon kurti, gold dupatta | Customer kahan hain? (2026-11-24) |
| `BINDIYA` | **Inspector Bindiya**, 30s, a playful crime-show detective who "investigates" shopping habits. | Beige trench coat, brown fedora, short hair | Shaadi season ka sabse bada scam (2026-11-24) |
| `JAY.maroon` / `.ivory` / `.bandhgala` / `.jodhpuri` / `.casual` / `.kurta` | **Jay**, 20s, wears a new (rented) sherwani to every wedding and rents out his own. | Four sherwanis / blue tee and jeans / blue kurta (Jay bhai, 2026-11-28) | Har shaadi mein nayi sherwani (2026-11-24) |
| `HARSH` | **Harsh**, 20s, Jay's friend and the narrator. | Glasses, orange kurta | Har shaadi mein nayi sherwani |
| `MITESH` | **Mitesh**, 20s, Jay's broad, moustached friend who asks about money. | Green kurta | Har shaadi mein nayi sherwani |
| `PRACHI.morning` / `.lehenga` / `.home` | **Prachi**, 20s, the bride's sister; her darzi's "kal pakka" never comes, so she finds a nearby shop's outfit. | Towel on her hair / peach lehenga / purple kurti | Darzi ne kaha: "Kal pakka!" (2026-11-24) |
| `RAMESH` | **Rameshbhai**, 50s, a warm, always-smiling darzi who always says "kal pakka". | Glasses, moustache, white kurta, measuring tape round his neck | Darzi ne kaha: "Kal pakka!" |
| `JHALAK.prep` / `.bride` | **Jhalak**, 20s, a bride who quietly books her friend's outfits on rent so nobody is left out. | Pink kurti with gajra / red bridal lehenga | Dulhan ka dress code (2026-11-26) |
| `MAYA.home` / `.haldi` / `.mehendi` / `.sangeet` / `.shaadi` | **Maya**, 20s, the quiet bridesmaid who shines at every function. | Braid; old grey suit / yellow, emerald, purple, rose-pink | Dulhan ka dress code |
| `BRIDESMAIDS[0..5]` | **Hetvi, Palak, Saloni, Vrunda, Meera, Disha**, the bride's squad. | Pink lehengas (the dress code) | Dulhan ka dress code |
| `AARAV` | **Aarav**, late 20s, a groom whose squad wears rented sherwanis; his own gets booked before the wedding ends. | Cream-gold sherwani, red safa | Dulhe ke 7 dost (2026-11-26) |
| `GROOM_SQUAD[0..6]` | **Kunal, Meet, Dhruv, Yash, Neel, Rohan, Parth**, Aarav's friends. | Maroon, ivory, navy, black, emerald, mustard, wine sherwanis | Dulhe ke 7 dost |
| `MAMAJI` / `FUAJI` | **Mama ji** and **Fua ji**, the uncles who do the maths (and want to list their own sherwanis). | Rust kurta, glasses / blue kurta | Dulhe ke 7 dost |
| `ISHANI.pastel` / `.mint` / `.gown` / `.saree` / `.home` | **Ishani**, 20s, the stylish cousin who goes viral at every wedding (all rented). | Maroon lehenga, olive-and-pink sharara, white-and-pink gown, teal saree / pink top | Cousin har shaadi ki photo mein viral (2026-11-26) |
| `NIDHI` | **Nidhi**, 20s, Ishani's cousin and the narrator. | Ponytail, glasses, blue kurti | Cousin… viral |
| `BADI_MUMMY` | **Badi Mummy**, 50s, the aunt who's sure it's all sponsored (and wants her saree listed). | Grey bun, glasses, plum saree | Cousin… viral |
| `KINJAL.home` / `.yellow` / `.purple` / `.red` | **Kinjal**, late 20s, a modern young wife who rents a new outfit for every function. | Long open hair, hoops, mangalsutra, coral kurti with jeans / yellow lehenga, purple saree, red sharara | Pati-patni dono ka ek secret (2026-11-27) |
| `NIRAV.home` / `.sherwani` | **Nirav**, around 30, her husband who rents out his wedding sherwani. | Trimmed beard, styled hair, blue collared shirt with chinos / cream-gold sherwani | Pati-patni dono ka ek secret |
| `KABIR.maroon` / `.blue` / `.home` | **Kabir**, mid 20s, "Repeat wala ladka" who wore one sherwani to three weddings, then rented a new look. | Styled hair; maroon sherwani / royal blue sherwani / green shirt with jeans | Repeat wala ladka (2026-11-27) |
| `KABIR_DOST[0..2]` | **Sahil, Manav, Jigar**, Kabir's teasing friends. | Orange, green, purple kurtas (moustache, glasses, beard) | Repeat wala ladka |
| `TANVI` | **Tanvi**, 20s, Kabir's crush. | Long hair, pink suit with a light-pink dupatta | Repeat wala ladka |
| `PHOTOGRAPHER` | A wedding photographer. | Black fedora, black clothes, a camera | Repeat wala ladka |
| `SHREYA` | **Shreya**, late 20s, the beti who lists her wedding lehenga for rent instead of selling it. | Ponytail, pink suit with a light-pink dupatta | Beta, inki bhi photo achhi kheechna (2026-11-28) |
| `SUDHA` | **Sudha (Mummy)**, 50s, wanted to sell the lehenga; now lists her own fifteen sarees. | Bun, orange saree with a red border | Beta, inki bhi photo achhi kheechna |
| `IRA` | **Ira**, late 20s, counted her almari (outfits worn once) and listed them all for rent. | Long hair, purple suit | Almari itni khaali kyun lag rahi hai? (2026-11-29) |
| `IRA_MUMMY` | **Ira's Mummy**, 50s, surprised by the empty almari, then proud. | Bun, glasses, green suit | Almari itni khaali |
| `NEHA_L.suit` / `.lehenga` | **Neha** (not the team member), late 20s, finds a girl at a wedding in her own lehenga, rented from her. | Long hair; blue suit / pink lehenga | Aapko mera lehenga pasand aaya? (2026-11-29) |
| `PINK_GIRL` | The girl who rented Neha's pink lehenga. | Bun, pink lehenga | Aapko mera lehenga pasand aaya? |
| `DULHA_D` | **The groom** who narrates "Dulha main tha…"; his ₹60,000 sherwani now goes out on rent. | Cream sherwani, red safa, moustache | Dulha main tha (2026-11-29) |
| `KARAN.home` / `.blue` | **Karan**, his younger brother, who rented a royal blue sherwani the night before. | Styled hair; orange tee / royal blue sherwani | Dulha main tha |
| `DEV.home` / `.traditional` / `.suit` / `.indo` / `.kurta` | **Dev**, late 20s, engaged; asks "shoot ke baad kab pehnenge?". | Quiff, beard; blue shirt / cream sherwani, black suit, green bandhgala, yellow kurta | 2 ghante ka shoot (2026-11-30) |
| `ANJALI.home` / `.traditional` / `.gown` / `.indo` / `.saree` | **Anjali**, late 20s, engaged; plans 4 shoot looks. | Long hair; coral kurti / red lehenga, lilac gown, yellow-and-green Indo-western, pink saree | 2 ghante ka shoot |
| `MEHUL.kurta` / `.bandhgala` | **Mehul**, mid 20s, "Photo se gayab ladka", always hidden in group photos, then the album cover. | Quiff, glasses; beige kurta / mustard bandhgala | Photo se gayab ladka (2026-11-30) |
| `TALL_MAMA` | **Tall Mama ji**, who blocks Mehul in every photo. | Grey hair, glasses, moustache, wine kurta | Photo se gayab ladka |
| `ISHITA_B.home` / `.mehendi` / `.haldi` / `.sangeet` / `.shaadi` / `.reception` / `.pagphera` / `.puja` | **Ishita** (not `ISHITA`), the bride's sister with a new rented look for each of 7 functions. | Ponytail; blue tee / green sharara, yellow suit, purple lehenga, red lehenga, silver gown, pink saree, orange suit | Dulhan ki behen ka 7-din ka schedule (2026-11-30) |
| `MANSI.pink` / `.lavender` / `.home` | **Mansi**, 20s, in the same pink lehenga in every friend's story, then a rented lavender one. | Long hair; pink lehenga / lavender lehenga / yellow top | Har story mein wahi outfit (2026-11-30) |
| `DIYA.mehendi` / `.sangeet` / `.shaadi` / `.home` | **Diya**, 20s, Mansi's friend with a new rented look at every wedding. | Bun; green sharara, silver sequin gown, maroon lehenga / teal top | Har story mein wahi outfit |
| `KUNAL.blazer` / `.indo` / `.home` | **Kunal**, late 20s, "Blazer Bhai", the same black blazer at every office function, then a rented royal blue Indo-western. | Quiff; black blazer / royal blue Indo-western / blue tee | Blazer bhai (2026-12-01) |
| `ROHIT.office` / `.blazer` | **Rohit**, late 20s, the colleague who teased him, then booked his blazer for an interview. | Glasses, moustache; yellow shirt / black blazer | Blazer bhai |
| `RIDDHI_C` + `COUSINS[0..8]` + `MATCH(look)` | **Riddhi** (not `RIDDHI`), the organiser cousin, and nine more cousins; `MATCH()` dresses anyone in the matching pink-gold set. | Everyday kurtis / matching pink-gold lehengas | Sangeet ka matching drama (2026-12-01) |
| `CHOREO` | The sangeet **choreographer**. | Quiff, black tee | Sangeet ka matching drama |
| `PRAKASH` | **Prakashbhai**, a rental shop owner whose season's biggest booking came from one family. | Grey hair, glasses, moustache, cream kurta | Sangeet ka matching drama |
| `RAMESH_SHOP` | **Rameshbhai** (not the tailor `RAMESH`), a rental-shop owner whose season crowd walked out. | Moustache, beige kurta | Season mein dukaan full (2026-12-01) |
| `KARTIK` | **Kartik**, his son, who listed the shop online. | Quiff, teal shirt, jeans | Season mein dukaan full |
| `SHOPPER_F` + `SHOPPERS[0..5]` | A customer who comes in ready to try, and a crowd of customers. | Pink top, jeans / everyday clothes | Season mein dukaan full |
| `INSPECTOR` | **Inspector Patel**, 40s-50s, a serious police inspector with a notebook; his own wife turns out to be a customer. | Khaki uniform with police cap (`police: true`), moustache | Chori ho gayi! (2026-12-02) |
| `ISHITA_P` | **Ishita** (not `ISHITA` / `ISHITA_B`), 20s, the calm daughter who put the family's lehenge on rent. | Ponytail, purple suit with lilac dupatta | Chori ho gayi! |
| `PAPA_W` | The cast's **Papa** in a white kurta-pajama. | Grey hair, moustache, white kurta-pajama | Chori ho gayi! |
| `AAKASH.kurta` / `.cream` / `.royal` | **Aakash**, late 20s, a groom whose tailor-made sherwani tore on the wedding morning; rented a royal one nearby. | Quiff; white kurta-pyjama / cream-gold sherwani / maroon sherwani with red safa | Dulha gayab (2026-12-02) |
| `CHACHA` | **Chacha ji**, 50s, Aakash's uncle; searches the parking lot with a torch. | Moustache, blue kurta | Dulha gayab |
| `PANDIT` | **Pandit ji**, 60s, keeps checking the muhurat. | Grey hair, tilak (`tilak: true`), saffron kurta, yellow angavastram | Dulha gayab |
| `SASUR` | **The bride's father**, 50s, suspicious, then relieved. | Glasses, moustache, cream kurta, pink safa | Dulha gayab |
| `HARESH_BETA` | **Hareshbhai's son**, 20s (not `KARTIK`), lists his father's shop on Anokhi Reet. | Short hair, teal shirt with white collar, jeans | Ek hi gali (2026-12-02) |
| `RAVI` | **Ravi sir**, 40s, a TV quiz-show host. | Quiff, navy suit with lapels | Quiz time (2026-12-02) |
| `MEERA_Q.home` / `.mehendi` / `.sangeet` / `.shaadi` | **Meera** (not `BRIDESMAIDS[4]`), late 20s, quiz contestant who rents all three function looks. | Long hair; coral kurti / green sharara, purple lehenga, red lehenga | Quiz time |
| `PRAKASH_S` | The cast's **Prakashbhai** standing (white pajamas added). | Grey hair, glasses, moustache, cream kurta | Quiz time |
| `RINKAL` | **Rinkal**, 30s, said "kabhi toh pehnungi" about her orange lehenga for four years, then put it on rent. | Long hair, sindoor, mangalsutra, teal kurti | Kabhi toh pehnungi (2026-12-03) |
| `RINKAL_PATI` | **Rinkal's husband**, 30s, teases her from the doorway. | Short beard, grey tee, jeans | Kabhi toh pehnungi |
| `BRIDE_O` + `ORANGE_LEH` | **A bride** who danced all night at her sangeet in Rinkal's orange lehenga (and the lehenga's colours for `lehengaHangerSVG`). | Bun with gajra, orange lehenga, yellow dupatta | Kabhi toh pehnungi |
| `DIYA_B` | **Diya** (not `DIYA`), 20s, the groom's sister: six outfits for her Bhai's wedding, kept two, rented four. | Ponytail, purple kurta, cream pants | Bhai ki shaadi ke 6 outfit (2026-12-04) |
| `BHABHI_D` | **Diya's Bhabhi**, late 20s, the new bride of the house who says "rent pe de de". | Bun, sindoor, red suit with gold dupatta | Bhai ki shaadi ke 6 outfit |
| `DHWANI.home` / `.lehenga` | **Dhwani**, late 20s, a new bahu at her sasural's first family wedding; rents a peach lehenga. | Long hair, sindoor, mangalsutra; mint kurti / peach lehenga with dupatta | Sasural ki pehli shaadi (2026-12-04) |
| `KUNAL_D` | **Dhwani's husband** (not `KUNAL`), works on his laptop at home. | Short hair, blue shirt, dark pants | Sasural ki pehli shaadi |
| `USHABEN` | **Ushaben**, 50s, Dhwani's saasu maa who proudly says "hamari bahu!". | Grey bun, green silk saree with gold border | Sasural ki pehli shaadi |

Ideas for the cast's next members (make them when a story needs them): a young woman who rents for college
functions, a vendor on the Anokhi Reet app.
- **Aman** (`AMAN.home / haldi / mehendi / sangeet / shaadi`): college student, younger brother of the groom; four function looks on a ₹3,000 budget. **Aman's Papa** (`PAPA_A`, 50s, glasses, grey hair, cream kurta; not `PAPA` the shop owner). **Bhaiya** (`BHAIYA_G`): the groom, red safa, cream sherwani. (Bhaiya ki shaadi, 2026-12-01)
- **Pooja** (`POOJA.suit / lehenga`): late 20s, rents out her teal-gold engagement lehenga. **The photographer in a cap** (`PHOTOG_CAP`, red cap, beard; the fedora one is `PHOTOGRAPHER`). **Three brides** (`BRIDES_T`, the same teal lehenga). (Photographer ne mera lehenga pehchaan liya, 2026-12-01)
- **Sneha** (`SNEHA.suit / lehenga`): rents out her pink sangeet lehenga. **Rohan** (`ROHAN`, her Bhaiya, maroon kurta). **Kavya** (`KAVYA_G`, Rohan's girlfriend in Sneha's pink lehenga; not `KAVYA`). **Their Mummy** (`MUMMY_S`, purple saree, glasses; not `MUMMY`). (Bhaiya ki girlfriend ne mera lehenga pehna tha, 2026-12-01)
- **Krupa** (`KRUPA_M.suit / sharara`; not `KRUPA`): rents out her green mehendi sharara. **Shabnam** (`SHABNAM`): the mehendi artist, maroon kurti, braid. **Three brides** (`BRIDES_S`, Krupa's green sharara). (Mehendi artist ne poochha, 2026-12-01)
- **Mitali** (`MITALI.home / gym / trip`): late 20s, rents out her red wedding lehenga; pink kurta at home, dark tee for gym, denim jacket for the trip. **Her Mummy** (`MUMMY_MT`, green saree, grey bun; not `MUMMY`). **Riya** (`RIYA_M`, her chhoti behen in a blue top; not `RIYA`). (Mere lehenge ne kya-kya dilaya, 2026-12-04)
- **Prerna** (`PRERNA.office / mehendi / sangeet / reception`): late 20s, wore three rented looks at her cousin's wedding (green sharara, pink sequin lehenga, silver gown). **Mr. Shah** (`MR_SHAH`, her boss, 50s, glasses, grey hair, tie; `MR_SHAH_NG` = glasses off). **Three colleagues** (`COLLEAGUES_P`). (Boss ne Instagram pe pakad liya, 2026-12-04)
- **Aditi** (`ADITI.home / lehenga`): 20s, grey hoodie at home; rents out her lavender reception lehenga (`LAVENDER` for hangers). **Tanvi** (`TANVI_I`, a fictional influencer, @style.with.tanvi, in Aditi's lavender lehenga; not `TANVI`). **Pooja** (`POOJA_R`, Aditi's roommate, orange tee, glasses; not `POOJA`). (Lehenga mera tha, 2026-12-04)
- **Riya** (`RIYA_P.home / lehenga`; not `RIYA` / `RIYA_M`): 20s, yellow kurti; rents out her red lehenga (`RED_LEHENGA` for hangers). **Pushpa aunty** (`PUSHPA`, the padosan: purple saree, specs, grey bun; funny, not a villain). **Krupa** (`KRUPA_P`, Pushpa's daughter, in Riya's red lehenga; not `KRUPA` / `KRUPA_M`). **Krupa's fiance** (`MANGETAR_K`, cream sherwani). **Riya's Mummy** (`MUMMY_RP`, teal saree). (Aunty ki beti ne mera lehenga pehna, 2026-12-04)
- **Judge sahab** (`JUDGE_S`): 50s, big moustache, glasses, black coat, white collar, gavel. **Nisha** (`NISHA_C.court / .lehenga`): 20s customer, teal kurti / pink lehenga. **Bhaveshbhai** (`BHAVESH_D`): rental shop owner, plum kurta, moustache. **Two lawyers** (`VAKIL_N` woman with bun and glasses, `VAKIL_B` man), black coats. (Adalat mein case: Customer vs Dukaan, 2026-12-04)
- **Laali** (prop `laaliSVG`, not a person): the red lehenga from rack 7 with a face (sad, worry, shy, star, happy, cool); her face also goes on the skirt of whoever wears her. **Mukeshbhai** (`MUKESH_R`, rental shop owner, 50s, glasses, blue kurta). **Ishani** (`ISHANI_R.home / .lehenga`; not `ISHANI`): mint kurti at home, wears Laali. (Rack number 7 ka lehenga, 2026-12-04)
- **Vikram** (`VIKRAM.gym / .tight / .sherwani`): gym guy with a buff body (`buff: true`); black gym tee, an undersized cream sherwani, the maroon sherwani that fits. **Sherwani shopkeeper** (`DUKAANDAR_V`, mustard kurta, glasses). **Tailor** (`DARZI_V`, tape round the neck). **Two gym friends** (`GYM_D1` red tee, `GYM_D2` blue tee). (Gym wala bhai, size hi nahi milta, 2026-12-04)
- **Khushi** (`KHUSHI_W`; not `KHUSHI`): 20s, white kurta with a pink dupatta, phone in hand; her red lehenga is a prop (`faceTagLehengaSVG`, a face on its hanger tag). (Lehenga Wrapped 2026, 2026-12-07)
- **Hetal** (`HETAL_R`; not `HETAL` / `HETALBEN`): young Rajkot woman in a sky-blue pyjama set, hair in a bun; her pink lehenga is a prop (`laaliSVG` with `PINK_LOOK`, sunglasses via `cool`, `travelBagSVG`). **Her Mummy** (`MUMMY_H`, orange saree, cameo). (Mera lehenga 9 shaadiyon mein, 2026-12-07)
- **Pooja** (`POOJA_W.coord / engagement / haldi / mehendi / sangeet / garba / shaadi / reception`; not `POOJA` / `POOJA_R`): 20s, coral co-ord set with her phone; seven wedding looks, the sangeet one a lavender lehenga. (Mera Wedding Season Wrapped 2026, 2026-12-07)
- **Nirali** (`NIRALI_P.home / lehenga`): 20s, peach kurti; her red lehenga. **Her Papa** (`PAPA_N`; not `PAPA` / `PAPA_A` / `PAPA_W`): white kurta-pyjama, specs, moustache, grey hair; reads the newspaper, has a calculator. **Her Mummy** (`MUMMY_N`, green saree). (Papa: itna mehenga kyun liya, 2026-12-07)
- **Sakshi** (`SAKSHI_D.home / lehenga`): 20s, lavender tee and grey pyjama at home; her dream look is a sage-green lehenga with a pink dupatta (`DREAM_L` for pins). **Nidhi** (`NIDHI_D`; not `NIDHI`): her best friend, mustard lehenga with a red dupatta. (Dream board vs Real life, 2026-12-07)
- **Riddhi** (`RIDDHI_M`; not `RIDDHI` / `RIDDHI_C`): 20s, the daughter in a peach suit. **Her Mummy** (`MUMMY_RD.cotton` simple off-white cotton saree with a thin blue border / `.maroon` heavy maroon designer saree; `MAROON_SAREE` for props). **Bhai** (`BHAI_RD`, the groom: marigold safa, ivory sherwani). (Mummy kharcha mat karo, 2026-12-08)
- **Yash** (`YASH_R.home / haldi / indo / sherwani (emerald) / jodhpuri`): 20s, one crumpled kurta; rents a look for each function. **Harsh** (`HARSH_Y`, glasses; not `HARSH`) and **Dev** (`DEV_Y`, beard; not `DEV`), his friends (.home tees / .party kurtas). **Rohit** (`ROHIT_D`, the groom; not `ROHIT`). **Pihu** (`PIHU`, the bride's cousin, pink lehenga). `GIRL_10`: a girl at her overflowing almari. (Dost ki shaadi, 1 kurta, 2026-12-08)
- **Mansi** again (`MANSI.wine` wine sangeet lehenga with gold border / `.mint` mint kurti at home). **Komal the make-up artist** (`KOMAL_MUA`; not `KOMAL` the shopper): 20s, black apron, brush belt, bun. `MUA_GIRLS`: 3 girls in her portfolio, all in the wine lehenga. (Makeup artist: chauthi baar, 2026-12-09)
- **Kinjal** the cousin (`KINJAL_C.cream / peach / home`; not `KINJAL` the young wife): 20s, her cream lehenga gets chai on it the day before the sangeet; she rents a peach one. **Bhumi** (`BHUMI`): her cousin in a purple kurti. (Sangeet se pehle chai, 2026-12-09)
- **Disha** (`DISHA_R.mehendi / sangeet / shaadi / reception / sky`; not the bridesmaid Disha): 20s, a new rented look at each of 5 weddings. **Her Mummy** (`MUMMY_DS`, green saree). **Kokila aunty** (`KOKILA`, orange saree, big bindi, plate and spoon) and **her son** (`KOKILA_SON`, cream kurta). (Aunty: papa ki kamaai, 2026-12-09)
- **Tanvi** (`TANVI_X.hoodie / emerald`; not TANVI or TANVI_I): 20s, goes to her ex's wedding, calm and confident. **Simran** (`SIMRAN_X.home / wed`) the dramatic bestie, **Neha** (`NEHA_X`, glasses, mustard kurti) the practical one, **Rohan** the ex (`ROHAN_X`, ivory sherwani, safa), **his Mummy** (`ROHAN_MOM`, pink saree), the dulhan **Priya** (`PRIYA_X`). (Ex ki shaadi, 2026-12-09)
- **Riya** (`RIYA_I.home / mint / saree / lilac`; not RIYA): late 20s, a new rented designer look at each wedding. **Mehul** the wedding photographer (`MEHUL_P`, green cap, black shirt; not the groom MEHUL). (Photographer influencer, 2026-12-09)
- **Chintu** (`CHINTU_S`, mustard t-shirt, jeans; not CHINTU), his sister **Komal** (`KOMAL_S.suit / red / pink`, plait; not KOMAL or KOMAL_MUA), shopkeeper **Seth ji** (`SETH_JI`, maroon jacket, big moustache, star eyes when excited; always funny, never greedy). (Shaadi hacks, 2026-12-09)
- **Nidhi** (`NIDHI_B.home` light blue kurti / `.bride` maroon bridal lehenga; not NIDHI or NIDHI_D), her husband **Karan** (`KARAN_B`, grey t-shirt, short beard; not KARAN) and **Pooja** (`POOJA_B`, the bride who rented Nidhi's lehenga). (Bridal lehenga, doosri dulhan, 2026-12-10)
- **The lilac squad** (`SQUAD_L.tanya / isha / mansi / zoya / krupa`, each `.home` and `.lilac` in five lilac shades; not TANVI*, MANSI or KRUPA*): Tanya the planner (mustard top, pony), Isha (black top), Mansi (teal, bun), Zoya (coral), Krupa (red, braid, the drama one); and the bride **Ananya** (`ANANYA_L`, purple-gold lehenga). (Pastel lilac squad, 2026-12-10)
- **Rameshbhai** (`RAMESHBHAI_G`, galli rental shop owner: cream shirt, grey hair, measuring tape; not RAMESH or RAMESH_SHOP), **Sanjaybhai** the rickshaw driver (`SANJAY_R.cap / .nocap`, khaki uniform, towel on his shoulder) and customers `CUST_RC` (two girls and a mother). (Rickshaw chhatha customer, 2026-12-10)
- **Jigneshbhai** (`JIGNESH_W`, rental shop owner, mid-30s, blue shirt, phone in hand), his wife **Hetal** (`HETAL_W`, orange saree), **Krupa** (`KRUPA_W`, yellow kurti) and her mother (`KRUPA_MOM_W`, maroon saree). (WhatsApp 200 photos, 2026-12-10)
- **Shreya** (`SHREYA_H.blue / .pink / .emerald / .home`, a renter who goes to many weddings; not SHREYA) and **Hansa aunty** (`HANSA_A`, purple saree, glasses on a gold chain, always holding a plate). (Aunty pichli baar, 2026-12-10)

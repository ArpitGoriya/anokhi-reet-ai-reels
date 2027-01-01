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
| `MEENA.shop` / `.night` | **Meena**, 30s-40s, runs a lehenga rental shop in Ahmedabad. Hardworking; learns to put her stock online. | Bun, sindoor, emerald kurta with pink dupatta and pink lehenga skirt; marigold at night | Meena ki dukaan (2026-11-17), Sab pehle se pata hai, Meena Rentals walkthrough (2026-11-27), Reel wali shop (2026-12-10), Socha vs Kiya (2026-12-12) |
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
| `RAMESH_SHOP` | **Rameshbhai** (not the tailor `RAMESH`), a rental-shop owner whose season crowd walked out. | Moustache, beige kurta | Season mein dukaan full (2026-12-01), Socha vs Kiya (2026-12-12) |
| `SR_KAKA` | **Kaka**, 50s, Gujarati rental-shop owner ("Jay Ambe Rentals"). Bored, then busy and proud. | Grey hair and moustache, cream kurta | Shop aur Renter (2026-12-17) |
| `SR_RENTER` | **The renter**, a young Gujarati girl who wants her size in her budget. `.kurti` everyday, `.garba` chaniya choli. | Long braid, pink kurti | Shop aur Renter (2026-12-17) |
| `PP_PATI` | **Pati**, a 30s husband who panics about bills, then wants to list his own sherwani. `.shirt` light blue check shirt, `.sherwani` gold sherwani. | Moustache, check shirt | Pichli Shaadi Wala Lehenga (2026-12-17) |
| `PP_PATNI` | **Patni**, smart and a little smug: rents the new lehenga and lists the old one. `.old` maroon lehenga (Pinky's wedding), `.glam` blush-pink designer lehenga. | Long open hair, bindi | Pichli Shaadi Wala Lehenga (2026-12-17) |
| `DS_DADA` | **Dada**, 75, shy and loving; saved coins in a potli for his wife's bridal look. `.young` the groom 50 years ago. | White kurta-dhoti, white Gandhi topi, white moustache | 50 Saal Baad Dulhan (2026-12-17) |
| `DS_DADI` | **Dadi**, 70, very shy. `.bride` red bridal lehenga, `.young` the bride 50 years ago in an old plain saree. Use `{...DS_DADI, drape: null}` for busts. | Grey bun, peach cotton saree | 50 Saal Baad Dulhan (2026-12-17) |
| `DS_OWNER` | **The bridal boutique owner**, a young kind woman who tears up easily. | Glasses, long open hair, emerald kurti | 50 Saal Baad Dulhan (2026-12-17) |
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
- **Aman** (`AMAN_S.home` blue t-shirt, specs / `.groom` cream sherwani, maroon safa; not AMAN), his wife **Priya** (`PRIYA_S`, mint green kurti, hair open; not PRIYA or PRIYA_X), **Mummy** (`MUMMY_SH`, green saree, glasses), a shopkeeper (`SETH_SB`) and three grooms in the same sherwani (`GROOMS_SB`). (Biwi boli sherwani bech do, 2026-12-10)
- **Anjali** (`ANJALI_B.home` peach kurti / `.lilac` rented lilac lehenga; not ANJALI) and her best friend **Sneha** (`SNEHA_B.home` pink kurti / `.gold` bought heavy gold lehenga; not SNEHA), drawn equally lovely; a boutique owner (`BOUTIQUE_DIDI`, black kurti, tape) and the dulhan cousin (`DULHAN_BF`). Mehul the photographer is `MEHUL_P`. (Best friend, album cover, 2026-12-10)
- **Kinjal** (`KINJAL_M.green` parrot green lehenga with a pink border, braid / `.home` white kurti; not KINJAL or KINJAL_C), who rents out her mehendi lehenga, and **Sonal** the mehendi artist (`SONAL_M`, orange kurti, bun, a mehendi cone). (Mehendi wali teesri baar, 2026-12-10)
- **Bhavna** (`BHAVNA_M`, new bahu, peach kurta, sindoor), **Jalpa bhabhi** (`JALPA_M`, maroon salwar suit) and **Masi** (`MASI_M`, grey bun, mustard saree, glasses); `SAREES_M` = 11 mameru saree colours with names and tags. (Mameru 11 sarees, 2026-12-10)
- **Komal** (`KOMAL_L`, sea-green kurti, open hair; not KOMAL, KOMAL_MUA or KOMAL_S), whose rented-out outfits pay for her shagun envelopes. (Aath shagun lifafe, 2026-12-10)
- **Tanvi** (`TANVI_O.home` white t-shirt and jeans / `.leh` rose pink trial lehenga), cousin **Prachi** (`PRACHI_O`, yellow kurti, braid) and the website model (`MODEL_O`, heavy maroon-gold lehenga). Older TANVI, TANVI_I, TANVI_X and PRACHI look different. (Online lehenga aur jo aaya, 2026-12-11)
- **Shruti** (`SHRUTI_T.home` lavender suit / `.sangeet` teal lehenga), **Didi** the bride (`DIDI_T`, red lehenga) and the first renter (`RENTER_T.home` pink kurti / `.peach` in the peach-gold backup lehenga). (Tag abhi tak laga, 2026-12-11)
- **Krupa (Gujarati shaadi)** (`KRUPA_G.home` cream kurti, plus `.sagai` `.mameru` `.mandvo` `.pithi` `.garba` `.lagan` `.reception`); not the Krupa from the WhatsApp reel. (Gujarati shaadi 7 outfits, 2026-12-11)
- **Aesha** (`AESHA_U`, mint kurti), cousin **Riddhi** (`RIDDHI_U.home` pink top / `.leh` navy-gold lehenga) and the **padosan aunty** (`PADOSAN_U`, purple saree). (Udhaar lehenga, 2026-12-11)
- **Aman (groom)** (`AMAN_B.home` cream kurta / `.groom` cream-gold sherwani + safa; not the Aman from the sherwani reel) and his squad **Rohit, Harsh, Dev, Kunal (tall), Parth** (`BARAAT_SQUAD`, each with `.home` tee and `.peach` sherwani). (Baraat matching sherwani, 2026-12-11)
- **Nikhil** (`NIKHIL_S`, white vest and light pyjama) and his wife **Pooja** (`POOJA_S`, yellow kurti, open hair); his ivory-gold wedding sherwani `IVORY_SH_K` (Sherwani ab kab pehnunga, 2026-12-11).
- **Hetvi** (`HETVI_R.home` grey t-shirt / `.leh` yellow mirror-work lehenga), her **Mummy** (`MUMMY_R`, green saree) and three wedding **aunties** (`AUNTIES_R`) (Ek shaadi teen rishte, 2026-12-11).
- Bahu **Disha** (`DISHA_K`, peach kurti) and saas **Kokilaben** (`KOKILA_K`, cream silk saree, specs, grey bun; `KOKILA_KB` for busts); silk colours `SILKS_K` (Saas ki 40 sarees, 2026-12-11).
- **Rohan** (`ROHAN_F`: .home white vest, .tight maroon kurta, .navy navy Indo-western; quiff, beard) and roommate **Kunal** (`KUNAL_F`, grey hoodie, glasses) (Buffet kurta fit nahi, 2026-12-11).
- **Nirali** (`NIRALI_E`: .home blue kurti, .leh wine-red lehenga; `WINE_LEH_E` for the lehenga) (Lehenge ki EMI, 2026-12-11).
- Mummy **Hansaben** (`HANSA_B`: .home pink saree, .blue royal blue silk), Papa **Rameshbhai** (`RAMESH_B`, white kurta), bride **Nisha** (`NISHA_B`, yellow suit), the **samdhan** (`SAMDHAN_B`, green saree); `SAREES_B` = 7 function sarees (Mummy ki 7 sarees, 2026-12-11).
- **Avni** (`AVNI_W`: .home mustard top, .leh wine lehenga) and watchman **Mohanbhai** (`MOHAN_W`, khaki uniform and cap) (Watchman teesri baar, 2026-12-11).
- Avni's red sagai lehenga (`AVNI_W.red`, `RED_GOTA_P`), shopkeeper **Pravinbhai** (`PRAVIN_P`, checked shirt) and friend **Krupa** (`KRUPA_LB`, lavender kurti) (Lehenga bechne gayi, 2026-12-11).
- NRI cousin **Mahi** (`MAHI_N`, red hoodie + jeans, then six function looks) and narrator **Dhwani** (`DHWANI_N`, green kurti) (Canada cousin 23 kg, 2026-12-14).
- Couple **Payal** (`PAYAL_A`, lilac kurti / rose-gold lehenga) and **Vivek** (`VIVEK_A`, blue shirt) (Husband gift rent pe, 2026-12-14).
- **Diya** (`DIYA_G`, blush-pink lehenga, silver work, maang tikka), **Mausi** (`MAUSI_G`, green saree), **Chachi** (`CHACHI_G`, purple saree, specs) and cousin **Neel** (`NEEL_G`, sherwani) (Guess the lehenga, 2026-12-14).
- **Sneha** (`SNEHA_M`: peach kurti, mint lehenga, Mummy's 1998 orange lehenga with puffed sleeves) and her **Mummy** (`MUMMY_M`, maroon saree, specs on her head; `.down`) (Beti ki shaadi ke liye, 2026-12-14).
- Couple **Janvi** (`JANVI_P`: white tee, red gown, pastel lehenga, black Indo-western, yellow saree) and **Raj** (`RAJ_P`: grey hoodie, black suit, cream kurta, bandhgala, sherwani); photographer Sameer = `PHOTOG_CAP` (Pre-wedding 4 looks, 2026-12-14).
- **Anaya** (`ANAYA_T`, mint kurti, calm narrator) and four girls who wear the same red lehenga (`TRUCK_GIRLS`) (Har second ek truck, 2026-12-14).
- **Kinjal** (`KINJAL_PM`: lilac pyjamas, her old magenta lehenga, the new emerald-gold lehenga) and cousin **Pihu** (`PIHU_PM`, yellow kurti) (Phone memories same lehenga, 2026-12-16).
- New mom **Krisha** (`KRISHA_B`: loose peach t-shirt, mint anarkali), husband **Amit** (`AMIT_B`, glasses) and baby **Vihaan** (`babySVG`, props) (Baby ka 1st birthday, 2026-12-16).
- **Avni** (`AVNI_C`: lavender oversized tee, dusty-rose lehenga with silver), best friend **Pooja** (`POOJA_C`, yellow kurti) and crush **Aarav** (`AARAV_C`: denim shirt, ivory sherwani) (Shaadi mein crush, 2026-12-17).
- Working girl **Riddhi** (`RIDDHI_P`: mustard office kurti + jeans, teal lehenga), roommate **Tanvi** (`TANVI_P`, grey hoodie), bride **Shruti** (`SHRUTI_P`) and **Mummy** on a video call (`MUMMY_P`, green saree) (Ghar se door PG, 2026-12-17).
- Bridesmaid **Pihu** (`PIHU_B`: white kurti; lilac lehenga, peach lehenga, mint gown, yellow sharara) and her friends in matching theme colours (`BM_FRIENDS`, `bmDress`) (Bridesmaid indradhanush, 2026-12-17).
- Shop owner **Rakeshbhai** (`RAKESH_S`: cream shirt, measuring tape, moustache), customer **Disha** (`DISHA_S`, teal kurti) and three walk-in customers (`SHOP_WALKINS`) (Dukaan online kyun, 2026-12-17).
- Wife **Nisha** (`NISHA_J`: light-blue kurti, red bridal lehenga), husband **Karan** (`KARAN_J`: quiff, moustache, white kurta-pyjama) and **Saas ji** (`SAAS_J`, green saree, specs on a chain; `.up` = specs pushed up) (Husband jasoos, 2026-12-17).
- **Riya** (`RIYA_O`: pink office kurti, teal Indo-western with a cape), colleague **Shweta** (`SHWETA_O`: office / shiny gold party outfit), boss **Mr. Mehta** (`MEHTA_O`, grey suit, glasses, moustache) and two colleagues (`OFFICE_MATES`) (Office party best dressed, 2026-12-17).
- **Riya** (`RIYA_S`: mustard kurti, open hair, jhumkas; mint-green sharara with mirror work), **Shweta** (`SHWETA_S`: magenta office look; heavy maroon-gold lehenga), office friends **Kunal** (`KUNAL_S`) and **Priya** (`PRIYA_OS`), boss **Mehta sir** (`MEHTA_S`, grey bandhgala) and groom **Amit** (`AMIT_S`) (Colleague shaadi sharara, 2026-12-17).
- **Pooja** (`POOJA_A`, lilac kurti) and husband **Amit** (`AMIT_A`, grey t-shirt, moustache) (Doosri almari, 2026-12-18).
- **Hetal** (`HETAL_G`, cream kurti / red-and-white gharchola), **Dadi** (`DADI_G`, white saree, specs; `.young` bride), **Dadaji** (`DADAJI_G`, white kurta) and relatives (Dadi ka gharchola, 2026-12-18).
- **Hetal** new look (`HETAL_L`, cream kurti with open hair / red silk saree with a wide gold border) and young Dadi in the same saree (`DADI_L_YOUNG`) (Dadi laal saree, 2026-12-18).
- **Nidhi** (`NIDHI_P`, grey t-shirt, hair tied back) and packer **Sonu bhaiya** (`SONU_P`, blue uniform and cap) (Packers teen dabbe, 2026-12-18).
- **Krupa** (`KRUPA_MB`, teal kurti, open hair; royal-blue lehenga `BLUE_LEH_MB`), **Mummy** (`MUMMY_MB`, maroon saree, specs on a chain), **Papa** (`PAPA_MB`, white kurta), little brother **Harsh** (`HARSH_MB`, yellow t-shirt) and two renter girls (`RENTERS_MB`) (Mummy ko laga bech rahi, 2026-12-18).
- **Krisha** (`KRISHA_K`, mustard kurti), **Mummy Jyotsnaben** (`JYOTSNA_K` .cotton plain saree / .royal purple silk with zari), **Sharda aunty** (`SHARDA_K`, pink silk, lots of jewellery) and **Meena aunty** (`MEENA_K`, green saree) (Mummy kitty queen, 2026-12-19).
- **Nikhil** (`NIKHIL_KU`, black t-shirt / teal kurta, beard), friends **Harsh** (`HARSH_KU`, red t-shirt / yellow kurta, mustache) and **Dev** (`DEV_KU`, green t-shirt / purple kurta, specs) (15 kurte, 2026-12-19).

## Wedding Tax (2026-12-18)

- **Raju** (`WT_RAJU`): mid-20s, teal T-shirt, jeans; cheeky and smart.
- **Behen** (`WT_BEHEN`, `.glam` pink lehenga): Raju's sister, mustard kurti, pink dupatta, braid.
- **Dukandar** (`WT_DUKANDAR`): 50s lehenga-shop owner, mustard Nehru waistcoat (`vest`), white kurta, moustache, measuring tape.
- **Isha** (`ISHA_DB`, blue top / red lehenga), her sister **Ritu** (`RITU_DB`, pink top / peach-gold lehenga) and **Mummy** (`MUMMY_DB`, green saree) (Do behnein ek lehenga, 2026-12-19).
- **Tanya** (`TANYA_IR`, lilac co-ord / teal lehenga), her friend **Mahi** (`MAHI_IR`, grey hoodie) and renter **Riya** (`RIYA_IR`, in Tanya's teal lehenga) (Insta no repeat, 2026-12-19).
- **Yash** (`YASH_RS`, grey tee / royal navy sherwani), friend **Parth** (`PARTH_RS`, orange tee, beard), the girl's father **Rameshbhai** (`RAMESH_RS`, white kurta, moustache, specs) and **Khushi** (`KHUSHI_RS`, pink suit) (Roka sherwani, 2026-12-19).

## Kharida nahi, Rent kiya (2026-12-18)

- **Try-on girl** (`KN_GIRL(p)`): early 20s, open long hair, jhumkas, maroon satin lehenga with a silver fringed cape blouse; `p` names her satin/flare ids so a mirror copy can have its own.
- **Pooja** (`POOJA_HB`, mustard kurti / wine wedding lehenga) and her husband **Karan** (`KARAN_HB`, white kurta, normal height); renters at the door `RENTERS_HB` (Husband shopping bags, 2026-12-20).
- **Hetal** (`HETAL_ML`, green kurti / peach suit), her **Mummy** (`MUMMY_ML`, maroon saree, specs on a chain; `MUMMY_ML_BRIDE` as a young bride), **Riya** (`RIYA_ML`, vintage gold-red lehenga) and three aunties (`AUNTIES_ML`) (Mummy ka lehenga shaadi mein, 2026-12-20).
- **Krisha** (`KRISHA_PA`, rust kurti), neighbour **Kokila aunty** (`KOKILA_PA`, purple saree, big bindi) and renters at the door (`RENTERS_PA`) (Padosan aunty roz shaadi, 2026-12-20).
- **Meera** (`MEERA_FM`, sky-blue kurti) and her family of 8 in matching yellow-and-white haldi outfits (`FAMILY_FM`; Papa `PAPA_FM`, Mummy `MUMMY_FM` also have home clothes), plus a second family of 8 (`RENT_FAM_FM`) (Family matching haldi, 2026-12-20).
- **Nidhi** (`NIDHI_BB`, rust kurti with an office ID card; lavender suit; peach gota lehenga), boss **Mr. Desai** (`DESAI_BB`, charcoal bandhgala, glasses) and his daughter **Riya** (`RIYA_BB`, in Nidhi's peach lehenga) (Boss ki beti, mera lehenga, 2026-12-21).

## Pin Pe Lehenga Dikha (2026-12-19)

- **Riya** (`PR_RIYA`, `.glam` pink sequin lehenga, `.loose` an ill-fitting one): mid-20s, lavender kurti, mustard dupatta, braid.
- **Didi** (`PR_DIDI`): the friend who lists her old lehenga; teal kurti, open hair.

## Aaj Koi Bina Outfit Nahi Jayega (2026-12-19)

- **Mascot girl** (`AK_MASCOT`, `.glam` pink lehenga): maroon-and-gold chaniya choli with gold dots, gold dupatta, bun with gajra.

## 6 Wedding Guest Looks (2026-12-19)

- **Lookbook girl** (`WG_LOOKS[0..5]` on `WG_BASE`): long wavy open hair; Sunset Bandhani, Lemon Chikankari, Blush Peplum, Mehendi Green lehengas, Royal Blue and Ivory Jacket anarkalis.
- **Riya** (`RIYA_DN`, mustard kurti), her little brother **Harsh** (`HARSH_DN`, red t-shirt and shorts), **Mummy** (`MUMMY_DN`, maroon saree, specs) and **Papa** (`PAPA_DN`, white kurta) (Didi ne naukri chhod di, 2026-12-21).
- **Krisha** (`KRISHA_AK`, t-shirt and pyjamas at night; lilac lehenga with silver work) and her little sister **Pihu** (`PIHU_AK`, yellow t-shirt); Mummy is `MUMMY_DN` (Almari bhari, kuch nahi, 2026-12-21).
- **Nisha** (`NISHA_SW`, newly married: mustard kurti with mangalsutra, blue suit, red bridal lehenga), **Saas ji** (`SAAS_SW`, green saree), **Mausi saas** (`MAUSI_SW`, purple saree), **Chachi** (`CHACHI_SW`, pink saree), husband **Karan** (`KARAN_SW`) and two new brides (`BRIDES_SW`) (Shaadi wala lehenga, ek hi sawaal, 2026-12-21).
- **Pihu** (`PIHU_MP`, olive kurti; the rented peach lehenga); Mummy is `MUMMY_DN` (Mummy vs meri pasand, 2026-12-21).
- **Karan** (`KARAN_SM`, white kurta), **Priya** (`PRIYA_SM`, college nanad), renters at the door (`RENT_GIRLS_SM`) (Saas ko laga maayke, 2026-12-21).
- **Kinjal** (`KINJAL_LT`, teal kurti), her **Mummy** (`MUMMY_LT`, leaf-green saree) and **chhota bhai** (`BHAI_LT`, yellow tee); Papa is `PAPA_DN` (Mummy ko laga lottery, 2026-12-21).
- **Ankita** (`ANKITA_MK`, rust kurti / 6-kilo lehenga / light green anarkali), cousin bride **Riya** (`RIYA_MK`, yellow), the **mehendi didi** (`DIDI_MK`) and two cousins (`COUSINS_MK`) (Mehendi 6 kilo lehenga, 2026-12-21).
- **Payal** (`PAYAL_RW`, maroon sleeveless top, wavy hair, "Rich Bride Mindset") and **Hetal** (`HETAL_RW`, white kurti, phone, "Wealthy Bride Mindset"), each with .stand and .sit (Rich vs wealthy bride, 2026-12-21).
- **Tanvi** (`TANVI_NS`, mustard kurti / red, blue, pink lehengas), **Naani** (`NAANI_NS`, white saree, specs, silver bun), Mausi, Mama and Chachi on video calls (`CALLERS_NS`); Mummy is `MUMMY_LT` (Naani shaadi pakki, 2026-12-22).
- **Meera** (`MEERA_OR`, blue office kurta + ID card / wine saree / peach kurti), colleague **Disha** (`DISHA_OR`, olive shirt, ponytail) and two reception friends (`FRIENDS_OR`); Mummy is `MUMMY_LT` (Office se reception, 2026-12-22).
- **Krupa** (`KRUPA_CL`, sky-blue kurti / her custom blush lehenga at three fittings) and three girls who rent it (`RENTERS_CL`); master ji is `DARZI_V`, Mummy `MUMMY_DN` (Custom lehenga 4 ghante, 2026-12-22).
- **Komal** (`KOMAL_TC`, teal kurti / peach suit / royal-blue saree / school uniform), her teacher **Sharma ma'am** (`SHARMA_TC`, brown saree at school, blue saree now) and didi (`DIDI_TC`); Mummy is `MUMMY_LT` (Teacher ne meri saree, 2026-12-23).
- **Nidhi** (`NIDHI_RG`, mustard kurti + mangalsutra / champagne gown), her **saas** (`SAAS_RG`, green saree), **Dadi saas** (`DADI_RG`, white saree, specs), Mausi (`MAUSI_RG`) and two brides (`BRIDES_RG`) (Reception gown in sasural, 2026-12-23).
- College batch, each with a college and a wedding look: **Priya** (`PRIYA_CB`, emerald Indo-western), **Riya** (`RIYA_CB`, the stylish one, plum lehenga), **Kunal** (`KUNAL_CB`), **Sneha** (`SNEHA_CB`), bride **Avni** (`AVNI_CB`) (College batch shaadi, 2026-12-23).
- **Isha** (`ISHA_PN`, white kurti + ID card / peach sharara), roommate **Pooja** (`POOJA_PN`, lavender tee, ponytail), bride **Shreya** (`SHREYA_PN`) and two office seniors (`SENIORS_PN`); Mummy is `MUMMY_LT` (Pehli naukri pehla invite, 2026-12-23).
- **Hetal** (`HETAL_PK`, mustard kurti), **Papa Rameshbhai** (`PAPA_PK`, white kurta + specs / cream bandhgala), Sharma ji, a neighbour and the watchman (`NEIGH_PK`), three uncles (`UNCLES_PK`) (Papa ki online kamaai, 2026-12-24).
- **Rahul** (`RAHUL_OM`, grey tee / white office shirt + ID card / navy sherwani; quiff, beard), show-off colleague **Kunal** (`KUNAL_OM`, mustard shirt + ID card / the same sherwani; not `KUNAL`, `KUNAL_F`, `KUNAL_CB`), two colleagues (`TEAM_OM`); Mummy is `MUMMY_LT` (Office mein meri sherwani, 2026-12-26).
- **Diya** (`DIYA_SA`, mint kurti / plain old suit / rented royal-blue lehenga; not `DIYA`, `DIYA_B`) and her friends (`SAHELI_SA`; [0] is **Sana** in pink, then green and orange lehengas); Mummy is `MUMMY_LT`, photographer `PHOTOG_CAP` (Saheliyan aage aao, 2026-12-26).
- **Yash** (`YASH_P2S`, teal tee + joggers / red groom sherwani; quiff, beard; not `YASH_R`, `YASH_RS`), his **Papa** (`PAPA_P2S`, white vest + pyjama / two faded old sherwanis / four rented looks), bride **Riya** (`RIYA_P2S`); Mummy is `MUMMY_LT` (Papa ki 2 purani sherwani, 2026-12-28).
- **Shruti** (`SHRUTI_DH`, peach kurti / lilac night tee; not `SHRUTI_T`, `SHRUTI_P`), her **Mummy** (`MUMMY_DH`, teal cotton saree with a red border), three wedding guests (`GUESTS_DH`) (Mummy ka dhoop ritual, 2026-12-28).
- **Riya** (`RIYA_DI`, sky-blue kurti, open hair; not the other Riyas), her **Mummy** (`MUMMY_DI`, maroon saree, specs on a gold chain, red diary), their six outfits (`OUT_DI`) (Mummy ki diary, 2026-12-29).
- **Isha** (`ISHA_PB`, white tee + lilac track pants / mustard saree / blush pink ready-to-wear saree; not the other Ishas), her **Mummy** (`MUMMY_PB`, green saree), little sister (`BEHEN_PB`, orange tee, jeans); Mausi is `MAUSI_SW` (Pehli baar saree, 2026-12-30).
- **Karan** (`KARAN_HN`, same face as `KARAN`, white kurta-pyjama), his wife **Nisha** (`NISHA_SW.home`), **Saas** (`SAAS_SW`), party relatives (`PARTY_HN`) (Husband ko laga naukri, 2026-12-31).
- **Krupa** (`KRUPA_TR.home` mint kurti / `.yellow` sharara / `.pink` / `.blue` lehenga), her **Didi** the bride (`DIDI_TR`), **Mummy** (`MUMMY_DN`) (Transition reel, 2026-12-30).
- **Komal** (`KOMAL_NS`, waist-long open hair, silver jhumkas, coral peplum top and jeans) and **Mummy** (`MUMMY_NS`) (Naye saal almari safai, 2026-12-31).
- **Mansi** (`MANSI_SC`, peach kurti / maroon / royal-blue lehenga), the groom's sister **Tanya** (`TANYA_SC`, maroon lehenga) and **Mummy** in green (`MUMMY_SC`) (Same colour clash, 2026-12-31).
- **Pihu** (`PIHU_DL`, teal kurti, open hair, silver jhumkas), her married sister **Riya** (`RIYA_DL`: pink saree with sindoor and mangalsutra / red bridal for the framed photo / her six old lehengas) and **Mummy** (`MUMMY_SC`) (Didi ke lehenge maayke mein, 2026-12-31).
- **Hetal** (`HETAL_NY`, cream kurti, open hair, silver jhumkas; `.kid` as a schoolgirl), her gentle **Mummy** (`MUMMY_NY`: soft-blue cotton saree / maroon wedding saree) and **Papa** (`PAPA_DN`) (Mummy ki pehli kamaai, 2027-01-01).
- **Meera** (`MEERA_TF`: sage office kurta set / yellow sharara / pink lehenga / wine lehenga; same face as `MEERA_OR`), colleague **Disha** (`DISHA_OR`, her worn outfits `DISHA_TF_WORN`) and **Mummy** (`MUMMY_SC`) (Sunday ko 3 functions, 2026-12-31).
- **Bartan-wali lehenga (2027-01-01):** **Kavya** (`KAVYA_BW`: mustard kurti, long open hair, silver jhumkas; `KAVYA_BW_WORN`: peach / green lehenga), **Mummy** (`MUMMY_SC`), **bartan-wali aunty** (`AUNTY_BW`: orange saree, bun, `bartanBasketSVG` on her head).
- **Nisha** (`NISHA_EA`: mustard kurti, long open hair, silver jhumkas, mangalsutra; `.worn` = four lehengas), husband **Karan** (`KARAN_HN`) and her funny **Saas** (`SAAS_EA`: green saree, grey bun, glasses) (Sasural ek almari, 2027-01-01).
- **Yash** (`YASH_DU`: grey tee / teal kurta / ivory sherwani / navy kurta set), best friend **Rohan** the groom (`ROHAN_DU`: the same ivory sherwani, red safa), the **friend with the mic** (`DOST_DU`), Yash's **brother** (`BHAI_DU`) and **Mummy** (`MUMMY_LT`) (Dulhe ne meri sherwani, 2027-01-02).
- **Riya** (`RIYA_GA`: denim jacket and jeans / red-and-gold lehenga / party lehenga), three **gaon aunties** (`AUNTIES_GA`: pink, green and orange sarees) and **Dadi** (`DADI_GA`: white saree) (Gaon ki aunties ka scanner, 2027-01-02).
- **Nidhi** (`NIDHI_BV`: olive kurti / lilac, navy, peach, green lehengas), her **Bhabhi** (`BHABHI_BV`: pink suit, braid), cousin **Pinky** (`PINKY_BV`: the same lilac lehenga) and **Mummy** (`MUMMY_LT`) (Bhabhi ke video mein mera lehenga, 2027-01-02).
- **Kavya** (`KAVYA_EX`: mustard kurti, `.cool` with sunglasses, mint / coral lehenga), best friend **Riddhi** (`RIDDHI_EX`: brown bob, round glasses, lilac tee) and the **bride's sister** (`SIS_EX`: the same mint lehenga) (Ex ki shaadi mera lehenga, 2027-01-02).
- **Isha** (`ISHA_FT`: white tee and jeans / peach, magenta, blue, green lehengas), **Mummy** (`MUMMY_LT`) and relatives (`GUESTS_BB`); the darzi is only on the phone (Blouse fit nahi hua, 2027-01-02).

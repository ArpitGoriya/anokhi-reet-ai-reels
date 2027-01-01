// ===== The Anokhi Reet cast: reusable characters and outfits =====
// Each entry is a look for person(id, look): stand(id, LOOK, x, y) / bust(id, LOOK, x, y), then life(id, t, {...}).
// Reuse a character by name; give them a new outfit with dress(LOOK, {...}). New characters go here after their
// first reel, with a line in animation/cast/CAST.md (who they are, where they appeared).
// Options a look understands: top, topD, sleeve, pallu, border, embroidery, necklace, gajra, sindoor, bindi,
// glasses, earrings, bangles, mustache, male, wide, apron, skin, skin2, hair, hairStyle (bun | greybun | long |
// braid | pony | short), skirt ({c, d, b, w, h} full lehenga skirt for standing figures, or null).

// Hetal ben (Surat, 40s): the lead of the first story reel. Warm, a little proud, learns fast.
const HETAL = {
  home: { top: C.teal, topD: C.tealDark, pallu: '#3A9089', border: C.gold, sindoor: true, skirt: { c: C.teal, d: C.tealDark, b: C.gold, w: 205 } },
  lehenga: { top: C.lehenga, topD: C.lehengaDark, pallu: '#E8C25E', border: '#B8862F', embroidery: true, necklace: true, gajra: true, sindoor: true, skirt: {} },
  pink: { top: C.pink, topD: C.pinkDark, pallu: '#F4B9C8', border: C.gold, necklace: true, gajra: true, sindoor: true, skirt: { c: C.pink, d: C.pinkDark, b: C.gold } },
  emerald: { top: C.emerald, topD: C.emeraldDark, pallu: '#A6D3B0', border: C.gold, necklace: true, sindoor: true, skirt: { c: C.emerald, d: C.emeraldDark, b: C.gold } },
};
// Mausi (60s): grey bun, round glasses, green saree. Notices everything, says it out loud.
const MAUSI = { hairStyle: 'greybun', glasses: true, top: '#5B8A3A', topD: '#476F2D', pallu: '#7FAE5A', border: C.gold, skin: '#B97A55', skin2: '#A66A47', wide: true, skirt: { c: '#5B8A3A', d: '#476F2D', b: C.gold, w: 215 } };
// A bride (20s), red lehenga, peach dupatta.
const BRIDE = { top: '#C0262D', topD: '#97151B', pallu: '#F2A08F', border: C.gold, necklace: true, gajra: true, skin: '#D19A72', skirt: { c: '#C0262D', d: '#97151B', b: C.gold } };
// Wedding guests / crowd extras: an uncle with a moustache, two aunties.
const GUEST_M = { male: true, top: '#E0A33A', topD: '#C08728', skin: '#B97A55', skin2: '#A66A47', mustache: true };
const GUEST_W1 = { top: '#7A4FA0', topD: '#5D3A7E', pallu: '#B28BD0', border: C.gold, hairStyle: 'long', skin: '#D19A72' };
const GUEST_W2 = { top: '#E07B39', topD: '#B95F25', pallu: '#F4B183', border: C.gold, skin: '#C08460' };
// Researchers in lab coats (for "a study found..." beats).
const LAB_M = { male: true, glasses: true, top: '#FFFFFF', topD: '#E8E2D8', skin: '#E2B08A', skin2: '#CF9A74', hair: '#6B4A2A' };
const LAB_W = { top: '#FFFFFF', topD: '#E8E2D8', skin: '#EBC09A', skin2: '#D9A982', hair: '#8A5A32', hairStyle: 'short', bindi: false, glasses: true, earrings: false, bangles: false };

// Pankaj bhai (40s): rental shop owner, hardworking and hopeful. Indigo kurta, moustache. (Season ka sapna, 2026-11-17)
const PANKAJ = { male: true, mustache: true, wide: true, top: '#3D5A80', topD: '#2E4663', skin: '#B07150', skin2: '#9A6143', embroidery: true };
// A young customer (20s), ponytail, pink kurti; holds her phone up to show the outfit she wants.
const CUSTOMER_W = { hairStyle: 'pony', top: '#D9577A', topD: '#B33F60', skin: '#C98B62', earrings: true, bangles: false };

// Aarti (20s): young working woman, Ahmedabad. Office kurti, home tee, and the yellow chaniya choli at the sangeet.
const AARTI = {
  office: { hairStyle: 'long', top: '#4F6D9A', topD: '#3B5478', skin: '#C98B62', skin2: '#B9784F', bangles: false, skirt: { c: '#3B5478', d: '#2E4663', b: C.goldTan, w: 190 } },
  home: { hairStyle: 'pony', top: '#9CC5B0', topD: '#7FA893', skin: '#C98B62', skin2: '#B9784F', bangles: false, earrings: false },
  sangeet: { hairStyle: 'long', top: C.marigold2, topD: '#D9A52E', pallu: '#E26A8A', border: C.red, embroidery: true, necklace: true, skin: '#C98B62', skin2: '#B9784F', skirt: { c: C.marigold2, d: '#D9A52E', b: C.red } },
};
// Dimple (20s): Aarti's best friend; calm, always has a plan. Short hair, round glasses, emerald top.
const DIMPLE = {
  home: { hairStyle: 'short', glasses: true, top: C.emerald, topD: C.emeraldDark, skin: '#D19A72', skin2: '#BD8660', bindi: false, bangles: false, skirt: { c: '#2B3A4F', d: '#1E2A3A', b: C.goldTan, w: 170 } },
  sangeet: { hairStyle: 'short', glasses: true, top: C.pink, topD: C.pinkDark, pallu: '#F4B9C8', border: C.gold, necklace: true, skin: '#D19A72', skin2: '#BD8660', skirt: { c: C.pink, d: C.pinkDark, b: C.gold } },
};
// Hetalben (50s): friendly rental shop owner near Aarti's office, Ahmedabad. Not the cast's Hetal ben from Surat.
const HETALBEN = { hairStyle: 'bun', top: '#7A1F3D', topD: '#5C1730', pallu: '#E8C25E', border: C.gold, sindoor: true, necklace: true, wide: true, skin: '#B97A55', skin2: '#A66A47', skirt: { c: '#7A1F3D', d: '#5C1730', b: C.gold, w: 215 } };

// helpers
const NOSKIRT = o => Object.assign({}, o, { skirt: null, pants: null });    // waist-up version of a look
const dress = (look, change) => Object.assign({}, look, change);             // same person, new outfit or detail

// Kavita (30s): owns a lehenga rental shop. Busy, soft-hearted, said yes to every bargain until she learned. (Kavita reel)
const KAVITA = {
  shop: { top: C.marigold, topD: '#C9821E', pallu: C.red, border: C.gold, hairStyle: 'braid', skin: '#A86B48', skin2: '#93593A', necklace: true, skirt: { c: C.red, d: C.redDark, b: C.gold, w: 210 } },
  night: { top: '#8C6BA8', topD: '#6E5089', pallu: '#B8A0CC', border: C.goldTan, hairStyle: 'braid', skin: '#A86B48', skin2: '#93593A', glasses: true, skirt: { c: '#6E5089', d: '#54396B', b: C.goldTan, w: 210 } },
  mall: { top: C.teal, topD: C.tealDark, pallu: '#F2C14E', border: C.gold, hairStyle: 'braid', skin: '#A86B48', skin2: '#93593A', skirt: { c: C.tealDark, d: '#174A47', b: C.gold, w: 210 } },
};

// Meena (30s-40s): runs a lehenga rental shop in Ahmedabad. Hardworking, tired of WhatsApp photos; learns to put her stock online. (Meena ki dukaan)
const MEENA = {
  shop: { top: C.emerald, topD: C.emeraldDark, pallu: C.pink, border: C.gold, hairStyle: 'bun', skin: '#C08460', skin2: '#A86E4E', sindoor: true, necklace: true, skirt: { c: C.pink, d: C.pinkDark, b: C.gold, w: 210 } },
  night: { top: '#E0A33A', topD: '#C08728', pallu: '#F2C14E', border: C.red, hairStyle: 'bun', skin: '#C08460', skin2: '#A86E4E', sindoor: true, skirt: { c: '#C08728', d: '#9A6A1E', b: C.red, w: 210 } },
};
// Meena's husband (40s): calm, asks the simple question that matters.
const PATI = { male: true, top: '#3D6B8C', topD: '#2E536D', skin: '#A86B48', skin2: '#93593A', hair: '#2A1A14' };

// Papa (50s-60s): has run his rental shop since 1998. Proud, warm, trusts face-to-face. Beti (20s): his daughter,
// puts the shop online. (Papa aur beti)
const PAPA = {
  shop: { male: true, mustache: true, hair: '#8F8A84', top: '#E8D3A5', topD: '#C9AE6A', skin: '#A86B48', skin2: '#93593A', embroidery: true },
  young: { male: true, mustache: true, hair: C.hair, top: '#E8D3A5', topD: '#C9AE6A', skin: '#A86B48', skin2: '#93593A', embroidery: true },
  night: { male: true, mustache: true, glasses: true, hair: '#8F8A84', top: '#5B8A3A', topD: '#476F2D', skin: '#A86B48', skin2: '#93593A' },
};
const BETI = { hairStyle: 'pony', top: C.teal, topD: C.tealDark, pallu: '#F2C14E', border: C.gold, skin: '#B9784F', skin2: '#A0663F', bangles: false, skirt: { c: C.tealDark, d: '#174A47', b: C.gold, w: 200 } };

// Anokhi Didi (30s): on-screen presenter who talks to camera ("Toh guys…"). Brand maroon kurta, gold dupatta.
// (Lehenga 2X, 2026-11-18; owner to confirm the name and look before she becomes the channel's face.)
const DIDI = { top: C.red, topD: C.redDark, pallu: C.gold, border: C.goldTan, hairStyle: 'long', skin: '#C98B62', skin2: '#B9784F', necklace: true, embroidery: true, skirt: { c: C.redDark, d: '#2b0001', b: C.gold, w: 210 } };

// Hemaben (40s): rental shop owner, confident and practical; works out the numbers on a chalkboard. Glasses,
// marigold kurta with maroon dupatta. (Ek lehenge ka hisaab, 2026-11-18)
const HEMABEN = { hairStyle: 'bun', glasses: true, top: C.marigold, topD: '#C9821E', pallu: C.red, border: C.gold, sindoor: true, necklace: true, skin: '#B07150', skin2: '#9A6143', skirt: { c: C.red, d: C.redDark, b: C.gold, w: 205 } };
// Hareshbhai (50s): careful, slightly doubtful rental shop owner; asks every question before he says yes. Glasses,
// moustache, rust kurta. Neha (20s): friendly Anokhi Reet team member who answers shop owners' questions. Ponytail,
// cream kurta, maroon dupatta. (Sawal bahut hain, 2026-11-19)
const HARESH = { male: true, mustache: true, glasses: true, wide: true, hair: '#4A3C34', top: '#B5532E', topD: '#8E3F22', skin: '#A8704C', skin2: '#93603F', embroidery: true };
const NEHA = { hairStyle: 'pony', top: '#F3E3C0', topD: '#E0C99A', pallu: C.red, border: C.gold, skin: '#C98B62', skin2: '#B9784F', bindi: false, bangles: false, skirt: { c: C.redDark, d: '#2b0001', b: C.gold, w: 195 } };
// Nisha (30s): a homemaker in Surat with 12 lehengas in her almirah; learns to rent them out. Blue kurta, braid. (Nisha's almirah)
const NISHA = { top: '#4F86C6', topD: '#3A6AA3', pallu: '#F2C14E', border: C.gold, hairStyle: 'braid', skin: '#D19A72', skin2: '#BD8460', sindoor: true, skirt: { c: '#3A6AA3', d: '#2C527F', b: C.gold, w: 205 } };

// Komal (20s): a young woman shopping for a reception outfit, shown as two versions of herself: Purani Komal goes
// shop to shop (marigold kurta), Smart Komal looks on Anokhi Reet first (pink kurta). (Dukaan-dukaan ki bhaag-daud, 2026-11-19)
const KOMAL = {
  purani: { hairStyle: 'long', top: C.marigold2, topD: '#D9A52E', pallu: '#E26A8A', border: C.red, skin: '#C98B62', skin2: '#B9784F', skirt: { c: '#D9A52E', d: '#B8862F', b: C.red, w: 190 } },
  smart: { hairStyle: 'long', top: C.pink, topD: C.pinkDark, pallu: '#F4B9C8', border: C.gold, necklace: true, skin: '#C98B62', skin2: '#B9784F', skirt: { c: C.pinkDark, d: '#8E2E4A', b: C.gold, w: 190 } },
};

// Rekhaben (40s): rental shop owner who priced everything cheap, then learned to set a fair rent. Green saree, yellow
// pallu. Jignaben (40s): her confident neighbour across the street. Deep blue saree, gold pallu. (Rent kam rakha, 2026-11-19)
const REKHA = { hairStyle: 'bun', top: '#5B8A3A', topD: '#476F2D', pallu: '#F2C14E', border: C.red, sindoor: true, skin: '#B9784F', skin2: '#A0663F', skirt: { c: '#476F2D', d: '#365622', b: C.gold, w: 205 } };
const JIGNA = { hairStyle: 'bun', top: '#3A4E8C', topD: '#2C3C6E', pallu: C.gold, border: C.red, sindoor: true, necklace: true, skin: '#C98B62', skin2: '#B9784F', skirt: { c: '#2C3C6E', d: '#1F2B52', b: C.gold, w: 205 } };

// Bhaveshbhai (40s-50s): calm, clever rental shop owner who keeps one premium lehenga that rarely rents, on purpose.
// Plum kurta with gold embroidery. Chintu (late teens): his quick, chatty helper. Orange tee. (Mehenga lehenga, 2026-11-19)
const BHAVESH = { male: true, mustache: true, wide: true, hair: '#3A2A22', top: '#7A3B6B', topD: '#5E2C52', skin: '#A8704C', skin2: '#93603F', embroidery: true };
const CHINTU = { male: true, hair: '#1E1410', top: '#E9772E', topD: '#C25E1E', skin: '#C98B62', skin2: '#B9784F' };

// Kavya (25-30): a young woman whose cupboard is full but has "nothing to wear"; finds a new look on Anokhi Reet. Lilac
// kurti. Mummy (50s): her mother, says the famous line. Orange saree, greying bun. (Cupboard full, 2026-11-20)
const KAVYA = { hairStyle: 'long', top: '#9B6FC4', topD: '#7D54A6', pallu: '#F2C14E', border: C.gold, skin: '#C98B62', skin2: '#B9784F', bindi: true, skirt: { c: '#7D54A6', d: '#5F3E82', b: C.gold, w: 190 } };
const MUMMY = { hairStyle: 'greybun', top: '#D96C3B', topD: '#B5532E', pallu: C.gold, border: C.red, sindoor: true, skin: '#B9784F', skin2: '#A0663F', skirt: { c: '#B5532E', d: '#8E3F22', b: C.gold, w: 205 } };

// Shital (late 20s): a young rental shop owner who learns that fewer, better options sell. Teal kurti, coral dupatta.
// Khushi (20s): a customer who can't decide when shown too much. Yellow top. (3 options, 2026-11-20)
const SHITAL = { hairStyle: 'braid', top: C.teal, topD: C.tealDark, pallu: '#F28C6B', border: C.gold, skin: '#C98B62', skin2: '#B9784F', earrings: true, skirt: { c: C.tealDark, d: '#174A47', b: C.gold, w: 195 } };
const KHUSHI = { hairStyle: 'pony', top: '#F2C14E', topD: '#D9A52E', pallu: '#E26A8A', border: C.red, skin: '#D19A72', skin2: '#BD8460', bangles: false, skirt: { c: '#D9A52E', d: '#B8862F', b: C.red, w: 190 } };
// Meenaben (40s): a busy rental shop owner who used to send 30 photos to every customer; now she sends one link.
// Plum kurta, marigold dupatta, bun with gajra. (Ek link, poori dukaan, 2026-11-23)
const MEENABEN = { hairStyle: 'bun', gajra: true, top: '#7A3E6E', topD: '#5E2D55', pallu: C.marigold, border: C.gold, skin: '#B97A55', skin2: '#A0663F', sindoor: true, earrings: true, necklace: true, skirt: { c: '#5E2D55', d: '#45203F', b: C.gold, w: 210 } };
// Maheshbhai (40s-50s): rental shop owner, not online; customers find him only by his board. Teal kurta, glasses.
// Kiranben (30s-40s): rental shop owner next door, listed on Anokhi Reet; calm, smiling. Marigold kurti, red dupatta.
// (Do dukaan, do kahaniyan, 2026-11-23)
const MAHESH = { male: true, mustache: true, glasses: true, hair: '#4A3A30', top: '#2F7A6B', topD: '#235C51', skin: '#A86B48', skin2: '#93593A', embroidery: true };
const KIRAN = { hairStyle: 'braid', top: C.marigold, topD: '#C9821E', pallu: '#C0262D', border: C.gold, skin: '#C08460', skin2: '#A86E4E', sindoor: true, earrings: true, skirt: { c: '#A3262A', d: '#7A1B2A', b: C.gold, w: 205 } };
// Ishita (20s): a wedding guest who rents a heavy maroon lehenga on a small budget; everyone guesses it cost a fortune.
// (Mausi is the cast's MAUSI.) (Asli price, 2026-11-24)
const ISHITA = {
  wedding: { hairStyle: 'long', top: '#7A1B2A', topD: '#5E1420', pallu: C.gold, border: C.gold, skin: '#C98B62', skin2: '#B9784F', earrings: true, necklace: true, bindi: true, skirt: { c: '#7A1B2A', d: '#5E1420', b: C.gold, w: 225 } },
  home: { hairStyle: 'pony', top: '#4F86C6', topD: '#3A6AA3', skin: '#C98B62', skin2: '#B9784F', earrings: true, bindi: true, skirt: { c: '#F2EADF', d: '#D8CDBE', b: '#D8CDBE', w: 170 } },
};
// Riddhi (30s): a mother whose son outgrows every wedding outfit after one wear; she lists them for rent from home.
// Krupa (30s): another mother in the same city, panicking before a wedding next week. (₹6,000 ki sherwani, 2026-11-24)
const RIDDHI = { hairStyle: 'bun', top: '#B83A6B', topD: '#922B53', pallu: '#F2B8C6', border: C.gold, sindoor: true, earrings: true, skin: '#C08460', skin2: '#A86E4E', skirt: { c: '#922B53', d: '#6E1F3E', b: C.gold, w: 200 } };
const KRUPA = { hairStyle: 'long', top: '#4E8F6A', topD: '#3A6E50', pallu: '#F2C14E', border: C.red, sindoor: true, earrings: true, skin: '#B07150', skin2: '#9A6143', skirt: { c: '#3A6E50', d: '#2B5440', b: C.gold, w: 195 } };
// The cast's first kids (use stand(…, .5) next to adults at .8): Vihaan (5), Riddhi's son, and Krupa's son (4).
// Kids are men's looks with no moustache: a sherwani = buttons + sleeveTo (long sleeves) + pants (hem = its length).
const VIHAAN = {
  tight: { male: true, top: '#F2E2C4', topD: '#D9C39A', buttons: true, sleeveTo: 0, skin: '#C98B62', skin2: '#B9784F', pants: { c: '#FFF8EC', hem: 55 } }, // the outgrown sherwani
  home: { male: true, top: '#F2A33A', topD: '#D9862A', skin: '#C98B62', skin2: '#B9784F', pants: { c: '#3E6FA8', d: '#2E5A8C', hem: 40 } },
};
const KRUPA_BETA = {
  vest: { male: true, top: '#FFFFFF', topD: '#E8E2D8', skin: '#B07150', skin2: '#9A6143', hair: '#3A2418', pants: { c: '#7FA893', d: '#5E8C74', hem: 30 } },
  sherwani: { male: true, top: '#F2E2C4', topD: '#D9C39A', buttons: true, sleeveTo: .95, skin: '#B07150', skin2: '#9A6143', hair: '#3A2418', pants: { c: '#FFF8EC', hem: 190 } }, // Riddhi's sherwani, his size
};
// Riya (20s): a friendly presenter from the Anokhi Reet team who talks straight to the camera (to shop owners).
// Brand-maroon kurti, gold dupatta, open long hair. (Rental dukaan hai? Customer kahan hain?, 2026-11-24)
const RIYA = { hairStyle: 'long', top: C.red, topD: C.redDark, pallu: C.gold, border: '#B8862F', earrings: true, skin: '#D19A72', skin2: '#BD8460', bangles: true, skirt: { c: C.redDark, d: C.maroonDeep, b: C.gold, w: 195 } };
// Inspector Bindiya (30s): a playful crime-show detective who "investigates" shopping habits. Beige trench coat,
// brown fedora, short hair, big bindi. (Shaadi season ka sabse bada scam, 2026-11-24)
const BINDIYA = { hairStyle: 'short', top: '#C9A46A', topD: '#A8844E', lapels: '#A8844E', hat: '#6B4A2A', skin: '#C08460', skin2: '#A86E4E', earrings: true, bangles: false, pants: { c: '#3B3A48', d: '#2B2A36', hem: 240 } };
// Jay (20s): the smart friend who wears a new sherwani at every wedding (all rented) and rents out his own wedding
// sherwani. Harsh (20s, glasses): his friend, the narrator. Mitesh (20s, broad, moustache): his other friend.
// (Har shaadi mein nayi sherwani, 2026-11-24)
const JAY_BASE = { male: true, skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F', buttons: true, sleeveTo: .95 };
const JAY = {
  maroon: dress(JAY_BASE, { top: '#7A1B2A', topD: '#5E1420', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
  ivory: dress(JAY_BASE, { top: '#F2E7D0', topD: '#D9C9A6', embroidery: true, pants: { c: '#E8D3A5', d: '#C9AE6A', hem: 260 } }),
  bandhgala: dress(JAY_BASE, { top: '#24242B', topD: '#16161A', pants: { c: '#24242B', d: '#16161A', hem: 120 } }),
  jodhpuri: dress(JAY_BASE, { top: '#2F4F9A', topD: '#233C78', pants: { c: '#E8D3A5', d: '#C9AE6A', hem: 120 } }),
  casual: { male: true, skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F', top: '#4F86C6', topD: '#3A6AA3', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 40 } },
};
const HARSH = { male: true, glasses: true, top: '#E07B39', topD: '#B95F25', skin: '#B97A55', skin2: '#A66A47', hair: '#2A1A14', pants: { c: '#F2EADF', hem: 150 } };
const MITESH = { male: true, wide: true, mustache: true, top: '#3A8F6E', topD: '#2B6E54', skin: '#A86B48', skin2: '#93593A', hair: '#1E140F', pants: { c: '#F2EADF', hem: 150 } };
// Prachi (20s): the bride's sister and narrator; her darzi's "kal pakka" never comes. Morning (towel on her hair),
// the peach lehenga she found nearby, and home. Rameshbhai (50s): the darzi, measuring tape round his neck, always
// smiling, always "kal pakka". (Darzi ne kaha: "Kal pakka!", 2026-11-24)
const PRACHI = {
  morning: { hairStyle: 'long', towel: '#FFFFFF', top: '#9CC5B0', topD: '#7FA893', skin: '#D19A72', skin2: '#BD8460', bangles: false, earrings: false, pants: { c: '#F4B9C8', d: '#E09AAE', hem: 60 } },
  lehenga: { hairStyle: 'long', top: '#F6B48F', topD: '#E0956C', pallu: '#FFE3CF', border: C.gold, necklace: true, earrings: true, skin: '#D19A72', skin2: '#BD8460', skirt: { c: '#F6B48F', d: '#E0956C', b: C.gold } },
  home: { hairStyle: 'pony', top: '#7A4FA0', topD: '#5D3A7E', skin: '#D19A72', skin2: '#BD8460', bangles: false, skirt: { c: '#F2EADF', d: '#D8CDBE', b: '#D8CDBE', w: 170 } },
};
const RAMESH = { male: true, glasses: true, mustache: true, hair: '#6E6A66', top: '#F2EADF', topD: '#D8CDBE', tape: true, skin: '#A86B48', skin2: '#93593A', pants: { c: '#B9B2A8', d: '#9E978D', hem: 150 } };
// Jhalak (20s): a bride who quietly books her friend's outfits on rent so nobody is left out. Maya (20s): the quiet
// bridesmaid who couldn't afford four new outfits; she shines at every function. The six bridesmaids (Hetvi, Palak,
// Saloni, Vrunda, Meera, Disha) wear pink at the wedding (the dress code). (Dulhan ka dress code, 2026-11-26)
const JHALAK = {
  prep: { hairStyle: 'bun', gajra: true, top: '#E26A8A', topD: '#C24E70', pallu: '#F7C548', border: C.red, skin: '#D19A72', skin2: '#BD8460', earrings: true, skirt: { c: '#C24E70', d: '#9E3A58', b: C.gold, w: 195 } },
  bride: { hairStyle: 'bun', gajra: true, top: '#B3122E', topD: '#8A0E24', pallu: '#F2A08F', border: C.gold, necklace: true, embroidery: true, skin: '#D19A72', skin2: '#BD8460', earrings: true, skirt: { c: '#B3122E', d: '#8A0E24', b: C.gold } },
};
const MAYA_BASE = { hairStyle: 'braid', skin: '#B97A55', skin2: '#A66A47', earrings: true };
const MAYA = {
  home: dress(MAYA_BASE, { top: '#A89A86', topD: '#8E8170', bangles: false, skirt: { c: '#8E8170', d: '#76695A', b: '#A89A86', w: 180 } }),
  haldi: dress(MAYA_BASE, { top: '#F7C548', topD: '#D9A52E', pallu: '#F2A33A', border: C.red, skirt: { c: '#F7C548', d: '#D9A52E', b: C.red, w: 200 } }),
  mehendi: dress(MAYA_BASE, { top: C.emerald, topD: C.emeraldDark, pallu: '#A6D3B0', border: C.gold, necklace: true, skirt: { c: C.emerald, d: C.emeraldDark, b: C.gold } }),
  sangeet: dress(MAYA_BASE, { top: '#7A4FA0', topD: '#5D3A7E', pallu: '#C9A6E8', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#7A4FA0', d: '#5D3A7E', b: C.gold } }),
  shaadi: dress(MAYA_BASE, { top: '#E8708F', topD: '#C9556F', pallu: '#FFD3DE', border: C.gold, embroidery: true, necklace: true, gajra: true, hairStyle: 'bun', skirt: { c: '#E8708F', d: '#C9556F', b: C.gold } }),
};
// the six bridesmaids at the wedding (pink dress code), name → look
const BRIDESMAIDS = [['Hetvi', '#F49AB8', 'long', '#D19A72'], ['Palak', '#D9577A', 'pony', '#C98B62'], ['Saloni', '#F6B4C8', 'bun', '#E2B08A'], ['Vrunda', '#C2456D', 'braid', '#B97A55'], ['Meera', '#FF8FA3', 'short', '#D9A07A'], ['Disha', '#E26A8A', 'long', '#C08460']]
  .map(([name, c, hs, skin]) => ({ name, look: { hairStyle: hs, top: c, topD: c, pallu: '#FFE3EC', border: C.gold, skin, earrings: true, skirt: { c, d: c, b: C.gold, w: 190 } } }));
// Aarav (late 20s): a groom whose seven friends all wear rented sherwanis, and whose own sherwani gets booked before
// the wedding ends. His squad: Kunal, Meet, Dhruv, Yash, Neel, Rohan, Parth (seven sherwani colours). Mama ji and
// Fua ji: the uncles who do the maths. (Dulhe ke 7 dost, 7 alag sherwani, 2026-11-26)
const AARAV = { male: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', safa: '#C0262D', top: '#F2E2C4', topD: '#C9A24A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } };
const GROOM_SQUAD = [['Kunal', '#7A1B2A', '#B97A55', {}], ['Meet', '#F2E7D0', '#D19A72', { glasses: true }], ['Dhruv', '#24365E', '#A86B48', { mustache: true }], ['Yash', '#24242B', '#C98B62', {}],
  ['Neel', C.emerald, '#B07150', { glasses: true }], ['Rohan', '#D9A52E', '#D9A07A', { mustache: true }], ['Parth', '#6E1F3E', '#C08460', {}]]
  .map(([name, c, skin, extra]) => ({ name, look: Object.assign({ male: true, skin, skin2: skin, hair: '#1E140F', top: c, topD: c, buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 240 } }, extra) }));
const MAMAJI = { male: true, wide: true, mustache: true, glasses: true, hair: '#8F8A84', top: '#B5532E', topD: '#8E3F22', skin: '#A86B48', skin2: '#93593A', pants: { c: '#F2EADF', hem: 150 } };
const FUAJI = { male: true, mustache: true, hair: '#5A5550', top: '#3D5A80', topD: '#2E4663', skin: '#C08460', skin2: '#A86E4E', pants: { c: '#F2EADF', hem: 150 } };
// Ishani (20s): the stylish cousin who goes viral at every wedding (all looks rented; she rents out her old ones).
// Nidhi (20s): her cousin and the narrator. Badi Mummy (50s): the aunt who's sure it's all sponsored.
// (Cousin har shaadi ki photo mein viral, 2026-11-26)
const ISHANI_BASE = { hairStyle: 'long', skin: '#D9A07A', skin2: '#C48A66', earrings: true, necklace: true };
const ISHANI = {
  // the four wedding looks, drawn from the teammate's references (2026-11-26): Shaadi lehenga, Mehendi sharara,
  // Sangeet gown, Reception saree
  pastel: dress(ISHANI_BASE, { top: '#E8D3A5', topD: '#CDB585', pallu: '#EADBB8', border: C.gold, embroidery: true, skirt: { c: '#8E2A3E', d: '#6E1F30', b: C.gold, w: 225 } }), // maroon lehenga, beige blouse and dupatta
  mint: dress(ISHANI_BASE, { top: '#B5B74E', topD: '#999B3A', pallu: '#D6336C', border: '#F2C14E', bangles: true, pants: { c: '#D6336C', d: '#B02556', flare: true, print: '#F2C14E', hem: 130 } }), // olive kurti, pink floral sharara, pink dupatta
  gown: dress(ISHANI_BASE, { top: '#F4A0B8', topD: '#E3839F', pallu: '#F4A0B8', border: '#E8C25E', embroidery: true, skirt: { c: '#FFF6F2', d: '#F2D4DC', b: '#E8708F', w: 240 } }), // white-and-pink flared gown
  saree: dress(ISHANI_BASE, { top: '#12596B', topD: '#0D4655', pallu: '#12596B', border: '#C9B27A', necklace: false, drape: { c: '#156A80', b: '#C9B27A' }, skirt: { c: '#12596B', d: '#0D4655', b: '#C9B27A', w: 150 } }), // teal saree, gold border
  home: dress(ISHANI_BASE, { top: '#E26A8A', topD: '#C24E70', necklace: false, skirt: { c: '#F2EADF', d: '#D8CDBE', b: '#D8CDBE', w: 170 } }),
};
const NIDHI = { hairStyle: 'pony', glasses: true, top: '#4F86C6', topD: '#3A6AA3', skin: '#C08460', skin2: '#A86E4E', earrings: true, bangles: false, skirt: { c: '#3A6AA3', d: '#2E5A8C', b: '#D8CDBE', w: 180 } };
const BADI_MUMMY = { hairStyle: 'greybun', top: '#7A3E6E', topD: '#5E2D55', pallu: C.marigold, border: C.gold, sindoor: true, glasses: true, wide: true, skin: '#B97A55', skin2: '#A0663F', skirt: { c: '#5E2D55', d: '#45203F', b: C.gold, w: 210 } };
// Kinjal (late 20s): a modern young wife who rents a new outfit for every function. Nirav (around 30): her husband
// who rents out his wedding sherwani. Each suspects the other. (Pati-patni dono ka ek secret, 2026-11-27)
const KINJAL_BASE = { hairStyle: 'long', skin: '#D19A72', skin2: '#BD8460', earrings: true, hoops: true, mangalsutra: true, sindoor: true };
const KINJAL = {
  home: dress(KINJAL_BASE, { top: '#F08A6C', topD: '#D46E52', bangles: false, pants: { c: '#3E5C8A', d: '#2E4A72', hem: 150 } }), // coral kurti, jeans
  yellow: dress(KINJAL_BASE, { top: '#F7C548', topD: '#D9A52E', pallu: '#F2A33A', border: C.red, embroidery: true, skirt: { c: '#F7C548', d: '#D9A52E', b: C.red } }),
  purple: dress(KINJAL_BASE, { top: '#6E3FA0', topD: '#55307E', pallu: '#6E3FA0', border: C.gold, drape: { c: '#7A4FA0', b: C.gold }, skirt: { c: '#6E3FA0', d: '#55307E', b: C.gold, w: 160 } }),
  red: dress(KINJAL_BASE, { top: '#C0262D', topD: '#97151B', pallu: '#F7C548', border: C.gold, pants: { c: '#C0262D', d: '#97151B', flare: true, print: C.gold, hem: 130 } }),
};
const NIRAV_BASE = { male: true, hairStyle: 'quiff', beard: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F' };
const NIRAV = {
  home: dress(NIRAV_BASE, { top: '#4F7CAC', topD: '#3B6390', collar: '#E8EEF4', pants: { c: '#C9B79C', d: '#B09D80', hem: 30 } }), // collared shirt, chinos
  sherwani: dress(NIRAV_BASE, { top: '#F2E2C4', topD: '#C9A24A', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
};
// Kabir (mid 20s): "Repeat wala ladka" who wore one maroon sherwani to three weddings, then rented a royal blue one.
// His three friends (orange, green, purple kurtas), Tanvi (his crush, pink suit) and a wedding photographer.
// (Repeat wala ladka, 2026-11-27)
const KABIR_BASE = { male: true, hairStyle: 'quiff', skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F' };
const KABIR = {
  maroon: dress(KABIR_BASE, { top: '#7A1B2A', topD: '#5C1220', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
  blue: dress(KABIR_BASE, { top: '#2F4FB0', topD: '#22398A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
  home: dress(KABIR_BASE, { top: '#5E8C4A', topD: '#476F37', collar: '#E8EEF4', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } }),
};
const KABIR_DOST = [['Sahil', '#E8822E', '#D9A07A', { mustache: true }], ['Manav', '#3E8E4A', '#B97A55', { glasses: true }], ['Jigar', '#7A4FA0', '#C08460', { beard: true }]]
  .map(([name, c, skin, extra]) => ({ name, look: Object.assign({ male: true, skin, skin2: skin, hair: '#1E140F', top: c, topD: c, buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 220 } }, extra) }));
const TANVI = { hairStyle: 'long', top: '#F08AAE', topD: '#D9668E', pallu: '#FFD3E2', border: C.gold, earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', pants: { c: '#F6B4C8', d: '#E89AB2', hem: 150 } };
const PHOTOGRAPHER = { male: true, hat: '#2E2E33', skin: '#A86B48', skin2: '#93593A', hair: '#1E140F', top: '#2E2E33', topD: '#1F1F24', pants: { c: '#3B3A48', d: '#2B2A36', hem: 30 } };

// Priya (20s): buys a new lehenga for every wedding, until she starts renting. Long hair, rose kurti. (Lehenga almirah)
const PRIYA = {
  home: { top: '#E26A8A', topD: '#B94D6D', pallu: '#F7C548', border: C.gold, hairStyle: 'long', skin: '#C98B62', skin2: '#B9784F', bangles: true, skirt: { c: '#B94D6D', d: '#93394F', b: C.gold, w: 200 } },
  lehenga: { top: C.lehenga, topD: C.lehengaDark, pallu: '#E8C25E', border: '#B8862F', embroidery: true, necklace: true, hairStyle: 'long', skin: '#C98B62', skin2: '#B9784F', skirt: {} },
};
// Shreya (late 20s): the beti who lists her wedding lehenga for rent instead of selling it. Sudha (Mummy, 50s): wanted
// to sell it, then brings her own fifteen sarees to list. (Beta, inki bhi photo achhi kheechna, 2026-11-28)
const SHREYA = { hairStyle: 'pony', top: '#F49AB8', topD: '#D9779A', pallu: '#FFE3EC', border: C.gold, earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F', pants: { c: '#FFE3EC', d: '#F2C8D6', hem: 150 } };
const SUDHA = { hairStyle: 'bun', top: '#E8822E', topD: '#C9661E', pallu: '#F2A33A', border: C.red, sindoor: true, earrings: true, bangles: true, wide: true, skin: '#B97A55', skin2: '#A0663F', hair: '#3A2A22', drape: { c: '#E8822E', b: C.red }, skirt: { c: '#E8822E', d: '#C9661E', b: C.red, w: 200 } };

// Jigneshbhai (40s): a small rental shop owner in Surat ("Jalaram Rental"). Patient, tired, then quietly proud. (Dukaan ka secret)
const JIGNESH = { male: true, mustache: true, top: '#4E7F6B', topD: '#3B6353', skin: '#A86B48', skin2: '#93593A', hair: C.hair, embroidery: true };
// A college girl (20s) who checks shops on her phone first. Ponytail, blue kurti, cream skirt for standing shots.
const COLLEGE_GIRL = { hairStyle: 'pony', top: '#3E8EC4', topD: '#2F6E99', pallu: '#F2C14E', border: C.gold, skin: '#D19A72', skin2: '#BD8460', bindi: false, bangles: false, skirt: { c: '#E8D3A5', d: '#C9AE6A', b: C.gold, w: 170 } };
// The showroom owner across the road (50s): glasses, dark blazer.
const SHOWROOM_SETH = { male: true, glasses: true, wide: true, top: '#2E2E3A', topD: '#1E1E28', skin: '#C08460', skin2: '#A86E4E', hair: '#3B2418' };
// Jay's blue kurta for the chai tapri (Jay bhai, new version, 2026-11-28)
JAY.kurta = dress(JAY_BASE, { top: '#3B6FB5', topD: '#2C5592', buttons: true, sleeveTo: .9, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } });
// Ira (late 20s): counts her almari (outfits worn once) and lists them all for rent. Her Mummy (50s), green suit.
// (Almari itni khaali kyun lag rahi hai?, 2026-11-29)
const IRA = { hairStyle: 'long', top: '#7A4FA0', topD: '#5D3A7E', pallu: '#E9D8F5', border: C.gold, earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', pants: { c: '#E9D8F5', d: '#D6C2E6', hem: 150 } };
const IRA_MUMMY = { hairStyle: 'bun', top: '#3E8E4A', topD: '#2F6E39', pallu: '#BFE3C4', border: C.gold, wide: true, sindoor: true, earrings: true, bangles: true, glasses: true, skin: '#B97A55', skin2: '#A0663F', hair: '#3A2A22', pants: { c: '#BFE3C4', d: '#A6CFAC', hem: 150 } };
// Neha (late 20s, cast id NEHA_L; not the team member NEHA): saw a girl at a wedding in her own lehenga, rented from
// her. The pink-lehenga girl (PINK_GIRL). (Aapko mera lehenga pasand aaya? Rent par liya hai!, 2026-11-29)
const NEHA_L_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F' };
const NEHA_L = {
  suit: dress(NEHA_L_BASE, { top: '#3E6FB5', topD: '#2E5790', pallu: '#CFE0F5', border: C.gold, pants: { c: '#CFE0F5', d: '#B5CBE6', hem: 150 } }),
  lehenga: dress(NEHA_L_BASE, { top: '#F06A9A', topD: '#D04F80', pallu: '#FFD3E2', border: C.gold, embroidery: true, skirt: { c: '#F06A9A', d: '#D04F80', b: C.gold, w: 190 } }),
};
const PINK_GIRL = { hairStyle: 'bun', earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', top: '#F06A9A', topD: '#D04F80', pallu: '#FFD3E2', border: C.gold, embroidery: true, skirt: { c: '#F06A9A', d: '#D04F80', b: C.gold, w: 190 } };
// The groom who narrates "Dulha main tha…" (cast id DULHA_D: cream sherwani, red safa) and his younger brother Karan
// (royal blue sherwani on rent; a tee at home). (Dulha main tha, 2026-11-29)
const DULHA_D = { male: true, safa: '#C0262D', mustache: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#F2E2C4', topD: '#C9A24A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } };
const KARAN_BASE = { male: true, hairStyle: 'quiff', skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F' };
const KARAN = {
  home: dress(KARAN_BASE, { top: '#F2A33A', topD: '#D9862A', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } }),
  blue: dress(KARAN_BASE, { top: '#2F4FB0', topD: '#22398A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
};
// the groom at home after the wedding (no sherwani): green shirt and jeans (Dulha main tha, video 2, 2026-11-29)
const DULHA_D_HOME = { male: true, mustache: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#5E8C4A', topD: '#476F37', collar: '#E8EEF4', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } };
// Dev and Anjali (late 20s): an engaged couple who rent their 4 pre-wedding-shoot looks instead of buying 8 outfits.
// (2 ghante ka shoot… ₹80,000 ke outfits?, 2026-11-30)
const DEV_BASE = { male: true, hairStyle: 'quiff', beard: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F' };
const DEV = {
  home: dress(DEV_BASE, { top: '#3B6FB5', topD: '#2C5592', collar: '#E8EEF4', pants: { c: '#C9B79C', d: '#B09D80', hem: 30 } }),
  traditional: dress(DEV_BASE, { top: '#F2E2C4', topD: '#C9A24A', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
  suit: dress(DEV_BASE, { top: '#24242B', topD: '#16161A', lapels: '#3A3A44', pants: { c: '#24242B', d: '#16161A', hem: 40 } }),
  indo: dress(DEV_BASE, { top: '#1F7A4D', topD: '#165C39', buttons: true, sleeveTo: .95, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 120 } }),
  kurta: dress(DEV_BASE, { top: '#F2C14E', topD: '#D9A52E', buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
};
const ANJALI_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#D9A07A', skin2: '#C48A66' };
const ANJALI = {
  home: dress(ANJALI_BASE, { top: '#F08A6C', topD: '#D46E52', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 150 } }),
  traditional: dress(ANJALI_BASE, { top: '#C0262D', topD: '#97151B', pallu: '#F2A08F', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 220 } }),
  gown: dress(ANJALI_BASE, { top: '#C9A6E8', topD: '#A984CF', pallu: '#C9A6E8', border: '#E8C25E', skirt: { c: '#E9D8F5', d: '#C9A6E8', b: '#A984CF', w: 240 } }),
  indo: dress(ANJALI_BASE, { top: '#F2C14E', topD: '#D9A52E', pallu: '#1F7A4D', border: C.gold, pants: { c: '#1F7A4D', d: '#165C39', flare: true, print: C.gold, hem: 130 } }),
  saree: dress(ANJALI_BASE, { top: '#F06A9A', topD: '#D04F80', pallu: '#F06A9A', border: C.gold, drape: { c: '#F06A9A', b: C.gold }, skirt: { c: '#F06A9A', d: '#D04F80', b: C.gold, w: 150 } }),
};
// Mehul (mid 20s): "Photo se gayab ladka", always hidden in group photos, until a mustard bandhgala; and the tall Mama
// ji who blocks him. (Photo se gayab ladka, 2026-11-30)
const MEHUL_BASE = { male: true, hairStyle: 'quiff', glasses: true, skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F' };
const MEHUL = {
  kurta: dress(MEHUL_BASE, { top: '#E8DCC0', topD: '#CDBF9E', buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } }),
  bandhgala: dress(MEHUL_BASE, { top: '#D9A52E', topD: '#B8861E', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 120 } }),
};
const TALL_MAMA = { male: true, wide: true, mustache: true, glasses: true, hair: '#5A5550', top: '#6E1F3E', topD: '#521630', buttons: true, skin: '#A86B48', skin2: '#93593A', pants: { c: '#F2EADF', hem: 200 } };
// Ishita (cast id ISHITA_B; not ISHITA from "Teen shaadi"): the bride's sister with a new rented look for each of the
// 7 functions. Didi (the bride) is JHALAK.bride; Mummy is SUDHA. (Dulhan ki behen ka 7-din ka schedule, 2026-11-30)
const ISHITA_B_BASE = { hairStyle: 'pony', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F' };
const ISHITA_B = {
  home: dress(ISHITA_B_BASE, { top: '#7FB3D5', topD: '#5E95BB', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 150 } }),
  mehendi: dress(ISHITA_B_BASE, { top: '#5E8C4A', topD: '#476F37', pallu: '#F2C14E', border: C.gold, pants: { c: '#3E8E4A', d: '#2F6E39', flare: true, print: '#F2C14E', hem: 130 } }),
  haldi: dress(ISHITA_B_BASE, { top: '#F7C548', topD: '#D9A52E', pallu: '#F2A33A', border: C.red, pants: { c: '#FFF1B8', d: '#E8D58A', hem: 150 } }),
  sangeet: dress(ISHITA_B_BASE, { top: '#6E3FA0', topD: '#55307E', pallu: '#C9A6E8', border: C.gold, embroidery: true, skirt: { c: '#7A4FA0', d: '#5D3A7E', b: '#E8E8F0', w: 210 } }),
  shaadi: dress(ISHITA_B_BASE, { top: '#C0262D', topD: '#97151B', pallu: '#F2A08F', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 215 } }),
  reception: dress(ISHITA_B_BASE, { top: '#C9CED4', topD: '#AEB5BD', pallu: '#E8EBEF', border: '#FFFFFF', necklace: true, skirt: { c: '#DDE1E6', d: '#B8BEC6', b: '#FFFFFF', w: 235 } }),
  pagphera: dress(ISHITA_B_BASE, { top: '#F06A9A', topD: '#D04F80', pallu: '#F06A9A', border: C.gold, drape: { c: '#F06A9A', b: C.gold }, skirt: { c: '#F06A9A', d: '#D04F80', b: C.gold, w: 150 } }),
  puja: dress(ISHITA_B_BASE, { top: '#E8822E', topD: '#C9661E', pallu: '#F7C548', border: C.red, pants: { c: '#FFE3C2', d: '#F2C89A', hem: 150 } }),
};
// Mansi (20s): in the same pink lehenga in every friend's wedding story, until she rents a lavender one; Diya (20s), her
// friend with a new (rented) look at every wedding. (Har story mein wahi outfit, 2026-11-30)
const MANSI_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460' };
const MANSI = {
  pink: dress(MANSI_BASE, { top: '#F49AB8', topD: '#D9779A', pallu: '#FFD3E2', border: C.gold, embroidery: true, skirt: { c: '#F49AB8', d: '#D9779A', b: C.gold, w: 210 } }),
  lavender: dress(MANSI_BASE, { top: '#B9A2E0', topD: '#9A82C9', pallu: '#E6DCF7', border: '#E8C25E', embroidery: true, necklace: true, skirt: { c: '#C9B5EC', d: '#A58CD6', b: '#E8C25E', w: 225 } }),
  home: dress(MANSI_BASE, { top: '#F2C14E', topD: '#D9A52E', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 150 } }),
};
const DIYA_BASE = { hairStyle: 'bun', earrings: true, bangles: true, skin: '#C08460', skin2: '#A86E4E', glasses: false };
const DIYA = {
  mehendi: dress(DIYA_BASE, { top: '#5E8C4A', topD: '#476F37', pallu: '#F2C14E', border: C.gold, pants: { c: '#3E8E4A', d: '#2F6E39', flare: true, print: '#F2C14E', hem: 130 } }),
  sangeet: dress(DIYA_BASE, { top: '#C9CED4', topD: '#AEB5BD', pallu: '#E8EBEF', border: '#FFFFFF', necklace: true, embroidery: true, skirt: { c: '#DDE1E6', d: '#B8BEC6', b: '#F8D36A', w: 235 } }),
  shaadi: dress(DIYA_BASE, { top: '#7A1B2A', topD: '#5C1220', pallu: '#E8C25E', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#7A1B2A', d: '#5C1220', b: C.gold, w: 220 } }),
  home: dress(DIYA_BASE, { top: '#2F7F7A', topD: '#22605C', pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } }),
};
// Kunal (late 20s): "Blazer Bhai", the same black blazer at every office function, then a rented royal blue
// Indo-western; Rohit (late 20s), the colleague who teased him and booked the blazer for his interview. (Blazer bhai, 2026-12-01)
const KUNAL_BASE = { male: true, hairStyle: 'quiff', skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F' };
const KUNAL = {
  blazer: dress(KUNAL_BASE, { top: '#24242B', topD: '#16161A', lapels: '#3A3A44', collar: '#F2F4F7', pants: { c: '#2E3238', d: '#22262B', hem: 40 } }),
  indo: dress(KUNAL_BASE, { top: '#2F4FB0', topD: '#22398A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 160 } }),
  home: dress(KUNAL_BASE, { top: '#7FB3D5', topD: '#5E95BB', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } }),
};
const ROHIT_BASE = { male: true, mustache: true, glasses: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1E140F' };
const ROHIT = {
  office: dress(ROHIT_BASE, { top: '#F2C14E', topD: '#D9A52E', collar: '#FFF6DA', pants: { c: '#3B3A48', d: '#2B2A36', hem: 30 } }),
  blazer: dress(ROHIT_BASE, { top: '#24242B', topD: '#16161A', lapels: '#3A3A44', collar: '#F2F4F7', pants: { c: '#2E3238', d: '#22262B', hem: 40 } }),
};
// Sangeet ka matching drama (2026-12-01): Riddhi the organiser cousin (RIDDHI_C; not RIDDHI the mother), nine more
// cousins (COUSINS, everyday looks; MATCH() puts any of them in the matching pink-gold sangeet set), the choreographer
// (CHOREO) and the rental shop owner Prakashbhai (PRAKASH).
const RIDDHI_C = { hairStyle: 'pony', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F', top: '#2F7F7A', topD: '#22605C', pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } };
const COUSINS = [['long', '#E8822E', '#D19A72'], ['bun', '#7FB3D5', '#C08460'], ['short', '#F06A9A', '#D9A07A'], ['braid', '#5E8C4A', '#B97A55'], ['pony', '#F2C14E', '#C98B62'],
  ['long', '#7A4FA0', '#A86B48'], ['bun', '#3E6FB5', '#D19A72'], ['short', '#C0262D', '#C08460'], ['pony', '#8AA0B8', '#D9A07A']]
  .map(([hs, c, skin]) => ({ hairStyle: hs, earrings: true, skin, skin2: skin, top: c, topD: c, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } }));
// MATCH(look, i): the same baby-pink lehenga choli in four designs: polka dots, leheriya, sequins, heavy border (teammate, 2026-12-01)
const MATCH_DESIGNS = [{ pattern: 'polka', pc: '#FFFFFF' }, { pattern: 'leheriya', pc: '#FFFFFF' }, { pattern: 'sequin', pc: '#FFF6D6' }, { pattern: 'border', pc: '#F8D36A', b: '#D9A52E' }];
const MATCH = (o, i = 0) => Object.assign({}, o, { top: '#F8C8D8', topD: '#E9A9C0', pallu: '#FCE4EC', border: '#E8C25E', embroidery: true, pants: undefined, skirt: Object.assign({ c: '#F8C8D8', d: '#E9A9C0', b: '#E8C25E', w: 200 }, MATCH_DESIGNS[i % 4]) });
const CHOREO = { male: true, hairStyle: 'quiff', hat: false, skin: '#B97A55', skin2: '#A0663F', hair: '#1E140F', top: '#24242B', topD: '#16161A', pants: { c: '#3B3A48', d: '#2B2A36', hem: 30 } };
const PRAKASH = { male: true, wide: true, mustache: true, glasses: true, hair: '#5A5550', skin: '#A86B48', skin2: '#93593A', top: '#F2E7D0', topD: '#D9C9A6', buttons: true, pants: { c: '#F2EADF', hem: 150 } };
// Season mein dukaan full (2026-12-01): Rameshbhai the rental-shop owner (RAMESH_SHOP; not the tailor RAMESH), his son
// Kartik (KARTIK), the customer who comes in ready to try (SHOPPER_F) and a crowd of customers (SHOPPERS).
const RAMESH_SHOP = { male: true, wide: true, mustache: true, hair: '#3A2A22', skin: '#A86B48', skin2: '#93593A', top: '#E8D3A5', topD: '#C9AE6A', buttons: true, pants: { c: '#F2EADF', hem: 150 } };
const KARTIK = { male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#2F7F7A', topD: '#22605C', collar: '#E8EEF4', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } };
const SHOPPER_F = { hairStyle: 'long', earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', top: '#F06A9A', topD: '#D04F80', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 150 } };
const SHOPPERS = [['bun', '#7FB3D5', '#C08460', 0], ['pony', '#F2C14E', '#D9A07A', 0], [null, '#5E8C4A', '#B97A55', 1], ['long', '#C9A6E8', '#C98B62', 0], [null, '#E8822E', '#A86B48', 1], ['short', '#8AA0B8', '#D19A72', 0]]
  .map(([hs, c, skin, m]) => m ? { male: true, skin, skin2: skin, hair: '#1E140F', top: c, topD: c, collar: '#F2F4F7', pants: { c: '#3B3A48', d: '#2B2A36', hem: 30 } }
    : { hairStyle: hs, earrings: true, skin, skin2: skin, top: c, topD: c, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } });
// Bhaiya ki shaadi, mera budget sirf ₹3,000 (2026-12-01): Aman (college student, AMAN: home + his four function looks),
// his Papa (PAPA_A, 50s; not PAPA the shop owner) and Bhaiya the groom (BHAIYA_G).
const AMAN_BASE = { male: true, hairStyle: 'quiff', skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F' };
const AMAN = {
  home: dress(AMAN_BASE, { top: '#E8822E', topD: '#C96A1E', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } }),
  haldi: dress(AMAN_BASE, { top: '#F7D23A', topD: '#D9A52E', embroidery: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 220 } }),
  mehendi: dress(AMAN_BASE, { top: '#5E9C4A', topD: '#467A36', embroidery: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 220 } }),
  sangeet: dress(AMAN_BASE, { top: '#6E3FA0', topD: '#55307E', buttons: true, embroidery: true, sleeveTo: .95, necklace: true, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 160 } }),
  shaadi: dress(AMAN_BASE, { top: '#8E1B22', topD: '#6E1418', buttons: true, embroidery: true, sleeveTo: .95, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
};
const PAPA_A = { male: true, mustache: true, glasses: true, hair: '#8F8A84', skin: '#B97A55', skin2: '#A0663F', top: '#E8D3A5', topD: '#C9AE6A', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } };
const BHAIYA_G = { male: true, safa: '#C0262D', mustache: true, skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F', top: '#F2E2C4', topD: '#C9A24A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } };
// Photographer ne mera lehenga pehchaan liya (2026-12-01): Pooja (late 20s; green suit, her teal-gold engagement lehenga),
// the wedding photographer in a cap (PHOTOG_CAP; the fedora one is PHOTOGRAPHER) and three brides who rented her
// lehenga (BRIDES_T: three faces, the same teal lehenga).
const POOJA_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F' };
const POOJA = {
  suit: dress(POOJA_BASE, { top: '#3E9A5E', topD: '#2E7A48', pallu: '#CDEBD6', border: C.gold, pants: { c: '#CDEBD6', d: '#B2D9BE', hem: 150 } }),
  lehenga: dress(POOJA_BASE, { top: '#1F8A8A', topD: '#166B6B', pallu: '#F3D58A', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#1F8A8A', d: '#166B6B', b: C.gold, w: 195, pattern: 'border', pc: '#E8C25E' } }),
};
const TEAL_LEH = { c: '#1F8A8A', d: '#166B6B', dupatta: '#F3D58A' };
const PHOTOG_CAP = { male: true, cap: '#C0262D', beard: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1E140F', top: '#2E2E33', topD: '#1F1F24', pants: { c: '#5C6B7A', d: '#46525E', hem: 30 } };
const BRIDES_T = [['bun', '#D19A72'], ['long', '#A86B48'], ['braid', '#E0AE86']]
  .map(([hs, skin]) => Object.assign({}, POOJA.lehenga, { hairStyle: hs, skin, skin2: skin, sindoor: true, necklace: true }));
// Bhaiya ki girlfriend ne mera lehenga pehna tha (2026-12-01): Sneha (blue suit; her pink sangeet lehenga), Bhaiya
// Rohan (ROHAN, maroon kurta), his girlfriend Kavya (KAVYA_G; KAVYA is someone else) in Sneha's pink lehenga, and
// their Mummy (MUMMY_S, a cameo; MUMMY is another family's).
const SNEHA_BASE = { hairStyle: 'pony', earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460' };
const SNEHA = {
  suit: dress(SNEHA_BASE, { top: '#3E6FB5', topD: '#2E5790', pallu: '#CFE0F5', border: C.gold, pants: { c: '#CFE0F5', d: '#B5CBE6', hem: 150 } }),
  lehenga: dress(SNEHA_BASE, { hairStyle: 'bun', top: '#F06A9A', topD: '#D04F80', pallu: '#FFD3E2', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#F06A9A', d: '#D04F80', b: C.gold, w: 195, pattern: 'border', pc: '#F8D36A' } }),
};
const PINK_LEH_S = { c: '#F06A9A', d: '#D04F80', dupatta: '#FFD3E2' };
const ROHAN = { male: true, hairStyle: 'quiff', mustache: true, skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F', top: '#8E1B22', topD: '#6E1418', embroidery: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 220 } };
const KAVYA_G = Object.assign({}, SNEHA.lehenga, { hairStyle: 'long', skin: '#E0AE86', skin2: '#C99470' });
const MUMMY_S = { hairStyle: 'greybun', glasses: true, top: '#7A4FA0', topD: '#5D3A7E', pallu: C.gold, border: C.red, sindoor: true, necklace: true, skin: '#C08460', skin2: '#A86E4E', skirt: { c: '#5D3A7E', d: '#47295F', b: C.gold, w: 205 } };
// Sneha at the wedding (teammate, 2026-12-01): a royal-blue lehenga with gold, hair open
SNEHA.wedding = dress(SNEHA_BASE, { hairStyle: 'long', top: '#2F4FB0', topD: '#22398A', pallu: '#F3D58A', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#2F4FB0', d: '#22398A', b: C.gold, w: 195, pattern: 'sequin', pc: '#F8D36A' } });
// Mehendi artist ne poochha (2026-12-01): Krupa (KRUPA_M; KRUPA is someone else) in a yellow suit at the mehendi and
// her green sharara in the flashback; Shabnam the mehendi artist (SHABNAM, maroon kurti, mehendi cone); three brides
// in Krupa's green sharara (BRIDES_S)
const KRUPA_M_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F' };
const KRUPA_M = {
  suit: dress(KRUPA_M_BASE, { top: '#F2C14E', topD: '#D9A52E', pallu: '#FCE7A8', border: C.red, pants: { c: '#F8EBC0', d: '#E8D79E', hem: 150 } }),
  // a real sharara (teammate, 2026-12-01: "looks like a lehenga"): long green kurti over knee-flare legs (pants flare + knee)
  sharara: dress(KRUPA_M_BASE, { top: '#3E9A5E', topD: '#2E7A48', pallu: '#F8D36A', border: C.gold, embroidery: true, necklace: true, pants: { c: '#3E9A5E', d: '#2E7A48', flare: true, knee: true, print: '#F8D36A', hem: 200 } }),
};
const GREEN_SHARARA = { c: '#3E9A5E', d: '#2E7A48', dupatta: '#F8D36A' };
const SHABNAM = { hairStyle: 'braid', earrings: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', top: '#8E1B22', topD: '#6E1418', pallu: '#F2C14E', border: C.gold, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } };
const BRIDES_S = [['bun', '#D19A72'], ['long', '#A86B48'], ['braid', '#E0AE86']]
  .map(([hs, skin]) => Object.assign({}, KRUPA_M.sharara, { hairStyle: hs, skin, skin2: skin, sindoor: true }));
// Inspector Patel (40s-50s): a serious police inspector with a notebook whose own wife turns out to be a customer
// (look option police: true) (Chori ho gayi, 2026-12-02)
const INSPECTOR = { male: true, police: true, mustache: true, wide: true, hair: '#2A1A14', skin: '#A86B48', skin2: '#93593A',
  top: '#C9A86A', topD: '#A88A4E', pants: { c: '#B59457', d: '#9C7D44', hem: 30 } };
// Ishita (20s, not `ISHITA` or `ISHITA_B`): the calm daughter who put the family's lehenge on rent (Chori ho gayi)
const ISHITA_P = { hairStyle: 'pony', earrings: true, skin: '#C98B62', skin2: '#B9784F', top: '#7A4FA0', topD: '#5D3A7E',
  pallu: '#D9B8F0', border: '#B28BD0', pants: { c: '#5D3A7E', d: '#47295F', hem: 170 } };
// Papa in a white kurta-pajama (the cast's Papa) (Chori ho gayi)
const PAPA_W = dress(PAPA.shop, { top: '#FBF7EF', topD: '#E6DFD2', embroidery: false, pants: { c: '#FBF7EF', d: '#E6DFD2', hem: 200 } });
// Aakash (late 20s): a groom whose tailor-made sherwani tears on the wedding morning; rents a royal one nearby
// (Dulha gayab, 2026-12-02)
const AAKASH_BASE = { male: true, hairStyle: 'quiff', skin: '#C08A62', skin2: '#A87250', hair: '#1E140F' };
const AAKASH = {
  kurta: dress(AAKASH_BASE, { top: '#F2EADF', topD: '#D8CDBE', pants: { c: '#F2EADF', d: '#D8CDBE', hem: 200 } }),
  cream: dress(AAKASH_BASE, { top: '#F2E2C4', topD: '#C9A24A', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
  royal: dress(AAKASH_BASE, { top: '#7A1420', topD: '#5A0E18', buttons: true, embroidery: true, sleeveTo: .95, necklace: true, safa: '#C0262D', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 260 } }),
};
// Chacha ji (50s), the groom's uncle who searches the parking lot with a torch (Dulha gayab)
const CHACHA = { male: true, mustache: true, hair: '#3A302A', skin: '#B97A55', skin2: '#A0663F', top: '#2F6FB0', topD: '#24578C', pants: { c: '#F2EADF', d: '#D8CDBE', hem: 200 } };
// Pandit ji (60s): saffron kurta, yellow angavastram, tilak (look option tilak: true) (Dulha gayab)
const PANDIT = { male: true, tilak: true, hair: '#8F8A84', skin: '#A86B48', skin2: '#93593A', top: '#F28C28', topD: '#D4701A', pallu: '#F7C548', border: C.red, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 230 } };
// The bride's father (50s): glasses, grey hair, cream kurta, pink safa (Dulha gayab)
const SASUR = { male: true, mustache: true, glasses: true, hair: '#8F8A84', skin: '#C08460', skin2: '#A86E4E', top: '#E8D3A5', topD: '#C9AE6A', safa: '#E8578C', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } };
// Hareshbhai's son (20s, not `KARTIK`): lists his father's shop on Anokhi Reet (Ek hi gali, 2026-12-02)
const HARESH_BETA = { male: true, skin: '#B47A55', skin2: '#9E6646', hair: '#1E140F', top: '#1F8A8A', topD: '#166B6B', collar: '#E8EEF4', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } };
// Ravi sir (40s): a TV quiz-show host in a navy suit (Quiz time, 2026-12-02)
const RAVI = { male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#24305E', topD: '#1A2347', lapels: '#1A2347', collar: '#FFFFFF', pants: { c: '#24305E', d: '#1A2347', hem: 30 } };
// Meera (late 20s, not `BRIDESMAIDS[4]`): the quiz contestant who rents all three function looks (Quiz time)
const MEERA_Q_BASE = { hairStyle: 'long', earrings: true, skin: '#D19A72', skin2: '#BD8460' };
const MEERA_Q = {
  home: dress(MEERA_Q_BASE, { top: '#F08A6C', topD: '#D46E52', pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 160 } }),
  mehendi: dress(MEERA_Q_BASE, { top: '#3E9A5E', topD: '#2E7A48', pallu: '#F8D36A', border: C.gold, pants: { c: '#3E9A5E', d: '#2E7A48', flare: true, knee: true, print: C.gold, hem: 190 } }),
  sangeet: dress(MEERA_Q_BASE, { top: '#7A4FA0', topD: '#5D3A7E', pallu: '#D9B8F0', border: C.gold, embroidery: true, skirt: { c: '#7A4FA0', d: '#5D3A7E', b: C.gold } }),
  shaadi: dress(MEERA_Q_BASE, { top: C.lehenga, topD: C.lehengaDark, pallu: '#E8C25E', border: C.gold, embroidery: true, necklace: true, skirt: { c: C.lehenga, d: C.lehengaDark, b: C.gold } }),
};
// Prakashbhai standing (the cast's `PRAKASH` with white pajamas) (Quiz time)
const PRAKASH_S = dress(PRAKASH, { pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } });
// Rinkal (30s): kept saying "kabhi toh pehnungi" about her orange lehenga for four years, then put it on rent
// (Kabhi toh pehnungi, 2026-12-03)
const RINKAL = { hairStyle: 'long', sindoor: true, mangalsutra: true, earrings: true, skin: '#C98B62', skin2: '#B9784F', top: '#2F7F7A', topD: '#22605C', pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 160 } };
// Rinkal's husband (30s), who teases her from the doorway (Kabhi toh pehnungi)
const RINKAL_PATI = { male: true, beard: true, skin: '#B47A55', skin2: '#9E6646', hair: '#1E140F', top: '#8F98AC', topD: '#737C90', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 30 } };
// The orange lehenga and the bride who danced all night in it at her sangeet (Kabhi toh pehnungi)
const ORANGE_LEH = { c: '#F28C28', d: '#D4701A', b: C.gold, dupatta: '#F7C548' };
const BRIDE_O = { hairStyle: 'bun', gajra: true, sindoor: true, necklace: true, earrings: true, skin: '#D19A72', skin2: '#BD8460', top: '#F28C28', topD: '#D4701A', pallu: '#F7C548', border: C.red, embroidery: true, skirt: { c: '#F28C28', d: '#D4701A', b: C.gold, w: 215 } };
// Diya (20s), the groom's sister: six outfits for her Bhai's wedding, kept two and put four on rent; purple kurta
// (Bhai ki shaadi ke 6 outfit, 2026-12-04)
const DIYA_B = { hairStyle: 'pony', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#7A4FA0', topD: '#5D3A7E', pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 160 } };
// Diya's Bhabhi (late 20s), the new bride of the house, who says "rent pe de de"; red suit with a gold dupatta
const BHABHI_D = { hairStyle: 'bun', sindoor: true, mangalsutra: true, earrings: true, bangles: true, skin: '#D9A07A', skin2: '#C48A66', hair: '#16100C', top: '#C8283A', topD: '#A01E2E', pallu: '#E8C25E', border: C.gold, pants: { c: '#C8283A', d: '#A01E2E', hem: 150 } };
// Dhwani (late 20s), a new bahu at her sasural's first family wedding; .home = mint kurti, .lehenga = the peach
// lehenga she rents (Sasural ki pehli shaadi, 2026-12-04)
const DHWANI_BASE = { hairStyle: 'long', sindoor: true, mangalsutra: true, earrings: true, bangles: true, skin: '#D6A07C', skin2: '#C08A66', hair: '#16100C' };
const DHWANI = {
  home: dress(DHWANI_BASE, { top: '#8CC7B0', topD: '#6BA890', pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 160 } }),
  lehenga: dress(DHWANI_BASE, { top: '#F6A98E', topD: '#E08A6F', pallu: '#F8D8C8', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#F6A98E', d: '#E08A6F', b: C.gold, w: 200 }, drape: { c: '#F8C7B4', b: C.gold } })
};
// Dhwani's husband (not KUNAL), works on his laptop at home
const KUNAL_D = { male: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#5B7FA6', topD: '#46668A', pants: { c: '#3E4A5E', d: '#2E3848', hem: 30 } };
// Ushaben (50s), Dhwani's saasu maa: grey bun, green silk saree
const USHABEN = { hairStyle: 'greybun', sindoor: true, necklace: true, bangles: true, earrings: true, skin: '#C08460', skin2: '#A86E4E', top: '#2F7A4A', topD: '#225C37', pallu: '#E8C25E', border: C.gold, skirt: { c: '#2F7A4A', d: '#225C37', b: C.gold, w: 205 }, drape: { c: '#2F7A4A', b: C.gold } };
// Mitali (late 20s): rented out her red wedding lehenga, and its bookings paid for Mummy's specs, a month of gym, a
// weekend trip and her sister's gift; .home = pink kurta, .gym = tee and track pants, .trip = denim jacket
// (Mere lehenge ne kya-kya dilaya, 2026-12-04)
const MITALI_BASE = { hairStyle: 'long', sindoor: true, mangalsutra: true, earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#16100C' };
const MITALI = {
  home: dress(MITALI_BASE, { top: '#E8578C', topD: '#C23F70', pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 160 } }),
  gym: dress(MITALI_BASE, { hairStyle: 'pony', earrings: false, top: '#3A3F48', topD: '#2A2E35', pants: { c: '#2E3238', d: '#22262B', hem: 20 } }),
  trip: dress(MITALI_BASE, { top: '#5B7FA6', topD: '#46668A', collar: '#F2F4F7', pants: { c: '#3E4A5E', d: '#2E3848', hem: 20 } })
};
// Mitali's Mummy (50s; not MUMMY): green saree drawn as a flared skirt, gets new specs from the first booking
const MUMMY_MT = { hairStyle: 'greybun', sindoor: true, necklace: true, bangles: true, earrings: true, skin: '#C08460', skin2: '#A86E4E', top: '#2F7A4A', topD: '#225C37', pallu: '#E8C25E', border: C.gold, skirt: { c: '#2F7A4A', d: '#225C37', b: C.gold, w: 205 } };
// Riya (teen; not RIYA), Mitali's chhoti behen in a blue top
const RIYA_M = { hairStyle: 'pony', earrings: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F', top: '#3E8EC4', topD: '#2F6E99', pants: { c: '#2E4A72', d: '#22385A', hem: 20 } };

// Boss ne Instagram pe pakad liya (2026-12-04): Prerna (late 20s), took one day's leave for her cousin's wedding and
// wore three rented looks (.office kurti, .mehendi green sharara, .sangeet sequin lehenga, .reception silver gown);
// her boss Mr. Shah (MR_SHAH, 50s, glasses, grey hair, tie; MR_SHAH_NG = glasses off); three colleagues (COLLEAGUES_P)
const PRERNA_BASE = { hairStyle: 'long', earrings: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const PRERNA = {
  office: dress(PRERNA_BASE, { top: '#6FA8C8', topD: '#5089AB', embroidery: true, pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 150 } }),
  mehendi: dress(PRERNA_BASE, { top: '#3E9A5E', topD: '#2E7A48', pallu: '#F8D36A', border: C.gold, embroidery: true, necklace: true, pants: { c: '#3E9A5E', d: '#2E7A48', flare: true, knee: true, print: '#F8D36A', hem: 200 } }),
  sangeet: dress(PRERNA_BASE, { top: '#D94A8C', topD: '#B23570', pallu: '#F4B9D2', border: C.gold, necklace: true, bangles: true, skirt: { c: '#D94A8C', d: '#B23570', b: C.gold, w: 205, pattern: 'sequin', pc: '#FFE7A0' } }),
  reception: dress(PRERNA_BASE, { hairStyle: 'bun', top: '#C9CED6', topD: '#A8AEB8', necklace: true, earrings: true, skirt: { c: '#C9CED6', d: '#A8AEB8', b: '#EEF1F5', w: 190, pattern: 'sequin', pc: '#FFFFFF' } }),
};
const MR_SHAH = { male: true, glasses: true, mustache: true, hairStyle: 'short', hair: '#8E8A86', skin: '#C08460', skin2: '#A86E4E', top: '#DCE8F2', topD: '#BFD0DE', collar: '#FFFFFF', tie: '#8E1F2C', pants: { c: '#3B3A48', d: '#2B2A36', hem: 30 } };
const MR_SHAH_NG = dress(MR_SHAH, { glasses: false });
const COLLEAGUES_P = [
  { male: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1E140F', top: '#F2C14E', topD: '#D9A52E', collar: '#FFF6DA', pants: { c: '#3B3A48', d: '#2B2A36', hem: 30 } },
  { hairStyle: 'pony', earrings: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F', top: '#9B6BC4', topD: '#7E52A6', pants: { c: '#2E3238', d: '#22262B', hem: 40 } },
  { hairStyle: 'bun', glasses: true, earrings: true, skin: '#B07856', skin2: '#9A6446', hair: '#16100C', top: '#E8823A', topD: '#C8682A', pallu: '#FCE7A8', border: C.red, pants: { c: '#F8EBC0', d: '#E8D79E', hem: 150 } },
];

// Lehenga mera tha (2026-12-04): Aditi (20s; .home grey hoodie, .lehenga her lavender reception lehenga, rented out),
// Tanvi the influencer (TANVI_I, fictional @style.with.tanvi, not TANVI; wears Aditi's lavender lehenga), Pooja the
// roommate (POOJA_R, not POOJA)
const LAVENDER = { c: '#B9A3DC', d: '#9A82C4', dupatta: '#E6DAF5' };
const ADITI_BASE = { hairStyle: 'long', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const ADITI = {
  home: dress(ADITI_BASE, { top: '#9AA0A8', topD: '#7E858E', collar: '#C9CDD2', pants: { c: '#3E4A5E', d: '#2E3848', hem: 40 } }),
  lehenga: dress(ADITI_BASE, { top: '#B9A3DC', topD: '#9A82C4', pallu: '#E6DAF5', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: '#B9A3DC', d: '#9A82C4', b: C.gold, w: 200, pattern: 'border', pc: '#E8C25E' } }),
};
const TANVI_I = dress(ADITI.lehenga, { hairStyle: 'bun', gajra: true, skin: '#D9A47E', skin2: '#C48E68', hair: '#2A1A12' });
const POOJA_R = { hairStyle: 'pony', glasses: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1E140F', top: '#E8823A', topD: '#C8682A', pants: { c: '#2E4A72', d: '#22385A', hem: 30 } };

// Aunty ki beti ne mera lehenga pehna (2026-12-04): Riya (RIYA_P; not RIYA / RIYA_M), 20s, .home yellow kurti, .lehenga
// her red lehenga (rented out); Pushpa aunty (PUSHPA, the padosan: purple saree, specs, grey bun; funny, not a villain);
// her daughter Krupa (KRUPA_P; not KRUPA / KRUPA_M) in Riya's red lehenga; Krupa's fiance (MANGETAR_K); Riya's Mummy
// (MUMMY_RP)
const RED_LEHENGA = { c: C.lehenga, d: C.lehengaDark, dupatta: '#E8C25E' };
const RIYA_P_BASE = { hairStyle: 'long', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const RIYA_P = {
  home: dress(RIYA_P_BASE, { top: '#F2C14E', topD: '#D9A52E', embroidery: true, pants: { c: '#F8EBC0', d: '#E8D79E', hem: 150 } }),
  lehenga: dress(RIYA_P_BASE, { top: C.lehenga, topD: C.lehengaDark, pallu: '#E8C25E', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: C.lehenga, d: C.lehengaDark, b: C.gold, w: 205, pattern: 'border', pc: '#E8C25E' } }),
};
const PUSHPA = { hairStyle: 'greybun', glasses: true, sindoor: true, bindi: true, necklace: true, bangles: true, earrings: true, wide: true, skin: '#C08460', skin2: '#A86E4E', top: '#7A4FA0', topD: '#5E3A80', pallu: '#C9A6E0', border: C.gold, skirt: { c: '#7A4FA0', d: '#5E3A80', b: C.gold, w: 210 } };
const KRUPA_P = dress(RIYA_P.lehenga, { hairStyle: 'bun', gajra: true, skin: '#D19A72', skin2: '#BD8460', hair: '#22160F' });
const MANGETAR_K = { male: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1E140F', top: '#F2E2C4', topD: '#C9A24A', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 240 } };
const MUMMY_RP = { hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#3A2A20', top: '#2F7A8A', topD: '#225C68', pallu: '#F3D58A', border: C.gold, skirt: { c: '#2F7A8A', d: '#225C68', b: C.gold, w: 200 } };

// Adalat: Customer vs Dukaan (2026-12-04): Judge sahab (JUDGE_S, big moustache, black robe, white bands); Nisha the
// customer (NISHA_C.court / .lehenga; not NISHA); Bhaveshbhai the rental shop owner (BHAVESH_D, full-body; not BHAVESH);
// their two lawyers (VAKIL_N for Nisha, VAKIL_B for Bhaveshbhai)
const JUDGE_S = { male: true, mustache: true, glasses: true, wide: true, hairStyle: 'short', hair: '#9A948E', skin: '#B97A55', skin2: '#A0663F', top: '#1E1E24', topD: '#121216', lapels: '#2E2E36', collar: '#FFFFFF', pants: { c: '#1E1E24', d: '#121216', hem: 220 } };
const NISHA_C_BASE = { hairStyle: 'braid', earrings: true, bindi: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const NISHA_C = {
  court: dress(NISHA_C_BASE, { top: '#2F9C95', topD: '#227A74', pallu: '#F8D36A', border: C.gold, pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 150 } }),
  lehenga: dress(NISHA_C_BASE, { top: C.pink, topD: C.pinkDark, pallu: '#F4B9C8', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: C.pink, d: C.pinkDark, b: C.gold, w: 205, pattern: 'border', pc: '#E8C25E' } }),
};
const BHAVESH_D = { male: true, mustache: true, wide: true, hair: '#3A2A22', skin: '#A8704C', skin2: '#93603F', top: '#7A3B6B', topD: '#5E2C52', embroidery: true, buttons: true, sleeveTo: .95, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 170 } };
const VAKIL_N = { hairStyle: 'bun', glasses: true, earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D', top: '#1E1E24', topD: '#121216', lapels: '#2E2E36', collar: '#FFFFFF', pants: { c: '#1E1E24', d: '#121216', hem: 40 } };
const VAKIL_B = { male: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#1E1E24', topD: '#121216', lapels: '#2E2E36', collar: '#FFFFFF', pants: { c: '#1E1E24', d: '#121216', hem: 40 } };

// Rack number 7 ka lehenga (2026-12-04): Mukeshbhai the rental shop owner (MUKESH_R, 50s, glasses, blue kurta; not
// MUKESH);
// Ishani the customer (ISHANI_R.home; not ISHANI on the sofa / .lehenga = wearing Laali, the red lehenga from rack 7).
// Laali herself is a prop: laaliSVG / laaliFaceSVG in props.js.
const MUKESH_R = { male: true, mustache: true, glasses: true, wide: true, hairStyle: 'short', hair: '#6E6660', skin: '#B07856', skin2: '#98653F', top: '#2F6F8F', topD: '#245770', buttons: true, sleeveTo: .95, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 170 } };
const ISHANI_R_BASE = { hairStyle: 'long', earrings: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' };
const ISHANI_R = {
  home: dress(ISHANI_R_BASE, { top: '#7CC5A8', topD: '#5EA88B', pallu: '#F8E3B8', border: C.gold, pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 150 } }),
  lehenga: dress(ISHANI_R_BASE, { hairStyle: 'bun', gajra: true, top: C.lehenga, topD: C.lehengaDark, pallu: '#E8C25E', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: C.lehenga, d: C.lehengaDark, b: C.gold, w: 205, pattern: 'border', pc: '#E8C25E' } }),
};

// Gym wala bhai, size hi nahi milta (2026-12-04): Vikram the gym guy with a buff body (VIKRAM.gym tee / .tight an
// undersized cream sherwani / .sherwani the maroon one that fits); the sherwani shopkeeper (DUKAANDAR_V); the tailor
// with a tape (DARZI_V); two gym friends (GYM_D1 red tee, GYM_D2 blue tee)
const VIKRAM_BASE = { male: true, buff: true, skin: '#B07856', skin2: '#98653F', hair: '#1A120D' };
const VIKRAM = {
  gym: dress(VIKRAM_BASE, { top: '#2B2B30', topD: '#18181C', pants: { c: '#3E4A5C', d: '#2E3848', hem: 24 } }),
  tight: dress(VIKRAM_BASE, { top: '#E8D3A5', topD: '#C9AE6A', buttons: true, sleeveTo: .55, pants: { c: '#F8EEDC', d: '#E2D3BA', hem: 110 } }),
  sherwani: dress(VIKRAM_BASE, { top: '#7A1F2B', topD: '#5C1520', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#F8EEDC', d: '#E2D3BA', hem: 250 } }),
};
const DUKAANDAR_V = { male: true, wide: true, mustache: true, glasses: true, hairStyle: 'short', hair: '#4A423C', skin: '#C08460', skin2: '#A86E4E', top: '#C9A24A', topD: '#A8842F', buttons: true, sleeveTo: .95, pants: { c: '#F2EADF', d: '#DCD2C4', hem: 170 } };
const DARZI_V = { male: true, glasses: true, tape: true, mustache: true, hairStyle: 'short', hair: '#8A847E', skin: '#B97A55', skin2: '#A0663F', top: '#E8E2D6', topD: '#CFC6B6', sleeveTo: .95, pants: { c: '#5A6270', d: '#454C58', hem: 150 } };
const GYM_D1 = { male: true, buff: true, skin: '#C98B62', skin2: '#B07856', hair: '#2A1A14', top: '#C0262D', topD: '#97151B', pants: { c: '#4A4F58', d: '#383C44', hem: 24 } };
const GYM_D2 = { male: true, buff: true, mustache: true, skin: '#A8704C', skin2: '#93603F', hair: '#1E140F', top: '#2F6FB5', topD: '#22548C', pants: { c: '#2E3440', d: '#22272F', hem: 24 } };

// Lehenga Wrapped 2026 (2026-12-07): Khushi in a white kurta with her phone (KHUSHI_W; not KHUSHI the yellow-top customer)
const KHUSHI_W = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F', top: '#FBF7F0', topD: '#E8E0D2', pallu: '#F4B9C8', border: C.gold, embroidery: true, pants: { c: '#F4B9C8', d: '#E39AAE', hem: 160 } };

// Mera lehenga 9 shaadiyon mein (2026-12-07): young Rajkot Hetal in a sky-blue pyjama set (HETAL_R; not lead HETAL),
// and her Mummy (MUMMY_H, a cameo)
const HETAL_R = { hairStyle: 'bun', earrings: true, skin: '#C98B62', skin2: '#B9784F', hair: '#1E140F', top: '#9FC7E8', topD: '#7FAED6', pants: { c: '#9FC7E8', d: '#7FAED6', hem: 30 } };
const MUMMY_H = { hairStyle: 'greybun', sindoor: true, bangles: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', top: '#C2410C', topD: '#9A330A', pallu: '#F8D36A', border: C.gold, skirt: { c: '#C2410C', d: '#9A330A', b: C.gold, w: 205 } };

// Mera Wedding Season Wrapped 2026 (2026-12-07): Pooja in a coral co-ord set with her phone (round 1: was black), and her seven wedding
// looks (POOJA_W; not POOJA / POOJA_R). POOJA_W.coord, .engagement, .haldi, .mehendi, .sangeet (lavender), .garba, .shaadi, .reception
const POOJA_W_BASE = { hairStyle: 'long', earrings: true, bangles: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const PW_L = (c, d, pallu, o = {}) => dress(POOJA_W_BASE, Object.assign({ top: c, topD: d, pallu, border: C.gold, embroidery: true, necklace: true, skirt: { c, d, b: C.gold, w: 200, pattern: 'border', pc: '#E8C25E' } }, o));
const POOJA_W = {
  coord: dress(POOJA_W_BASE, { top: '#F28C7A', topD: '#D9705F', pants: { c: '#F28C7A', d: '#D9705F', hem: 40 } }),
  engagement: PW_L('#F06A9A', '#D14E80', '#F8D36A'),
  haldi: dress(POOJA_W_BASE, { top: '#F7C548', topD: '#E0A92E', pallu: '#FFF1C2', border: C.gold, embroidery: true, pants: { c: '#FFF1C2', d: '#F2DDA0', hem: 150 } }),
  mehendi: PW_L('#3E9A5E', '#2E7A48', '#F8D36A'),
  sangeet: PW_L('#B9A3DC', '#9A82C4', '#E6DAF5'),
  garba: PW_L('#E8822E', '#C8682A', '#2F7A8A'),
  shaadi: PW_L('#C0262D', '#8E1B20', '#F8D36A'),
  reception: PW_L('#1F8A8A', '#166B6B', '#F3D58A'),
};

// Papa: itna mehenga kyun liya (2026-12-07): Nirali (NIRALI_P.home peach kurti / .lehenga), her Papa (PAPA_N, white
// kurta-pyjama, specs; to take his specs off use dress(PAPA_N, { glasses: false }) + the faceSpecsSVG prop),
// her Mummy (MUMMY_N, green saree)
const NIRALI_P_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const NIRALI_P = {
  home: dress(NIRALI_P_BASE, { top: '#F7B38F', topD: '#E39672', pallu: '#FFE3D2', border: C.gold, embroidery: true, pants: { c: '#FFF1E6', d: '#F2DCCB', hem: 150 } }),
  lehenga: dress(NIRALI_P_BASE, { top: '#C0262D', topD: '#8E1B20', pallu: '#F8D36A', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#C0262D', d: '#8E1B20', b: C.gold, w: 200, pattern: 'border', pc: '#E8C25E' } }),
};
const PAPA_N = { male: true, mustache: true, glasses: true, hair: '#8F8A84', skin: '#B07150', skin2: '#9A6143', top: '#FBF7EF', topD: '#E6DFD2', pants: { c: '#FBF7EF', d: '#E6DFD2', hem: 40 } };
const MUMMY_N = { hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, necklace: true, skin: '#B97A55', skin2: '#A0663F', top: '#2F8A4E', topD: '#22693A', pallu: '#F3D58A', border: C.gold, skirt: { c: '#2F8A4E', d: '#22693A', b: C.gold, w: 205 } };

// Dream board vs Real life (2026-12-07): Sakshi (SAKSHI_D.home lounge tee and pyjama / .lehenga, her dream look: sage
// green with a pink dupatta; DREAM_L is the same look for pinCardSVG / mannequins) and her best friend Nidhi (NIDHI_D,
// mustard lehenga; not NIDHI)
const DREAM_L = ['#9CC9A8', '#78AE87', '#F4B9C8'];
const SAKSHI_D_BASE = { hairStyle: 'long', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const SAKSHI_D = {
  home: dress(SAKSHI_D_BASE, { top: '#B9A3DC', topD: '#9A82C4', pants: { c: '#8A8F9A', d: '#6E737E', hem: 40 } }),
  lehenga: dress(SAKSHI_D_BASE, { bindi: true, bangles: true, necklace: true, embroidery: true, top: '#9CC9A8', topD: '#78AE87', pallu: '#F4B9C8', border: C.gold, skirt: { c: '#9CC9A8', d: '#78AE87', b: C.gold, w: 205, pattern: 'border', pc: '#E8C25E' } }),
};
const NIDHI_D = { hairStyle: 'bun', earrings: true, bangles: true, bindi: true, necklace: true, embroidery: true, skin: '#B97A55', skin2: '#A0663F', top: '#E8A317', topD: '#C98A0E', pallu: '#C0262D', border: C.gold, skirt: { c: '#E8A317', d: '#C98A0E', b: C.red, w: 200, pattern: 'border', pc: '#C0262D' } };

// Mummy kharcha mat karo (2026-12-08): Riddhi (RIDDHI_M; not RIDDHI / RIDDHI_C), the daughter in a peach suit; her Mummy
// (MUMMY_RD.cotton simple off-white cotton saree with a thin blue border / .maroon the heavy maroon designer saree); Bhai
// (BHAI_RD, the groom: marigold safa, ivory sherwani). MAROON_SAREE = the saree's colours for props (sareeMannequinSVG).
const RIDDHI_M = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F', top: '#F6B38E', topD: '#DB9470', pallu: '#FFE0CC', border: C.gold, pants: { c: '#FFE0CC', d: '#EFC8AE', hem: 160 } };
const MUMMY_RD_BASE = { hairStyle: 'greybun', sindoor: true, bangles: true, earrings: true, skin: '#B97A55', skin2: '#A0663F' };
const MAROON_SAREE = { c: '#7A1220', d: '#5A0C17', b: C.gold, pallu: '#8E1A2A' };
const MUMMY_RD = {
  cotton: dress(MUMMY_RD_BASE, { top: '#EDE3CF', topD: '#D3C6AC', pallu: '#EDE3CF', border: '#6F93BD', skirt: { c: '#EDE3CF', d: '#D3C6AC', b: '#6F93BD', w: 200, saree: true }, drape: { c: '#EDE3CF', b: '#6F93BD' } }),
  maroon: dress(MUMMY_RD_BASE, { top: MAROON_SAREE.c, topD: MAROON_SAREE.d, pallu: MAROON_SAREE.pallu, border: C.gold, embroidery: true, necklace: true, skirt: { c: MAROON_SAREE.c, d: MAROON_SAREE.d, b: C.gold, w: 205, saree: true }, drape: { c: MAROON_SAREE.pallu, b: C.gold } }),
};
const BHAI_RD = Object.assign({}, BHAIYA_G, { safa: '#E3A83A', top: '#FFF3DA', topD: '#D6B97A', skin: '#B97A55', skin2: '#A0663F' });

// Dost ki shaadi, 1 kurta (2026-12-08): Yash (YASH_R.home crumpled grey tee + jeans / .haldi yellow kurta / .indo black
// Indo-western / .sherwani ivory sherwani / .jodhpuri navy jodhpuri suit), his friends Harsh (HARSH_Y, glasses; not HARSH) and
// Dev (DEV_Y, beard; not DEV) in .home tees / .party kurtas, the groom Rohit (ROHIT_D; not ROHIT), the bride's cousin Pihu
// (PIHU, pink lehenga) and a girl at her overflowing almari for the hook (GIRL_10).
const YASH_BASE = { male: true, hairStyle: 'quiff', skin: '#C68A62', skin2: '#AE7350', hair: '#1E140F' };
const YASH_R = {
  home: dress(YASH_BASE, { top: '#9AA5B1', topD: '#7D8894', pants: { c: '#4A6FA5', d: '#3A5A8A', hem: 30 } }),
  haldi: dress(YASH_BASE, { top: '#F2C14E', topD: '#D9A52E', buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  indo: dress(YASH_BASE, { top: '#24242B', topD: '#16161A', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#24242B', d: '#16161A', hem: 170 } }),
  sherwani: dress(YASH_BASE, { top: '#1F7A4D', topD: '#165C39', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#F6EAD2', d: '#DCCBA8', hem: 260 } }),
  jodhpuri: dress(YASH_BASE, { top: '#1F3260', topD: '#15244A', buttons: true, sleeveTo: .95, pants: { c: '#1F3260', d: '#15244A', hem: 40 } }),
};
const HARSH_Y_BASE = { male: true, glasses: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A14' };
const HARSH_Y = {
  home: dress(HARSH_Y_BASE, { top: '#E07B39', topD: '#B95F25', pants: { c: '#5C6B7A', d: '#46525E', hem: 30 } }),
  party: dress(HARSH_Y_BASE, { top: '#7A4FA0', topD: '#5D3A7E', buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
};
const DEV_Y_BASE = { male: true, beard: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const DEV_Y = {
  home: dress(DEV_Y_BASE, { top: '#2F8A4E', topD: '#22693A', pants: { c: '#C9B79C', d: '#B09D80', hem: 30 } }),
  party: dress(DEV_Y_BASE, { top: '#2F7A8A', topD: '#225C68', buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
};
const ROHIT_D = Object.assign({}, BHAIYA_G, { safa: '#C0262D', skin: '#B97A55', skin2: '#A0663F', top: '#F7E7C6', topD: '#D6B97A' });
const PIHU = { hairStyle: 'long', earrings: true, bangles: true, skin: '#D9A07A', skin2: '#C48A66', top: '#F28CB1', topD: '#D96E96', pallu: '#FFD3E2', border: C.gold, embroidery: true, skirt: { c: '#F28CB1', d: '#D96E96', b: C.gold, w: 190 } };
const GIRL_10 = { hairStyle: 'pony', earrings: true, skin: '#C98B62', skin2: '#B9784F', top: '#F06A9A', topD: '#D24F80', pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 150 } };

// Mansi again (Makeup artist: chauthi baar, 2026-12-09): her wine sangeet lehenga with a gold border, and a mint kurti at home.
MANSI.wine = dress(MANSI_BASE, { top: '#7A1F3D', topD: '#5C1730', pallu: '#E8C25E', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#7A1F3D', d: '#5C1730', b: C.gold, w: 210, pattern: 'border', pc: '#E8C25E' } });
MANSI.mint = dress(MANSI_BASE, { top: '#A8DCC4', topD: '#86C2A6', pallu: '#E4F4EC', border: '#E8C25E', pants: { c: '#F4EFE4', d: '#DED6C4', hem: 150 } });
// Komal the make-up artist (20s): black apron, brush belt, hair in a bun, phone in hand. Not KOMAL (the shopper).
const KOMAL_MUA = { hairStyle: 'bun', top: '#F4B9C8', topD: '#D9919F', apron: '#26262B', brushBelt: '#3A3A42', earrings: true, bangles: false, bindi: false, skin: '#B97A55', skin2: '#A0663F', pants: { c: '#2E2E33', d: '#1F1F24', hem: 150 } };
// 3 girls in Komal's portfolio, each a different look, all in Mansi's wine lehenga
const MUA_GIRLS = [['bun', '#E0AE86'], ['long', '#A86B48'], ['braid', '#C98B62']].map(([hs, sk]) => Object.assign({}, MANSI.wine, { hairStyle: hs, skin: sk, skin2: sk, gajra: hs !== 'long', sindoor: true }));

// Kinjal the cousin (Sangeet se pehle chai, 2026-12-09): 20s, unmarried; a cream lehenga (chai-stained in the story),
// a rented peach lehenga, a simple kurti for the market. Not KINJAL (the young wife).
const KINJAL_C_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F' };
const KINJAL_C = {
  cream: dress(KINJAL_C_BASE, { top: '#F3E6CC', topD: '#DCC9A4', pallu: '#F8EFDD', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#F3E6CC', d: '#DCC9A4', b: C.gold, w: 205, pattern: 'border', pc: '#E8C25E' } }),
  peach: dress(KINJAL_C_BASE, { top: '#F6A98E', topD: '#E08A6F', pallu: '#F8D8C8', border: C.gold, embroidery: true, necklace: true, gajra: true, skirt: { c: '#F6A98E', d: '#E08A6F', b: C.gold, w: 215, pattern: 'border', pc: '#F7C548' } }),
  home: dress(KINJAL_C_BASE, { top: '#5FA8A0', topD: '#468A83', bangles: false, pants: { c: '#F4EFE4', d: '#DED6C4', hem: 150 } }),
};
// Bhumi (20s): Kinjal's cousin in a purple kurti, the one who says "Anokhi Reet dekh".
const BHUMI = { hairStyle: 'pony', top: '#7A4FA0', topD: '#5D3A7E', earrings: true, bangles: false, skin: '#D19A72', skin2: '#BD8460', pants: { c: '#F4EFE4', d: '#DED6C4', hem: 150 } };

// Disha (Aunty: papa ki kamaai, 2026-12-09): 20s, rents a new look for each of 5 weddings; calm, a little cheeky.
// Not BRIDESMAIDS' Disha. Looks: mehendi yellow, sangeet pink, shaadi red, reception navy, sky blue (today).
const DISHA_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F' };
const DISHA_LOOKS = [['#F7C548', '#D9A52E', '#E26A8A'], ['#F49AB8', '#D9779A', '#FFD3E2'], ['#C0262D', '#97151B', '#F2C14E'], ['#1F3260', '#15244A', '#E8C25E'], ['#9CCDEB', '#76AFD3', '#E8F4FB']];
const DISHA_R = {
  mehendi: dress(DISHA_BASE, { top: '#F7C548', topD: '#D9A52E', pallu: '#E26A8A', border: C.red, embroidery: true, skirt: { c: '#F7C548', d: '#D9A52E', b: C.red, w: 205 } }),
  sangeet: dress(DISHA_BASE, { top: '#F49AB8', topD: '#D9779A', pallu: '#FFD3E2', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#F49AB8', d: '#D9779A', b: C.gold, w: 210 } }),
  shaadi: dress(DISHA_BASE, { top: '#C0262D', topD: '#97151B', pallu: '#F2C14E', border: C.gold, embroidery: true, necklace: true, gajra: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 215, pattern: 'border', pc: '#F2C14E' } }),
  reception: dress(DISHA_BASE, { top: '#1F3260', topD: '#15244A', pallu: '#E8C25E', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#1F3260', d: '#15244A', b: C.gold, w: 210 } }),
  sky: dress(DISHA_BASE, { top: '#9CCDEB', topD: '#76AFD3', pallu: '#E8F4FB', border: '#E8C25E', embroidery: true, necklace: true, skirt: { c: '#9CCDEB', d: '#76AFD3', b: '#E8C25E', w: 215, pattern: 'border', pc: '#FFFFFF' } }),
};
// Disha's Mummy: green saree (flared lehenga-style look). Not MUMMY.
const MUMMY_DS = { hairStyle: 'bun', top: '#3E8E5A', topD: '#2E6E45', pallu: '#F2C14E', border: C.gold, sindoor: true, earrings: true, skin: '#B9784F', skin2: '#A0663F', skirt: { c: '#3E8E5A', d: '#2E6E45', b: C.gold, w: 210 } };
// Kokila aunty (50s): loud, orange saree, big bindi, a plate in hand. Her son (20s) in a cream kurta.
const KOKILA = { hairStyle: 'greybun', top: '#E8822E', topD: '#C76A1E', pallu: '#C0262D', border: C.gold, sindoor: true, bindi: 'big', necklace: true, earrings: true, wide: true, skin: '#B07150', skin2: '#9A6143', skirt: { c: '#E8822E', d: '#C76A1E', b: C.red, w: 220 } };
const KOKILA_SON = { male: true, mustache: true, skin: '#B07150', skin2: '#9A6143', hair: '#1E140F', top: '#F2E2C4', topD: '#D9C39A', buttons: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } };

// Ex ki shaadi (2026-12-09): Tanvi (20s) goes to her ex Rohan's wedding, calm and confident. Not TANVI / TANVI_I.
const TANVI_X_BASE = { hairStyle: 'long', earrings: true, skin: '#D9A47E', skin2: '#C48E68', hair: '#2A1A14' };
const TANVI_X = {
  hoodie: dress(TANVI_X_BASE, { top: '#B9A2DB', topD: '#9A82C2', hoodie: true, sleeveTo: 1, bangles: false, pants: { c: '#5A5F6E', d: '#474B57', hem: 20 } }),
  emerald: dress(TANVI_X_BASE, { top: '#1F7A4D', topD: '#165C39', pallu: '#A6D3B0', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: '#1F7A4D', d: '#165C39', b: C.gold, w: 225, pattern: 'border', pc: '#F2C14E' } }),
};
// Simran: the dramatic bestie (pony, pink tee and jeans; a mauve lehenga at the wedding). Neha: the practical one (bun, mustard kurti).
const SIMRAN_X = {
  home: { hairStyle: 'pony', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#F49AB8', topD: '#D9779A', pants: { c: '#3E5F8A', d: '#2E4A6E', hem: 20 } },
  wed: { hairStyle: 'pony', earrings: true, bangles: true, necklace: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#B5739D', topD: '#93587E', pallu: '#F6D3E6', border: C.gold, skirt: { c: '#B5739D', d: '#93587E', b: C.gold, w: 205 } },
};
const NEHA_X = { hairStyle: 'bun', glasses: true, earrings: true, skin: '#B07150', skin2: '#9A6143', hair: '#1E140F', top: '#F2C14E', topD: '#D9A52E', pallu: '#FFF6E6', border: C.red, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 20 } };
// Rohan (the ex, cameo): ivory-gold sherwani and a safa, on stage. His Mummy: pink saree. The dulhan (kept kind and neutral).
const ROHAN_X = { male: true, hairStyle: 'quiff', skin: '#C68A62', skin2: '#AE7350', hair: '#1E140F', top: '#F2E2C4', topD: '#D9C39A', buttons: true, embroidery: true, sleeveTo: .95, safa: '#E26A3A', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 230 } };
const ROHAN_MOM = { hairStyle: 'greybun', glasses: true, top: '#E26A8A', topD: '#C24E70', pallu: '#F6C6D3', border: C.gold, sindoor: true, necklace: true, earrings: true, skin: '#C08460', skin2: '#A86E4E', skirt: { c: '#E26A8A', d: '#C24E70', b: C.gold, w: 210 } };
const PRIYA_X = { hairStyle: 'bun', gajra: true, sindoor: true, necklace: true, earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', top: '#C0262D', topD: '#97151B', pallu: '#F2A08F', border: C.gold, embroidery: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 210 } };

// Photographer influencer (2026-12-09): Riya (late 20s), a new rented designer look at each of 3 weddings. Not RIYA.
const RIYA_I_BASE = { hairStyle: 'long', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const RIYA_I = {
  home: dress(RIYA_I_BASE, { top: '#9AA0A8', topD: '#7E848C', bangles: false, pants: { c: '#3E4A5E', d: '#2E384A', hem: 20 } }),
  mint: dress(RIYA_I_BASE, { top: '#A8E0C8', topD: '#84C7AA', pallu: '#E6F6EE', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: '#A8E0C8', d: '#84C7AA', b: C.gold, w: 215, pattern: 'border', pc: '#FFFFFF' } }),
  saree: dress(RIYA_I_BASE, { hairStyle: 'bun', gajra: true, top: '#C0262D', topD: '#97151B', pallu: '#C0262D', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 200 } }),
  lilac: dress(RIYA_I_BASE, { top: '#C7A6E0', topD: '#A684C4', cape: '#E3D2F2', necklace: true, bangles: true, skirt: { c: '#B793D6', d: '#9A76BC', b: '#E8C25E', w: 205, pattern: 'sequin', pc: '#FFFFFF' } }),
};
// Mehul the wedding photographer: PHOTOG_CAP's look with a green cap (black shirt, big camera)
const MEHUL_P = dress(PHOTOG_CAP, { cap: '#2F8F4E' });

// Shaadi hacks: galti (2026-12-09): Chintu (20s, mustard t-shirt, jeans), his sister Komal (lavender suit, plait; a red
// bought lehenga, and a pink-gold rented one), shopkeeper Seth ji (maroon jacket, big moustache; funny, never greedy).
// Not CHINTU / KOMAL / KOMAL_MUA.
const CHINTU_S = { male: true, hairStyle: 'quiff', skin: '#C98B62', skin2: '#B9784F', hair: '#1E1410', top: '#E8B23A', topD: '#C9951E', pants: { c: '#3E5F8A', d: '#2E4A6E', hem: 20 } };
const KOMAL_S_BASE = { hairStyle: 'braid', earrings: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const KOMAL_S = {
  suit: dress(KOMAL_S_BASE, { top: '#C7B3E6', topD: '#A892CC', pallu: '#F2E6FA', border: C.gold, bangles: true, pants: { c: '#F2E6FA', d: '#D9CCE8', hem: 20 } }),
  red: dress(KOMAL_S_BASE, { top: '#C0262D', topD: '#97151B', pallu: '#E8C25E', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 210 } }),
  pink: dress(KOMAL_S_BASE, { top: '#F49AB8', topD: '#D9779A', pallu: '#F2C14E', border: C.gold, embroidery: true, necklace: true, gajra: true, bangles: true, skirt: { c: '#F49AB8', d: '#D9779A', b: C.gold, w: 215, pattern: 'border', pc: '#F2C14E' } }),
};
const SETH_JI = { male: true, mustache: 'big', wide: true, skin: '#B07150', skin2: '#9A6143', hair: '#6E6A64', top: '#7A1B2A', topD: '#5E1420', buttons: true, sleeveTo: .9, pants: { c: '#F2E2C4', d: '#D9C39A', hem: 200 } };

// Bridal lehenga, doosri dulhan (2026-12-10): Nidhi (late 20s; light blue kurti at home; her maroon bridal lehenga in the
// flashback), her husband Karan (grey t-shirt, short beard) and Pooja, the bride who rented the lehenga (seen only in
// her photo, in the same maroon lehenga). Not NIDHI / NIDHI_D / KARAN / POOJA*.
const NIDHI_B_BASE = { hairStyle: 'long', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const MAROON_BRIDAL = { c: '#8A1C2B', d: '#6A1220', dupatta: '#C0262D' };
const NIDHI_B = {
  home: dress(NIDHI_B_BASE, { top: '#A9CFEA', topD: '#86B3D3', bangles: true, pants: { c: '#F2EEE6', d: '#D9D3C8', hem: 20 } }),
  bride: dress(NIDHI_B_BASE, { hairStyle: 'bun', gajra: true, sindoor: true, top: '#8A1C2B', topD: '#6A1220', pallu: '#C0262D', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: '#8A1C2B', d: '#6A1220', b: C.gold, w: 220, pattern: 'border', pc: '#E8C25E' } }),
};
const KARAN_B = { male: true, hairStyle: 'quiff', beard: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#8C9096', topD: '#72767C', pants: { c: '#3E4A5E', d: '#2E384A', hem: 20 } };
const POOJA_B = dress(NIDHI_B.bride, { hairStyle: 'braid', skin: '#D19A72', skin2: '#BD8460' });

// Pastel lilac squad (2026-12-10): Tanya (the planner, narrator), Isha, Mansi, Zoya, Krupa (the bride's friends) and the
// bride Ananya. Each friend has a home look and a sangeet look in a slightly different lilac shade (same shade family).
// Not TANVI* / MANSI / KRUPA*.
const LILACS = [['#C9A6E4', '#A986C8'], ['#B39DE3', '#9480C6'], ['#D9BCEE', '#BB9DD4'], ['#A98CD6', '#8A6EBA'], ['#CFB4E9', '#B096CE']];
const lilacLook = (base, i, o = {}) => dress(base, Object.assign({ top: LILACS[i][0], topD: LILACS[i][1], pallu: '#F3EAFB', border: '#E8E4F0', embroidery: true, necklace: true, bangles: true,
  skirt: { c: LILACS[i][0], d: LILACS[i][1], b: '#E8E4F0', w: 205, pattern: 'border', pc: '#FFFFFF' } }, o));
const TANYA_L_BASE = { hairStyle: 'pony', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const ISHA_L_BASE = { hairStyle: 'long', earrings: true, skin: '#E0AE86', skin2: '#C9946C', hair: '#2A1A14' };
const MANSI_L_BASE = { hairStyle: 'bun', earrings: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const ZOYA_L_BASE = { hairStyle: 'long', earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#3A2418' };
const KRUPA_L_BASE = { hairStyle: 'braid', earrings: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F' };
const SQUAD_L = {
  tanya: { home: dress(TANYA_L_BASE, { top: '#E8B23A', topD: '#C9951E', pants: { c: '#3E5F8A', d: '#2E4A6E', hem: 20 } }), lilac: lilacLook(TANYA_L_BASE, 0) },
  isha: { home: dress(ISHA_L_BASE, { top: '#2A2A30', topD: '#1C1C22', pants: { c: '#5C6B7A', d: '#46525E', hem: 20 } }), lilac: lilacLook(ISHA_L_BASE, 1) },
  mansi: { home: dress(MANSI_L_BASE, { top: '#2F8F8A', topD: '#22706C', pants: { c: '#F2EEE6', d: '#D9D3C8', hem: 20 } }), lilac: lilacLook(MANSI_L_BASE, 2) },
  zoya: { home: dress(ZOYA_L_BASE, { top: '#F2705E', topD: '#D4574A', pants: { c: '#3E4A5E', d: '#2E384A', hem: 20 } }), lilac: lilacLook(ZOYA_L_BASE, 3) },
  krupa: { home: dress(KRUPA_L_BASE, { top: '#C0262D', topD: '#97151B', pants: { c: '#2A2A30', d: '#1C1C22', hem: 20 } }), lilac: lilacLook(KRUPA_L_BASE, 4) },
};
const ANANYA_L = dress({ hairStyle: 'bun', earrings: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' },
  { gajra: true, top: '#8E3A8C', topD: '#6E2A6C', pallu: '#F2C14E', border: C.gold, embroidery: true, necklace: true, bangles: true, skirt: { c: '#8E3A8C', d: '#6E2A6C', b: C.gold, w: 220, pattern: 'border', pc: '#F2C14E' } });

// Rickshaw chhatha customer (2026-12-10): Rameshbhai (50s, owner of the small galli rental shop "Shree Ram Dresses":
// cream shirt, grey hair, measuring tape round his neck; not RAMESH / RAMESH_SHOP), Sanjaybhai the rickshaw driver (khaki
// uniform and cap, a towel over his shoulder; SANJAY_R.cap / .nocap), and the customers who come in (CUST_RC: two girls and
// a mother).
const RAMESHBHAI_G = { male: true, mustache: true, wide: true, tape: true, hairStyle: 'short', hair: '#8A847E', skin: '#B07856', skin2: '#98653F', top: '#F2EADF', topD: '#D8CDBE', buttons: true, sleeveTo: .95, pants: { c: '#B9B2A8', d: '#9E978D', hem: 150 } };
const SANJAY_BASE = { male: true, mustache: true, hair: '#1E140F', skin: '#9A6143', skin2: '#845234', top: '#B9A57A', topD: '#9C8A5E', buttons: true, shoulderTowel: '#FFFFFF', pants: { c: '#B9A57A', d: '#9C8A5E', hem: 30 } };
const SANJAY_R = { cap: dress(SANJAY_BASE, { cap: '#9C8A5E' }), nocap: SANJAY_BASE };
const CUST_RC = [
  { hairStyle: 'pony', earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F', top: '#F06A9A', topD: '#D04F80', pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } },
  { hairStyle: 'long', earrings: true, skin: '#E0AE86', skin2: '#C9946C', hair: '#2A1A14', top: '#5E8C4A', topD: '#476F37', pants: { c: '#3E5C8A', d: '#2E4A72', hem: 20 } },
  { hairStyle: 'greybun', earrings: true, sindoor: true, bangles: true, skin: '#C08460', skin2: '#A86E4E', top: '#2F7F7A', topD: '#22605C', pallu: '#F2C14E', border: C.gold, skirt: { c: '#2F7F7A', d: '#22605C', b: C.gold, w: 200 } },
];

// WhatsApp 200 photos (2026-12-10): Jigneshbhai (mid-30s, rental shop owner, blue shirt, phone always in hand; not JIGNESH),
// his wife Hetal (orange saree, helps at the counter), and the customers who walk in: Krupa (peach-loving girl, yellow
// kurti) and her mother (maroon saree). Suffix _W so they don't clash with older reels.
const JIGNESH_W = { male: true, hairStyle: 'short', hair: '#1A120D', skin: '#C08460', skin2: '#A86E4E', top: '#3F7CC4', topD: '#2F62A0', buttons: true, pants: { c: '#3A3A44', d: '#2A2A32', hem: 30 } };
const HETAL_W = { hairStyle: 'bun', earrings: true, bindi: true, sindoor: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F', top: '#E8742E', topD: '#C95E1E', pallu: '#F2C14E', border: C.gold, skirt: { c: '#E8742E', d: '#C95E1E', b: C.gold, w: 205 } };
const KRUPA_W = { hairStyle: 'long', earrings: true, bangles: true, skin: '#E0AE86', skin2: '#C9946C', hair: '#2A1A14', top: '#F2C230', topD: '#D4A41C', pants: { c: '#F2EADF', d: '#DCD2C4', hem: 150 } };
const KRUPA_MOM_W = { hairStyle: 'bun', earrings: true, sindoor: true, bindi: true, bangles: true, wide: true, skin: '#C08460', skin2: '#A86E4E', hair: '#2A1A14', top: '#8E1F3A', topD: '#6E142C', pallu: '#E8A0B0', border: C.gold, skirt: { c: '#8E1F3A', d: '#6E142C', b: C.gold, w: 210 } };

// Aunty pichli baar (2026-12-10): Shreya (narrator, renter; SHREYA_H.blue / .pink / .emerald / .home; not SHREYA) and
// Hansa aunty (HANSA_A: purple saree, glasses on a gold chain, always holding a plate).
const SHREYA_H_BASE = { hairStyle: 'long', earrings: true, bangles: true, bindi: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const SHREYA_H = {
  blue: dress(SHREYA_H_BASE, { top: '#3F6FC4', topD: '#2F559E', pallu: '#9CC0F0', border: C.gold, embroidery: true, necklace: true, skirt: { c: '#3F6FC4', d: '#2F559E', b: C.gold } }),
  pink: dress(SHREYA_H_BASE, { top: '#F06A9A', topD: '#D04F80', pallu: '#F06A9A', border: C.gold, necklace: true, skirt: { c: '#F06A9A', d: '#D04F80', b: C.gold, w: 200 } }),
  emerald: dress(SHREYA_H_BASE, { top: C.emerald, topD: C.emeraldDark, pallu: '#A6D3B0', border: C.gold, embroidery: true, necklace: true, gajra: true, skirt: { c: C.emerald, d: C.emeraldDark, b: C.gold } }),
  home: dress(SHREYA_H_BASE, { bindi: false, bangles: false, top: '#F2C230', topD: '#D4A41C', pants: { c: '#4A6A9A', d: '#36527A', hem: 20 } }),
};
const HANSA_A = { hairStyle: 'bun', glasses: true, glassesChain: '#D9A52E', wide: true, earrings: true, sindoor: true, bindi: true, bangles: true, necklace: true, skin: '#B97A55', skin2: '#A66A47', hair: '#3A2A22', top: '#7A4FA0', topD: '#5D3A7E', pallu: '#B48AD6', border: C.gold, skirt: { c: '#7A4FA0', d: '#5D3A7E', b: C.gold, w: 215 } };

// Biwi boli sherwani bech do (2026-12-10): Aman (AMAN_S; .home blue t-shirt, specs; .groom his cream wedding sherwani
// and a maroon safa), Priya his wife (PRIYA_S, mint green kurti, hair open; changed in round 1), Mummy (MUMMY_SH, green saree), the shopkeeper
// (SETH_SB) and three grooms who rent Aman's sherwani (GROOMS_SB: same cream sherwani, different safas). Older AMAN,
// PRIYA and MUMMY look different.
const AMAN_S_BASE = { male: true, hairStyle: 'short', glasses: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D' };
const SHERWANI_SB = { top: '#F2E3C0', topD: '#D6B97A', buttons: true, embroidery: true, sleeveTo: .95, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 220 } };
const AMAN_S = {
  home: dress(AMAN_S_BASE, { top: '#3F7CC4', topD: '#2F62A0', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } }),
  groom: dress(AMAN_S_BASE, Object.assign({ safa: '#9A1B2A' }, SHERWANI_SB)),
};
const PRIYA_S = { hairStyle: 'long', earrings: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#A8DCC4', topD: '#86C2A6', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };
const MUMMY_SH = { hairStyle: 'greybun', sindoor: true, bangles: true, earrings: true, glasses: true, skin: '#B97A55', skin2: '#A0663F', top: '#3E8E5A', topD: '#2D6B43', pallu: '#F2C14E', border: C.gold, skirt: { c: '#3E8E5A', d: '#2D6B43', b: C.gold, w: 205, saree: true }, drape: { c: '#3E8E5A', b: C.gold } };
const SETH_SB = { male: true, mustache: true, wide: true, hairStyle: 'short', hair: '#4A3A30', skin: '#B07150', skin2: '#9A6143', top: '#E8DCC8', topD: '#CDBEA4' };
const GROOMS_SB = [
  Object.assign({ male: true, hairStyle: 'short', skin: '#B97A55', skin2: '#A0663F', safa: '#E3A83A' }, SHERWANI_SB),
  Object.assign({ male: true, hairStyle: 'short', skin: '#D19A72', skin2: '#BD8460', safa: '#C0262D', mustache: true }, SHERWANI_SB),
  Object.assign({ male: true, hairStyle: 'short', skin: '#A86E4E', skin2: '#8E5A3E', safa: '#D9577A' }, SHERWANI_SB),
];

// Best friend, album cover (2026-12-10): Anjali (ANJALI_B; .home peach kurti / .lilac a rented lilac lehenga with
// sequins) and her best friend Sneha (SNEHA_B; .home pink kurti / .gold a bought heavy gold lehenga), drawn equally
// lovely. A boutique owner (BOUTIQUE_DIDI) and the dulhan cousin (DULHAN_BF). Older ANJALI and SNEHA look different.
const ANJALI_B_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' };
const ANJALI_B = {
  home: dress(ANJALI_B_BASE, { top: '#F6B38E', topD: '#DB9470', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  lilac: dress(ANJALI_B_BASE, { top: '#C7A6E0', topD: '#A684C4', pallu: '#E3D2F2', border: '#E8C25E', embroidery: true, necklace: true, skirt: { c: '#B793D6', d: '#9A76BC', b: '#E8C25E', w: 210, pattern: 'sequin', pc: '#FFFFFF' } }),
};
const SNEHA_B_BASE = { hairStyle: 'bun', gajra: true, earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#2A1A14' };
const SNEHA_B = {
  home: dress(SNEHA_B_BASE, { top: '#E26A8A', topD: '#B94D6D', pants: { c: '#FFF2DF', d: '#EAD9BF', hem: 150 } }),
  gold: dress(SNEHA_B_BASE, { top: '#E3B341', topD: '#B8862F', pallu: '#F2D27A', border: '#9A1B2A', embroidery: true, necklace: true, skirt: { c: '#E3B341', d: '#B8862F', b: '#9A1B2A', w: 215, pattern: 'border', pc: '#9A1B2A' } }),
};
const BOUTIQUE_DIDI = { hairStyle: 'bun', glasses: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A14', top: '#2A2A34', topD: '#1C1C24', tape: true };
const DULHAN_BF = { hairStyle: 'bun', gajra: true, sindoor: true, necklace: true, earrings: true, bangles: true, skin: '#C98B62', skin2: '#B9784F', top: '#C0262D', topD: '#97151B', pallu: '#F2A08F', border: C.gold, embroidery: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 210 } };

// Mehendi wali teesri baar (2026-12-10): Kinjal (KINJAL_M; .green her parrot green lehenga with a pink border, braid with
// gajra / .home white kurti) lends her mehendi lehenga; Sonal the mehendi artist (SONAL_M, orange kurti, bun, a cone).
// Older KINJAL and KINJAL_C look different. GREEN_LEH_M = the lehenga's colours for props.
const GREEN_LEH_M = { c: '#5DBB3F', d: '#46962C', b: '#E5408A', dupatta: '#F49AB8' };
const KINJAL_M_BASE = { earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' };
const KINJAL_M = {
  green: dress(KINJAL_M_BASE, { hairStyle: 'braid', top: '#E5408A', topD: '#C02A6E', pallu: '#F49AB8', border: C.gold, embroidery: true, necklace: true, skirt: { c: GREEN_LEH_M.c, d: GREEN_LEH_M.d, b: GREEN_LEH_M.b, w: 210, pattern: 'border', pc: GREEN_LEH_M.b } }),
  home: dress(KINJAL_M_BASE, { hairStyle: 'long', top: '#FFFDF7', topD: '#E8E2D6', pants: { c: '#F2C14E', d: '#D9A52E', hem: 150 } }),
};
const SONAL_M = { hairStyle: 'bun', earrings: true, bindi: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A14', top: '#E8822E', topD: '#C96A1E', pants: { c: '#FFF2DF', d: '#EAD9BF', hem: 150 } };

// Mameru 11 sarees (2026-12-10): Bhavna (BHAVNA_M, new bahu, peach kurta, sindoor), Jalpa bhabhi (JALPA_M, maroon
// salwar suit), Masi in a thought bubble (MASI_M, grey bun, mustard saree). SAREES_M = the 11 mameru sarees' colours
// ({ c, d, b, name, from }); the first three are the ones Bhavna keeps.
const BHAVNA_M = { hairStyle: 'long', earrings: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#F6B49A', topD: '#E0957A', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };
const JALPA_M = { hairStyle: 'braid', earrings: true, bindi: true, bangles: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A14', top: '#8E1F3A', topD: '#6E1530', pallu: '#E8B4C0', pants: { c: '#8E1F3A', d: '#6E1530', hem: 150 } };
const MASI_M = { hairStyle: 'greybun', glasses: true, bindi: true, skin: '#B97A55', skin2: '#A66A47', top: '#D9A52E', topD: '#B8862F', pallu: '#E8C25E', border: C.red, wide: true, skirt: { c: '#D9A52E', d: '#B8862F', b: C.red, w: 215 } };
const SAREES_M = [
  { c: '#F2C4CE', d: '#D9A0AE', b: C.gold, name: 'Pastel silk', from: 'Kaki ki 💙' },
  { c: '#4F86C6', d: '#3A6AA3', b: C.gold, name: 'Blue Patola', from: 'Bhabhi ki 💜' },
  { c: '#F6E7C8', d: '#DCC9A2', b: C.red, name: 'Cream cotton', from: 'Didi ki 🧡' },
  { c: '#A3262A', d: '#7E1B1F', b: C.gold, name: 'Banarasi', from: 'Masi ki 💛' },
  { c: '#E5408A', d: '#C02A6E', b: C.marigold, name: 'Bandhani', from: 'Mami ki ❤️' },
  { c: '#1F8A5B', d: '#166A45', b: C.gold, name: 'Silk', from: 'Foi ki 💚' },
  { c: '#7A4FA0', d: '#5D3A7E', b: C.gold, name: 'Designer', from: 'Nani ki 💗' },
  { c: '#E8822E', d: '#C96A1E', b: '#7E1B1F', name: 'Gharchola', from: 'Dadi ki 🤍' },
  { c: '#2F7F7A', d: '#226360', b: C.gold, name: 'Kanjivaram', from: 'Kaka ki 💚' },
  { c: '#F2C14E', d: '#D9A52E', b: C.red, name: 'Leheriya', from: 'Mama ki 💛' },
  { c: '#6E1530', d: '#4E0E22', b: C.gold, name: 'Velvet', from: 'Fuva ki 🤎' },
];

// Aath shagun lifafe (2026-12-10): Komal (KOMAL_L, sea-green kurti, open hair; older KOMAL, KOMAL_MUA, KOMAL_S look
// different) whose rented-out outfits pay for her shagun envelopes.
const KOMAL_L = { hairStyle: 'long', earrings: true, bangles: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#2E9E8F', topD: '#227A6E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };

// Online lehenga aur jo aaya (2026-12-11): Tanvi (TANVI_O; .home white t-shirt and jeans, open hair / .leh her trial
// lehenga, rose pink with gold) and cousin Prachi (PRACHI_O, yellow kurti, braid); MODEL_O = the website model in a
// heavy maroon-gold designer lehenga. Older TANVI, TANVI_I, TANVI_X and PRACHI look different. ROSE_LEH_O / SITE_LEH_O
// are the lehengas' colours for props.
const ROSE_LEH_O = { c: '#E86A92', d: '#C94F78', b: C.gold, dupatta: '#F8C6D6' };
const SITE_LEH_O = { c: '#8E1F3A', d: '#6E1530', b: C.gold, dupatta: '#E8C25E' };
const TANVI_O_BASE = { earrings: true, skin: '#D19A72', skin2: '#BA845C', hair: '#2A1A14' };
const TANVI_O = {
  home: dress(TANVI_O_BASE, { hairStyle: 'long', top: '#FFFFFF', topD: '#E6E2DA', pants: { c: '#4F86C6', d: '#3A6AA3' } }),
  leh: dress(TANVI_O_BASE, { hairStyle: 'long', bangles: true, necklace: true, bindi: true, top: ROSE_LEH_O.d, topD: '#A83E63', pallu: ROSE_LEH_O.dupatta, border: C.gold, embroidery: true, skirt: { c: ROSE_LEH_O.c, d: ROSE_LEH_O.d, b: C.gold, w: 220, pattern: 'border', pc: C.gold } }),
};
const PRACHI_O = { hairStyle: 'braid', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#F2C14E', topD: '#D9A52E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };
const MODEL_O = { hairStyle: 'bun', gajra: true, earrings: true, necklace: true, bangles: true, bindi: true, skin: '#D9A47E', skin2: '#C28C66', hair: '#1E140F', top: SITE_LEH_O.d, topD: '#4E0E22', pallu: SITE_LEH_O.dupatta, border: C.gold, embroidery: true, skirt: { c: SITE_LEH_O.c, d: SITE_LEH_O.d, b: C.gold, w: 240, pattern: 'border', pc: C.gold } };

// Tag abhi tak laga (2026-12-11): Shruti (SHRUTI_T; .home lavender suit / .sangeet her teal sangeet lehenga), Didi the
// bride at the sangeet (DIDI_T), the first renter (RENTER_T; .home pink kurti / .peach in the backup lehenga).
// PEACH_LEH_T = the never-worn backup lehenga (peach-gold); TEAL_LEH_T = the one she wore.
const PEACH_LEH_T = { c: '#F6B49A', d: '#E0957A', b: C.gold, dupatta: '#FBE0C8' };
const TEAL_LEH_T = { c: '#2F9E9A', d: '#237A77', b: C.gold, dupatta: '#A8DCD8' };
const SHRUTI_T_BASE = { earrings: true, bangles: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' };
const SHRUTI_T = {
  home: dress(SHRUTI_T_BASE, { hairStyle: 'long', top: '#B9A3E3', topD: '#9C85CC', pallu: '#DCCFF3', embroidery: true, pants: { c: '#B9A3E3', d: '#9C85CC', hem: 150 } }),
  sangeet: dress(SHRUTI_T_BASE, { hairStyle: 'braid', gajra: true, necklace: true, top: TEAL_LEH_T.d, topD: '#1A5E5B', pallu: TEAL_LEH_T.dupatta, border: C.gold, embroidery: true, skirt: { c: TEAL_LEH_T.c, d: TEAL_LEH_T.d, b: C.gold, w: 215, pattern: 'border', pc: C.gold } }),
};
const DIDI_T = { hairStyle: 'bun', gajra: true, sindoor: true, necklace: true, earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#C0262D', topD: '#97151B', pallu: '#F2A08F', border: C.gold, embroidery: true, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 225, pattern: 'border', pc: C.gold } };
const RENTER_T_BASE = { earrings: true, bindi: true, skin: '#D9A47E', skin2: '#C28C66', hair: '#2A1A14' };
const RENTER_T = {
  home: dress(RENTER_T_BASE, { hairStyle: 'bun', top: '#F49AB8', topD: '#E07A9C', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  peach: dress(RENTER_T_BASE, { hairStyle: 'bun', gajra: true, necklace: true, bangles: true, top: PEACH_LEH_T.d, topD: '#C47A5F', pallu: PEACH_LEH_T.dupatta, border: C.gold, embroidery: true, skirt: { c: PEACH_LEH_T.c, d: PEACH_LEH_T.d, b: C.gold, w: 215, pattern: 'border', pc: C.gold } }),
};

// Gujarati shaadi 7 outfits (2026-12-11): Krupa (KRUPA_G; .home cream kurti, then one look per function). Not the Krupa
// from the WhatsApp reel. KRUPA_G_LEH = the hanger version of each look (for phone cards), same order as GS_FUNCS.
const KRUPA_G_BASE = { earrings: true, bangles: true, bindi: true, skin: '#C48A63', skin2: '#AA7553', hair: '#22150F' };
const KRUPA_G = {
  home: dress(KRUPA_G_BASE, { hairStyle: 'long', top: '#F3E6CC', topD: '#DCCBA8', pallu: '#F3E6CC', embroidery: true, pants: { c: '#F3E6CC', d: '#DCCBA8', hem: 150 } }),
  sagai: dress(KRUPA_G_BASE, { hairStyle: 'long', necklace: true, top: '#E0588E', topD: '#BE3F72', pallu: '#F7B8CF', border: C.gold, embroidery: true, skirt: { c: '#F06A9A', d: '#D04F80', b: C.gold, w: 215, pattern: 'sequin', pc: '#FFE7A3' } }),
  mameru: dress(KRUPA_G_BASE, { hairStyle: 'bun', gajra: true, necklace: true, top: '#C0262D', topD: '#97151B', pallu: '#C0262D', border: C.gold, drape: { c: '#C0262D', b: C.gold }, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 160, saree: true, pattern: 'polka', pc: '#FFF2D0' } }),
  mandvo: dress(KRUPA_G_BASE, { hairStyle: 'braid', gajra: true, necklace: true, top: '#2E8B57', topD: '#226B43', pallu: '#F7C548', border: C.gold, embroidery: true, skirt: { c: '#36A065', d: '#2E8B57', b: C.gold, w: 215, pattern: 'leheriya', pc: '#F7C548' } }),
  pithi: dress(KRUPA_G_BASE, { hairStyle: 'bun', gajra: true, top: '#F7C548', topD: '#E0A92E', pallu: '#FFE38A', border: '#E8962E', embroidery: true, skirt: { c: '#F7C548', d: '#E0A92E', b: '#E8962E', w: 205, pattern: 'border', pc: '#E8962E' } }),
  garba: dress(KRUPA_G_BASE, { hairStyle: 'braid', necklace: true, top: '#1F8FA3', topD: '#166E7E', pallu: '#F06A9A', border: '#F7C548', embroidery: true, skirt: { c: '#E8962E', d: '#C97A1F', b: '#1F8FA3', w: 230, pattern: 'polka', pc: '#F06A9A' } }),
  lagan: dress(KRUPA_G_BASE, { hairStyle: 'bun', gajra: true, necklace: true, top: '#8E1B2C', topD: '#6B1220', pallu: '#F2A08F', border: C.gold, embroidery: true, skirt: { c: '#9E1D30', d: '#7A1424', b: C.gold, w: 225, pattern: 'border', pc: C.gold } }),
  reception: dress(KRUPA_G_BASE, { hairStyle: 'long', necklace: true, top: '#6C5BB8', topD: '#54459A', pallu: '#C9BEF0', border: '#E6E6F2', embroidery: true, skirt: { c: '#7B6AC6', d: '#5E4FA6', b: '#E6E6F2', w: 225, pattern: 'sequin', pc: '#FFFFFF' } }),
};
const KRUPA_G_LEH = [
  { c: '#F06A9A', d: '#D04F80', b: C.gold, dupatta: '#F7B8CF' }, { c: '#C0262D', d: '#97151B', b: C.gold, dupatta: '#C0262D' },
  { c: '#36A065', d: '#2E8B57', b: C.gold, dupatta: '#F7C548' }, { c: '#F7C548', d: '#E0A92E', b: '#E8962E', dupatta: '#FFE38A' },
  { c: '#E8962E', d: '#C97A1F', b: '#1F8FA3', dupatta: '#F06A9A' }, { c: '#9E1D30', d: '#7A1424', b: C.gold, dupatta: '#F2A08F' },
  { c: '#7B6AC6', d: '#5E4FA6', b: '#E6E6F2', dupatta: '#C9BEF0' },
];

// Udhaar lehenga (2026-12-11): Aesha (AESHA_U, mint kurti) whose navy-gold lehenga (NAVY_LEH_U) everyone borrows;
// cousin Riddhi (RIDDHI_U; .home pink top / .leh in the navy lehenga); the padosan aunty (PADOSAN_U, purple saree).
const NAVY_LEH_U = { c: '#22407A', d: '#172E5A', b: C.gold, dupatta: '#E9C46A' };
const AESHA_U = dress({ earrings: true, bangles: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' },
  { hairStyle: 'long', top: '#9ED9C4', topD: '#7FC2AA', pallu: '#D6F1E6', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const RIDDHI_U_BASE = { earrings: true, bindi: true, skin: '#D9A47E', skin2: '#C28C66', hair: '#2A1A14' };
const RIDDHI_U = {
  home: dress(RIDDHI_U_BASE, { hairStyle: 'pony', top: '#F49AB8', topD: '#E07A9C', pants: { c: '#4A6FA5', d: '#3A5A88', hem: 150 } }),
  leh: dress(RIDDHI_U_BASE, { hairStyle: 'bun', gajra: true, necklace: true, bangles: true, top: NAVY_LEH_U.d, topD: '#0F2042', pallu: NAVY_LEH_U.dupatta, border: C.gold, embroidery: true, skirt: { c: NAVY_LEH_U.c, d: NAVY_LEH_U.d, b: C.gold, w: 215, pattern: 'sequin', pc: '#F7D774' } }),
};
const PADOSAN_U = { hairStyle: 'bun', bindi: true, earrings: true, bangles: true, skin: '#B97E58', skin2: '#9F6A47', hair: '#3A2A22', top: '#7B3FA0', topD: '#5E2C80', pallu: '#7B3FA0', border: C.gold, drape: { c: '#7B3FA0', b: C.gold }, skirt: { c: '#7B3FA0', d: '#5E2C80', b: C.gold, w: 160, saree: true } };

// Baraat matching sherwani (2026-12-11): groom Aman (AMAN_B; .home cream kurta / .groom cream-gold sherwani + safa; not
// the Aman from the sherwani reel) and his squad Rohit, Harsh, Dev, Kunal (tall), Parth (BARAAT_SQUAD: name, .home casual
// tee, .peach the matching peach sherwani, .sc a height factor for stand()). PEACH_SH_B = the sherwani colours.
const PEACH_SH_B = { c: '#F4B79A', d: '#DE957A' };
const AMAN_B = {
  home: { male: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', top: '#F2E7D0', topD: '#D9CBAE', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } },
  groom: { male: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F', safa: '#C0262D', top: '#F2E2C4', topD: '#C9A24A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 190 } },
};
const BARAAT_SQUAD = [['Rohit', '#3D7CC9', '#C98B62', {}, 1], ['Harsh', '#E8962E', '#D9A07A', { wide: true }, .96], ['Dev', '#2E8B57', '#A86B48', { glasses: true }, .98],
  ['Kunal', '#6C5BB8', '#B07150', { mustache: true }, 1.05], ['Parth', '#D94F4F', '#C08460', {}, .92]]
  .map(([name, tee, skin, extra, sc]) => {
    const base = Object.assign({ male: true, skin, skin2: skin, hair: '#1E140F' }, extra);
    return { name, sc,
      home: Object.assign({}, base, { top: tee, topD: tee, pants: { c: '#3A4A66', d: '#2C3950', hem: 120 } }),
      peach: Object.assign({}, base, { top: PEACH_SH_B.c, topD: PEACH_SH_B.d, buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 250 } }) };
  });

// Sherwani ab kab pehnunga (2026-12-11): husband Nikhil (NIKHIL_S: white vest + light pyjama at home), wife Pooja
// (POOJA_S: yellow kurti, open hair, sindoor, mangalsutra). IVORY_SH_K = his ivory-gold wedding sherwani colours.
const IVORY_SH_K = { c: '#F7EFDC', d: '#D6B97A' };
const NIKHIL_S = { male: true, hairStyle: 'short', skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D', top: '#FBFBF6', topD: '#DEDED4', pants: { c: '#BFD3E6', d: '#9FB7CF', hem: 30 } };
const POOJA_S = { hairStyle: 'long', earrings: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: '#F2C94C', topD: '#D9AE2E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };

// Ek shaadi teen rishte (2026-12-11): Hetvi (HETVI_R.home grey t-shirt / .leh yellow mirror-work lehenga), her Mummy
// (MUMMY_R, green saree) and three wedding aunties (AUNTIES_R). YELLOW_LEH_R = the lehenga for app cards.
const YELLOW_LEH_R = { c: '#F5C531', d: '#D9A61C', dupatta: '#FCE7A0' };
const HETVI_BASE = { hairStyle: 'long', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const HETVI_R = {
  home: dress(HETVI_BASE, { top: '#9AA0A6', topD: '#7F858B', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } }),
  leh: dress(HETVI_BASE, { top: '#F5C531', topD: '#D9A61C', cape: '#FCE7A0', necklace: true, bangles: true, skirt: { c: '#F5C531', d: '#D9A61C', b: '#C0262D', w: 205, pattern: 'sequin', pc: '#FFFFFF' } }),
};
const MUMMY_R = { hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1E18', top: '#2E8B57', topD: '#22704A', pallu: '#F2C14E', border: C.gold, skirt: { c: '#2E8B57', d: '#22704A', b: C.gold, w: 205, saree: true }, drape: { c: '#2E8B57', b: C.gold } };
const AUNTIES_R = [['#D9577A', '#B8405F'], ['#7B3FA0', '#5E2C80'], ['#E8962E', '#C57A1E']].map(([c, d], i) => ({ hairStyle: i === 1 ? 'greybun' : 'bun', sindoor: true, bangles: true, earrings: true, glasses: i === 2, skin: ['#C08460', '#B07150', '#D19A72'][i], skin2: ['#A86E4E', '#9A6143', '#BD8460'][i], hair: '#2A1E18', top: c, topD: d, pallu: c, border: C.gold, skirt: { c, d, b: C.gold, w: 200, saree: true }, drape: { c, b: C.gold } }));

// Saas ki 40 sarees (2026-12-11): bahu Disha (DISHA_K, peach kurti) and saas Kokilaben (KOKILA_K, cream silk saree,
// specs, grey bun; KOKILA_KB = the same without the long drape, for busts). SILKS_K = silk saree colours [cloth, border].
const SILKS_K = [['#C0262D', '#E8C25E'], ['#1F7A4D', '#E8C25E'], ['#7A2E8E', '#F2C14E'], ['#E8962E', '#C0262D'], ['#2F62A0', '#E8C25E'], ['#D9577A', '#F2C14E']];
const DISHA_K = { hairStyle: 'long', sindoor: true, mangalsutra: true, earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D', top: '#F6B79A', topD: '#E09A7C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };
const KOKILA_K = { hairStyle: 'greybun', glasses: true, sindoor: true, bangles: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', top: '#F2E6C9', topD: '#D8C79E', pallu: '#F2E6C9', border: C.gold, skirt: { c: '#F2E6C9', d: '#D8C79E', b: C.gold, w: 210, saree: true }, drape: { c: '#F2E6C9', b: C.gold } };
const KOKILA_KB = Object.assign({}, KOKILA_K, { drape: null });

// Buffet kurta fit nahi (2026-12-11): Rohan (ROHAN_F.home white vest + track pants / .tight last month's maroon kurta,
// a little snug (wide) / .navy the rented navy Indo-western with a long open jacket) and his roommate Kunal (KUNAL_F,
// grey hoodie; not the baraat Kunal). NAVY_IW_F = the Indo-western colours for app cards.
const NAVY_IW_F = { c: '#2B3D66', d: '#1C2A4A' };
const ROHAN_F_BASE = { male: true, hairStyle: 'quiff', beard: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' };
const ROHAN_F = {
  home: Object.assign({}, ROHAN_F_BASE, { wide: true, top: '#FBFBF6', topD: '#DEDED4', pants: { c: '#4A5568', d: '#38404F', hem: 30 } }),
  tight: Object.assign({}, ROHAN_F_BASE, { wide: true, top: '#8E1F2F', topD: '#6E1624', buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } }),
  navy: Object.assign({}, ROHAN_F_BASE, { top: '#F2E7D0', topD: '#D9CBAE', buttons: true, sleeveTo: .95, cape: NAVY_IW_F.c, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 250 } }),
};
const KUNAL_F = { male: true, hairStyle: 'short', glasses: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', hoodie: true, sleeveTo: 1, top: '#8C96A3', topD: '#6F7884', pants: { c: '#2F3A4E', d: '#232C3D', hem: 30 } };

// Lehenge ki EMI (2026-12-11): Nirali (NIRALI_E.home blue kurti / .leh her wine-red lehenga). WINE_LEH_E = the lehenga
// (lehengaHangerSVG / listScreen look).
const WINE_LEH_E = { c: '#7B1E3A', d: '#5E142B', b: '#E8C25E', dupatta: '#D88FA6' };
const NIRALI_E_BASE = { earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const NIRALI_E = {
  home: dress(NIRALI_E_BASE, { hairStyle: 'long', top: '#4F86C6', topD: '#3A6CA8', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  leh: dress(NIRALI_E_BASE, { hairStyle: 'braid', top: WINE_LEH_E.c, topD: WINE_LEH_E.d, cape: WINE_LEH_E.dupatta, necklace: true, skirt: { c: WINE_LEH_E.c, d: WINE_LEH_E.d, b: WINE_LEH_E.b, w: 210, pattern: 'sequin', pc: '#F2C14E' } }),
};

// Mummy ki 7 sarees, Papa ka BP (2026-12-11): Mummy Hansaben (HANSA_B.home pink saree / .blue royal blue silk at the
// wedding), Papa Rameshbhai (RAMESH_B, white kurta, glasses, moustache), the bride Nisha (NISHA_B, yellow suit), the
// samdhan (SAMDHAN_B, green saree). SAREES_B = the seven function sarees for app cards (saree: true).
const HANSA_B_BASE = { hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, necklace: true, wide: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1E18' };
const HANSA_B = {
  home: dress(HANSA_B_BASE, { top: '#E5408A', topD: '#C02A6E', pallu: '#F49AB8', border: C.gold, skirt: { c: '#E5408A', d: '#C02A6E', b: C.gold, w: 210, saree: true }, drape: { c: '#E5408A', b: C.gold } }),
  blue: dress(HANSA_B_BASE, { top: '#2648A6', topD: '#1B3680', pallu: '#2648A6', border: C.gold, skirt: { c: '#2648A6', d: '#1B3680', b: C.gold, w: 210, saree: true, pattern: 'sequin', pc: '#F2C14E' }, drape: { c: '#2648A6', b: C.gold } }),
};
const RAMESH_B = { male: true, mustache: true, glasses: true, hairStyle: 'short', hair: '#8F8A84', skin: '#B07150', skin2: '#9A6143', top: '#FBF7EF', topD: '#E6DFD2', pants: { c: '#FBF7EF', d: '#E6DFD2', hem: 40 } };
const NISHA_B = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D', top: '#F5C531', topD: '#D9A61C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };
const SAMDHAN_B = { hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, glasses: true, skin: '#C08460', skin2: '#A86E4E', hair: '#3A2A22', top: '#2E8B57', topD: '#22704A', pallu: '#2E8B57', border: C.gold, skirt: { c: '#2E8B57', d: '#22704A', b: C.gold, w: 205, saree: true }, drape: { c: '#2E8B57', b: C.gold } };
const SAREES_B = [['#36A065', C.gold], ['#7B3FA0', '#F2C14E'], ['#F5C531', '#C0262D'], ['#C0262D', C.gold], ['#2648A6', C.gold], ['#E8962E', '#7B1E3A'], ['#F06A9A', C.gold]].map(([c, b]) => ({ saree: true, c, b }));

// Watchman teesri baar (2026-12-11): Avni (AVNI_W.home mustard top / .leh wine lehenga with zari, the same lehenga as
// WINE_LEH_E) and the party plot watchman Mohanbhai (MOHAN_W, khaki uniform and cap, moustache).
const AVNI_W_BASE = { earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const AVNI_W = {
  home: dress(AVNI_W_BASE, { hairStyle: 'long', top: '#E3A82B', topD: '#C68E1C', pants: { c: '#3E4A5E', d: '#2E3848', hem: 40 } }),
  leh: dress(AVNI_W_BASE, { hairStyle: 'braid', top: WINE_LEH_E.c, topD: WINE_LEH_E.d, cape: WINE_LEH_E.dupatta, necklace: true, embroidery: true, skirt: { c: WINE_LEH_E.c, d: WINE_LEH_E.d, b: WINE_LEH_E.b, w: 210, pattern: 'border', pc: '#F2C14E' } }),
};
const MOHAN_W = { male: true, mustache: true, wide: true, cap: '#6E5A36', skin: '#A86B48', skin2: '#93593A', hair: '#3A2A22', top: '#B8A06C', topD: '#9A8452', buttons: true, sleeveTo: .55, pants: { c: '#8C7A52', d: '#74643F', hem: 40 } };

// Lehenga bechne gayi (2026-12-11): Avni again (AVNI_W, + .red = her deep-red sagai lehenga with gold gota, RED_GOTA_P),
// second-hand shopkeeper Pravinbhai (PRAVIN_P, checked shirt, a paan-red mouth corner via props) and her friend Krupa
// (KRUPA_LB, lavender kurti; not the earlier Krupas).
const RED_GOTA_P = { c: '#B3122B', d: '#8C0D20', b: '#E8C25E', dupatta: '#E8C25E' };
AVNI_W.red = dress(AVNI_W_BASE, { hairStyle: 'braid', top: RED_GOTA_P.c, topD: RED_GOTA_P.d, cape: '#F2C14E', necklace: true, embroidery: true, skirt: { c: RED_GOTA_P.c, d: RED_GOTA_P.d, b: RED_GOTA_P.b, w: 210, pattern: 'border', pc: '#F2C14E' } });
const PRAVIN_P = { male: true, mustache: true, wide: true, hairStyle: 'short', hair: '#2A1E18', skin: '#A86B48', skin2: '#93593A', top: '#4F7FB5', topD: '#3C6694', checks: '#E8EEF6', buttons: true, sleeveTo: .55, pants: { c: '#5B5046', d: '#463D35', hem: 40 } };
const KRUPA_LB = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#2A1A14', top: '#B79AE0', topD: '#9A7DC6', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };

// Canada cousin 23 kg (2026-12-14): NRI cousin Mahi (MAHI_N.home hoodie + jeans + sneakers; then one look per function,
// drawn from the KRUPA_G looks with Mahi's face: mehendi, haldi, sangeet, shaadi, reception, pagphera) and narrator
// Dhwani (DHWANI_N, green kurti). MAHI_N_LEH = hanger versions for app cards, same order as MAHI_N_FUNCS.
const MAHI_N_BASE = { earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#3A2418' };
const MAHI_N_FUNCS = [['mehendi', 'mandvo', 'Mehendi 💚'], ['haldi', 'pithi', 'Haldi 💛'], ['sangeet', 'garba', 'Sangeet 💃'], ['shaadi', 'lagan', 'Shaadi ❤️'], ['reception', 'reception', 'Reception ✨'], ['pagphera', 'sagai', 'Pagphera 🌸']];
const MAHI_N = { home: dress(MAHI_N_BASE, { hairStyle: 'long', hoodie: true, sleeveTo: 1, top: '#D94F4F', topD: '#B53A3A', pants: { c: '#3D5A80', d: '#2E4766', hem: 30 } }) };
MAHI_N_FUNCS.forEach(([k, from]) => { MAHI_N[k] = Object.assign({}, KRUPA_G[from], MAHI_N_BASE, { bangles: true }); });
const MAHI_N_LEH = [2, 3, 4, 5, 6, 0].map(i => KRUPA_G_LEH[i]);
const DHWANI_N = { hairStyle: 'braid', earrings: true, bangles: true, bindi: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D', top: '#3E9B5E', topD: '#2E7E4A', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };

// Husband gift rent pe (2026-12-14): Payal (PAYAL_A .home lilac kurti / .leh rose-gold anniversary lehenga ROSEGOLD_A)
// and her husband Vivek (VIVEK_A, blue shirt; .watch = with his new wristwatch).
const ROSEGOLD_A = { c: '#E7A79A', d: '#C9867A', b: '#F2D3A0', dupatta: '#F6D9CF' };
const PAYAL_A_BASE = { earrings: true, bangles: true, bindi: true, skin: '#C98E68', skin2: '#B07A56', hair: '#20140E' };
const PAYAL_A = {
  home: dress(PAYAL_A_BASE, { hairStyle: 'long', top: '#C7B3E6', topD: '#A994CF', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  leh: dress(PAYAL_A_BASE, { hairStyle: 'bun', gajra: true, necklace: true, top: ROSEGOLD_A.d, topD: '#B47064', cape: ROSEGOLD_A.dupatta, border: C.gold, embroidery: true, skirt: { c: ROSEGOLD_A.c, d: ROSEGOLD_A.d, b: ROSEGOLD_A.b, w: 220, pattern: 'sequin', pc: '#FFF1D6' } }),
};
const VIVEK_A = { male: true, mustache: true, hairStyle: 'short', hair: '#1E1510', skin: '#B57C55', skin2: '#9C6743', top: '#3F7CC0', topD: '#2F64A0', buttons: true, collar: true, pants: { c: '#3A3F4A', d: '#2A2E36', hem: 40 } };
VIVEK_A.watch = Object.assign({}, VIVEK_A, { watch: true });

// Guess the lehenga (2026-12-14): Diya (DIYA_G, blush-pink lehenga with heavy silver work and a maang tikka; BLUSH_G =
// the hanger version), Mausi (MAUSI_G, green saree, big earrings), Chachi (CHACHI_G, purple saree, specs) and cousin
// Neel (NEEL_G, cream-gold sherwani).
const BLUSH_G = { c: '#F2B6C4', d: '#DE95A7', b: '#DDE3EA', dupatta: '#FADDE4' };
const DIYA_G = { hairStyle: 'bun', gajra: true, tikka: '#F2B6C4', earrings: true, bangles: true, necklace: true, bindi: false, skin: '#C98E68', skin2: '#B07A56', hair: '#20140E',
  top: BLUSH_G.d, topD: '#C77B8F', cape: BLUSH_G.dupatta, border: '#C9D2DC', embroidery: true, skirt: { c: BLUSH_G.c, d: BLUSH_G.d, b: BLUSH_G.b, w: 230, pattern: 'sequin', pc: '#FFFFFF' } };
const MAUSI_G = dress({ hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, necklace: true, wide: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1E18' },
  { top: '#2E8B57', topD: '#226B43', pallu: '#7CC79A', border: C.gold, skirt: { c: '#2E8B57', d: '#226B43', b: C.gold, w: 210, saree: true }, drape: { c: '#2E8B57', b: C.gold } });
const CHACHI_G = dress({ hairStyle: 'bun', bangles: true, earrings: true, glasses: true, skin: '#C08660', skin2: '#A8704C', hair: '#3A2A22' },
  { top: '#7A4FB0', topD: '#5E3A8E', pallu: '#B79AE0', border: C.gold, skirt: { c: '#7A4FB0', d: '#5E3A8E', b: C.gold, w: 205, saree: true }, drape: { c: '#7A4FB0', b: C.gold } });
const NEEL_G = { male: true, hairStyle: 'short', hair: '#1E1510', skin: '#B57C55', skin2: '#9C6743', top: '#F2E2C4', topD: '#D9C39A', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 190 } };

// Beti ki shaadi ke liye (2026-12-14): Sneha (SNEHA_M .home peach kurti / .mint her mint lehenga with a pink border /
// .orange98 Mummy's 1998 lehenga: shiny orange, big sequins, puffed sleeves) and Mummy (MUMMY_M, maroon saree, specs up on
// her head; .down = specs slid down onto her nose). MINT_M / ORANGE98_M = hanger versions.
const MINT_M = { c: '#9ED9C3', d: '#7CC2A9', b: '#F06A9A', dupatta: '#F9C9DB' };
const ORANGE98_M = { c: '#F28C28', d: '#D96E12', b: '#F2C14E', dupatta: '#FFB347' };
const SNEHA_M_BASE = { earrings: true, bangles: true, bindi: true, skin: '#C98E68', skin2: '#B07A56', hair: '#20140E' };
const SNEHA_M = {
  home: dress(SNEHA_M_BASE, { hairStyle: 'long', top: '#F7B99A', topD: '#E39C7B', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  mint: dress(SNEHA_M_BASE, { hairStyle: 'braid', necklace: true, top: MINT_M.d, topD: '#5FA88E', cape: MINT_M.dupatta, border: MINT_M.b, embroidery: true, skirt: { c: MINT_M.c, d: MINT_M.d, b: MINT_M.b, w: 220, pattern: 'border', pc: MINT_M.b } }),
  orange98: dress(SNEHA_M_BASE, { hairStyle: 'long', necklace: true, top: ORANGE98_M.d, topD: '#B85A0C', puff: ORANGE98_M.c, cape: ORANGE98_M.dupatta, border: C.gold, embroidery: true, skirt: { c: ORANGE98_M.c, d: ORANGE98_M.d, b: ORANGE98_M.b, w: 235, pattern: 'sequin', pc: '#FFE27A' } }),
};
const MUMMY_M = dress({ hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, necklace: true, wide: true, specsUp: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1E18' },
  { top: '#8E1B2C', topD: '#6B1220', pallu: '#C0394F', border: C.gold, skirt: { c: '#8E1B2C', d: '#6B1220', b: C.gold, w: 210, saree: true }, drape: { c: '#8E1B2C', b: C.gold } });
MUMMY_M.down = Object.assign({}, MUMMY_M, { specsUp: false, glasses: true });

// Pre-wedding 4 looks (2026-12-14): bride-to-be Janvi (JANVI_P .home white tee; .gown red flowing gown, .lehenga pastel,
// .iw black Indo-western set, .saree yellow) and fiance Raj (RAJ_P .home grey hoodie; .suit black, .kurta cream, .bandh
// black bandhgala, .sherwani). Photographer Sameer = PHOTOG_CAP. JANVI_P_LEH = hanger versions for app cards.
const JANVI_P_BASE = { earrings: true, bangles: true, skin: '#C98E68', skin2: '#B07A56', hair: '#1E130D' };
const JANVI_P = {
  home: dress(JANVI_P_BASE, { hairStyle: 'long', top: '#FAFAF5', topD: '#E3E1D6', pants: { c: '#3D5A80', d: '#2E4766', hem: 30 } }),
  gown: dress(JANVI_P_BASE, { hairStyle: 'long', necklace: true, top: '#C0262D', topD: '#97151B', sleeveTo: 1, skirt: { c: '#D3313A', d: '#A81E26', b: '#A81E26', w: 250 } }),
  lehenga: dress(JANVI_P_BASE, { hairStyle: 'braid', gajra: true, necklace: true, bindi: true, top: '#C9BEF0', topD: '#A99BDA', cape: '#F9D7E3', border: C.gold, embroidery: true, skirt: { c: '#F6C9D8', d: '#E4A9BE', b: '#C9BEF0', w: 225, pattern: 'sequin', pc: '#FFFFFF' } }),
  iw: dress(JANVI_P_BASE, { hairStyle: 'bun', necklace: true, top: '#23232A', topD: '#121216', cape: '#3A3A44', border: C.gold, embroidery: true, skirt: { c: '#2C2C34', d: '#18181D', b: C.gold, w: 175, pattern: 'border', pc: C.gold } }),
  saree: dress(JANVI_P_BASE, { hairStyle: 'bun', gajra: true, necklace: true, bindi: true, top: '#F5C531', topD: '#D9A61C', pallu: '#FFE38A', border: '#C0262D', skirt: { c: '#F5C531', d: '#D9A61C', b: '#C0262D', w: 210, saree: true }, drape: { c: '#F5C531', b: '#C0262D' } }),
};
const JANVI_P_LEH = [{ c: '#D3313A', d: '#A81E26', b: '#A81E26', dupatta: '#D3313A' }, { c: '#F6C9D8', d: '#E4A9BE', b: '#C9BEF0', dupatta: '#F9D7E3' }, { c: '#2C2C34', d: '#18181D', b: C.gold, dupatta: '#3A3A44' }, { c: '#F5C531', d: '#D9A61C', b: '#C0262D', dupatta: '#FFE38A' }];
const RAJ_P_BASE = { male: true, hairStyle: 'short', beard: true, skin: '#B57C55', skin2: '#9C6743', hair: '#1A120D' };
const RAJ_P = {
  home: dress(RAJ_P_BASE, { hoodie: true, sleeveTo: 1, top: '#8C939C', topD: '#737A83', pants: { c: '#3A3F4A', d: '#2A2E36', hem: 30 } }),
  suit: dress(RAJ_P_BASE, { top: '#23232A', topD: '#121216', collar: true, buttons: true, sleeveTo: 1, pants: { c: '#23232A', d: '#121216', hem: 30 } }),
  kurta: dress(RAJ_P_BASE, { top: '#F2E6CC', topD: '#DCCBA8', embroidery: true, sleeveTo: 1, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  bandh: dress(RAJ_P_BASE, { top: '#2C2C34', topD: '#18181D', buttons: true, embroidery: true, sleeveTo: 1, pants: { c: '#E8DCC8', d: '#CFC2AA', hem: 40 } }),
  sherwani: dress(RAJ_P_BASE, { top: '#F2E2C4', topD: '#D9C39A', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 190 } }),
};
const PW_LOOKS = [['gown', 'suit', 'fort'], ['lehenga', 'kurta', 'lake'], ['iw', 'bandh', 'field'], ['saree', 'sherwani', 'cafe']];

// Har second ek truck (2026-12-14): narrator Anaya (ANAYA_T, mint kurti, calm) and the girls who wear the same red
// lehenga (LAALI_LOOK) at four weddings: TRUCK_GIRLS[0] is the first bride, 1-3 are renters (mehendi, sangeet, shaadi).
const ANAYA_T = dress({ earrings: true, bangles: true, skin: '#C98E68', skin2: '#B07A56', hair: '#20140E' },
  { hairStyle: 'long', top: '#9FD8C2', topD: '#7EC0A8', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const TRUCK_RED = { top: C.lehenga, topD: C.lehengaDark, cape: '#E8C25E', necklace: true, skirt: { c: C.lehenga, d: C.lehengaDark, b: C.gold, w: 215, pattern: 'border', pc: '#E8C25E' } };
const TRUCK_GIRLS = [
  dress({ earrings: true, bangles: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D', hairStyle: 'bun', gajra: true }, TRUCK_RED),
  dress({ earrings: true, bangles: true, skin: '#E0AE86', skin2: '#C99470', hair: '#2A1A10', hairStyle: 'braid' }, TRUCK_RED),
  dress({ earrings: true, bangles: true, glasses: true, skin: '#B77B55', skin2: '#9E6644', hair: '#140D09', hairStyle: 'long' }, TRUCK_RED),
  dress({ earrings: true, bangles: true, bindi: true, skin: '#D39B74', skin2: '#BC845E', hair: '#3A2416', hairStyle: 'bun' }, TRUCK_RED),
];

// Phone memories same lehenga (2026-12-16): Kinjal (KINJAL_PM; not KINJAL / KINJAL_C / KINJAL_M): .home lilac pyjama set,
// .mag her old magenta lehenga (in every photo), .em the new emerald-gold lehenga; cousin Pihu (PIHU_PM, yellow kurti).
// MAG_PM / EM_PM = hanger looks. Mausi = MAUSI_G.
const KINJAL_PM_BASE = { earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const MAG_PM = { c: '#C2185B', d: '#99124A', b: C.gold, pattern: 'border', pc: '#F2C14E', dupatta: '#F06A9A' };
const EM_PM = { c: C.emerald, d: C.emeraldDark, b: C.gold, pattern: 'sequin', pc: '#F2C14E', dupatta: '#F2C14E' };
const KINJAL_PM = {
  home: dress(KINJAL_PM_BASE, { hairStyle: 'bun', top: '#C9B8EC', topD: '#A996D6', pants: { c: '#C9B8EC', d: '#A996D6', hem: 30 } }),
  mag: dress(KINJAL_PM_BASE, { hairStyle: 'braid', bindi: true, necklace: true, top: MAG_PM.c, topD: MAG_PM.d, cape: MAG_PM.dupatta, border: C.gold, skirt: { c: MAG_PM.c, d: MAG_PM.d, b: C.gold, w: 210, pattern: 'border', pc: '#F2C14E' } }),
  em: dress(KINJAL_PM_BASE, { hairStyle: 'braid', gajra: true, bindi: true, necklace: true, top: EM_PM.c, topD: EM_PM.d, cape: '#F2C14E', border: C.gold, embroidery: true, skirt: { c: EM_PM.c, d: EM_PM.d, b: C.gold, w: 225, pattern: 'sequin', pc: '#F2C14E' } }),
};
const PIHU_PM = dress({ earrings: true, bangles: true, skin: '#D9A07A', skin2: '#C48A66', hair: '#2A1A10' },
  { hairStyle: 'long', top: '#F5C531', topD: '#D9A61C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
// Mausi in a royal-blue silk saree for the Phone memories wedding (Dhruvi, round 1, 2026-12-16)
const MAUSI_BLUE = dress(MAUSI_G, { top: '#2F5FB3', topD: '#234A8F', pallu: '#8FB4EC', border: C.gold, skirt: { c: '#2F5FB3', d: '#234A8F', b: C.gold, w: 210, saree: true }, drape: { c: '#2F5FB3', b: C.gold } });

// Baby ka 1st birthday (2026-12-16): new mom Krisha (KRISHA_B .home loose peach t-shirt + pyjama, .mint soft mint
// anarkali with a light dupatta), husband Amit (AMIT_B .home tee, .party kurta). The baby is babySVG (props).
// Relatives = MAUSI_G, CHACHI_G.
const KRISHA_B_BASE = { earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' };
const KRISHA_B = {
  home: dress(KRISHA_B_BASE, { hairStyle: 'bun', top: '#F3B79B', topD: '#DE9C80', sleeveTo: .55, pants: { c: '#8C94B8', d: '#737BA0', hem: 30 } }),
  mint: dress(KRISHA_B_BASE, { hairStyle: 'braid', gajra: true, bindi: true, necklace: true, top: '#A8E0C8', topD: '#86C9AE', cape: '#E6F7EF', border: C.gold, embroidery: true, sleeveTo: 1, skirt: { c: '#A8E0C8', d: '#86C9AE', b: C.gold, w: 190, pattern: 'border', pc: '#F2D98A' } }),
};
const ANARKALI_B = { c: '#A8E0C8', d: '#86C9AE', b: C.gold, pattern: 'border', pc: '#F2D98A', dupatta: '#E6F7EF' };
const AMIT_B_BASE = { male: true, hairStyle: 'short', glasses: true, skin: '#B57C55', skin2: '#9C6743', hair: '#1A120D' };
const AMIT_B = {
  home: dress(AMIT_B_BASE, { top: '#4F86C6', topD: '#3A6CA8', pants: { c: '#3A3F4A', d: '#2A2E36', hem: 30 } }),
  party: dress(AMIT_B_BASE, { top: '#F2E6CC', topD: '#DCCBA8', embroidery: true, sleeveTo: 1, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
};

// Shaadi mein crush (2026-12-17): Avni (AVNI_C; not AVNI_W) .home oversized lavender t-shirt, .rose dusty-rose lehenga
// with silver work; best friend Pooja (POOJA_C, yellow kurti, the hype friend); crush Aarav (AARAV_C .college denim
// shirt, .sherwani ivory). ROSE_C = hanger look.
const AVNI_C_BASE = { earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const ROSE_C = { c: '#D99AA5', d: '#BF7E8A', b: '#D9DCE3', pattern: 'sequin', pc: '#F2F4F8', dupatta: '#F2D3D9' };
const AVNI_C = {
  home: dress(AVNI_C_BASE, { hairStyle: 'long', top: '#B9A6E0', topD: '#9C88C8', sleeveTo: .5, pants: { c: '#5C6B7A', d: '#46525E', hem: 30 } }),
  rose: dress(AVNI_C_BASE, { hairStyle: 'long', bindi: true, necklace: true, top: ROSE_C.c, topD: ROSE_C.d, cape: ROSE_C.dupatta, border: '#D9DCE3', embroidery: true, skirt: { c: ROSE_C.c, d: ROSE_C.d, b: '#D9DCE3', w: 225, pattern: 'sequin', pc: '#F2F4F8' } }),
};
const POOJA_C = dress({ earrings: true, hoops: true, bangles: true, skin: '#B77B55', skin2: '#9E6644', hair: '#140D09' },
  { hairStyle: 'braid', top: '#F5C531', topD: '#D9A61C', embroidery: true, pants: { c: '#FFFFFF', d: '#E6E0D9', hem: 150 } });
const AARAV_C_BASE = { male: true, hairStyle: 'quiff', skin: '#B57C55', skin2: '#9C6743', hair: '#1A120D' };
const AARAV_C = {
  college: dress(AARAV_C_BASE, { top: '#5B7FB5', topD: '#47679A', collar: true, buttons: true, pants: { c: '#2E3A52', d: '#222B3E', hem: 30 } }),
  sherwani: dress(AARAV_C_BASE, { top: '#F4EAD5', topD: '#DCCBA8', buttons: true, embroidery: true, sleeveTo: 1, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 190 } }),
};

// Ghar se door, PG (2026-12-17): Riddhi (RIDDHI_P; not the udhaar reel's Riddhi) .office mustard kurti + jeans, .teal
// lehenga with gold work; roommate Tanvi (TANVI_P, grey hoodie); bride Shruti (SHRUTI_P, cameo); Mummy on a video call
// from Rajkot (MUMMY_P, green saree). TEAL_P = the teal lehenga on a hanger / app card.
const RIDDHI_P_BASE = { earrings: true, bangles: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F' };
const TEAL_P = { c: '#178A8A', d: '#106A6A', b: C.gold, pattern: 'butti', pc: C.gold, dupatta: '#E9C46A' };
const RIDDHI_P = {
  office: dress(RIDDHI_P_BASE, { hairStyle: 'pony', top: '#E2A93B', topD: '#C48C24', embroidery: true, sleeveTo: .5, pants: { c: '#3F5A82', d: '#30476A', hem: 30 } }),
  teal: dress(RIDDHI_P_BASE, { hairStyle: 'long', bindi: true, necklace: true, top: TEAL_P.c, topD: TEAL_P.d, cape: TEAL_P.dupatta, border: C.gold, embroidery: true, skirt: { c: TEAL_P.c, d: TEAL_P.d, b: C.gold, w: 225, pattern: 'butti', pc: C.gold } }),
};
const TANVI_P = dress({ glasses: true, earrings: true, skin: '#D19A72', skin2: '#B9825C', hair: '#2A1E18' },
  { hairStyle: 'bun', top: '#8C96A3', topD: '#6F7884', hoodie: true, sleeveTo: 1, pants: { c: '#2F3A4E', d: '#232C3D', hem: 30 } });
const SHRUTI_P = dress({ earrings: true, bangles: true, necklace: true, gajra: true, skin: '#C98B62', skin2: '#B07856' },
  { hairStyle: 'bun', top: '#B3122E', topD: '#8A0D22', cape: '#F2A08F', border: C.gold, embroidery: true, skirt: { c: '#B3122E', d: '#8A0D22', b: C.gold, w: 225, pattern: 'sequin', pc: C.gold } });
const MUMMY_P = dress({ hairStyle: 'bun', sindoor: true, bangles: true, earrings: true, necklace: true, wide: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1E18' },
  { top: '#2F8A4E', topD: '#22693A', pallu: '#F3D58A', border: C.gold, skirt: { c: '#2F8A4E', d: '#22693A', b: C.gold, w: 210, saree: true }, drape: { c: '#2F8A4E', b: C.gold } });

// Bridesmaid indradhanush (2026-12-17): Pihu (PIHU_B; not PIHU_PM) .home white kurti, and her four theme looks
// .lilac lehenga, .peach lehenga, .mint gown, .yellow sharara; BM_THEMES = [key, bride, label, colour, bg] per wedding;
// BM_FRIENDS = three friend bases dressed in each theme with bmDress(base, theme) for the squad photos.
const PIHU_B_BASE = { earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const PIHU_B = {
  home: dress(PIHU_B_BASE, { hairStyle: 'long', top: '#FFFFFF', topD: '#E6E0D9', embroidery: true, pants: { c: '#F4B9C8', d: '#E39AAE', hem: 150 } }),
  lilac: dress(PIHU_B_BASE, { hairStyle: 'long', necklace: true, bindi: true, top: '#B9A2E3', topD: '#9A82C9', cape: '#E3D7F7', border: C.gold, embroidery: true, skirt: { c: '#B9A2E3', d: '#9A82C9', b: C.gold, w: 222, pattern: 'sequin', pc: '#FFFFFF' } }),
  peach: dress(PIHU_B_BASE, { hairStyle: 'braid', gajra: true, necklace: true, top: '#F6B08E', topD: '#E08F6D', cape: '#FBD9C8', border: C.gold, embroidery: true, skirt: { c: '#F6B08E', d: '#E08F6D', b: C.gold, w: 222, pattern: 'butti', pc: C.gold } }),
  mint: dress(PIHU_B_BASE, { hairStyle: 'long', necklace: true, top: '#9FDCC4', topD: '#7EC2A8', sleeveTo: 1, skirt: { c: '#A8E2CB', d: '#82C8AE', b: '#82C8AE', w: 250 } }),
  yellow: dress(PIHU_B_BASE, { hairStyle: 'braid', gajra: true, top: '#F5C531', topD: '#D9A61C', pallu: '#FFE8A3', border: '#E0457B', pants: { c: '#F5C531', d: '#D9A61C', flare: true, print: '#E0457B', hem: 130 } }),
};
const BM_THEMES = [['lilac', 'Riya', 'LILAC 💜', '#B9A2E3', '#EFE8FB'], ['peach', 'Sneha', 'PEACH 🍑', '#F6B08E', '#FDEBE2'], ['mint', 'Krupa', 'MINT 💚', '#9FDCC4', '#E2F6EE'], ['yellow', 'Isha', 'YELLOW 💛', '#F5C531', '#FFF5D6']];
const BM_FRIENDS = [{ earrings: true, bangles: true, skin: '#B77B55', skin2: '#9E6644', hair: '#140D09', hairStyle: 'bun' },
  { earrings: true, bangles: true, skin: '#D19A72', skin2: '#B9825C', hair: '#2A1E18', hairStyle: 'pony' },
  { earrings: true, bangles: true, glasses: true, skin: '#A86B48', skin2: '#93593A', hair: '#1E140F', hairStyle: 'long' }];
function bmDress(base, th) {
  const [c, d] = { lilac: ['#B9A2E3', '#9A82C9'], peach: ['#F6B08E', '#E08F6D'], mint: ['#9FDCC4', '#7EC2A8'], yellow: ['#F5C531', '#D9A61C'] }[th];
  return dress(base, { top: c, topD: d, cape: '#FFFFFF', border: C.gold, necklace: true, skirt: { c, d, b: C.gold, w: 215 } });
}

// Dukaan online kyun (2026-12-17): shop owner Rakeshbhai (RAKESH_S, 45, cream shirt, measuring tape round his neck,
// calm), customer Disha (DISHA_S; not the saas reel's Disha), and walk-in customers (SHOP_WALKINS) for the busy shop.
const RAKESH_S = dress({ male: true, hairStyle: 'short', mustache: true, skin: '#B07550', skin2: '#97613F', hair: '#3A2E28' },
  { top: '#F1E6CF', topD: '#D9CBAE', collar: true, buttons: true, tape: true, sleeveTo: .5, pants: { c: '#5B5248', d: '#463F37', hem: 30 } });
const DISHA_S = dress({ earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },
  { hairStyle: 'pony', top: '#4FA3A5', topD: '#3A8587', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const SHOP_WALKINS = [
  dress({ earrings: true, bangles: true, skin: '#B77B55', skin2: '#9E6644', hair: '#140D09' }, { hairStyle: 'braid', top: '#E06A8A', topD: '#C24F70', pants: { c: '#FFFFFF', d: '#E6E0D9', hem: 150 } }),
  dress({ male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F' }, { top: '#5B7FB5', topD: '#47679A', collar: true, buttons: true, pants: { c: '#2E3A52', d: '#222B3E', hem: 30 } }),
  dress({ earrings: true, glasses: true, skin: '#D19A72', skin2: '#B9825C', hair: '#2A1E18' }, { hairStyle: 'bun', top: '#F2C14E', topD: '#D9A61C', pants: { c: '#3F5A82', d: '#30476A', hem: 30 } }),
];

// Husband jasoos (2026-12-17): wife Nisha (NISHA_J .home light-blue kurti, .bridal red bridal lehenga; BRIDAL_J = the
// lehenga on a hanger), husband Karan (KARAN_J: his own face, quiff and moustache, no glasses; white kurta-pyjama;
// not a sequel to the sherwani reel, Dhruvi 2026-12-17), Saas ji (SAAS_J green saree, specs on a chain; SAAS_J.up = specs pushed up).
const NISHA_J_BASE = { earrings: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const BRIDAL_J = { c: '#C0262D', d: '#97151B', b: C.gold, pattern: 'border', pc: '#E8C25E', dupatta: '#E8A07A' };
const NISHA_J = {
  home: dress(NISHA_J_BASE, { hairStyle: 'long', top: '#9CC8EA', topD: '#7AAAD0', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  bridal: dress(NISHA_J_BASE, { hairStyle: 'bun', gajra: true, necklace: true, bindi: true, top: BRIDAL_J.c, topD: BRIDAL_J.d, cape: BRIDAL_J.dupatta, border: C.gold, embroidery: true, skirt: { c: BRIDAL_J.c, d: BRIDAL_J.d, b: C.gold, w: 230, pattern: 'border', pc: '#E8C25E' } }),
};
const KARAN_J = dress({ male: true, hairStyle: 'quiff', mustache: true, skin: '#B57C55', skin2: '#9C6743', hair: '#140D09' }, { top: '#FBFBF6', topD: '#DEDED4', buttons: true, pants: { c: '#FBFBF6', d: '#DEDED4', hem: 150 } });
const SAAS_J = dress({ hairStyle: 'greybun', glasses: true, glassesChain: '#D9A52E', wide: true, sindoor: true, bangles: true, earrings: true, necklace: true, skin: '#B97A55', skin2: '#A0663F' },
  { top: '#2F8A4E', topD: '#22693A', pallu: '#F3D58A', border: C.gold, skirt: { c: '#2F8A4E', d: '#22693A', b: C.gold, w: 210, saree: true }, drape: { c: '#2F8A4E', b: C.gold } });
SAAS_J.up = Object.assign({}, SAAS_J, { glasses: false, specsUp: true });

// Office party best dressed (2026-12-17): Riya (RIYA_O .office kurti / .teal Indo-western with a long cape), colleague
// Shweta (SHWETA_O .office / .party a shiny, heavy gold outfit), boss Mr. Mehta (MEHTA_O grey suit, glasses,
// moustache) and two colleagues (OFFICE_MATES).
const RIYA_O_BASE = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const RIYA_O = {
  office: dress(RIYA_O_BASE, { top: '#F2A7B8', topD: '#D98A9C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  teal: dress(RIYA_O_BASE, { necklace: true, top: '#0E7C7B', topD: '#0A5E5D', embroidery: true, cape: '#3FB3AE', pants: { c: '#0E7C7B', d: '#0A5E5D', hem: 250, flare: true } }),
};
const SHWETA_O_BASE = { hairStyle: 'bun', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' };
const SHWETA_O = {
  office: dress(SHWETA_O_BASE, { top: '#8FA8D8', topD: '#7390C2', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } }),
  party: dress(SHWETA_O_BASE, { necklace: true, bangles: true, top: '#D9A52E', topD: '#B8861C', cape: '#F2D27A', skirt: { c: '#D9A52E', d: '#B8861C', b: '#9E1B24', w: 210, pattern: 'sequin', pc: '#FFF3C4' } }),
};
const MEHTA_O = dress({ male: true, hairStyle: 'short', glasses: true, mustache: true, skin: '#B57C55', skin2: '#9C6743', hair: '#5A5A5A' },
  { top: '#6B7280', topD: '#525863', lapels: '#7D8490', collar: '#F2F4F7', pants: { c: '#6B7280', d: '#525863', hem: 40 } });
const OFFICE_MATES = [
  dress({ male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D' }, { top: '#4F9D7A', topD: '#3C7D60', pants: { c: '#2E3238', d: '#22262B', hem: 40 } }),
  dress({ hairStyle: 'bun', earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1E140F' }, { top: '#E8A45C', topD: '#CC8840', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
];

// Colleague shaadi sharara (2026-12-17): Riya (RIYA_S .office mustard kurti, open hair, jhumkas, small bindi; .sharara
// mint-green sharara set with mirror work and a sheer dupatta), Shweta (SHWETA_S .office smart magenta / .heavy a heavy
// maroon-gold lehenga), office friends Kunal (KUNAL_S) and Priya (PRIYA_OS), boss Mehta sir (MEHTA_S grey bandhgala)
// and the groom Amit (AMIT_S .office / .groom). New faces, not the office party reel's.
const RIYA_S_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D' };
const RIYA_S = {
  office: dress(RIYA_S_BASE, { top: '#E0A82E', topD: '#C08C1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  sharara: dress(RIYA_S_BASE, { necklace: true, top: '#A8DCC4', topD: '#86C2A6', embroidery: true, pallu: '#E4F6EE', border: '#DDE3EA', pants: { c: '#A8DCC4', d: '#86C2A6', flare: true, print: '#FFFFFF', hem: 130 } }),
};
const SHWETA_S_BASE = { hairStyle: 'bun', earrings: true, bindi: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' };
const SHWETA_S = {
  office: dress(SHWETA_S_BASE, { necklace: true, top: '#C2185B', topD: '#9C1249', pants: { c: '#2E2E3A', d: '#22222C', hem: 30 } }),
  heavy: dress(SHWETA_S_BASE, { necklace: true, bangles: true, top: '#8E1B2B', topD: '#6E1220', cape: '#E8C25E', border: C.gold, embroidery: true, skirt: { c: '#8E1B2B', d: '#6E1220', b: C.gold, w: 235, pattern: 'sequin', pc: '#F2D27A' } }),
};
const HEAVY_S = { c: '#8E1B2B', d: '#6E1220', b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#E8C25E' };
const KUNAL_S = dress({ male: true, hairStyle: 'quiff', skin: '#B57C55', skin2: '#9C6743', hair: '#140D09' }, { top: '#3E7CB1', topD: '#2F6290', buttons: true, sleeveTo: .9, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const PRIYA_OS = dress({ hairStyle: 'long', earrings: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' }, { top: '#E86F8A', topD: '#C9546F', pallu: '#F7C3CF', border: C.gold, pants: { c: '#F7C3CF', d: '#E3A8B6', hem: 150 } });
const MEHTA_S = dress({ male: true, hairStyle: 'short', glasses: true, mustache: true, skin: '#C08460', skin2: '#A86E4E', hair: '#8A8A8A' }, { top: '#6B7280', topD: '#525863', buttons: true, sleeveTo: .95, pants: { c: '#6B7280', d: '#525863', hem: 40 } });
const AMIT_S = {
  office: dress({ male: true, hairStyle: 'short', skin: '#D3A07A', skin2: '#BE8862', hair: '#1A120D' }, { top: '#F2F4F7', topD: '#D6DAE0', collar: '#FFFFFF', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } }),
};

// Doosri almari (2026-12-18): Pooja (POOJA_A lilac kurti, plait) and her husband Amit (AMIT_A grey t-shirt, track
// pants, beard stubble look via a moustache). New faces.
const POOJA_A = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1E140F' },
  { top: '#B8A1DC', topD: '#9A82C2', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const AMIT_A = dress({ male: true, hairStyle: 'quiff', mustache: true, skin: '#B57C55', skin2: '#9C6743', hair: '#140D09' },
  { top: '#7D8794', topD: '#646D78', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } });

// Dadi ka gharchola (2026-12-18): Hetal (HETAL_G .home cream kurti / .gharchola red-and-white bandhani gharchola saree
// with a gold border), Dadi (DADI_G white saree, specs, grey bun, prayer beads; DADI_G.young = Dadi as a young bride in
// her gharchola, for the old photo), Dadaji (DADAJI_G white kurta, specs, grey hair) and two relatives (RELATIVES_G).
const GHARCHOLA = { c: '#B5121B', d: '#8C0C14', dupatta: '#B5121B', pattern: 'polka', pc: '#FFFFFF' };
const HETAL_G_BASE = { hairStyle: 'bun', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const HETAL_G = {
  home: dress(HETAL_G_BASE, { top: '#F2E6CF', topD: '#D9CBAE', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  gharchola: dress(HETAL_G_BASE, { gajra: true, necklace: true, sindoor: false, top: '#B5121B', topD: '#8C0C14', pallu: '#B5121B', border: C.gold,
    skirt: { c: '#B5121B', d: '#8C0C14', b: C.gold, w: 210, saree: true, pattern: 'polka', pc: '#FFFFFF' }, drape: { c: '#B5121B', b: C.gold } }),
};
const DADI_G = dress({ hairStyle: 'greybun', glasses: true, wide: true, bindi: true, bangles: true, necklace: true, skin: '#B97A55', skin2: '#A0663F' },
  { top: '#F7F4EE', topD: '#DCD6CB', pallu: '#F7F4EE', border: '#C9A24A', skirt: { c: '#F7F4EE', d: '#DCD6CB', b: '#C9A24A', w: 210, saree: true }, drape: { c: '#F7F4EE', b: '#C9A24A' } });
DADI_G.young = dress({ hairStyle: 'bun', bindi: true, bangles: true, necklace: true, earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },
  { top: '#B5121B', topD: '#8C0C14', pallu: '#B5121B', border: C.gold, skirt: { c: '#B5121B', d: '#8C0C14', b: C.gold, w: 210, saree: true, pattern: 'polka', pc: '#FFFFFF' }, drape: { c: '#B5121B', b: C.gold } });
const DADAJI_G = dress({ male: true, hairStyle: 'short', glasses: true, mustache: true, skin: '#B97A55', skin2: '#A0663F', hair: '#BDB8B0' },
  { top: '#F7F4EE', topD: '#DCD6CB', buttons: true, sleeveTo: .95, pants: { c: '#F7F4EE', d: '#DCD6CB', hem: 150 } });
const RELATIVES_G = [
  dress({ hairStyle: 'bun', earrings: true, bindi: true, bangles: true, wide: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F' }, { top: '#2F8A4E', topD: '#22693A', pallu: '#F3D58A', border: C.gold, skirt: { c: '#2F8A4E', d: '#22693A', b: C.gold, w: 205, saree: true }, drape: { c: '#2F8A4E', b: C.gold } }),
  dress({ hairStyle: 'long', earrings: true, bindi: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' }, { top: '#E86F8A', topD: '#C9546F', pallu: '#F7C3CF', border: C.gold, pants: { c: '#F7C3CF', d: '#E3A8B6', hem: 150 } }),
];

// ===== Shop aur Renter (2026-12-17) =====
// Kaka: a Gujarati rental-shop owner in his 50s (grey hair and moustache, cream kurta). Bored at first, then busy and proud.
const SR_KAKA = { male: true, wide: true, mustache: true, hair: '#9A948C', skin: '#A86B48', skin2: '#93593A', top: '#F2E6CC', topD: '#D9C8A4', embroidery: true, pants: { c: '#FBF6EC', d: '#E2D8C6', hem: 150 } };
// The renter: a young Gujarati girl, long braid. .kurti = pink kurti for every day, .garba = a mirror-work chaniya choli.
const SR_RENTER = {
  kurti: { hairStyle: 'braid', top: C.pink, topD: C.pinkDark, skin: '#C98B62', skin2: '#B07550', earrings: true, bangles: true, pants: { c: '#F4EDE2', d: '#DCD2C3', hem: 150 } },
  garba: { hairStyle: 'braid', top: C.lehenga, topD: C.lehengaDark, pallu: '#F2C14E', border: C.gold, embroidery: true, necklace: true, skin: '#C98B62', skin2: '#B07550', earrings: true, bangles: true, skirt: { c: '#2F6E99', d: '#244F70', b: C.gold, w: 230 } }
};
// Dadi laal saree (2026-12-18): Hetal's new look (HETAL_L .home cream kurti, open hair, jhumkas / .saree red silk saree
// with a wide gold zari border) and young Dadi in the same kind of saree (DADI_L_YOUNG, for the old photo). Dadi and
// Dadaji are DADI_G / DADAJI_G (Dadaji gets a walking stick from walkingStickSVG).
const SILK_RED = { c: '#B3141C', d: '#86101A', b: '#E2B33C' };
const HETAL_L_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const HETAL_L = {
  home: dress(HETAL_L_BASE, { top: '#F2E6CF', topD: '#D9CBAE', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  saree: dress(HETAL_L_BASE, { necklace: true, top: SILK_RED.c, topD: SILK_RED.d, pallu: SILK_RED.c, border: SILK_RED.b,
    skirt: { c: SILK_RED.c, d: SILK_RED.d, b: SILK_RED.b, w: 210, saree: true, pattern: 'border', pc: SILK_RED.b }, drape: { c: SILK_RED.c, b: SILK_RED.b } }),
};
const DADI_L_YOUNG = dress({ hairStyle: 'bun', bindi: true, bangles: true, necklace: true, earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },
  { top: SILK_RED.c, topD: SILK_RED.d, pallu: SILK_RED.c, border: SILK_RED.b, skirt: { c: SILK_RED.c, d: SILK_RED.d, b: SILK_RED.b, w: 210, saree: true, pattern: 'border', pc: SILK_RED.b }, drape: { c: SILK_RED.c, b: SILK_RED.b } });

// Packers teen dabbe (2026-12-18): Nidhi (NIDHI_P, grey t-shirt, hair tied back, jeans) and the packer Sonu bhaiya
// (SONU_P, blue uniform shirt and cap, navy trousers).
const NIDHI_P = dress({ hairStyle: 'bun', earrings: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },
  { top: '#9AA0A8', topD: '#80868E', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } });
const SONU_P = dress({ male: true, hairStyle: 'short', mustache: true, cap: '#2F5FA8', skin: '#A86B48', skin2: '#93593A', hair: '#140D09' },
  { top: '#3C72C4', topD: '#2F5FA8', buttons: true, pants: { c: '#23324F', d: '#1A2640', hem: 20 } });

// Mummy ko laga bech rahi (2026-12-18): Krupa (KRUPA_MB, teal kurti, open hair, jhumkas, small bindi), her royal-blue
// lehenga with a silver border (BLUE_LEH_MB), Mummy (MUMMY_MB, maroon saree, specs on a chain), Papa (PAPA_MB, white
// kurta, specs), little brother Harsh (HARSH_MB, yellow t-shirt) and two renter girls (RENTERS_MB).
const BLUE_LEH_MB = { c: '#1F3FA6', d: '#152E80', dupatta: '#C9D2E8' };
const KRUPA_MB = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },
  { top: '#1E8C8A', topD: '#156E6C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const MUMMY_MB = dress({ hairStyle: 'bun', glasses: true, glassesChain: C.gold, wide: true, bindi: true, bangles: true, necklace: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' },
  { top: '#8C1F2E', topD: '#6E1622', pallu: '#8C1F2E', border: C.gold, skirt: { c: '#8C1F2E', d: '#6E1622', b: C.gold, w: 210, saree: true }, drape: { c: '#8C1F2E', b: C.gold } });
const PAPA_MB = dress({ male: true, wide: true, hairStyle: 'short', glasses: true, mustache: true, skin: '#B57C55', skin2: '#9C6743', hair: '#4A4540' },
  { top: '#F7F4EE', topD: '#DCD6CB', buttons: true, sleeveTo: .95, pants: { c: '#F7F4EE', d: '#DCD6CB', hem: 150 } });
const HARSH_MB = dress({ male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' },
  { top: '#F2C14E', topD: '#D9A52E', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } });
const RENTERS_MB = [
  dress({ hairStyle: 'long', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' }, { top: '#E86F8A', topD: '#C9546F', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }),
  dress({ hairStyle: 'bun', earrings: true, bindi: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { top: '#F28C38', topD: '#D46F1E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
];

// ===== Pichli Shaadi Wala Lehenga (2026-12-17) =====
// Pati: 30s, light blue check shirt, moustache; panics about bills, then wants to list his own sherwani.
const PP_PATI = {
  shirt: { male: true, mustache: true, hair: '#1E140F', skin: '#B97A55', skin2: '#A0663F', top: '#A9CBE8', topD: '#86ABCB', checks: '#6E95BF', pants: { c: '#3A4150', d: '#2B313D', hem: 150 } },
  sherwani: { male: true, mustache: true, hair: '#1E140F', skin: '#B97A55', skin2: '#A0663F', top: '#E9CF8E', topD: '#C9AE6A', embroidery: true, buttons: true, pants: { c: '#FBF6EC', d: '#E2D8C6', hem: 150 } }
};
// Patni: 30s, long open hair, expressive, a little smug. .old = the maroon lehenga from Pinky's wedding, .glam = the new
// rented designer lehenga (blush pink and gold).
const PP_PATNI = {
  old: { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07550', top: '#8E1B2A', topD: '#6E1320', pallu: '#C9A24A', border: '#C9A24A', skirt: { c: '#8E1B2A', d: '#6E1320', b: '#C9A24A', w: 220 } },
  glam: { hairStyle: 'long', earrings: true, bindi: true, bangles: true, necklace: true, embroidery: true, skin: '#C98B62', skin2: '#B07550', top: '#F4B6C2', topD: '#E08FA0', pallu: '#F7E3B0', border: C.gold, skirt: { c: '#F4B6C2', d: '#E08FA0', b: C.gold, w: 250 } }
};

// ===== 50 Saal Baad Dulhan (2026-12-17) =====
// Dada: 75, white kurta-dhoti and white topi, white moustache; shy, loving. .young = the groom 50 years ago (flashback).
const DS_DADA = dress({ male: true, mustache: true, topi: '#FBF8F2', hair: '#D8D3CC', skin: '#9C6644', skin2: '#86553A' },
  { top: '#FBF8F2', topD: '#E2DCD0', buttons: true, sleeveTo: .95, pants: { c: '#FBF8F2', d: '#E2DCD0', hem: 150 } });
DS_DADA.young = dress({ male: true, mustache: true, hair: '#1E140F', skin: '#A86B48', skin2: '#93593A' },
  { top: '#FBF8F2', topD: '#E2DCD0', buttons: true, pants: { c: '#FBF8F2', d: '#E2DCD0', hem: 150 } });
// Dadi: 70, grey bun, simple peach cotton saree with a thin red border; very shy. .bride = red bridal lehenga (the gift),
// .young = the bride 50 years ago in an old plain saree, no lehenga (flashback).
const DS_DADI = dress({ hairStyle: 'greybun', wide: true, bindi: true, bangles: true, skin: '#A86B48', skin2: '#93593A' },
  { top: '#E9B98C', topD: '#D29B6A', pallu: '#E9B98C', border: '#B5121B', skirt: { c: '#E9B98C', d: '#D29B6A', b: '#B5121B', w: 210, saree: true }, drape: { c: '#E9B98C', b: '#B5121B' } });
DS_DADI.bride = dress({ hairStyle: 'greybun', wide: true, bindi: true, bangles: true, necklace: true, earrings: true, embroidery: true, skin: '#A86B48', skin2: '#93593A' },
  { top: '#B5121B', topD: '#8C0C14', pallu: '#E8C25E', border: C.gold, skirt: { c: '#B5121B', d: '#8C0C14', b: C.gold, w: 250 } });
DS_DADI.young = dress({ hairStyle: 'bun', bindi: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' },
  { top: '#D9CDBA', topD: '#BFB19A', pallu: '#D9CDBA', border: '#8C7A62', skirt: { c: '#D9CDBA', d: '#BFB19A', b: '#8C7A62', w: 200, saree: true }, drape: { c: '#D9CDBA', b: '#8C7A62' } });
// The boutique owner: a young woman with glasses and long open hair, emerald kurti; kind, tears up easily.
const DS_OWNER = dress({ hairStyle: 'long', glasses: true, earrings: true, skin: '#C98B62', skin2: '#B07550', hair: '#1E140F' },
  { top: '#1F7A4D', topD: '#165C39', border: C.gold, pants: { c: '#F3E3C0', d: '#DCC8A0', hem: 150 } });

// Mummy kitty queen (2026-12-19): Krisha (KRISHA_K, mustard kurti), Mummy Jyotsnaben (JYOTSNA_K .cotton simple cotton
// saree / .royal royal purple silk saree with zari), Sharda aunty (SHARDA_K, pink silk, lots of jewellery) and Meena
// aunty (MEENA_K, green saree).
const KRISHA_K = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },
  { top: '#E3A72F', topD: '#C68B1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const JYOTSNA_BASE = { hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' };
const JYOTSNA_K = {
  cotton: dress(JYOTSNA_BASE, { top: '#B9C9D6', topD: '#9DB0BF', pallu: '#B9C9D6', border: '#7F95A6', skirt: { c: '#B9C9D6', d: '#9DB0BF', b: '#7F95A6', w: 210, saree: true }, drape: { c: '#B9C9D6', b: '#7F95A6' } }),
  royal: dress(Object.assign({}, JYOTSNA_BASE, { necklace: true, earrings: true }), { top: '#5B2A86', topD: '#44206A', pallu: '#5B2A86', border: C.gold,
    skirt: { c: '#5B2A86', d: '#44206A', b: C.gold, w: 210, saree: true, pattern: 'border', pc: C.gold }, drape: { c: '#5B2A86', b: C.gold } }),
};
const SHARDA_K = dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, necklace: true, earrings: true, glasses: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1E140F' },
  { top: '#D63F7A', topD: '#B02C62', pallu: '#D63F7A', border: C.gold, skirt: { c: '#D63F7A', d: '#B02C62', b: C.gold, w: 210, saree: true }, drape: { c: '#D63F7A', b: C.gold } });
const MEENA_K = dress({ hairStyle: 'bun', bindi: true, bangles: true, earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' },
  { top: '#2F8A4E', topD: '#22693A', pallu: '#2F8A4E', border: C.gold, skirt: { c: '#2F8A4E', d: '#22693A', b: C.gold, w: 205, saree: true }, drape: { c: '#2F8A4E', b: C.gold } });

// 15 kurte (2026-12-19): narrator Nikhil (NIKHIL_KU .home black t-shirt / .kurta), friends Harsh (HARSH_KU) and Dev (DEV_KU),
// each with .home (t-shirt) and .kurta (a kurta from Nikhil's rainbow almari) looks.
const KU_KURTA = (c, d) => ({ top: c, topD: d, embroidery: true, buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const NIKHIL_KU_B = { male: true, hairStyle: 'quiff', beard: true, skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' };
const NIKHIL_KU = { home: dress(NIKHIL_KU_B, { top: '#222428', topD: '#111214', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }), kurta: dress(NIKHIL_KU_B, KU_KURTA('#1F6F8B', '#165870')) };
const HARSH_KU_B = { male: true, hairStyle: 'short', mustache: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const HARSH_KU = { home: dress(HARSH_KU_B, { top: '#D9473F', topD: '#B5362F', pants: { c: '#4A4540', d: '#36322E', hem: 20 } }), kurta: dress(HARSH_KU_B, KU_KURTA('#E3A72F', '#C68B1C')) };
const DEV_KU_B = { male: true, hairStyle: 'quiff', glasses: true, skin: '#B57C55', skin2: '#9C6743', hair: '#1A120D' };
const DEV_KU = { home: dress(DEV_KU_B, { top: '#3E9A5E', topD: '#2E7A48', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }), kurta: dress(DEV_KU_B, KU_KURTA('#7C5CC4', '#6247A3')) };
const KURTA_RAINBOW = ['#C0262D', '#E8642C', '#E3A72F', '#F2C14E', '#3E9A5E', '#1E8C8A', '#1F6F8B', '#2F5FA8', '#5B2A86', '#7C5CC4', '#D63F7A', '#E86F8A', '#8C1F2E', '#FBFBF6', '#222428'];

// ===== Wedding Tax (2026-12-18) =====
// Raju: mid-20s, teal T-shirt and jeans, smart and a bit cheeky. Behen: his sister, mustard kurti, pink dupatta, braid.
// The dukandar: 50s lehenga-shop owner, mustard Nehru waistcoat over a white kurta, moustache, measuring tape.
const WT_RAJU = { male: true, hair: '#1E140F', skin: '#C98B62', skin2: '#B07550', top: '#1FA3A0', topD: '#16807D', pants: { c: '#3E64A8', d: '#2E4E88', hem: 30 } };
const WT_BEHEN = { hairStyle: 'braid', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07550', hair: '#1E140F', top: '#E5A82E', topD: '#C68A1C', pallu: '#F28BB4', border: '#F28BB4', drape: { c: '#F28BB4', b: '#E0609A' }, pants: { c: '#F6E7C8', d: '#E2CFA8', hem: 150 } };
WT_BEHEN.glam = { hairStyle: 'braid', earrings: true, bindi: true, bangles: true, necklace: true, embroidery: true, skin: '#C98B62', skin2: '#B07550', hair: '#1E140F', top: '#F06AA4', topD: '#D24E88', pallu: '#F8D36A', border: C.gold, skirt: { c: '#F06AA4', d: '#D24E88', b: C.gold, w: 240 } };
const WT_DUKANDAR = { male: true, wide: true, mustache: true, tape: true, vest: '#C9962E', hair: '#5E5852', skin: '#B97A55', skin2: '#A0663F', top: '#FBF8F2', topD: '#E2DCD0', pants: { c: '#FBF8F2', d: '#E2DCD0', hem: 150 } };

// Do behnein ek lehenga (2026-12-19): Didi Isha (ISHA_DB .home blue top / .red Mummy's red lehenga), Ritu (RITU_DB
// .home pink hoodie / .peach rented peach-gold lehenga) and Mummy (MUMMY_DB, green saree). RED_LEH_DB / PEACH_LEH_DB
// are the two lehengas as lehengaHangerSVG looks.
const RED_LEH_DB = { c: '#B3202A', d: '#8C1720', dupatta: '#E8B23A' };
const PEACH_LEH_DB = { c: '#F2B48C', d: '#DE9670', dupatta: '#F6D68A' };
const LEH_LOOK_DB = (L, b) => ({ top: L.c, topD: L.d, pallu: L.dupatta, border: b, skirt: { c: L.c, d: L.d, b, w: 220 }, pants: undefined });
const ISHA_DB_B = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const ISHA_DB = { home: dress(ISHA_DB_B, { top: '#2F5FA8', topD: '#244A85', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }),
  red: dress(Object.assign({}, ISHA_DB_B, { necklace: true }), LEH_LOOK_DB(RED_LEH_DB, C.gold)) };
const RITU_DB_B = { hairStyle: 'long', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' };
const RITU_DB = { home: dress(RITU_DB_B, { top: '#E86F8A', topD: '#C9546F', sleeveTo: .95, pants: { c: '#4A4540', d: '#36322E', hem: 20 } }),
  peach: dress(Object.assign({}, RITU_DB_B, { necklace: true, bindi: true, bangles: true }), LEH_LOOK_DB(PEACH_LEH_DB, '#D9A52E')) };
const MUMMY_DB = dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' },
  { top: '#2F8A4E', topD: '#22693A', pallu: '#2F8A4E', border: C.gold, skirt: { c: '#2F8A4E', d: '#22693A', b: C.gold, w: 210, saree: true }, drape: { c: '#2F8A4E', b: C.gold } });

// Insta no repeat (2026-12-19): creator Tanya (TANYA_IR .home lilac co-ord set / .teal her posted teal lehenga), friend
// Mahi (MAHI_IR, hoodie) and renter Riya (RIYA_IR, wearing Tanya's teal lehenga). TEAL_LEH_IR as a lehengaHangerSVG look.
const TEAL_LEH_IR = { c: '#1E8C8A', d: '#156E6C', dupatta: '#F2C14E' };
const TANYA_IR_B = { hairStyle: 'long', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1A120D' };
const TANYA_IR = { home: dress(TANYA_IR_B, { top: '#B79CE0', topD: '#9B7FC9', pants: { c: '#B79CE0', d: '#9B7FC9', hem: 20 } }),
  teal: dress(Object.assign({}, TANYA_IR_B, { necklace: true, bindi: true, bangles: true }), LEH_LOOK_DB(TEAL_LEH_IR, C.gold)) };
const MAHI_IR = dress({ hairStyle: 'bun', earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' }, { top: '#6C8A9E', topD: '#56707F', sleeveTo: .95, pants: { c: '#3F5A82', d: '#30476A', hem: 20 } });
const RIYA_IR = dress({ hairStyle: 'bun', earrings: true, bindi: true, bangles: true, necklace: true, skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' }, LEH_LOOK_DB(TEAL_LEH_IR, C.gold));

// Roka sherwani (2026-12-19): Yash (YASH_RS .home grey t-shirt / .sherwani royal navy sherwani), friend Parth (PARTH_RS),
// the girl's father Rameshbhai (RAMESH_RS, white kurta, moustache) and Khushi (KHUSHI_RS, pink suit). NAVY_SHER_RS is the
// sherwani as a card look (arPickScreen / listScreen).
const NAVY_SHER_RS = { sherwani: true, c: '#1F2F5C', d: '#16234A' };
const YASH_RS_B = { male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' };
const YASH_RS = { home: dress(YASH_RS_B, { top: '#8A9099', topD: '#6F757D', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }),
  sherwani: dress(YASH_RS_B, { top: '#1F2F5C', topD: '#16234A', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#F8EEDC', d: '#E2D3BA', hem: 250 } }) };
const PARTH_RS = dress({ male: true, hairStyle: 'short', beard: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' }, { top: '#E8642C', topD: '#C94F1C', pants: { c: '#4A4540', d: '#36322E', hem: 20 } });
const RAMESH_RS = dress({ male: true, wide: true, hairStyle: 'short', mustache: true, glasses: true, skin: '#B57C55', skin2: '#9C6743', hair: '#5A5550' },
  { top: '#F7F4EE', topD: '#DCD6CB', buttons: true, sleeveTo: .95, pants: { c: '#F7F4EE', d: '#DCD6CB', hem: 150 } });
const KHUSHI_RS = dress({ hairStyle: 'braid', earrings: true, bindi: true, bangles: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1A120D' },
  { top: '#E86F8A', topD: '#C9546F', embroidery: true, pallu: '#F6D68A', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });

// ===== Kharida nahi, Rent kiya (2026-12-18) =====
// The try-on girl: early 20s, open long hair, jhumkas, a maroon satin lehenga with a silver fringed cape blouse.
// KN_GIRL(p) builds her look; p names the satin shine (`${p}-sat`) and flare group (`${p}-skirt`) so a mirror
// reflection can be a second copy with its own ids.
function KN_GIRL(p) {
  return { hairStyle: 'long', earrings: true, bangles: true, necklace: true, skin: '#E0A882', skin2: '#C98D68', hair: '#2A1A14', top: '#7A1424', topD: '#5A0E1A',
    fringeCape: '#ECE7DE', border: '#CFC8BC', skirt: { c: '#8E1B2E', d: '#5E0F1D', b: '#E8E2D6', w: 250, h: 340, satin: p + '-sat', gid: p + '-skirt' } };
}

// Husband shopping bags (2026-12-20): Pooja (POOJA_HB .home mustard kurti, open hair / .wine her wine wedding lehenga),
// husband Karan (KARAN_HB, white kurta, normal height), renters RENTERS_HB (3 girls, one in Pooja's wine lehenga).
// WINE_LEH_HB / PEACH_LEH_HB / EMERALD_LEH_HB are the lehengas as hanger looks.
const WINE_LEH_HB = { c: '#7A1F3D', d: '#5C162E', dupatta: '#E8B23A' };
const PEACH_LEH_HB = { c: '#F3A98A', d: '#D98868', dupatta: '#F6D68A' };
const EMERALD_LEH_HB = { c: '#1F7A55', d: '#165C40', dupatta: '#E8B23A' };
const POOJA_HB_B = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, sindoor: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const POOJA_HB = { home: dress(POOJA_HB_B, { top: '#E0A526', topD: '#C08A16', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  wine: dress(POOJA_HB_B, LEH_LOOK_DB(WINE_LEH_HB, C.gold)) };
const KARAN_HB = dress({ male: true, hairStyle: 'short', skin: '#BF8661', skin2: '#A66F4C', hair: '#1E140F' },
  { top: '#F7F4EE', topD: '#DCD6CB', buttons: true, sleeveTo: .95, pants: { c: '#F7F4EE', d: '#DCD6CB', hem: 150 } });
const RENTERS_HB = [RENTERS_MB[0], RENTERS_MB[1],
  dress({ hairStyle: 'braid', earrings: true, skin: '#D19A72', skin2: '#BD8460', hair: '#2A1A12' }, { top: '#4F86C6', topD: '#3A6AA3', pants: { c: '#3F4A5A', d: '#2E3744', hem: 20 } })];
const RENTER_WINE_HB = dress({ hairStyle: 'bun', earrings: true, bindi: true, bangles: true, necklace: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1A120D' }, LEH_LOOK_DB(WINE_LEH_HB, C.gold));
// Day-by-day home outfits for the Mon / Wed / Fri montage (Husband shopping bags, 2026-12-20)
const POOJA_HB_DAYS = [POOJA_HB.home,
  dress(POOJA_HB_B, { top: '#3E8E7E', topD: '#2E6E61', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  dress(POOJA_HB_B, { top: '#C9546F', topD: '#A63F59', embroidery: true, pants: { c: '#F3E3C8', d: '#E0CCAA', hem: 150 } })];
const KARAN_HB_B = { male: true, hairStyle: 'short', skin: '#BF8661', skin2: '#A66F4C', hair: '#1E140F' };
const KARAN_HB_DAYS = [KARAN_HB,
  dress(KARAN_HB_B, { top: '#5B7FB5', topD: '#46669A', pants: { c: '#3F4A5A', d: '#2E3744', hem: 20 } }),
  dress(KARAN_HB_B, { top: '#8A9A5B', topD: '#6F7E46', pants: { c: '#E8DCC8', d: '#D3C4A8', hem: 20 } })];

// Mummy ka lehenga shaadi mein (2026-12-20): Hetal (HETAL_ML .home green kurti / .suit simple peach suit at the wedding),
// Mummy Jyotsnaben (MUMMY_ML maroon saree, specs on a chain; MUMMY_ML_BRIDE young Mummy in her gold-red wedding lehenga),
// Riya the bride's sister (RIYA_ML, the same lehenga), aunties (AUNTIES_ML). VINTAGE_LEH_ML = the lehenga as a hanger look.
const VINTAGE_LEH_ML = { c: '#A8192A', d: '#7E1220', dupatta: '#E3B341' };
const HETAL_ML_B = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const HETAL_ML = { home: dress(HETAL_ML_B, { top: '#3E8E5E', topD: '#2E6E48', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  suit: dress(HETAL_ML_B, { top: '#F3B79A', topD: '#D9977A', pallu: '#F6D68A', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }) };
const MUMMY_ML = dress({ hairStyle: 'bun', glasses: true, glassesChain: C.gold, wide: true, bindi: true, bangles: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' },
  { top: '#7E1E2E', topD: '#601522', pallu: '#7E1E2E', border: C.gold, skirt: { c: '#7E1E2E', d: '#601522', b: C.gold, w: 210, saree: true }, drape: { c: '#7E1E2E', b: C.gold } });
const MUMMY_ML_BRIDE = dress({ hairStyle: 'bun', bindi: true, bangles: true, necklace: true, sindoor: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' },
  Object.assign(LEH_LOOK_DB(VINTAGE_LEH_ML, C.gold), { embroidery: true }));
const RIYA_ML = dress({ hairStyle: 'braid', bindi: true, bangles: true, necklace: true, earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1A120D' },
  Object.assign(LEH_LOOK_DB(VINTAGE_LEH_ML, C.gold), { embroidery: true }));
const AUNTIES_ML = [
  dress({ hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, skin: '#B57C55', skin2: '#9C6743', hair: '#4A4540' },
    { top: '#2F8A4E', topD: '#22693A', pallu: '#2F8A4E', border: C.gold, skirt: { c: '#2F8A4E', d: '#22693A', b: C.gold, w: 210, saree: true }, drape: { c: '#2F8A4E', b: C.gold } }),
  dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, necklace: true, skin: '#C08460', skin2: '#A86E4E', hair: '#2A1A12' },
    { top: '#7A4FA0', topD: '#5D3A7E', pallu: '#7A4FA0', border: C.gold, skirt: { c: '#7A4FA0', d: '#5D3A7E', b: C.gold, w: 210, saree: true }, drape: { c: '#7A4FA0', b: C.gold } }),
  dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, skin: '#A86E4E', skin2: '#8F5C3E', hair: '#3A2A20' },
    { top: '#E07A2E', topD: '#C0611A', pallu: '#E07A2E', border: C.gold, skirt: { c: '#E07A2E', d: '#C0611A', b: C.gold, w: 210, saree: true }, drape: { c: '#E07A2E', b: C.gold } })];

// Padosan aunty roz shaadi (2026-12-20): Krisha (KRISHA_PA, rust kurti, open hair), neighbour Kokila aunty (KOKILA_PA,
// purple saree, big bindi, phone), renters RENTERS_PA (a girl, a boy, an aunty). Krisha's Mummy reuses MUMMY_DB.
const KRISHA_PA = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },
  { top: '#B5532A', topD: '#94411E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const KOKILA_PA = dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, necklace: true, earrings: true, sindoor: true, skin: '#B57C55', skin2: '#9C6743', hair: '#2A1A12' },
  { top: '#6B3FA0', topD: '#522E7E', pallu: '#6B3FA0', border: C.gold, skirt: { c: '#6B3FA0', d: '#522E7E', b: C.gold, w: 215, saree: true }, drape: { c: '#6B3FA0', b: C.gold } });
const RENTERS_PA = [RENTERS_MB[0],
  dress({ male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' }, { top: '#3F7FBF', topD: '#2F66A0', pants: { c: '#3F4A5A', d: '#2E3744', hem: 20 } }),
  dress({ hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#4A4540' },
    { top: '#E0A526', topD: '#C08A16', pallu: '#E0A526', border: C.red, skirt: { c: '#E0A526', d: '#C08A16', b: C.red, w: 210, saree: true }, drape: { c: '#E0A526', b: C.red } })];
const SHER_PA = { sherwani: true, c: '#F2E2C4', d: '#C9A24A' };

// Family matching haldi (2026-12-20): Meera (MEERA_FM .home sky-blue kurti / .haldi), and the family in matching
// yellow-and-white haldi outfits FAMILY_FM (8: Papa, Mummy, Chacha, Chachi, Meera, Bhai, cousin boy, cousin girl —
// PAPA_FM, MUMMY_FM are .haldi / .home), and a second family RENT_FAM_FM (8) in the same outfits.
const HALDI_M_FM = { top: '#F2C94C', topD: '#D9A92E', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };
const HALDI_F_FM = { top: '#F2C94C', topD: '#D9A92E', embroidery: true, pallu: '#FFF8EC', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } };
const FM_BASES = [
  { male: true, wide: true, hairStyle: 'short', glasses: true, mustache: true, skin: '#B57C55', skin2: '#9C6743', hair: '#4A4540' },   // Papa
  { hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' },        // Mummy
  { male: true, hairStyle: 'short', beard: true, skin: '#C08460', skin2: '#A86E4E', hair: '#2A1A12' },                                   // Chacha
  { hairStyle: 'bun', bindi: true, bangles: true, sindoor: true, earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },   // Chachi
  { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' },                  // Meera
  { male: true, hairStyle: 'quiff', skin: '#BF8661', skin2: '#A66F4C', hair: '#140D09' },                                                // Bhai
  { male: true, hairStyle: 'short', skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' },                                                // cousin boy
  { hairStyle: 'braid', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' }];                                           // cousin girl
const FAMILY_FM = FM_BASES.map(b => dress(b, b.male ? HALDI_M_FM : HALDI_F_FM));
const MEERA_FM = { home: dress(FM_BASES[4], { top: '#7FB8E0', topD: '#5E9CC6', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }), haldi: FAMILY_FM[4] };
const PAPA_FM = { haldi: FAMILY_FM[0], home: dress(FM_BASES[0], { top: '#8A9A5B', topD: '#6F7E46', buttons: true, pants: { c: '#E8DCC8', d: '#D3C4A8', hem: 20 } }) };
const MUMMY_FM = { haldi: FAMILY_FM[1], home: dress(FM_BASES[1], { top: '#C0262D', topD: '#97151B', pallu: '#C0262D', border: C.gold, skirt: { c: '#C0262D', d: '#97151B', b: C.gold, w: 210, saree: true }, drape: { c: '#C0262D', b: C.gold } }) };
const RENT_FAM_FM = [
  { male: true, wide: true, hairStyle: 'short', mustache: true, skin: '#A86E4E', skin2: '#8F5C3E', hair: '#3A2A20' },
  { hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, sindoor: true, skin: '#C08460', skin2: '#A86E4E', hair: '#4A4540' },
  { male: true, hairStyle: 'quiff', beard: true, skin: '#D19A72', skin2: '#BD8460', hair: '#140D09' },
  { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' },
  { hairStyle: 'braid', earrings: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#2A1A12' },
  { male: true, hairStyle: 'short', glasses: true, skin: '#BF8661', skin2: '#A66F4C', hair: '#1E140F' },
  { male: true, hairStyle: 'quiff', skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' },
  { hairStyle: 'bun', earrings: true, bindi: true, skin: '#A86E4E', skin2: '#8F5C3E', hair: '#1A120D' }].map(b => dress(b, b.male ? HALDI_M_FM : HALDI_F_FM));
const HALDI_KURTA_FM = { kurta: true, c: '#F2C94C', d: '#D9A92E' };

// Boss ki beti, mera lehenga (2026-12-21): Nidhi (NIDHI_BB .office rust kurti + ID card on a lanyard, .home, .suit
// pastel lavender suit, .leh her peach lehenga with gold gota), boss Mr. Desai (DESAI_BB charcoal bandhgala, glasses,
// proud dad), his daughter Riya (RIYA_BB in Nidhi's peach lehenga), guests GUESTS_BB. Office friends reuse KUNAL_S
// and PRIYA_OS. PEACH_GOTA_BB = the same lehenga for hangers and app cards.
const NIDHI_BB_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' };
const PEACH_GOTA_BB = { c: '#F3A98A', d: '#D98868', b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#F8D9A8' };
const PEACH_GOTA_DRESS_BB = { necklace: true, top: '#F3A98A', topD: '#D98868', pallu: '#F8D9A8', border: C.gold, embroidery: true, skirt: { c: '#F3A98A', d: '#D98868', b: C.gold, w: 230, pattern: 'border', pc: '#F2D27A' } };
const NIDHI_BB = {
  office: dress(Object.assign({ lanyard: true }, NIDHI_BB_BASE), { top: '#B5532A', topD: '#93401E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  home: dress(NIDHI_BB_BASE, { top: '#B5532A', topD: '#93401E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  suit: dress(NIDHI_BB_BASE, { top: '#C9B6E4', topD: '#AD98CF', embroidery: true, pallu: '#EDE4F7', pants: { c: '#EDE4F7', d: '#D9CDEB', hem: 150 } }),
  leh: dress(NIDHI_BB_BASE, PEACH_GOTA_DRESS_BB),
};
const DESAI_BB = dress({ male: true, wide: true, hairStyle: 'short', glasses: true, mustache: true, skin: '#A86E4E', skin2: '#8F5C3E', hair: '#BDBDBD' }, { top: '#4A4F5A', topD: '#363A43', buttons: true, sleeveTo: .95, pants: { c: '#4A4F5A', d: '#363A43', hem: 40 } });
const RIYA_BB = dress({ hairStyle: 'bun', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, PEACH_GOTA_DRESS_BB);
const GUESTS_BB = [
  dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, glasses: true, skin: '#C08460', skin2: '#A86E4E', hair: '#4A4540' }, { top: '#2E7D6B', topD: '#215C4F', pallu: '#2E7D6B', border: C.gold, skirt: { c: '#2E7D6B', d: '#215C4F', b: C.gold, w: 210, saree: true }, drape: { c: '#2E7D6B', b: C.gold } }),
  dress({ male: true, hairStyle: 'short', beard: true, skin: '#D19A72', skin2: '#BD8460', hair: '#2A1A12' }, { top: '#E8D9B0', topD: '#CDBB8E', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } })];

// ===== Pin Pe Lehenga Dikha (2026-12-19) =====
// Riya: mid-20s, lavender kurti with a mustard dupatta, cream pants, a braid; `.glam` the pink pin lehenga she rents.
// PR_DIDI: the friend who lists her old lehenga (teal kurti, open hair).
const PR_RIYA = { hairStyle: 'braid', earrings: true, bindi: true, bangles: true, skin: '#D99A72', skin2: '#BF7F58', hair: '#24160F', top: '#8C6BC8', topD: '#6E50A8', pallu: '#E5A82E', border: '#E5A82E', drape: { c: '#E5A82E', b: '#C9821E' }, pants: { c: '#F4E9D2', d: '#E0D0B0', hem: 150 } };
PR_RIYA.glam = { hairStyle: 'braid', earrings: true, bindi: true, bangles: true, necklace: true, tikka: true, embroidery: true, skin: '#D99A72', skin2: '#BF7F58', hair: '#24160F', top: '#F06AA4', topD: '#D24E88', pallu: '#F8D36A', border: C.gold, drape: { c: '#F9C2DA', b: C.gold }, skirt: { c: '#F06AA4', d: '#D24E88', b: C.gold, w: 245, pattern: 'sequin', pc: '#FFE7A8' } };
PR_RIYA.loose = Object.assign({}, PR_RIYA.glam, { top: '#C9405F', topD: '#A82E4A', drape: null, skirt: { c: '#C9405F', d: '#A82E4A', b: C.gold, w: 270 } });
const PR_DIDI = { hairStyle: 'long', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07550', hair: '#1E140F', top: '#1FA3A0', topD: '#16807D', pants: { c: '#F6E7C8', d: '#E2CFA8', hem: 150 } };

// ===== Aaj Koi Bina Outfit Nahi Jayega (2026-12-19) =====
// AK_MASCOT: the Anokhi Reet mascot girl: maroon-and-gold chaniya choli with mirror dots, a gold dupatta, a bun with
// a gajra, a bindi and jhumkas. AK_MASCOT.glam: the dream lehenga look (pink with gold).
const AK_MASCOT = { hairStyle: 'bun', gajra: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#E0A882', skin2: '#C98D68', hair: '#24160F', top: '#890304', topD: '#5E0203', pallu: '#F8D36A', border: '#F8D36A', drape: { c: '#F8D36A', b: '#D6A23A' }, skirt: { c: '#890304', d: '#5E0203', b: '#F8D36A', w: 240, pattern: 'polka', pc: '#F8D36A' } };
AK_MASCOT.glam = Object.assign({}, AK_MASCOT, { top: '#F06AA4', topD: '#D24E88', drape: { c: '#F9C2DA', b: C.gold }, skirt: { c: '#F06AA4', d: '#D24E88', b: C.gold, w: 250, pattern: 'sequin', pc: '#FFE7A8' } });

// ===== 6 Wedding Guest Looks (2026-12-19): one illustrated girl (long wavy open hair) in six Anokhi Reet looks =====
const WG_BASE = { hairStyle: 'wavy', earrings: true, bangles: true, necklace: true, bindi: true, skin: '#E8B48F', skin2: '#D39B76', hair: '#3A2418' };
const WG_LOOKS = [
  // 1 Sunset Bandhani Lehenga: orange-to-pink bandhani skirt, red blouse, bandhani dupatta
  Object.assign({}, WG_BASE, { top: '#C8102E', topD: '#9A0C22', sleeveTo: 1, drape: { c: '#F07A2A', b: C.gold }, skirt: { c: '#F5901E', ombre: '#D81B4A', d: '#C2581A', b: C.gold, w: 245, pattern: 'bandhani', pc: '#FFE9C9' } }),
  // 2 Lemon Chikankari Lehenga: pale lemon with white chikan sprigs, sheer dupatta
  Object.assign({}, WG_BASE, { top: '#F4EBBE', topD: '#E2D498', sleeveTo: .5, drape: { c: '#FBF5D2', b: '#E2C46A' }, skirt: { c: '#F7F0C8', ombre: '#EEE1A4', d: '#DCCB8A', b: '#E2C46A', w: 250, pattern: 'chikan', pc: '#FFFFFF' } }),
  // 3 Blush Peplum Lehenga Set: embroidered blush peplum over a peach net skirt
  Object.assign({}, WG_BASE, { hair: '#24160F', top: '#F2C4B8', topD: '#DFA89A', skirt: { c: '#EDA595', d: '#D88979', b: '#E8C9A0', w: 235, pattern: 'net', pc: '#FFFFFF', peplum: { c: '#F5D0C5', d: '#E0A797', pc: '#C9A66B' } } }),
  // 4 Mehendi Green Lehenga: purple blouse and dupatta over a mehendi-green skirt with gold lines
  Object.assign({}, WG_BASE, { top: '#5B2A6E', topD: '#43205A', drape: { c: '#6A3480', b: C.gold }, skirt: { c: '#6E8B2E', d: '#D6A23A', b: C.gold, w: 250 } }),
  // 5 Royal Blue Anarkali Set: floor-length royal blue anarkali with a gold border, long sleeves
  Object.assign({}, WG_BASE, { hair: '#24160F', top: '#1E3FA8', topD: '#162F80', sleeveTo: 1, drape: { c: '#2347B5', b: '#C9A35A' }, skirt: { c: '#1E3FA8', d: '#162F80', b: '#C9A35A', w: 215, pattern: 'border', pc: '#C9A35A' } }),
  // 6 Ivory Jacket Anarkali: ivory anarkali with a navy embroidered jacket
  Object.assign({}, WG_BASE, { top: '#F4EEDF', topD: '#E2D8C0', sleeveTo: 1, vest: '#1F2F7A', drape: { c: '#F8F3E6', b: '#C9A35A' }, skirt: { c: '#F4EEDF', d: '#E2D8C0', b: '#C9A35A', w: 230, pattern: 'border', pc: '#1F2F7A' } }),
];

// Didi ne naukri chhod di (2026-12-21): Riya (RIYA_DN mustard kurti, open hair, jhumkas), her little brother Harsh
// (HARSH_DN t-shirt and shorts), Mummy (MUMMY_DN maroon saree, specs) and Papa (PAPA_DN white kurta). The outfits shot
// for listing: PEACH_LEH_DN (lehenga look), GREEN_SAREE_DN, CREAM_SHER_DN (hanger colours).
const RIYA_DN = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D' }, { top: '#E0A82E', topD: '#C08C1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const HARSH_DN = dress({ male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' }, { top: '#E8504A', topD: '#C33A35', pants: { c: '#3A4A63', d: '#2B384C', hem: 30, shorts: '#C08460' } });
const MUMMY_DN = dress({ hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' }, { top: '#8E1B2B', topD: '#6E1220', pallu: '#8E1B2B', border: C.gold, skirt: { c: '#8E1B2B', d: '#6E1220', b: C.gold, w: 210, saree: true }, drape: { c: '#8E1B2B', b: C.gold } });
const PAPA_DN = dress({ male: true, wide: true, hairStyle: 'short', mustache: true, skin: '#B57C55', skin2: '#9C6743', hair: '#6E6A66' }, { top: '#FBF7EF', topD: '#E6DFD2', pants: { c: '#FBF7EF', d: '#E6DFD2', hem: 200 } });
const PEACH_LEH_DN = { c: '#F3A98A', d: '#D98868', b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#F8D9A8' };
const GREEN_SAREE_DN = ['#2E8B57', '#1F6B42', C.gold];
const CREAM_SHER_DN = ['#EFE3C8', '#D6C49E'];

// Almari bhari, kuch nahi (2026-12-21): Krisha (KRISHA_AK .night oversized t-shirt and pyjamas, open hair; .lilac a
// lilac lehenga with silver work), little sister Pihu (PIHU_AK), Mummy reuses MUMMY_DN. LILAC_LEH_AK = the rented
// lehenga for app cards; KUCH_NAHI_AK = the four "kuch nahi" outfits (lehenga, saree, kurti, a loud polka lehenga).
const KRISHA_AK_BASE = { hairStyle: 'long', earrings: true, bindi: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const KRISHA_AK = {
  night: dress(KRISHA_AK_BASE, { top: '#B8C4D6', topD: '#97A6BC', pants: { c: '#F2B5C4', d: '#DE98AA', hem: 60 } }),
  lilac: dress(Object.assign({ bangles: true }, KRISHA_AK_BASE), { necklace: true, top: '#C3A6E0', topD: '#A688C8', pallu: '#E8DCF5', border: '#D9DDE3', embroidery: true, skirt: { c: '#C3A6E0', d: '#A688C8', b: '#D9DDE3', w: 230, pattern: 'sequin', pc: '#EEF1F5' } }),
};
const PIHU_AK = dress({ hairStyle: 'braid', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' }, { top: '#F2C94C', topD: '#D9A92E', pants: { c: '#7FB8E0', d: '#5E9CC6', hem: 40 } });
const LILAC_LEH_AK = { c: '#C3A6E0', d: '#A688C8', b: '#D9DDE3', pattern: 'sequin', pc: '#EEF1F5', dupatta: '#E8DCF5' };
const KUCH_NAHI_AK = [
  { c: '#C2185B', d: '#9C1249', b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#F7C3CF' },
  { saree: true, c: '#1F7A8C', d: '#155E6B', b: C.gold },
  { kurta: true, c: '#E8714A', d: '#C9573A' },
  { c: '#B5E61D', d: '#93C010', b: '#FF6FB5', pattern: 'polka', pc: '#FF6FB5', dupatta: '#FFB3D9' }];

// Shaadi wala lehenga, ek hi sawaal (2026-12-21): Nisha (NISHA_SW .home mustard kurti + mangalsutra, .suit blue suit,
// .bridal deep red lehenga with gold zari), Saas ji (SAAS_SW green saree), Mausi saas (MAUSI_SW purple saree, big
// earrings), Chachi (CHACHI_SW pink saree), husband Karan (KARAN_SW), two new brides in the same red lehenga
// (BRIDES_SW). RED_BRIDAL_SW = the lehenga for hangers, cover bags and app cards.
const NISHA_SW_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D' };
const RED_BRIDAL_SW = { c: '#A3121F', d: '#7E0C16', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#C0262D' };
const RED_BRIDAL_DRESS_SW = { necklace: true, top: '#A3121F', topD: '#7E0C16', pallu: '#C0262D', border: C.gold, embroidery: true, skirt: { c: '#A3121F', d: '#7E0C16', b: C.gold, w: 235, pattern: 'sequin', pc: '#F2D27A' } };
const NISHA_SW = {
  home: dress(NISHA_SW_BASE, { top: '#E0A82E', topD: '#C08C1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  suit: dress(NISHA_SW_BASE, { top: '#4F86C6', topD: '#3A6AA3', embroidery: true, pallu: '#BFD6EE', pants: { c: '#BFD6EE', d: '#A3C0E0', hem: 150 } }),
  bridal: dress(NISHA_SW_BASE, RED_BRIDAL_DRESS_SW),
};
const SAREE_SW = (base, c, d) => dress(base, { top: c, topD: d, pallu: c, border: C.gold, skirt: { c, d, b: C.gold, w: 210, saree: true }, drape: { c, b: C.gold } });
const SAAS_SW = SAREE_SW({ hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, sindoor: true, skin: '#B57C55', skin2: '#9C6743', hair: '#6E6A66' }, '#2E7D4F', '#215C3A');
const MAUSI_SW = SAREE_SW({ hairStyle: 'bun', wide: true, earrings: true, bindi: true, bangles: true, sindoor: true, skin: '#C98B62', skin2: '#B07856', hair: '#2A1A12' }, '#6A3FA0', '#52307E');
const CHACHI_SW = SAREE_SW({ hairStyle: 'bun', earrings: true, bindi: true, bangles: true, sindoor: true, glasses: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1A120D' }, '#E86F9A', '#C9547D');
const KARAN_SW = dress({ male: true, hairStyle: 'short', skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { top: '#3E7CB1', topD: '#2F6290', collar: '#FFFFFF', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } });
const BRIDES_SW = [
  dress({ hairStyle: 'bun', earrings: true, bindi: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' }, RED_BRIDAL_DRESS_SW),
  dress({ hairStyle: 'braid', earrings: true, bindi: true, bangles: true, skin: '#A86E4E', skin2: '#8F5C3E', hair: '#140D09' }, RED_BRIDAL_DRESS_SW)];

// Mummy vs meri pasand (2026-12-21): Pihu (PIHU_MP .home olive kurti, open hair, jhumkas; .peach the rented peach
// lehenga); Mummy reuses MUMMY_DN. HEAVY_RED_MP = Mummy's pick, IW_MP = Pihu's pastel Indo-western (hanger colours),
// PEACH_LEH_MP = the rented lehenga, MUMMY_HEAVY_MP = Mummy's three heavy lehengas.
const PIHU_MP_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F' };
const PEACH_LEH_MP = { c: '#F6C1A6', d: '#E0A285', b: '#E8C27A', pattern: 'border', pc: '#F7E2B0', dupatta: '#FBE3D3' };
const PIHU_MP = {
  home: dress(PIHU_MP_BASE, { top: '#7A8450', topD: '#5F683C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  peach: dress(PIHU_MP_BASE, { necklace: true, top: '#F6C1A6', topD: '#E0A285', pallu: '#FBE3D3', border: '#E8C27A', embroidery: true, skirt: { c: '#F6C1A6', d: '#E0A285', b: '#E8C27A', w: 225, pattern: 'border', pc: '#F7E2B0' } }),
};
const HEAVY_RED_MP = { c: '#B3121E', d: '#8A0D16', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#E8B23A' };
const IW_MP = ['#BFE3D0', '#9CCBB4', '#E9DDF5'];
const MUMMY_HEAVY_MP = [HEAVY_RED_MP, { c: '#1F6B42', d: '#154D2F', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#E8B23A' }, { c: '#5B2A86', d: '#421E63', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#E8B23A' }];

// Saas ko laga maayke (2026-12-21): Nisha reuses NISHA_SW (.home mustard kurti + mangalsutra), Saas ji Kokilaben reuses
// SAAS_SW (green saree, specs). New: husband Karan (KARAN_SM white kurta), nanad Priya (PRIYA_SM college girl: t-shirt,
// jeans, braid), renters at the door (RENT_GIRLS_SM, 4 different girls). NISHA_LEH_SM = her red / peach / emerald
// wedding-function lehengas (peach = the bag reveal).
const KARAN_SM = dress({ male: true, hairStyle: 'short', skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { top: '#FBF7EF', topD: '#E6DFD2', pants: { c: '#FBF7EF', d: '#E6DFD2', hem: 190 } });
const PRIYA_SM = dress({ hairStyle: 'braid', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#F28AB0', topD: '#D96F96', pants: { c: '#4A6FA5', d: '#3A5A8A', hem: 30 } });
const RENT_GIRLS_SM = [
  dress({ hairStyle: 'long', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' }, { top: '#3FA7D6', topD: '#2E8AB5', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } }),
  dress({ hairStyle: 'bun', earrings: true, bindi: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { top: '#E8714A', topD: '#C9573A', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  dress({ hairStyle: 'braid', earrings: true, skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' }, { top: '#7FB069', topD: '#64934F', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } }),
  dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' }, { top: '#C3A6E0', topD: '#A688C8', embroidery: true, pants: { c: '#EDE4F7', d: '#D9CDEB', hem: 150 } })];
const NISHA_LEH_SM = [
  { c: '#A3121F', d: '#7E0C16', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#C0262D' },
  { c: '#F3A98A', d: '#D98868', b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#F8D9A8' },
  { c: '#1F7A55', d: '#165C40', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#E8B23A' }];

// Mummy ko laga lottery (2026-12-21): Kinjal (KINJAL_LT teal kurti, open hair, oxidised jhumkas), Mummy (MUMMY_LT
// leaf-green saree, black bun), Papa reuses PAPA_DN (white kurta), chhota bhai (BHAI_LT yellow tee, shorts).
// Kinjal's lehengas WINE_LT, MUSTARD_LT.
const KINJAL_LT = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#1F8A8A', topD: '#166B6B', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const MUMMY_LT = SAREE_SW({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' }, '#5DA03A', '#467E2A');
const BHAI_LT = dress({ male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' }, { top: '#F2C14E', topD: '#D9A52E', pants: { c: '#3A4A63', d: '#2B384C', hem: 30, shorts: '#C08460' } });
const WINE_LT = { c: '#7A1630', d: '#5A0F23', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#E8B23A' };
const MUSTARD_LT = { c: '#E0A82E', d: '#C08C1C', b: C.red, pattern: 'border', pc: '#C0262D', dupatta: '#C0262D' };

// Mehendi 6 kilo lehenga (2026-12-21): Ankita (ANKITA_MK .home rust kurti, open hair, oxidised jhumkas; .heavy the huge
// stiff 6-kilo lehenga (no dupatta: use fallingDupattaSVG); .anar the light green anarkali standing; .anarSit seated),
// cousin bride Riya (RIYA_MK yellow mehendi lehenga), mehendi didi (DIDI_MK, seated), cousins (COUSINS_MK), Mummy
// reuses MUMMY_DN. HEAVY_MK = the 6-kilo lehenga colours.
const ANKITA_MK_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const HEAVY_MK = { c: '#B0164E', d: '#8A0F3C', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#E8B23A' };
const ANAR_MK = { c: '#BFE3B4', d: '#9CCB8E', b: '#E8C25E' };
const ANKITA_MK = {
  home: dress(ANKITA_MK_BASE, { top: '#B5532E', topD: '#93411F', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  heavy: dress(ANKITA_MK_BASE, { necklace: true, top: HEAVY_MK.c, topD: HEAVY_MK.d, border: C.gold, embroidery: true, skirt: { c: HEAVY_MK.c, d: HEAVY_MK.d, b: C.gold, w: 270, pattern: 'sequin', pc: '#F2D27A' } }),
  anar: dress(ANKITA_MK_BASE, { necklace: true, top: ANAR_MK.c, topD: ANAR_MK.d, pallu: '#F7F3E0', border: ANAR_MK.b, embroidery: true, skirt: { c: ANAR_MK.c, d: ANAR_MK.d, b: ANAR_MK.b, w: 175, pattern: 'border', pc: '#F7E2B0' } }),
  anarSit: dress(ANKITA_MK_BASE, { necklace: true, top: ANAR_MK.c, topD: ANAR_MK.d, pallu: '#F7F3E0', border: ANAR_MK.b, embroidery: true, pants: { c: ANAR_MK.c, d: ANAR_MK.d, hem: 150, sit: true } }),
};
const RIYA_MK = dress({ hairStyle: 'braid', gajra: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1A120D' },
  { top: '#F7C548', topD: '#D9A52E', pallu: '#7FB069', border: C.gold, embroidery: true, skirt: { c: '#F7C548', d: '#D9A52E', b: '#7FB069', w: 210, pattern: 'border', pc: '#7FB069' } });
const DIDI_MK = dress({ hairStyle: 'bun', earrings: true, bindi: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { top: '#7A4FA0', topD: '#5D3A7E', pants: { c: '#EDE4F7', d: '#D9CDEB', hem: 150, sit: true } });
const COUSINS_MK = [
  dress({ hairStyle: 'pony', earrings: true, bindi: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' }, { top: '#E5408A', topD: '#C02A6E', embroidery: true, pants: { c: '#FFF2DF', d: '#EAD9BF', hem: 150 } }),
  dress({ hairStyle: 'bun', earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#140D09' }, { top: '#3FA7D6', topD: '#2E8AB5', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } })];

// Rich vs wealthy bride (2026-12-21): Payal (PAYAL_RW, "Rich Bride Mindset": maroon sleeveless top, long open wavy
// hair, oxidised jhumkas, dark jeans) and Hetal (HETAL_RW, "Wealthy Bride Mindset": white kurti, long open hair,
// small bindi). Both seated: .sit (pants sit: true). Payal's 6 bought lehengas / Hetal's 6 rented ones: SIX_LEH_RW.
const PAYAL_RW_LOOK = dress({ hairStyle: 'wavy', earrings: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#6E1630', topD: '#55102A', sleeve: '#C98B62', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } });
const HETAL_RW_LOOK = dress({ hairStyle: 'long', earrings: true, bindi: true, skin: '#D19A72', skin2: '#BD8460', hair: '#2A1A10' }, { top: '#FBF7EF', topD: '#E6DFD2', pants: { c: '#E9DDC8', d: '#D3C4A8', hem: 150 } });
const SITL = o => dress(o, { pants: Object.assign({}, o.pants, { sit: true }) });
const PAYAL_RW = { stand: PAYAL_RW_LOOK, sit: SITL(PAYAL_RW_LOOK) };
const HETAL_RW = { stand: HETAL_RW_LOOK, sit: SITL(HETAL_RW_LOOK) };
const SIX_LEH_RW = [['#C0262D', '#97151B'], ['#F2C14E', '#D9A52E'], ['#2E8B57', '#1F6B42'], ['#E5408A', '#C02A6E'], ['#5B2A86', '#421E63'], ['#F3A98A', '#D98868']].map(([c, d]) => ({ c, d, b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#F8E0A0' }));

// Naani shaadi pakki (2026-12-22): Tanvi (TANVI_NS .home mustard kurti, open hair, oxidised jhumkas; .looks[0..2] in the
// red / royal blue / pink lehengas she wore at didi's wedding), Naani (NAANI_NS white saree, specs, silver bun), Mummy
// reuses MUMMY_LT (green saree); on video calls Mausi, Mama, Chachi (CALLERS_NS); FRIENDS_NS wear her lehengas.
const TANVI_NS_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const LEHS_NS = [
  { c: '#B3121E', d: '#8A0D16', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#D9343F' },
  { c: '#2F4BA8', d: '#22387F', b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#8FA6E8' },
  { c: '#E5679A', d: '#C24C7E', b: C.gold, pattern: 'border', pc: '#F7E2B0', dupatta: '#F9C6D8' }];
const LEH_DRESS_NS = (base, l) => dress(base, { necklace: true, top: l.c, topD: l.d, pallu: l.dupatta, border: C.gold, embroidery: true, skirt: { c: l.c, d: l.d, b: l.b, w: 220, pattern: l.pattern, pc: l.pc } });
const TANVI_NS = {
  home: dress(TANVI_NS_BASE, { top: '#E0A82E', topD: '#C08C1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  looks: LEHS_NS.map(l => LEH_DRESS_NS(TANVI_NS_BASE, l)),
};
const NAANI_NS = SAREE_SW({ hairStyle: 'bun', wide: true, glasses: true, bangles: true, earrings: true, skin: '#C08A64', skin2: '#A8734F', hair: '#C9C5C0' }, '#FBF8F1', '#DDD6C8');
const CALLERS_NS = [
  SAREE_SW({ hairStyle: 'bun', bindi: true, bangles: true, earrings: true, sindoor: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' }, '#7A4FA0', '#5D3A7E'),
  dress({ male: true, wide: true, hairStyle: 'short', mustache: true, skin: '#C08460', skin2: '#A86E4E', hair: '#2A1A12' }, { top: '#4F86C6', topD: '#3A6AA3', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 190 } }),
  SAREE_SW({ hairStyle: 'braid', glasses: true, bindi: true, bangles: true, earrings: true, sindoor: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' }, '#E8822E', '#C96A1E')];
const FRIENDS_NS = [['bun', '#D3A07A', '#BE8862'], ['braid', '#B97A55', '#A0663F'], ['wavy', '#D9A07A', '#C48A66']].map(([h, a, b], i) =>
  LEH_DRESS_NS({ hairStyle: h, gajra: h !== 'wavy', earrings: true, bindi: true, bangles: true, skin: a, skin2: b, hair: '#1A120D' }, LEHS_NS[i]));

// Office se reception (2026-12-22): Meera (MEERA_OR .office blue-grey kurta set + ID card, .saree the rented wine saree
// with a gold border, .home peach kurti), colleague Disha (DISHA_OR olive shirt, jeans, ID card), reception friends
// (FRIENDS_OR); Mummy reuses MUMMY_LT (green saree). WINE_OR = saree hanger colours, EMERG_OR = her own "emergency" sarees.
const MEERA_OR_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const WINE_OR = ['#7A1630', '#5A0F23', C.gold];
const MEERA_OR = {
  office: dress(MEERA_OR_BASE, { top: '#6F8FB5', topD: '#56749A', lanyard: true, pants: { c: '#F4EFE4', d: '#DED6C4', hem: 150 } }),
  home: dress(MEERA_OR_BASE, { top: '#F2A98C', topD: '#D98B6E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  saree: SAREE_SW(Object.assign({ necklace: true }, MEERA_OR_BASE), '#7A1630', '#5A0F23'),
};
const DISHA_OR = dress({ hairStyle: 'pony', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' }, { top: '#7F8F4E', topD: '#66743C', lanyard: '#C0262D', pants: { c: '#3A4A63', d: '#2B384C', hem: 30 } });
const FRIENDS_OR = [
  dress({ hairStyle: 'bun', gajra: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { top: '#2E8B57', topD: '#1F6B42', pallu: '#F2C14E', border: C.gold, skirt: { c: '#2E8B57', d: '#1F6B42', b: C.gold, w: 210, pattern: 'border', pc: '#F2D27A' } }),
  dress({ hairStyle: 'wavy', earrings: true, bangles: true, necklace: true, skin: '#D9A07A', skin2: '#C48A66', hair: '#2A1A12' }, { top: '#E8A0B8', topD: '#D0809C', pallu: '#FBE3EB', border: C.gold, skirt: { c: '#E8A0B8', d: '#D0809C', b: C.gold, w: 210, pattern: 'border', pc: '#F7E2B0' } })];
const EMERG_OR = [['#2F7F7A', '#226460', C.gold], ['#E0A82E', '#C08C1C', '#C0262D'], ['#5B2A86', '#421E63', C.gold]].map(([c, d, b]) => ({ c, d, b, saree: true }));

// Custom lehenga, 4 ghante (2026-12-22): Krupa (KRUPA_CL .home sky-blue kurti, open hair, oxidised jhumkas; .fit[0..2]
// her lehenga at the three fittings: plain cream trial cloth, blush without work, finished; .leh the finished look),
// girls who rent it (RENTERS_CL). LEH_CL = the custom blush lehenga. Tailor master ji reuses DARZI_V, Mummy MUMMY_DN.
const KRUPA_CL_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const LEH_CL = { c: '#F4B0BF', d: '#D98C9E', b: C.gold, pattern: 'sequin', pc: '#FFF3D6', dupatta: '#FBDDE4' };
const WEAR_CL = base => dress(base, { necklace: true, top: LEH_CL.c, topD: LEH_CL.d, pallu: LEH_CL.dupatta, border: C.gold, embroidery: true, skirt: { c: LEH_CL.c, d: LEH_CL.d, b: LEH_CL.b, w: 225, pattern: 'sequin', pc: '#FFF3D6' } });
const KRUPA_CL = {
  home: dress(KRUPA_CL_BASE, { top: '#7CC0E8', topD: '#5CA3CE', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  leh: WEAR_CL(KRUPA_CL_BASE),
};
KRUPA_CL.fit = [
  dress(KRUPA_CL_BASE, { top: '#F6EEDD', topD: '#DDD0B6', skirt: { c: '#F6EEDD', d: '#DDD0B6', b: '#DDD0B6', w: 200 } }),
  dress(KRUPA_CL_BASE, { top: LEH_CL.c, topD: LEH_CL.d, skirt: { c: LEH_CL.c, d: LEH_CL.d, b: LEH_CL.d, w: 215 } }),
  KRUPA_CL.leh];
const RENTERS_CL = [['bun', '#D3A07A', '#BE8862', '#1A120D'], ['wavy', '#B97A55', '#A0663F', '#2A1A12'], ['braid', '#D9A07A', '#C48A66', '#140D09']].map(([h, a, b, k]) =>
  WEAR_CL({ hairStyle: h, gajra: h === 'bun', earrings: true, bindi: h !== 'wavy', bangles: true, skin: a, skin2: b, hair: k }));

// Teacher ne meri saree (2026-12-23): Komal (KOMAL_TC .home teal kurti, open hair, oxidised jhumkas; .suit the simple
// peach suit at the wedding; .saree the royal-blue saree at didi's engagement; .school uniform, two plaits), Sharma
// ma'am (SHARMA_TC .school cream-brown saree, black bun, specs; .now silver-streaked bun in Komal's royal-blue saree,
// specs; .nowNo without specs, for faceSpecsSVG), didi (DIDI_TC), Mummy reuses MUMMY_LT. BLUE_TC = saree hanger colours.
const BLUE_TC = ['#2346B8', '#18338C', '#DDE3EC'];
const BLUE_SAREE_TC = base => dress(base, { top: '#2346B8', topD: '#18338C', pallu: '#2346B8', border: '#DDE3EC', skirt: { c: '#2346B8', d: '#18338C', b: '#DDE3EC', w: 210, saree: true }, drape: { c: '#2346B8', b: '#DDE3EC' } });
const KOMAL_TC_BASE = { earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const KOMAL_TC = {
  home: dress(KOMAL_TC_BASE, { hairStyle: 'long', top: '#1F9A94', topD: '#167873', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  suit: dress(KOMAL_TC_BASE, { hairStyle: 'long', top: '#F4B183', topD: '#D99365', embroidery: true, pallu: '#FCE3CF', border: C.gold, pants: { c: '#FCE3CF', d: '#E8C9AE', hem: 160 } }),
  saree: BLUE_SAREE_TC(Object.assign({ hairStyle: 'long', necklace: true }, KOMAL_TC_BASE)),
  school: dress({ hairStyle: 'braid', bangles: false, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#FFFFFF', topD: '#DDE3EC', lanyard: '#B3121E', skirt: { c: '#2B3F6B', d: '#1F2F52', b: '#2B3F6B', w: 190 } }),
};
const SHARMA_TC_BASE = { hairStyle: 'bun', wide: true, bindi: true, bangles: true, earrings: true, skin: '#C08A64', skin2: '#A8734F' };
const SHARMA_TC = {
  school: SAREE_SW(Object.assign({ glasses: true, hair: '#1E140F' }, SHARMA_TC_BASE), '#A9805A', '#8A6543'),
  now: BLUE_SAREE_TC(Object.assign({ glasses: true, necklace: true, hair: '#6E6A66' }, SHARMA_TC_BASE)),
  nowNo: BLUE_SAREE_TC(Object.assign({ necklace: true, hair: '#6E6A66' }, SHARMA_TC_BASE)),
};
const DIDI_TC = dress({ hairStyle: 'bun', gajra: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' }, { top: '#E5679A', topD: '#C24C7E', pallu: '#F9C6D8', border: C.gold, embroidery: true, skirt: { c: '#E5679A', d: '#C24C7E', b: C.gold, w: 215, pattern: 'border', pc: '#F7E2B0' } });

// Reception gown in sasural (2026-12-23): Nidhi (NIDHI_RG .home mustard kurti, open hair, oxidised jhumkas,
// mangalsutra; .gown the champagne reception gown, draw gownTrailSVG behind her), saas (SAAS_RG green saree), Dadi saas
// (DADI_RG white saree, specs), Mausi at her godh bharai (MAUSI_RG), brides who rent the gown (BRIDES_RG).
// GOWN_RG = [colour, shade].
const GOWN_RG = ['#E9C88E', '#C79F5E'];
const GOWN_ON_RG = base => dress(base, { necklace: true, top: GOWN_RG[0], topD: GOWN_RG[1], sleeve: base.skin, embroidery: true, skirt: { c: GOWN_RG[0], d: GOWN_RG[1], b: GOWN_RG[1], w: 265, pattern: 'sequin', pc: '#FFFFFF' } });
const NIDHI_RG_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, mangalsutra: true, sindoor: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1E140F' };
const NIDHI_RG = {
  home: dress(NIDHI_RG_BASE, { top: '#E0A82E', topD: '#C08C1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  gown: GOWN_ON_RG(Object.assign({}, NIDHI_RG_BASE, { mangalsutra: false })),
};
const SAAS_RG = SAREE_SW({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, earrings: true, skin: '#C08460', skin2: '#A86E4E', hair: '#5A514A' }, '#2F8F6B', '#22704F');
const DADI_RG = SAREE_SW({ hairStyle: 'greybun', wide: true, glasses: true, bangles: true, skin: '#B97A55', skin2: '#A0663F' }, '#FAF6EE', '#DDD6C8');
const MAUSI_RG = SAREE_SW({ hairStyle: 'braid', gajra: true, bindi: true, bangles: true, earrings: true, necklace: true, sindoor: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, '#E5679A', '#C24C7E');
const BRIDES_RG = [['bun', '#C08460', '#A86E4E'], ['wavy', '#DDAA84', '#C8926C']].map(([h, a, b]) => GOWN_ON_RG({ hairStyle: h, gajra: h === 'bun', earrings: true, bangles: true, skin: a, skin2: b, hair: '#1A120D' }));

// College batch shaadi (2026-12-23): Priya (PRIYA_CB .home rust kurti, open hair, oxidised jhumkas; .clg plain college
// kurti; .iw the rented emerald Indo-western with a cape), Riya the stylish one (RIYA_CB .clg pink crop jacket look,
// .now plum lehenga), Kunal (KUNAL_CB .clg / .now), Sneha (SNEHA_CB .clg / .now), bride Avni (AVNI_CB .clg / .bride).
// EMERALD_IW_CB = the outfit for app screens; RIYA_LEHS_CB = Riya's worn-once lehengas.
const PRIYA_CB_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const EMERALD_IW_CB = { iw: true, c: '#0F7A55', d: '#0A5C40', cape: '#58C29A' };
const PRIYA_CB = {
  home: dress(PRIYA_CB_BASE, { top: '#B5532E', topD: '#93411F', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  clg: dress(PRIYA_CB_BASE, { hairStyle: 'braid', bindi: false, bangles: false, glasses: true, top: '#C9B79A', topD: '#AD9A7B', pants: { c: '#4A5A78', d: '#38455E', hem: 90 } }),
  iw: dress(PRIYA_CB_BASE, { necklace: true, top: '#0F7A55', topD: '#0A5C40', embroidery: true, cape: '#58C29A', pants: { c: '#0F7A55', d: '#0A5C40', hem: 250, flare: true } }),
};
const RIYA_CB_BASE = { hairStyle: 'wavy', earrings: true, hoops: true, bangles: true, skin: '#DDAA84', skin2: '#C8926C', hair: '#3A2116' };
const PLUM_CB = { c: '#7B2D6B', d: '#5C1F50', b: C.gold, pattern: 'sequin', pc: '#F2D27A', dupatta: '#C98BBB' };
const RIYA_CB = {
  clg: dress(RIYA_CB_BASE, { bangles: false, top: '#F06A9A', topD: '#D24F80', pants: { c: '#2E3E5C', d: '#22304A', hem: 30 } }),
  now: dress(RIYA_CB_BASE, { necklace: true, top: PLUM_CB.c, topD: PLUM_CB.d, pallu: PLUM_CB.dupatta, border: C.gold, embroidery: true, skirt: { c: PLUM_CB.c, d: PLUM_CB.d, b: C.gold, w: 215, pattern: 'sequin', pc: '#F2D27A' } }),
};
const KUNAL_CB_BASE = { male: true, hairStyle: 'quiff', skin: '#C08460', skin2: '#A86E4E', hair: '#140D09' };
const KUNAL_CB = {
  clg: dress(KUNAL_CB_BASE, { top: '#4F86C6', topD: '#3A6AA3', pants: { c: '#3A4A63', d: '#2B384C', hem: 30 } }),
  now: dress(KUNAL_CB_BASE, { beard: true, top: '#E8D9B0', topD: '#CDBB8E', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } }),
};
const SNEHA_CB_BASE = { hairStyle: 'pony', earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' };
const SNEHA_CB = {
  clg: dress(SNEHA_CB_BASE, { bangles: false, top: '#F2C14E', topD: '#D9A52E', pants: { c: '#5A6270', d: '#454C58', hem: 30 } }),
  now: dress(SNEHA_CB_BASE, { hairStyle: 'bun', bindi: true, bangles: true, necklace: true, top: '#E8822E', topD: '#C96A1E', pallu: '#F9D9A8', border: C.gold, skirt: { c: '#E8822E', d: '#C96A1E', b: C.gold, w: 205, pattern: 'border', pc: '#F7E2B0' } }),
};
const AVNI_CB_BASE = { hairStyle: 'long', earrings: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#1E140F' };
const AVNI_CB = {
  clg: dress(AVNI_CB_BASE, { bangles: false, top: '#7FB069', topD: '#64934F', pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 90 } }),
  bride: dress(AVNI_CB_BASE, { hairStyle: 'bun', gajra: true, tikka: true, bindi: true, bangles: true, necklace: true, top: '#B3121E', topD: '#8A0D16', pallu: '#D9343F', border: C.gold, embroidery: true, skirt: { c: '#B3121E', d: '#8A0D16', b: C.gold, w: 220, pattern: 'sequin', pc: '#F2D27A' } }),
};
const RIYA_LEHS_CB = [['#C0262D', '#97151B', '#F2C14E'], ['#2F4BA8', '#22387F', '#8FA6E8'], ['#F3A98A', '#D98868', '#F8D9A8'], ['#2E8B57', '#1F6B42', '#F2C14E'], ['#E5679A', '#C24C7E', '#F9C6D8']].map(([c, d, dupatta]) => ({ c, d, b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta }));

// Pehli naukri, pehla invite (2026-12-23): Isha (ISHA_PN .home simple white kurti + new office ID, open hair, oxidised
// jhumkas; .sharara the rented peach sharara set), roommate Pooja (POOJA_PN lavender tee), bride Shreya (SHREYA_PN),
// two seniors (SENIORS_PN); Mummy reuses MUMMY_LT. PEACH_SH_PN = the sharara for app screens, FAREWELL_PN = her
// once-worn college farewell saree.
const ISHA_PN_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const PEACH_SH_PN = { sharara: true, c: '#F5A98A', d: '#DB886A', print: '#FFF1D0' };
const ISHA_PN = {
  home: dress(ISHA_PN_BASE, { top: '#FFFFFF', topD: '#DDE3EC', lanyard: '#2F6290', pants: { c: '#8FB4D9', d: '#7198BF', hem: 150 } }),
  sharara: dress(ISHA_PN_BASE, { necklace: true, top: '#F5A98A', topD: '#DB886A', embroidery: true, pallu: '#FDE6DA', border: C.gold, pants: { c: '#F5A98A', d: '#DB886A', flare: true, print: '#FFF1D0', hem: 130 } }),
};
const POOJA_PN = dress({ hairStyle: 'pony', earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { bangles: false, top: '#B9A3E3', topD: '#9C84CC', pants: { c: '#3A4A63', d: '#2B384C', hem: 30 } });
const SHREYA_PN = dress({ hairStyle: 'bun', gajra: true, tikka: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#D9A07A', skin2: '#C48A66', hair: '#1A120D' }, { top: '#A3123A', topD: '#7D0C2B', pallu: '#D9486A', border: C.gold, embroidery: true, skirt: { c: '#A3123A', d: '#7D0C2B', b: C.gold, w: 220, pattern: 'sequin', pc: '#F2D27A' } });
const SENIORS_PN = [
  SAREE_SW({ hairStyle: 'bun', glasses: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#C08460', skin2: '#A86E4E', hair: '#3A2A20' }, '#2F7F7A', '#226460'),
  dress({ male: true, hairStyle: 'short', beard: true, skin: '#B97A55', skin2: '#A0663F', hair: '#1A120D' }, { top: '#5B6C8F', topD: '#465574', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } })];
const FAREWELL_PN = { c: '#5B2A86', d: '#421E63', b: '#DDE3EC', saree: true };

// Papa ki online kamaai (2026-12-24): Hetal (HETAL_PK mustard kurti, open hair, oxidised jhumkas), Papa Rameshbhai
// (PAPA_PK .kurta white kurta, .bandh his cream bandhgala; both with specs), Sharma ji
// and two neighbours (NEIGH_PK), three uncles with sherwanis (UNCLES_PK, UNCLE_SHER_PK colours).
const HETAL_PK = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#E0A82E', topD: '#C08C1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const BANDH_PK = { bandh: true, c: '#F1E4C6', d: '#D3C096' };
const PAPA_PK_BASE = { male: true, wide: true, glasses: true, hairStyle: 'short', mustache: true, skin: '#B97A55', skin2: '#A0663F', hair: '#7A746E' };
const PAPA_PK = {
  kurta: dress(PAPA_PK_BASE, { top: '#FFFFFF', topD: '#DDE3EC', pants: { c: '#F4F1EA', d: '#DAD5CA', hem: 200 } }),
  bandh: dress(PAPA_PK_BASE, { top: '#F1E4C6', topD: '#D3C096', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 110 } }),
};
const NEIGH_PK = [
  dress({ male: true, wide: true, hairStyle: 'short', skin: '#C08460', skin2: '#A86E4E', hair: '#3A302A' }, { top: '#6FA3C8', topD: '#5587AC', buttons: true, pants: { c: '#5A6270', d: '#454C58', hem: 40 } }),
  SAREE_SW({ hairStyle: 'bun', bindi: true, bangles: true, earrings: true, sindoor: true, skin: '#C98B62', skin2: '#B07856', hair: '#2A1A12' }, '#C2547A', '#9E3E60'),
  dress({ male: true, hairStyle: 'short', mustache: true, cap: '#8A6A3A', skin: '#A86E4E', skin2: '#8E5A3E', hair: '#1A120D' }, { top: '#C9A86A', topD: '#AD8C50', buttons: true, pants: { c: '#8A6A3A', d: '#6F542C', hem: 40 } })];
const UNCLES_PK = [
  dress({ male: true, wide: true, hairStyle: 'short', mustache: true, skin: '#C98B62', skin2: '#B07856', hair: '#5A514A' }, { top: '#8FB07A', topD: '#74955F', pants: { c: '#5A6270', d: '#454C58', hem: 60 } }),
  dress({ male: true, glasses: true, hairStyle: 'short', skin: '#A86E4E', skin2: '#8E5A3E', hair: '#8A847E' }, { top: '#C98A6A', topD: '#AD7152', pants: { c: '#F4F1EA', d: '#DAD5CA', hem: 60 } }),
  dress({ male: true, wide: true, hairStyle: 'short', beard: true, skin: '#C08460', skin2: '#A86E4E', hair: '#2A1A12' }, { top: '#9A86B8', topD: '#7F6C9C', pants: { c: '#3A4A63', d: '#2B384C', hem: 60 } })];
const UNCLE_SHER_PK = [['#7A1630', '#5A0F23'], ['#1F3260', '#15244A'], ['#C9A24A', '#A98534']];

// Office mein meri sherwani (2026-12-26): Rahul (RAHUL_OM .home grey t-shirt and jeans, .office blue shirt + ID card,
// .sher his navy sherwani with gold buttons; quiff, light beard), show-off colleague Kunal (KUNAL_OM .office mustard
// shirt + ID card, .sher the same sherwani, rented; not KUNAL / KUNAL_F / KUNAL_CB), two colleagues (TEAM_OM).
// NAVY_OM = the sherwani for hangers and app cards. Mummy = MUMMY_LT.
const NAVY_OM = { sherwani: true, c: '#1F2F66', d: '#C9A24A', stole: false };
const SHER_OM = { top: '#1F2F66', topD: '#16234A', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#F8EEDC', d: '#E2D3BA', hem: 250 } };
const RAHUL_OM_B = { male: true, hairStyle: 'quiff', beard: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D' };
const RAHUL_OM = {
  home: dress(RAHUL_OM_B, { top: '#8A9099', topD: '#6F757D', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }),
  office: dress(RAHUL_OM_B, { top: '#F4F6FA', topD: '#D5DBE6', lanyard: true, pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }),
  sher: dress(RAHUL_OM_B, SHER_OM),
};
const KUNAL_OM_B = { male: true, hairStyle: 'short', skin: '#D9A67E', skin2: '#C48F68', hair: '#3A2416' };
const KUNAL_OM = {
  office: dress(KUNAL_OM_B, { top: '#E0A82E', topD: '#C08C1C', buttons: true, sleeveTo: .95, lanyard: '#C0262D', pants: { c: '#3A3530', d: '#2A2622', hem: 30 } }),
  sher: dress(KUNAL_OM_B, SHER_OM),
};
const TEAM_OM = [
  dress({ hairStyle: 'pony', earrings: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#3E8E7E', topD: '#2E6E62', lanyard: '#C0262D', pants: { c: '#F4EFE4', d: '#DED6C4', hem: 150 } }),
  dress({ male: true, hairStyle: 'short', glasses: true, skin: '#A86E4E', skin2: '#8E5A3E', hair: '#1A120D' }, { top: '#C77F9A', topD: '#A9657F', buttons: true, lanyard: true, pants: { c: '#5A6270', d: '#454C58', hem: 30 } })];

// Saheliyan aage aao (2026-12-26): Diya (DIYA_SA .home mint kurti, .suit her plain old suit, .blue the rented royal-blue
// lehenga; open hair, oxidised jhumkas; not DIYA / DIYA_B), friends (SAHELI_SA; [0] is Sana), photographer PHOTOG_CAP,
// couples BRIDES_SW + DULHA_D / GROOMS_SB, Mummy MUMMY_LT. ROYAL_SA = the lehenga for app screens, SUIT_SA = suit colours.
const DIYA_SA_B = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C08460', skin2: '#A86E4E', hair: '#1A120D' };
const ROYAL_SA = { c: '#2450C8', d: '#183A9A', b: C.gold, pattern: 'border', pc: '#F2D27A', dupatta: '#9DB8F2' };
const SUIT_SA = ['#B5A48E', '#978671'];
const LEH_SA = (c, d, dup, pattern = 'sequin') => ({ top: c, topD: d, pallu: dup, border: C.gold, embroidery: true, necklace: true, skirt: { c, d, b: C.gold, w: 205, pattern, pc: '#F8E3A0' } });
const DIYA_SA = {
  home: dress(DIYA_SA_B, { top: '#8FD6B8', topD: '#6CB898', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  suit: dress(DIYA_SA_B, { bangles: false, top: SUIT_SA[0], topD: SUIT_SA[1], pants: { c: '#D9CDBB', d: '#C0B29D', hem: 160 } }),
  blue: dress(DIYA_SA_B, LEH_SA('#2450C8', '#183A9A', '#9DB8F2', 'border')),
};
const SAHELI_SA = [
  dress({ hairStyle: 'wavy', earrings: true, bangles: true, skin: '#DDAA84', skin2: '#C8926C', hair: '#3A2116' }, LEH_SA('#E0567F', '#BC3D64', '#FBC4D2')),
  dress({ hairStyle: 'bun', gajra: true, earrings: true, bangles: true, skin: '#B97A55', skin2: '#A0663F', hair: '#140D09' }, LEH_SA('#1E9A72', '#147454', '#F7D774')),
  dress({ hairStyle: 'pony', earrings: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' }, LEH_SA('#F08A2C', '#CC6E18', '#FCE0A8'))];

// Papa ki 2 purani sherwani (2026-12-28): groom Yash (YASH_P2S .home t-shirt and joggers, .groom red-gold sherwani with a
// safa; quiff, light beard; not YASH_R / YASH_RS), his Papa (PAPA_P2S .home white vest and pyjama, .maroon / .cream his two
// faded old sherwanis, .looks[0..3] rented: gold kurta, black jodhpuri, ivory sherwani, navy bandhgala), bride Riya
// (RIYA_P2S). Mummy = MUMMY_LT. OLD_P2S = the two old sherwanis' colours.
const OLD_P2S = [['#A0656A', '#85494F'], ['#D8CBA8', '#BBAC86']];
const YASH_P2S_B = { male: true, hairStyle: 'quiff', beard: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const YASH_P2S = {
  home: dress(YASH_P2S_B, { top: '#4E8FA8', topD: '#3B7389', pants: { c: '#5A6270', d: '#454C58', hem: 20 } }),
  groom: dress(YASH_P2S_B, { top: '#B3202A', topD: '#8C1620', safa: '#C9A24A', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 250 } }),
};
const PAPA_P2S_B = { male: true, wide: true, glasses: true, hairStyle: 'short', mustache: true, skin: '#B97A55', skin2: '#A0663F', hair: '#8A847E' };
const PAPA_P2S = {
  home: dress(PAPA_P2S_B, { top: '#FBFBF6', topD: '#DEDED4', pants: { c: '#EDEFF2', d: '#CDD3DA', hem: 30 } }),
  maroon: dress(PAPA_P2S_B, { top: OLD_P2S[0][0], topD: OLD_P2S[0][1], buttons: true, sleeveTo: .95, pants: { c: '#E6DCC6', d: '#CBBFA5', hem: 250 } }),
  cream: dress(PAPA_P2S_B, { top: OLD_P2S[1][0], topD: OLD_P2S[1][1], buttons: true, sleeveTo: .95, pants: { c: '#F1EBDC', d: '#D5CBB2', hem: 250 } }),
  looks: [
    dress(PAPA_P2S_B, { top: '#E3A92B', topD: '#C08A18', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 200 } }),
    dress(PAPA_P2S_B, { top: '#24242B', topD: '#4A4A55', buttons: true, sleeveTo: .95, embroidery: true, pants: { c: '#24242B', d: '#16161A', hem: 60 } }),
    dress(PAPA_P2S_B, { top: '#F7EFDC', topD: '#D6B97A', buttons: true, sleeveTo: .95, embroidery: true, necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 250 } }),
    dress(PAPA_P2S_B, { top: '#1F3260', topD: '#C9A24A', buttons: true, sleeveTo: .95, pants: { c: '#1F3260', d: '#15244A', hem: 60 } })],
};
const RIYA_P2S = dress({ hairStyle: 'bun', gajra: true, earrings: true, bindi: true, bangles: true, skin: '#DDAA84', skin2: '#C8926C', hair: '#1A120D' }, RED_BRIDAL_DRESS_SW);

// Mummy ka dhoop ritual (2026-12-28): Shruti (SHRUTI_DH .home peach kurti, open hair, jhumkas; .night lilac night tee; not
// SHRUTI_T / SHRUTI_P), her Mummy (MUMMY_DH, teal cotton saree with a red border, hair tied), three wedding guests
// (GUESTS_DH) in the family's lehengas. LEH_DH = the ten lehengas on the line, in the app and at the weddings.
const SHRUTI_DH_B = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const SHRUTI_DH = {
  home: dress(SHRUTI_DH_B, { top: '#F4A07C', topD: '#D98360', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  night: dress(SHRUTI_DH_B, { earrings: false, bangles: false, bindi: false, top: '#C3B1E1', topD: '#A48FC8', pants: { c: '#8E7BB5', d: '#74629A', hem: 30 } }),
};
const MUMMY_DH = dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' },
  { top: '#2F8C93', topD: '#226C72', pallu: '#2F8C93', border: '#C0262D', skirt: { c: '#2F8C93', d: '#226C72', b: '#C0262D', w: 210, saree: true }, drape: { c: '#2F8C93', b: '#C0262D' } });
const LEH_DH = [RED_LEH_DB, PINK_LEH_S, GREEN_LEH_M, YELLOW_LEH_R, NAVY_LEH_U, ORANGE_LEH, LILAC_LEH_AK, EMERALD_LEH_HB, WINE_LEH_E, PEACH_LEH_DN];
const GUESTS_DH = [[2, 'braid', '#C98B62', '#B07856'], [6, 'long', '#DDAA84', '#C8926C'], [3, 'bun', '#A86E4E', '#8E5A3E']].map(([k, hairStyle, skin, skin2]) => { const l = LEH_DH[k];
  return dress({ hairStyle, earrings: true, bindi: true, bangles: true, necklace: true, skin, skin2, hair: '#1A120D' }, { top: l.d, topD: l.d, pallu: l.dupatta, border: l.b || C.gold, embroidery: true, skirt: { c: l.c, d: l.d, b: l.b || C.gold, w: 235, pattern: l.pattern, pc: l.pc } }); });

// Mummy ki diary (2026-12-29): Riya (RIYA_DI sky-blue kurti, open hair, jhumkas), her Mummy (MUMMY_DI, maroon saree, specs on
// a gold chain). OUT_DI(i, h) = Riya's six outfits on hangers, hook at (0,0), about h tall: yellow sharara, red lehenga,
// peach suit, green saree, navy lehenga, lilac lehenga (the same in the diary, almari and app).
const RIYA_DI = dress({ hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#74BDE6', topD: '#529FCB', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const MUMMY_DI = Object.assign({}, MUMMY_DN, { glassesChain: C.gold });
const OUT_DI = (i, h) => { const L = l => { const s = h / 365; return `<g transform="translate(0,${98 * s})">${lehengaHangerSVG('', l, s)}</g>`; };
  return [() => `<g transform="translate(0,${40 * h / 400})">${shararaHangerSVG('#F2C230', '#D9A41C', '#C0262D', h / 400)}</g>`, () => L(RED_LEH_DB), () => kurtaHangerSVG('#F4A98A', h / 255, '#D98868'), () => sareeHangerSVG('#2E8B57', '#1F6B42', C.gold, h / 330), () => L(NAVY_LEH_U), () => L(LILAC_LEH_AK)][i](); };

// Pehli baar saree (2026-12-30): Isha (ISHA_PB .tee white t-shirt + lilac track pants, .tried a mustard saree Mummy drapes,
// .ready the blush pink ready-to-wear saree with a sequin border), her little sister Pinku (BEHEN_PB), Mummy MUMMY_PB (green
// saree). SAR_PB = Isha's own four sarees [cloth, border, name]. Mausi is MAUSI_SW.
const ISHA_PB_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' };
const ISHA_PB = {
  tee: dress(ISHA_PB_BASE, { top: '#FFFFFF', topD: '#DDDDE6', pants: { c: '#B9A6DD', d: '#9A85C4', hem: 20 } }),
  tried: SAREE_SW(ISHA_PB_BASE, '#E8B23A', '#C48F22'),
  ready: dress(ISHA_PB_BASE, { necklace: true, embroidery: true, top: '#F4A9BC', topD: '#DB8499', pallu: '#F4A9BC', border: '#FFF1D6', skirt: { c: '#F4A9BC', d: '#DB8499', b: '#FFF1D6', w: 210, saree: true }, drape: { c: '#F4A9BC', b: '#FFF1D6' } }),
};
const MUMMY_PB = SAREE_SW({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, earrings: true, skin: '#B97A55', skin2: '#A0663F', hair: '#2A1A12' }, '#2E8B57', '#22704A');
const BEHEN_PB = dress({ hairStyle: 'braid', skin: '#D19A72', skin2: '#BD8460', hair: '#1E140F' }, { top: '#F28C5B', topD: '#CF6C3D', pants: { c: '#4F86C6', d: '#3A6AA3', hem: 20 } });
const SAR_PB = [['#E8B23A', '#B3121E', 'Peeli saree'], ['#7A4FA0', '#F2C14E', 'Purple saree'], ['#2F8F9D', '#F2C14E', 'Teal saree'], ['#C0262D', '#F2C14E', 'Laal saree']];

// Husband ko laga naukri (2026-12-31): Karan (KARAN_HN, same face as KARAN from the sherwani reel, white kurta-pyjama); Nisha is
// NISHA_SW.home, Saas SAAS_SW, relatives PARTY_HN (five for the crowded party). LEH_HN = Nisha's peach and emerald lehengas.
const KARAN_HN = dress(KARAN_BASE, { top: '#FBF7EF', topD: '#E0D8C8', buttons: true, pants: { c: '#FBF7EF', d: '#E0D8C8', hem: 170 } });
const PARTY_HN = [MAUSI_SW, GUESTS_BB[1], CHACHI_SW, RELATIVES_G[1], DADAJI_G];
const LEH_HN = [{ c: '#F6B49A', d: '#E0957A', b: C.gold, dupatta: '#FBE0C8' }, { c: '#1F8A5B', d: '#166A45', b: C.gold, dupatta: '#F2C14E' }];

// Transition reel, 3 outfits (2026-12-30): Krupa (KRUPA_TR .home mint kurti, .yellow sharara, .pink lehenga, .blue royal-blue
// lehenga); her Didi the bride (DIDI_TR); Mummy is MUMMY_DN. LEH_TR = colours for hangers: pink, blue, old (her one teal lehenga).
const KRUPA_TR_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const LEH_TR = { pink: { c: '#F0619A', d: '#CF4680', b: C.gold, dupatta: '#FFD3E2' }, blue: { c: '#2546B8', d: '#1A3391', b: C.gold, dupatta: '#F2C14E' }, old: TEAL_LEH_T };
const KRUPA_TR = {
  home: dress(KRUPA_TR_BASE, { top: '#A8DCC4', topD: '#86C2A6', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  yellow: dress(KRUPA_TR_BASE, { top: '#F2C230', topD: '#D9A41C', pallu: '#F6A6BE', border: '#C0262D', embroidery: true, necklace: true, pants: { c: '#F2C230', d: '#D9A41C', flare: true, knee: true, print: '#C0262D', hem: 200 } }),
  pink: dress(KRUPA_TR_BASE, Object.assign({ necklace: true, embroidery: true }, LEH_LOOK_DB(LEH_TR.pink, C.gold))),
  blue: dress(KRUPA_TR_BASE, Object.assign({ necklace: true, embroidery: true }, LEH_LOOK_DB(LEH_TR.blue, C.gold))),
};
const DIDI_TR = dress({ hairStyle: 'bun', gajra: true, earrings: true, bindi: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' }, RED_BRIDAL_DRESS_SW);

// Naye saal almari safai (2026-12-31): Komal (KOMAL_NS, teammate round 2: fair, waist-long open hair, silver jhumkas, a coral
// peplum top and jeans). Mummy is MUMMY_NS (MUMMY_DN, a little fairer: teammate round 3); the outfits are OUT_DI and LEH_TR.
const KOMAL_NS = dress({ hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#E8B692', skin2: '#D29B77', hair: '#1C130E' }, { top: '#F2788C', topD: '#D65B71', peplum: C.gold, embroidery: true, pants: { c: '#6E97C4', d: '#557CA8', hem: 20 } });
const MUMMY_NS = Object.assign({}, MUMMY_DN, { skin: '#D9A680', skin2: '#C08A65' });
// KOMAL_WORN: Komal wearing her own outfits, for listing photos (wornGridScreen): [look, wall colour].
const KOMAL_WORN_BASE = { hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, necklace: true, skin: '#E8B692', skin2: '#D29B77', hair: '#1C130E' };
const KOMAL_WORN = [
  [dress(KOMAL_WORN_BASE, Object.assign({ embroidery: true }, LEH_LOOK_DB(LEH_TR.pink, C.gold))), '#CFE6F2'],
  [dress(KOMAL_WORN_BASE, Object.assign({ embroidery: true }, LEH_LOOK_DB(NAVY_LEH_U, C.gold))), '#FBE3C0'],
  [dress(KOMAL_WORN_BASE, { top: '#F2C230', topD: '#D9A41C', pallu: '#F6A6BE', border: '#C0262D', embroidery: true, pants: { c: '#F2C230', d: '#D9A41C', flare: true, knee: true, print: '#C0262D', hem: 200 } }), '#D9CDEE'],
  [SAREE_SW(KOMAL_WORN_BASE, '#2E8B57', '#1F6B42'), '#FAD3DC'],
];

// Same colour clash (2026-12-31): Mansi the bride's cousin (MANSI_SC .home peach kurti / .maroon / .blue royal-blue lehenga), the
// groom's sister Tanya (TANYA_SC, maroon lehenga, fairer, side braid). LEH_SC = colours for hangers. Mummy is MUMMY_SC (green).
const LEH_SC = { maroon: { c: '#8A1538', d: '#690E29', b: C.gold, dupatta: '#F2C14E' }, blue: { c: '#2546B8', d: '#1A3391', b: C.gold, dupatta: '#C9D6F7' } };
const MANSI_SC_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, skin: '#D19A72', skin2: '#BD8460', hair: '#1A120D' };
const MANSI_SC = { home: dress(MANSI_SC_BASE, { top: '#F7B491', topD: '#DE9672', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  maroon: dress(MANSI_SC_BASE, Object.assign({ necklace: true, embroidery: true }, LEH_LOOK_DB(LEH_SC.maroon, C.gold))),
  blue: dress(MANSI_SC_BASE, Object.assign({ necklace: true, embroidery: true }, LEH_LOOK_DB(LEH_SC.blue, C.gold))) };
const TANYA_SC = dress({ hairStyle: 'braid', earrings: true, bindi: true, bangles: true, necklace: true, skin: '#E3B48E', skin2: '#CD9A73', hair: '#4A2A1A' }, Object.assign({ embroidery: true }, LEH_LOOK_DB(LEH_SC.maroon, C.gold)));
const MUMMY_SC = dress({ hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, sindoor: true, necklace: true, skin: '#D9A680', skin2: '#C08A65', hair: '#2A1A12' }, LEH_LOOK_DB({ c: '#1F7A4D', d: '#155C39', dupatta: '#F0D48A' }, C.gold));

// Didi ke lehenge maayke mein (2026-12-31): narrator Pihu (PIHU_DL, teal kurti, open hair, jhumkas), her married sister Riya
// (RIYA_DL.saree pink saree / .bride for the framed photo / .worn = her six old lehengas, worn, for listing photos). LEH_DL = the
// six lehengas for hangers. Mummy is MUMMY_SC (green).
const LEH_DL = [LEH_TR.pink, LEH_DH[3], LEH_DH[4], LEH_DH[7], LEH_DH[6], LEH_DH[9]];
const PIHU_DL = dress({ hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#D9A27A', skin2: '#C38C66', hair: '#1C130E' }, { top: '#1F9C96', topD: '#177A75', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const RIYA_DL_BASE = { hairStyle: 'long', earrings: true, bindi: true, bangles: true, necklace: true, skin: '#D9A27A', skin2: '#C38C66', hair: '#1C130E' };
const RIYA_DL = {
  saree: dress(Object.assign({}, RIYA_DL_BASE, { hairStyle: 'bun', gajra: true, sindoor: true, mangalsutra: true, necklace: false }), LEH_LOOK_DB({ c: '#E8709F', d: '#C95584', dupatta: '#FFD9E6' }, C.gold)),
  bride: dress(Object.assign({}, RIYA_DL_BASE, { hairStyle: 'bun', gajra: true }), RED_BRIDAL_DRESS_SW),
  worn: LEH_DL.map((L, i) => [dress(RIYA_DL_BASE, Object.assign({ embroidery: true }, LEH_LOOK_DB(L, C.gold))), ['#CFE6F2', '#E3F1DC', '#FBE3C0', '#FBE3EC', '#FFF1CC', '#D9E6F7'][i]]),
};

// Mummy ki pehli kamaai (2027-01-01): narrator Hetal (HETAL_NY, cream kurti, open hair, jhumkas; .kid = as a schoolgirl), her gentle
// Mummy (MUMMY_NY.home soft-blue cotton saree, flared / .wedding the 28-year-old maroon saree, worn) and Papa (PAPA_DN).
const HETAL_NY = dress({ hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1C130E' }, { top: '#F3E3C0', topD: '#DCC898', embroidery: true, pants: { c: '#B5533C', d: '#94412E', hem: 150 } });
HETAL_NY.kid = dress({ hairStyle: 'braid', skin: '#C98B62', skin2: '#B07856', hair: '#1C130E' }, { top: '#FFFFFF', topD: '#DDE3EA', skirt: { c: '#2F4F86', d: '#243E6B', b: '#2F4F86', w: 170 } });
const MUMMY_NY_BASE = { hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#BE8058', skin2: '#A56C47', hair: '#3A2A22' };
const MUMMY_NY = { home: dress(MUMMY_NY_BASE, LEH_LOOK_DB({ c: '#86AFC9', d: '#6A94AE', dupatta: '#EAF2F6' }, '#F7F3E8')),
  wedding: dress(Object.assign({}, MUMMY_NY_BASE, { gajra: true, necklace: true, mangalsutra: false }), Object.assign({ embroidery: true }, LEH_LOOK_DB({ c: '#8A1538', d: '#690E29', dupatta: '#C9973A' }, C.gold))) };

// Sunday ko 3 functions (2026-12-31): Meera (MEERA_TF .office sage kurta set / .haldi yellow sharara / .sagai pink lehenga / .recep wine
// lehenga; same face as MEERA_OR, open hair, jhumkas), colleague Disha (DISHA_OR; DISHA_TF_WORN = her three once-worn outfits).
const MEERA_TF_BASE = { hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const MEERA_TF = {
  office: dress(MEERA_TF_BASE, { top: '#8DB08A', topD: '#6F946C', embroidery: true, lanyard: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  haldi: dress(MEERA_TF_BASE, { top: '#F2C230', topD: '#D9A41C', pallu: '#F6A6BE', border: '#C0262D', embroidery: true, necklace: true, pants: { c: '#F2C230', d: '#D9A41C', flare: true, knee: true, print: '#C0262D', hem: 200 } }),
  sagai: dress(MEERA_TF_BASE, Object.assign({ embroidery: true, necklace: true }, LEH_LOOK_DB(PINK_LEH_S, C.gold))),
  recep: dress(MEERA_TF_BASE, Object.assign({ embroidery: true, necklace: true }, LEH_LOOK_DB(WINE_LEH_E, C.gold))),
};
const DISHA_TF_B = { hairStyle: 'pony', earrings: true, necklace: true, bangles: true, skin: '#D3A07A', skin2: '#BE8862', hair: '#2A1A12' };
const DISHA_TF_WORN = [ORANGE_LEH, EMERALD_LEH_HB, NAVY_LEH_U].map(L => dress(DISHA_TF_B, Object.assign({ embroidery: true }, LEH_LOOK_DB(L, C.gold))));
// Bartan-wali lehenga (2027-01-01): Kavya (mustard kurti; KAVYA_BW_WORN = in her peach / emerald lehenga, for the listing), Mummy
// (MUMMY_SC, green), the bartan-wali aunty (AUNTY_BW: orange saree, warm; bartanBasketSVG on her head).
const KAVYA_BW_BASE = { hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#DDA67E', skin2: '#C48B64', hair: '#1C130E' };
const KAVYA_BW = dress(KAVYA_BW_BASE, { top: '#E3A92B', topD: '#C48C18', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const PEACH_BW = { c: '#F6A98C', d: '#DB8768', b: C.gold, dupatta: '#FBE0C8' }, EMERALD_BW = { c: '#1F8A5B', d: '#166A45', b: C.gold, dupatta: '#F2C14E' };
const KAVYA_BW_WORN = [PEACH_BW, EMERALD_BW].map(L => dress(KAVYA_BW_BASE, Object.assign({ embroidery: true, necklace: true }, LEH_LOOK_DB(L, C.gold))));
const AUNTY_BW = dress({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, skin: '#C58E66', skin2: '#AB7650', hair: '#3A302C' }, LEH_LOOK_DB({ c: '#E8622A', d: '#BE4818', dupatta: '#F0619A' }, C.gold));
// Sasural ek almari (2027-01-01): Nisha (NISHA_EA.home mustard kurti, mangalsutra; .worn = four outfits for the listing photos), Karan
// (KARAN_HN), her funny Saas (SAAS_EA, green saree, grey bun). LEH_EA = the suitcase lehengas.
const LEH_EA = [{ c: '#F0619A', d: '#CF4680', b: C.gold, dupatta: '#FFD3E2' }, { c: '#1F8A5B', d: '#166A45', b: C.gold, dupatta: '#F2C14E' }, { c: '#F6A98C', d: '#DB8768', b: C.gold, dupatta: '#FBE0C8' }, { c: '#2546B8', d: '#1A3391', b: C.gold, dupatta: '#F2C14E' }, { c: '#8E2A5C', d: '#6C1C44', b: C.gold, dupatta: '#F7C6DA' }, { c: '#2F9E9A', d: '#1F7572', b: C.gold, dupatta: '#FBE3C0' }];
const NISHA_EA_BASE = { hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, sindoor: true, mangalsutra: true, skin: '#D6A27B', skin2: '#BD8761', hair: '#1A120D' };
const NISHA_EA = { home: dress(NISHA_EA_BASE, { top: '#E0A82E', topD: '#C08C1C', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  worn: LEH_EA.slice(0, 4).map((L, i) => [dress(NISHA_EA_BASE, Object.assign({ embroidery: true }, LEH_LOOK_DB(L, C.gold))), ['#CFE6F2', '#FBE3C0', '#D9CDEE', '#FAD3DC'][i]]) };
const SAAS_EA = dress({ hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, sindoor: true, necklace: true, skin: '#D0996F', skin2: '#B57F57', hair: '#6E6A66' }, LEH_LOOK_DB({ c: '#2E8B57', d: '#1F6B42', dupatta: '#F2D27A' }, C.gold));
// Dulhe ne meri sherwani (2027-01-02): Yash (YASH_DU.home grey tee and jeans, .kurta simple teal kurta, .sher the ivory sherwani with gold
// buttons), best friend Rohan the groom (ROHAN_DU, the same sherwani, red safa), friend with the mic (DOST_DU), Yash's brother (BHAI_DU).
const IVORY_DU = { top: '#F6EBD0', topD: '#D9C496', buttons: true, embroidery: true, sleeveTo: .95, pants: { c: '#8E1B22', d: '#6E1418', hem: 250 } };
const YASH_DU_B = { male: true, hairStyle: 'quiff', beard: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' };
const YASH_DU = {
  home: dress(YASH_DU_B, { top: '#8A9099', topD: '#6F757D', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }),
  kurta: dress(YASH_DU_B, { top: '#2F8F8A', topD: '#216C68', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  sher: dress(YASH_DU_B, IVORY_DU),
  navy: dress(YASH_DU_B, { top: '#2B3F78', topD: '#1E2D58', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
};
const ROHAN_DU = dress({ male: true, hairStyle: 'short', skin: '#E0AE86', skin2: '#C8926C', hair: '#3A2416' }, Object.assign({}, IVORY_DU, { safa: '#C0262D', necklace: true }));
const DOST_DU = dress({ male: true, hairStyle: 'short', glasses: true, skin: '#A86E4E', skin2: '#8E5A3E', hair: '#1A120D' }, { top: '#E0A82E', topD: '#C08C1C', buttons: true, sleeveTo: .95, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } });
const BHAI_DU = dress({ male: true, hairStyle: 'short', mustache: true, skin: '#C98B62', skin2: '#B07856', hair: '#1A120D' }, { top: '#2F6B4F', topD: '#214E39', buttons: true, embroidery: true, sleeveTo: .95, safa: '#E0A82E', necklace: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 250 } });
// Gaon ki aunties ka scanner (2027-01-02): Riya (RIYA_GA.home denim jacket and jeans, .red the red-and-gold lehenga, .party), three village
// aunties (AUNTIES_GA; sitSaree() to seat them), Dadi (DADI_GA white saree).
const RIYA_GA_B = { hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#E0AC84', skin2: '#C8916A', hair: '#1C130E' };
const RIYA_GA = {
  home: dress(RIYA_GA_B, { top: '#5480B0', topD: '#3E648E', collar: '#F7D9E0', sleeveTo: .95, pants: { c: '#33486B', d: '#26374F', hem: 20 } }),
  red: dress(RIYA_GA_B, Object.assign({ embroidery: true, necklace: true, gajra: true }, LEH_LOOK_DB({ c: '#C0202A', d: '#93151E', dupatta: '#F2C14E' }, C.gold))),
  party: dress(RIYA_GA_B, LEH_LOOK_DB({ c: '#4A4690', d: '#35326E', dupatta: '#C9CED6' }, '#C9CED6')),
};
const AUNTIES_GA = [
  SAREE_SW({ hairStyle: 'bun', wide: true, glasses: true, bindi: true, bangles: true, sindoor: true, earrings: true, skin: '#C48A60', skin2: '#AA734C', hair: '#4A4540' }, '#D9477A', '#B3325F'),
  SAREE_SW({ hairStyle: 'bun', wide: true, bindi: true, bangles: true, sindoor: true, necklace: true, earrings: true, skin: '#B57C55', skin2: '#9C6743', hair: '#2A1A12' }, '#2F8F6B', '#226B50'),
  SAREE_SW({ hairStyle: 'greybun', wide: true, bindi: true, bangles: true, sindoor: true, earrings: true, skin: '#CE966C', skin2: '#B47E56', hair: '#8F8A84' }, '#E8892E', '#C26D1C')];
const DADI_GA = SAREE_SW({ hairStyle: 'greybun', wide: true, glasses: true, bangles: true, skin: '#C48A60', skin2: '#AA734C', hair: '#B9B4AE' }, '#FAF6EE', '#DDD6C8');
// Bhabhi ke video mein mera lehenga (2027-01-02): Nidhi (NIDHI_BV.home olive kurti, .lilac her lilac mirror-work lehenga), Bhabhi
// (BHABHI_BV pink suit), her cousin Pinky in the same lilac lehenga (PINKY_BV), Mummy (MUMMY_LT).
const LILAC_BV = { c: '#B79AE0', d: '#9578C4', dupatta: '#E6DAF7' };
const NIDHI_BV_B = { hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#D39B72', skin2: '#BA8159', hair: '#1A120D' };
const NIDHI_BV = {
  home: dress(NIDHI_BV_B, { top: '#7D8B3F', topD: '#616D2E', embroidery: true, pants: { c: '#FFF8EC', d: '#E8DCC8', hem: 150 } }),
  lilac: dress(NIDHI_BV_B, Object.assign({ embroidery: true, necklace: true }, LEH_LOOK_DB(LILAC_BV, '#DDE2EA'))),
  navy: dress(NIDHI_BV_B, LEH_LOOK_DB({ c: '#2B3F78', d: '#1E2D58', dupatta: '#F2C14E' }, C.gold)),
  peach: dress(NIDHI_BV_B, LEH_LOOK_DB({ c: '#F3A98A', d: '#D98868', dupatta: '#FBE0C8' }, C.gold)),
  green: dress(NIDHI_BV_B, LEH_LOOK_DB({ c: '#1F8A5B', d: '#166A45', dupatta: '#F2C14E' }, C.gold)),
};
const BHABHI_BV = dress({ hairStyle: 'braid', sindoor: true, mangalsutra: true, earrings: true, bindi: true, bangles: true, skin: '#E2B08A', skin2: '#CA956F', hair: '#2A1A14' }, { top: '#EE7FA8', topD: '#D1608B', embroidery: true, pants: { c: '#FFE3EC', d: '#F2C4D3', hem: 170 } });
const PINKY_BV = dress({ hairStyle: 'bun', gajra: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#E6B690', skin2: '#CE9C76', hair: '#2A1A14' }, Object.assign({ embroidery: true }, LEH_LOOK_DB(LILAC_BV, '#DDE2EA')));
// Ex ki shaadi mera lehenga (2027-01-02): Kavya (KAVYA_BW; .mint via KAVYA_EX), best friend Riddhi (RIDDHI_EX brown bob, round glasses), the
// bride's sister in the same mint lehenga (SIS_EX). The ex is never shown.
const MINT_EX = { c: '#8FD9BE', d: '#6DBB9F', dupatta: '#DFF6EC' };
const KAVYA_EX = { home: KAVYA_BW, cool: Object.assign({}, KAVYA_BW, { shades: true }), mint: dress(KAVYA_BW_BASE, Object.assign({ embroidery: true, necklace: true }, LEH_LOOK_DB(MINT_EX, '#C9CED6'))),
  coral: dress(KAVYA_BW_BASE, LEH_LOOK_DB({ c: '#F0705E', d: '#CE5444', dupatta: '#FFE0B8' }, C.gold)) };
const RIDDHI_EX = dress({ hairStyle: 'bob', glasses: true, skin: '#E6B690', skin2: '#CE9C76', hair: '#7A4A2B' }, { top: '#8E7CC3', topD: '#7162A4', pants: { c: '#3F5A82', d: '#30476A', hem: 20 } });
const SIS_EX = dress({ hairStyle: 'bun', gajra: true, earrings: true, bindi: true, bangles: true, necklace: true, skin: '#CE966C', skin2: '#B47E56', hair: '#1A120D' }, Object.assign({ embroidery: true }, LEH_LOOK_DB(MINT_EX, '#C9CED6')));
// Blouse fit nahi hua (2027-01-02): Isha (ISHA_FT.home white tee and jeans, .peach the lehenga that fits, .mag the old magenta one), Mummy (MUMMY_LT),
// relatives (GUESTS_BB).
const PEACH_FT = { c: '#F6B08E', d: '#DC8F6B', b: C.gold, dupatta: '#FDE6CF' }, MAG_FT = { c: '#B0307A', d: '#8A235E', b: C.gold, dupatta: '#F2C14E' };
const ISHA_FT_B = { hairStyle: 'openlong', jhumka: true, bindi: true, bangles: true, skin: '#E0AC84', skin2: '#C8916A', hair: '#1C130E' };
const ISHA_FT = { home: dress(ISHA_FT_B, { top: '#F5F1EA', topD: '#D9D2C6', jhumka: false, bangles: false, pants: { c: '#3F5A82', d: '#30476A', hem: 20 } }),
  peach: dress(ISHA_FT_B, Object.assign({ embroidery: true, necklace: true }, LEH_LOOK_DB(PEACH_FT, C.gold))),
  mag: dress(ISHA_FT_B, LEH_LOOK_DB(MAG_FT, C.gold)), blue: dress(ISHA_FT_B, LEH_LOOK_DB({ c: '#2F4BA8', d: '#22387F', dupatta: '#CFE0FF' }, '#DDE2EA')),
  green: dress(ISHA_FT_B, LEH_LOOK_DB({ c: '#1F8A5B', d: '#166A45', dupatta: '#F2C14E' }, C.gold)) };

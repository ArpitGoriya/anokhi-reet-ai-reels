// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Meri shaadi ke *chaar function…* aur Papa ne almari se do *purani sherwaniyan* nikaali.', 14],
  ['c2', '"Chaaron function *inhi do* mein nipta dunga. Ek maroon, ek cream. *Ho gaya kaam!"*', 14],
  ['c3', 'Papa… aap *dulhe ke Papa* ho! Aur har function mein wahi do sherwani *repeat* karoge?', 15],
  ['c4', 'Haldi mein maroon, sangeet mein cream, shaadi mein *phir maroon…* sab photos mein *wahi!*', 14],
  ['c5', '"Toh kya hua? Kapda *achha hai.* Bees saal purana hai, par *chal raha hai."*', 14],
  ['c6', 'Bhai log, aapke Papa bhi apne liye *kharcha* karne se *mana* karte hain? *Comment* mein batao!', 16],
  ['c7', 'Tabhi *Mummy* aayi… aur *solution* leke aayi.', 7],
  ['c8', '"*Ek app* pe dekho. Aapke liye *chaaron function* ki sherwani *rent* pe mil jayegi. Khareedni bhi nahi padegi."', 18],
  ['c9', '"*Rent* pe? *Kitne ka?"*', 4],
  ['c10', '"Nayi khareedne se *bahut kam."*', 5],
  ['c11', 'Papa ne *calculator* nikaala… hisaab lagaya… aur *chup* ho gaye.', 10],
  ['c12', 'Phir har function mein Papa… *naye look* mein.', 8],
  ['c13', '"Papa ji toh *dulhe se bhi zyada handsome* lag rahe hain!"', 11],
  ['c14', 'Aur shaadi ke baad Papa ne khud woh do *purani sherwaniyan* uthayi…', 12],
  ['c15', '"Inko bhi *list* kar de. Bees saal mujhe pehna diya… ab *kisi aur ki shaadi* dekhein."', 16],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c18', 'Aur ye reel… *Papa ko bhejo!*', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 48 of 200 words matched), voice mix-papa-2-sherwani.mp3.
const STARTS = [0, 5.03, 8.99, 13.93, 18.21, 20.98, 25.18, 27.65, 33.15, 34.64, 36.75, 39.84, 42.74, 45.57, 49.29, 53.12, 55.01, 58.49];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.28, 0.57, 0.86, 1.03, 1.26, 2.0, 2.16, 2.42, 2.58, 2.95, 3.11, 3.27, 3.64, 4.22],
  [5.03, 5.29, 5.63, 5.89, 6.0, 6.15, 6.38, 6.95, 7.11, 7.55, 7.71, 8.33, 8.43, 8.56],
  [8.99, 9.57, 9.79, 10.3, 10.52, 10.89, 11.45, 11.58, 11.72, 12.12, 12.3, 12.48, 12.61, 12.97, 13.29],
  [13.93, 14.24, 14.44, 14.88, 15.24, 15.48, 15.98, 16.17, 16.32, 16.47, 17.05, 17.18, 17.48, 17.65],
  [18.21, 18.36, 18.54, 18.72, 18.94, 19.16, 19.57, 19.71, 19.85, 20.1, 20.24, 20.35, 20.45, 20.59],
  [20.98, 21.18, 21.43, 21.69, 21.94, 22.09, 22.34, 22.55, 22.85, 23.1, 23.25, 23.45, 23.71, 24.31, 24.54, 24.65],
  [25.18, 25.36, 25.64, 26.24, 26.39, 26.83, 27.07],
  [27.65, 27.87, 28.1, 28.26, 28.77, 29.03, 29.24, 29.56, 30.03, 30.19, 30.6, 30.87, 31.02, 31.23, 31.7, 32.02, 32.16, 32.39],
  [33.15, 33.41, 33.93, 34.13],
  [34.64, 34.93, 35.45, 35.67, 36.03],
  [36.75, 36.95, 37.07, 37.5, 38.16, 38.4, 39.07, 39.2, 39.38, 39.51],
  [39.84, 40.05, 40.2, 40.67, 40.88, 41.45, 41.67, 42.03],
  [42.74, 43.01, 43.15, 43.29, 43.61, 43.74, 43.88, 44.25, 44.66, 44.79, 44.98],
  [45.57, 45.77, 46.11, 46.31, 46.81, 47.05, 47.19, 47.38, 47.52, 47.66, 47.99, 48.51],
  [49.29, 49.54, 49.66, 49.86, 49.99, 50.48, 50.66, 50.83, 51.05, 51.27, 51.91, 52.02, 52.21, 52.33, 52.44, 52.63],
  [53.12, 53.32, 53.52, 54.11, 54.46],
  [55.01, 55.38, 55.69, 55.85, 56.12, 56.38, 56.54, 56.8, 57.35, 57.71, 57.9],
  [58.49, 58.61, 58.73, 59.39, 59.63, 59.78]];
const VOICE_END = 60.31, DURATION = 61.51;

// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Meri almari mein *jagah khatam…* aur husband *doosri almari* khareedne chale.', 11],
  ['c2', 'Aur phir jo hua, wo dekh ke aap bhi apni *almari* khologe.', 12],
  ['c3', 'Almari kholo… *lehenge girte* hain.', 5],
  ['c4', 'Band karo… darwaza *band hi nahi* hota.', 7],
  ['c5', '*Amit* bole, "Ek aur *almari* le lete hain."', 8],
  ['c6', 'Maine socha… *nayi almari?* Un kapdon ke liye jo main *pehenti hi nahi?*', 13],
  ['c7', 'Maine gina… *baarah outfits.* Sab *ek-ek baar* pehne.', 8],
  ['c8', 'Maine *teen* apne paas rakhe… aur *nau* ek app pe *rent* pe list kar diye.', 15],
  ['c9', 'Almari mein *jagah* ho gayi.', 5],
  ['c10', 'Doosri almari ki *zaroorat hi nahi* padi.', 7],
  ['c11', 'Aapki almari ka *darwaza band* hota hai? *Comment* mein batao!', 10],
  ['c12', 'Aur *ek mahine* baad…', 4],
  ['c13', '*Bookings* ki kamaai se Amit ka pasand kiya hua *sofa* aa gaya.', 12],
  ['c14', 'Amit bole, "Almari ne *almari bachayi…* aur *sofa* bhi dila diya."', 11],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Apne outfits *rent* par dekar *kamana* hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 108 of 143 words matched), voice female-da-take1-tight.mp3.
const STARTS = [0.00, 4.53, 8.24, 10.00, 12.08, 14.19, 18.04, 21.65, 25.76, 27.21, 29.47, 32.19, 33.88, 37.27, 41.03, 43.01];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.66, 1.1, 1.28, 1.62, 1.94, 2.25, 2.72, 3.14, 3.42, 3.84],
  [4.34, 4.72, 5.0, 5.18, 5.6, 6.02, 6.3, 6.44, 6.74, 6.86, 7.06, 7.42],
  [8.08, 8.58, 8.86, 9.4, 9.68],
  [10.02, 10.07, 10.4, 10.82, 11.03, 11.21, 11.47],
  [11.89, 12.32, 12.62, 13.0, 13.16, 13.46, 13.58, 13.72],
  [13.88, 14.21, 14.82, 15.4, 15.78, 16.26, 16.64, 16.72, 16.84, 16.97, 17.14, 17.38, 17.51],
  [18.06, 18.4, 18.74, 19.4, 19.84, 19.96, 20.68, 20.9],
  [21.18, 21.92, 22.3, 22.52, 22.64, 23.08, 23.5, 23.78, 24.08, 24.36, 24.48, 24.82, 24.92, 25.16, 25.3],
  [25.48, 26.2, 26.32, 26.61, 26.84],
  [27.13, 27.55, 28.04, 28.16, 28.62, 28.7, 28.8],
  [29.44, 29.78, 30.1, 30.22, 30.53, 30.7, 30.9, 31.24, 31.29, 31.64],
  [32.1, 32.48, 32.8, 33.18],
  [33.86, 34.42, 34.5, 34.8, 35.04, 35.34, 35.46, 35.79, 36.12, 36.39, 36.73, 36.88],
  [37.21, 37.54, 37.94, 38.42, 38.54, 39.08, 39.46, 39.82, 40.22, 40.36, 40.58],
  [41.03, 41.34, 41.46, 41.77, 42.5],
  [42.87, 43.24, 43.82, 44.06, 44.2, 44.44, 44.8, 45.22, 45.52, 45.74]];
const VOICE_END = 46.1, DURATION = 47.5;

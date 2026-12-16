// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Cousin ki shaadi… aur pata chala mera *crush* bhi aane wala hai.', 12],
  ['c2', '*Aarav.* College ka senior.', 4],
  ['c3', '*Teen saal* se bas *door se* dekha tha.', 8],
  ['c4', 'Almari kholi… sab *purane outfits.*', 5],
  ['c5', 'Aur sab usne *Insta* pe dekh liye the.', 8],
  ['c6', '*Pooja* boli, "Ye mauka *dobara* nahi milega.', 7],
  ['c7', 'Kuch aisa pehen ki wo *dekhta reh jaaye.*"', 8],
  ['c8', 'Naya khareedna? *Budget nahi.*', 4],
  ['c9', 'Pooja ne ek *app* khola… ek *dusty rose* lehenga.', 9],
  ['c10', '*Trial* liya… Pooja chillaayi, "*Yahi! Bas yahi!*"', 7],
  ['c11', 'Aapka bhi kabhi shaadi mein *crush* aaya hai? Comment mein batao!', 11],
  ['c12', 'Shaadi mein *entry* li… aur Aarav ne *mud ke dekha.*', 10],
  ['c13', 'Woh khud aake bola, "Hi… tum *Avni* ho na? *College wali?*"', 11],
  ['c14', 'Baat shuru hui… aur maine dheere se bola,', 8],
  ['c15', '"Ye lehenga *rent* pe hai."', 5],
  ['c16', 'Woh hasa… aur bola, "Sach? Meri *sherwani bhi.*"', 8],
  ['c17', '"*Wahi app?*" "*Wahi app!*"', 4],
  ['c18', 'Ab hum dono ke paas baat karne ka *topic* hai.', 10],
  ['c19', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c20', 'Aapko bhi aisa *look* chahiye? Comment karo *LOOK.*', 8],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 79 of 152 words matched), voice female-cr-take1-tight.mp3.
const STARTS = [0.00, 3.77, 5.80, 7.75, 10.08, 11.95, 14.60, 16.75, 18.69, 21.87, 24.93, 27.68, 30.97, 34.73, 37.16, 38.81, 42.10, 44.05, 46.34, 48.37];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.58, 0.74, 1.48, 1.72, 2.0, 2.12, 2.41, 2.75, 2.94, 3.16, 3.4],
  [3.81, 4.55, 4.86, 5.02],
  [5.84, 5.89, 6.38, 6.52, 6.68, 6.92, 7.06, 7.28],
  [7.79, 8.16, 8.73, 9.08, 9.46],
  [10.12, 10.24, 10.36, 10.62, 10.92, 11.08, 11.3, 11.48],
  [11.99, 12.04, 12.88, 13.0, 15.06, 18.16, 18.28],
  [18.36, 18.73, 18.78, 18.83, 18.88, 18.93, 18.98, 19.03],
  [19.08, 19.13, 19.19, 19.27],
  [19.33, 19.39, 19.44, 19.49, 19.54, 20.15, 20.2, 20.84, 21.2],
  [21.58, 22.22, 22.78, 22.83, 23.72, 24.16, 24.3],
  [24.64, 24.97, 25.34, 25.5, 25.76, 25.88, 26.1, 26.36, 26.72, 26.77, 27.08],
  [27.2, 27.72, 28.09, 28.44, 28.63, 28.81, 29.18, 29.59, 29.89, 30.08],
  [30.43, 30.85, 31.17, 31.41, 31.71, 32.15, 32.77, 33.1, 33.29, 33.48, 33.95],
  [34.77, 35.11, 35.41, 35.86, 36.19, 36.54, 36.83, 37.2],
  [37.67, 37.86, 38.21, 38.85, 38.9],
  [39.28, 39.47, 39.77, 40.12, 40.77, 40.82, 41.24, 41.7],
  [42.14, 42.52, 42.97, 43.28],
  [43.52, 43.85, 44.38, 44.66, 44.78, 45.02, 45.32, 45.58, 45.7, 45.98],
  [46.08, 46.38, 46.43, 47.26, 47.72],
  [48.06, 48.41, 48.76, 48.98, 49.14, 49.65, 49.7, 50.16]];
const VOICE_END = 50.6, DURATION = 52.1;

// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*February* mein shaadi… aur abhi *pre-wedding shoot.*', 7],
  ['c2', 'Photographer bola, "*Chaar alag looks* chahiye."', 6],
  ['c3', '*Gown*, *lehenga*, *Indo-western*, *saree.*', 4],
  ['c4', 'Aur *Raj* ke liye bhi *chaar.*', 6],
  ['c5', 'Sab khareedo? *Budget* ka toh pata hi nahi.', 8],
  ['c6', 'Aur ye sab dobara kab pehnenge? *Kabhi nahi.*', 8],
  ['c7', 'Phir maine ek *app* khola.', 5],
  ['c8', '*Ek din* mein dono ke *chaar-chaar looks* choose kiye.', 9],
  ['c9', '*Trial* liya… aur shoot ke liye *ready.*', 7],
  ['c10', 'Aapka *pre-wedding shoot* hua hai ya hone wala hai?', 9],
  ['c11', '*Comment* mein batao!', 3],
  ['c12', 'Shoot ke din, *photographer* bola,', 5],
  ['c13', '"Ek hi din mein *chaar alag couple* lag rahe ho!"', 10],
  ['c14', '*Photos?* Life bhar ke liye.', 5],
  ['c15', '*Outfits?* Sirf *ek din* ke liye.', 6],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Aapko bhi shoot ke liye *looks* chahiye?', 7],
  ['c18', 'Comment karo *LOOK.*', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 24 of 113 words matched), voice female-pw-take1-clean.mp3.
const STARTS = [0.00, 2.84, 5.37, 7.98, 9.38, 11.94, 14.69, 16.14, 18.54, 20.71, 23.34, 24.35, 26.27, 28.45, 30.21, 32.15, 34.29, 35.90];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.47, 0.69, 0.96, 1.38, 1.71, 2.28],
  [2.88, 3.93, 4.24, 4.46, 4.68, 5.0],
  [5.71, 5.98, 6.3, 6.92],
  [7.29, 7.46, 7.93, 7.98, 8.33, 8.5],
  [8.78, 8.95, 9.4, 9.97, 10.44, 10.49, 10.88, 11.05],
  [11.37, 11.75, 11.8, 12.21, 12.58, 12.75, 13.17, 13.4],
  [13.82, 14.29, 14.61, 14.78, 15.01],
  [15.33, 15.5, 15.72, 16.18, 16.59, 16.76, 17.13, 17.45, 17.82],
  [18.09, 18.58, 19.03, 19.21, 19.53, 19.7, 19.92],
  [20.24, 20.71, 21.42, 21.74, 21.97, 22.14, 22.46, 22.58, 22.8],
  [22.95, 23.38, 23.76],
  [24.34, 24.8, 24.96, 25.16, 25.68],
  [25.96, 26.31, 26.66, 26.82, 26.96, 27.08, 27.38, 27.88, 27.93, 28.02],
  [28.43, 28.86, 29.18, 29.38, 29.58],
  [29.9, 30.25, 30.69, 30.89, 31.16, 31.36],
  [31.68, 32.19, 32.24, 32.56, 33.6],
  [34.18, 34.6, 34.7, 34.86, 34.98, 35.14, 35.37],
  [35.6, 36.24, 36.36]];
const VOICE_END = 36.97, DURATION = 38.45;

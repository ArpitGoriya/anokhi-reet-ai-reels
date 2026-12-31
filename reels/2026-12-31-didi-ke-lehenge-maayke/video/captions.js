// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Didi ki shaadi ko *chhe mahine* ho gaye…', 8],
  ['c2', 'Wo *sasural* chali gayi, par uske saare lehenge yahin *maayke* mein reh gaye.', 13],
  ['c3', '*Sagai, haldi, sangeet,* cousin ki shaadiyan…', 6],
  ['c4', 'Poore *chhe* lehenge.', 3],
  ['c5', 'Mummy roz almari kholti aur kehti, "*Riya* ke kapde hain… *sambhal* ke rakhna."', 13],
  ['c6', 'Aapki *Didi* ke kapde bhi *maayke* mein pade hain? *Comment* mein batao!', 12],
  ['c7', 'Maine Didi ko *video call* kiya.', 6],
  ['c8', '"Didi, ye lehenge *rent* pe daal dein?"', 7],
  ['c9', 'Didi boli, "Haan, *daal de!* Wahan pade pade kya karenge?"', 10],
  ['c10', 'Bas… ek *app* pe, *Didi ke naam* se, saare lehenge *list* kar diye.', 13],
  ['c11', 'Ek mahine baad Didi ka *phone* aaya…', 7],
  ['c12', '"Pihu! Shaadi ke baad bhi *maayke se pocket money* aa rahi hai!"', 12],
  ['c13', 'Mummy ki aankhein bhar aayi. Boli, "Beti *sasural* mein hai…', 10],
  ['c14', 'par uska *maayka* aaj bhi uska *khayal* rakh raha hai."', 10],
  ['c15', 'Aur wo app? *Anokhi Reet.*', 5],
  ['c16', 'Apne outfits *rent* pe dene hain?', 6],
  ['c17', 'Comment karo *RENT.* Aur apni *Didi* ko bhejo!', 8],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 121 of 149 words matched), voice female-dl-take1-tight.mp3.
const STARTS = [0, 2.39, 6.36, 9.43, 10.95, 15.25, 18.23, 19.99, 22.27, 25.7, 29.43, 31.46, 34.91, 38.54, 41.03, 43.06, 44.62];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.58, 0.74, 1.04, 1.18, 1.48, 1.6, 1.84],
  [2.39, 2.44, 2.93, 3.19, 3.69, 3.74, 4.1, 4.54, 4.97, 5.25, 5.66, 5.78, 6.07],
  [6.36, 7.0, 7.56, 8.31, 8.53, 8.7],
  [9.43, 9.99, 10.3],
  [10.95, 11.27, 11.6, 11.98, 12.37, 12.55, 13.24, 13.29, 13.65, 13.95, 14.13, 14.56, 14.7],
  [15.25, 15.83, 16.02, 16.15, 16.37, 16.46, 16.69, 16.8, 16.96, 17.34, 17.38, 17.68],
  [18.23, 18.76, 18.95, 19.05, 19.28, 19.48],
  [19.99, 20.57, 20.62, 21.25, 21.51, 21.64, 21.83],
  [22.27, 22.32, 22.69, 23.19, 23.86, 23.98, 24.3, 24.74, 24.94, 25.08],
  [25.7, 26.01, 26.58, 27.04, 27.24, 27.51, 27.64, 27.81, 27.97, 28.34, 28.59, 28.85, 28.96],
  [29.43, 29.71, 30.19, 30.37, 30.63, 30.74, 30.98],
  [31.46, 31.8, 32.45, 32.57, 32.89, 33.08, 33.5, 33.63, 33.92, 34.18, 34.27, 34.45],
  [34.91, 35.55, 35.65, 35.94, 36.1, 36.63, 37.22, 37.52, 37.96, 38.16],
  [38.54, 38.93, 39.14, 39.52, 39.82, 39.96, 40.19, 40.3, 40.42, 40.7],
  [41.03, 41.29, 41.33, 41.75, 42.41],
  [43.06, 43.53, 43.84, 43.98, 44.08, 44.26],
  [44.62, 45.18, 45.35, 45.94, 45.98, 46.23, 46.48, 46.58]];
const VOICE_END = 46.85, DURATION = 49.0;

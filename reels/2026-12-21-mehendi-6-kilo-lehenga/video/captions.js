// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Mehendi function… *chaar ghante* zameen pe baithna…', 7],
  ['c2', 'Aur pichli baar maine *chhe kilo* ka lehenga pehna tha.', 10],
  ['c3', 'Na *baith* paa rahi thi, na *uth* paa rahi thi.', 10],
  ['c4', 'Mehendi lagwaane ke liye haath aage kiye… *dupatta* neeche gira.', 10],
  ['c5', 'Aur jab uthne ki koshish ki… *do logon* ne pakad ke uthaya.', 12],
  ['c6', 'Is baar cousin *Riya* ki mehendi thi. Maine socha, aisa *dobara nahi.*', 12],
  ['c7', '*Ek app* pe "*mehendi*" select kiya… ek *halka green anarkali* mila.', 11],
  ['c8', '*Aaram se* baithi, *aaram se* uthi, aur *dono haath* bhar ke mehendi.', 12],
  ['c9', 'Aapke saath bhi kabhi mehendi mein *aisa* hua hai? *Comment* mein batao!', 12],
  ['c10', 'Riya boli, "Tu toh sabse *comfortable* aur sabse *sundar* lag rahi hai!"', 12],
  ['c11', 'Aur ghar aake maine apna *chhe kilo* wala lehenga dekha…', 10],
  ['c12', 'Wo bhi *app pe* daal diya. Kisi ki shaadi ke *stage* ke liye. *Zameen* ke liye nahi.', 17],
  ['c13', 'Mummy bolin, "Achha kiya… ab tujhe uthaane ke liye *do log* nahi chahiye."', 13],
  ['c14', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c15', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c16', 'Aur *cousin* ko *tag* karo.', 5],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 125 of 169 words matched), voice female-mk-take1-tight.mp3.
const STARTS = [0.00, 4.31, 7.62, 10.08, 13.13, 16.57, 20.49, 24.51, 29.11, 32.13, 36.02, 38.92, 43.60, 47.31, 49.40, 52.73];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 1.02, 1.54, 2.34, 2.8, 3.34, 3.5],
  [4.06, 4.48, 4.98, 5.3, 5.62, 6.0, 6.36, 6.52, 6.82, 7.08],
  [7.28, 7.4, 7.77, 8.05, 8.42, 8.82, 8.94, 9.15, 9.37, 9.64],
  [9.92, 10.38, 10.5, 10.7, 10.96, 11.22, 11.34, 11.69, 12.34, 12.62],
  [12.82, 13.24, 13.42, 13.84, 13.98, 14.3, 14.42, 14.63, 15.02, 15.23, 15.56, 15.77],
  [16.57, 16.62, 16.94, 17.22, 17.56, 17.68, 17.94, 18.39, 18.7, 19.02, 19.54, 19.9],
  [20.46, 20.7, 20.88, 21.04, 21.46, 21.82, 22.37, 22.42, 23.08, 23.42, 23.96],
  [24.18, 25.02, 25.22, 25.7, 26.22, 26.4, 26.74, 27.16, 27.68, 27.8, 28.02, 28.24],
  [28.78, 29.11, 29.54, 29.66, 29.78, 30.03, 30.18, 30.33, 30.48, 30.6, 31.18, 31.23],
  [31.8, 31.92, 32.4, 32.7, 33.02, 33.44, 34.38, 34.5, 34.77, 35.09, 35.27, 35.49],
  [35.66, 36.18, 36.52, 36.68, 36.88, 37.0, 37.22, 37.56, 37.9, 38.3],
  [38.56, 38.93, 39.34, 39.5, 39.62, 39.78, 40.02, 40.35, 40.76, 41.18, 41.34, 41.78, 41.9, 42.35, 42.8, 42.96, 43.06],
  [43.48, 43.9, 44.42, 44.76, 45.25, 45.3, 45.62, 46.0, 46.1, 46.18, 46.44, 46.64, 46.78],
  [47.04, 47.5, 47.66, 48.0, 48.88],
  [49.12, 49.76, 50.08, 50.18, 50.58, 50.84, 50.96, 51.2, 51.64, 51.96, 52.14],
  [52.5, 52.86, 53.12, 53.26, 53.44]];
const VOICE_END = 53.6, DURATION = 55.0;

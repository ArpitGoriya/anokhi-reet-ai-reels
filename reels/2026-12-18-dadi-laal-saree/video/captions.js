// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Dadi ne apni shaadi ki *purani photo* dikhayi…', 8],
  ['c2', '"Meri aankhein tujhe *aisi hi saree* mein dekhna chahti hain."', 10],
  ['c3', 'Photo mein Dadi… *laal reshmi saree,* chaudi *sone ki border.*', 10],
  ['c4', 'Cousin ki shaadi aa rahi thi… aur Dadi ka *bas yahi sapna.*', 12],
  ['c5', 'Dadi ki saree? Itne saal mein *phat gayi* thi, *rang ud* gaya tha.', 13],
  ['c6', 'Waisi *nayi silk saree?* Ek function ke liye *bahut mehengi.*', 10],
  ['c7', 'Phir maine ek *app* pe dhoondha…', 6],
  ['c8', 'Aur *bilkul waisi hi* laal silk saree *rent* pe mil gayi. Wahi *sone ki border.*', 15],
  ['c9', 'Trial mein aaine mein dekha… laga jaise *photo zinda* ho gayi.', 11],
  ['c10', 'Aapki *Dadi ya Nani* ka aapke liye koi sapna hai? *Comment* mein batao!', 13],
  ['c11', '*Shaadi ke din* main Dadi ke paas gayi…', 8],
  ['c12', 'Dadi ki *aankhein bhar* aayi… haath mere *sar pe* rakha.', 10],
  ['c13', '"Dekho… bilkul meri *jawani jaisi.*"', 5],
  ['c14', 'Aur *Dadaji* peeche se bole, "Tum isse *zyada sundar* thi."', 10],
  ['c15', 'Shaadi ke baad, saree lautaate waqt, maine uski *malkin* ko Dadi ke saath ek *photo* bheji.', 16],
  ['c16', 'Unka *jawab* aaya…', 3],
  ['c17', '"Ye saree meri *Dadi ki* hai. Aaj wo bhi *bahut khush* hongi."', 12],
  ['c18', 'Ek saree… *do Dadiyon* ki yaad.', 6],
  ['c19', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c20', 'Kya aapke paas bhi koi aisi saree hai jo *kisi ki yaad* ban sakti hai? Comment karo *RENT.*', 18],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 175 of 201 words matched), voice female-dl-take1-tight.mp3.
const STARTS = [0.00, 2.27, 4.92, 8.49, 10.96, 15.02, 18.42, 19.95, 23.93, 27.06, 30.64, 32.37, 35.15, 37.54, 40.88, 45.67, 46.80, 51.03, 53.23, 55.20];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.05, 0.42, 0.64, 0.9, 1.06, 1.4, 1.68],
  [2.27, 2.32, 2.74, 3.04, 3.4, 3.54, 3.78, 3.9, 4.2, 4.46],
  [4.9, 4.95, 5.28, 5.58, 6.18, 6.58, 7.1, 7.36, 7.66, 7.78],
  [8.49, 8.54, 8.86, 9.14, 9.3, 9.44, 9.87, 9.92, 10.2, 10.36, 10.5, 10.72],
  [11.04, 11.7, 11.82, 12.53, 12.58, 13.02, 13.14, 13.32, 13.5, 13.93, 13.98, 14.3, 14.49],
  [15.02, 15.32, 15.6, 15.8, 16.7, 16.8, 17.12, 17.24, 17.34, 17.74],
  [18.42, 18.47, 18.52, 18.88, 19.14, 19.26],
  [19.9, 19.95, 20.36, 20.72, 20.82, 21.06, 21.34, 21.56, 21.86, 21.96, 22.14, 22.66, 22.71, 23.22, 23.34],
  [23.6, 24.28, 24.4, 24.66, 24.76, 25.32, 25.6, 25.68, 25.84, 26.2, 26.5],
  [27.06, 27.42, 27.72, 27.82, 28.04, 28.26, 28.66, 28.84, 28.96, 29.3, 29.68, 29.73, 30.04],
  [30.64, 30.9, 31.04, 31.18, 31.28, 31.54, 31.66, 31.88],
  [32.37, 32.42, 32.72, 33.14, 33.37, 33.67, 33.96, 34.08, 34.28, 34.48],
  [34.8, 35.78, 36.22, 36.52, 36.9],
  [37.2, 37.54, 38.14, 38.42, 38.54, 38.66, 39.17, 39.53, 39.97, 40.31],
  [40.88, 41.2, 41.32, 41.84, 42.1, 42.52, 42.88, 43.24, 43.5, 43.86, 43.98, 44.32, 44.44, 44.62, 44.72, 45.06],
  [45.36, 45.67, 46.28],
  [46.85, 46.9, 47.28, 47.5, 47.86, 48.04, 48.22, 48.54, 48.92, 49.06, 49.18, 49.48],
  [50.02, 50.33, 50.9, 51.25, 51.86, 51.98],
  [52.2, 52.53, 52.58, 53.06, 53.82],
  [54.18, 54.5, 55.04, 55.24, 55.38, 55.52, 55.74, 56.06, 56.18, 56.5, 56.72, 56.84, 57.14, 57.28, 57.58, 57.72, 58.05, 58.44]];
const VOICE_END = 59.3, DURATION = 60.7;

// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Apne reception pe maine *gown* pehna tha… lamba trail, ekdum *princess* wala.', 12],
  ['c2', 'Ab *sasural* mein use *kahan pehnu?*', 6],
  ['c3', 'Satyanarayan ki *katha?* *Nahi.*', 4],
  ['c4', 'Nanand ki *godh bharai?* *Bilkul nahi.*', 6],
  ['c5', '*Diwali pooja?* Dadi saas *behosh* ho jaayengi.', 7],
  ['c6', '*Ek din* pehna… ab almari mein, *aadhi almari* gher ke.', 10],
  ['c7', 'Aapne bhi kuch aisa liya tha jo *dobara* pehen hi nahi sakte? *Comment* mein batao!', 15],
  ['c8', 'Saas ne poocha, "Ise *bech* kyun nahi deti?"', 8],
  ['c9', 'Maine bola, "Bechne pe kya milega… *rent pe dungi.*"', 9],
  ['c10', '*Ek app* pe list kiya.', 5],
  ['c11', 'Ab kisi aur *dulhan* ka reception… mera gown, *nayi princess.*', 10],
  ['c12', 'Aur Dadi saas boleen, "Achha hua… ab almari mein *meri sarees* ke liye *jagah* ban gayi."', 16],
  ['c13', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c14', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c15', 'Aur *dulhan dost* ko tag karo.', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 109 of 129 words matched), voice female-gw-nanand-tight.mp3 (c4 re-recorded).
const STARTS = [0.00, 5.24, 7.36, 9.59, 12.09, 15.25, 18.49, 22.33, 24.79, 27.88, 29.24, 33.08, 37.35, 39.45, 42.69];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.32, 1.06, 1.22, 1.6, 1.98, 2.28, 2.76, 3.26, 3.74, 4.08, 4.66],
  [5.24, 5.29, 6.02, 6.16, 6.28, 6.61],
  [7.01, 8.02, 8.14, 8.76],
  [9.59, 10.05, 10.17, 10.45, 10.99, 11.55],
  [12.09, 12.66, 12.98, 13.7, 13.82, 14.21, 14.43],
  [14.94, 15.46, 15.64, 16.24, 16.29, 16.78, 16.9, 17.17, 17.61, 17.87],
  [18.16, 18.49, 18.9, 19.02, 19.26, 19.44, 19.82, 19.94, 20.23, 20.41, 20.55, 20.76, 21.02, 21.38, 21.78],
  [22.34, 22.64, 22.8, 23.08, 23.39, 23.9, 24.08, 24.2],
  [24.79, 24.84, 25.32, 25.94, 26.04, 26.24, 26.81, 27.16, 27.3],
  [27.86, 28.04, 28.38, 28.48, 28.7],
  [29.25, 29.3, 29.7, 30.02, 30.3, 30.46, 31.14, 31.54, 31.82, 32.38],
  [33.09, 33.14, 33.56, 33.68, 34.11, 34.54, 35.09, 35.14, 35.56, 35.7, 35.88, 36.3, 36.44, 36.54, 36.74, 36.86],
  [37.02, 37.5, 37.66, 37.94, 38.78],
  [39.12, 39.7, 40.14, 40.38, 40.48, 40.72, 41.12, 41.51, 41.82, 42.04],
  [42.69, 42.74, 43.2, 43.48, 43.56, 43.88]];
const VOICE_END = 44.05, DURATION = 45.8;

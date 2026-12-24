// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Apne reception pe maine *gown* pehna tha… lamba trail, ekdum *princess* wala.', 12],
  ['c2', 'Ab *sasural* mein use *kahan pehnu?*', 6],
  ['c3', 'Satyanarayan ki *katha?* *Nahi.*', 4],
  ['c4', 'Nanand ki *godh bharai?* *Bilkul nahi.*', 6],
  ['c5', 'Chachi ke *naye ghar ka muhurat?* Dadi saas toh *behosh* ho jaayengi!', 12],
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

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 109 of 129 words matched), voice female-gw-muhurat-tight.mp3 (c4, c5 re-recorded).
const STARTS = [0.00, 5.24, 7.36, 9.59, 12.09, 15.88, 19.12, 22.96, 25.42, 28.51, 29.87, 33.71, 37.98, 40.08, 43.32];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.32, 1.06, 1.22, 1.60, 1.98, 2.28, 2.76, 3.26, 3.74, 4.08, 4.66],
  [5.24, 5.29, 6.02, 6.16, 6.28, 6.61],
  [7.01, 8.02, 8.14, 8.76],
  [9.59, 10.05, 10.17, 10.45, 10.99, 11.55],
  [12.10, 12.47, 12.67, 12.87, 13.02, 13.17, 13.74, 14.17, 14.37, 14.57, 15.07, 15.17],
  [15.57, 16.09, 16.27, 16.87, 16.92, 17.41, 17.53, 17.80, 18.24, 18.50],
  [18.79, 19.12, 19.53, 19.65, 19.89, 20.07, 20.45, 20.57, 20.86, 21.04, 21.18, 21.39, 21.65, 22.01, 22.41],
  [22.97, 23.27, 23.43, 23.71, 24.02, 24.53, 24.71, 24.83],
  [25.42, 25.47, 25.95, 26.57, 26.67, 26.87, 27.44, 27.79, 27.93],
  [28.49, 28.67, 29.01, 29.11, 29.33],
  [29.88, 29.93, 30.33, 30.65, 30.93, 31.09, 31.77, 32.17, 32.45, 33.01],
  [33.72, 33.77, 34.19, 34.31, 34.74, 35.17, 35.72, 35.77, 36.19, 36.33, 36.51, 36.93, 37.07, 37.17, 37.37, 37.49],
  [37.65, 38.13, 38.29, 38.57, 39.41],
  [39.75, 40.33, 40.77, 41.01, 41.11, 41.35, 41.75, 42.14, 42.45, 42.67],
  [43.32, 43.37, 43.83, 44.11, 44.19, 44.51]];
const VOICE_END = 44.68, DURATION = 46.4;

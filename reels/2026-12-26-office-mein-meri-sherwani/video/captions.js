// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Office mein Kunal ne apni photo post ki… *"New look!"*', 10],
  ['c2', 'Aur woh sherwani… *meri thi.*', 5],
  ['c3', 'Aur use *pata bhi nahi* tha.', 6],
  ['c4', 'Bhai ki shaadi mein maine *₹35,000* ki *navy sherwani* li thi.', 12],
  ['c5', '*Ek baar* pehni… phir Mummy ne bola, *"Rent pe daal de."*', 11],
  ['c6', 'Toh maine *ek app* pe list kar di.', 8],
  ['c7', 'Aur aaj Kunal… *meri sherwani* mein… *"New look!"*', 8],
  ['c8', 'Upar se *poora office* comment kar raha tha, *"Kya baat hai, Kunal!"*', 12],
  ['c9', 'Bhai log, office mein koi aisa hai jo har cheez ka *show off* karta hai? *Comment* mein batao!', 18],
  ['c10', '*Lunch* pe Kunal sabko *wahi photo* dikha raha tha.', 9],
  ['c11', 'Maine poocha, "Kunal… sherwani achhi hai. *Kahan se li?*"', 9],
  ['c12', 'Kunal bola, *"Rent pe,* online. *Kisi ki thi."*', 8],
  ['c13', 'Maine phone dikhaya… "Kisi ki nahi, bhai… *meri."*', 8],
  ['c14', 'Poori table *hansi se lotpot.*', 5],
  ['c15', 'Phir Kunal dheere se bola, "Bhai… *discount* de de, agli shaadi mein *phir lunga."*', 14],
  ['c16', 'Lo… *repeat customer* bhi mil gaya.', 6],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c19', 'Aur *office wale dost* ko tag karo.', 7],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 153 of 171 words matched), voice male-oms-take1-tight.mp3.
const STARTS = [0.00, 3.64, 5.91, 7.19, 10.42, 13.12, 14.73, 18.05, 21.18, 25.00, 27.21, 30.29, 33.15, 36.46, 38.71, 42.57, 44.63, 46.55, 49.49];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.6, 0.8, 1.16, 1.32, 1.52, 1.88, 2.12, 2.26, 2.98],
  [3.24, 3.64, 3.69, 4.44, 5.2],
  [5.46, 5.86, 6.22, 6.46, 6.56, 6.64],
  [6.84, 7.42, 7.56, 7.86, 8.22, 8.36, 8.86, 9.14, 9.24, 9.44, 9.8, 9.9],
  [10.08, 10.43, 10.74, 11.33, 11.38, 11.66, 11.76, 11.98, 12.4, 12.5, 12.66],
  [12.78, 13.18, 13.48, 13.6, 13.84, 13.94, 14.16, 14.28],
  [14.38, 14.73, 14.78, 15.48, 16.16, 16.6, 17.03, 17.44],
  [18.0, 18.32, 18.44, 18.7, 18.94, 19.18, 19.3, 19.47, 19.6, 20.0, 20.34, 20.42],
  [20.82, 21.19, 21.77, 21.82, 22.14, 22.26, 22.46, 22.56, 22.7, 22.98, 23.1, 23.22, 23.36, 23.48, 23.74, 23.82, 24.13, 24.46],
  [24.7, 25.32, 25.44, 25.56, 26.06, 26.18, 26.4, 26.59, 26.75],
  [26.9, 27.21, 27.8, 27.92, 29.04, 29.36, 29.46, 29.58, 29.76],
  [29.96, 30.6, 30.86, 31.17, 31.9, 32.26, 32.58, 32.7],
  [32.84, 33.5, 33.8, 34.22, 34.86, 35.0, 35.22, 35.44],
  [36.06, 37.02, 37.4, 37.66, 37.78],
  [38.36, 38.71, 39.12, 39.4, 39.46, 39.58, 39.99, 40.48, 40.9, 41.31, 41.36, 41.74, 41.88, 42.0],
  [42.57, 43.12, 43.52, 43.9, 44.02, 44.12],
  [44.63, 44.68, 44.73, 45.12, 45.9],
  [46.47, 46.8, 47.18, 47.38, 47.48, 47.7, 48.0, 48.39, 48.44, 48.82],
  [49.5, 49.55, 49.9, 50.06, 50.3, 50.36, 50.62]];
const VOICE_END = 50.78, DURATION = 52.4;

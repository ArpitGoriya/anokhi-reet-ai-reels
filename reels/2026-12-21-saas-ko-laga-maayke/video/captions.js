// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Saas ji ko laga main *chupke se* saamaan *maayke* bhej rahi hoon…', 12],
  ['c2', 'Kyunki *har hafte* ek *bada bag* ghar se bahar jaata tha.', 11],
  ['c3', 'Aur *sach* kya tha… *end tak* dekho.', 7],
  ['c4', '*Somvaar* ko ek ladki aayi… maine use ek *bada bag* diya.', 11],
  ['c5', 'Agle hafte *phir.* Phir bag. Phir ladki.', 7],
  ['c6', 'Saas ji ne *parde ke peeche* se sab dekha.', 9],
  ['c7', 'Priya ne *aag mein ghee* daala, "Mummy, Bhabhi ka *maayka* toh shehar mein hi hai na…"', 16],
  ['c8', 'Saas ji ne Karan ko bulaaya, "Teri biwi ghar ka saamaan *maayke* bhej rahi hai!"', 15],
  ['c9', 'Karan *beech mein* phas gaya. "Mummy… aisa kuch *nahi* hoga."', 10],
  ['c10', 'Aapke ghar mein bhi ye "*maayke bhej rahi hai*" wala *shak* hua hai? *Comment* mein batao!', 16],
  ['c11', 'Agle hafte Saas ji *khud* darwaze pe khadi ho gayin.', 10],
  ['c12', 'Ladki aayi… aur Saas ji ne *bag khol* diya.', 9],
  ['c13', 'Andar… mera *shaadi ka peach lehenga.* Tay kiya hua.', 9],
  ['c14', 'Ladki boli, "Aunty, ye maine *rent* pe liya hai. Kal meri *sangeet* hai."', 13],
  ['c15', 'Saas ji *hairaan.*', 3],
  ['c16', 'Maine phone dikhaya… *ek app.* Meri shaadi ke function wale lehenge… sab *rent* pe.', 14],
  ['c17', '*Maayke nahi…* *shaadiyon* mein ja rahe the. Aur *wapas* bhi aa rahe the.', 13],
  ['c18', 'Saas ji ne *chashma* neeche kiya… phir apni *almari* kholi…', 10],
  ['c19', '"Toh *mere bhi* bhej de. Maayke nahi… *shaadiyon* mein."', 9],
  ['c20', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c21', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c22', 'Aur *saas* ko *bhejo.*', 4],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 172 of 223 words matched), voice female-sm-take1-tight.mp3.
const STARTS = [0.00, 3.60, 6.87, 8.82, 11.90, 14.51, 16.87, 21.10, 25.18, 28.02, 31.42, 34.13, 36.64, 40.27, 44.03, 45.39, 50.32, 53.66, 56.89, 60.06, 62.00, 64.97];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.64, 0.8, 0.94, 1.2, 1.4, 1.76, 1.88, 2.22, 2.55, 2.78, 3.02],
  [3.6, 3.65, 4.18, 4.56, 4.98, 5.26, 5.42, 5.68, 5.82, 6.12, 6.38],
  [6.54, 6.87, 7.2, 7.44, 7.92, 7.97, 8.24],
  [8.82, 8.87, 9.23, 9.58, 9.86, 10.38, 10.43, 10.82, 10.9, 11.16, 11.32],
  [11.56, 11.9, 11.95, 12.4, 12.6, 13.38, 13.7],
  [14.2, 14.51, 14.56, 14.98, 15.42, 15.52, 15.78, 15.92, 16.04],
  [16.37, 16.87, 17.29, 17.47, 17.7, 17.88, 18.18, 19.29, 19.6, 19.76, 20.02, 20.14, 20.28, 20.41, 20.52, 20.66],
  [21.09, 21.14, 21.19, 21.62, 21.96, 22.06, 22.71, 22.76, 23.24, 23.46, 23.62, 23.96, 24.38, 24.56, 24.76],
  [24.84, 25.18, 25.64, 25.74, 26.0, 26.42, 26.8, 27.08, 27.28, 27.42],
  [27.68, 28.34, 28.48, 28.6, 28.7, 28.8, 29.2, 29.38, 29.5, 29.61, 29.78, 29.88, 30.02, 30.13, 30.51, 30.86],
  [31.08, 31.41, 32.02, 32.14, 32.35, 32.61, 33.11, 33.32, 33.44, 33.6],
  [34.13, 34.5, 34.98, 35.03, 35.4, 35.54, 35.64, 35.9, 36.14],
  [36.32, 37.06, 37.39, 38.04, 38.18, 38.54, 38.98, 39.35, 39.68],
  [40.27, 40.6, 41.2, 41.52, 41.84, 42.08, 42.3, 42.42, 42.57, 42.95, 43.0, 43.26, 43.64],
  [44.03, 44.36, 44.54],
  [45.39, 45.44, 45.86, 46.55, 46.6, 47.18, 47.72, 48.06, 48.18, 48.46, 48.7, 49.02, 49.48, 49.78],
  [50.31, 50.8, 51.04, 51.48, 51.6, 51.71, 51.86, 52.35, 52.4, 52.84, 52.92, 53.14, 53.32],
  [53.37, 54.02, 54.24, 54.32, 54.68, 54.96, 55.5, 55.55, 55.9, 56.28],
  [56.89, 56.94, 57.4, 57.52, 57.78, 58.3, 58.74, 58.86, 59.18],
  [60.06, 60.11, 60.16, 60.64, 61.44],
  [62.0, 62.05, 62.62, 62.82, 62.92, 63.04, 63.3, 63.43, 63.87, 64.34],
  [64.97, 65.02, 65.4, 65.5]];
const VOICE_END = 65.8, DURATION = 67.2;

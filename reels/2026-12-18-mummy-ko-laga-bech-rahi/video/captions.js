// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Mummy ko laga main *chupke se* apne kapde *bech* rahi hoon…', 11],
  ['c2', 'Kyunki har hafte koi *anjaan ladki* ghar aati… aur mera *lehenga* le jaati.', 13],
  ['c3', 'Aur *sach* kya tha… *end tak* dekho.', 7],
  ['c4', '*Pehle hafte* ek ladki aayi… lehenga liya… mujhe *paise* diye… aur chali gayi.', 13],
  ['c5', 'Mummy ne *kitchen* se dekha.', 5],
  ['c6', '*Doosre hafte…* phir ek nayi ladki. Phir *wahi lehenga.* Phir *paise.*', 11],
  ['c7', '*Harsh* ne Mummy ko report di, "Mummy, Didi kuch toh *dhanda* kar rahi hai."', 14],
  ['c8', 'Mummy ne *Papa* ko bulaaya, "Ye ladki shaadi ke kapde *bech* rahi hai! Kal ko *gehne* bhi bech degi!"', 19],
  ['c9', 'Aur agle din *teeno* darwaze pe khade the… mujhe *pakadne.*', 10],
  ['c10', 'Aapke ghar mein sabse bada *jasoos* kaun hai? *Comment* mein batao!', 11],
  ['c11', 'Tabhi *bell* baji…', 3],
  ['c12', 'Wo *pehle wali ladki* wapas aayi… aur mera lehenga *lautaaya.* Saaf, tay kiya hua.', 14],
  ['c13', 'Mummy *hairaan.* "*Wapas?!*"', 3],
  ['c14', 'Maine phone dikhaya… lehenga *bika nahi* tha… *rent* pe gaya tha.', 11],
  ['c15', 'Is mahine *teen bookings…* aur lehenga *abhi bhi mera.*', 9],
  ['c16', 'Papa ne newspaper neeche kiya, "Bech nahi rahi… *kama* rahi hai."', 11],
  ['c17', 'Aur Mummy ne seedha apni *almari* kholi…', 7],
  ['c18', '"Ye meri *teen sarees* bhi le ja. Par dhyaan se… *wapas aani* chahiye!"', 13],
  ['c19', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c20', 'Apne outfits *rent* pe dekar *kamana* hai? Comment karo *RENT.* Aur *Mummy* ko ye reel zaroor bhejo.', 17],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 137 of 207 words matched), voice female-mb-take1-clean.mp3.
const STARTS = [0.00, 2.96, 6.58, 9.22, 13.10, 14.49, 18.36, 22.10, 27.50, 31.02, 33.94, 35.05, 40.38, 42.39, 46.19, 50.21, 53.69, 55.94, 59.73, 61.84];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.4, 0.56, 0.74, 0.96, 1.26, 1.38, 1.58, 2.0, 2.12, 2.3],
  [2.76, 3.14, 3.26, 3.64, 3.87, 4.21, 4.54, 4.72, 4.96, 5.38, 5.5, 5.78, 5.94],
  [6.22, 6.72, 7.06, 7.32, 7.44, 7.92, 7.97],
  [8.46, 9.22, 9.7, 9.84, 10.14, 10.28, 10.92, 11.14, 11.52, 11.82, 12.28, 12.33, 12.58],
  [12.72, 13.4, 13.5, 13.76, 13.9],
  [14.46, 14.82, 15.1, 15.46, 15.6, 15.76, 16.37, 16.42, 16.8, 17.12, 17.46],
  [18.34, 18.39, 18.72, 18.98, 19.08, 19.4, 19.83, 20.18, 20.56, 20.88, 21.04, 21.38, 21.52, 21.7],
  [22.06, 22.5, 22.64, 22.92, 23.04, 23.67, 23.72, 24.26, 24.6, 24.72, 25.12, 25.26, 25.5, 25.62, 26.02, 26.07, 26.56, 26.68, 27.02],
  [27.18, 27.5, 28.08, 28.34, 28.82, 29.2, 29.3, 29.42, 29.86, 29.91],
  [30.54, 31.32, 31.5, 31.6, 31.82, 32.02, 32.36, 32.58, 32.95, 33.26, 33.34],
  [33.46, 33.93, 34.39],
  [34.66, 35.04, 35.6, 35.84, 36.14, 36.52, 36.72, 37.06, 37.11, 37.67, 38.16, 38.53, 39.35, 39.7],
  [40.01, 40.73, 41.46],
  [41.81, 42.39, 42.93, 43.36, 43.74, 44.05, 44.37, 44.57, 44.88, 45.09, 45.34],
  [45.6, 45.8, 46.52, 46.78, 47.32, 47.52, 48.12, 48.5, 48.7],
  [49.07, 49.39, 49.59, 50.53, 50.85, 51.16, 51.77, 52.09, 52.35, 52.61, 52.87],
  [53.12, 53.54, 54.01, 54.21, 54.53, 54.84, 55.27],
  [55.62, 55.94, 56.26, 56.42, 56.82, 56.94, 57.05, 57.55, 57.6, 58.02, 58.28, 58.86, 59.08],
  [59.73, 59.78, 59.83, 60.38, 61.2],
  [61.72, 62.12, 62.62, 62.92, 63.02, 63.32, 63.68, 64.16, 64.21, 64.68, 65.4, 65.45, 65.88, 66.02, 66.16, 66.46, 67.16]];
const VOICE_END = 67.4, DURATION = 68.7;

// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Har *function* mein *ek hi sawaal…*', 6],
  ['c2', 'Ek aunty puchti hain, "*Shaadi wala* lehenga *kyun nahi* pehna? Itna *mehenga* tha!"', 13],
  ['c3', 'Aur doosri bolti hain, "*Phir se* wahi lehenga? Shaadi wala hi *pehen liya?*"', 13],
  ['c4', '*Pehno* toh problem. *Na pehno* toh problem.', 7],
  ['c5', 'Shaadi ko *ek saal* ho gaya. Lehenga *almari* mein.', 9],
  ['c6', 'Ek function mein *nahi pehna…* Mausi saas ne *sawaal* kiya.', 10],
  ['c7', 'Doosre mein *pehna…* Chachi ne *sawaal* kiya.', 7],
  ['c8', 'Aur main *beech* mein *phas* gayi.', 6],
  ['c9', 'Aapke saath bhi aisa hota hai? *Pehno* toh problem, *na pehno* toh problem? *Comment* mein batao!', 16],
  ['c10', 'Phir maine socha… ise kisi aisi jagah bhejte hain jahan *koi sawaal* na ho.', 14],
  ['c11', 'Maine apna *shaadi wala lehenga* ek *app* pe *rent* ke liye *list* kar diya.', 14],
  ['c12', 'Ab wo *nayi dulhanon* ki shaadiyon mein jaata hai… jahan sab bas *tareef* karte hain.', 15],
  ['c13', 'Agle function mein Mausi ne phir poocha, "Lehenga *kahan* hai?"', 10],
  ['c14', 'Saas ji ne jawab diya, "Wo *kaam pe* gaya hai. Meri bahu ka lehenga *kamaata* hai!"', 16],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c17', 'Aur *saas* ko *bhejo.*', 4],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 146 of 175 words matched), voice female-sw-take1-tight.mp3.
const STARTS = [0.00, 2.60, 6.94, 11.03, 13.72, 17.12, 20.05, 22.50, 24.30, 28.80, 33.20, 36.82, 40.86, 43.88, 49.17, 51.43, 54.86];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.31, 1.1, 1.48, 1.78, 1.9],
  [2.6, 2.65, 3.04, 3.36, 3.48, 3.83, 4.28, 4.55, 4.83, 5.06, 5.54, 6.02, 6.42],
  [6.94, 7.08, 7.48, 7.8, 8.27, 8.32, 8.68, 8.8, 9.14, 9.59, 10.04, 10.22, 10.44],
  [11.03, 11.4, 11.64, 12.36, 12.52, 12.88, 13.0],
  [13.71, 14.12, 14.3, 14.74, 14.86, 15.06, 15.53, 16.02, 16.45],
  [17.11, 17.16, 17.62, 17.78, 17.9, 18.44, 18.82, 19.06, 19.2, 19.5],
  [20.05, 20.48, 20.6, 21.18, 21.52, 21.64, 21.94],
  [22.5, 22.55, 23.04, 23.48, 23.6, 23.77],
  [24.3, 24.62, 24.82, 24.92, 25.1, 25.34, 25.44, 25.75, 26.2, 26.54, 26.84, 27.1, 27.24, 27.5, 27.84, 28.22],
  [28.46, 28.8, 29.26, 29.62, 29.95, 30.5, 30.94, 31.16, 31.5, 31.64, 31.98, 32.14, 32.62, 32.78],
  [33.18, 33.48, 33.72, 34.04, 34.26, 34.58, 34.9, 35.2, 35.32, 35.68, 35.8, 35.98, 36.2, 36.3],
  [36.54, 37.02, 37.16, 37.56, 37.9, 38.02, 38.38, 38.52, 38.76, 38.86, 39.32, 39.58, 39.74, 40.16, 40.42],
  [40.86, 40.91, 41.44, 41.56, 41.84, 41.96, 42.2, 42.52, 43.2, 43.44],
  [43.88, 44.2, 44.36, 44.44, 44.74, 44.96, 45.28, 45.96, 46.12, 46.38, 46.79, 46.84, 47.13, 47.4, 47.9, 48.6],
  [48.8, 49.32, 49.44, 49.78, 50.28],
  [50.7, 51.43, 52.12, 52.34, 52.46, 52.7, 53.06, 53.52, 53.84, 54.06],
  [54.86, 54.91, 55.44, 55.56]];
const VOICE_END = 55.8, DURATION = 57.2;

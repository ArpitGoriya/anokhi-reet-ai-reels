// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Jitni der mein aapne ye *reel* kholi…', 7],
  ['c2', 'utni der mein *ek truck* bhar ke kapde *kachre* mein chale gaye.', 12],
  ['c3', 'Ye main nahi keh rahi.', 5],
  ['c4', '*United Nations* ke hisaab se,', 5],
  ['c5', 'duniya mein *har second* ek *garbage truck* jitne kapde…', 9],
  ['c6', 'ya toh *landfill* mein jaate hain, ya *jala* diye jaate hain.', 11],
  ['c7', 'Aur socho… shaadi ke kitne outfits *sirf ek baar* pehne jaate hain?', 12],
  ['c8', 'Phir *saalon almari* mein… aur *phir?*', 6],
  ['c9', 'Lekin agar wahi outfit *rent* pe jaaye,', 7],
  ['c10', 'toh wo ek nahi… *kai shaadiyon* mein pehna jaata hai.', 10],
  ['c11', 'Ek *app* pe aapke sheher ki *rental shops* ke outfits ek jagah milte hain.', 14],
  ['c12', '*Pasand* karo, aur *rent* pe lo.', 6],
  ['c13', 'Aur jo outfits almari mein *ek baar* pehen ke pade hain?', 11],
  ['c14', 'Unhe *rent pe do.*', 4],
  ['c15', '*Kachre* mein nahi… kisi ki *shaadi* mein jaayenge.', 8],
  ['c16', 'Aur aap *kamaoge.*', 3],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Ye reel *share* karo… aur comment karo *RENT.*', 8],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 116 of 143 words matched), voice female-ht-take1-tight.mp3.
const STARTS = [0.00, 2.62, 5.99, 7.10, 8.81, 12.07, 14.64, 18.32, 20.44, 22.59, 25.52, 29.17, 30.66, 33.23, 34.31, 36.42, 37.55, 39.51];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.72, 0.98, 1.18, 1.46, 1.6, 1.9],
  [2.66, 3.0, 3.22, 3.48, 3.76, 4.06, 4.28, 4.46, 4.74, 5.2, 5.32, 5.56],
  [6.03, 6.08, 6.36, 6.56, 6.78],
  [7.14, 7.66, 8.02, 8.14, 8.4],
  [8.92, 9.2, 9.34, 9.7, 10.12, 10.6, 11.06, 11.3, 11.6],
  [11.92, 12.28, 12.4, 12.8, 12.92, 13.18, 13.32, 13.44, 13.66, 13.88, 14.26],
  [14.56, 14.98, 15.38, 15.72, 15.84, 16.17, 16.61, 16.99, 17.17, 17.4, 17.64, 17.92],
  [18.36, 18.41, 18.96, 19.34, 19.68, 19.8],
  [20.02, 20.78, 20.92, 21.26, 21.66, 21.98, 22.06],
  [22.34, 22.46, 22.85, 23.24, 23.73, 23.78, 24.34, 24.44, 24.64, 24.9],
  [25.31, 25.8, 26.02, 26.18, 26.52, 26.82, 26.98, 27.34, 27.64, 27.72, 28.12, 28.34, 28.52, 28.64],
  [29.21, 29.52, 29.74, 29.86, 30.15, 30.33],
  [30.66, 30.71, 31.06, 31.46, 31.82, 32.0, 32.18, 32.3, 32.48, 32.62, 32.8],
  [32.92, 33.27, 33.77, 33.91],
  [34.35, 34.4, 34.78, 35.12, 35.34, 35.46, 35.78, 35.9],
  [36.46, 36.51, 36.86],
  [37.59, 37.64, 37.69, 38.1, 38.86],
  [39.22, 39.55, 39.92, 40.2, 40.4, 40.68, 41.0, 41.22]];
const VOICE_END = 41.6, DURATION = 43.1;

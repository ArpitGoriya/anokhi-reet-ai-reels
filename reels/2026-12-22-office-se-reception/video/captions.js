// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Shaam *chhe baje* office khatam… *aath baje* reception…', 8],
  ['c2', 'Aur mera outfit *ghar pe,* ek ghante door.', 8],
  ['c3', 'Ghar jao, tayyar ho, wapas aao? *Traffic* mein reception *khatam.*', 10],
  ['c4', 'Office mein jo pehna hai, usme? *Bilkul nahi.*', 8],
  ['c5', 'Disha boli, "*Ek app* dekh. *Venue ke paas* hi koi dukaan hogi."', 12],
  ['c6', 'Maine venue ke area mein dhoondha… ek *wine saree,* paas ki dukaan mein, *rent* pe.', 15],
  ['c7', 'Saade chhe baje *trial…* saat baje *ready.*', 7],
  ['c8', 'Aapke saath bhi kabhi *office se seedha shaadi* jaana pada? *Comment* mein batao!', 13],
  ['c9', 'Reception mein pahunchi… sab bole, "Tu toh *ghar se tayyar* hoke aayi lag rahi hai!"', 15],
  ['c10', 'Mummy ka phone aaya, "Ghar nahi aayi? Toh *tayyar kaise* hui?"', 11],
  ['c11', 'Maine bola, "Mummy, almari *ghar pe…* par dukaan *raaste mein.*"', 10],
  ['c12', 'Aur agle din maine apni "*emergency*" wali sarees bhi *list* kar deen… kisi aur ke kaam aayengi.', 17],
  ['c13', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c14', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c15', '*Office wale dost* ko tag karo.', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 124 of 156 words matched), voice female-or-take1-tight.mp3.
const STARTS = [0.00, 3.70, 6.57, 10.38, 12.97, 16.36, 20.71, 23.26, 26.75, 30.33, 33.47, 37.07, 41.38, 43.27, 46.55];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.62, 0.94, 1.22, 1.6, 2.26, 2.31, 2.8],
  [3.32, 3.7, 4.18, 4.54, 4.82, 5.34, 5.39, 5.96],
  [6.57, 6.88, 7.22, 7.8, 7.94, 8.4, 8.9, 9.24, 9.34, 9.76],
  [10.38, 10.72, 10.84, 10.94, 11.26, 11.38, 11.91, 12.36],
  [12.97, 13.32, 13.58, 13.89, 14.28, 14.52, 15.0, 15.12, 15.33, 15.5, 15.64, 15.94],
  [16.36, 16.41, 16.86, 17.0, 17.2, 17.34, 17.66, 17.99, 18.54, 18.84, 19.28, 19.4, 19.68, 19.9, 20.02],
  [20.71, 21.88, 22.36, 22.48, 22.62, 22.71, 22.8],
  [22.96, 23.54, 23.72, 23.86, 23.98, 24.31, 24.46, 24.7, 24.94, 25.19, 25.43, 26.08, 26.18],
  [26.44, 27.22, 27.38, 27.7, 27.82, 28.23, 28.5, 28.76, 29.02, 29.16, 29.5, 29.62, 29.74, 29.85, 30.0],
  [30.12, 30.82, 30.94, 31.18, 31.62, 31.8, 32.0, 32.14, 32.38, 32.72, 32.98],
  [33.14, 33.76, 33.98, 34.66, 35.08, 35.26, 35.66, 35.78, 36.18, 36.66],
  [36.9, 37.26, 37.6, 37.92, 38.16, 38.38, 38.94, 39.14, 39.48, 39.58, 39.8, 39.92, 40.24, 40.48, 40.66, 40.78, 41.02],
  [41.42, 41.6, 41.72, 42.3, 42.35],
  [42.72, 43.29, 43.78, 44.04, 44.46, 44.72, 44.84, 45.32, 45.37, 45.64, 46.0],
  [46.48, 46.84, 47.04, 47.3, 47.4, 47.68]];
const VOICE_END = 47.9, DURATION = 49.4;

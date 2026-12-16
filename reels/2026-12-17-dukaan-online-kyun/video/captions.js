// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Agar aapki *rental dukaan* hai, toh ye baat sunna *bahut zaroori* hai.', 12],
  ['c2', 'Aaj ka customer pehle *dukaan nahi* jaata.', 7],
  ['c3', 'Pehle *phone* pe dhoondhta hai: *outfit, size, rent.*', 8],
  ['c4', 'Aur jo dukaan phone pe *dikhti* hai… *wahin* jaata hai.', 10],
  ['c5', 'Matlab aapki dukaan mein *maal achha* hai, par agar aap *online nahi* ho…', 13],
  ['c6', 'Toh customer aap tak *pahunch hi nahi* paata.', 8],
  ['c7', 'Ek *app* pe apni dukaan *list* karo.', 7],
  ['c8', 'Customer *ghar baithe* aapke outfits, size aur rent dekhta hai…', 10],
  ['c9', '*Appointment* book karta hai…', 4],
  ['c10', 'Aur *trial* ke liye *seedha aapki dukaan* aata hai.', 9],
  ['c11', 'Aur shuru karna *aasaan* hai: bas *WhatsApp* pe photos bhejo… aur *dukaan online.*', 13],
  ['c12', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c13', 'Apni dukaan *online* laani hai? Comment karo *SHOP.*', 8],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 58 of 114 words matched), voice male-dk-take1-tight.mp3.
const STARTS = [0.00, 3.89, 5.82, 9.16, 11.85, 15.05, 17.03, 18.77, 22.12, 23.25, 25.36, 28.94, 31.01];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.32, 0.72, 1.1, 1.44, 1.76, 1.86, 2.1, 2.28, 2.56, 2.68, 3.1],
  [3.35, 3.69, 4.05, 4.58, 4.92, 5.16, 5.28],
  [5.52, 5.86, 6.44, 6.56, 6.86, 7.22, 7.9, 8.52],
  [8.86, 9.19, 9.56, 9.9, 10.22, 10.34, 10.58, 10.96, 11.18, 11.5],
  [11.62, 12.18, 12.48, 12.72, 12.88, 13.16, 13.4, 13.75, 13.8, 14.08, 14.22, 14.6, 14.72],
  [14.98, 15.16, 15.52, 15.64, 15.75, 15.96, 16.07, 16.25],
  [16.78, 17.28, 17.56, 17.66, 17.86, 17.98, 18.29],
  [18.81, 19.47, 19.67, 19.97, 20.28, 20.75, 21.06, 21.3, 21.52, 21.78],
  [22.16, 29.3, 33.16, 33.21],
  [33.28, 33.33, 33.38, 33.43, 33.48, 33.53, 33.58, 33.63, 33.68],
  [33.73, 33.78, 33.83, 33.88, 33.93, 33.98, 34.03, 34.08, 34.13, 34.18, 34.23, 34.28, 34.33],
  [34.38, 34.43, 34.48, 34.53, 34.58],
  [34.63, 34.68, 34.73, 34.78, 34.83, 34.88, 34.93, 34.98]];
const VOICE_END = 33.3, DURATION = 35.2;

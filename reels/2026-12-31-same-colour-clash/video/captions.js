// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Shaadi se *ek din pehle…* dulhe ki *behen* ki story dekhi.', 11],
  ['c2', 'Usne bhi wahi *maroon* lehenga liya tha. Bilkul *same colour!*', 10],
  ['c3', 'Photos mein dono ek saath… "Ye *kaun* hai, wo *kaun* hai?"', 11],
  ['c4', 'Aur wo *dulhe ki behen* hai… toh *har photo* mein hogi hi.', 12],
  ['c5', 'Aapke saath kabhi kisi shaadi mein "*same colour*" wala scene hua hai? *Comment* mein batao!', 15],
  ['c6', 'Raat ko hi ek *app* khola… ek *royal blue* lehenga *rent* pe mil gaya.', 14],
  ['c7', 'Shaadi ki subah *trial…* ekdam *fit.*', 6],
  ['c8', 'Shaadi mein dono saath khade hue… *maroon* aur *blue.*', 9],
  ['c9', 'Photos mein ekdam *mast combination.*', 5],
  ['c10', 'Tanya khud boli, "Tera lehenga toh *mujhse bhi sundar* hai!"', 10],
  ['c11', 'Shaadi ke baad maine apna *maroon* lehenga usi app pe *rent* ke liye daal diya.', 15],
  ['c12', 'Tanya boli, "Mera *maroon* bhi daal dena… mere paas aise *paanch* pade hain."', 13],
  ['c13', 'Aur Mummy boli, "Dekha? Colour *clash* se rishta *match* ho gaya!"', 11],
  ['c14', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c15', 'Outfit chahiye ya apna *rent* pe dena hai?', 8],
  ['c16', 'Comment karo *RENT.*', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 140 of 158 words matched), voice female-sc-take1-tight.mp3.
const STARTS = [0.00, 4.04, 7.46, 10.54, 13.45, 17.38, 21.27, 23.76, 26.63, 28.84, 31.95, 35.39, 39.05, 42.67, 44.57, 46.59];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.26, 0.7, 0.92, 1.2, 1.3, 1.8, 2.48, 2.66, 2.9, 3.04, 3.36],
  [3.68, 4.04, 4.5, 4.7, 4.94, 5.3, 5.42, 5.87, 6.46, 6.8],
  [7.46, 7.78, 7.9, 8.18, 8.42, 8.74, 9.22, 9.46, 9.66, 9.8, 10.08],
  [10.54, 10.59, 10.64, 11.08, 11.2, 11.52, 11.94, 12.04, 12.26, 12.54, 12.66, 12.98],
  [13.45, 13.78, 13.98, 14.18, 14.4, 14.66, 14.88, 15.08, 15.3, 15.42, 15.69, 15.87, 16.01, 16.72, 16.82],
  [17.06, 17.7, 17.86, 18.0, 18.2, 18.4, 18.72, 19.16, 19.6, 19.88, 20.2, 20.5, 20.62, 20.8],
  [20.96, 21.58, 21.7, 22.11, 22.6, 23.01],
  [23.42, 24.1, 24.24, 24.46, 24.74, 24.98, 25.22, 25.82, 25.94],
  [26.24, 26.98, 27.22, 27.52, 27.82],
  [28.84, 29.18, 29.4, 29.72, 30.04, 30.6, 30.72, 31.08, 31.22, 31.52],
  [31.62, 32.28, 32.44, 32.62, 32.82, 33.02, 33.26, 33.58, 33.94, 34.14, 34.24, 34.48, 34.62, 34.74, 34.9],
  [35.06, 35.7, 35.92, 36.48, 36.72, 36.8, 37.04, 37.26, 37.62, 37.74, 37.95, 38.21, 38.46],
  [38.72, 39.16, 39.46, 39.78, 40.68, 40.73, 41.2, 41.36, 41.78, 42.02, 42.16],
  [42.32, 42.78, 42.94, 43.5, 44.02],
  [44.57, 44.92, 45.2, 45.34, 45.6, 45.82, 45.94, 46.22],
  [46.59, 46.92, 47.12]];
const VOICE_END = 47.6, DURATION = 49.4;

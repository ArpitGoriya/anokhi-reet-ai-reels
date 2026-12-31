// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Didi ki shaadi* se *ek din pehle…* dulhe ki *behen* ki story dekhi.', 13],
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

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 133 of 160 words matched), voice female-sc-take2-tight.mp3.
const STARTS = [0, 4.38, 8.16, 11.27, 14.03, 18.17, 21.83, 24.3, 27.41, 29.74, 32.8, 36.48, 40.36, 43.87, 45.75, 47.89];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.68, 0.86, 1.18, 1.44, 1.76, 1.9, 2.62, 3.02, 3.14, 3.34, 3.48, 3.76],
  [4.38, 5.0, 5.16, 5.52, 5.8, 6.14, 6.31, 6.45, 7.21, 7.54],
  [8.16, 8.77, 8.88, 9.14, 9.3, 9.5, 9.88, 10.16, 10.48, 10.63, 10.86],
  [11.27, 11.65, 11.75, 12.06, 12.13, 12.33, 12.6, 12.7, 12.94, 13.17, 13.37, 13.6],
  [14.03, 14.34, 14.55, 14.75, 14.95, 15.23, 15.62, 15.92, 16.16, 16.39, 16.59, 16.81, 17.25, 17.3, 17.64],
  [18.17, 18.7, 18.83, 18.94, 19.07, 19.22, 19.73, 19.77, 20.29, 20.49, 20.83, 21.1, 21.21, 21.36],
  [21.83, 22.37, 22.49, 22.6, 23.23, 23.75],
  [24.3, 24.76, 24.95, 25.26, 25.52, 25.73, 26.19, 26.62, 26.74],
  [27.41, 27.8, 28.04, 28.32, 28.61],
  [29.74, 30.06, 30.31, 30.61, 30.96, 31.51, 31.63, 31.97, 32.1, 32.42],
  [32.8, 33.42, 33.55, 33.75, 34.03, 34.23, 34.46, 34.81, 34.92, 35.11, 35.27, 35.51, 35.66, 35.86, 36.02],
  [36.48, 37.07, 37.48, 37.52, 37.94, 38.03, 38.26, 38.64, 38.69, 39.09, 39.27, 39.68, 39.92],
  [40.36, 40.82, 41.09, 41.33, 41.43, 41.8, 42.4, 42.56, 42.94, 43.25, 43.42],
  [43.87, 44.16, 44.28, 44.54, 44.8],
  [45.75, 46.19, 46.58, 46.79, 47.11, 47.3, 47.38, 47.58],
  [47.89, 48.22, 48.48]];
const VOICE_END = 48.9, DURATION = 50.7;

// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Pehli *naukri…* pehli *salary* abhi aayi nahi…', 7],
  ['c2', 'Aur pehla *shaadi ka invite* aa gaya. Office ki Shreya ki shaadi.', 12],
  ['c3', 'Account mein? *₹847.*', 6],
  ['c4', 'Naya outfit? *Sapne mein.*', 4],
  ['c5', 'Mummy ne video call pe bola, "*Purana wala* pehen le, koi nahi dekhega."', 13],
  ['c6', 'Par office ki *pehli shaadi…* *sab* dekhenge.', 7],
  ['c7', 'Pooja boli, "*Ek app* pe dekh. Rent pe *budget* mein milega."', 11],
  ['c8', 'Maine ek *peach sharara* set dhoondha… mere *budget* mein.', 9],
  ['c9', 'Aapki *pehli salary* se pehle kya *struggle* tha? *Comment* mein batao!', 11],
  ['c10', 'Shaadi mein seniors bole, "Isha, nayi ho, par *style* mein toh *senior* ho!"', 13],
  ['c11', 'Shreya boli, "Tu mere photos mein *sabse sundar* aayi hai."', 10],
  ['c12', 'Aur *pehli salary* aayi… maine pehle *almari* kholi.', 8],
  ['c13', 'College ka *farewell* outfit, ek baar pehna… wo bhi *rent* ke liye list kar diya.', 15],
  ['c14', 'Ab *salary* bhi aati hai… aur almari se *bonus* bhi.', 10],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c17', 'Aur *fresher dost* ko tag karo.', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 128 of 158 words matched), voice female-pn-take1-tight.mp3.
const STARTS = [0.00, 3.54, 7.14, 9.90, 12.06, 15.60, 18.75, 21.78, 24.57, 28.08, 32.59, 35.80, 38.77, 43.07, 46.10, 48.18, 51.38];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.31, 0.69, 1.13, 1.61, 2.37, 2.68, 2.8],
  [3.22, 3.72, 4.24, 4.62, 4.78, 5.06, 5.34, 5.72, 5.77, 6.18, 6.56, 6.68],
  [7.14, 7.55, 8.09, 8.45, 8.8, 9.3],
  [9.9, 10.3, 10.85, 11.5],
  [12.3, 12.38, 12.52, 12.72, 12.88, 13.0, 13.22, 13.8, 14.0, 14.24, 14.46, 14.74, 14.86],
  [15.28, 15.61, 16.18, 16.34, 16.76, 17.14, 17.84],
  [18.56, 18.96, 19.49, 19.54, 19.88, 20.0, 20.5, 20.72, 20.86, 21.16, 21.32],
  [21.6, 22.08, 22.2, 22.52, 22.88, 23.02, 23.38, 23.78, 24.12],
  [24.56, 24.9, 25.26, 25.6, 25.78, 26.0, 26.34, 26.68, 27.17, 27.22, 27.58],
  [28.2, 28.56, 28.7, 29.04, 29.67, 30.06, 30.74, 31.04, 31.14, 31.54, 31.66, 31.8, 32.14],
  [32.34, 33.1, 33.56, 33.61, 33.9, 34.28, 34.4, 34.67, 35.0, 35.17],
  [35.4, 35.8, 36.42, 36.8, 37.25, 37.3, 37.74, 38.24],
  [38.76, 39.3, 39.46, 39.82, 40.44, 40.49, 40.88, 41.44, 41.49, 41.88, 42.12, 42.24, 42.39, 42.58, 42.7],
  [42.94, 43.4, 43.8, 43.94, 44.18, 44.51, 44.56, 45.06, 45.22, 45.6],
  [45.8, 46.1, 46.15, 46.64, 47.42],
  [47.79, 48.3, 48.73, 48.97, 49.34, 49.56, 49.68, 49.94, 50.34, 50.39, 50.82],
  [51.22, 51.66, 51.92, 52.28, 52.36, 52.66]];
const VOICE_END = 52.85, DURATION = 54.4;

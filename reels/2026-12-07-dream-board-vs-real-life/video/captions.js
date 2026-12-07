// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Ek app pe ek *bahut mehenga* lehenga save kiya tha…', 10],
  ['c2', 'aur shaadi mein *wahi look* pehna!', 6],
  ['c3', 'Cousin ki shaadi aane wali thi,', 6],
  ['c4', 'aur mera *dream board* ready tha.', 6],
  ['c5', 'Ek se ek *mehenge*…', 4],
  ['c6', 'sab *sapne* jaise.', 3],
  ['c7', 'Socha,', 1],
  ['c8', '*sapne sapne* hi rehte hain.', 5],
  ['c9', 'Phir maine *Anokhi Reet* khola.', 5],
  ['c10', 'Wahi *colour*, wahi *style*…', 4],
  ['c11', '*rent* pe mil gaya.', 4],
  ['c12', '*Appointment* book kiya,', 3],
  ['c13', '*trial* liya…', 2],
  ['c14', 'bilkul *board jaisa*.', 3],
  ['c15', 'Aapke board pe bhi koi *dream look* saved hai?', 9],
  ['c16', '*Comment* mein batao!', 3],
  ['c17', 'Shaadi mein *Nidhi* ne dekha aur boli,', 7],
  ['c18', '"Ye toh tere *board wala look* hai na?!"', 8],
  ['c19', '*Board* pe bhi…', 3],
  ['c20', 'aur *real life* mein bhi.', 5],
  ['c21', 'Aapko bhi apne *dream board* ka look chahiye?', 8],
  ['c22', 'Comment karo *LOOK*.', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 100 of 108 words matched), voice female-board-take1.mp3.
const STARTS = [0.22, 3.13, 4.98, 6.35, 8.23, 9.75, 10.94, 11.43, 12.99, 15.01, 16.63, 17.65, 18.90, 19.88, 21.44, 23.33, 24.35, 26.06, 27.85, 28.69, 30.00, 31.80];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.22, 0.66, 0.98, 1.16, 1.3, 1.7, 2.18, 2.46, 2.66, 2.8],
  [3.13, 3.18, 3.56, 3.74, 4.02, 4.18],
  [4.98, 5.52, 5.64, 5.84, 6.0, 6.2],
  [6.35, 6.63, 6.89, 7.23, 7.47, 7.89],
  [8.23, 8.58, 9.07, 9.31],
  [9.75, 10.11, 10.53],
  [10.94],
  [11.43, 11.91, 12.21, 12.33, 12.55],
  [12.99, 13.49, 13.89, 14.39, 14.57],
  [15.01, 15.55, 16.01, 16.29],
  [16.63, 17.11, 17.25, 17.41],
  [17.65, 18.11, 18.41],
  [18.9, 19.28],
  [19.88, 20.42, 20.66],
  [21.44, 21.94, 22.1, 22.22, 22.32, 22.48, 22.76, 22.9, 23.18],
  [23.33, 23.63, 23.73],
  [24.35, 24.83, 24.95, 25.21, 25.35, 25.61, 25.75],
  [26.06, 26.2, 26.32, 26.48, 26.78, 27.0, 27.2, 27.32],
  [27.85, 28.41, 28.54],
  [28.69, 28.81, 29.09, 29.37, 29.6],
  [30.0, 30.56, 30.66, 30.78, 31.02, 31.26, 31.38, 31.56],
  [31.8, 31.85, 32.3]];
const VOICE_END = 32.68, DURATION = 34.16;

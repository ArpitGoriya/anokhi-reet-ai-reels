// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Roka* mein ladki ke Papa ne mujhe *upar se neeche* tak dekha…', 12],
  ['c2', 'Aur bole, "Sherwani dekho… *khandani* lagta hai."', 7],
  ['c3', 'Par *sach* kuch aur tha… *end tak* dekho.', 8],
  ['c4', 'Roka se *ek raat pehle…* almari mein bas ek *purana blazer.*', 11],
  ['c5', '*Parth* bola, "Bhai, isme jayega? Rishta *toot* jayega."', 8],
  ['c6', 'Naya khareedna? *Ek raat* mein? Na *time,* na *budget.*', 9],
  ['c7', 'Parth ne ek *app* khola… aur ek *royal navy sherwani* *rent* pe mil gayi.', 14],
  ['c8', 'Subah *trial…* ekdam *fit.*', 4],
  ['c9', 'Roka mein sab theek chala. *Rishta pakka.*', 7],
  ['c10', 'Ladko, aapne kabhi kisi *important din* ke liye outfit *rent* kiya hai? *Comment* mein batao!', 15],
  ['c11', 'Phir maine *himmat* karke Rameshbhai ko *sach* bataya…', 8],
  ['c12', '"Uncle… sherwani *rent pe* hai."', 5],
  ['c13', 'Sab *chup.*', 2],
  ['c14', 'Phir Uncle *hase,* gale lagaya, aur bole,', 7],
  ['c15', '"*Smart* ladka hai… faltu kharcha nahi karta. Rishta *aur pakka!*"', 10],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Aapko bhi *important din* ke liye look chahiye? Comment karo *LOOK.*', 11],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 71 of 143 words matched), voice male-rs-take1-tight.mp3.
const STARTS = [0.00, 3.72, 6.65, 8.95, 12.26, 15.27, 18.47, 22.24, 24.27, 26.80, 30.96, 33.30, 35.16, 36.02, 38.27, 41.78, 43.64];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.48, 0.84, 1.36, 1.48, 1.74, 1.86, 2.1, 2.58, 2.72, 2.84, 2.98],
  [3.36, 3.72, 4.04, 4.9, 5.36, 5.98, 6.24],
  [6.34, 6.65, 7.06, 7.18, 7.35, 7.53, 8.0, 8.05],
  [8.94, 9.28, 9.46, 9.7, 9.84, 10.47, 10.8, 10.92, 11.12, 11.2, 11.62],
  [11.92, 12.26, 12.31, 12.97, 13.48, 14.09, 14.42, 14.58],
  [15.26, 15.58, 16.31, 16.36, 16.68, 17.19, 17.24, 17.74, 17.88],
  [18.14, 18.47, 18.9, 19.1, 19.32, 19.58, 19.88, 19.93, 20.6, 20.94, 21.26, 21.54, 21.64, 21.76],
  [22.24, 22.64, 23.19, 23.63],
  [23.92, 24.62, 24.82, 25.02, 25.24, 25.72, 25.77],
  [28.94, 31.83, 34.37, 36.57, 39.27, 44.34, 44.48, 44.58, 44.7, 44.75, 44.8, 44.85, 44.9, 44.95, 45.0],
  [45.05, 45.1, 45.15, 45.2, 45.25, 45.3, 45.35, 45.4],
  [45.45, 45.5, 45.55, 45.6, 45.65],
  [45.7, 45.75],
  [45.8, 45.85, 45.9, 45.95, 46.0, 46.05, 46.1],
  [46.15, 46.2, 46.25, 46.3, 46.35, 46.4, 46.45, 46.5, 46.55, 46.6],
  [46.65, 46.7, 46.75, 46.8, 46.85],
  [46.9, 46.95, 47.0, 47.05, 47.1, 47.15, 47.2, 47.25, 47.3, 47.35, 47.4]];
const VOICE_END = 46.3, DURATION = 47.7;

// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Raat ko phone ne ek *"Memories"* dikhayi…', 7],
  ['c2', '"*Teen saal* pehle aaj."', 4],
  ['c3', 'Main shaadi mein… *magenta* lehenge mein.', 6],
  ['c4', 'Phir agli memory… "*Do saal* pehle aaj."', 7],
  ['c5', 'Phir se shaadi… phir se *wahi* magenta lehenga.', 8],
  ['c6', 'Aur *pichle saal?* Haan… *wahi.*', 5],
  ['c7', '*Teen saal…* teen shaadiyan… *ek hi* lehenga.', 7],
  ['c8', 'Aur family group mein *Mausi* ka comment yaad aa gaya:', 10],
  ['c9', '"Ye wala *phir se?*"', 4],
  ['c10', 'Is saal bhi *cousin ki shaadi* aa rahi thi…', 9],
  ['c11', 'Aur main phir *wahi lehenga* nikaalne wali thi.', 8],
  ['c12', '*Pihu* ne phone chheena, "Bas!', 5],
  ['c13', 'Is saal ek *app* se kuch *naya rent* kar."', 9],
  ['c14', 'Maine ek *emerald-gold* lehenga dhoondha… *trial* liya…', 7],
  ['c15', 'ekdum *naya look.*', 3],
  ['c16', 'Aapke phone ki *memories* mein bhi koi outfit *baar baar* dikhta hai?', 12],
  ['c17', '*Comment* mein batao!', 3],
  ['c18', 'Shaadi mein *Mausi* ne dekha… aur boli,', 7],
  ['c19', '"Arre! Is baar toh *kuch alag!*"', 6],
  ['c20', 'Aur *agle saal* ki memory? Ab kuch *naya* dikhayegi.', 9],
  ['c21', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c22', 'Aapko bhi *naya lehenga* chahiye? Comment karo *LEHENGA.*', 8],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 62 of 149 words matched), voice female-pm-take1-tight.mp3.
const STARTS = [0.00, 3.04, 4.88, 7.42, 10.09, 12.74, 15.26, 18.19, 20.81, 22.38, 24.36, 26.61, 28.75, 31.25, 34.95, 35.94, 38.85, 39.89, 42.68, 44.00, 47.14, 49.34];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.29, 0.62, 0.74, 1.15, 1.38, 1.6, 2.21],
  [2.62, 3.08, 3.13, 4.27],
  [5.36, 6.11, 7.02, 7.46, 7.82, 8.1],
  [8.53, 8.58, 9.08, 9.49, 9.69, 10.13, 10.58],
  [10.83, 11.08, 11.27, 11.57, 11.82, 12.01, 12.26, 13.07],
  [13.75, 13.8, 14.33, 14.95, 15.36],
  [15.66, 15.91, 16.16, 16.41, 16.88, 17.07, 17.26],
  [17.68, 17.87, 18.57, 18.93, 19.18, 19.48, 19.68, 20.15, 20.39, 20.85],
  [20.9, 21.32, 21.63, 22.12],
  [22.17, 22.56, 22.81, 23.0, 23.41, 23.61, 23.91, 24.05, 24.3],
  [24.49, 24.68, 24.93, 25.18, 25.43, 25.79, 26.25, 26.65],
  [27.16, 27.46, 27.65, 28.16, 28.57],
  [28.77, 28.96, 29.21, 29.4, 29.65, 29.84, 30.09, 30.34, 30.64],
  [31.1, 31.58, 31.7, 32.3, 33.0, 33.68, 34.1],
  [34.22, 34.95, 35.34],
  [35.94, 36.48, 36.66, 36.78, 37.14, 37.3, 37.35, 37.52, 37.78, 38.06, 38.2, 38.5],
  [38.89, 38.94, 39.32],
  [39.89, 40.44, 40.62, 40.92, 41.08, 41.36, 41.52],
  [42.18, 42.38, 42.9, 43.1, 43.2, 43.36],
  [43.68, 44.38, 44.72, 44.92, 45.06, 45.38, 45.7, 46.06, 46.48],
  [46.94, 47.46, 47.6, 47.94, 48.76],
  [49.38, 49.43, 49.76, 49.96, 50.2, 50.8, 51.12, 51.32]];
const VOICE_END = 52.0, DURATION = 53.4;

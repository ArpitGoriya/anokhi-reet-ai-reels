// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Office party pe maine *sabse kam* kharch kiya… aur *Best Dressed* ka prize jeet liya.', 15],
  ['c2', '*Kaise?* End tak dekho.', 4],
  ['c3', 'Office ka mail aaya: "*Year-end party*… Dress code: *Ethnic*… Best Dressed ko *prize!*"', 13],
  ['c4', 'Poore office mein *shopping* shuru.', 5],
  ['c5', '*Shweta* ne ek *mehenga* naya outfit le liya.', 8],
  ['c6', 'Maine socha… ek party ke liye *itna?* *Nahi.*', 8],
  ['c7', 'Maine ek *app* pe *teal Indo-western* rent kiya.', 8],
  ['c8', 'Party mein *entry* li… sab *dekhte* reh gaye.', 8],
  ['c9', 'Aapke office mein bhi aisi *party* hoti hai? *Comment* mein batao!', 11],
  ['c10', '*Mehta sir* ne mic uthaya… "And the *Best Dressed* award goes to…"', 12],
  ['c11', '"*Riya!*"', 1],
  ['c12', 'Shweta ne poocha, "*Kahan* se liya?"', 6],
  ['c13', 'Maine bola, "*Rent pe.*"', 4],
  ['c14', 'Kharcha *thoda sa…* prize *poora…* aur outfit bhi *wapas.*', 9],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Aapko bhi party ke liye *outfit* chahiye? Comment karo *OUTFIT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 69 of 127 words matched), voice female-op-take1-tight.mp3.
const STARTS = [0.00, 4.99, 6.69, 11.70, 13.45, 15.93, 19.31, 22.40, 25.18, 27.88, 31.92, 32.91, 34.64, 36.14, 39.65, 41.68];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.29, 0.6, 0.9, 1.04, 1.36, 1.82, 2.12, 2.44, 2.7, 3.18, 3.5, 3.84, 3.94, 4.22, 4.4],
  [4.64, 5.59, 5.64, 6.06],
  [6.43, 6.98, 7.12, 7.38, 7.86, 8.26, 8.56, 9.1, 9.58, 10.1, 10.6, 10.9, 11.0],
  [11.34, 12.02, 12.4, 12.52, 13.06],
  [13.43, 13.86, 14.06, 14.18, 14.68, 15.0, 15.32, 15.48],
  [15.68, 16.32, 16.95, 17.0, 17.56, 17.7, 17.88, 18.32],
  [19.22, 19.64, 19.88, 20.14, 20.26, 20.65, 21.43, 21.7],
  [22.01, 22.4, 22.86, 23.28, 23.46, 23.98, 24.1, 24.4],
  [24.78, 25.18, 25.72, 25.82, 25.96, 26.04, 26.32, 26.52, 26.64, 27.65, 28.19],
  [28.85, 29.97, 30.51, 30.93, 31.47, 32.53, 33.07, 33.61, 34.26, 35.63, 36.73, 37.37],
  [38.08],
  [38.74, 39.63, 40.05, 40.99, 41.98, 42.4],
  [42.52, 42.57, 42.62, 42.67],
  [42.72, 42.77, 42.82, 42.87, 42.92, 42.97, 43.02, 43.07, 43.12],
  [43.17, 43.22, 43.27, 43.32, 43.37],
  [43.42, 43.47, 43.52, 43.57, 43.62, 43.67, 43.72, 43.77, 43.82, 43.87]];
const VOICE_END = 44.4, DURATION = 45.9;

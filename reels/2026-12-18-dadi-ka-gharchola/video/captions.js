// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Dadi ne apni shaadi ki *purani photo* dikhayi…', 8],
  ['c2', '"Meri aankhein tujhe *isme dekhna* chahti hain."', 7],
  ['c3', 'Photo mein Dadi… *laal-safed gharchole* mein.', 6],
  ['c4', 'Cousin ki shaadi aa rahi thi… aur Dadi ka *ek hi sapna.*', 12],
  ['c5', 'Dadi ka gharchola? *Bahut purana…* phat gaya tha, *rang ud* gaya tha.', 12],
  ['c6', '*Naya* gharchola? Ek function ke liye *bahut mehenga.*', 8],
  ['c7', 'Phir maine ek *app* pe dhoondha…', 6],
  ['c8', 'Aur *bilkul waisa hi* laal-safed gharchola *rent* pe mil gaya.', 10],
  ['c9', 'Trial liya… aur aaine mein dekha… laga jaise *photo zinda* ho gayi.', 12],
  ['c10', 'Aapki *Dadi ya Nani* ka koi sapna hai aapke liye? *Comment* mein batao!', 13],
  ['c11', '*Shaadi ke din* main Dadi ke paas gayi…', 8],
  ['c12', 'Dadi ki *aankhein bhar* aayi… haath *sar pe* rakha.', 9],
  ['c13', 'Sabko bulaake bolin, "Dekho… bilkul meri *jawani jaisi.*"', 8],
  ['c14', 'Aur *Dadaji* peeche se bole, "Tum isse *zyada sundar* thi."', 10],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Aapko bhi *traditional outfit* chahiye? Comment karo *OUTFIT.*', 8],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 101 of 142 words matched), voice female-dg-take2-tight.mp3.
const STARTS = [0.00, 2.43, 4.67, 7.16, 10.17, 14.08, 17.50, 19.25, 22.68, 26.46, 29.87, 31.75, 34.31, 38.06, 41.63, 43.58];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.05, 0.48, 0.72, 1.02, 1.18, 1.56, 1.82],
  [2.12, 2.45, 2.77, 3.03, 3.35, 3.66, 3.98],
  [4.24, 4.67, 5.04, 5.16, 5.94, 6.35],
  [6.65, 7.2, 7.54, 7.84, 8.04, 8.12, 8.26, 8.68, 8.96, 9.18, 9.42, 9.52],
  [9.88, 10.21, 10.62, 11.06, 11.76, 12.36, 12.48, 12.7, 12.82, 13.06, 13.3, 13.54],
  [14.12, 14.17, 14.86, 15.22, 15.7, 15.84, 15.98, 16.4],
  [17.54, 17.59, 17.98, 18.1, 18.36, 18.57],
  [19.29, 19.34, 19.86, 20.18, 20.3, 20.9, 21.37, 21.72, 21.82, 21.96],
  [22.64, 23.0, 23.26, 23.58, 23.84, 23.94, 24.16, 24.66, 24.92, 25.2, 25.52, 25.68],
  [25.76, 26.8, 27.12, 27.2, 27.48, 27.64, 27.76, 28.16, 28.28, 28.46, 28.62, 28.94, 29.3],
  [29.91, 29.96, 30.38, 30.46, 30.72, 30.98, 31.1, 31.3],
  [31.79, 31.84, 32.2, 32.5, 32.66, 33.19, 33.24, 33.56, 33.68],
  [33.97, 34.35, 35.01, 35.71, 36.44, 36.88, 37.08, 37.46],
  [37.76, 38.1, 38.63, 39.02, 39.16, 39.85, 39.9, 40.24, 40.84, 41.16],
  [41.67, 41.72, 41.98, 42.24, 43.04],
  [43.62, 43.67, 43.98, 44.36, 44.64, 45.28, 45.33, 45.66]];
const VOICE_END = 45.7, DURATION = 47.1;

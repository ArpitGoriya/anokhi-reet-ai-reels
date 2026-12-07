// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Is season *saat shaadiyan*…', 4],
  ['c2', 'aur ek bhi outfit *repeat nahi*!', 6],
  ['c3', 'Ye raha mera *Wedding Season Wrapped*.', 6],
  ['c4', 'Total shaadiyan attend ki: *saat*.', 5],
  ['c5', 'Alag-alag looks: *saat*.', 3],
  ['c6', 'Repeat: *zero*.', 2],
  ['c7', 'Sabse *favourite* look?', 3],
  ['c8', 'Sangeet wala *lavender lehenga*.', 4],
  ['c9', '*Compliments*?', 1],
  ['c10', 'Ginna hi *chhod diya*.', 4],
  ['c11', 'Agar ye sab *khareedti*…', 4],
  ['c12', 'toh budget ka *band baj* jaata.', 6],
  ['c13', '*Rent* pe?', 2],
  ['c14', 'Budget bhi *khush*, aur main bhi.', 6],
  ['c15', 'Aur almari mein *jagah*?', 4],
  ['c16', '*Poori ki poori* khaali.', 4],
  ['c17', 'Aapka is season ka *Wrapped* kaisa raha?', 7],
  ['c18', '*Comment* mein batao!', 3],
  ['c19', 'Saat shaadiyan, *saat looks*…', 4],
  ['c20', 'sab *Anokhi Reet* se.', 4],
  ['c21', 'Aapko bhi har shaadi mein *naya look* chahiye?', 8],
  ['c22', 'Comment karo *OUTFIT*.', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 61 of 93 words matched), voice female-wswrap-take1.mp3.
const STARTS = [0.26, 2.33, 4.38, 6.59, 8.63, 10.13, 11.53, 12.74, 14.48, 15.40, 16.43, 17.88, 19.55, 20.17, 21.80, 22.95, 24.40, 26.04, 26.99, 28.95, 30.06, 32.03];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.26, 0.38, 0.53, 0.62],
  [2.33, 2.4, 2.47, 2.54, 2.69, 2.83],
  [4.38, 4.45, 4.57, 4.98, 5.61, 6.17],
  [6.59, 7.13, 7.72, 8.24, 8.48],
  [8.63, 9.18, 9.67],
  [10.13, 10.69],
  [11.53, 12.11, 12.45],
  [12.74, 13.12, 13.36, 13.82],
  [14.48],
  [15.4, 16.0, 16.07, 16.28],
  [16.43, 16.71, 16.85, 16.97],
  [17.88, 17.98, 18.3, 18.42, 18.72, 18.98],
  [19.55, 19.86],
  [20.17, 20.75, 20.85, 21.07, 21.19, 21.41],
  [21.8, 21.85, 22.46, 22.6],
  [22.95, 23.26, 23.4, 23.62],
  [24.4, 24.97, 25.08, 25.29, 25.45, 25.64, 25.89],
  [26.04, 26.52, 26.64],
  [26.99, 27.69, 28.15, 28.57],
  [28.95, 29.29, 29.74, 29.91],
  [30.06, 30.58, 30.7, 30.8, 31.06, 31.2, 31.32, 31.57],
  [32.03, 32.49, 32.69]];
const VOICE_END = 33.03, DURATION = 34.61;

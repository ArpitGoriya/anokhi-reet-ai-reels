// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Har *saheli* ki shaadi… aur har baar naya *theme.*', 9],
  ['c2', '*Riya* ki shaadi mein *lilac.*', 5],
  ['c3', '*Sneha* ki mein *peach.*', 4],
  ['c4', '*Krupa* ki mein *mint.*', 4],
  ['c5', 'Aur *Isha* ki mein *peela.*', 5],
  ['c6', '*Chaar* shaadiyan… *chaar* theme… *chaar* naye outfits.', 7],
  ['c7', 'Ab almari kholti hoon… toh *indradhanush* dikhta hai.', 8],
  ['c8', 'Par *pehnungi kab?* Lilac phir *kab* chahiye hoga?', 8],
  ['c9', 'Phir maine socha… mere jaise aur bhi *bride squads* hain.', 10],
  ['c10', 'Unhe bhi *theme* ke liye outfits chahiye.', 7],
  ['c11', 'Toh maine *chaaron* ek *app* pe *rent* pe list kar diye.', 11],
  ['c12', 'Aur *bookings* aane lagi… *lilac* squad, *peach* squad, *mint* squad.', 10],
  ['c13', 'Aapne kitni saheliyon ki shaadi mein *theme outfit* pehna hai? Comment mein batao!', 13],
  ['c14', 'Ab meri *almari…*', 3],
  ['c15', 'Poore *sheher* ki *theme wardrobe* hai.', 6],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Apne outfits *rent* par dekar *kamana* hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 91 of 125 words matched), voice female-bm-take1-tight.mp3.
const STARTS = [0.00, 3.86, 5.61, 6.95, 8.12, 9.72, 13.36, 16.18, 19.15, 22.40, 24.17, 27.02, 31.52, 35.00, 36.57, 38.41, 40.54];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.28, 1.85, 4.58, 5.98, 8.18, 8.3, 8.36, 8.43, 8.51],
  [8.62, 8.71, 8.77, 8.86, 8.98],
  [9.03, 9.08, 9.13, 9.18],
  [9.23, 9.28, 9.33, 9.38],
  [9.43, 9.48, 9.53, 9.58, 9.63],
  [9.75, 10.08, 10.78, 11.14, 11.78, 12.1, 12.44],
  [13.21, 13.26, 13.92, 14.3, 14.6, 14.72, 15.3, 15.65],
  [16.01, 16.41, 16.88, 17.38, 17.86, 18.04, 18.16, 18.53],
  [19.19, 19.24, 19.7, 20.04, 20.68, 20.96, 21.3, 21.42, 21.68, 22.02],
  [22.44, 22.49, 22.76, 22.99, 23.12, 23.2, 23.56],
  [24.21, 24.26, 24.58, 25.06, 25.38, 25.68, 25.84, 26.14, 26.26, 26.5, 26.64],
  [26.8, 27.34, 27.76, 27.96, 28.48, 29.0, 29.52, 29.72, 30.34, 30.5],
  [30.88, 31.92, 32.2, 32.58, 32.66, 32.9, 33.04, 33.22, 33.46, 33.74, 34.11, 34.16, 34.5],
  [35.01, 35.46, 35.8],
  [36.52, 36.84, 37.18, 37.34, 37.68, 38.06],
  [38.6, 38.74, 38.86, 39.18, 40.02],
  [40.58, 40.63, 41.08, 41.4, 41.54, 41.76, 42.12, 42.56, 42.88, 43.1]];
const VOICE_END = 43.6, DURATION = 45.1;

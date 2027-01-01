// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Best friend Rohan ki shaadi mein pahuncha… aur stage pe *dulha meri sherwani* mein tha!', 15],
  ['c2', 'Aur use *pata bhi nahi* tha!', 6],
  ['c3', 'Do saal pehle, *bhai ki shaadi* mein ye sherwani li thi… bas *ek baar* pehni.', 15],
  ['c4', 'Phir Mummy ne bola, "*Rent* pe daal de."', 8],
  ['c5', 'Toh maine ek *app* pe *list* kar di.', 8],
  ['c6', 'Aur aaj… mere dost ka *sabse bada din…* *meri* sherwani mein!', 11],
  ['c7', 'Bhai log, kabhi dost ki shaadi mein aisa *shock* laga hai? *Comment* mein batao!', 14],
  ['c8', 'Main *stage* pe gaya. Rohan bola,', 6],
  ['c9', '"Bhai, *kaisi* lag rahi hai? *Online* rent pe li!"', 9],
  ['c10', 'Maine *kaan* mein bola, "Bhai… wo *meri* hai."', 8],
  ['c11', 'Rohan *ruk* gaya… phir zor se *hasa!*', 7],
  ['c12', '"Matlab meri *shaadi* mein bhi *tu hi* chhaa gaya?!"', 9],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Bhai log, *aap bhi* apne outfits *list* karo…', 8],
  ['c17', 'Plans *₹49* se shuru!', 5],
  ['c18', 'Comment karo *RENT.*', 3],
  ['c19', 'Aur ye reel apne *dost* ko *bhejo!*', 7],
];

const STARTS = [0, 5.15, 6.5, 10.53, 12.33, 13.95, 18.08, 21.71, 23.46, 25.89, 29.0, 31.49, 34.1, 36.11, 38.35, 40.06, 41.07];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.23, 0.46, 0.78, 1.01, 1.15, 1.38, 1.56, 2.37, 2.55, 2.92, 3.1, 3.52, 3.83, 4.31, 4.56],
  [5.15, 5.28, 5.45, 5.63, 5.76, 5.98],
  [6.5, 6.69, 6.95, 7.54, 7.71, 7.83, 8.04, 8.21, 8.34, 8.67, 8.8, 9.27, 9.44, 9.61, 9.84],
  [10.53, 10.68, 10.91, 11.02, 11.3, 11.53, 11.64, 11.8],
  [12.33, 12.45, 12.7, 12.83, 13.0, 13.12, 13.33, 13.45],
  [13.95, 14.18, 14.78, 15.06, 15.4, 15.57, 15.85, 16.13, 16.72, 17.0, 17.45],
  [18.08, 18.27, 18.52, 18.71, 19.0, 19.15, 19.39, 19.59, 19.78, 20.07, 20.27, 20.71, 20.99, 21.14],
  [21.71, 21.86, 22.09, 22.21, 22.65, 22.88],
  [23.46, 23.92, 24.1, 24.2, 24.34, 24.75, 25.03, 25.22, 25.34],
  [25.89, 26.21, 26.41, 26.62, 27.21, 27.87, 28.06, 28.37],
  [29.0, 29.29, 29.52, 30.17, 30.42, 30.73, 30.92],
  [31.49, 31.82, 32.09, 32.36, 32.58, 32.88, 32.98, 33.09, 33.2],
  [34.1, 34.26, 34.42, 34.95, 35.39],
  [36.11, 36.31, 36.78, 36.91, 37.03, 37.24, 37.58, 37.79],
  [38.35, 38.67, 38.98, 39.25, 39.4],
  [40.06, 40.4, 40.57],
  [41.07, 41.21, 41.34, 41.57, 41.8, 42.07, 42.21]];
const VOICE_END = 42.5, DURATION = 44.5;

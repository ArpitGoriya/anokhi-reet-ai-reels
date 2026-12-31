// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Naye saal* ka pehla din…', 5],
  ['c2', 'aur *Mummy* ki zindagi ki *pehli kamaai.*', 7],
  ['c3', 'Mummy ne hamesha *ghar sambhala.*', 5],
  ['c4', 'Kabhi *apne naam se* kuch nahi kamaya.', 7],
  ['c5', 'Unke trunk mein unki *shaadi ki saree* thi…', 8],
  ['c6', '*atthais saal* se.', 3],
  ['c7', 'Pichle mahine maine poocha, "Mummy, ise *rent* pe daal dein?"', 10],
  ['c8', 'Mummy hasi, "Itni *purani* saree kaun lega?"', 7],
  ['c9', 'Aapki *Mummy* ne kabhi apne liye kuch kamaya hai? *Comment* mein batao!', 12],
  ['c10', 'Maine ek *app* pe saree *list* kar di… *Mummy ke naam se.*', 12],
  ['c11', 'Aur aaj, naye saal ke *pehle din…* notification aaya. "*Booking confirmed!*"', 11],
  ['c12', 'Mummy der tak phone dekhti rahi… *kuch boli nahi.*', 9],
  ['c13', 'Phir dheere se boli, "*Atthais saal* mein pehli baar… ye kamaai *meri* hai."', 13],
  ['c14', 'Aur us shaam Mummy ne, pehli baar *apni kamaai* se… *Papa* ke liye *gift* liya.', 15],
  ['c15', 'Aur wo app? *Anokhi Reet.*', 5],
  ['c16', 'Apne ya Mummy ke outfits *rent* pe dene hain?', 9],
  ['c17', 'Comment karo *RENT.* Aur *Mummy* ko bhejo!', 7],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 115 of 145 words matched), voice female-mk-take1-final.mp3.
const STARTS = [0, 1.89, 4.12, 5.8, 7.73, 10.0, 11.24, 14.26, 17.22, 20.23, 23.1, 27.96, 32.16, 36.7, 40.8, 42.7, 44.81];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.35, 0.8, 1.0, 1.42],
  [1.89, 2.17, 2.54, 2.64, 2.97, 3.1, 3.2],
  [4.12, 4.49, 4.69, 5.05, 5.18],
  [5.8, 5.85, 6.12, 6.38, 6.58, 6.89, 7.12],
  [7.73, 8.04, 8.56, 8.71, 8.9, 9.2, 9.32, 9.56],
  [10.0, 10.53, 10.76],
  [11.24, 11.78, 12.02, 12.16, 12.71, 12.75, 13.27, 13.38, 13.53, 13.72],
  [14.26, 14.58, 15.42, 15.7, 16.01, 16.24, 16.54],
  [17.22, 17.7, 18.05, 18.2, 18.36, 18.56, 18.63, 18.79, 19.08, 19.39, 19.43, 19.72],
  [20.23, 20.55, 20.67, 20.89, 21.07, 21.37, 21.62, 21.76, 22.02, 22.36, 22.48, 22.66],
  [23.1, 23.15, 23.61, 24.19, 24.41, 24.6, 24.96, 25.46, 26.05, 26.53, 26.9],
  [27.96, 28.46, 28.66, 28.81, 28.98, 29.22, 29.54, 31.92, 32.01],
  [32.16, 32.66, 32.72, 32.79, 32.85, 33.16, 33.59, 33.88, 34.34, 35.03, 35.09, 35.67, 36.26],
  [36.7, 37.11, 37.35, 37.57, 37.87, 38.3, 38.34, 38.76, 38.95, 39.23, 39.65, 39.7, 40.01, 40.1, 40.36],
  [40.8, 40.85, 40.9, 41.41, 42.23],
  [42.7, 43.11, 43.23, 43.48, 43.6, 43.97, 44.21, 44.29, 44.52],
  [44.81, 45.13, 45.33, 45.76, 46.07, 46.4, 46.52]];
const VOICE_END = 46.8, DURATION = 48.8;

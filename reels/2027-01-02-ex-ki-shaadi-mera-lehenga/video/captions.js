// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Riddhi ne mujhe mere *ex ki shaadi* ki *story* dikhayi!', 10],
  ['c2', 'Main dekhna *nahi* chahti thi… par *dekh liya!*', 8],
  ['c3', 'Aur phir… *dulhan ki behen* pe nazar padi!', 8],
  ['c4', 'Riddhi boli, "Kavya… ye *lehenga…* kahin *dekha* hai."', 8],
  ['c5', '*Mint green,* silver work, wahi *scallop border…* ye toh *mera* lehenga tha!', 12],
  ['c6', 'Aapko ex ki shaadi ki story *kisne* dikhayi thi? Comment karo… *naam mat likhna!*', 14],
  ['c7', 'Maine *app* khola… *booking* thi, Vadodara, sangeet, *chaudah* tareekh!', 9],
  ['c8', 'Riddhi boli, "Matlab… tere ex ki shaadi mein, *tere lehenge* ne *perform* kiya!"', 13],
  ['c9', 'Aur haan… *rent* bhi aaya! Kuch cheezein *wapas* aati hain… *rent ke saath!*', 13],
  ['c10', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c11', 'Aap bhi apne *outfits* list karo…', 6],
  ['c12', 'Plans *₹49* se shuru!', 5],
  ['c13', 'Comment karo *RENT.*', 3],
  ['c14', 'Aur ye reel us *friend* ko bhejo, jo *har story* dikhati hai!', 12],
];

const STARTS = [0, 3.42, 6.13, 9.02, 13.19, 18.24, 22.53, 27.39, 32.09, 36.64, 38.63, 40.28, 42.05, 43.27];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.24, 0.61, 0.79, 1.1, 1.4, 1.59, 1.77, 2.08, 2.26, 2.63],
  [3.42, 3.6, 3.88, 4.1, 4.38, 4.67, 4.93, 5.27],
  [6.13, 6.29, 7.01, 7.42, 7.6, 7.84, 8.02, 8.31],
  [9.02, 9.29, 9.9, 10.58, 10.8, 11.8, 12.15, 12.5],
  [13.19, 13.54, 14.03, 14.52, 15.18, 15.37, 15.76, 16.57, 16.76, 16.95, 17.26, 17.64],
  [18.24, 18.49, 18.64, 18.79, 19.04, 19.19, 19.48, 19.78, 20.08, 20.57, 20.83, 21.26, 21.52, 21.72],
  [22.53, 22.8, 22.98, 23.69, 24.11, 24.59, 25.4, 26.32, 26.63],
  [27.39, 27.67, 28.3, 28.89, 29.19, 29.37, 29.54, 29.84, 30.45, 30.67, 30.94, 31.08, 31.44],
  [32.09, 32.21, 32.77, 33.06, 33.23, 33.88, 34.05, 34.36, 34.58, 34.75, 35.36, 35.72, 35.94],
  [36.64, 36.8, 36.95, 37.57, 37.95],
  [38.63, 38.76, 38.88, 39.09, 39.43, 39.64],
  [40.28, 40.61, 40.94, 41.21, 41.37],
  [42.05, 42.45, 42.64],
  [43.27, 43.4, 43.53, 43.74, 43.87, 44.17, 44.29, 44.57, 44.72, 44.87, 45.18, 45.53]];
const VOICE_END = 45.8, DURATION = 47.8;

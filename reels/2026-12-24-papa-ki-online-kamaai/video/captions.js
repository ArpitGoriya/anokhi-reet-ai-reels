// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Papa ki pehli *online kamaai…* aur unhone poore *mohalle* ko bata diya.', 12],
  ['c2', 'Didi ki shaadi mein Papa ne *₹40,000* ka *bandhgala* banwaya tha.', 12],
  ['c3', '*Ek baar* pehna. Papa kehte, "Bhaari hai, *sambhal ke* rakhna."', 10],
  ['c4', 'Maine kaha, "Papa, *ek app* pe *rent* ke liye daal dete hain."', 12],
  ['c5', 'Papa bole, "Ye *app-vapp* mujhse nahi hoga."', 7],
  ['c6', 'Maine *sikhaya,* photo kaise kheenchni hai…', 6],
  ['c7', '"Papa, phone *seedha* pakdo." "Papa, *flash* band karo."', 8],
  ['c8', '*Bees* photo mein se *ek* theek aayi. *List* ho gaya.', 10],
  ['c9', 'Aapke *Papa* bhi phone chalate waqt *aise hi* hote hain? *Comment* mein batao!', 13],
  ['c10', 'Kuch din baad Papa ka phone baja… *pehli booking!*', 9],
  ['c11', 'Papa ne phone ko aankh se *door* pakda… padha… *do baar* padha.', 12],
  ['c12', 'Aur phir… seedha *society ke gate* pe.', 7],
  ['c13', '"Sharma ji! Mera *bandhgala* kamaa raha hai!"', 7],
  ['c14', 'Shaam tak *teen uncle* apni sherwani leke ghar aa gaye.', 10],
  ['c15', '"Rameshbhai, *hamara bhi* daal do."', 5],
  ['c16', 'Ab Papa poore mohalle ke "*listing expert*" hain.', 8],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c19', 'Aur *Papa* ko *bhejo.*', 4],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 115 of 167 words matched), voice female-pk-take1-tight.mp3.
const STARTS = [0.00, 4.52, 8.00, 11.49, 14.63, 17.04, 19.40, 22.34, 25.31, 28.30, 31.79, 35.68, 37.72, 39.68, 42.77, 44.39, 47.32, 49.33, 52.36];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.58, 0.76, 0.88, 1.62, 2.23, 2.28, 2.78, 3.09, 3.58, 3.7, 3.92],
  [4.18, 4.74, 4.9, 5.18, 5.48, 5.74, 5.88, 6.42, 6.54, 6.71, 7.06, 7.42],
  [7.66, 7.99, 8.34, 8.66, 9.22, 9.4, 10.04, 10.22, 10.74, 10.86],
  [11.14, 11.5, 11.82, 12.26, 12.68, 12.96, 13.16, 13.28, 13.48, 13.74, 13.96, 14.2],
  [14.3, 14.63, 15.18, 15.3, 15.8, 16.3, 16.48],
  [16.72, 17.36, 18.13, 18.18, 18.6, 18.96],
  [19.1, 19.41, 19.94, 20.3, 20.56, 20.86, 21.3, 21.61],
  [21.98, 22.34, 23.08, 23.22, 23.4, 23.52, 23.73, 23.94, 24.46, 24.51],
  [25.31, 25.36, 25.82, 25.92, 26.1, 26.22, 26.48, 26.66, 26.8, 27.04, 27.42, 27.47, 27.52],
  [28.0, 28.3, 28.7, 29.08, 29.38, 29.58, 29.92, 30.55, 30.6],
  [31.37, 31.84, 32.14, 32.26, 32.46, 32.72, 32.92, 33.18, 33.55, 33.91, 34.55, 34.99],
  [35.36, 35.82, 36.14, 36.64, 36.94, 37.2, 37.32],
  [37.58, 37.95, 38.15, 38.47, 38.9, 39.16, 39.42],
  [39.76, 40.24, 40.44, 40.74, 41.06, 41.34, 41.74, 42.0, 42.32, 42.68],
  [43.04, 43.22, 43.66, 43.78, 43.93],
  [44.39, 44.44, 44.96, 45.38, 45.86, 46.02, 46.34, 46.82],
  [47.33, 47.38, 47.43, 47.82, 48.72],
  [49.0, 49.58, 49.96, 50.16, 50.26, 50.38, 50.69, 51.15, 51.59, 51.81],
  [52.37, 52.42, 52.74, 52.84]];
const VOICE_END = 53.1, DURATION = 54.8;

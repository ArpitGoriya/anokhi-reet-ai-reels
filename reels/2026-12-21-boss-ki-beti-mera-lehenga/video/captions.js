// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Boss* ki beti ki *engagement* mein, Boss sabko bol rahe the,', 11],
  ['c2', '"Dekho meri beti ka *lehenga…* kitna *sundar* hai!"', 8],
  ['c3', 'Aur main *shock* mein. Kyunki wo lehenga… *mera tha.*', 9],
  ['c4', 'Pichle saal apni *cousin ki shaadi* ke liye liya tha. *Ek baar* pehna… phir *almari* mein.', 16],
  ['c5', 'Do mahine pehle maine use ek *app* pe *rent* ke liye *list* kiya tha.', 14],
  ['c6', 'Aur aaj… wo mere *Boss ki beti* ne pehna tha.', 10],
  ['c7', 'Poore *office* ke saamne.', 4],
  ['c8', 'Kunal ne kaan mein bola, "Ye *tera wala* nahi hai?"', 10],
  ['c9', 'Maine bola, "*Chup…* Boss ko *pata nahi* chalna chahiye."', 9],
  ['c10', 'Aapke saath kabhi aisa *awkward moment* hua hai? *Comment* mein batao!', 11],
  ['c11', 'Agle din office mein Boss ne mujhe *cabin* mein bulaaya.', 10],
  ['c12', 'Main *darr* gayi.', 3],
  ['c13', 'Boss bole, "Riya bata rahi thi… lehenga jisse liya, wo hamare office ki *Nidhi* hai.', 15],
  ['c14', 'Toh ye *tumhara* lehenga tha?"', 5],
  ['c15', 'Maine dheere se bola, "*Haan sir…*"', 6],
  ['c16', 'Boss hase. "Kal sab tareef kar rahe the… *asli tareef* toh *tumhari* thi!"', 13],
  ['c17', 'Phir bole, "Meri wife ki *das sarees* almari mein padi hain… unhe bhi *list* karna sikha dogi?"', 17],
  ['c18', 'Toh ab mera ek *naya client* hai: *mera Boss.*', 9],
  ['c19', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c20', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c21', 'Aur *office wale dost* ko *tag* karo.', 7],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 174 of 202 words matched), voice female-bb-take1-tight.mp3.
const STARTS = [0.00, 3.80, 6.52, 9.92, 14.03, 17.13, 20.26, 21.79, 24.39, 26.99, 30.36, 33.12, 33.98, 38.53, 40.27, 42.35, 46.47, 51.67, 53.60, 55.60, 59.70];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.66, 0.82, 1.14, 1.26, 1.86, 1.98, 2.65, 3.02, 3.18, 3.32],
  [3.46, 3.78, 4.28, 4.56, 4.7, 5.06, 5.66, 6.08],
  [6.16, 6.52, 6.9, 7.24, 7.8, 7.85, 8.2, 8.95, 9.34],
  [9.58, 10.18, 10.4, 10.6, 10.82, 10.96, 11.22, 11.34, 11.39, 11.62, 11.8, 12.14, 12.52, 12.86, 13.2, 13.54],
  [14.03, 14.08, 14.56, 14.68, 14.98, 15.18, 15.3, 15.56, 15.7, 15.98, 16.12, 16.46, 16.58, 16.64],
  [17.12, 17.17, 17.74, 18.09, 18.14, 18.78, 18.9, 19.23, 19.44, 19.72],
  [19.9, 20.26, 20.94, 21.06],
  [21.37, 21.79, 22.14, 22.38, 22.46, 22.68, 23.02, 23.52, 23.72, 23.98],
  [24.38, 24.43, 24.82, 25.18, 25.7, 25.82, 26.0, 26.14, 26.26],
  [26.99, 27.58, 27.92, 28.12, 28.3, 28.64, 28.92, 29.04, 29.47, 29.52, 29.86],
  [30.34, 30.74, 31.08, 31.26, 31.52, 31.84, 31.96, 32.14, 32.42, 32.52],
  [33.1, 33.15, 33.48],
  [33.98, 34.03, 34.86, 34.91, 35.24, 35.46, 35.58, 36.22, 36.48, 37.01, 37.06, 37.33, 37.66, 37.76, 38.16],
  [38.53, 38.58, 38.63, 39.46, 39.76],
  [39.94, 40.27, 40.84, 40.98, 41.44, 41.7],
  [41.98, 42.72, 43.0, 43.46, 43.72, 44.02, 44.2, 44.32, 44.74, 44.79, 45.36, 45.48, 45.92],
  [46.14, 46.47, 47.2, 47.25, 47.8, 47.98, 48.28, 48.64, 48.94, 49.06, 49.23, 49.7, 49.75, 50.08, 50.34, 50.46, 50.76],
  [51.08, 52.02, 52.26, 52.5, 52.6, 52.9, 53.18, 53.59, 53.92],
  [54.32, 54.69, 54.74, 55.23, 55.99],
  [56.35, 56.71, 57.26, 57.5, 57.62, 57.84, 58.18, 58.56, 58.61, 59.02],
  [59.4, 59.7, 60.14, 60.3, 60.56, 60.62, 60.92]];
const VOICE_END = 61.3, DURATION = 62.7;

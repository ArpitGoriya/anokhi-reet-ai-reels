// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Bhabhi ne apne *maayke ki shaadi* ka video dikhaya…', 9],
  ['c1b', 'Aur dulhan ki behen ne *mera lehenga* pehna tha!', 9],
  ['c2', 'Aur Bhabhi ko *pata bhi nahi* tha!', 7],
  ['c3', 'Woh *lilac,* mirror work wala lehenga… maine cousin ke *sangeet* mein pehna tha.', 13],
  ['c3b', 'Phir ek *app* pe *list* kar diya.', 7],
  ['c4', 'Bhabhi boli, "Dekh, meri cousin *Pinky* kitni *sundar* lag rahi hai! *Rent* pe liya tha usne!"', 16],
  ['c5', 'Aapke saath kabhi aisa *"duniya gol hai"* moment hua hai? Comment mein *batao!*', 13],
  ['c6', 'Maine dheere se bola, "Bhabhi… woh lehenga *mera* hai."', 9],
  ['c7', '"*Kya?!* Pinky ne *tera* lehenga pehna?!"', 6],
  ['c8', 'Bhabhi ne turant maayke ke *group* mein message daala…', 9],
  ['c8b', '"Pinky ka lehenga, meri *nanad* ka hai!"', 7],
  ['c9', 'Aur group mein sab bole, "Wah! Nanad ki *choice!*"', 9],
  ['c10', 'Mummy muskurayi… "Dekha? *Ek lehenge* ne *dono gharon* ko jod diya."', 11],
  ['c11', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c12', 'Aap bhi apne *outfits* list karo…', 6],
  ['c13', 'Plans *₹49* se shuru!', 5],
  ['c14', 'Comment karo *RENT.*', 3],
  ['c15', 'Aur ye reel apni *bhabhi* ko *bhejo!*', 7],
];

const STARTS = [0, 2.97, 5.76, 7.93, 11.76, 13.2, 18.4, 22.29, 26.06, 28.55, 31.01, 33.16, 36.32, 40.4, 42.38, 43.99, 45.85, 47.17];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.29, 0.58, 0.75, 1.04, 1.39, 1.56, 1.85, 2.02, 2.37],
  [2.97, 3.17, 3.62, 3.82, 4.08, 4.28, 4.6, 4.99, 5.32],
  [5.76, 5.96, 6.3, 6.5, 6.77, 6.97, 7.31],
  [7.93, 8.09, 8.45, 8.81, 9.07, 9.33, 10.03, 10.27, 10.55, 10.67, 10.92, 11.08, 11.28],
  [11.76, 11.92, 12.03, 12.19, 12.3, 12.5, 12.62],
  [13.2, 13.53, 13.99, 14.38, 14.71, 15.18, 15.73, 16.0, 16.28, 16.41, 16.6, 16.99, 17.22, 17.36, 17.58, 17.72],
  [18.4, 18.67, 18.88, 19.1, 19.37, 19.8, 20.02, 20.23, 20.61, 20.82, 21.34, 21.6, 21.73],
  [22.29, 22.6, 22.85, 23.0, 23.66, 24.49, 24.68, 25.07, 25.39],
  [26.06, 26.81, 27.11, 27.25, 27.5, 27.8],
  [28.55, 28.77, 28.89, 29.15, 29.41, 29.54, 29.8, 29.97, 30.32],
  [31.01, 31.38, 31.54, 31.91, 32.18, 32.39, 32.55],
  [33.16, 33.29, 33.54, 33.72, 33.84, 34.34, 34.87, 35.14, 35.35],
  [36.32, 36.54, 37.39, 38.09, 38.24, 38.55, 38.71, 39.01, 39.27, 39.42, 39.68],
  [40.4, 40.56, 40.72, 41.34, 41.72],
  [42.38, 42.51, 42.63, 42.84, 43.18, 43.39],
  [43.99, 44.34, 44.68, 44.97, 45.14],
  [45.85, 46.3, 46.52],
  [47.17, 47.32, 47.47, 47.72, 47.97, 48.22, 48.37]];
const VOICE_END = 48.7, DURATION = 50.7;

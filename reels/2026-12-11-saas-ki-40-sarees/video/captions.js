// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Saas ji ke paas *chaalees* silk sarees hain…', 8],
  ['c2', 'Aur *ek mahine* baad jo hua,', 6],
  ['c3', 'uska *andaaza* aap nahi laga sakte.', 6],
  ['c4', '*Shaadi* ki sarees, *mameru* ki, *function* ki…', 7],
  ['c5', 'sab *trunk* mein band.', 4],
  ['c6', 'Maine dheere se bola, "Mummy ji, inhe *rent* pe de dein?"', 11],
  ['c7', 'Saas ji *bhadak* gayin,', 4],
  ['c8', '"Meri *yaadein?* Kabhi *nahi!*"', 4],
  ['c9', 'Maine *chupke se* teen sarees', 5],
  ['c10', '*ek app* pe list kar deen.', 6],
  ['c11', 'Ek hafte mein *teeno book.*', 5],
  ['c12', 'Mummy ji ne phone pe *booking* ka notification dekh liya.', 10],
  ['c13', 'Aur *agli subah*…', 3],
  ['c14', 'Mummy ji *khud* apni sarees ki *photo* kheench rahi thin.', 10],
  ['c15', 'Aapki saas ya mummy ke paas *kitni sarees* hain?', 9],
  ['c16', '*Comment* mein batao!', 3],
  ['c17', '*Ek mahine* baad…', 3],
  ['c18', 'Saas ji ne mujhse kaha, "Tu *side* ho.', 8],
  ['c19', 'Ab ye *business* main sambhalungi."', 5],
  ['c20', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c21', 'Apne outfits *rent* par dekar *kamana* hai?', 7],
  ['c22', 'Comment karo *RENT.*', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 104 of 132 words matched), voice female-sa-take1-tight.mp3.
const STARTS = [0.00, 2.81, 4.69, 6.56, 9.01, 10.36, 13.25, 14.26, 16.03, 17.20, 18.85, 20.49, 22.87, 24.08, 26.68, 28.55, 29.83, 31.03, 33.10, 34.86, 36.79, 38.61];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.62, 0.78, 0.92, 1.24, 1.68, 2.14, 2.54],
  [2.81, 2.93, 3.29, 3.57, 3.97, 4.07],
  [4.69, 4.74, 5.36, 5.5, 5.82, 6.0],
  [6.56, 6.88, 7.04, 7.56, 7.72, 8.22, 8.4],
  [9.01, 9.51, 9.89, 10.03],
  [10.36, 10.6, 10.88, 11.04, 11.64, 11.69, 12.27, 12.32, 12.66, 12.8, 12.94],
  [13.25, 13.61, 13.79, 13.95],
  [14.26, 14.52, 15.13, 15.18],
  [16.03, 16.08, 16.54, 16.86, 17.05],
  [17.2, 17.4, 17.66, 17.86, 18.06, 18.22],
  [18.85, 18.99, 19.31, 19.61, 19.79],
  [20.49, 20.83, 20.99, 21.09, 21.33, 21.47, 21.67, 21.87, 22.17, 22.63],
  [22.87, 23.05, 23.41],
  [24.08, 24.13, 24.49, 24.75, 24.99, 25.37, 25.47, 25.63, 25.93, 26.11],
  [26.68, 27.02, 27.3, 27.38, 27.6, 27.74, 28.12, 28.28, 28.4],
  [28.55, 28.98, 29.21],
  [29.83, 29.88, 30.38],
  [31.03, 31.36, 31.4, 31.69, 31.94, 32.36, 32.4, 32.95],
  [33.1, 33.43, 33.61, 34.09, 34.32],
  [34.86, 35.04, 35.21, 35.66, 36.17],
  [36.79, 37.28, 37.63, 37.85, 37.97, 38.18, 38.46],
  [38.61, 38.66, 39.08]];
const VOICE_END = 39.51, DURATION = 41.06;

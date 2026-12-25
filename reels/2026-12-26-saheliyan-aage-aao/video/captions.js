// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Riya ki *varmala* ke time photographer bola, "Dulhan ki *saheliyan aage aao!"*', 12],
  ['c2', 'Sab aage gayi… aur main *peeche chhup* gayi.', 8],
  ['c3', 'Kyunki sab *naye lehengon* mein thi… aur main wahi *purane suit* mein.', 12],
  ['c4', 'Aaj Riya ki shaadi ki *album* mein… main *kahin nahi* hoon.', 11],
  ['c5', 'Aapke saath bhi kabhi *aisa hua* hai?', 7],
  ['c6', 'Photo se bachne ke liye *peeche chhupe* ho? *Comment* mein batao!', 11],
  ['c7', 'Phir *agli saheli* ki shaadi aayi… aur maine socha, *is baar nahi* chhupungi.', 13],
  ['c8', 'Ek app pe *royal blue lehenga* mila. *Rent* pe… mere *budget* mein.', 12],
  ['c9', 'Varmala ke time photographer bola, *"Saheliyan aage aao!"*', 8],
  ['c10', 'Is baar… main *sabse pehle* gayi.', 6],
  ['c11', 'Sana boli, "Diya! Tu toh *poori album* mein *chhaa gayi!"*', 10],
  ['c12', 'Ghar aake Mummy ne album ki photo dekhi aur boli, "Bas aise hi *aage rehna."*', 15],
  ['c13', 'Aur woh *purana suit,* jisme main chhupi thi… use bhi *list* kar diya.', 13],
  ['c14', '*Kisi aur* ke kaam aayega.', 5],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c17', 'Aur apni *saheli* ko *tag* karo.', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 136 of 165 words matched), voice female-saa-take1-tight.mp3.
const STARTS = [0.00, 4.75, 7.48, 11.26, 14.53, 16.09, 18.96, 23.43, 27.54, 30.66, 32.83, 36.01, 40.55, 44.09, 45.30, 47.15, 50.63];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.33, 0.74, 1.2, 1.34, 1.9, 2.3, 2.86, 3.18, 3.34, 3.8, 4.1],
  [4.76, 5.08, 5.2, 5.83, 5.88, 6.55, 6.6, 6.96],
  [7.48, 7.53, 8.08, 8.44, 8.76, 8.88, 9.43, 9.48, 9.84, 10.04, 10.6, 10.82],
  [11.26, 11.56, 11.84, 11.96, 12.26, 12.4, 12.7, 13.18, 13.5, 13.86, 14.14],
  [14.53, 14.72, 14.94, 15.08, 15.2, 15.39, 15.58],
  [16.09, 16.2, 16.46, 16.74, 16.82, 16.94, 17.17, 17.4, 17.55, 17.98, 18.38],
  [18.96, 19.01, 19.66, 19.98, 20.14, 20.52, 20.91, 20.96, 21.4, 21.7, 22.0, 22.38, 22.68],
  [23.43, 23.48, 24.12, 24.18, 24.76, 24.94, 25.3, 25.77, 25.82, 26.47, 26.52, 27.04],
  [27.54, 27.96, 28.1, 28.32, 28.78, 29.34, 29.78, 30.08],
  [30.66, 30.71, 31.16, 31.55, 32.02, 32.34],
  [32.83, 33.14, 33.38, 33.9, 34.2, 34.32, 34.7, 35.0, 35.12, 35.38],
  [36.01, 36.2, 36.46, 36.74, 36.86, 37.12, 37.26, 37.52, 38.09, 38.14, 38.46, 38.78, 39.62, 39.72, 39.94],
  [40.56, 40.61, 40.66, 40.98, 41.33, 41.81, 42.09, 42.44, 42.91, 42.96, 43.24, 43.46, 43.6],
  [44.09, 44.14, 44.46, 44.6, 44.76],
  [45.3, 45.35, 45.4, 45.79, 46.51],
  [47.15, 47.59, 47.96, 48.2, 48.42, 48.66, 48.78, 48.94, 49.34, 49.39, 49.82],
  [50.63, 50.68, 50.94, 51.3, 51.44, 51.6]];
const VOICE_END = 51.76, DURATION = 53.22;

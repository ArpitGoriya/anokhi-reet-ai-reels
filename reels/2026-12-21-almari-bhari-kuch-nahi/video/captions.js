// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Almari *bhari* padi hai… par pehnne ko *kuch nahi.*', 9],
  ['c2', 'Aur ye line sunke aapko bhi apni *almari* yaad aa gayi na?', 12],
  ['c3', 'Kal *cousin ki shaadi.* Raat ke *barah* baje.', 8],
  ['c4', 'Ye lehenga? *Pichli shaadi* mein pehna tha.', 7],
  ['c5', 'Ye saree? Photos mein *sabne dekh* liya.', 7],
  ['c6', 'Ye wala? Ab *fit nahi* aata.', 6],
  ['c7', 'Aur ye… *pata nahi kyun* liya tha.', 7],
  ['c8', 'Mummy darwaze pe aayi, "Almari *bhari* padi hai aur tujhe *kuch nahi* mil raha?!"', 14],
  ['c9', 'Aapke ghar mein bhi ye *dialogue* har function se pehle hota hai? *Comment* mein batao!', 15],
  ['c10', 'Pihu boli, "Didi, *ek app* hai… us pe *rent* pe dekh le. Kal tak *trial* ho jayega."', 17],
  ['c11', 'Maine ek *lilac lehenga* dhoondha… agle din *trial…* aur bas.', 10],
  ['c12', 'Shaadi mein sab bole, "Ye *naya* hai? Kitna *sundar!*"', 9],
  ['c13', 'Aur ghar aake maine almari ke saare "*kuch nahi*" wale kapde nikaale…', 12],
  ['c14', 'Aur usi app pe *rent* ke liye *list* kar diye.', 10],
  ['c15', 'Mummy ne dekha aur boli, "Chalo… almari bhi *khaali* hui, aur *kamaai* bhi."', 13],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c18', 'Us dost ko *tag* karo jo *har baar* yehi bolti hai.', 11],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 91 of 183 words matched), voice female-ak-take1-tight.mp3.
const STARTS = [0.00, 3.35, 6.26, 8.69, 11.28, 13.67, 15.86, 18.17, 22.03, 25.66, 30.03, 33.77, 37.01, 40.58, 42.78, 47.13, 49.18, 52.37];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.86, 1.16, 1.4, 1.58, 1.92, 2.4, 2.54, 2.8],
  [3.12, 3.48, 3.7, 3.98, 4.3, 4.68, 4.82, 4.96, 5.34, 5.46, 5.58, 5.74],
  [5.92, 6.26, 6.82, 6.98, 7.26, 7.76, 7.88, 8.1],
  [8.36, 8.69, 9.5, 9.89, 10.4, 10.54, 10.78],
  [10.94, 11.54, 11.98, 12.64, 12.76, 12.84, 12.98],
  [13.36, 13.94, 14.38, 14.8, 15.1, 15.3],
  [15.86, 15.91, 15.96, 16.64, 17.05, 17.46, 17.68],
  [17.84, 18.52, 18.92, 19.04, 19.16, 20.02, 20.32, 20.58, 20.66, 20.78, 21.04, 21.16, 21.36, 21.52],
  [21.7, 22.03, 22.5, 22.64, 22.72, 22.88, 23.24, 23.46, 23.74, 23.88, 24.08, 24.3, 24.38, 24.72, 25.1],
  [25.66, 25.71, 26.48, 26.53, 26.88, 50.8, 52.26, 52.38, 52.43, 52.48, 52.53, 52.58, 52.63, 52.68, 52.73, 52.78, 52.83],
  [52.88, 52.93, 52.98, 53.03, 53.08, 53.13, 53.18, 53.23, 53.28, 53.33],
  [53.38, 53.43, 53.48, 53.53, 53.58, 53.63, 53.68, 53.73, 53.78],
  [53.83, 53.88, 53.93, 53.98, 54.03, 54.08, 54.13, 54.18, 54.23, 54.28, 54.33, 54.38],
  [54.43, 54.48, 54.53, 54.58, 54.63, 54.68, 54.73, 54.78, 54.83, 54.88],
  [54.93, 54.98, 55.03, 55.08, 55.13, 55.18, 55.23, 55.28, 55.33, 55.38, 55.43, 55.48, 55.53],
  [55.58, 55.63, 55.68, 55.73, 55.78],
  [55.83, 55.88, 55.93, 55.98, 56.03, 56.08, 56.13, 56.18, 56.23, 56.28, 56.33],
  [56.38, 56.43, 56.48, 56.53, 56.58, 56.63, 56.68, 56.73, 56.78, 56.83, 56.88]];
const VOICE_END = 54.6, DURATION = 56.0;

// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Cousin ki shaadi mein *pehli baar saree* pehenni thi…', 9],
  ['c2', 'Bees YouTube tutorials dekhe. *Ek bhi pleat* nahi bani!', 9],
  ['c3', '*Pallu* ek taraf, *pleats* doosri taraf, aur main beech mein!', 10],
  ['c4', 'Mummy ne aake *teen baar* baandhi. Teeno baar *khul gayi.*', 10],
  ['c5', 'Aur shaadi *do ghante* mein!', 5],
  ['c6', 'Aapki *pehli saree* ki kahaani kya thi? *Comment* mein batao!', 10],
  ['c7', 'Phir *ek app* pe dekha… *ready-to-wear saree!*', 7],
  ['c8', '*Pleats* pehle se bani hui, *pallu* pehle se set.', 9],
  ['c9', '*Do minute* mein pehni… aur *ready!*', 6],
  ['c10', 'Shaadi mein Mausi boli, "Arre, itni *perfect saree* kisne baandhi?"', 10],
  ['c11', 'Maine kaha… *"Kisi ne nahi!"*', 5],
  ['c12', 'Ghar aake maine apni *almari* kholi. *Chaar sarees…* jo mujhse kabhi bandhi hi nahi.', 14],
  ['c13', 'Sab *usi app* pe *list* kar di. Jinko baandhni aati hai, unke kaam aayengi.', 14],
  ['c14', 'Mummy boli, "Chalo… meri beti ki sarees ab *kisi aur ki shaadi* mein perfect bandhengi!"', 15],
  ['c15', 'Aur ab aap bhi apna outfit *Anokhi Reet* pe sirf *unchaas rupay* mein list kar sakte ho!', 17],
  ['c16', '*Outfit* chahiye ya apna *rent* pe dena hai?', 8],
  ['c17', 'Comment karo *RENT.*', 3],
];

const STARTS = [0, 2.92, 6.1, 9.63, 12.95, 14.71, 17.52, 20.79, 23.39, 25.28, 28.89, 30.45, 35.04, 38.88, 43.4, 47.63, 49.89];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.32, 0.68, 0.84, 1.1, 1.3, 1.56, 1.77, 2.08, 2.39],
  [2.92, 3.16, 3.63, 4.22, 4.9, 5.04, 5.18, 5.46, 5.7],
  [6.1, 6.49, 6.68, 7.07, 7.52, 7.9, 8.43, 8.62, 8.88, 9.13],
  [9.63, 9.99, 10.18, 10.42, 10.66, 10.91, 11.62, 11.96, 12.19, 12.41],
  [12.95, 13.16, 13.51, 13.72, 14.07],
  [14.71, 14.96, 15.21, 15.51, 15.66, 15.96, 16.21, 16.63, 16.91, 17.05],
  [17.52, 17.85, 18.1, 18.43, 18.68, 19.55, 20.26],
  [20.79, 21.16, 21.42, 21.58, 21.8, 22.23, 22.54, 22.79, 22.94],
  [23.39, 23.55, 23.81, 24.01, 24.65, 24.79],
  [25.28, 25.57, 25.79, 26.08, 26.76, 27.04, 27.26, 27.63, 27.91, 28.18],
  [28.89, 29.13, 29.66, 29.89, 30.0],
  [30.45, 30.62, 30.85, 31.2, 31.48, 31.89, 32.56, 32.73, 33.47, 33.62, 33.93, 34.13, 34.38, 34.54],
  [35.04, 35.21, 35.43, 35.66, 35.83, 36.11, 36.28, 36.81, 37.09, 37.41, 37.6, 37.79, 38.02, 38.2],
  [38.88, 39.16, 39.75, 40.21, 40.45, 40.69, 40.83, 41.26, 41.4, 41.64, 41.78, 41.92, 42.16, 42.35, 42.73],
  [43.4, 43.59, 43.95, 44.1, 44.25, 44.5, 44.84, 45.14, 45.34, 45.49, 45.83, 46.13, 46.38, 46.58, 46.83, 46.97, 47.22],
  [47.63, 48.0, 48.31, 48.47, 48.73, 48.99, 49.15, 49.41],
  [49.89, 50.27, 50.46]];
const VOICE_END = 51.04, DURATION = 52.4;

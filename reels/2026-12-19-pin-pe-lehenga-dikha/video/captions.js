// Caption chunks: [id, Roman Hinglish (what's said), number of script.txt words it covers]. One chunk per beat; the
// reel shows the PDF's headline per beat (paperHeadUpd in scenes.js), not these words (noCap).
const CHUNKS = [
  ['c1', 'Socho... Pinterest pe ek lehenga dikha...', 6],
  ['c2', 'Aur dil ne kaha, bas... yehi chahiye!', 7],
  ['c3', 'Best friend ki shaadi aa gayi... aur pehenne ko lehenga hi nahi hai.', 13],
  ['c4', 'Market gayi... par waisa lehenga kahin nahi mila.', 8],
  ['c5', 'Jo mila... uska size hi galat tha.', 7],
  ['c6', 'Aur daam? Pentees hazaar!', 4],
  ['c7', 'Ek din pehenne ke liye itna kharcha? Phir saalon almirah mein pada rahega.', 13],
  ['c8', 'Khaali haath ghar wapas... kaisa lagta hai na?', 8],
  ['c9', 'Tension mat lo... Anokhi Reet hai na!', 7],
  ['c10', 'App kholo, aur apne aas-paas ke outfits dekho.', 8],
  ['c11', 'Apna size aur budget daalo... bas wahi outfits dikhenge jo aapke size aur budget mein hain.', 16],
  ['c12', 'Pasand aaya? Owner se seedha chat karo.', 7],
  ['c13', 'Online book karo, aur har step track karo.', 8],
  ['c14', 'Chaaho toh shop pe jaake try karo... ya seedha ghar pe mangwao.', 12],
  ['c15', 'Aur phir... shaadi mein sabki nazar sirf aap pe!', 9],
  ['c16', 'Bilkul waisa... jaisa Pinterest pe dekha tha.', 7],
  ['c17', 'Perfect fit, perfect budget. Pehno, chamko, aur lauta do. Almirah bhi khaali, jeb bhi khush!', 15],
  ['c18', 'Aur agar aapki almirah mein bhi lehenga pada hai... toh Anokhi Reet pe list karo aur kamao!', 17],
  ['c19', 'Is video ko save kar lo...', 6],
  ['c20', 'aur agli shaadi se pehle, Anokhi Reet app download karo!', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper; chunks [7, 8, 15, 17, 18] set by hand from the voice's pauses), voice female-pin-pe-lehenga-dikha-take1.mp3.
const STARTS = [
  0.22, 2.96, 4.81, 8.99, 11.97, 14.16, 17.17, 21.21, 24.15, 26.42, 29.12, 34.12, 36.40, 39.12, 42.56, 45.58,
  48.37, 54.68, 59.37, 60.91];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.3, 0.35, 1.27, 1.74, 1.93, 2.38],
  [3.04, 3.09, 3.54, 3.64, 3.78, 4.18, 4.3],
  [4.89, 5.61, 6.36, 6.48, 6.77, 6.9, 7.41, 7.46, 7.86, 8.0, 8.42, 8.52, 8.66],
  [9.07, 9.64, 9.86, 10.17, 10.64, 10.92, 11.34, 11.56],
  [12.05, 12.46, 12.84, 12.96, 13.35, 13.6, 13.92],
  [14.24, 14.78, 15.1, 16.06],
  [17.25, 17.4, 17.59, 17.87, 18.02, 18.21, 18.45, 18.73, 18.92, 19.61, 19.97, 20.16, 20.4],
  [21.29, 21.59, 21.83, 22.02, 22.31, 22.92, 23.21, 23.4],
  [24.23, 24.61, 24.77, 25.25, 25.61, 25.86, 26.0],
  [26.5, 26.96, 27.28, 27.68, 27.8, 28.38, 28.5, 28.92],
  [29.2, 29.86, 30.2, 30.42, 30.68, 31.24, 31.44, 31.74, 32.12, 32.42, 32.56, 32.8, 33.12, 33.22, 33.52, 33.68],
  [34.2, 34.25, 35.12, 35.34, 35.46, 35.8, 36.14],
  [36.48, 36.94, 37.28, 37.77, 37.82, 38.14, 38.44, 38.7],
  [39.2, 39.66, 39.82, 40.06, 40.16, 40.44, 40.6, 41.06, 41.11, 41.54, 41.76, 41.9],
  [42.64, 42.84, 43.11, 43.77, 44.03, 44.35, 44.67, 45.1, 45.31],
  [45.66, 46.48, 46.74, 47.02, 47.48, 47.58, 47.8],
  [48.45, 48.97, 49.57, 50.09, 50.61, 51.21, 51.55, 51.76, 52.1, 52.37, 52.89, 53.1, 53.44, 53.98, 54.2],
  [54.76, 54.92, 55.14, 55.39, 55.79, 56.0, 56.17, 56.57, 56.83, 57.31, 57.47, 57.83, 58.08, 58.25, 58.51, 58.72, 58.88],
  [59.45, 59.8, 60.06, 60.16, 60.44, 60.6],
  [60.99, 61.04, 61.54, 61.66, 61.82, 62.06, 62.41, 62.93, 63.13, 63.56]];
const VOICE_END = 63.72, DURATION = 67.5; // ~3.7 s end card after the voice

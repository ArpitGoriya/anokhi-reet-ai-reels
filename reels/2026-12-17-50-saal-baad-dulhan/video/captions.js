// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Dialogue reel: who says each chunk is in scenes.js (SPK). STARTS were set by hand from the joined dialogue track.
const CHUNKS = [
  ['c1', 'Beta... ek *dulhan wala* lehenga dikhaogi?', 6],
  ['c2', 'Ji dada, kiske liye?', 4],
  ['c3', '*Pote-poti* ki shaadi hai?', 4],
  ['c4', 'Nahi beta... *inke liye.*', 4],
  ['c5', '*Pachaas saal* pehle shaadi hui thi.', 5],
  ['c6', 'Tab paise nahi the...', 4],
  ['c7', 'isne *purani saree* mein phere le liye.', 8],
  ['c8', 'Kal hamari *pachaasvi saalgirah* hai.', 4],
  ['c9', 'Bas ek baar...', 3],
  ['c10', 'isko *dulhan* ke roop mein dekhna hai.', 8],
  ['c11', 'Pota bola ki *Anokhi Reet* pe', 6],
  ['c12', 'kiraye pe mil jaata hai.', 5],
  ['c13', 'Isme ho jaayega na, *beta?*', 5],
  ['c14', 'Dada... *pachaas saal ke pyaar* ka', 6],
  ['c15', '*kiraya nahi hota.*', 3],
  ['c16', 'Ye mera *tohfa* hai...', 4],
  ['c17', 'kal Dadi ko *dulhan* bana ke laana.', 7],
  ['c18', 'Kuch lehenge *pehne nahi jaate...*', 5],
  ['c19', '*jee liye jaate hain.*', 4],
  ['c20', '*Anokhi Reet...*', 2],
  ['c21', 'har khushi ke liye *ek lehenga.*', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper; chunks [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21] set by hand from the voice's pauses), voice dialog-50-saal-take1.mp3.
const STARTS = [
  1.81, 5.53, 7.17, 9.40, 11.74, 13.52, 14.77, 18.18, 19.87, 21.27, 24.36, 25.92, 26.92, 30.29, 33.12, 34.12,
  35.52, 39.73, 41.91, 44.48, 45.57];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [1.89, 2.21, 3.0, 3.43, 3.74, 4.23],
  [5.61, 5.77, 6.03, 6.59],
  [7.25, 7.71, 7.88, 8.15],
  [9.48, 9.83, 10.18, 10.53],
  [11.82, 12.44, 12.67, 12.94, 13.22],
  [13.6, 13.74, 14.35, 14.52],
  [14.85, 15.04, 15.34, 15.75, 16.1, 16.35, 16.65, 16.84],
  [18.26, 18.46, 18.83, 19.32],
  [19.95, 20.73, 20.97],
  [21.35, 21.57, 21.84, 22.2, 22.37, 22.59, 22.81, 23.12],
  [24.44, 24.69, 24.94, 25.1, 25.44, 25.69],
  [26.0, 26.25, 26.37, 26.52, 26.7],
  [27.0, 27.87, 28.08, 28.45, 28.65],
  [30.37, 31.06, 31.78, 32.1, 32.35, 32.8],
  [33.2, 33.53, 33.77],
  [34.2, 34.71, 34.95, 35.29],
  [35.6, 35.84, 36.21, 36.44, 36.95, 37.25, 37.49],
  [39.81, 40.06, 40.55, 40.86, 41.17],
  [41.99, 42.17, 42.39, 42.67],
  [44.56, 45.01],
  [45.65, 45.83, 46.17, 46.35, 46.58, 47.11]];
const VOICE_END = 47.75, DURATION = 52.0; // DURATION held ~4 s after the voice for the end card (re-set after re-timing)

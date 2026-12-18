// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Screenshot* le lo,', 3],
  ['c2', 'warna wedding season mein *dhoondti reh jaogi!*', 7],
  ['c3', 'Ye lehenga maine *kharida nahi* hai...', 6],
  ['c4', 'Anokhi Reet se *rent kiya* hai!', 6],
  ['c5', '*Aath hazaar* ka lehenga...', 4],
  ['c6', 'sirf *dhaai hazaar* rent mein.', 5],
  ['c7', '*Link comment* mein pin hai...', 5],
  ['c8', 'jaldi *book karo* aur *follow* karo!', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 39 of 42 words matched), voice female-kharida-nahi-rent-kiya-take1.mp3.
const STARTS = [
  0.00, 0.98, 2.90, 5.17, 6.60, 7.92, 9.44, 10.72];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.66, 0.86],
  [1.06, 1.44, 1.74, 2.0, 2.18, 2.5, 2.64],
  [2.98, 3.6, 3.94, 4.18, 4.6, 5.2],
  [5.25, 5.66, 5.84, 6.0, 6.28, 6.42],
  [6.68, 7.24, 7.58, 7.7],
  [8.0, 8.38, 8.64, 8.98, 9.16],
  [9.52, 9.78, 10.1, 10.3, 10.48],
  [10.8, 11.1, 11.28, 11.48, 11.58, 11.88]];
const VOICE_END = 12.06, DURATION = 15.5; // ~3.4 s end card after the voice

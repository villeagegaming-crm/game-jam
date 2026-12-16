/* Judging rubric, shared by the student tracker (index.html) and the judges' sheet (judges.html).
   Each criterion is scored 1 to 5. "x" is its weight in the total. */
const RUBRIC = [
  {
    id: 'foundation', name: 'Built on the foundation', x: 2,
    ask: 'How far did the team take the starter game beyond the guide\'s steps?',
    lo: 'Starter game with few or no changes',
    mid: '2 or 3 clear additions that work',
    hi: 'Major new features, or a fully redesigned game'
  },
  {
    id: 'creative', name: 'Creativity and theme', x: 1,
    ask: 'Is the idea original, and does it clearly fit the jam theme?',
    lo: 'Theme is unclear or missing',
    mid: 'Fits the theme in a simple way',
    hi: 'Surprising, original take on the theme'
  },
  {
    id: 'play', name: 'Playable and complete', x: 1,
    ask: 'Does the game run without breaking, with a clear goal and a way to win or lose?',
    lo: 'Breaks or is hard to play',
    mid: 'Runs, with a goal and an ending',
    hi: 'Smooth, fair and fun to replay'
  },
  {
    id: 'art', name: 'Art and sound', x: 1,
    ask: 'Did the team make their own art and add sound effects?',
    lo: 'Default art, no sound',
    mid: 'Own art for at least 1 thing, plus sound',
    hi: 'Consistent custom art and sound throughout'
  },
  {
    id: 'explain', name: 'Understanding and presentation', x: 1,
    ask: 'Can the team explain how their game works and why they built it that way?',
    lo: 'Can\'t explain how parts work',
    mid: 'Explains most of their blocks',
    hi: 'Explains every part and a problem they solved'
  }
];
const RUBRIC_MAX = RUBRIC.reduce((t, r) => t + 5 * r.x, 0);

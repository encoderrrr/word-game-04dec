// Every tuning number and colour for Wordfall, in one place. The board is a
// fixed 6 x 6 grid; the page scales it to the window, so no rule below
// depends on the screen size.
export const GRID = 6;

/** Seconds on the clock when a round starts. */
export const ROUND_SECONDS = 120;

/** Points needed to win the round. */
export const TARGET_SCORE = 400;

/** Shortest word the board accepts. */
export const MIN_WORD = 3;

/** Base points by word length (index = length; lengths 0-2 never score). */
export const LENGTH_POINTS = [0, 0, 0, 20, 35, 55, 80, 110, 150];

/** Extra points for each rare letter (J, K, Q, X, Z) inside a scored word. */
export const RARE_BONUS = 10;

/** Seconds after a scored word in which the next word keeps the combo alive. */
export const COMBO_WINDOW = 10;

/** Highest combo multiplier. */
export const COMBO_MAX = 3;

/** After this many scored words the board shakes: one row scrambles. */
export const SHAKE_EVERY = 4;

/** How many words are planted on a fresh board, so it always opens playable. */
export const PLANTED_WORDS = 5;

/** Best score between visits (this browser only). */
export const BEST_KEY = 'wordfall.best';

export const PALETTE = {
  backdrop: '#14201d',
  panel: '#1d2f2a',
  panelEdge: '#2e4a42',
  tile: '#f4ead2',
  tileEdge: '#c9b98d',
  tileText: '#20312c',
  selected: '#f2b33d',
  selectedEdge: '#c98a1b',
  selectedText: '#2a1e05',
  invalid: '#e5534b',
  text: '#f2ead8',
  muted: '#9db8ae',
  accent: '#f2b33d',
  good: '#7fd08a',
  danger: '#e5534b',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

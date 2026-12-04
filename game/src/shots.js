// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh board — the autopilot finds real words on the
// board and submits them through submitWord, so the frame is what a short
// game really looks like and the same seed always gives the same frame.
import { findWord } from './board.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, startRound, submitWord, tick } from './game.js';

/** Seconds of game time the autopilot spends on each word it spells. */
const SECONDS_PER_WORD = 3;
/** Words the play scene has already scored when the frame is taken. */
const PLAY_WORDS_SCORED = 3;
/** Clock shown in the play scene. */
const PLAY_TIME_LEFT = 74;

/** Trace `found`'s path as the current selection, without submitting it. */
function traceWord(game, found) {
  game.selection = [...found.path];
}

/** Play one word the autopilot found, then let the clock run a little. */
function playOneWord(game) {
  const found = findWord(game.board);
  if (!found) return false;
  traceWord(game, found);
  submitWord(game);
  tick(game, SECONDS_PER_WORD);
  return true;
}

/**
 * Set `game` to the named scene (start, play or end; any other name is
 * start) and return the best score to show beside it.
 */
export function stageShot(name, game) {
  if (name !== 'play' && name !== 'end') {
    game.screen = SCREEN_TITLE;
    return { screen: SCREEN_TITLE, best: 0 };
  }
  startRound(game);
  if (name === 'play') {
    let scored = 0;
    while (scored < PLAY_WORDS_SCORED && game.screen === SCREEN_PLAY) {
      if (!playOneWord(game)) break;
      scored += 1;
    }
    // One more word traced but not yet spelled: the frame shows a word
    // mid-trace, the scored words beside it and the combo alive.
    const next = findWord(game.board);
    if (next) traceWord(game, next);
    game.timeLeft = PLAY_TIME_LEFT;
    game.screen = SCREEN_PLAY;
    return { screen: SCREEN_PLAY, best: 0 };
  }
  // End: play until the clock runs out, as a hurried player would.
  let guard = 0;
  while (game.screen === SCREEN_PLAY && guard < 200) {
    if (!playOneWord(game)) tick(game, SECONDS_PER_WORD);
    guard += 1;
  }
  return { screen: SCREEN_OVER, best: game.score };
}

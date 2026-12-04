// Wordfall's rules: the clock, the score, the combo, the shake, and the
// win/lose flow. The board itself lives in board.js; this file decides what
// a traced word is worth and when the round ends.
import {
  COMBO_MAX, COMBO_WINDOW, LENGTH_POINTS, MIN_WORD, RARE_BONUS,
  ROUND_SECONDS, SHAKE_EVERY, TARGET_SCORE,
} from './config.js';
import { clearPath, createBoard, findWord, isWord, pathWord, scrambleRow } from './board.js';
import { RARE_LETTERS } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** Points for a word of `length`, before the combo multiplier. */
export function basePoints(word) {
  const length = Math.min(word.length, LENGTH_POINTS.length - 1);
  let points = LENGTH_POINTS[length];
  for (const letter of word.toUpperCase()) {
    if (RARE_LETTERS.has(letter)) points += RARE_BONUS;
  }
  return points;
}

export function createGame(random) {
  return {
    random,
    screen: SCREEN_TITLE,
    board: createBoard(random),
    selection: [],
    score: 0,
    target: TARGET_SCORE,
    timeLeft: ROUND_SECONDS,
    combo: 0,
    comboTimer: 0,
    wordsFound: [],
    wordsScored: 0,
    attempts: 0,
    validAttempts: 0,
    bestWord: null,
    bestPoints: 0,
    shakeRow: -1,
    message: '',
    messageKind: '',
    muted: false,
    won: false,
    /** Seconds since the round started (drives the combo window). */
    elapsed: 0,
  };
}

/** Start a fresh round from the title screen. */
export function startRound(game) {
  const fresh = createGame(game.random);
  fresh.screen = SCREEN_PLAY;
  fresh.muted = game.muted;
  Object.assign(game, fresh);
}

/** Add a tile to the traced word, or drop the last tile when tapped again. */
export function toggleTile(game, cell) {
  if (game.screen !== SCREEN_PLAY) return;
  const last = game.selection[game.selection.length - 1];
  if (last && last.row === cell.row && last.col === cell.col) {
    game.selection.pop();
    return 'tick';
  }
  if (game.selection.some((c) => c.row === cell.row && c.col === cell.col)) return null;
  if (game.selection.length > 0) {
    const prev = game.selection[game.selection.length - 1];
    if (Math.abs(prev.row - cell.row) > 1 || Math.abs(prev.col - cell.col) > 1) return null;
  }
  game.selection.push(cell);
  return 'tick';
}

/** The word the player has traced so far, upper-case for display. */
export function selectionWord(game) {
  return game.selection.map((cell) => cell.letter).join('');
}

/**
 * Submit the traced word. A real word scores, clears its tiles and may
 * shake the board; anything else is refused with a message and no penalty
 * beyond the attempt. Returns an event name for the sound to play.
 */
export function submitWord(game) {
  if (game.screen !== SCREEN_PLAY || game.selection.length === 0) return null;
  const word = pathWord(game.selection);
  game.attempts += 1;
  if (!isWord(game.selection)) {
    game.message = game.selection.length < MIN_WORD
      ? `Too short — words need ${MIN_WORD} letters or more.`
      : `"${word.toUpperCase()}" is not in the word list.`;
    game.messageKind = 'bad';
    game.selection = [];
    return 'invalid';
  }
  game.validAttempts += 1;
  if (game.comboTimer > 0) game.combo = Math.min(game.combo + 1, COMBO_MAX);
  else game.combo = 1;
  game.comboTimer = COMBO_WINDOW;
  const points = basePoints(word) * game.combo;
  game.score += points;
  game.wordsScored += 1;
  game.wordsFound.unshift({ word: word.toUpperCase(), points });
  if (points > game.bestPoints) {
    game.bestPoints = points;
    game.bestWord = word.toUpperCase();
  }
  const cleared = game.selection;
  game.selection = [];
  clearPath(game.board, cleared);
  let event = 'valid';
  if (game.wordsScored % SHAKE_EVERY === 0) {
    game.shakeRow = scrambleRow(game.board);
    game.message = `SHAKE! Row ${game.shakeRow + 1} scrambled — new letters, new words.`;
    game.messageKind = 'shake';
    event = 'shake';
  } else {
    game.message = game.combo > 1
      ? `+${points} — "${word.toUpperCase()}" ×${game.combo} combo!`
      : `+${points} — "${word.toUpperCase()}"`;
    game.messageKind = 'good';
  }
  return event;
}

/** Clear the current trace without submitting. */
export function clearSelection(game) {
  game.selection = [];
}

/** Advance the clock by `dt` seconds; the round ends at zero. */
export function tick(game, dt) {
  if (game.screen !== SCREEN_PLAY) return null;
  game.elapsed += dt;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.comboTimer > 0) {
    game.comboTimer = Math.max(0, game.comboTimer - dt);
    if (game.comboTimer === 0) game.combo = 0;
  }
  if (game.timeLeft === 0) {
    game.screen = SCREEN_OVER;
    game.won = game.score >= game.target;
    game.message = game.won
      ? `You beat the ${game.target} target — Wordfall champion!`
      : `So close — ${game.target - game.score} points short of the target.`;
    game.messageKind = game.won ? 'good' : 'bad';
    return game.won ? 'win' : 'lose';
  }
  return null;
}

/** One hint: the longest word the board currently holds. */
export function hintWord(game) {
  const found = findWord(game.board);
  return found ? found.word.toUpperCase() : null;
}

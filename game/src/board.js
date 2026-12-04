// The letter board: a 6 x 6 grid of tiles. Words are traced along adjacent
// tiles (8 directions, no tile twice); a scored word's tiles vanish, the
// tiles above tumble down and fresh letters rain in from the top.
import { GRID, MIN_WORD, PLANTED_WORDS } from './config.js';
import { FILLER_BAG, WORDS_BY_LENGTH, WORD_SET, MAX_WORD } from './words.js';
import { intBetween, pick } from './random.js';

const DIRECTIONS = [
  [-1, -1], [0, -1], [1, -1],
  [-1, 0], [1, 0],
  [-1, 1], [0, 1], [1, 1],
];

/** A board cell: its letter and where it sits. Row 0 is the top. */
function makeCell(letter, row, col) {
  return { letter, row, col, id: row * GRID + col };
}

export function createBoard(random) {
  const cells = [];
  for (let row = 0; row < GRID; row += 1) {
    cells[row] = [];
    for (let col = 0; col < GRID; col += 1) {
      cells[row][col] = makeCell(pick(random, FILLER_BAG), row, col);
    }
  }
  const board = { cells, random };
  plantWords(board, PLANTED_WORDS);
  return board;
}

/** A random filler letter from the frequency bag. */
function fillerLetter(board) {
  return pick(board.random, FILLER_BAG);
}

/**
 * Lay a word along a random walk on the board (no tile twice), so a fresh
 * board always opens with words a player can find. A word that cannot fit
 * after a few tries is skipped.
 */
function plantWord(board, word) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const startRow = intBetween(board.random, 0, GRID);
    const startCol = intBetween(board.random, 0, GRID);
    const path = [[startRow, startCol]];
    let row = startRow;
    let col = startCol;
    let ok = true;
    for (let step = 1; step < word.length; step += 1) {
      const options = DIRECTIONS
        .map(([dr, dc]) => [row + dr, col + dc])
        .filter(([r, c]) => r >= 0 && r < GRID && c >= 0 && c < GRID
          && !path.some(([pr, pc]) => pr === r && pc === c));
      if (options.length === 0) { ok = false; break; }
      [row, col] = pick(board.random, options);
      path.push([row, col]);
    }
    if (!ok) continue;
    path.forEach(([r, c], index) => {
      board.cells[r][c] = makeCell(word[index].toUpperCase(), r, c);
    });
    return true;
  }
  return false;
}

function plantWords(board, count) {
  const lengths = [4, 5, 3, 6, 4, 5, 7, 3, 6, 5];
  for (let index = 0; index < count; index += 1) {
    const length = lengths[index % lengths.length];
    const words = WORDS_BY_LENGTH[length] ?? [];
    if (words.length === 0) continue;
    plantWord(board, pick(board.random, words));
  }
}

/** The tile at (row, col), or null outside the board. */
export function cellAt(board, row, col) {
  if (row < 0 || row >= GRID || col < 0 || col >= GRID) return null;
  return board.cells[row][col];
}

/** True when two tiles touch (8 directions), including diagonally. */
export function adjacent(a, b) {
  return Math.abs(a.row - b.row) <= 1 && Math.abs(a.col - b.col) <= 1
    && !(a.row === b.row && a.col === b.col);
}

/** The word spelled by a path of tiles, lower-case. */
export function pathWord(path) {
  return path.map((cell) => cell.letter.toLowerCase()).join('');
}

/** True when the path spells a word the dictionary accepts. */
export function isWord(path) {
  return path.length >= MIN_WORD && WORD_SET.has(pathWord(path));
}

/**
 * Clear the tiles of a scored word: each column's tiles above the gap fall
 * down and fresh letters rain in at the top. Returns the letters that fell
 * in, so the renderer can animate them.
 */
export function clearPath(board, path) {
  const byColumn = new Map();
  for (const cell of path) {
    if (!byColumn.has(cell.col)) byColumn.set(cell.col, []);
    byColumn.get(cell.col).push(cell.row);
  }
  const rained = [];
  for (const [col, rows] of byColumn) {
    rows.sort((a, b) => a - b);
    for (const row of rows) {
      for (let r = row; r > 0; r -= 1) {
        board.cells[r][col] = board.cells[r - 1][col];
        board.cells[r][col].row = r;
        // A cell keeps its column when it falls, but its id names its
        // position: refresh it so id always matches where the cell sits.
        board.cells[r][col].id = r * GRID + col;
      }
      const fresh = makeCell(fillerLetter(board), 0, col);
      board.cells[0][col] = fresh;
      rained.push(fresh);
    }
  }
  return rained;
}

/** Scramble one random row with fresh letters: the SHAKE after every 4th word. */
export function scrambleRow(board) {
  const row = intBetween(board.random, 0, GRID);
  for (let col = 0; col < GRID; col += 1) {
    board.cells[row][col] = makeCell(fillerLetter(board), row, col);
  }
  return row;
}

/**
 * Find one playable word on the board, longest first: a depth-first walk
 * over adjacent tiles, pruning on the dictionary's prefixes. Used by the
 * screenshot autopilot and the hint button; the player never sees it.
 */
export function findWord(board, minLength = MIN_WORD) {
  const prefixes = new Set();
  for (const word of WORD_SET) {
    for (let end = 1; end < word.length; end += 1) prefixes.add(word.slice(0, end));
  }
  let best = null;
  function walk(row, col, path, word) {
    const cell = board.cells[row][col];
    const next = word + cell.letter.toLowerCase();
    if (next.length > MAX_WORD) return;
    if (next.length >= minLength && WORD_SET.has(next)) {
      if (best === null || next.length > best.word.length) {
        best = { word: next, path: [...path, cell] };
      }
    }
    if (next.length === MAX_WORD || !prefixes.has(next)) return;
    for (const [dr, dc] of DIRECTIONS) {
      const r = row + dr;
      const c = col + dc;
      if (r < 0 || r >= GRID || c < 0 || c >= GRID) continue;
      if (path.some((p) => p.row === r && p.col === c)) continue;
      walk(r, c, [...path, cell], next);
    }
  }
  for (let row = 0; row < GRID; row += 1) {
    for (let col = 0; col < GRID; col += 1) walk(row, col, [], '');
  }
  return best;
}

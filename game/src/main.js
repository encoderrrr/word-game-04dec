// Boot and the one loop: input is read as it happens, the clock advances in
// real time, and the renderer repaints what is there. The game moves between
// four screens: title, play, paused and game over.
//
// ?seed=N fixes the dealt board. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it once and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, GRID } from './config.js';
import { createRandom } from './random.js';
import { createAudio, playSound } from './audio.js';
import { createGame, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, clearSelection, hintWord, startRound, submitWord, tick, toggleTile } from './game.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const audio = createAudio();
const game = createGame(createRandom(seed));
const renderer = createRenderer(document.getElementById('app'));
const statusEl = document.getElementById('status');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

let best = readBest();
/** The keyboard cursor's tile, for tracing a word without a mouse. */
let cursor = { row: 2, col: 2 };

function refreshCursor() {
  renderer.tiles.forEach((tile) => tile.classList.remove('cursor'));
  if (game.screen === SCREEN_PLAY) {
    renderer.tiles[cursor.row * GRID + cursor.col].classList.add('cursor');
  }
}

function soundFor(event) {
  if (event) playSound(audio, event);
}

function start() {
  startRound(game);
  cursor = { row: 2, col: 2 };
  soundFor('tick');
  renderer.draw(game, best);
  refreshCursor();
}

function endRound(event) {
  if (game.score > best) {
    best = game.score;
    saveBest(best);
  }
  soundFor(event);
}

function submit() {
  soundFor(submitWord(game));
  renderer.draw(game, best);
}

function wireButtons() {
  document.getElementById('start-btn').addEventListener('click', start);
  document.getElementById('again-btn').addEventListener('click', start);
  document.getElementById('resume-btn').addEventListener('click', () => {
    game.screen = SCREEN_PLAY;
    renderer.draw(game, best);
    refreshCursor();
  });
  document.getElementById('submit-btn').addEventListener('click', submit);
  document.getElementById('clear-btn').addEventListener('click', () => {
    clearSelection(game);
    renderer.draw(game, best);
  });
  document.getElementById('hint-btn').addEventListener('click', () => {
    const hint = hintWord(game);
    game.message = hint ? `Try "${hint}" — trace it on the board.` : 'No word found — wait for the next shake.';
    game.messageKind = '';
    renderer.draw(game, best);
  });
}

function wireTiles() {
  let dragging = false;
  for (const tile of renderer.tiles) {
    tile.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      if (game.screen !== SCREEN_PLAY) return;
      dragging = true;
      const row = Number(tile.dataset.row);
      const col = Number(tile.dataset.col);
      soundFor(toggleTile(game, game.board.cells[row][col]));
      cursor = { row, col };
      renderer.draw(game, best);
      refreshCursor();
    });
    tile.addEventListener('pointerenter', (event) => {
      if (!dragging || game.screen !== SCREEN_PLAY || event.buttons === 0) return;
      const row = Number(tile.dataset.row);
      const col = Number(tile.dataset.col);
      const cell = game.board.cells[row][col];
      if (game.selection.some((c) => c.row === row && c.col === col)) return;
      soundFor(toggleTile(game, cell));
      cursor = { row, col };
      renderer.draw(game, best);
      refreshCursor();
    });
  }
  window.addEventListener('pointerup', () => { dragging = false; });
}

function wireKeyboard() {
  window.addEventListener('keydown', (event) => {
    if (shot) return;
    const key = event.key;
    if (key === 'm' || key === 'M') {
      audio.muted = !audio.muted;
      game.muted = audio.muted;
      game.message = audio.muted ? 'Sound off (M to turn back on).' : 'Sound on.';
      game.messageKind = '';
      renderer.draw(game, best);
      return;
    }
    if (game.screen === SCREEN_TITLE && (key === 'Enter' || key === ' ')) {
      event.preventDefault();
      start();
      return;
    }
    if (game.screen === SCREEN_OVER && (key === 'r' || key === 'R' || key === 'Enter')) {
      start();
      return;
    }
    if (key === 'p' || key === 'P') {
      if (game.screen === SCREEN_PLAY) game.screen = SCREEN_PAUSED;
      else if (game.screen === SCREEN_PAUSED) game.screen = SCREEN_PLAY;
      renderer.draw(game, best);
      refreshCursor();
      return;
    }
    if (game.screen !== SCREEN_PLAY) return;
    if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight') {
      event.preventDefault();
      if (key === 'ArrowUp') cursor.row = Math.max(0, cursor.row - 1);
      if (key === 'ArrowDown') cursor.row = Math.min(GRID - 1, cursor.row + 1);
      if (key === 'ArrowLeft') cursor.col = Math.max(0, cursor.col - 1);
      if (key === 'ArrowRight') cursor.col = Math.min(GRID - 1, cursor.col + 1);
      refreshCursor();
      return;
    }
    if (key === ' ' || key === 'Spacebar') {
      event.preventDefault();
      soundFor(toggleTile(game, game.board.cells[cursor.row][cursor.col]));
      renderer.draw(game, best);
      refreshCursor();
      return;
    }
    if (key === 'Backspace') {
      event.preventDefault();
      game.selection.pop();
      renderer.draw(game, best);
      return;
    }
    if (key === 'Escape') {
      clearSelection(game);
      renderer.draw(game, best);
      return;
    }
    if (key === 'Enter') {
      event.preventDefault();
      submit();
    }
  });
}

function runShot(name) {
  const scene = stageShot(name, game);
  best = scene.best;
  renderer.draw(game, best);
  window.__shotReady = true;
}

function runGame() {
  wireButtons();
  wireTiles();
  wireKeyboard();
  renderer.draw(game, best);
  refreshCursor();
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    const event = tick(game, dt);
    if (event) endRound(event);
    renderer.draw(game, best);
    refreshCursor();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Exposed for the play-test driver: the live state, never for the player.
window.__game = game;
window.__best = () => best;

if (shot) runShot(shot);
else runGame();

// Wordfall's renderer: the game is DOM, not canvas, so every letter stays
// crisp at any size. Tiles are built once; draw() only updates what changed:
// letters, selection order, the clock, the score, the word list, the message
// and which overlay (title, pause, game over) is on top.
import { GRID } from './config.js';
import { SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, selectionWord } from './game.js';

function formatTime(seconds) {
  const total = Math.ceil(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function createRenderer(root) {
  const boardEl = root.querySelector('#board');
  const tiles = [];
  for (let row = 0; row < GRID; row += 1) {
    for (let col = 0; col < GRID; col += 1) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'tile';
      tile.dataset.row = String(row);
      tile.dataset.col = String(col);
      tile.setAttribute('aria-label', `Tile row ${row + 1} column ${col + 1}`);
      boardEl.appendChild(tile);
      tiles.push(tile);
    }
  }

  const els = {
    time: root.querySelector('#time'),
    score: root.querySelector('#score'),
    target: root.querySelector('#target'),
    combo: root.querySelector('#combo'),
    message: root.querySelector('#message'),
    currentWord: root.querySelector('#current-word'),
    found: root.querySelector('#found'),
    foundCount: root.querySelector('#found-count'),
    title: root.querySelector('#title-screen'),
    pause: root.querySelector('#pause-screen'),
    over: root.querySelector('#over-screen'),
    overTitle: root.querySelector('#over-title'),
    overMessage: root.querySelector('#over-message'),
    finalScore: root.querySelector('#final-score'),
    finalTarget: root.querySelector('#final-target'),
    finalWords: root.querySelector('#final-words'),
    finalBestWord: root.querySelector('#final-best-word'),
    finalAccuracy: root.querySelector('#final-accuracy'),
    best: root.querySelector('#best'),
    bestOver: root.querySelector('#best-over'),
    // #status sits outside #app (it is read aloud, never shown), so it is
    // fetched from the document, not from the app root.
    status: document.getElementById('status'),
  };

  let lastShakeRow = -1;

  /** Repaint the whole screen from `game`; `best` is the saved best score. */
  function draw(game, best) {
    els.time.textContent = formatTime(game.timeLeft);
    els.time.classList.toggle('low', game.timeLeft <= 15 && game.screen === SCREEN_PLAY);
    els.score.textContent = String(game.score);
    els.target.textContent = String(game.target);
    els.combo.textContent = game.combo > 1 ? `×${game.combo}` : '—';

    const selected = new Map();
    game.selection.forEach((cell, index) => selected.set(cell.row * GRID + cell.col, index + 1));
    for (let row = 0; row < GRID; row += 1) {
      for (let col = 0; col < GRID; col += 1) {
        const tile = tiles[row * GRID + col];
        const cell = game.board.cells[row][col];
        // The key is the tile's position on the board, never the cell's id:
        // cells keep the id they were dealt with when they tumble down.
        const key = row * GRID + col;
        tile.textContent = cell.letter;
        tile.classList.toggle('selected', selected.has(key));
        tile.dataset.order = selected.has(key) ? String(selected.get(key)) : '';
        tile.classList.toggle('shake-row', game.shakeRow === row && game.shakeRow !== lastShakeRow);
      }
    }
    if (game.shakeRow !== lastShakeRow) lastShakeRow = game.shakeRow;

    const word = selectionWord(game);
    els.currentWord.textContent = word === '' ? '—' : word;
    els.message.textContent = game.message;
    els.message.className = game.messageKind;

    els.foundCount.textContent = String(game.wordsFound.length);
    els.found.innerHTML = game.wordsFound
      .slice(0, 24)
      .map((entry) => `<li>${entry.word}<span>+${entry.points}</span></li>`)
      .join('');

    els.title.hidden = game.screen !== SCREEN_TITLE;
    els.pause.hidden = game.screen !== SCREEN_PAUSED;
    els.over.hidden = game.screen !== SCREEN_OVER;
    if (game.screen === SCREEN_OVER) {
      els.overTitle.textContent = game.won ? 'YOU WIN!' : "TIME'S UP!";
      els.overMessage.textContent = game.message;
      els.finalScore.textContent = String(game.score);
      els.finalTarget.textContent = String(game.target);
      els.finalWords.textContent = String(game.wordsFound.length);
      els.finalBestWord.textContent = game.bestWord ?? '—';
      els.finalAccuracy.textContent = game.attempts === 0
        ? '—'
        : `${Math.round((100 * game.validAttempts) / game.attempts)}%`;
      els.bestOver.textContent = String(best);
    }
    if (game.screen === SCREEN_TITLE) els.best.textContent = String(best);

    if (game.screen === SCREEN_PLAY) {
      els.status.textContent = `Score ${game.score} of ${game.target}, ${formatTime(game.timeLeft)} left.`;
    }
  }

  return { draw, tiles };
}

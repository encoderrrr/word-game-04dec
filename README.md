[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/encoderrrr/word-game-04dec/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/encoderrrr/word-game-04dec/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Wordfall

A small, complete, original word game that runs in a desktop browser from
static files — no install, no network. Entry for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## How to play

Serve `game/` with any static server and open `index.html`
(`node serve.ts`, then http://localhost:8080).

**Trace a word** — click or drag through touching tiles (up, down, sideways
or diagonal), 3 letters or more, then press **SPELL IT!** (or Enter).

**The twist: the board is alive.** A word you spell vanishes, the letters
above **tumble down** and fresh letters rain in — every word reshapes the
board, so no two rounds play the same.

**Combo:** spell another word within 10 seconds to multiply your points,
up to ×3.

**SHAKE:** every 4th word scrambles a whole row — new letters, new words,
new trouble.

**Win:** reach **400 points in 2 minutes**. Longer words score more, and
rare letters (J K Q X Z) earn a bonus.

**Controls** — mouse: click or drag tiles; keyboard: arrows move, Space
picks a tile, Backspace undoes, Enter spells the word, P pauses, M mutes,
R restarts.

## Files

- `game/` — the playable game as static files (`index.html`, `style.css`,
  `src/`): the board, the rules, the renderer, the sounds, the word list
- `screenshots/` — real renders of the game's own code: title, a round in
  progress, the end of a round
- `main.ts` — the entry program: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with `buildDossier`
- `vendor/makefun-game.ts` — the dossier house's library, unchanged from the kit

## License

MIT — see [LICENSE](LICENSE).

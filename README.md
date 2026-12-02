# Gridiron Grid

A responsive, no-build NFL Immaculate Grid-style trivia game. Open `index.html` in a browser or enable GitHub Pages for the repository.

## Play

- Select a square, enter a player name, and submit.
- Correct answers fill the square; wrong answers consume a guess.
- Players cannot be used twice. The score is recorded after nine guesses, while play can continue to finish the board.
- A daily challenge rotates at 6:00 AM Eastern Time. Your in-progress daily game is saved in browser local storage.

## Notes

This is a front-end starter and uses a small hand-curated answer set for its rotating sample grids, not a complete NFL player/stat database. The accepted answers and rarity points live in `game.js` and are intentionally easy to extend. Rarity values are illustrative game values, not official or externally sourced answer-frequency data. For a production release, connect a maintained, licensed player/stat source and validate every answer against the full eligibility rules.

There are no dependencies or build steps. Google Fonts are optional; the page falls back to system sans-serif fonts if they cannot load.

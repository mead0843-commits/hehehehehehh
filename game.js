const GRIDS = [
  {
    name: 'West Coast Legends',
    rows: ['San Francisco 49ers', 'Green Bay Packers', 'Kansas City Chiefs'],
    cols: ['Super Bowl Champ', 'Hall of Fame', '1,000+ Yds Rushing'],
    answers: [
      [ ['Jerry Rice', 'Joe Montana', 'Steve Young', 'Roger Craig'], ['Jerry Rice', 'Joe Montana', 'Steve Young', 'Ronnie Lott'], ['Frank Gore', 'Roger Craig'] ],
      [ ['Aaron Rodgers', 'Brett Favre', 'Bart Starr', 'Paul Hornung'], ['Brett Favre', 'Bart Starr', 'Reggie White', 'Paul Hornung'], ['Ahman Green', 'Ryan Grant', 'Eddie Lacy'] ],
      [ ['Patrick Mahomes', 'Len Dawson', 'Tony Gonzalez', 'Marcus Allen'], ['Tony Gonzalez', 'Willie Lanier', 'Bobby Bell', 'Marcus Allen'], ['Jamaal Charles', 'Priest Holmes', 'Larry Johnson'] ]
    ],
    rarity: { 'Jerry Rice': 2, 'Joe Montana': 3, 'Steve Young': 6, 'Roger Craig': 14, 'Ronnie Lott': 7, 'Frank Gore': 11, 'Aaron Rodgers': 3, 'Brett Favre': 4, 'Bart Starr': 13, 'Paul Hornung': 18, 'Reggie White': 7, 'Ahman Green': 17, 'Ryan Grant': 24, 'Eddie Lacy': 20, 'Patrick Mahomes': 2, 'Len Dawson': 19, 'Tony Gonzalez': 5, 'Marcus Allen': 8, 'Willie Lanier': 24, 'Bobby Bell': 20, 'Jamaal Charles': 9, 'Priest Holmes': 12, 'Larry Johnson': 16 }
  },
  {
    name: 'Championship Era',
    rows: ['Dallas Cowboys', 'Pittsburgh Steelers', 'New England Patriots'],
    cols: ['Hall of Fame', '1,000+ Yds Receiving', 'Super Bowl Champ'],
    answers: [
      [ ['Troy Aikman', 'Emmitt Smith', 'Michael Irvin', 'Randy White'], ['Michael Irvin', 'Jason Witten', 'Dez Bryant', 'CeeDee Lamb'], ['Troy Aikman', 'Emmitt Smith', 'Michael Irvin', 'Roger Staubach'] ],
      [ ['Terry Bradshaw', 'Franco Harris', 'Mean Joe Greene', 'Jerome Bettis'], ['Antonio Brown', 'Hines Ward', 'John Stallworth', 'Lynn Swann'], ['Terry Bradshaw', 'Hines Ward', 'Franco Harris', 'Lynn Swann'] ],
      [ ['Randy Moss', 'Ty Law', 'Richard Seymour', 'Tom Brady'], ['Wes Welker', 'Randy Moss', 'Julian Edelman', 'Rob Gronkowski'], ['Tom Brady', 'Rob Gronkowski', 'Julian Edelman', 'Devin McCourty'] ]
    ],
    rarity: { 'Troy Aikman': 4, 'Emmitt Smith': 4, 'Michael Irvin': 7, 'Randy White': 15, 'Jason Witten': 9, 'Dez Bryant': 8, 'CeeDee Lamb': 5, 'Roger Staubach': 10, 'Terry Bradshaw': 5, 'Franco Harris': 8, 'Mean Joe Greene': 14, 'Jerome Bettis': 5, 'Antonio Brown': 4, 'Hines Ward': 9, 'John Stallworth': 17, 'Lynn Swann': 12, 'Randy Moss': 4, 'Ty Law': 12, 'Richard Seymour': 14, 'Tom Brady': 1, 'Wes Welker': 11, 'Julian Edelman': 6, 'Rob Gronkowski': 3, 'Devin McCourty': 8 }
  },
  {
    name: 'Northwest & West',
    rows: ['Seattle Seahawks', 'Los Angeles Rams', 'Las Vegas Raiders'],
    cols: ['Hall of Fame', 'Pro Bowl', '1,000+ Yds Rushing'],
    answers: [
      [ ['Steve Largent', 'Walter Jones', 'Cortez Kennedy', 'Kenny Easley'], ['Marshawn Lynch', 'Russell Wilson', 'Steve Largent', 'Shaun Alexander'], ['Shaun Alexander', 'Marshawn Lynch', 'Chris Carson'] ],
      [ ['Eric Dickerson', 'Marshall Faulk', 'Jack Youngblood', 'Orlando Pace'], ['Marshall Faulk', 'Kurt Warner', 'Isaac Bruce', 'Aaron Donald'], ['Steven Jackson', 'Eric Dickerson', 'Marshall Faulk'] ],
      [ ['Howie Long', 'Tim Brown', 'Marcus Allen', 'Charles Woodson'], ['Tim Brown', 'Marcus Allen', 'Derek Carr', 'Khalil Mack'], ['Marcus Allen', 'Bo Jackson', 'Josh Jacobs'] ]
    ],
    rarity: { 'Steve Largent': 11, 'Walter Jones': 15, 'Cortez Kennedy': 17, 'Kenny Easley': 22, 'Marshawn Lynch': 3, 'Russell Wilson': 2, 'Shaun Alexander': 9, 'Chris Carson': 16, 'Eric Dickerson': 5, 'Marshall Faulk': 3, 'Jack Youngblood': 19, 'Orlando Pace': 12, 'Kurt Warner': 4, 'Isaac Bruce': 8, 'Aaron Donald': 2, 'Steven Jackson': 10, 'Howie Long': 6, 'Tim Brown': 5, 'Marcus Allen': 5, 'Charles Woodson': 4, 'Derek Carr': 5, 'Khalil Mack': 5, 'Bo Jackson': 8, 'Josh Jacobs': 7 }
  }
];

const ET_DATE = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' });
const todayKey = ET_DATE.format(new Date());
const DAY_MS = 86400000;
const epochDay = Math.floor(Date.UTC(...todayKey.split('-').map((part, i) => i === 1 ? Number(part) - 1 : Number(part))) / DAY_MS);
const grid = GRIDS[((epochDay % GRIDS.length) + GRIDS.length) % GRIDS.length];
const storageKey = `gridiron-grid-${todayKey}`;
const state = loadState();
let selected = null;

const gridEl = document.querySelector('#game-grid');
const input = document.querySelector('#player-input');
const feedback = document.querySelector('#feedback');
const form = document.querySelector('#guess-form');

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && stored.gridName === grid.name) return stored;
  } catch (_) { /* Start a fresh daily game if saved data is malformed. */ }
  return { gridName: grid.name, guesses: 0, correct: 0, rarity: 0, solved: {}, used: [], misses: {}, scored: false, finalScore: null, finalRarity: null };
}
function saveState() { localStorage.setItem(storageKey, JSON.stringify(state)); }
function cellKey(r, c) { return `${r}-${c}`; }
function render() {
  document.querySelector('#today-date').textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date());
  document.querySelector('#grid-name').textContent = grid.name;
  gridEl.innerHTML = '';
  const corner = document.createElement('div'); corner.className = 'grid-cell corner'; gridEl.append(corner);
  grid.cols.forEach(title => { const el = document.createElement('div'); el.className = 'grid-cell header-cell'; el.setAttribute('role','columnheader'); el.innerHTML = `<span class="cell-title">${escapeHtml(title)}</span>`; gridEl.append(el); });
  grid.rows.forEach((row, r) => {
    const head = document.createElement('div'); head.className = 'grid-cell header-cell'; head.setAttribute('role','rowheader'); head.innerHTML = `<span class="cell-title">${escapeHtml(row)}</span>`; gridEl.append(head);
    grid.cols.forEach((col, c) => {
      const key = cellKey(r,c), el = document.createElement('div');
      el.className = 'grid-cell' + (state.solved[key] ? ' is-correct' : '') + (state.misses[key] ? ' is-missed' : '') + (selected === key ? ' is-selected' : '');
      el.setAttribute('role','gridcell');
      if (state.solved[key]) el.innerHTML = `<span class="answer-name">${escapeHtml(state.solved[key])}</span><span class="cell-check">✓ MATCH</span>`;
      else { el.innerHTML = `<span class="cell-title">${escapeHtml(row)}<br><span style="color:#809184">×</span><br>${escapeHtml(col)}</span>`; const button = document.createElement('button'); button.type = 'button'; button.setAttribute('aria-label', `${row} and ${col}`); button.disabled = false; button.addEventListener('click', () => selectCell(r,c)); el.append(button); }
      gridEl.append(el);
    });
  });
  updateStats();
  if (state.scored) showScore();
}
function selectCell(r,c) {
  const key = cellKey(r,c);
  if (state.solved[key]) { setFeedback('That square is already complete. Pick another open square.', 'info'); return; }
  selected = key;
  document.querySelector('#selected-label').textContent = `${grid.rows[r]} × ${grid.cols[c]}`;
  document.querySelector('#player-input').focus();
  render();
}
function normalize(text) { return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,''); }
function submitGuess(event) {
  event.preventDefault();
  if (!selected) { setFeedback('Choose an open square first.', 'info'); return; }
  const name = input.value.trim();
  if (!name) return;
  const key = selected;
  if (state.solved[key]) { setFeedback('That square is already complete. Choose another.', 'info'); return; }
  const canonical = grid.answers[Number(key[0])][Number(key[2])].find(answer => normalize(answer) === normalize(name));
  const used = state.used.some(player => normalize(player) === normalize(name));
  if (used) { setFeedback(`${name} has already been used. Each player can only fill one square.`, 'error'); return; }
  state.guesses += 1;
  if (canonical) {
    state.solved[key] = canonical;
    state.used.push(canonical);
    state.correct += 1;
    const points = grid.rarity[canonical] || 5;
    state.rarity += points;
    setFeedback(`That's a match — ${canonical} qualifies! +${points} rarity points.`, 'success');
    selected = null;
    document.querySelector('#selected-label').textContent = 'Choose a square';
  } else {
    state.misses[key] = (state.misses[key] || 0) + 1;
    setFeedback(`No match for “${name}” in this square. Try another player or square.`, 'error');
  }
  input.value = '';
  if (state.guesses >= 9 && !state.scored) finishScore();
  if (Object.keys(state.solved).length === 9 && !state.scored) finishScore();
  saveState(); render();
}
function finishScore() {
  state.scored = true;
  state.finalScore = state.correct;
  state.finalRarity = state.rarity;
  setFeedback('Your scored guesses are locked in. Keep playing to complete the grid — extra guesses won’t change your score.', 'info');
}
function showScore() {
  const card = document.querySelector('#score-card'); card.hidden = false;
  document.querySelector('#final-score').textContent = `${state.finalScore} / 9`;
  document.querySelector('#final-rarity').textContent = state.finalRarity;
  document.querySelector('#score-message').textContent = state.finalScore === 9 ? 'Perfect grid! What a clean sweep.' : state.finalScore >= 6 ? 'Strong showing. Can you finish the remaining squares?' : 'Keep at it — you can still fill the grid without affecting your score.';
}
function updateStats() {
  document.querySelector('#guess-count').textContent = Math.min(state.guesses, 9);
  document.querySelector('#correct-count').textContent = state.correct;
  document.querySelector('#rarity-count').textContent = state.rarity;
  document.querySelector('#remaining-count').textContent = Math.max(0, 9 - state.guesses);
  document.querySelector('#submit-guess').disabled = false;
}
function setFeedback(message, type='') { feedback.textContent = message; feedback.className = `feedback ${type}`.trim(); }
function escapeHtml(text) { return String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
form.addEventListener('submit', submitGuess);
document.querySelector('#reset-game').addEventListener('click', () => {
  if (!window.confirm('Start over? Your guesses for today will be erased.')) return;
  localStorage.removeItem(storageKey);
  location.reload();
});
render();

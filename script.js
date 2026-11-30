const board = document.getElementById('board');
const page = document.querySelector('.page');
const track = document.getElementById('track');
const start = document.getElementById('start');
const end = document.getElementById('end');
const statusEl = document.getElementById('status');
const overlay = document.getElementById('complete');

const TIME_LIMIT = 20; // seconds. Set to 0 to turn the timer off

let playing = false;
let won = false;
let attempts = 0;
let timerId = null;
let timeLeft = TIME_LIMIT;

const under = (e) => document.elementFromPoint(e.clientX, e.clientY);

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function startTimer() {
  timeLeft = TIME_LIMIT;
  statusEl.textContent = `Stay on the path… ⏱ ${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      fail("Time's up! ⏰");
      return;
    }
    statusEl.textContent = `Stay on the path… ⏱ ${timeLeft}s`;
  }, 1000);
}

function shake() {
  page.classList.remove('shake');
  void page.offsetWidth; // forces the animation to restart
  page.classList.add('shake');
  if (navigator.vibrate) navigator.vibrate(200);
}

function fail(msg = 'Oops, you left the path! 😅') {
  if (!playing) return;
  playing = false;
  stopTimer();
  attempts++;
  statusEl.textContent = `${msg} Back to START (attempts: ${attempts})`;
  shake();
}

function win() {
  won = true;
  playing = false;
  stopTimer();
  statusEl.textContent = `You did it in ${attempts + 1} attempt${attempts ? 's' : ''}! 🎉`;
  overlay.classList.remove('hidden');
}

function check(e) {
  if (won) return;
  const el = under(e);
  if (!playing) {
    if (el === start) {
      playing = true;
      if (TIME_LIMIT) startTimer();
      else statusEl.textContent = 'Stay on the path…';
    }
    return;
  }
  if (el !== track && el !== start && el !== end) fail();
}

board.addEventListener('pointermove', check);
board.addEventListener('pointerdown', check);
board.addEventListener('pointerleave', () => { if (playing && !won) fail(); });

page.addEventListener('animationend', () => page.classList.remove('shake'));

window.addEventListener('pointerup', (e) => {
  if (!playing || won) return;
  under(e) === end ? win() : fail();
});
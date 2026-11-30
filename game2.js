// Swap any emoji for a photo path, e.g. 'images/photo1.jpg'
const items = ['images/cat1.jpg',
                'images/cat2.jpg',
                'images/cat3.jpg',
                'images/cat4.jpg',
                'images/cat5.jpg',
                'images/cat7.jpg',];
const TIME_LIMIT = 15; // seconds

const page = document.querySelector('.page');
const grid = document.getElementById('grid');
const statusEl = document.getElementById('status');
const timerEl = document.getElementById('timer');
const movesEl = document.getElementById('moves');
const retryBtn = document.getElementById('retry');
const overlay = document.getElementById('complete');
const deck = [...items, ...items].sort(() => Math.random() - 0.5);
const isImage = (v) => /\.(jpe?g|png|webp|gif)$/i.test(v);

let first = null, lock = false, moves = 0, matched = 0;
let timeLeft = TIME_LIMIT, timerId = null, started = false, over = false;

timerEl.textContent = TIME_LIMIT;

deck.forEach((value) => {
  const card = document.createElement('button');
  card.className = 'card';
  card.dataset.value = value;
  card.innerHTML = `<span class="face">${isImage(value) ? `<img src="${value}" alt="">` : value}</span>`;
  card.addEventListener('click', () => flip(card));
  grid.appendChild(card);
});

function startTimer() {
  started = true;
  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) lose();
  }, 1000);
}

function shake() {
  page.classList.remove('shake');
  void page.offsetWidth; // forces the animation to restart
  page.classList.add('shake');
  if (navigator.vibrate) navigator.vibrate(200);
}

function lose() {
  clearInterval(timerId);
  over = true;
  statusEl.textContent = "THE KITTIES RAN AWAYY!!";
  retryBtn.classList.remove('hidden');
  shake()
}

function win() {
  clearInterval(timerId);
  over = true;
  statusEl.textContent = `Only took you ${moves} moves and ${timeLeft}s left!`;
  overlay.classList.remove('hidden');
}

retryBtn.addEventListener('click', () => location.reload());

function flip(card) {
  if (over || lock || card === first || card.classList.contains('matched')) return;
  if (!started) startTimer();

  card.classList.add('flipped');
  if (!first) { first = card; return; }

  moves++;
  movesEl.textContent = moves;

  if (first.dataset.value === card.dataset.value) {
    first.classList.replace('flipped', 'matched');
    card.classList.replace('flipped', 'matched');
    first = null;
    matched++;
    if (matched === items.length) win();
  } else {
    
    lock = true;
    setTimeout(() => {
      first.classList.remove('flipped');
      card.classList.remove('flipped');
      first = null;
      lock = false;
    }, 800);
  }
}
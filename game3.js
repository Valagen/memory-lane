// Edit these! answer = index of the correct option (0 = first)
const questions = [
  { q: 'When did we first text?', options: ['22 November 2026', '25 November 2026', '29 November 2026', '30 November 2026'], answer: 1 },
  { q: 'When did Zing enter our lives?', options: ['11 January 2026', '22 March 2026', '26 April 2026', '18 May 2026'], answer: 1 },
  { q: 'As of 30 November 2026, what was our total texts?', options: ['4449010', '4450120', '4450445', '4450523', '4450552'], answer: 2 },
];

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const statusEl = document.getElementById('status');
const next = document.getElementById('next');

let i = 0;

function show() {
  const { q, options, answer } = questions[i];
  questionEl.textContent = `${i + 1}/${questions.length}: ${q}`;
  optionsEl.innerHTML = '';
  statusEl.textContent = '';

  options.forEach((text, idx) => {
    const b = document.createElement('button');
    b.className = 'option';
    b.textContent = text;
    b.addEventListener('click', () => {
      if (idx === answer) {
        b.classList.add('right');
        optionsEl.querySelectorAll('button').forEach((x) => (x.disabled = true));
        statusEl.textContent = 'NO GRANDMA MEMORY HERE';
        i++;
        setTimeout(() => (i < questions.length ? show() : finish()), 900);
      } else {
        b.classList.add('wrong');
        b.disabled = true;
        statusEl.textContent = 'Maybe, it was another answer? O_O';
      }
    });
    optionsEl.appendChild(b);
  });
}

function finish() {
  questionEl.textContent = 'YOU REMEMBERED EVERYTHING! (I hope O_O)';
  optionsEl.innerHTML = '';
  statusEl.textContent = '';
  next.classList.remove('hidden');
}

show();
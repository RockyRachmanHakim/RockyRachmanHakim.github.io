let currentScore = 0;
let currentQuestion = {};
let playerName = '';
let level = 'easy';

function startGame() {
  playerName = document.getElementById('player-name').value || 'Guest';
  level = document.getElementById('level').value;
  currentScore = 0;
  document.getElementById('score').innerText = `Skor: ${currentScore}`;
  document.getElementById('start-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'block';
  nextQuestion();
}

function generateQuestion() {
  let num1, num2, operator, answer;

  switch(level) {
    case 'easy':
      num1 = Math.floor(Math.random() * 10);
      num2 = Math.floor(Math.random() * 10);
      break;
    case 'medium':
      num1 = Math.floor(Math.random() * 50);
      num2 = Math.floor(Math.random() * 50);
      break;
    case 'hard':
      num1 = Math.floor(Math.random() * 100);
      num2 = Math.floor(Math.random() * 100);
      break;
  }

  const ops = ['+', '-', '*', '/'];
  operator = ops[Math.floor(Math.random() * ops.length)];

  if (operator === '/') {
    answer = (num1 * num2) / num2;
    question = `${num1 * num2} / ${num2}`;
  } else {
    answer = eval(`${num1} ${operator} ${num2}`);
    question = `${num1} ${operator} ${num2}`;
  }

  answer = Math.round(answer * 10) / 10;

  return { question, answer };
}

function nextQuestion() {
  currentQuestion = generateQuestion();
  document.getElementById('question').innerText = `Berapa hasil dari: ${currentQuestion.question}?`;
  generateOptions();
}

function generateOptions() {
  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';
  let correct = currentQuestion.answer;
  let options = new Set([correct]);

  while (options.size < 4) {
    let fake = correct + Math.floor(Math.random() * 10 - 5);
    fake = Math.round(fake * 10) / 10;
    options.add(fake);
  }

  Array.from(options).sort(() => Math.random() - 0.5).forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected == currentQuestion.answer) {
    currentScore += 10;
    document.getElementById('correctSound').play();
  } else {
    document.getElementById('wrongSound').play();
    endGame();
    return;
  }

  document.getElementById('score').innerText = `Skor: ${currentScore}`;
  nextQuestion();
}

function endGame() {
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('end-screen').style.display = 'block';
  document.getElementById('final-score').innerText = `Skor Akhir: ${currentScore}`;
  saveToLeaderboard();
  showLeaderboard();
}

function restartGame() {
  document.getElementById('end-screen').style.display = 'none';
  document.getElementById('start-screen').style.display = 'block';
}

function saveToLeaderboard() {
  const data = JSON.parse(localStorage.getItem('leaderboard')) || [];
  data.push({ name: playerName, score: currentScore });
  data.sort((a, b) => b.score - a.score);
  localStorage.setItem('leaderboard', JSON.stringify(data.slice(0, 10)));
}

function showLeaderboard() {
  const data = JSON.parse(localStorage.getItem('leaderboard')) || [];
  const board = document.getElementById('leaderboard');
  board.innerHTML = '';
  data.forEach((entry, i) => {
    const li = document.createElement('li');
    li.textContent = `${i + 1}. ${entry.name} - ${entry.score}`;
    board.appendChild(li);
  });
}
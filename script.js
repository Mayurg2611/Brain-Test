// DOM elements
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const questionEl = document.getElementById("question");
const inputEl = document.getElementById("answerInput");
const feedbackEl = document.getElementById("feedback");
const hintEl = document.getElementById("hintText");
const scoreEl = document.getElementById("score");
const finalScoreEl = document.getElementById("finalScore");

const submitBtn = document.getElementById("submitBtn");
const hintBtn = document.getElementById("hintBtn");
const nextBtn = document.getElementById("nextBtn");

let current = 0;
let score = 0;

// Puzzle data
const puzzles = [
  {
    q: "What is 2 + 2?",
    a: "4",
    hint: "Simple math!",
  },
  {
    q: "I have keys but no locks. What am I?",
    a: "keyboard",
    hint: "You type on it every day.",
  },
  {
    q: "What has to be broken before you can use it?",
    a: "egg",
    hint: "Found in the kitchen.",
  },
  {
    q: "What goes up but never comes down?",
    a: "age",
    hint: "Think about birthdays.",
  },
  {
    q: "What has hands but can’t clap?",
    a: "clock",
    hint: "It tells time.",
  },
];

// Start Game
function startGame() {
  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  current = 0;
  score = 0;
  scoreEl.textContent = score;
  loadQuestion();
}

// Load next question
function loadQuestion() {
  const q = puzzles[current];
  questionEl.textContent = q.q;
  inputEl.value = "";
  feedbackEl.textContent = "";
  hintEl.textContent = "";
  nextBtn.classList.add("hidden");
}

// Check user answer
function checkAnswer() {
  const userAns = inputEl.value.trim().toLowerCase();
  const correctAns = puzzles[current].a.toLowerCase();
  if (userAns === correctAns) {
    feedbackEl.textContent = "✅ Correct!";
    feedbackEl.style.color = "#90ee90";
    score += 10;
    scoreEl.textContent = score;
    nextBtn.classList.remove("hidden");
  } else {
    feedbackEl.textContent = "❌ Wrong! Try again.";
    feedbackEl.style.color = "#ff6961";
  }
}

// Show hint
function showHint() {
  hintEl.textContent = "💡 Hint: " + puzzles[current].hint;
}

// Next question
function nextQuestion() {
  current++;
  if (current < puzzles.length) {
    loadQuestion();
  } else {
    endGame();
  }
}

// End Game
function endGame() {
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  finalScoreEl.textContent = score;
}

// Event listeners
document.getElementById("startBtn").addEventListener("click", startGame);
submitBtn.addEventListener("click", checkAnswer);
hintBtn.addEventListener("click", showHint);
nextBtn.addEventListener("click", nextQuestion);
document.getElementById("restartBtn").addEventListener("click", startGame);

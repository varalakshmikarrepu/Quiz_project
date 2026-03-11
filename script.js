const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "None"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "Java", "CSS", "Python"],
    answer: 2
  },
  {
    question: "Which of the following is NOT a programming language?",
    options: ["Python", "Java", "C", "HTML"],
    answer: 3   // ✅ HTML is NOT a programming language
  },
  {
    question: "Which symbol is used to terminate a statement in C?",
    options: [":", ".", ";", ","],
    answer: 2
  },
  {
    question: "Which data structure follows FIFO?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  timerEl.textContent = `Time Left: ${timeLeft}s`;

  startTimer();

  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(index);
    optionsEl.appendChild(btn);
  });
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function selectAnswer(index) {
  clearInterval(timer);

  if (index === questions[currentQuestion].answer) {
    score++;
  }

  nextQuestion();
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.querySelector(".quiz-container").style.display = "none";
  document.querySelector(".result-container").style.display = "block";

  document.getElementById("score").textContent =
    `You scored ${score} out of ${questions.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  document.querySelector(".quiz-container").style.display = "block";
  document.querySelector(".result-container").style.display = "none";

  loadQuestion();
}

loadQuestion();

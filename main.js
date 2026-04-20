const questions = [
  {
    question: "Siapa nama asli dari Firda Nanda?",
    answers: ["Nanang", "Nangruds", "Nangna"],
    correct: 1
  },
  {
    question: "Siapa itu Giman?",
    answers: ["Bapak Annis", "Bapak Nanda", "Pass"],
    correct: 0
  },
  {
    question: "Roamer jago di Indonesia?",
    answers: ["Kiboy", "Idok", "Bilbaggins"],
    correct: 2
  }
];

let current = 0;
let score = 0;
let answered = false;

function showQuestion() {
  answered = false;

  const q = questions[current];
  document.getElementById("question").innerText = q.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach((a, i) => {
    const btn = document.createElement("button");
    btn.innerText = a;

    btn.onclick = () => {
      if (answered) return;

      answered = true;

      if (i === q.correct) {
        btn.style.background = "green";
        score++;
      } else {
        btn.style.background = "red";
      }
    };

    answersDiv.appendChild(btn);
  });
}

function nextQuestion() {
  if (!answered) {
    alert("Jawab dulu woy!");
    return;
  }

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    document.getElementById("question").innerText = "Kuis Selesai!";
    document.getElementById("answers").innerHTML = "";
    document.getElementById("result").innerText = "Skor: " + score;

    document.getElementById("restartBtn").style.display = "block";
  }
}

function restartQuiz() {
  current = 0;
  score = 0;
  answered = false;

  document.getElementById("result").innerText = "";
  document.getElementById("restartBtn").style.display = "none";

  showQuestion();
}

showQuestion();
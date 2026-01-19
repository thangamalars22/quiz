const quizData = [
  {
    question: "Difference between HTML and HTML5?",
    options: [
      "HTML supports audio and video, HTML5 does not",
      "HTML5 introduces semantic elements and multimedia support",
      "HTML is newer than HTML5",
      "HTML5 does not support forms"
    ],
    correct: 1
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correct: 1
  },
  {
    question: "Which HTML tag is used to insert an image?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    correct: 1
  },
  {
    question: "Which attribute is used to provide alternate text for an image?",
    options: ["title", "alt", "src", "href"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById("question").innerText = q.question;

  for (let i = 0; i < 4; i++) {
    document.getElementById("opt" + i).innerText = q.options[i];
  }

  document.querySelectorAll('input[name="answer"]').forEach(r => r.checked = false);
}

function nextQuestion() {
  const radios = document.getElementsByName("answer");
  let selected = -1;

  radios.forEach(radio => {
    if (radio.checked) selected = parseInt(radio.value);
  });

  if (selected === -1) {
    alert("Please select an answer!");
    return;
  }

  if (selected === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML = `
      <h2>You scored ${score} / ${quizData.length}</h2>
      <button onclick="location.reload()">Restart Quiz</button>
    `;
  }
}

loadQuestion();

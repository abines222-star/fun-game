const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");

const questionText = document.getElementById("question-text");

const answersContainer = document.getElementById("answers-container");

const currentQuestionSpan = document.getElementById("current-question");

const totalQuestionsSpan = document.getElementById("total-questions");

const scoreSpan = document.getElementById("score");

const finalScoreSpan = document.getElementById("final-score");

const maxScoreSpan = document.getElementById("max-score");

const resultMessage = document.getElementById("result-message");

const restartButton = document.getElementById("restart-btn");

const progressBar = document.getElementById("progress");

const questions = [
  {
    question: "ஒரு கிணத்துல 10 தவளைங்க இருக்கு. அதுல 3 தவளைங்க செத்துப் போச்சு. இப்போ கிணத்துல மொத்தம் எத்தனை தவளைங்க இருக்கும்?",
    answers: ["7", "10", "3", "13"],
    correctAnswer: "10"
  },
  {
    question: "விஜய் அண்ணா பிப்ரவரி 2024-ல் தொடங்கிய, தற்போதைய ஆளுங்கட்சியான அவருடைய அரசியல் கட்சியின் அதிகாரப்பூர்வ பெயர் என்ன?",
    answers: ["மக்கள் முன்னேற்றக் கட்சி", "தமிழக வெற்றிக் கழகம்", "தமிழ்நாடு முன்னேற்றக் கட்சி", "விஜய் முன்னேற்றக் கட்சி"],
    correctAnswer: "தமிழக வெற்றிக் கழகம்"

  },
  {
    question: "அருண்" ஒரு புகைப்படத்தை (Photo) காட்டி சொல்றான்: "இந்த படத்துல இருக்குறவரோட அப்பா, என்னோட அப்பாக்கு ஒரே மகன் (Only son)". அப்படின்னா, புகைப்படத்தில் இருப்பவர் அருணுக்கு என்ன உறவு?"
    answers: ["அருணின் மகன் (Son)", "அருணின் அண்ணன்", "அருணின்மாமா", "அருணின் மாமி"],
    correctAnswer: "அருணின் மகன்"
  },
  {
    question: "1-ல் இருந்து 100 வரை எண்களை எழுதும்போது அல்லது சொல்லும்போது, "9" (ஒன்பது) என்ற எண் மொத்தம் எத்தனை முறை வரும்?",
    answers: ["10", "11", "20", "21"],
    correctAnswer: "20"
  }
  {
    question: "ஒரு பாட்டி 5 பிள்ளைகளுக்கு 5 ஆப்பிள்கள் கொடுத்தாள். ஒவ்வொரு பிள்ளைக்கும் ஒரு ஆப்பிள் கிடைத்தது. ஆனால் பாட்டி இன்னும் ஒரு ஆப்பிள் வைத்திருந்தாள். அந்த ஆப்பிள் எங்கே போய்டுச்சு?",
    answers: ["பாட்டி வைத்திருந்தாள்", "ஒரு பிள்ளை எடுத்தான்", "அந்த ஆப்பிள் எங்கே போய்டுச்சு?", "பாட்டி இன்னும் ஒரு ஆப்பிள் வைத்திருந்தாள்"],
    correctAnswer: "பாட்டி வைத்திருந்தாள்"

  },
];

let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionsSpan.textContent = questions.length;
maxScoreSpan.textContent = questions.length;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  console.log(answersContainer.children);
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}



function showQuestion() {
  answerDisabled = false;

  const currentQuestion = questions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressBar.style.width = progressPercentage + "%";
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const answerButton = document.createElement("button");
    answerButton.textContent = answer;
    answerButton.classList.add("answer-btn");
    answerButton.addEventListener("click", () => selectAnswer(answer));
    answersContainer.appendChild(answerButton);
    answerButton.dataset.correct = answer === currentQuestion.correctAnswer;
    answerButton.addEventListener("click",selectAnswer);
    answersContainer.appendChild(answerButton);
  });

function selectAnswer(event) {
  if (answerDisabled) return;
  answerDisabled = true;
   const selectedButton = event.target;
   const isCorrect = selectedButton.dataset.correct === "true";

   Array.from(answersContainer.children).forEach((button) => {
     button.disabled = true;
     if (button.dataset.correct === "true") {
       button.classList.add("correct");
     } else if (button === selectedButton) {
       button.classList.add("incorrect");
     }
   });

   if (isCorrect) {
     score++;
     scoreSpan.textContent = score;
   }
   setTimeout(() => {
     currentQuestionIndex++;
     if (currentQuestionIndex < questions.length) {
      showQuestion();
     }
      else {
        showResult();
      }
    }, 1000);

    function showResult() {
      quizScreen.classList.remove("active");
      resultScreen.classList.add("active");
      finalScoreSpan.textContent = score;

      const percentage = (score / questions.length) * 100;
      if (percentage >= 80) {
        resultMessage.textContent = "நல்ல வேலை! நீங்கள் தேர்ச்சி பெற்றீர்கள்!";
      } else if (percentage >= 50) {
        resultMessage.textContent = "சரி முயற்சி! இன்னும் சிறிது முயற்சி செய்யுங்கள்.";
      } else {
        resultMessage.textContent = "மன்னிக்கவும், நீங்கள் தேர்ச்சி பெறவில்லை. மீண்டும் முயற்சி செய்யுங்கள்.";
      }
}
function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
function restartQuiz() {
  console.log("Restarting quiz...");
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  startScreen.classList.add("active");
  quizScreen.classList.remove("active");
  resultScreen.classList.remove("active");
}

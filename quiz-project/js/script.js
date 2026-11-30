// Массив объектов с вопросами
const quizData = [
  {
    question: "Какой метод используется для поиска первого элемента по CSS-селектору в DOM?",
    options: [
      "document.getElementById()",
      "document.querySelector()",
      "document.querySelectorAll()",
      "document.getElementsByClassName()"
    ],
    correctIndex: 1
  },
  {
    question: "Какой метод позволяет назначить обработчик события на DOM-элемент?",
    options: [
      "attachEvent()",
      "onEvent()",
      "addEventListener()",
      "listenEvent()"
    ],
    correctIndex: 2
  },
  {
    question: "Как безопасно изменить только текстовое содержимое элемента без разбора HTML-тегов?",
    options: [
      "element.innerHTML",
      "element.outerHTML",
      "element.textContent",
      "element.value"
    ],
    correctIndex: 2
  },
  {
    question: "Какое свойство объекта позволяет управлять списком CSS-классов элемента?",
    options: [
      "element.classList",
      "element.styleList",
      "element.classes",
      "element.setClass"
    ],
    correctIndex: 0
  },
  {
    question: "Какой метод массива создаёт новый массив с результатами вызова функции для каждого элемента?",
    options: [
      "forEach()",
      "filter()",
      "reduce()",
      "map()"
    ],
    correctIndex: 3
  }
];

// Состояние приложения
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;

// Получение элементов DOM
const progressContainer = document.querySelector("#progress-container");
const questionCounter = document.querySelector("#question-counter");
const progressFill = document.querySelector("#progress-fill");

const quizScreen = document.querySelector("#quiz-screen");
const questionText = document.querySelector("#question-text");
const optionsList = document.querySelector("#options-list");
const feedbackMessage = document.querySelector("#feedback-message");
const nextBtn = document.querySelector("#next-btn");

const resultScreen = document.querySelector("#result-screen");
const resultScore = document.querySelector("#result-score");
const resultComment = document.querySelector("#result-comment");
const restartBtn = document.querySelector("#restart-btn");

// Отрисовка текущего вопроса
function renderQuestion() {
  isAnswered = false;
  hideFeedback();

  const currentQuestion = quizData[currentQuestionIndex];
  const totalQuestions = quizData.length;

  // Обновление индикатора номера и прогресс-бара
  questionCounter.textContent = `Вопрос ${currentQuestionIndex + 1} из ${totalQuestions}`;
  const progressPercent = (currentQuestionIndex / totalQuestions) * 100;
  progressFill.style.width = `${progressPercent}%`;

  // Текст вопроса
  questionText.textContent = currentQuestion.question;

  // Текст кнопки перехода
  nextBtn.textContent = currentQuestionIndex === totalQuestions - 1 ? "Завершить" : "Далее";

  // Очистка и генерация списка вариантов ответов
  optionsList.innerHTML = "";
  currentQuestion.options.forEach((optionText, index) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.textContent = optionText;

    button.addEventListener("click", () => handleOptionSelect(index, button));

    li.appendChild(button);
    optionsList.appendChild(li);
  });
}

// Обработка выбора ответа
function handleOptionSelect(selectedIndex, selectedButton) {
  // Защита от повторного выбора и двойного начисления баллов
  if (isAnswered) return;
  isAnswered = true;

  const currentQuestion = quizData[currentQuestionIndex];
  const allButtons = optionsList.querySelectorAll(".option-btn");

  // Блокируем все кнопки
  allButtons.forEach((btn) => {
    btn.disabled = true;
  });

  if (selectedIndex === currentQuestion.correctIndex) {
    score++;
    selectedButton.classList.add("correct");
    showFeedback("Верно! Отличный ответ.", "success");
  } else {
    selectedButton.classList.add("wrong");
    allButtons[currentQuestion.correctIndex].classList.add("correct");
    showFeedback(
      `Неверно. Правильный ответ: «${currentQuestion.options[currentQuestion.correctIndex]}».`,
      "error"
    );
  }
}

// Переход к следующему вопросу или экрану результатов
function handleNextStep() {
  // Проверка: запрещаем переход без выбранного ответа
  if (!isAnswered) {
    showFeedback("Пожалуйста, выберите один из вариантов ответа перед переходом дальше.", "error");
    return;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

// Показ итогового экрана
function showResults() {
  progressFill.style.width = "100%";
  quizScreen.classList.add("hidden");
  progressContainer.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = quizData.length;
  resultScore.textContent = `Ваш результат: ${score} из ${total}`;

  if (score === total) {
    resultComment.textContent = "Превосходно! Вы ответили правильно на все вопросы.";
  } else if (score >= Math.ceil(total / 2)) {
    resultComment.textContent = "Хороший результат! Базовые принципы работы с DOM усвоены.";
  } else {
    resultComment.textContent = "Стоит повторить материал и попробовать пройти викторину ещё раз.";
  }
}

// Сброс состояния и перезапуск викторины
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  isAnswered = false;

  resultScreen.classList.add("hidden");
  progressContainer.classList.remove("hidden");
  quizScreen.classList.remove("hidden");

  renderQuestion();
}

// Управление блоком обратной связи
function showFeedback(text, type) {
  feedbackMessage.textContent = text;
  feedbackMessage.className = `feedback ${type}`;
}

function hideFeedback() {
  feedbackMessage.textContent = "";
  feedbackMessage.className = "feedback hidden";
}

// Назначение обработчиков событий
nextBtn.addEventListener("click", handleNextStep);
restartBtn.addEventListener("click", restartQuiz);

// Инициализация приложения при загрузке страницы
renderQuestion();

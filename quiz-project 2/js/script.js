// Массив объектов с вопросами викторины
const questions = [
    {
        question: "Какой метод используется для поиска первого элемента по CSS-селектору?",
        options: [
            "document.getElementById()",
            "document.querySelector()",
            "document.querySelectorAll()",
            "document.createElement()"
        ],
        correctIndex: 1
    },
    {
        question: "Какой метод рекомендуется использовать для назначения обработчика событий?",
        options: [
            "element.onClick()",
            "element.attachEvent()",
            "element.addEventListener()",
            "element.listen()"
        ],
        correctIndex: 2
    },
    {
        question: "Какое свойство позволяет безопасно изменить текстовое содержимое элемента без HTML-тегов?",
        options: [
            "innerHTML",
            "outerHTML",
            "textContent",
            "className"
        ],
        correctIndex: 2
    },
    {
        question: "Какой метод объекта classList добавляет класс, если его нет, и удаляет, если он есть?",
        options: [
            "classList.add()",
            "classList.toggle()",
            "classList.replace()",
            "classList.contains()"
        ],
        correctIndex: 1
    },
    {
        question: "Что произойдет, если не вызвать event.preventDefault() при отправке стандартной формы?",
        options: [
            "Ничего не произойдет",
            "Страница перезагрузится",
            "Форма очистится без отправки",
            "Возникнет ошибка в консоли"
        ],
        correctIndex: 1
    }
];

// Переменные состояния приложения
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false; // Флаг защиты от повторного нажатия и двойного начисления баллов

// Получение элементов DOM
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionCounter = document.getElementById("question-counter");
const scoreCounter = document.getElementById("score-counter");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackMessage = document.getElementById("feedback-message");
const nextBtn = document.getElementById("next-btn");
const finalScore = document.getElementById("final-score");
const resultComment = document.getElementById("result-comment");
const restartBtn = document.getElementById("restart-btn");

// Отрисовка текущего вопроса
function renderQuestion() {
    isAnswered = false;
    feedbackMessage.classList.add("hidden");
    feedbackMessage.className = "feedback-message hidden";
    optionsContainer.innerHTML = "";

    const currentData = questions[currentQuestionIndex];

    // Обновление индикаторов прогресса
    questionCounter.textContent = `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;
    scoreCounter.textContent = `Счёт: ${score}`;
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressFill.style.width = `${progressPercent}%`;

    // Вывод текста вопроса
    questionText.textContent = currentData.question;

    // Динамическое создание кнопок вариантов ответа
    currentData.options.forEach((optionText, index) => {
        const button = document.createElement("button");
        button.classList.add("option-btn");
        button.textContent = optionText;
        button.addEventListener("click", () => handleOptionSelect(index, button));
        optionsContainer.appendChild(button);
    });

    // Изменение текста кнопки на последнем вопросе
    nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? "Завершить" : "Далее";
}

// Обработка выбора варианта ответа
function handleOptionSelect(selectedIndex, selectedButton) {
    // Защита от повторного выбора и двойного начисления баллов
    if (isAnswered) return;
    isAnswered = true;

    const currentData = questions[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll(".option-btn");

    // Блокируем все кнопки после выбора
    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentData.correctIndex) {
        score++;
        scoreCounter.textContent = `Счёт: ${score}`;
        selectedButton.classList.add("correct");
        showFeedback("Верно! Отличный ответ.", "success");
    } else {
        selectedButton.classList.add("wrong");
        // Подсвечиваем правильный вариант
        allButtons[currentData.correctIndex].classList.add("correct");
        showFeedback(`Неверно. Правильный ответ: ${currentData.options[currentData.correctIndex]}`, "error");
    }
}

// Вывод сообщений обратной связи и ошибок
function showFeedback(text, type) {
    feedbackMessage.textContent = text;
    feedbackMessage.className = `feedback-message ${type}`;
}

// Переход к следующему вопросу или завершение
nextBtn.addEventListener("click", () => {
    // Проверка: запрет перехода без выбранного ответа
    if (!isAnswered) {
        showFeedback("Пожалуйста, выберите один из вариантов ответа перед переходом дальше!", "error");
        return;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        showResults();
    }
});

// Отображение итогового экрана
function showResults() {
    progressFill.style.width = "100%";
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScore.textContent = `Ваш результат: ${score} из ${questions.length}`;

    if (score === questions.length) {
        resultComment.textContent = "Идеально! Вы ответили правильно на все вопросы.";
    } else if (score >= questions.length / 2) {
        resultComment.textContent = "Хороший результат, но есть куда расти.";
    } else {
        resultComment.textContent = "Рекомендуется повторить материал и попробовать ещё раз.";
    }
}

// Сброс состояния и перезапуск викторины
restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    isAnswered = false;

    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    renderQuestion();
});

// Запуск приложения при загрузке страницы
renderQuestion();

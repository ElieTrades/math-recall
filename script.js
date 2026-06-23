let currentMode = "mixed";

let currentQuestion = null;

let currentStreak = 0;
let bestStreak = 0;

let correctCount = 0;
let totalCount = 0;

let waitingForNext = false;


// Elements

const questionEl = document.getElementById("question");
const inputEl = document.getElementById("answerInput");
const submitBtn = document.getElementById("submitBtn");
const feedbackEl = document.getElementById("feedback");
const hintEl = document.getElementById("hint");


// Generate Question

function generateQuestion() {

    if (currentMode === "multiplication") {
        return multiplicationQuestion();
    }

    if (currentMode === "division") {
        return divisionQuestion();
    }

    if (currentMode === "fractionDecimal") {
        return fractionDecimalQuestion();
    }

    if (currentMode === "fractionPercent") {
        return fractionPercentQuestion();
    }

    if (currentMode === "decimalPercent") {
        return decimalPercentQuestion();
    }

    // Mixed mode

    const generators = [

        multiplicationQuestion,
        divisionQuestion,
        fractionDecimalQuestion,
        fractionPercentQuestion,
        decimalPercentQuestion

    ];

    const randomIndex = Math.floor(
        Math.random() * generators.length
    );

    return generators[randomIndex]();

}


// Load Question

function loadQuestion() {

    currentQuestion = generateQuestion();

    questionEl.textContent = currentQuestion.text;

    inputEl.value = "";

    inputEl.focus();

}


// Update Stats

function updateStats() {

    document.getElementById("currentStreak").textContent =
        currentStreak;

    document.getElementById("bestStreak").textContent =
        bestStreak;

    document.getElementById("correctCount").textContent =
        correctCount;

    document.getElementById("totalCount").textContent =
        totalCount;

    let accuracy = 0;

    if (totalCount > 0) {

        accuracy = (
            (correctCount / totalCount) * 100
        ).toFixed(1);

    }

    document.getElementById("accuracy").textContent =
        accuracy + "%";

}


// Check Answer

function checkAnswer() {

    if (waitingForNext) {

        waitingForNext = false;

        feedbackEl.textContent = "";
        hintEl.textContent = "";

        submitBtn.textContent = "Submit";

        loadQuestion();

        return;

    }

    const userAnswer =
        inputEl.value.trim().toLowerCase();

    const correctAnswer =
        currentQuestion.answer.toLowerCase();

    totalCount++;

    if (userAnswer === correctAnswer) {

        correctCount++;

        currentStreak++;

        if (currentStreak > bestStreak) {

            bestStreak = currentStreak;

        }

        feedbackEl.innerHTML = `
            <div>✅ Correct</div>
        `;

        hintEl.innerHTML = "";

    }

    else {

        currentStreak = 0;

        feedbackEl.innerHTML = `

        <div>
            ❌ Not quite
        </div>

        <br>

        <div>
            <strong>Your answer:</strong>
            ${inputEl.value}
        </div>

        <br>

        <div>
            <strong>Correct answer:</strong>
            ${currentQuestion.answer}
        </div>

        `;

        hintEl.innerHTML = getHint(currentQuestion);

    }

    updateStats();

    waitingForNext = true;

    submitBtn.textContent = "Next →";

}


// Submit Button

submitBtn.addEventListener(
    "click",
    checkAnswer
);


// Enter Key

inputEl.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            checkAnswer();

        }

    }
);


// Mode Buttons

const modeButtons =
    document.querySelectorAll(".mode-btn");


modeButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            modeButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            currentMode =
                button.dataset.mode;

            loadQuestion();

        }
    );

});


// Start App

loadQuestion();

updateStats();

function getHint(question) {

    const text = question.text.replace(" = ?", "");

    // Multiplication

    if (text.includes("×")) {

        const [a, b] = text.split("×").map(x => Number(x.trim()));

        return `
        <strong>How:</strong><br>
        ${a} groups of ${b}.<br>
        ${a} × ${b} = ${a * b}
        `;
    }


    // Division

    if (text.includes("÷")) {

        const [dividend, divisor] =
            text.split("÷").map(x => Number(x.trim()));

        return `
        <strong>How:</strong><br>
        How many groups of ${divisor} fit into ${dividend}?<br>
        ${dividend} ÷ ${divisor} = ${dividend / divisor}
        `;
    }


    // Fraction

    if (text.includes("/")) {

        const [numerator, denominator] =
            text.split("/").map(Number);

        const decimal = numerator / denominator;

        const percentage = decimal * 100;

        return `
        <strong>How:</strong><br>
        ${numerator} ÷ ${denominator}
        = ${decimal}<br>
        = ${percentage}%
        `;
    }


    // Percentage

    if (text.includes("%")) {

        const percent =
            parseFloat(text.replace("%", ""));

        const decimal = percent / 100;

        return `
        <strong>How:</strong><br>
        Divide by 100.<br>
        ${percent}% ÷ 100 = ${decimal}
        `;
    }


    // Decimal

    const decimal = Number(text);

    if (!isNaN(decimal)) {

        return `
        <strong>How:</strong><br>
        Multiply by 100.<br>
        ${decimal} × 100 = ${decimal * 100}%
        `;
    }


    return "";
}
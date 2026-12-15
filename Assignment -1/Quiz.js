// ===============================
// QUESTIONS
// ===============================

const Question = [
    {
        question: "What is the world's tallest building?",
        option: [
            "Shanghai Tower",
            "Burj Khalifa",
            "One World Trade Center",
            "Taipei 101"
        ],
        answer: "Burj Khalifa"
    },

    {
        question: "What is the largest mammal in the world?",
        option: [
            "Elephant",
            "Blue Whale",
            "Giraffe",
            "Hippopotamus"
        ],
        answer: "Blue Whale"
    },

    {
        question: "Which planet is closest to the Sun?",
        option: [
            "Venus",
            "Mercury",
            "Mars",
            "Earth"
        ],
        answer: "Mercury"
    },

    {
        question: "What is the chemical formula for water?",
        option: [
            "H2O",
            "CO2",
            "O2",
            "H2"
        ],
        answer: "H2O"
    },

    {
        question: "Who composed Moonlight Sonata?",
        option: [
            "Ludwig van Beethoven",
            "Wolfgang Amadeus Mozart",
            "Johann Sebastian Bach",
            "Franz Schubert"
        ],
        answer: "Ludwig van Beethoven"
    }
];


// ===============================
// SELECT ELEMENTS
// ===============================

const startScreen = document.getElementById("start-screen");
const optionScreen = document.getElementById("option-screen");

const startButton = document.getElementById("str-button");

const questionElement = document.getElementById("question");
const nextButton = document.getElementById("next");
const scoreElement = document.getElementById("score");

const Name = document.getElementById("name");
const RollNo = document.getElementById("roll-no");
const Branch = document.getElementById("branch");
const Course = document.getElementById("course");

const optionButtons = document.querySelectorAll(".option");


// ===============================
// VARIABLES
// ===============================

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;


// ===============================
// START QUIZ
// ===============================

startButton.addEventListener("click", function () {

    if (
        Name.value === "" ||
        RollNo.value === "" ||
        Branch.value === "" ||
        Course.value === ""
    ) {
        alert("Please enter all your details.");
        return;
    }

    startScreen.style.display = "none";
    optionScreen.style.display = "block";

    showQuestion();
});


// ===============================
// SHOW QUESTION
// ===============================

function showQuestion() {

    let current = Question[currentQuestion];

    questionElement.textContent = current.question;

    optionButtons.forEach(function (button, index) {

        button.textContent = current.option[index];

        button.style.backgroundColor = "";
        button.style.display = "block";
    });

    selectedAnswer = null;

    scoreElement.textContent = "Score: " + score;
}


// ===============================
// SELECT OPTION
// ===============================

optionButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedAnswer = button.textContent;

        optionButtons.forEach(function (btn) {
            btn.style.backgroundColor = "";
        });

        button.style.backgroundColor = "#dbe4ff";
    });
});


// ===============================
// NEXT BUTTON
// ===============================

nextButton.addEventListener("click", function () {

    if (selectedAnswer === null) {
        alert("Please select an option.");
        return;
    }

    let current = Question[currentQuestion];

    if (selectedAnswer === current.answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < Question.length) {

        showQuestion();

    } else {

        questionElement.textContent = "Quiz Completed!";

        optionButtons.forEach(function (button) {
            button.style.display = "none";
        });

        nextButton.style.display = "none";

        scoreElement.textContent =
            "Final Score: " + score + " / " + Question.length;
    }
});


// ===============================
// KEYBOARD EVENT
// ===============================

document.addEventListener("keydown", function (event) {

    if (event.key === "1") {
        optionButtons[0].click();
    }

    else if (event.key === "2") {
        optionButtons[1].click();
    }

    else if (event.key === "3") {
        optionButtons[2].click();
    }

    else if (event.key === "4") {
        optionButtons[3].click();
    }

    else if (event.key === "Enter") {
        nextButton.click();
    }

});
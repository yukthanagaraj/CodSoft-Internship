const quiz = [
    { question: "What is HTML?", options: ["Language", "Markup Language", "Database", "OS"], answer: "Markup Language" },
    { question: "CSS is used for?", options: ["Logic", "Styling", "Backend", "Database"], answer: "Styling" },
    { question: "JavaScript is?", options: ["Styling", "Logic", "Server", "Hardware"], answer: "Logic" },
    { question: "Which is NOT a JS framework?", options: ["React", "Angular", "Vue", "Django"], answer: "Django" },

    { question: "Which language runs in browser?", options: ["Python", "Java", "C++", "JavaScript"], answer: "JavaScript" },
    { question: "What does CSS stand for?", options: ["Creative Style System", "Cascading Style Sheets", "Color Style Sheet", "Computer Style Sheet"], answer: "Cascading Style Sheets" },
    { question: "Which is used for backend?", options: ["HTML", "CSS", "Django", "Bootstrap"], answer: "Django" },
    { question: "Which is a database?", options: ["MySQL", "HTML", "CSS", "JS"], answer: "MySQL" },

    { question: "Which symbol is used for id in CSS?", options: ["#", ".", "@", "$"], answer: "#" },
    { question: "Which company developed JavaScript?", options: ["Google", "Microsoft", "Netscape", "Apple"], answer: "Netscape" },
    { question: "Which CSS property changes color?", options: ["font", "color", "background", "align"], answer: "color" },
    { question: "Which is frontend framework?", options: ["React", "Django", "Flask", "Node"], answer: "React" },

    { question: "Which keyword declares variable in JS?", options: ["var", "int", "string", "define"], answer: "var" },
    { question: "Which is NOT programming language?", options: ["HTML", "Python", "Java", "C++"], answer: "HTML" },
    { question: "Which CSS property is for spacing?", options: ["margin", "color", "border", "font"], answer: "margin" },
    { question: "Which is server-side language?", options: ["JavaScript", "Python", "HTML", "CSS"], answer: "Python" }
];

let index = 0;
let score = 0;
let time = 10;
let timer;
let answered = false;

const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", nextQuestion);

function loadQuestion() {
    answered = false;
    resetTimer();

    const q = quiz[index];

    document.getElementById("question").innerText = q.question;
    document.getElementById("progress").innerText =
        `${index + 1}/${quiz.length}`;

    let html = "";
    q.options.forEach(opt => {
        html += `<div class="option">${opt}</div>`;
    });

    document.getElementById("options").innerHTML = html;

    document.querySelectorAll(".option").forEach(el => {
        el.addEventListener("click", () => selectAnswer(el));
    });
}

function selectAnswer(el) {
    if (answered) return;
    answered = true;

    const selected = el.innerText;
    const correct = quiz[index].answer;
    const options = document.querySelectorAll(".option");

    if (selected === correct) {
        el.classList.add("correct");
        score++;
    } else {
        el.classList.add("wrong");
    }

    options.forEach(o => {
        if (o.innerText === correct) {
            o.classList.add("correct");
        }
        o.style.pointerEvents = "none";
    });

    clearInterval(timer);
}

function nextQuestion() {
    index++;
    if (index < quiz.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    document.querySelector(".quiz-box").innerHTML = `
        // <h2>Your Score: ${score}/${quiz.length}</h2>
        // <button id="restartBtn">Restart</button>
        <h2>Your Score: ${score}/${quiz.length}</h2>
<p>${(score/quiz.length*100).toFixed(1)}% Score</p>
    `;

    document.getElementById("restartBtn").addEventListener("click", restartQuiz);
}

function restartQuiz() {
    index = 0;
    score = 0;

    document.querySelector(".quiz-box").innerHTML = `
        <h2 id="question"></h2>
        <div id="options"></div>
        <div class="info">
            <span id="timer"></span>
            <span id="progress"></span>
        </div>
        <button id="nextBtn">Next</button>
    `;

    document.getElementById("nextBtn").addEventListener("click", nextQuestion);

    loadQuestion();
}

function startTimer() {
    time = 10;
    document.getElementById("timer").innerText = "Time: " + time;

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "Time: " + time;

        if (time === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    startTimer();
}

loadQuestion();
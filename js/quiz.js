
var questions = [
    {
        topic: "HTML", question: "Which tag defines the largest heading?",
        options: ["<h6>", "<h1>", "<head>", "<header>"], answer: 1
    },
    {
        topic: "HTML", question: "Which attribute gives an image text for screen readers?",
        options: ["title", "src", "alt", "name"], answer: 2
    },
    {
        topic: "HTML", question: "Which semantic element holds the main navigation links?",
        options: ["<nav>", "<section>", "<aside>", "<menu-bar>"], answer: 0
    },
    {
        topic: "CSS", question: "Which property changes the text color of an element?",
        options: ["font-color", "color", "text-style", "foreground"], answer: 1
    },
    {
        topic: "CSS", question: "Which declaration turns an element into a flex container?",
        options: ["display: flex;", "position: flex;", "flex: container;", "layout: flex;"], answer: 0
    },
    {
        topic: "CSS", question: "Which selector targets elements with the class “box”?",
        options: ["#box", "box", "*box", ".box"], answer: 3
    },
    {
        topic: "CSS", question: "In the box model, which layer is the outermost?",
        options: ["padding", "border", "content", "margin"], answer: 3
    },
    {
        topic: "JavaScript", question: "What does typeof null return?",
        options: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""], answer: 2
    },
    {
        topic: "JavaScript", question: "Which array method adds an item to the end?",
        options: ["push()", "pop()", "shift()", "unshift()"], answer: 0
    },
    {
        topic: "JavaScript", question: "What is the difference between === and ==?",
        options: ["No difference", "=== also compares types", "== also compares types", "=== only works on numbers"], answer: 1
    }
];


var QUESTION_TIME = 20;
var TOTAL_TIME = 240;
var RING_LENGTH = 213.63;


var current = 0;
var userAnswers = [];
var questionTimes = [];
var totalTime = 0;
var timer;


var startScreen = document.getElementById("startScreen");
var quizScreen = document.getElementById("quizScreen");
var resultScreen = document.getElementById("resultScreen");

var startBtn = document.getElementById("startBtn");
var againBtn = document.getElementById("againBtn");
var prevBtn = document.getElementById("prevBtn");
var nextBtn = document.getElementById("nextBtn");

var questionNumber = document.getElementById("questionNumber");
var topicText = document.getElementById("topicText");
var questionText = document.getElementById("questionText");
var optionsBox = document.getElementById("optionsBox");
var message = document.getElementById("message");

var progressFill = document.getElementById("progressFill");
var progressText = document.getElementById("progressText");

var questionRing = document.getElementById("questionRing");
var questionSeconds = document.getElementById("questionSeconds");
var totalRing = document.getElementById("totalRing");
var totalClock = document.getElementById("totalClock");


function startQuiz() {
    current = 0;
    totalTime = TOTAL_TIME;
    userAnswers = [];
    questionTimes = [];

    for (var i = 0; i < questions.length; i++) {
        userAnswers.push(-1);
        questionTimes.push(QUESTION_TIME);
    }

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();

    clearInterval(timer);
    timer = setInterval(tick, 1000);
}


function showQuestion() {
    var q = questions[current];
    var timeIsUp = questionTimes[current] <= 0;

    questionNumber.textContent = "Question " + (current + 1) + " of " + questions.length;
    topicText.textContent = q.topic;
    questionText.textContent = q.question;


    optionsBox.innerHTML = "";
    for (var i = 0; i < q.options.length; i++) {
        var button = document.createElement("button");
        button.className = "option";
        button.textContent = q.options[i];
        button.disabled = timeIsUp;

        if (userAnswers[current] === i) {
            button.classList.add("selected");
        }

        button.onclick = makeClickHandler(i);
        optionsBox.appendChild(button);
    }


    if (timeIsUp) {
        message.textContent = "Time’s up for this question. Your answer is locked.";
    } else {
        message.textContent = "";
    }


    prevBtn.disabled = (current === 0);


    if (current === questions.length - 1) {
        nextBtn.textContent = "Finish Quiz";
    } else {
        nextBtn.textContent = "Next";
    }

    updateProgress();
    updateTimers();
}


function makeClickHandler(optionNumber) {
    return function () {
        userAnswers[current] = optionNumber;
        showQuestion();
    };
}

function updateProgress() {
    var answered = 0;
    for (var i = 0; i < userAnswers.length; i++) {
        if (userAnswers[i] !== -1) {
            answered++;
        }
    }

    var percent = (answered / questions.length) * 100;
    progressFill.style.width = percent + "%";
    progressText.textContent = answered + " of " + questions.length + " answered";
}


function updateTimers() {
    var qLeft = questionTimes[current];

    // Question ring
    questionSeconds.textContent = qLeft;
    questionRing.style.strokeDashoffset = RING_LENGTH * (1 - qLeft / QUESTION_TIME);
    questionRing.setAttribute("class", "ring-front");
    if (qLeft <= 5) {
        questionRing.classList.add("red");
    } else if (qLeft <= 10) {
        questionRing.classList.add("orange");
    }


    var minutes = Math.floor(totalTime / 60);
    var seconds = totalTime % 60;
    if (seconds < 10) {
        seconds = "0" + seconds;
    }
    totalClock.textContent = minutes + ":" + seconds;
    totalRing.style.strokeDashoffset = RING_LENGTH * (1 - totalTime / TOTAL_TIME);
    totalRing.setAttribute("class", "ring-front accent");
    if (totalTime <= 30) {
        totalRing.classList.add("red");
    }
}


function tick() {
    totalTime = totalTime - 1;


    if (totalTime <= 0) {
        totalTime = 0;
        finishQuiz(true);
        return;
    }

    if (questionTimes[current] > 0) {
        questionTimes[current] = questionTimes[current] - 1;


        if (questionTimes[current] === 0) {
            if (current < questions.length - 1) {
                current = current + 1;
            }
            showQuestion();
            return;
        }
    }

    updateTimers();
}


function previousQuestion() {
    if (current > 0) {
        current = current - 1;
        showQuestion();
    }
}

function nextQuestion() {
    if (current < questions.length - 1) {
        current = current + 1;
        showQuestion();
    } else {
        finishQuiz(false);
    }
}


function finishQuiz(timeIsOver) {
    clearInterval(timer);

    var score = 0;
    var unanswered = 0;
    var reviewList = document.getElementById("reviewList");
    reviewList.innerHTML = "";
    reviewList.classList.add("hidden");
    document.getElementById("reviewBtn").textContent = "Review";

    for (var i = 0; i < questions.length; i++) {
        var q = questions[i];
        var chosen = userAnswers[i];
        var item = document.createElement("div");
        item.className = "review-item";

        var yourAnswer;
        if (chosen === -1) {
            unanswered++;
            yourAnswer = "No answer";
            item.classList.add("wrong");
        } else {
            yourAnswer = q.options[chosen];
            if (chosen === q.answer) {
                score++;
                item.classList.add("right");
            } else {
                item.classList.add("wrong");
            }
        }

        var title = document.createElement("div");
        title.textContent = (i + 1) + ". " + q.question;
        var details = document.createElement("small");
        details.textContent = "Your answer: " + yourAnswer + " | Correct answer: " + q.options[q.answer];

        item.appendChild(title);
        item.appendChild(details);
        reviewList.appendChild(item);
    }


    var used = TOTAL_TIME - totalTime;
    var usedSeconds = used % 60;
    if (usedSeconds < 10) {
        usedSeconds = "0" + usedSeconds;
    }

    document.getElementById("resultTitle").textContent = timeIsOver ? "Time’s up" : "Quiz Complete";
    document.getElementById("scoreText").textContent = score + " / " + questions.length;
    document.getElementById("correctCount").textContent = score;
    document.getElementById("unansweredCount").textContent = unanswered;
    document.getElementById("timeUsed").textContent = Math.floor(used / 60) + ":" + usedSeconds;

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
}

startBtn.onclick = startQuiz;
againBtn.onclick = startQuiz;
prevBtn.onclick = previousQuestion;
nextBtn.onclick = nextQuestion;

function toggleReview() {
    var list = document.getElementById("reviewList");
    var button = document.getElementById("reviewBtn");

    list.classList.toggle("hidden");

    if (list.classList.contains("hidden")) {
        button.textContent = "Review";
    } else {
        button.textContent = "Hide Review";
    }
}

document.getElementById("reviewBtn").onclick = toggleReview;


// ==========================================
// ALGOVISTA - QUIZ ARENA
// ==========================================


// ==========================================
// 1. QUESTION BANK
// ==========================================

const questions = [

    // SORTING
    {
        topic: "sorting",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "Which sorting algorithm repeatedly compares adjacent elements?",
        options: ["Selection Sort", "Bubble Sort", "Merge Sort", "Quick Sort"],
        answer: 1,
        explanation: "Bubble Sort compares adjacent elements and swaps them when they are in the wrong order."
    },
    {
        topic: "sorting",
        difficulty: "medium",
        type: "TIME COMPLEXITY",
        question: "What is the average time complexity of Merge Sort?",
        options: ["O(n)", "O(n²)", "O(n log n)", "O(log n)"],
        answer: 2,
        explanation: "Merge Sort divides the array into smaller parts and merges them. Its time complexity is O(n log n)."
    },

    // SEARCHING
    {
        topic: "searching",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "Which condition is required for Binary Search?",
        options: ["Array must be sorted", "Array must contain duplicates", "Array must be reversed", "Array must have even elements"],
        answer: 0,
        explanation: "Binary Search works by repeatedly dividing the search range in half. The data must be sorted."
    },
    {
        topic: "searching",
        difficulty: "medium",
        type: "TIME COMPLEXITY",
        question: "What is the time complexity of Binary Search in the worst case?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        answer: 1,
        explanation: "The search space is halved after every comparison, giving O(log n) time complexity."
    },

    // LINKED LISTS
    {
        topic: "linked",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "What does each node in a singly linked list contain?",
        options: ["Only data", "Data and a next pointer", "Only an index", "Two arrays"],
        answer: 1,
        explanation: "A singly linked list node stores data and a reference to the next node."
    },
    {
        topic: "linked",
        difficulty: "medium",
        type: "CONCEPTUAL",
        question: "What is the time complexity of accessing the element at position k in a singly linked list?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 2,
        explanation: "We must traverse the list from the head to reach the required position. This takes O(n) time in the worst case."
    },

    // STACK AND QUEUE
    {
        topic: "stack",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "Which principle does a stack follow?",
        options: ["FIFO", "LIFO", "Random order", "Sorted order"],
        answer: 1,
        explanation: "Stack follows Last In, First Out. The most recently inserted element is removed first."
    },
    {
        topic: "stack",
        difficulty: "medium",
        type: "PREDICT THE OUTPUT",
        code: "push(10)\\npush(20)\\npop()",
        question: "What remains at the top of the stack?",
        options: ["10", "20", "30", "Empty"],
        answer: 0,
        explanation: "20 is inserted last, so pop() removes it. The remaining top element is 10."
    },

    // TREES AND HEAPS
    {
        topic: "trees",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "Which node is the starting node of a tree?",
        options: ["Leaf", "Root", "Parent", "Sibling"],
        answer: 1,
        explanation: "The root is the topmost node of a tree. All other nodes descend from it."
    },
    {
        topic: "trees",
        difficulty: "hard",
        type: "HEAP PROPERTY",
        question: "In a Min Heap, what is always true?",
        options: [
            "Root is the largest element",
            "Every parent is smaller than or equal to its children",
            "Every child is smaller than its parent",
            "All elements are sorted"
        ],
        answer: 1,
        explanation: "In a Min Heap, every parent is less than or equal to its children. Therefore, the minimum element is at the root."
    },

    // GRAPHS
    {
        topic: "graphs",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "What does a vertex represent in a graph?",
        options: ["A connection", "A node", "A sorting step", "An array index"],
        answer: 1,
        explanation: "A vertex is a node in a graph. Edges represent connections between vertices."
    },
    {
        topic: "graphs",
        difficulty: "medium",
        type: "ALGORITHM",
        question: "Which data structure is commonly used in Breadth First Search?",
        options: ["Stack", "Queue", "Heap", "Hash Table"],
        answer: 1,
        explanation: "BFS uses a queue to explore neighbouring vertices level by level."
    },

    // HASHING
    {
        topic: "hashing",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "What is the purpose of a hash function?",
        options: [
            "To sort an array",
            "To map a key to an index",
            "To reverse a linked list",
            "To create a tree"
        ],
        answer: 1,
        explanation: "A hash function converts a key into an index where its value can be stored or found."
    },
    {
        topic: "hashing",
        difficulty: "medium",
        type: "CONCEPTUAL",
        question: "What is a collision in hashing?",
        options: [
            "Two keys map to the same index",
            "A key is deleted",
            "A table becomes sorted",
            "A hash function returns zero"
        ],
        answer: 0,
        explanation: "A collision occurs when two different keys produce the same hash table index."
    },

    // RECURSION
    {
        topic: "recursion",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "What prevents a recursive function from calling itself forever?",
        options: ["Loop", "Base case", "Array", "Class"],
        answer: 1,
        explanation: "The base case provides the stopping condition for a recursive function."
    },
    {
        topic: "recursion",
        difficulty: "medium",
        type: "PREDICT THE OUTPUT",
        code: "fun(3)\\nfun(n):\\n  if n == 0 return\\n  print(n)\\n  fun(n - 1)",
        question: "What is printed by this recursive function?",
        options: ["1 2 3", "3 2 1", "0 1 2", "3 3 3"],
        answer: 1,
        explanation: "The function prints n before calling itself with n - 1. Therefore, the output is 3, 2, 1."
    },

    // DYNAMIC PROGRAMMING
    {
        topic: "advanced",
        difficulty: "medium",
        type: "CONCEPTUAL",
        question: "Which two ideas are commonly used in Dynamic Programming?",
        options: [
            "Sorting and searching",
            "Overlapping subproblems and optimal substructure",
            "Stacks and queues",
            "Nodes and edges"
        ],
        answer: 1,
        explanation: "Dynamic Programming is useful when a problem has overlapping subproblems and optimal substructure."
    },
    {
        topic: "advanced",
        difficulty: "hard",
        type: "CONCEPTUAL",
        question: "What is memoization?",
        options: [
            "Sorting values",
            "Storing results of previously solved subproblems",
            "Deleting duplicate elements",
            "Traversing a graph"
        ],
        answer: 1,
        explanation: "Memoization stores the results of function calls so the same subproblem does not need to be solved repeatedly."
    },

    // GREEDY AND BACKTRACKING
    {
        topic: "advanced",
        difficulty: "easy",
        type: "CONCEPTUAL",
        question: "What does a greedy algorithm do?",
        options: [
            "Always explores every possible solution",
            "Makes a locally best choice at each step",
            "Uses recursion only",
            "Sorts all elements first"
        ],
        answer: 1,
        explanation: "A greedy algorithm makes the best-looking local choice at each step, aiming to reach a good overall solution."
    },
    {
        topic: "advanced",
        difficulty: "hard",
        type: "CONCEPTUAL",
        question: "What is the main idea of backtracking?",
        options: [
            "Try choices and undo them when they fail",
            "Always choose the smallest number",
            "Sort before every operation",
            "Never revisit a decision"
        ],
        answer: 0,
        explanation: "Backtracking explores possible choices and returns to an earlier decision when a path cannot produce a valid solution."
    }
];


// ==========================================
// 2. GET HTML ELEMENTS
// ==========================================

const modeButtons = document.querySelectorAll(".mode-select");
const categoryButtons = document.querySelectorAll(".category-card");

const difficultyInput = document.getElementById("difficulty");
const countInput = document.getElementById("question-count");
const timerInput = document.getElementById("timer-setting");

const setupNote = document.getElementById("setup-note");

const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const questionText = document.getElementById("question-text");
const questionType = document.getElementById("question-type");
const codeDisplay = document.getElementById("code-display");
const answerOptions = document.getElementById("answer-options");
const answerFeedback = document.getElementById("answer-feedback");

const questionNumber = document.getElementById("question-number");
const timerDisplay = document.getElementById("timer");
const timerBox = document.getElementById("timer-box");
const quizProgress = document.getElementById("quiz-progress");

const previousButton = document.getElementById("previous-question");
const submitButton = document.getElementById("submit-answer");
const nextButton = document.getElementById("next-question");
const reviewButton = document.getElementById("mark-review");


// ==========================================
// 3. QUIZ VARIABLES
// ==========================================

let selectedMode = "classic";
let selectedTopic = "all";

let quizQuestions = [];
let currentQuestion = 0;

let selectedAnswers = [];
let answeredQuestions = [];
let markedQuestions = [];

let score = 0;

let timer = 30;
let timerInterval = null;
let startTime = 0;
let totalTime = 0;

let submitted = false;
let quizFinished = false;


// ==========================================
// 4. LOCAL STORAGE
// ==========================================

function getSavedProgress() {
    let saved = localStorage.getItem("algovistaQuizProgress");

    if (saved) {
        return JSON.parse(saved);
    }

    return {
        completed: 0,
        best: 0,
        totalAccuracy: 0,
        history: []
    };
}

function saveProgress(result) {
    let progress = getSavedProgress();

    progress.completed++;

    if (result.score > progress.best) {
        progress.best = result.score;
    }

    progress.totalAccuracy += result.accuracy;

    progress.history.unshift({
        mode: result.mode,
        topic: result.topic,
        score: result.score,
        accuracy: result.accuracy,
        date: new Date().toLocaleDateString()
    });

    progress.history = progress.history.slice(0, 5);

    localStorage.setItem(
        "algovistaQuizProgress",
        JSON.stringify(progress)
    );

    updateProgress();
}


// ==========================================
// 5. UPDATE PROGRESS DISPLAY
// ==========================================

function updateProgress() {
    let progress = getSavedProgress();

    document.getElementById("hero-best").textContent =
        String(progress.best).padStart(2, "0");

    document.getElementById("setup-best").textContent =
        progress.best;

    document.getElementById("completed-quizzes").textContent =
        String(progress.completed).padStart(2, "0");

    document.getElementById("overall-best").textContent =
        progress.best;

    let average = progress.completed > 0
        ? Math.round(progress.totalAccuracy / progress.completed)
        : 0;

    document.getElementById("average-accuracy").textContent =
        average + "%";

    let historyContainer = document.getElementById("quiz-history");

    if (progress.history.length === 0) {
        historyContainer.innerHTML =
            '<p class="empty-history">No quizzes completed yet. Your first attempt starts here.</p>';
        return;
    }

    historyContainer.innerHTML = "";

    progress.history.forEach(item => {
        let row = document.createElement("div");
        row.className = "history-row";

        let left = document.createElement("span");
        left.textContent =
            item.date + " | " +
            item.mode.toUpperCase() + " | " +
            item.topic.toUpperCase();

        let right = document.createElement("strong");
        right.textContent =
            item.score + " POINTS | " +
            item.accuracy + "%";

        row.appendChild(left);
        row.appendChild(right);

        historyContainer.appendChild(row);
    });
}


// ==========================================
// 6. SELECT GAME MODE
// ==========================================

modeButtons.forEach(button => {
    button.addEventListener("click", function () {

        modeButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedMode = button.dataset.mode;

        updateSetupPreview();
    });
});


// ==========================================
// 7. SELECT CATEGORY
// ==========================================

categoryButtons.forEach(button => {
    button.addEventListener("click", function () {

        categoryButtons.forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedTopic = button.dataset.topic;

        updateSetupPreview();
    });
});


// ==========================================
// 8. UPDATE SETUP PREVIEW
// ==========================================

function updateSetupPreview() {

    document.getElementById("preview-mode").textContent =
        selectedMode.toUpperCase();

    document.getElementById("preview-topic").textContent =
        selectedTopic === "all"
            ? "ALL TOPICS"
            : selectedTopic.toUpperCase();

    document.getElementById("preview-difficulty").textContent =
        difficultyInput.value.toUpperCase();

    document.getElementById("preview-count").textContent =
        countInput.value.padStart(2, "0");

    let notes = {
        classic: "CLASSIC MODE — Take your time and understand each question.",
        time: "TIME ATTACK — You have 60 seconds to answer as many questions as possible.",
        daily: "DAILY CHALLENGE — A daily mixed set of five questions.",
        boss: "BOSS BATTLE — Hard questions from across all DSA topics."
    };

    setupNote.textContent = notes[selectedMode];

    document.getElementById("setup-best").textContent =
        getSavedProgress().best;
}

difficultyInput.addEventListener("change", updateSetupPreview);
countInput.addEventListener("change", updateSetupPreview);
timerInput.addEventListener("change", updateSetupPreview);


// ==========================================
// 9. SHUFFLE QUESTIONS
// ==========================================

function shuffleArray(array) {

    let copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        let temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
    }

    return copy;
}


// ==========================================
// 10. DAILY QUESTION ORDER
// ==========================================

function dailyShuffle(array) {

    let copy = [...array];

    let date = new Date();
    let seed =
        date.getFullYear() * 10000 +
        (date.getMonth() + 1) * 100 +
        date.getDate();

    function random() {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    }

    for (let i = copy.length - 1; i > 0; i--) {

        let j = Math.floor(random() * (i + 1));

        let temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
    }

    return copy;
}


// ==========================================
// 11. START QUIZ
// ==========================================

document.getElementById("start-quiz").addEventListener("click", startQuiz);

document.getElementById("explore-btn").addEventListener("click", function () {
    document.getElementById("game-modes").scrollIntoView({
        behavior: "smooth"
    });
});

function startQuiz() {

    stopTimer();

    let pool = [...questions];

    if (selectedTopic !== "all") {
        pool = pool.filter(question => question.topic === selectedTopic);
    }

    if (selectedMode === "boss") {
        pool = pool.filter(question => question.difficulty === "hard");
    } else if (difficultyInput.value !== "all") {
        pool = pool.filter(question =>
            question.difficulty === difficultyInput.value
        );
    }

    if (pool.length === 0) {
        alert("No questions available for this selection. Please choose another topic or difficulty.");
        return;
    }

    if (selectedMode === "daily") {
        pool = dailyShuffle(pool);
        quizQuestions = pool.slice(0, Math.min(5, pool.length));
    } else {
        pool = shuffleArray(pool);

        let count = Number(countInput.value);
        quizQuestions = pool.slice(0, Math.min(count, pool.length));
    }

    currentQuestion = 0;

    selectedAnswers = new Array(quizQuestions.length).fill(null);
    answeredQuestions = new Array(quizQuestions.length).fill(false);
    markedQuestions = new Array(quizQuestions.length).fill(false);

    score = 0;
    submitted = false;
    quizFinished = false;

    totalTime = 0;
    startTime = Date.now();

    quizScreen.classList.remove("hidden");
    resultsScreen.classList.add("hidden");

    document.getElementById("review-section").classList.add("hidden");

    document.getElementById("quiz-mode-label").textContent =
        selectedMode.toUpperCase() + " MODE";

    document.getElementById("quiz-topic-label").textContent =
        selectedTopic === "all"
            ? "ALL TOPICS"
            : selectedTopic.toUpperCase();

    document.getElementById("quiz-difficulty-label").textContent =
        selectedMode === "boss"
            ? "HARD"
            : difficultyInput.value.toUpperCase();

    if (selectedMode === "time") {
        timer = 60;
        timerBox.querySelector("span").textContent = "TOTAL TIME";
    } else {
        timerBox.querySelector("span").textContent = "TIME LEFT";
    }

    document.getElementById("setup").scrollIntoView({
        behavior: "smooth"
    });

    showQuestion();
    startTimer();
}


// ==========================================
// 12. DISPLAY QUESTION
// ==========================================

function showQuestion() {

    submitted = answeredQuestions[currentQuestion];

    let question = quizQuestions[currentQuestion];

    questionNumber.textContent =
        "QUESTION " +
        String(currentQuestion + 1).padStart(2, "0") +
        " / " +
        String(quizQuestions.length).padStart(2, "0");

    questionType.textContent = question.type;

    questionText.textContent = question.question;

    if (question.code) {
        codeDisplay.textContent = question.code.replace(/\\n/g, "\n");
        codeDisplay.classList.remove("hidden");
    } else {
        codeDisplay.classList.add("hidden");
        codeDisplay.textContent = "";
    }

    answerOptions.innerHTML = "";

    let letters = ["A", "B", "C", "D"];

    question.options.forEach((option, index) => {

        let button = document.createElement("button");
        button.className = "answer-option";

        let letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = letters[index];

        let text = document.createElement("span");
        text.textContent = option;

        button.appendChild(letter);
        button.appendChild(text);

        if (selectedAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        if (submitted) {
            button.disabled = true;

            if (index === question.answer) {
                button.classList.add("correct");
            }

            if (selectedAnswers[currentQuestion] === index &&
                index !== question.answer) {
                button.classList.add("incorrect");
            }
        } else {
            button.addEventListener("click", function () {
                selectAnswer(index);
            });
        }

        answerOptions.appendChild(button);
    });

    if (submitted) {
        showFeedback();
    } else {
        answerFeedback.classList.add("hidden");
    }

    submitButton.classList.toggle("hidden", submitted);
    nextButton.classList.toggle("hidden", !submitted);

    previousButton.disabled = currentQuestion === 0;

    reviewButton.textContent = markedQuestions[currentQuestion]
        ? "★ MARKED FOR REVIEW"
        : "☆ MARK FOR REVIEW";

    reviewButton.classList.toggle(
        "marked",
        markedQuestions[currentQuestion]
    );

    updateQuestionMap();
    updateQuizStats();
    updateProgressBar();

    if (selectedMode === "time") {
        timerDisplay.textContent = timer;
    } else if (timerInput.value === "0") {
        timerBox.classList.add("hidden");
    } else {
        timerBox.classList.remove("hidden");
        timer = Number(timerInput.value);
        timerDisplay.textContent = timer;
    }
}


// ==========================================
// 13. SELECT ANSWER
// ==========================================

function selectAnswer(index) {

    if (submitted) {
        return;
    }

    selectedAnswers[currentQuestion] = index;

    let buttons = answerOptions.querySelectorAll(".answer-option");

    buttons.forEach((button, i) => {
        button.classList.toggle("selected", i === index);
    });
}


// ==========================================
// 14. SUBMIT ANSWER
// ==========================================

submitButton.addEventListener("click", submitAnswer);

function submitAnswer() {

    if (selectedAnswers[currentQuestion] === null) {
        alert("Please select an answer first.");
        return;
    }

    if (submitted) {
        return;
    }

    submitted = true;

    answeredQuestions[currentQuestion] = true;

    stopTimer();

    updateScore();
    showQuestion();
    showFeedback();
}


// ==========================================
// 15. UPDATE SCORE
// ==========================================

function updateScore() {

    score = 0;

    quizQuestions.forEach((question, index) => {

        if (
            answeredQuestions[index] &&
            selectedAnswers[index] === question.answer
        ) {
            score += 10;
        }
    });
}


// ==========================================
// 16. SHOW FEEDBACK
// ==========================================

function showFeedback() {

    let question = quizQuestions[currentQuestion];

    let isCorrect =
        selectedAnswers[currentQuestion] === question.answer;

    answerFeedback.classList.remove("hidden");

    answerFeedback.classList.toggle("correct-feedback", isCorrect);
    answerFeedback.classList.toggle("wrong-feedback", !isCorrect);

    let heading = isCorrect
        ? "CORRECT ANSWER!"
        : "NOT QUITE RIGHT.";

    let correctAnswer =
        question.options[question.answer];

    answerFeedback.textContent =
        heading + " Correct answer: " +
        correctAnswer + ". " +
        question.explanation;
}


// ==========================================
// 17. NEXT QUESTION
// ==========================================

nextButton.addEventListener("click", function () {

    if (currentQuestion === quizQuestions.length - 1) {
        finishQuiz();
        return;
    }

    currentQuestion++;

    showQuestion();

    if (!answeredQuestions[currentQuestion]) {
        startTimer();
    }
});


// ==========================================
// 18. PREVIOUS QUESTION
// ==========================================

previousButton.addEventListener("click", function () {

    if (currentQuestion === 0) {
        return;
    }

    stopTimer();

    currentQuestion--;

    showQuestion();

    if (!answeredQuestions[currentQuestion]) {
        startTimer();
    }
});


// ==========================================
// 19. SKIP QUESTION
// ==========================================

const skipButton = document.createElement("button");

skipButton.className = "secondary-button";
skipButton.id = "skip-question";
skipButton.textContent = "SKIP QUESTION →";

document.querySelector(".question-actions").insertBefore(
    skipButton,
    submitButton
);

skipButton.addEventListener("click", function () {

    if (currentQuestion === quizQuestions.length - 1) {
        finishQuiz();
        return;
    }

    stopTimer();

    currentQuestion++;

    showQuestion();

    if (!answeredQuestions[currentQuestion]) {
        startTimer();
    }
});


// ==========================================
// 20. MARK FOR REVIEW
// ==========================================

reviewButton.addEventListener("click", function () {

    markedQuestions[currentQuestion] =
        !markedQuestions[currentQuestion];

    reviewButton.textContent = markedQuestions[currentQuestion]
        ? "★ MARKED FOR REVIEW"
        : "☆ MARK FOR REVIEW";

    reviewButton.classList.toggle(
        "marked",
        markedQuestions[currentQuestion]
    );

    updateQuestionMap();
});


// ==========================================
// 21. QUESTION NAVIGATION MAP
// ==========================================

function updateQuestionMap() {

    let map = document.getElementById("question-map");

    map.innerHTML = "";

    quizQuestions.forEach((question, index) => {

        let button = document.createElement("button");

        button.className = "map-number";
        button.textContent = index + 1;

        if (index === currentQuestion) {
            button.classList.add("current");
        }

        if (answeredQuestions[index]) {
            button.classList.add("answered");
        }

        if (markedQuestions[index]) {
            button.classList.add("review");
        }

        button.addEventListener("click", function () {

            stopTimer();

            currentQuestion = index;

            showQuestion();

            if (!answeredQuestions[currentQuestion]) {
                startTimer();
            }
        });

        map.appendChild(button);
    });
}


// ==========================================
// 22. UPDATE QUIZ STATS
// ==========================================

function updateQuizStats() {

    document.getElementById("sidebar-progress").textContent =
        String(currentQuestion + 1).padStart(2, "0") +
        "/" +
        String(quizQuestions.length).padStart(2, "0");

    document.getElementById("current-score").textContent = score;
}


// ==========================================
// 23. UPDATE PROGRESS BAR
// ==========================================

function updateProgressBar() {

    let progress =
        ((currentQuestion + 1) / quizQuestions.length) * 100;

    quizProgress.style.width = progress + "%";
}


// ==========================================
// 24. TIMER
// ==========================================

function startTimer() {

    stopTimer();

    if (selectedMode === "time") {
        timerBox.classList.remove("hidden");
        timerDisplay.textContent = timer;
    } else if (Number(timerInput.value) === 0) {
        timerBox.classList.add("hidden");
        return;
    } else {
        timer = Number(timerInput.value);
        timerBox.classList.remove("hidden");
        timerDisplay.textContent = timer;
    }

    timerInterval = setInterval(function () {

        timer--;

        timerDisplay.textContent = timer;

        if (timer <= 0) {

            stopTimer();

            if (selectedMode === "time") {
                finishQuiz();
            } else {
                timeOutQuestion();
            }
        }

    }, 1000);
}

function stopTimer() {

    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}


// ==========================================
// 25. TIME OUT QUESTION
// ==========================================

function timeOutQuestion() {

    if (submitted) {
        return;
    }

    submitted = true;
    answeredQuestions[currentQuestion] = true;
    selectedAnswers[currentQuestion] = null;

    showQuestion();

    answerFeedback.textContent =
        "TIME'S UP! The correct answer is " +
        quizQuestions[currentQuestion].options[
            quizQuestions[currentQuestion].answer
        ] +
        ". " +
        quizQuestions[currentQuestion].explanation;

    answerFeedback.classList.remove("hidden");
    answerFeedback.classList.add("wrong-feedback");

    nextButton.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "SEE RESULTS →"
            : "NEXT QUESTION →";
}


// ==========================================
// 26. FINISH QUIZ
// ==========================================

function finishQuiz() {

    if (quizFinished) {
        return;
    }

    quizFinished = true;

    stopTimer();

    totalTime = Math.floor((Date.now() - startTime) / 1000);

    updateScore();

    let correct = 0;

    quizQuestions.forEach((question, index) => {

        if (selectedAnswers[index] === question.answer) {
            correct++;
        }
    });

    let accuracy = Math.round(
        (correct / quizQuestions.length) * 100
    );

    let result = {
        score: score,
        accuracy: accuracy,
        mode: selectedMode,
        topic: selectedTopic
    };

    saveProgress(result);
    displayResults(correct, accuracy);
}


// ==========================================
// 27. DISPLAY RESULTS
// ==========================================

function displayResults(correct, accuracy) {

    quizScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");

    let wrong = quizQuestions.length - correct;

    document.getElementById("final-score").textContent = score;

    document.getElementById("score-out-of").textContent =
        "OUT OF " + (quizQuestions.length * 10) + " POINTS";

    document.getElementById("correct-count").textContent = correct;
    document.getElementById("wrong-count").textContent = wrong;

    document.getElementById("accuracy").textContent =
        accuracy + "%";

    document.getElementById("time-taken").textContent =
        formatTime(totalTime);

    document.getElementById("result-best").textContent =
        getSavedProgress().best;

    document.getElementById("result-total").textContent =
        quizQuestions.length;

    let title = "";
    let message = "";

    if (accuracy >= 80) {
        title = "EXCELLENT WORK!";
        message = "You have a strong understanding of these concepts. Keep challenging yourself.";
    } else if (accuracy >= 50) {
        title = "GOOD PROGRESS!";
        message = "You're getting there. Review the explanations and keep practising.";
    } else {
        title = "KEEP PRACTISING!";
        message = "Every mistake is a learning opportunity. Try again and improve your score.";
    }

    document.getElementById("performance-title").textContent = title;
    document.getElementById("performance-text").textContent = message;
    document.getElementById("result-message").textContent = message;

    document.getElementById("results-screen").scrollIntoView({
        behavior: "smooth"
    });

    nextButton.textContent = "NEXT QUESTION →";
}


// ==========================================
// 28. FORMAT TIME
// ==========================================

function formatTime(seconds) {

    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds % 60;

    return String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0");
}


// ==========================================
// 29. REVIEW ANSWERS
// ==========================================

document.getElementById("review-answers").addEventListener(
    "click",
    function () {

        let reviewSection =
            document.getElementById("review-section");

        reviewSection.classList.toggle("hidden");

        if (!reviewSection.classList.contains("hidden")) {
            buildReview();
            reviewSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    }
);

function buildReview() {

    let reviewList = document.getElementById("review-list");

    reviewList.innerHTML = "";

    quizQuestions.forEach((question, index) => {

        let isCorrect =
            selectedAnswers[index] === question.answer;

        let item = document.createElement("div");
        item.className = "review-item";

        let number = document.createElement("span");
        number.className = "mini-label";
        number.textContent =
            "QUESTION " + String(index + 1).padStart(2, "0");

        let title = document.createElement("h3");
        title.textContent = question.question;

        let result = document.createElement("p");
        result.className = isCorrect
            ? "review-correct"
            : "review-wrong";

        result.textContent = isCorrect
            ? "YOUR ANSWER: CORRECT"
            : "YOUR ANSWER: " +
                (selectedAnswers[index] === null
                    ? "NOT ANSWERED"
                    : question.options[selectedAnswers[index]]);

        let correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            "CORRECT ANSWER: " +
            question.options[question.answer];

        let explanation = document.createElement("p");
        explanation.textContent =
            "EXPLANATION: " + question.explanation;

        item.appendChild(number);
        item.appendChild(title);
        item.appendChild(result);
        item.appendChild(correctAnswer);
        item.appendChild(explanation);

        reviewList.appendChild(item);
    });
}


// ==========================================
// 30. RETRY QUIZ
// ==========================================

document.getElementById("retry-quiz").addEventListener(
    "click",
    function () {
        startQuiz();
    }
);


// ==========================================
// 31. BACK TO ARENA
// ==========================================

document.getElementById("back-to-arena").addEventListener(
    "click",
    function () {

        stopTimer();

        resultsScreen.classList.add("hidden");
        quizScreen.classList.add("hidden");

        document.getElementById("game-modes").scrollIntoView({
            behavior: "smooth"
        });
    }
);


// ==========================================
// 32. EXIT QUIZ
// ==========================================

document.getElementById("exit-quiz").addEventListener(
    "click",
    function () {

        let confirmExit = confirm(
            "Are you sure you want to exit this quiz? Your current attempt will not be saved."
        );

        if (!confirmExit) {
            return;
        }

        stopTimer();

        quizScreen.classList.add("hidden");

        document.getElementById("game-modes").scrollIntoView({
            behavior: "smooth"
        });
    }
);


// ==========================================
// 33. PAGE INITIALIZATION
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

updateProgress();
updateSetupPreview();

console.log("AlgoVista Quiz Arena loaded successfully.");

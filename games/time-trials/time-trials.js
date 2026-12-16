
// ==========================================
// ALGOVISTA - TIME TRIALS
// ==========================================

// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const topicSelect = document.getElementById("topic-select");
const difficultyButtons = document.querySelectorAll(".difficulty");

const selectedTime = document.getElementById("selected-time");
const timeDescription = document.getElementById("time-description");

const questionNumber = document.getElementById("question-number");
const questionTopic = document.getElementById("question-topic");
const questionDifficulty = document.getElementById("question-difficulty");
const questionTitle = document.getElementById("question-title");
const questionDescription = document.getElementById("question-description");

const answerOptions = document.getElementById("answer-options");
const questionFeedback = document.getElementById("question-feedback");

const hintBtn = document.getElementById("hint-btn");
const submitBtn = document.getElementById("submit-btn");
const hintBox = document.getElementById("hint-box");

const countdown = document.getElementById("countdown");
const timerStatus = document.getElementById("timer-status");
const timerFill = document.getElementById("timer-fill");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");

const scoreDisplay = document.getElementById("score");
const streakDisplay = document.getElementById("streak");
const bestScoreDisplay = document.getElementById("best-score");

const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

const resultsSection = document.getElementById("results-section");
const resultHeading = document.getElementById("result-heading");
const resultMessage = document.getElementById("result-message");

const finalScore = document.getElementById("final-score");
const finalAccuracy = document.getElementById("final-accuracy");
const finalCorrect = document.getElementById("final-correct");
const finalStreak = document.getElementById("final-streak");

const replayBtn = document.getElementById("replay-btn");
const newSettingsBtn = document.getElementById("new-settings-btn");

document.getElementById("year").textContent = new Date().getFullYear();


// ==========================================
// 2. QUESTION BANK
// ==========================================

const questions = [

    // EASY

    {
        topic: "Arrays",
        difficulty: "Easy",
        question: "Which index represents the first element of an array in Java?",
        description: "Consider a normal zero-indexed array.",
        options: ["0", "1", "-1", "2"],
        answer: 0,
        hint: "Array indexing starts from zero.",
        explanation: "The first element of a Java array is stored at index 0."
    },

    {
        topic: "Searching",
        difficulty: "Easy",
        question: "Which searching algorithm checks elements one by one?",
        description: "It can be used even when the array is not sorted.",
        options: ["Binary Search", "Linear Search", "Merge Sort", "DFS"],
        answer: 1,
        hint: "Think about checking every element in sequence.",
        explanation: "Linear Search checks each element until it finds the target."
    },

    {
        topic: "Sorting",
        difficulty: "Easy",
        question: "Which sorting algorithm repeatedly swaps adjacent elements?",
        description: "The largest element gradually moves towards the end.",
        options: ["Merge Sort", "Quick Sort", "Bubble Sort", "Selection Sort"],
        answer: 2,
        hint: "Its name is related to bubbles.",
        explanation: "Bubble Sort compares adjacent elements and swaps them when needed."
    },

    {
        topic: "Linked Lists",
        difficulty: "Easy",
        question: "What does the last node of a singly linked list point to?",
        description: "Consider a normal singly linked list.",
        options: ["Head", "Null", "Previous node", "Itself"],
        answer: 1,
        hint: "There is no next node after the last node.",
        explanation: "The next reference of the last node is null."
    },

    {
        topic: "Stacks & Queues",
        difficulty: "Easy",
        question: "Which principle does a stack follow?",
        description: "Think about the order of insertion and removal.",
        options: ["FIFO", "LIFO", "Random", "Sorted order"],
        answer: 1,
        hint: "The most recently inserted item comes out first.",
        explanation: "A stack follows Last In, First Out (LIFO)."
    },

    // MEDIUM

    {
        topic: "Searching",
        difficulty: "Medium",
        question: "What is the time complexity of Binary Search?",
        description: "Assume the array is sorted.",
        options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
        answer: 2,
        hint: "The search space is divided in half each time.",
        explanation: "Binary Search has O(log n) time complexity."
    },

    {
        topic: "Recursion",
        difficulty: "Medium",
        question: "What is essential to stop infinite recursive calls?",
        description: "Think about the condition that stops recursion.",
        options: ["Loop", "Base case", "Array", "Sorting"],
        answer: 1,
        hint: "It tells the function when to stop calling itself.",
        explanation: "A base case stops further recursive calls."
    },

    {
        topic: "Trees",
        difficulty: "Medium",
        question: "In a binary tree, what is the maximum number of children per node?",
        description: "Consider the definition of a binary tree.",
        options: ["1", "2", "3", "4"],
        answer: 1,
        hint: "The word binary gives you a clue.",
        explanation: "A binary tree node can have at most two children."
    },

    {
        topic: "Hashing",
        difficulty: "Medium",
        question: "What is a collision in hashing?",
        description: "Think about two keys and their hash values.",
        options: [
            "Two keys get the same index",
            "A key is deleted",
            "The table becomes empty",
            "The array is sorted"
        ],
        answer: 0,
        hint: "Two different keys may map to one location.",
        explanation: "A collision occurs when multiple keys map to the same table index."
    },

    {
        topic: "Sorting",
        difficulty: "Medium",
        question: "What is the average time complexity of Merge Sort?",
        description: "Consider its divide-and-conquer approach.",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        answer: 1,
        hint: "It divides the array and merges sorted parts.",
        explanation: "Merge Sort has O(n log n) time complexity."
    },

    {
        topic: "Graphs",
        difficulty: "Medium",
        question: "Which data structure is commonly used in BFS?",
        description: "BFS explores nodes level by level.",
        options: ["Stack", "Queue", "Heap", "Hash Set"],
        answer: 1,
        hint: "The first node added should be processed first.",
        explanation: "BFS uses a queue to process vertices in FIFO order."
    },

    {
        topic: "Greedy",
        difficulty: "Medium",
        question: "What does a greedy algorithm do at each step?",
        description: "Think about its decision-making strategy.",
        options: [
            "Chooses a locally best option",
            "Checks every possible solution",
            "Always uses recursion",
            "Sorts every array"
        ],
        answer: 0,
        hint: "It makes the best-looking choice at the current step.",
        explanation: "A greedy algorithm makes a locally optimal choice at each step."
    },

    // HARD

    {
        topic: "Dynamic Programming",
        difficulty: "Hard",
        question: "Which two ideas are commonly associated with Dynamic Programming?",
        description: "They help avoid solving the same subproblems repeatedly.",
        options: [
            "Sorting and searching",
            "Overlapping subproblems and optimal substructure",
            "Pointers and arrays",
            "Queues and stacks"
        ],
        answer: 1,
        hint: "One idea involves repeated smaller problems.",
        explanation: "Dynamic Programming commonly uses overlapping subproblems and optimal substructure."
    },

    {
        topic: "Backtracking",
        difficulty: "Hard",
        question: "What happens when a choice leads to an invalid solution in backtracking?",
        description: "Think about how the algorithm explores alternatives.",
        options: [
            "It stops permanently",
            "It ignores all remaining choices",
            "It reverses the choice and tries another",
            "It sorts the choices"
        ],
        answer: 2,
        hint: "The algorithm returns to an earlier decision.",
        explanation: "Backtracking undoes a choice and explores another possible path."
    },

    {
        topic: "Trees",
        difficulty: "Hard",
        question: "What is the time complexity of searching in a balanced Binary Search Tree?",
        description: "Assume the tree remains balanced.",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        answer: 1,
        hint: "The height of a balanced tree grows logarithmically.",
        explanation: "Searching in a balanced BST takes O(log n) time."
    },

    {
        topic: "Graphs",
        difficulty: "Hard",
        question: "Which algorithm finds shortest paths from one source in a graph with non-negative edge weights?",
        description: "Choose the standard shortest-path algorithm.",
        options: ["DFS", "Dijkstra's Algorithm", "Bubble Sort", "Kruskal's Algorithm"],
        answer: 1,
        hint: "It repeatedly selects the closest unvisited vertex.",
        explanation: "Dijkstra's algorithm finds shortest paths from a source when edge weights are non-negative."
    },

    {
        topic: "Hashing",
        difficulty: "Hard",
        question: "Which collision handling method stores multiple values at the same table index using a list?",
        description: "Think about how a bucket can contain multiple entries.",
        options: [
            "Linear probing",
            "Quadratic probing",
            "Separate chaining",
            "Binary search"
        ],
        answer: 2,
        hint: "The method connects entries together.",
        explanation: "Separate chaining stores colliding entries in a list at the same index."
    },

    {
        topic: "Stacks & Queues",
        difficulty: "Hard",
        question: "Which data structure is commonly used to evaluate postfix expressions?",
        description: "Operands are processed before the operator is applied.",
        options: ["Queue", "Stack", "Graph", "Heap"],
        answer: 1,
        hint: "The most recently encountered operand is accessed first.",
        explanation: "A stack is used to evaluate postfix expressions."
    },

    {
        topic: "Linked Lists",
        difficulty: "Hard",
        question: "What is the time complexity of accessing the element at index k in a singly linked list?",
        description: "Assume you start from the head.",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 2,
        hint: "You need to move through the nodes.",
        explanation: "A linked list requires sequential traversal, so access takes O(n) time."
    }

];


// ==========================================
// 3. GAME SETTINGS
// ==========================================

const totalQuestions = 5;

const difficultySettings = {
    Easy: {
        time: 30,
        points: 20,
        description: "A quick warm-up."
    },

    Medium: {
        time: 45,
        points: 30,
        description: "A little more thinking."
    },

    Hard: {
        time: 60,
        points: 40,
        description: "Ready for a real challenge?"
    }
};


// ==========================================
// 4. GAME VARIABLES
// ==========================================

let selectedDifficulty = "Easy";
let selectedTopic = "All";

let trialQuestions = [];
let currentQuestion = 0;

let timeLeft = 30;
let timerInterval = null;

let score = 0;
let streak = 0;
let bestStreak = 0;
let correctAnswers = 0;
let attemptedAnswers = 0;

let selectedAnswer = null;
let hintUsed = false;

let trialStarted = false;
let trialPaused = false;
let questionFinished = false;
let trialFinished = false;

let bestScore = Number(localStorage.getItem("algovistaTimeTrialBest")) || 0;


// ==========================================
// 5. UPDATE DIFFICULTY
// ==========================================

function updateDifficulty() {

    const settings = difficultySettings[selectedDifficulty];

    selectedTime.textContent = settings.time + " SECONDS";
    timeDescription.textContent = settings.description;

    timeLeft = settings.time;
    updateTimerDisplay();
}

difficultyButtons.forEach(button => {

    button.addEventListener("click", function () {

        if (trialStarted && !trialFinished) {
            return;
        }

        difficultyButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedDifficulty = button.dataset.difficulty;

        updateDifficulty();
    });

});


// ==========================================
// 6. SELECT QUESTIONS
// ==========================================

function prepareQuestions() {

    selectedTopic = topicSelect.value;

    let availableQuestions = questions.filter(question => {

        const correctTopic =
            selectedTopic === "All" || question.topic === selectedTopic;

        const correctDifficulty =
            question.difficulty === selectedDifficulty;

        return correctTopic && correctDifficulty;
    });

    // If a selected topic does not have enough questions
    // at the chosen difficulty, use other questions from that topic.

    if (availableQuestions.length < totalQuestions && selectedTopic !== "All") {

        availableQuestions = questions.filter(question => {
            return question.topic === selectedTopic;
        });
    }

    // If there are still not enough, use all questions.

    if (availableQuestions.length < totalQuestions) {

        availableQuestions = questions.filter(question => {
            return question.difficulty === selectedDifficulty;
        });
    }

    // Shuffle the available questions.

    availableQuestions.sort(() => Math.random() - 0.5);

    trialQuestions = availableQuestions.slice(0, totalQuestions);
}


// ==========================================
// 7. START TRIAL
// ==========================================

function startTrial() {

    if (trialStarted && !trialFinished) {
        return;
    }

    clearInterval(timerInterval);

    prepareQuestions();

    currentQuestion = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;
    correctAnswers = 0;
    attemptedAnswers = 0;

    trialStarted = true;
    trialPaused = false;
    trialFinished = false;

    resultsSection.hidden = true;

    startBtn.textContent = "TRIAL RUNNING";
    startBtn.disabled = true;

    pauseBtn.disabled = false;
    pauseBtn.textContent = "PAUSE";

    topicSelect.disabled = true;

    difficultyButtons.forEach(button => {
        button.disabled = true;
    });

    updateScore();
    loadQuestion();
}


// ==========================================
// 8. LOAD QUESTION
// ==========================================

function loadQuestion() {

    if (currentQuestion >= trialQuestions.length) {
        finishTrial("completed");
        return;
    }

    const question = trialQuestions[currentQuestion];

    selectedAnswer = null;
    hintUsed = false;
    questionFinished = false;

    questionNumber.textContent =
        "QUESTION " + String(currentQuestion + 1).padStart(2, "0");

    questionTopic.textContent = question.topic.toUpperCase();
    questionDifficulty.textContent = question.difficulty.toUpperCase();

    questionTitle.textContent = question.question;
    questionDescription.textContent = question.description;

    answerOptions.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        const letter = String.fromCharCode(65 + index);

        button.textContent = letter + "  /  " + option;

        button.addEventListener("click", function () {
            selectOption(index);
        });

        answerOptions.appendChild(button);
    });

    questionFeedback.textContent = "Choose an answer to continue.";
    questionFeedback.className = "question-feedback";

    hintBox.hidden = true;
    hintBox.textContent = "";

    hintBtn.disabled = false;
    submitBtn.disabled = false;
    submitBtn.textContent = "SUBMIT ANSWER ↗";

    timeLeft = difficultySettings[selectedDifficulty].time;

    updateTimerDisplay();
    updateProgress();

    timerStatus.textContent = "RUNNING";

    clearInterval(timerInterval);
    startTimer();
}


// ==========================================
// 9. SELECT AN ANSWER
// ==========================================

function selectOption(index) {

    if (!trialStarted || trialPaused || questionFinished) {
        return;
    }

    selectedAnswer = index;

    const options = answerOptions.querySelectorAll(".answer-option");

    options.forEach((button, i) => {

        button.classList.remove("selected");

        if (i === index) {
            button.classList.add("selected");
        }
    });

}


// ==========================================
// 10. SUBMIT ANSWER
// ==========================================

function submitAnswer() {

    if (questionFinished || trialPaused || !trialStarted) {
        return;
    }

    // If the answer was already submitted,
    // move to the next question.

    if (submitBtn.textContent.includes("NEXT QUESTION")) {

        currentQuestion++;
        loadQuestion();
        return;
    }

    if (selectedAnswer === null) {

        questionFeedback.textContent = "Select an answer first.";
        questionFeedback.className = "question-feedback error";

        return;
    }

    clearInterval(timerInterval);

    questionFinished = true;
    attemptedAnswers++;

    const question = trialQuestions[currentQuestion];

    const options = answerOptions.querySelectorAll(".answer-option");

    options.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedAnswer && selectedAnswer !== question.answer) {
            button.classList.add("incorrect");
        }
    });

    if (selectedAnswer === question.answer) {

        correctAnswers++;
        streak++;

        if (streak > bestStreak) {
            bestStreak = streak;
        }

        let points = difficultySettings[selectedDifficulty].points;

        if (hintUsed) {
            points = Math.floor(points / 2);
        }

        score += points;

        questionFeedback.textContent =
            "CORRECT! " + question.explanation;

        questionFeedback.className = "question-feedback success";

    } else {

        streak = 0;

        questionFeedback.textContent =
            "NOT QUITE. " + question.explanation;

        questionFeedback.className = "question-feedback error";
    }

    updateScore();
    updateProgress();

    hintBtn.disabled = true;

    submitBtn.textContent =
        currentQuestion === trialQuestions.length - 1
            ? "VIEW RESULTS ↗"
            : "NEXT QUESTION ↗";

    timerStatus.textContent = "ANSWERED";

}


// ==========================================
// 11. HINT SYSTEM
// ==========================================

function showHint() {

    if (!trialStarted || trialPaused || questionFinished || hintUsed) {
        return;
    }

    const question = trialQuestions[currentQuestion];

    hintBox.textContent = "HINT: " + question.hint;
    hintBox.hidden = false;

    hintUsed = true;
    hintBtn.disabled = true;
}


// ==========================================
// 12. TIMER
// ==========================================

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(function () {

        if (trialPaused || questionFinished || trialFinished) {
            return;
        }

        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 0) {
            timeExpired();
        }

    }, 1000);
}


function updateTimerDisplay() {

    const settings = difficultySettings[selectedDifficulty];

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    countdown.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    const percentage = (timeLeft / settings.time) * 100;

    timerFill.style.width = percentage + "%";

    if (timeLeft <= 10) {
        countdown.classList.add("danger");
    } else {
        countdown.classList.remove("danger");
    }
}


function timeExpired() {

    clearInterval(timerInterval);

    if (questionFinished || trialFinished) {
        return;
    }

    questionFinished = true;
    attemptedAnswers++;
    streak = 0;

    const question = trialQuestions[currentQuestion];

    const options = answerOptions.querySelectorAll(".answer-option");

    options.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }
    });

    questionFeedback.textContent =
        "TIME'S UP! " + question.explanation;

    questionFeedback.className = "question-feedback error";

    hintBtn.disabled = true;

    submitBtn.textContent =
        currentQuestion === trialQuestions.length - 1
            ? "VIEW RESULTS ↗"
            : "NEXT QUESTION ↗";

    updateScore();
    updateProgress();

    timerStatus.textContent = "TIME'S UP";
}


// ==========================================
// 13. PAUSE AND RESUME
// ==========================================

function togglePause() {

    if (!trialStarted || trialFinished || questionFinished) {
        return;
    }

    trialPaused = !trialPaused;

    if (trialPaused) {

        clearInterval(timerInterval);

        pauseBtn.textContent = "RESUME";
        timerStatus.textContent = "PAUSED";

    } else {

        pauseBtn.textContent = "PAUSE";
        timerStatus.textContent = "RUNNING";

        startTimer();
    }
}


// ==========================================
// 14. UPDATE SCORE
// ==========================================

function updateScore() {

    scoreDisplay.textContent = score;
    streakDisplay.textContent = streak;

    bestScoreDisplay.textContent = Math.max(bestScore, score);

}


// ==========================================
// 15. UPDATE PROGRESS
// ==========================================

function updateProgress() {

    let completed = currentQuestion;

    if (questionFinished) {
        completed++;
    }

    const percentage = (completed / totalQuestions) * 100;

    progressText.textContent =
        completed + " / " + totalQuestions + " COMPLETED";

    progressFill.style.width = percentage + "%";
}


// ==========================================
// 16. FINISH TRIAL
// ==========================================

function finishTrial(reason) {

    clearInterval(timerInterval);

    trialFinished = true;
    trialStarted = false;
    trialPaused = false;

    timerStatus.textContent = "COMPLETED";

    startBtn.disabled = false;
    startBtn.textContent = "START AGAIN ↗";

    pauseBtn.disabled = true;
    pauseBtn.textContent = "PAUSE";

    topicSelect.disabled = false;

    difficultyButtons.forEach(button => {
        button.disabled = false;
    });

    const accuracy = attemptedAnswers === 0
        ? 0
        : Math.round((correctAnswers / attemptedAnswers) * 100);

    if (score > bestScore) {

        bestScore = score;

        localStorage.setItem(
            "algovistaTimeTrialBest",
            bestScore
        );
    }

    bestScoreDisplay.textContent = bestScore;

    finalScore.textContent = score;
    finalAccuracy.textContent = accuracy + "%";

    finalCorrect.textContent =
        correctAnswers + "/" + totalQuestions;

    finalStreak.textContent = bestStreak;

    if (reason === "completed") {

        resultHeading.textContent = "TRIAL COMPLETE.";

        resultMessage.textContent =
            "You made it through all five questions. Here's your performance.";

    } else {

        resultHeading.textContent = "TIME'S UP.";

        resultMessage.textContent =
            "The clock ran out. Review your performance and try again.";
    }

    resultsSection.hidden = false;

    updateProgress();

    resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// 17. RESET SETTINGS
// ==========================================

function resetTrial() {

    clearInterval(timerInterval);

    trialStarted = false;
    trialPaused = false;
    trialFinished = false;
    questionFinished = false;

    currentQuestion = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;
    correctAnswers = 0;
    attemptedAnswers = 0;

    selectedAnswer = null;
    hintUsed = false;

    timeLeft = difficultySettings[selectedDifficulty].time;

    resultsSection.hidden = true;

    topicSelect.disabled = false;

    difficultyButtons.forEach(button => {
        button.disabled = false;
    });

    startBtn.disabled = false;
    startBtn.textContent = "START TRIAL ↗";

    pauseBtn.disabled = true;
    pauseBtn.textContent = "PAUSE";

    questionNumber.textContent = "QUESTION 01";
    questionTopic.textContent = "ARRAYS";
    questionDifficulty.textContent = selectedDifficulty.toUpperCase();

    questionTitle.textContent = "Your challenge is waiting.";

    questionDescription.textContent =
        "Select your preferences and start the trial.";

    answerOptions.innerHTML = `
        <button class="answer-option" disabled>OPTION A</button>
        <button class="answer-option" disabled>OPTION B</button>
        <button class="answer-option" disabled>OPTION C</button>
        <button class="answer-option" disabled>OPTION D</button>
    `;

    questionFeedback.textContent = "Choose an answer to continue.";
    questionFeedback.className = "question-feedback";

    hintBox.hidden = true;

    hintBtn.disabled = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "SUBMIT ANSWER ↗";

    timerStatus.textContent = "NOT STARTED";

    updateDifficulty();
    updateScore();
    updateProgress();
}


// ==========================================
// 18. EVENT LISTENERS
// ==========================================

startBtn.addEventListener("click", startTrial);

pauseBtn.addEventListener("click", togglePause);

hintBtn.addEventListener("click", showHint);

submitBtn.addEventListener("click", submitAnswer);

replayBtn.addEventListener("click", function () {

    resetTrial();
    startTrial();

    document.getElementById("challenge").scrollIntoView({
        behavior: "smooth"
    });
});

newSettingsBtn.addEventListener("click", function () {

    resetTrial();

    document.getElementById("challenge").scrollIntoView({
        behavior: "smooth"
    });
});


// ==========================================
// 19. INITIAL PAGE SETUP
// ==========================================

function initializePage() {

    bestScoreDisplay.textContent = bestScore;

    updateDifficulty();
    updateScore();
    updateProgress();

}

initializePage();

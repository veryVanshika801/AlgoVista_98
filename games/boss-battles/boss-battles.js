
// ==========================================
// ALGOVISTA - BOSS BATTLES
// ==========================================


// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const bossGrid = document.getElementById("boss-grid");

const battleSection = document.getElementById("battle-section");
const resultSection = document.getElementById("result-section");

const defeatedCount = document.getElementById("defeated-count");
const totalXPDisplay = document.getElementById("total-xp");
const battleCountDisplay = document.getElementById("battle-count");

const bossAvatar = document.getElementById("boss-avatar");
const bossSymbol = document.getElementById("boss-symbol");
const bossName = document.getElementById("battle-boss-name");
const bossTopic = document.getElementById("battle-boss-topic");

const bossHealthText = document.getElementById("boss-health-text");
const bossHealthFill = document.getElementById("boss-health-fill");

const playerHealthText = document.getElementById("player-health-text");
const playerHealthFill = document.getElementById("player-health-fill");

const roundNumber = document.getElementById("round-number");
const battleTimer = document.getElementById("battle-timer");
const battleScore = document.getElementById("battle-score");
const battleCombo = document.getElementById("battle-combo");

const roundTag = document.getElementById("round-tag");
const questionDifficulty = document.getElementById("question-difficulty");
const battleQuestion = document.getElementById("battle-question");
const battleDescription = document.getElementById("battle-description");
const battleOptions = document.getElementById("battle-options");
const battleFeedback = document.getElementById("battle-feedback");

const hintBtn = document.getElementById("hint-btn");
const answerBtn = document.getElementById("answer-btn");
const hintBox = document.getElementById("hint-box");

const fiftyBtn = document.getElementById("fifty-btn");
const shieldBtn = document.getElementById("shield-btn");
const powerNote = document.getElementById("power-note");

const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const resultScore = document.getElementById("result-score");
const resultAccuracy = document.getElementById("result-accuracy");
const resultXP = document.getElementById("result-xp");
const resultCombo = document.getElementById("result-combo");

const rematchBtn = document.getElementById("rematch-btn");
const nextBossBtn = document.getElementById("next-boss-btn");
const lineupBtn = document.getElementById("lineup-btn");

document.getElementById("year").textContent = new Date().getFullYear();


// ==========================================
// 2. BOSS DATA AND QUESTION BANK
// ==========================================

const bosses = [
    {
        name: "ARRAY OVERLORD",
        topic: "ARRAYS",
        symbol: "A",
        color: "yellow",
        difficulty: "EASY",
        questions: [
            {
                difficulty: "EASY",
                question: "What is the index of the first element in a Java array?",
                description: "Think about zero-based indexing.",
                options: ["0", "1", "-1", "2"],
                answer: 0,
                hint: "Array indexing begins at zero.",
                explanation: "The first element of a Java array is at index 0."
            },
            {
                difficulty: "MEDIUM",
                question: "What is the time complexity of accessing an array element by index?",
                description: "Assume the index is valid.",
                options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
                answer: 1,
                hint: "An array can directly calculate the element's memory position.",
                explanation: "Array index access takes O(1) time."
            },
            {
                difficulty: "HARD",
                question: "Which technique is useful for finding a pair with a target sum in a sorted array?",
                description: "Try to avoid checking every possible pair.",
                options: ["Two pointers", "Bubble sort", "DFS", "Recursion only"],
                answer: 0,
                hint: "One pointer starts at each end of the array.",
                explanation: "The two-pointer technique can solve this in O(n) time."
            }
        ]
    },

    {
        name: "RECURSION BEAST",
        topic: "RECURSION",
        symbol: "R",
        color: "purple",
        difficulty: "EASY",
        questions: [
            {
                difficulty: "EASY",
                question: "What is the condition that stops recursive calls?",
                description: "Without it, recursion may continue indefinitely.",
                options: ["Loop", "Base case", "Array", "Pointer"],
                answer: 1,
                hint: "It defines when the function should stop.",
                explanation: "A base case stops further recursive calls."
            },
            {
                difficulty: "MEDIUM",
                question: "What is factorial of 4?",
                description: "Remember that factorial multiplies positive integers.",
                options: ["10", "16", "24", "12"],
                answer: 2,
                hint: "Calculate 4 × 3 × 2 × 1.",
                explanation: "4! = 4 × 3 × 2 × 1 = 24."
            },
            {
                difficulty: "HARD",
                question: "What is the time complexity of the naive recursive Fibonacci algorithm?",
                description: "Assume it calculates each term using two recursive calls.",
                options: ["O(n)", "O(log n)", "O(2ⁿ)", "O(1)"],
                answer: 2,
                hint: "Many subproblems are calculated repeatedly.",
                explanation: "The naive recursive Fibonacci algorithm has exponential time complexity."
            }
        ]
    },

    {
        name: "SORTING SENTINEL",
        topic: "SORTING",
        symbol: "S",
        color: "cyan",
        difficulty: "MEDIUM",
        questions: [
            {
                difficulty: "EASY",
                question: "Which sorting algorithm compares adjacent elements?",
                description: "It repeatedly swaps elements that are out of order.",
                options: ["Merge Sort", "Bubble Sort", "Quick Sort", "Heap Sort"],
                answer: 1,
                hint: "Think about elements bubbling towards the end.",
                explanation: "Bubble Sort repeatedly compares and swaps adjacent elements."
            },
            {
                difficulty: "MEDIUM",
                question: "What is the average time complexity of Merge Sort?",
                description: "It uses a divide-and-conquer approach.",
                options: ["O(n²)", "O(n)", "O(n log n)", "O(log n)"],
                answer: 2,
                hint: "It divides the array and merges sorted halves.",
                explanation: "Merge Sort runs in O(n log n) time."
            },
            {
                difficulty: "HARD",
                question: "What is the worst-case time complexity of Quick Sort?",
                description: "Consider repeatedly choosing a poor pivot.",
                options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
                answer: 2,
                hint: "The partitions can become highly unbalanced.",
                explanation: "Quick Sort has O(n²) worst-case time complexity."
            }
        ]
    },

    {
        name: "TREE TITAN",
        topic: "TREES",
        symbol: "T",
        color: "orange",
        difficulty: "MEDIUM",
        questions: [
            {
                difficulty: "EASY",
                question: "How many children can a binary tree node have at most?",
                description: "Think about the meaning of binary.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                hint: "Binary means two.",
                explanation: "A binary tree node can have at most two children."
            },
            {
                difficulty: "MEDIUM",
                question: "Which traversal visits the root between the left and right subtrees?",
                description: "Think about the order: left, root, right.",
                options: ["Preorder", "Inorder", "Postorder", "Level order"],
                answer: 1,
                hint: "The root is visited in the middle.",
                explanation: "Inorder traversal visits Left, Root, Right."
            },
            {
                difficulty: "HARD",
                question: "What is the search complexity in a balanced Binary Search Tree?",
                description: "Assume the tree remains balanced.",
                options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
                answer: 1,
                hint: "The height of a balanced tree is logarithmic.",
                explanation: "Searching in a balanced BST takes O(log n) time."
            }
        ]
    },

    {
        name: "GRAPH GUARDIAN",
        topic: "GRAPHS",
        symbol: "G",
        color: "pink",
        difficulty: "MEDIUM",
        questions: [
            {
                difficulty: "EASY",
                question: "What does a vertex represent in a graph?",
                description: "A graph contains vertices and edges.",
                options: ["A node", "A sorting step", "An array index", "A loop"],
                answer: 0,
                hint: "It is one of the points in a graph.",
                explanation: "A vertex is a node in a graph."
            },
            {
                difficulty: "MEDIUM",
                question: "Which data structure is commonly used in BFS?",
                description: "BFS explores vertices level by level.",
                options: ["Stack", "Queue", "Heap", "Array only"],
                answer: 1,
                hint: "The first inserted element should be processed first.",
                explanation: "BFS uses a queue and follows FIFO order."
            },
            {
                difficulty: "HARD",
                question: "Which algorithm finds shortest paths from one source with non-negative edge weights?",
                description: "Choose the standard shortest-path algorithm.",
                options: ["DFS", "Dijkstra", "Kruskal", "Prim"],
                answer: 1,
                hint: "It repeatedly selects the closest unvisited vertex.",
                explanation: "Dijkstra's algorithm solves the single-source shortest-path problem for non-negative weights."
            }
        ]
    },

    {
        name: "HASHING HYDRA",
        topic: "HASHING",
        symbol: "H",
        color: "purple",
        difficulty: "HARD",
        questions: [
            {
                difficulty: "EASY",
                question: "What is a hash function used for?",
                description: "Think about where a key is stored in a hash table.",
                options: ["Sorting keys", "Mapping keys to indices", "Deleting arrays", "Traversing trees"],
                answer: 1,
                hint: "It calculates a table location.",
                explanation: "A hash function maps a key to an index in a hash table."
            },
            {
                difficulty: "MEDIUM",
                question: "What is a hashing collision?",
                description: "Consider two different keys.",
                options: [
                    "Two keys map to the same index",
                    "A key is deleted",
                    "The table becomes empty",
                    "The table is sorted"
                ],
                answer: 0,
                hint: "Different keys can produce the same location.",
                explanation: "A collision occurs when different keys map to the same index."
            },
            {
                difficulty: "HARD",
                question: "Which method stores colliding keys in a list at the same index?",
                description: "This method keeps multiple entries in one bucket.",
                options: ["Linear probing", "Quadratic probing", "Separate chaining", "Binary search"],
                answer: 2,
                hint: "The colliding entries are connected together.",
                explanation: "Separate chaining stores colliding entries in a list at the same index."
            }
        ]
    },

    {
        name: "GREEDY GLADIATOR",
        topic: "GREEDY",
        symbol: "G",
        color: "orange",
        difficulty: "HARD",
        questions: [
            {
                difficulty: "EASY",
                question: "What does a greedy algorithm choose at each step?",
                description: "Think about its decision-making strategy.",
                options: [
                    "A locally best option",
                    "A random option",
                    "Every possible option",
                    "The last option"
                ],
                answer: 0,
                hint: "It chooses what looks best right now.",
                explanation: "A greedy algorithm makes a locally optimal choice at each step."
            },
            {
                difficulty: "MEDIUM",
                question: "Which problem is commonly solved using a greedy strategy?",
                description: "Think about selecting non-overlapping activities.",
                options: [
                    "Activity selection",
                    "Matrix multiplication",
                    "N-Queens",
                    "String reversal"
                ],
                answer: 0,
                hint: "Choose activities based on their finishing times.",
                explanation: "Activity selection is a classic greedy algorithm problem."
            },
            {
                difficulty: "HARD",
                question: "Which algorithm builds a minimum spanning tree by selecting the smallest available edge without forming a cycle?",
                description: "It uses a greedy edge-selection strategy.",
                options: ["Dijkstra", "Kruskal", "DFS", "Binary Search"],
                answer: 1,
                hint: "It sorts edges and checks for cycles.",
                explanation: "Kruskal's algorithm builds a minimum spanning tree by selecting edges in increasing weight order without creating cycles."
            }
        ]
    },

    {
        name: "THE FINAL ALGORITHM",
        topic: "DP + BACKTRACKING",
        symbol: "F",
        color: "pink",
        difficulty: "BOSS LEVEL",
        questions: [
            {
                difficulty: "EASY",
                question: "What is memoization?",
                description: "It is a technique used in Dynamic Programming.",
                options: [
                    "Storing results of solved subproblems",
                    "Sorting an array",
                    "Deleting duplicate nodes",
                    "Creating a graph"
                ],
                answer: 0,
                hint: "Previously calculated results are saved.",
                explanation: "Memoization stores results so repeated subproblems do not need to be recalculated."
            },
            {
                difficulty: "MEDIUM",
                question: "Which two properties are commonly associated with Dynamic Programming?",
                description: "They explain when DP can be useful.",
                options: [
                    "Overlapping subproblems and optimal substructure",
                    "Sorting and searching",
                    "Pointers and arrays",
                    "Queues and stacks"
                ],
                answer: 0,
                hint: "One property involves repeated smaller problems.",
                explanation: "Dynamic Programming commonly uses overlapping subproblems and optimal substructure."
            },
            {
                difficulty: "HARD",
                question: "What does backtracking do when a choice cannot lead to a valid solution?",
                description: "Think about how it explores different possibilities.",
                options: [
                    "Stops permanently",
                    "Undoes the choice and tries another",
                    "Sorts all choices",
                    "Repeats the same choice"
                ],
                answer: 1,
                hint: "It returns to an earlier decision.",
                explanation: "Backtracking undoes a choice and explores another possible path."
            }
        ]
    }
];


// ==========================================
// 3. SAVED PROGRESS
// ==========================================

const defaultProgress = {
    unlocked: 1,
    defeated: [],
    xp: 0,
    battles: 0,
    records: {}
};

let savedProgress;

try {
    savedProgress = JSON.parse(
        localStorage.getItem("algovistaBossProgress")
    ) || defaultProgress;
} catch (error) {
    savedProgress = defaultProgress;
}

if (
    !Array.isArray(savedProgress.defeated) ||
    typeof savedProgress.records !== "object" ||
    savedProgress.records === null
) {
    savedProgress = defaultProgress;
}

savedProgress.unlocked = Math.max(
    1,
    Math.min(8, Number(savedProgress.unlocked) || 1)
);

savedProgress.xp = Number(savedProgress.xp) || 0;
savedProgress.battles = Number(savedProgress.battles) || 0;


function saveProgress() {

    localStorage.setItem(
        "algovistaBossProgress",
        JSON.stringify(savedProgress)
    );
}


// ==========================================
// 4. GAME VARIABLES
// ==========================================

let currentBossIndex = 0;
let currentBoss = null;
let currentQuestionIndex = 0;

let bossHealth = 3;
let playerHealth = 3;

let score = 0;
let combo = 0;
let bestCombo = 0;
let correctAnswers = 0;
let attemptedAnswers = 0;

let timeLeft = 30;
let timerInterval = null;

let selectedAnswer = null;

let hintUsed = false;
let fiftyUsed = false;
let shieldUsed = false;
let shieldActive = false;

let questionFinished = false;
let battleFinished = false;


// ==========================================
// 5. RENDER BOSS CARDS
// ==========================================

function renderBosses() {

    bossGrid.innerHTML = "";

    bosses.forEach((boss, index) => {

        const unlocked = index < savedProgress.unlocked;
        const defeated = savedProgress.defeated.includes(index);

        const record = savedProgress.records[index];

        const card = document.createElement("article");

        card.className = "boss-card";

        if (!unlocked) {
            card.classList.add("locked");
        }

        const status = defeated
            ? "DEFEATED"
            : unlocked
                ? "UNLOCKED"
                : "LOCKED";

        const action = defeated ? "REMATCH" : "FIGHT";

        card.innerHTML = `
            <div class="boss-card-top">
                <span class="boss-number">
                    BOSS ${String(index + 1).padStart(2, "0")}
                </span>
                <span class="boss-status ${!unlocked ? "locked-status" : ""}">
                    ${status}
                </span>
            </div>

            <div class="boss-art ${boss.color}">
                <span>${unlocked ? boss.symbol : "?"}</span>
            </div>

            <h3>${boss.name}</h3>
            <p class="boss-topic">${boss.topic}</p>

            <div class="boss-card-bottom">
                <span class="boss-difficulty">${boss.difficulty}</span>
                <button class="boss-action" ${!unlocked ? "disabled" : ""}>
                    ${unlocked ? action + " ↗" : "LOCKED"}
                </button>
            </div>

            <p class="boss-record">
                ${record ? "BEST SCORE: " + record : "3 ROUNDS / BATTLE"}
            </p>
        `;

        const button = card.querySelector(".boss-action");

        if (unlocked) {
            button.addEventListener("click", function () {
                startBattle(index);
            });
        }

        bossGrid.appendChild(card);
    });

    updateDashboard();
}


// ==========================================
// 6. UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    defeatedCount.textContent =
        savedProgress.defeated.length + "/8";

    totalXPDisplay.textContent = savedProgress.xp;

    battleCountDisplay.textContent = savedProgress.battles;
}


// ==========================================
// 7. START BATTLE
// ==========================================

function startBattle(index) {

    clearInterval(timerInterval);

    currentBossIndex = index;
    currentBoss = bosses[index];

    currentQuestionIndex = 0;

    bossHealth = 3;
    playerHealth = 3;

    score = 0;
    combo = 0;
    bestCombo = 0;
    correctAnswers = 0;
    attemptedAnswers = 0;

    hintUsed = false;
    fiftyUsed = false;
    shieldUsed = false;
    shieldActive = false;

    questionFinished = false;
    battleFinished = false;

    resultSection.hidden = true;
    battleSection.hidden = false;

    bossName.textContent = currentBoss.name;
    bossTopic.textContent = currentBoss.topic;
    bossSymbol.textContent = currentBoss.symbol;

    bossAvatar.className = "fighter-avatar boss-avatar";
    bossAvatar.style.background = getComputedColor(currentBoss.color);

    bossHealth = currentBoss.questions.length;

    updateHealth();
    updateBattleStats();
    updatePowerUps();

    renderQuestion();

    battleSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// 8. GET BOSS COLOR
// ==========================================

function getComputedColor(color) {

    const colors = {
        yellow: "#ffe500",
        cyan: "#55c4c5",
        pink: "#ffb6cb",
        purple: "#d9d0ff",
        orange: "#ffb45f"
    };

    return colors[color] || "#ffe500";
}


// ==========================================
// 9. LOAD QUESTION
// ==========================================

function renderQuestion() {

    clearInterval(timerInterval);

    if (currentQuestionIndex >= currentBoss.questions.length) {
        finishBattle(true);
        return;
    }

    const question = currentBoss.questions[currentQuestionIndex];

    selectedAnswer = null;
    hintUsed = false;
    questionFinished = false;

    timeLeft = 30;

    roundNumber.textContent =
        String(currentQuestionIndex + 1).padStart(2, "0") + " / 03";

    roundTag.textContent =
        "ROUND " + String(currentQuestionIndex + 1).padStart(2, "0");

    questionDifficulty.textContent = question.difficulty;

    battleQuestion.textContent = question.question;
    battleDescription.textContent = question.description;

    battleOptions.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "battle-option";

        button.textContent =
            String.fromCharCode(65 + index) + " / " + option;

        button.addEventListener("click", function () {
            selectAnswer(index);
        });

        battleOptions.appendChild(button);
    });

    battleFeedback.textContent = "Choose your answer.";
    battleFeedback.className = "battle-feedback";

    hintBox.hidden = true;
    hintBox.textContent = "";

    hintBtn.disabled = false;
    answerBtn.disabled = false;
    answerBtn.textContent = "ATTACK ↗";

    updatePowerUps();
    updateBattleStats();
    updateHealth();
    updateTimer();

    startTimer();
}


// ==========================================
// 10. SELECT ANSWER
// ==========================================

function selectAnswer(index) {

    if (questionFinished || battleFinished) {
        return;
    }

    const options = battleOptions.querySelectorAll(".battle-option");

    if (options[index].disabled) {
        return;
    }

    selectedAnswer = index;

    options.forEach((button, i) => {

        button.classList.remove("selected");

        if (i === index) {
            button.classList.add("selected");
        }
    });
}


// ==========================================
// 11. SUBMIT ANSWER
// ==========================================

function submitAnswer() {

    if (battleFinished || questionFinished) {
        return;
    }

    if (selectedAnswer === null) {

        battleFeedback.textContent = "Choose an option first.";
        battleFeedback.className = "battle-feedback error";

        return;
    }

    clearInterval(timerInterval);

    questionFinished = true;
    attemptedAnswers++;

    const question = currentBoss.questions[currentQuestionIndex];

    const options = battleOptions.querySelectorAll(".battle-option");

    options.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (
            index === selectedAnswer &&
            selectedAnswer !== question.answer
        ) {
            button.classList.add("incorrect");
        }
    });

    if (selectedAnswer === question.answer) {

        correctAnswers++;

        combo++;

        if (combo > bestCombo) {
            bestCombo = combo;
        }

        let points = 100;

        if (hintUsed) {
            points -= 25;
        }

        points += Math.max(0, combo - 1) * 10;

        score += points;

        bossHealth--;

        battleFeedback.textContent =
            "HIT! " + question.explanation;

        battleFeedback.className = "battle-feedback success";

    } else {

        combo = 0;

        if (shieldActive) {

            shieldActive = false;

            battleFeedback.textContent =
                "SHIELD ACTIVATED! Your health is protected. " +
                question.explanation;

            battleFeedback.className = "battle-feedback success";

        } else {

            playerHealth--;

            battleFeedback.textContent =
                "MISS! " + question.explanation;

            battleFeedback.className = "battle-feedback error";
        }
    }

    hintBtn.disabled = true;
    answerBtn.disabled = false;

    answerBtn.textContent =
        currentQuestionIndex === 2
            ? "FINISH BATTLE ↗"
            : "NEXT ROUND ↗";

    updateHealth();
    updateBattleStats();
    updatePowerUps();
}


// ==========================================
// 12. MOVE TO NEXT ROUND
// ==========================================

function nextRound() {

    if (!questionFinished || battleFinished) {
        return;
    }

    if (bossHealth <= 0) {
        finishBattle(true);
        return;
    }

    if (playerHealth <= 0) {
        finishBattle(false);
        return;
    }

    currentQuestionIndex++;

    renderQuestion();
}


// ==========================================
// 13. HINT SYSTEM
// ==========================================

function useHint() {

    if (questionFinished || hintUsed || battleFinished) {
        return;
    }

    const question = currentBoss.questions[currentQuestionIndex];

    hintBox.textContent = "HINT: " + question.hint;
    hintBox.hidden = false;

    hintUsed = true;
    hintBtn.disabled = true;
}


// ==========================================
// 14. 50/50 POWER-UP
// ==========================================

function useFifty() {

    if (fiftyUsed || questionFinished || battleFinished) {
        return;
    }

    const question = currentBoss.questions[currentQuestionIndex];

    const options = battleOptions.querySelectorAll(".battle-option");

    let removed = 0;

    options.forEach((button, index) => {

        if (index !== question.answer && removed < 2) {

            button.disabled = true;
            button.classList.add("eliminated");

            if (selectedAnswer === index) {
                selectedAnswer = null;
                button.classList.remove("selected");
            }

            removed++;
        }
    });

    fiftyUsed = true;

    updatePowerUps();
}


// ==========================================
// 15. SHIELD POWER-UP
// ==========================================

function useShield() {

    if (shieldUsed || questionFinished || battleFinished) {
        return;
    }

    shieldUsed = true;
    shieldActive = true;

    powerNote.textContent =
        "SHIELD ACTIVE — your next incorrect answer will not reduce health.";

    updatePowerUps();
}


// ==========================================
// 16. UPDATE POWER-UPS
// ==========================================

function updatePowerUps() {

    fiftyBtn.disabled =
        fiftyUsed || questionFinished || battleFinished;

    shieldBtn.disabled =
        shieldUsed || questionFinished || battleFinished;

    if (shieldActive) {

        powerNote.textContent =
            "SHIELD ACTIVE — protected against one incorrect answer.";

    } else {

        powerNote.textContent =
            "Each power-up can be used once per battle.";
    }
}


// ==========================================
// 17. TIMER
// ==========================================

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(function () {

        if (questionFinished || battleFinished) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            timeExpired();
        }

    }, 1000);
}


function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    battleTimer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeLeft <= 10) {
        battleTimer.style.color = "#bd344a";
    } else {
        battleTimer.style.color = "var(--black)";
    }
}


// ==========================================
// 18. TIME EXPIRED
// ==========================================

function timeExpired() {

    if (questionFinished || battleFinished) {
        return;
    }

    clearInterval(timerInterval);

    questionFinished = true;
    attemptedAnswers++;

    combo = 0;

    const question = currentBoss.questions[currentQuestionIndex];

    if (shieldActive) {

        shieldActive = false;

        battleFeedback.textContent =
            "TIME'S UP! Your shield protected you. " +
            question.explanation;

        battleFeedback.className = "battle-feedback success";

    } else {

        playerHealth--;

        battleFeedback.textContent =
            "TIME'S UP! " + question.explanation;

        battleFeedback.className = "battle-feedback error";
    }

    const options = battleOptions.querySelectorAll(".battle-option");

    options.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }
    });

    hintBtn.disabled = true;
    answerBtn.disabled = false;

    answerBtn.textContent =
        currentQuestionIndex === 2
            ? "FINISH BATTLE ↗"
            : "NEXT ROUND ↗";

    updateHealth();
    updateBattleStats();
    updatePowerUps();
}


// ==========================================
// 19. UPDATE HEALTH BARS
// ==========================================

function updateHealth() {

    const maximum = currentBoss
        ? currentBoss.questions.length
        : 3;

    bossHealthText.textContent =
        Math.max(0, bossHealth) + " / " + maximum;

    playerHealthText.textContent =
        Math.max(0, playerHealth) + " / 3";

    bossHealthFill.style.width =
        (Math.max(0, bossHealth) / maximum * 100) + "%";

    playerHealthFill.style.width =
        (Math.max(0, playerHealth) / 3 * 100) + "%";
}


// ==========================================
// 20. UPDATE BATTLE STATS
// ==========================================

function updateBattleStats() {

    battleScore.textContent = score;
    battleCombo.textContent = combo;
}


// ==========================================
// 21. FINISH BATTLE
// ==========================================

function finishBattle(victory) {

    clearInterval(timerInterval);

    battleFinished = true;
    questionFinished = true;

    savedProgress.battles++;

    let xpEarned = 0;

    if (victory) {

        xpEarned = 100 + score;

        if (!savedProgress.defeated.includes(currentBossIndex)) {

            savedProgress.defeated.push(currentBossIndex);
        }

        savedProgress.unlocked = Math.max(
            savedProgress.unlocked,
            Math.min(8, currentBossIndex + 2)
        );

        resultTitle.textContent = "BOSS DEFEATED.";

        resultDescription.textContent =
            "You conquered " + currentBoss.name + "! The next challenge awaits.";

        nextBossBtn.hidden = currentBossIndex === bosses.length - 1;

    } else {

        resultTitle.textContent = "BATTLE LOST.";

        resultDescription.textContent =
            "The boss won this round. Review your answers and try again.";

        nextBossBtn.hidden = true;
    }

    savedProgress.xp += xpEarned;

    const oldRecord = Number(savedProgress.records[currentBossIndex]) || 0;

    if (score > oldRecord) {
        savedProgress.records[currentBossIndex] = score;
    }

    saveProgress();

    const accuracy = attemptedAnswers === 0
        ? 0
        : Math.round((correctAnswers / attemptedAnswers) * 100);

    resultScore.textContent = score;
    resultAccuracy.textContent = accuracy + "%";
    resultXP.textContent = xpEarned;
    resultCombo.textContent = bestCombo;

    resultSection.hidden = false;

    answerBtn.disabled = true;
    hintBtn.disabled = true;

    updateDashboard();
    renderBosses();

    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// 22. EXIT BATTLE
// ==========================================

function exitBattle() {

    clearInterval(timerInterval);

    battleFinished = true;

    battleSection.hidden = true;
    resultSection.hidden = true;

    renderBosses();

    document.getElementById("bosses").scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// 23. BUTTON EVENTS
// ==========================================

answerBtn.addEventListener("click", function () {

    if (questionFinished) {
        nextRound();
    } else {
        submitAnswer();
    }
});

hintBtn.addEventListener("click", useHint);

fiftyBtn.addEventListener("click", useFifty);

shieldBtn.addEventListener("click", useShield);

document.getElementById("exit-battle-btn")
    .addEventListener("click", exitBattle);


rematchBtn.addEventListener("click", function () {
    startBattle(currentBossIndex);
});

nextBossBtn.addEventListener("click", function () {

    if (currentBossIndex < bosses.length - 1) {
        startBattle(currentBossIndex + 1);
    }
});

lineupBtn.addEventListener("click", function () {

    battleSection.hidden = true;
    resultSection.hidden = true;

    renderBosses();

    document.getElementById("bosses").scrollIntoView({
        behavior: "smooth"
    });
});


// ==========================================
// 24. INITIAL PAGE SETUP
// ==========================================

function initializePage() {

    renderBosses();
    updateDashboard();

}

initializePage();

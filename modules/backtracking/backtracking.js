
// ==========================================
// ALGOVISTA - BACKTRACKING MODULE
// ==========================================


// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const problemSelect = document.getElementById("problem-select");
const customInput = document.getElementById("custom-input");
const inputArea = document.getElementById("input-area");
const generateBtn = document.getElementById("generate-btn");

const visualBoard = document.getElementById("visual-board");
const boardStatus = document.getElementById("board-status");

const stepNumber = document.getElementById("step-number");
const totalSteps = document.getElementById("total-steps");
const progressFill = document.getElementById("progress-fill");

const stepTitle = document.getElementById("step-title");
const stepDescription = document.getElementById("step-description");
const recursionStatus = document.getElementById("recursion-status");

const choiceCount = document.getElementById("choice-count");
const backtrackCount = document.getElementById("backtrack-count");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const stepBtn = document.getElementById("step-btn");
const resetBtn = document.getElementById("reset-btn");

const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speed-value");

const pseudoCode = document.getElementById("pseudo-code");
const explanation = document.getElementById("explanation");
const resultMessage = document.getElementById("result-message");

document.getElementById("year").textContent = new Date().getFullYear();


// ==========================================
// 2. VARIABLES
// ==========================================

let steps = [];
let currentStep = 0;
let timer = null;

let choices = 0;
let backtracks = 0;

let isPlaying = false;

const maze = [
    [0, 0, 1, 0, 0],
    [1, 0, 1, 0, 1],
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0]
];


// ==========================================
// 3. PROBLEM INFORMATION
// ==========================================

const problemInfo = {

    queens: {
        title: "N-Queens",
        pseudo:
`function solve(row):
    if row == N:
        solution found
        return

    for each column:
        if position is safe:
            place queen
            solve(row + 1)
            remove queen`,
        description:
            "Place one queen in each row. Before placing it, check whether another queen attacks the same column or diagonal."
    },

    maze: {
        title: "Rat in a Maze",
        pseudo:
`function solve(row, col):
    if destination reached:
        return true

    if position is not valid:
        return false

    mark current cell

    explore next directions

    undo current cell
    return false`,
        description:
            "Start at the top-left corner and explore possible directions. If a path reaches a dead end, undo the move and try another direction."
    },

    subset: {
        title: "Subset Sum",
        pseudo:
`function solve(index, sum):
    if sum == target:
        solution found
        return

    if index == N:
        return

    include current element
    solve(next index)

    exclude current element
    solve(next index)`,
        description:
            "For every number, explore two possibilities: include it in the subset or leave it out. Check whether the selected numbers reach the target."
    },

    permutations: {
        title: "Permutations",
        pseudo:
`function generate(index):
    if index == N:
        print arrangement
        return

    for each unused element:
        select element
        generate(next index)
        undo selection`,
        description:
            "Choose one unused element at a time. When every position is filled, one complete permutation has been created."
    }

};


// ==========================================
// 4. SAVE A VISUALIZATION STEP
// ==========================================

function saveStep(title, description, type, data, status) {

    steps.push({
        title: title,
        description: description,
        type: type,
        data: JSON.parse(JSON.stringify(data)),
        status: status
    });

}


// ==========================================
// 5. N-QUEENS
// ==========================================

function generateQueens(n) {

    let board = [];

    for (let i = 0; i < n; i++) {
        board.push(Array(n).fill(0));
    }

    function isSafe(row, col) {

        // Check the same column.

        for (let i = 0; i < row; i++) {
            if (board[i][col] === 1) {
                return false;
            }
        }

        // Check upper-left diagonal.

        let i = row - 1;
        let j = col - 1;

        while (i >= 0 && j >= 0) {

            if (board[i][j] === 1) {
                return false;
            }

            i--;
            j--;
        }

        // Check upper-right diagonal.

        i = row - 1;
        j = col + 1;

        while (i >= 0 && j < n) {

            if (board[i][j] === 1) {
                return false;
            }

            i--;
            j++;
        }

        return true;
    }

    function solve(row) {

        if (row === n) {

            saveStep(
                "Solution found!",
                "All queens have been placed without attacking each other.",
                "queens",
                { board: board, row: -1, col: -1 },
                "SOLUTION"
            );

            return true;
        }

        for (let col = 0; col < n; col++) {

            choices++;

            if (isSafe(row, col)) {

                board[row][col] = 1;

                saveStep(
                    "Place a queen",
                    "Position (" + row + ", " + col + ") is safe. Place a queen and move to the next row.",
                    "queens",
                    { board: board, row: row, col: col },
                    "VALID"
                );

                if (solve(row + 1)) {
                    return true;
                }

                board[row][col] = 0;

                backtracks++;

                saveStep(
                    "Backtrack",
                    "This choice did not lead to a solution. Remove the queen and try another column.",
                    "queens",
                    { board: board, row: row, col: col },
                    "BACKTRACK"
                );

            } else {

                saveStep(
                    "Invalid position",
                    "Another queen attacks this position. Try the next column.",
                    "queens",
                    { board: board, row: row, col: col },
                    "INVALID"
                );

            }
        }

        return false;
    }

    const found = solve(0);

    if (!found) {
        resultMessage.textContent = "No solution found for this board size.";
    } else {
        resultMessage.textContent = "N-Queens solution generated. Watch each decision using the controls.";
    }

}


// ==========================================
// 6. RAT IN A MAZE
// ==========================================

function generateMaze() {

    let path = [];

    for (let i = 0; i < maze.length; i++) {
        path.push(Array(maze.length).fill(0));
    }

    const n = maze.length;

    function solve(row, col) {

        // Check boundaries and blocked cells.

        if (
            row < 0 ||
            col < 0 ||
            row >= n ||
            col >= n ||
            maze[row][col] === 1 ||
            path[row][col] === 1
        ) {

            saveStep(
                "Invalid move",
                "This cell is blocked, outside the maze, or already visited.",
                "maze",
                {
                    path: path,
                    row: row,
                    col: col
                },
                "INVALID"
            );

            return false;
        }

        path[row][col] = 1;

        saveStep(
            "Explore cell",
            "Move to cell (" + row + ", " + col + ") and mark it as part of the current path.",
            "maze",
            {
                path: path,
                row: row,
                col: col
            },
            "VALID"
        );

        // Destination reached.

        if (row === n - 1 && col === n - 1) {

            saveStep(
                "Destination reached!",
                "The rat has found a valid path from the start to the destination.",
                "maze",
                {
                    path: path,
                    row: row,
                    col: col
                },
                "SOLUTION"
            );

            return true;
        }

        // Explore down, right, up and left.

        if (solve(row + 1, col)) return true;
        if (solve(row, col + 1)) return true;
        if (solve(row - 1, col)) return true;
        if (solve(row, col - 1)) return true;

        // Undo the move.

        path[row][col] = 0;

        backtracks++;

        saveStep(
            "Backtrack",
            "No valid route continues from this cell. Remove it from the current path.",
            "maze",
            {
                path: path,
                row: row,
                col: col
            },
            "BACKTRACK"
        );

        return false;
    }

    const found = solve(0, 0);

    if (!found) {
        resultMessage.textContent = "No path exists through this maze.";
    } else {
        resultMessage.textContent = "A valid maze path has been found.";
    }

}


// ==========================================
// 7. SUBSET SUM
// ==========================================

function generateSubset(numbers, target) {

    let selected = [];

    function solve(index, sum) {

        if (sum === target) {

            saveStep(
                "Target reached!",
                "The selected numbers add up to " + target + ". A valid subset has been found.",
                "subset",
                {
                    numbers: numbers,
                    selected: selected,
                    index: -1
                },
                "SOLUTION"
            );

            return true;
        }

        if (index === numbers.length || sum > target) {

            saveStep(
                "Dead end",
                "This selection cannot reach the target. Return and try another choice.",
                "subset",
                {
                    numbers: numbers,
                    selected: selected,
                    index: index
                },
                "INVALID"
            );

            return false;
        }

        // Include the current number.

        selected.push(index);
        choices++;

        saveStep(
            "Include " + numbers[index],
            "Include " + numbers[index] + ". Current sum is " + (sum + numbers[index]) + ".",
            "subset",
            {
                numbers: numbers,
                selected: selected,
                index: index
            },
            "VALID"
        );

        if (solve(index + 1, sum + numbers[index])) {
            return true;
        }

        // Undo the selection.

        selected.pop();
        backtracks++;

        saveStep(
            "Undo selection",
            "Remove " + numbers[index] + " and explore the option without it.",
            "subset",
            {
                numbers: numbers,
                selected: selected,
                index: index
            },
            "BACKTRACK"
        );

        // Exclude the current number.

        choices++;

        saveStep(
            "Exclude " + numbers[index],
            "Skip " + numbers[index] + " and continue with the next number.",
            "subset",
            {
                numbers: numbers,
                selected: selected,
                index: index
            },
            "VALID"
        );

        if (solve(index + 1, sum)) {
            return true;
        }

        return false;
    }

    const found = solve(0, 0);

    if (!found) {
        resultMessage.textContent = "No subset was found for this target.";
    } else {
        resultMessage.textContent = "A subset that reaches the target has been found.";
    }

}


// ==========================================
// 8. PERMUTATIONS
// ==========================================

function generatePermutations(numbers) {

    let arrangement = [];
    let used = Array(numbers.length).fill(false);

    let solutionCount = 0;
    const maxSolutions = 24;

    function solve() {

        if (arrangement.length === numbers.length) {

            solutionCount++;

            saveStep(
                "Permutation completed",
                "A complete arrangement has been created: " + arrangement.join(", "),
                "permutations",
                {
                    numbers: numbers,
                    arrangement: arrangement
                },
                "SOLUTION"
            );

            return solutionCount >= maxSolutions;
        }

        for (let i = 0; i < numbers.length; i++) {

            if (used[i]) {
                continue;
            }

            choices++;

            arrangement.push(numbers[i]);
            used[i] = true;

            saveStep(
                "Choose " + numbers[i],
                "Add " + numbers[i] + " to the current arrangement.",
                "permutations",
                {
                    numbers: numbers,
                    arrangement: arrangement
                },
                "VALID"
            );

            if (solve()) {
                return true;
            }

            arrangement.pop();
            used[i] = false;

            backtracks++;

            saveStep(
                "Backtrack",
                "Remove the last selected element and try another unused element.",
                "permutations",
                {
                    numbers: numbers,
                    arrangement: arrangement
                },
                "BACKTRACK"
            );

        }

        return false;
    }

    solve();

    resultMessage.textContent =
        "Generated " + solutionCount +
        " permutation(s). The visualizer limits the display to 24 solutions.";

}


// ==========================================
// 9. GENERATE THE SELECTED PROBLEM
// ==========================================

function generateProblem() {

    stopVisualization();

    steps = [];
    currentStep = 0;
    choices = 0;
    backtracks = 0;

    const problem = problemSelect.value;
    const input = customInput.value.trim();

    resultMessage.textContent = "Generating steps...";

    if (problem === "queens") {

        const n = Number(input);

        if (!Number.isInteger(n) || n < 4 || n > 8) {
            resultMessage.textContent = "Enter a board size from 4 to 8 for N-Queens.";
            return;
        }

        generateQueens(n);

    }

    else if (problem === "maze") {

        generateMaze();

    }

    else if (problem === "subset") {

        const parts = input.split(";");

        if (parts.length !== 2) {
            resultMessage.textContent =
                "Enter numbers and target like: 3,4,5,2;9";
            return;
        }

        const numbers = parts[0].split(",").map(Number);
        const target = Number(parts[1]);

        if (
            numbers.length === 0 ||
            numbers.some(number => !Number.isInteger(number) || number <= 0) ||
            !Number.isInteger(target) ||
            target <= 0 ||
            numbers.length > 12
        ) {
            resultMessage.textContent =
                "Enter up to 12 positive integers and a positive target.";
            return;
        }

        generateSubset(numbers, target);

    }

    else if (problem === "permutations") {

        const numbers = input.split(",").map(Number);

        if (
            numbers.length < 1 ||
            numbers.length > 4 ||
            numbers.some(number => !Number.isFinite(number))
        ) {
            resultMessage.textContent =
                "Enter between 1 and 4 numbers separated by commas.";
            return;
        }

        generatePermutations(numbers);

    }

    if (steps.length === 0) {
        resultMessage.textContent = "No visualization steps were generated.";
        return;
    }

    pseudoCode.textContent = problemInfo[problem].pseudo;
    explanation.textContent = problemInfo[problem].description;

    totalSteps.textContent = "/ " + String(steps.length).padStart(2, "0");

    displayStep(0);

    boardStatus.textContent = "GENERATED";
    recursionStatus.textContent = "Ready";
}


// ==========================================
// 10. DRAW N-QUEENS BOARD
// ==========================================

function drawQueens(data, step) {

    const board = data.board;
    const n = board.length;

    let html = '<div class="board-grid" style="grid-template-columns:repeat(' + n + ', 48px)">';

    for (let row = 0; row < n; row++) {

        for (let col = 0; col < n; col++) {

            let classes = "board-cell";

            if ((row + col) % 2 === 1) {
                classes += " dark-cell";
            }

            if (row === step.row && col === step.col) {
                classes += " " +
                    (step.status === "INVALID" ? "invalid-cell" :
                     step.status === "SOLUTION" ? "solution-cell" :
                     "current-cell");
            }

            let value = board[row][col] === 1 ? "Q" : "";

            if (value) {
                classes += " queen-cell";
            }

            html += '<div class="' + classes + '">' + value + '</div>';
        }
    }

    html += "</div>";

    visualBoard.innerHTML = html;
}


// ==========================================
// 11. DRAW MAZE
// ==========================================

function drawMaze(data, step) {

    const n = maze.length;

    let html = '<div class="board-grid" style="grid-template-columns:repeat(5, 48px)">';

    for (let row = 0; row < n; row++) {

        for (let col = 0; col < n; col++) {

            let classes = "board-cell";

            if (maze[row][col] === 1) {
                classes += " dark-cell";
            } else if (data.path[row][col] === 1) {
                classes += " path-cell";
            }

            if (row === step.row && col === step.col) {
                classes += " " +
                    (step.status === "INVALID" ? "invalid-cell" :
                     step.status === "SOLUTION" ? "solution-cell" :
                     "current-cell");
            }

            let value = "";

            if (row === 0 && col === 0) {
                value = "S";
            } else if (row === n - 1 && col === n - 1) {
                value = "E";
            } else if (maze[row][col] === 1) {
                value = "X";
            }

            html += '<div class="' + classes + '">' + value + '</div>';
        }
    }

    html += "</div>";

    visualBoard.innerHTML = html;
}


// ==========================================
// 12. DRAW SUBSET SUM
// ==========================================

function drawSubset(data, step) {

    let html = '<div class="array-board">';

    for (let i = 0; i < data.numbers.length; i++) {

        let classes = "array-item";

        if (data.selected.includes(i)) {
            classes += " selected-item";
        }

        if (i === step.data.index && step.status === "INVALID") {
            classes += " rejected-item";
        }

        if (step.status === "SOLUTION" && data.selected.includes(i)) {
            classes += " solution-item";
        }

        html += '<div class="' + classes + '">' + data.numbers[i] + '</div>';
    }

    html += "</div>";

    visualBoard.innerHTML = html;
}


// ==========================================
// 13. DRAW PERMUTATIONS
// ==========================================

function drawPermutations(data, step) {

    let html = '<div class="array-board">';

    for (let i = 0; i < data.numbers.length; i++) {

        let selected = data.arrangement.includes(data.numbers[i]);

        let classes = "array-item";

        if (selected) {
            classes += step.status === "SOLUTION"
                ? " solution-item"
                : " selected-item";
        }

        html += '<div class="' + classes + '">' +
            data.numbers[i] + '</div>';
    }

    html += "</div>";

    html += '<p style="width:100%;text-align:center;margin-top:20px;font-family:DM Mono,monospace;font-size:12px;">';

    html += "CURRENT ARRANGEMENT: ";

    html += data.arrangement.length
        ? data.arrangement.join(" → ")
        : "EMPTY";

    html += "</p>";

    visualBoard.innerHTML = html;
}


// ==========================================
// 14. DISPLAY A STEP
// ==========================================

function displayStep(index) {

    if (index < 0 || index >= steps.length) {
        return;
    }

    currentStep = index;

    const step = steps[index];

    stepNumber.textContent = String(index + 1).padStart(2, "0");

    progressFill.style.width =
        ((index + 1) / steps.length) * 100 + "%";

    stepTitle.textContent = step.title;
    stepDescription.textContent = step.description;

    choiceCount.textContent = choices;
    backtrackCount.textContent = backtracks;

    boardStatus.textContent = step.status;

    recursionStatus.textContent =
        step.status === "BACKTRACK" ? "Returning to previous choice" :
        step.status === "SOLUTION" ? "Solution reached" :
        step.status === "INVALID" ? "Invalid choice" :
        "Exploring";

    if (step.type === "queens") {
        drawQueens(step.data, step);
    }

    else if (step.type === "maze") {
        drawMaze(step.data, step);
    }

    else if (step.type === "subset") {
        drawSubset(step.data, step);
    }

    else if (step.type === "permutations") {
        drawPermutations(step.data, step);
    }

    resultMessage.textContent =
        "Step " + (index + 1) + " of " + steps.length +
        " — " + step.title;
}


// ==========================================
// 15. PLAYBACK CONTROLS
// ==========================================

function playVisualization() {

    if (steps.length === 0) {
        generateProblem();
    }

    if (steps.length === 0) {
        return;
    }

    if (currentStep >= steps.length - 1) {
        displayStep(0);
    }

    stopVisualization();

    isPlaying = true;

    startBtn.textContent = "PLAYING...";
    boardStatus.textContent = "RUNNING";

    const speed = Number(speedInput.value);
    const delay = 1300 - (speed * 200);

    timer = setInterval(function () {

        if (currentStep < steps.length - 1) {

            displayStep(currentStep + 1);

        } else {

            stopVisualization();

            boardStatus.textContent = "COMPLETED";
            recursionStatus.textContent = "Execution completed";
            resultMessage.textContent = "Visualization completed. Reset to replay.";

        }

    }, delay);
}


function stopVisualization() {

    clearInterval(timer);
    timer = null;
    isPlaying = false;

    startBtn.textContent = "START ▶";
}


function nextStep() {

    if (steps.length === 0) {
        generateProblem();
    }

    if (steps.length === 0) {
        return;
    }

    stopVisualization();

    if (currentStep < steps.length - 1) {
        displayStep(currentStep + 1);
    } else {
        resultMessage.textContent = "All steps have been completed.";
    }
}


function resetVisualization() {

    stopVisualization();

    if (steps.length === 0) {
        generateProblem();
        return;
    }

    displayStep(0);

    boardStatus.textContent = "RESET";
    recursionStatus.textContent = "Ready";
}


// ==========================================
// 16. INPUT PLACEHOLDERS
// ==========================================

function updateInput() {

    const problem = problemSelect.value;

    if (problem === "queens") {
        customInput.value = "4";
        customInput.placeholder = "Board size (4 to 8)";
        inputArea.style.display = "flex";
    }

    else if (problem === "maze") {
        customInput.value = "Fixed 5 x 5 maze";
        customInput.disabled = true;
        inputArea.style.display = "flex";
    }

    else if (problem === "subset") {
        customInput.disabled = false;
        customInput.value = "3,4,5,2;9";
        customInput.placeholder = "Numbers;target";
        inputArea.style.display = "flex";
    }

    else if (problem === "permutations") {
        customInput.disabled = false;
        customInput.value = "1,2,3";
        customInput.placeholder = "1,2,3";
        inputArea.style.display = "flex";
    }

    steps = [];
    currentStep = 0;

    stopVisualization();

    visualBoard.innerHTML =
        '<div class="empty-state">PRESS GENERATE TO BUILD THE VISUALIZATION</div>';

    stepNumber.textContent = "00";
    totalSteps.textContent = "/ 00";
    progressFill.style.width = "0%";

    stepTitle.textContent = "Waiting to begin";
    stepDescription.textContent = "Generate a problem to see the algorithm work.";

    recursionStatus.textContent = "Not started";

    choiceCount.textContent = "0";
    backtrackCount.textContent = "0";

    boardStatus.textContent = "READY";

    pseudoCode.textContent =
        problemInfo[problem].pseudo;

    explanation.textContent =
        problemInfo[problem].description;

    resultMessage.textContent =
        "Choose a problem and press GENERATE.";
}


// ==========================================
// 17. QUIZ
// ==========================================

const quizOptions = document.querySelectorAll(".quiz-option");
const quizFeedback = document.getElementById("quiz-feedback");

quizOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        quizOptions.forEach(function (item) {
            item.classList.remove("correct-answer", "wrong-answer");
        });

        if (option.dataset.answer === "correct") {

            option.classList.add("correct-answer");

            quizFeedback.textContent =
                "Correct! Backtracking undoes an unsuccessful choice and explores another possibility.";

        } else {

            option.classList.add("wrong-answer");

            quizFeedback.textContent =
                "Not quite. Think about what happens when the current path cannot lead to a solution.";

        }

    });

});


// ==========================================
// 18. EVENT LISTENERS
// ==========================================

generateBtn.addEventListener("click", generateProblem);

problemSelect.addEventListener("change", updateInput);

startBtn.addEventListener("click", playVisualization);

pauseBtn.addEventListener("click", function () {

    stopVisualization();

    boardStatus.textContent = "PAUSED";
    resultMessage.textContent = "Visualization paused. Press START to resume.";

});

stepBtn.addEventListener("click", nextStep);

resetBtn.addEventListener("click", resetVisualization);

speedInput.addEventListener("input", function () {

    speedValue.textContent = speedInput.value;

    if (isPlaying) {
        playVisualization();
    }

});


// ==========================================
// 19. INITIALIZE
// ==========================================

updateInput();

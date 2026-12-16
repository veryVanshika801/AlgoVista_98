
/* ==========================================
   ALGOVISTA - DYNAMIC PROGRAMMING
========================================== */


// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const problemSelect = document.getElementById("problem-select");

const inputA = document.getElementById("input-a");
const inputB = document.getElementById("input-b");

const inputALabel = document.getElementById("input-a-label");
const inputBLabel = document.getElementById("input-b-label");

const inputBGroup = document.getElementById("input-b-group");

const inputHint = document.getElementById("input-hint");
const inputError = document.getElementById("input-error");

const generateBtn = document.getElementById("generate-btn");
const stepBtn = document.getElementById("step-btn");
const runBtn = document.getElementById("run-btn");
const resetBtn = document.getElementById("reset-btn");

const problemTitle = document.getElementById("problem-title");
const problemCategory = document.getElementById("problem-category");
const problemDescription = document.getElementById("problem-description");
const problemFormula = document.getElementById("problem-formula");

const dpTable = document.getElementById("dp-table");

const visualStatus = document.getElementById("visual-status");

const currentStep = document.getElementById("current-step");
const stepDescription = document.getElementById("step-description");

const progressFill = document.getElementById("progress-fill");

const finalAnswer = document.getElementById("final-answer");
const answerExplanation = document.getElementById("answer-explanation");

const timeComplexity = document.getElementById("time-complexity");
const spaceComplexity = document.getElementById("space-complexity");
const approachName = document.getElementById("approach-name");


// ==========================================
// 2. PROBLEM INFORMATION
// ==========================================

const problems = {

    fibonacci: {
        title: "FIBONACCI",
        category: "SEQUENCE / DP",
        description: "Find the nth Fibonacci number using previously calculated values.",
        formula: "dp[i] = dp[i-1] + dp[i-2]",
        labelA: "N",
        labelB: "",
        hint: "Enter an integer from 0 to 20.",
        time: "O(n)",
        space: "O(n)",
        approach: "TABULATION"
    },

    stairs: {
        title: "CLIMBING STAIRS",
        category: "COUNTING / DP",
        description: "Find the number of distinct ways to reach the top when you can climb 1 or 2 steps.",
        formula: "dp[i] = dp[i-1] + dp[i-2]",
        labelA: "NUMBER OF STAIRS",
        labelB: "",
        hint: "Enter an integer from 1 to 20.",
        time: "O(n)",
        space: "O(n)",
        approach: "TABULATION"
    },

    robber: {
        title: "HOUSE ROBBER",
        category: "OPTIMIZATION / DP",
        description: "Find the maximum amount that can be collected without robbing two adjacent houses.",
        formula: "dp[i] = max(dp[i-1], dp[i-2] + nums[i])",
        labelA: "HOUSE VALUES",
        labelB: "",
        hint: "Enter comma-separated non-negative values. Example: 2,7,9,3,1",
        time: "O(n)",
        space: "O(n)",
        approach: "TABULATION"
    },

    coin: {
        title: "COIN CHANGE",
        category: "MINIMIZATION / DP",
        description: "Find the minimum number of coins needed to make the target amount.",
        formula: "dp[a] = min(dp[a], dp[a-coin] + 1)",
        labelA: "TARGET AMOUNT",
        labelB: "COIN VALUES",
        hint: "Enter a target amount and comma-separated positive coin values.",
        time: "O(amount × coins)",
        space: "O(amount)",
        approach: "TABULATION"
    },

    lcs: {
        title: "LONGEST COMMON SUBSEQUENCE",
        category: "STRING / DP",
        description: "Find the length of the longest subsequence common to two strings.",
        formula: "Match: 1 + dp[i-1][j-1], otherwise max(top, left)",
        labelA: "FIRST STRING",
        labelB: "SECOND STRING",
        hint: "Enter two strings containing up to 8 characters each.",
        time: "O(m × n)",
        space: "O(m × n)",
        approach: "TABULATION"
    },

    knapsack: {
        title: "0/1 KNAPSACK",
        category: "OPTIMIZATION / DP",
        description: "Choose items to maximize total value without exceeding the capacity.",
        formula: "dp[i][w] = max(skip, take)",
        labelA: "ITEM WEIGHTS",
        labelB: "VALUES | CAPACITY",
        hint: "Weights: 1,2,3 | Values and capacity: 10,15,40 | 5",
        time: "O(n × capacity)",
        space: "O(n × capacity)",
        approach: "TABULATION"
    }

};


// ==========================================
// 3. VISUALIZATION VARIABLES
// ==========================================

let allSteps = [];

let stepIndex = 0;

let finalResult = null;

let resultMessage = "";

let tableRows = 1;

let tableColumns = 1;


// ==========================================
// 4. UPDATE PROBLEM INFORMATION
// ==========================================

function updateProblemInfo() {

    let selected = problemSelect.value;

    let info = problems[selected];

    problemTitle.textContent = info.title;

    problemCategory.textContent = info.category;

    problemDescription.textContent = info.description;

    problemFormula.textContent = info.formula;

    inputALabel.textContent = info.labelA;

    inputBLabel.textContent = info.labelB;

    inputBGroup.style.display =
        info.labelB === "" ? "none" : "flex";

    inputHint.textContent = info.hint;

    timeComplexity.textContent = info.time;

    spaceComplexity.textContent = info.space;

    approachName.textContent = info.approach;

    if (selected === "fibonacci") {
        inputA.value = "7";
        inputB.value = "";
    }

    else if (selected === "stairs") {
        inputA.value = "5";
        inputB.value = "";
    }

    else if (selected === "robber") {
        inputA.value = "2,7,9,3,1";
        inputB.value = "";
    }

    else if (selected === "coin") {
        inputA.value = "11";
        inputB.value = "1,2,5";
    }

    else if (selected === "lcs") {
        inputA.value = "ABCBDAB";
        inputB.value = "BDCABA";
    }

    else if (selected === "knapsack") {
        inputA.value = "1,2,3";
        inputB.value = "10,15,40 | 5";
    }

    resetVisualization();

}


// ==========================================
// 5. COPY A DP TABLE
// ==========================================

function copyTable(table) {

    return table.map(function(row) {

        return [...row];

    });

}


// ==========================================
// 6. ADD A VISUALIZATION STEP
// ==========================================

function addStep(table, row, column, description) {

    allSteps.push({

        table: copyTable(table),

        row: row,

        column: column,

        description: description

    });

}


// ==========================================
// 7. FIBONACCI
// ==========================================

function buildFibonacci(n) {

    let dp = Array(n + 1).fill(null);

    dp[0] = 0;

    let table = [dp];

    addStep(
        table,
        0,
        0,
        "Base case: F(0) = 0."
    );

    if (n >= 1) {

        dp[1] = 1;

        addStep(
            table,
            0,
            1,
            "Base case: F(1) = 1."
        );

    }

    for (let i = 2; i <= n; i++) {

        dp[i] = dp[i - 1] + dp[i - 2];

        addStep(
            table,
            0,
            i,
            "F(" + i + ") = F(" + (i - 1) +
            ") + F(" + (i - 2) + ") = " +
            dp[i - 1] + " + " + dp[i - 2] +
            " = " + dp[i] + "."
        );

    }

    finalResult = dp[n];

    resultMessage =
        "The " + n + "th Fibonacci number is " + dp[n] + ".";

    tableRows = 1;

    tableColumns = n + 1;

}


// ==========================================
// 8. CLIMBING STAIRS
// ==========================================

function buildStairs(n) {

    let dp = Array(n + 1).fill(null);

    let table = [dp];

    dp[0] = 1;

    addStep(
        table,
        0,
        0,
        "There is one way to stay at the starting position."
    );

    for (let i = 1; i <= n; i++) {

        let oneStep = dp[i - 1];

        let twoSteps = i >= 2 ? dp[i - 2] : 0;

        dp[i] = oneStep + twoSteps;

        addStep(
            table,
            0,
            i,
            "Ways to reach stair " + i +
            " = " + oneStep + " + " +
            twoSteps + " = " + dp[i] + "."
        );

    }

    finalResult = dp[n];

    resultMessage =
        "There are " + dp[n] +
        " distinct ways to climb " + n + " stairs.";

    tableRows = 1;

    tableColumns = n + 1;

}


// ==========================================
// 9. HOUSE ROBBER
// ==========================================

function buildRobber(nums) {

    let n = nums.length;

    let dp = Array(n).fill(null);

    let table = [dp];

    for (let i = 0; i < n; i++) {

        let skip = i > 0 ? dp[i - 1] : 0;

        let take = nums[i] + (i > 1 ? dp[i - 2] : 0);

        dp[i] = Math.max(skip, take);

        addStep(
            table,
            0,
            i,
            "House " + (i + 1) +
            ": skip = " + skip +
            ", take = " + take +
            ". Choose " + dp[i] + "."
        );

    }

    finalResult = n === 0 ? 0 : dp[n - 1];

    resultMessage =
        "The maximum amount that can be collected is " +
        finalResult + ".";

    tableRows = 1;

    tableColumns = n;

}


// ==========================================
// 10. COIN CHANGE
// ==========================================

function buildCoinChange(amount, coins) {

    let dp = Array(amount + 1).fill(Infinity);

    let table = [dp];

    dp[0] = 0;

    addStep(
        table,
        0,
        0,
        "Base case: zero coins are needed to make amount 0."
    );

    for (let a = 1; a <= amount; a++) {

        for (let coin of coins) {

            if (coin <= a && dp[a - coin] !== Infinity) {

                dp[a] = Math.min(
                    dp[a],
                    dp[a - coin] + 1
                );

            }

        }

        addStep(
            table,
            0,
            a,
            dp[a] === Infinity
                ? "Amount " + a + " cannot be formed with the given coins."
                : "Minimum coins for amount " + a +
                  " = " + dp[a] + "."
        );

    }

    finalResult =
        dp[amount] === Infinity ? -1 : dp[amount];

    resultMessage =
        finalResult === -1
            ? "The target amount cannot be formed using these coins."
            : "Minimum number of coins needed: " + finalResult + ".";

    tableRows = 1;

    tableColumns = amount + 1;

}


// ==========================================
// 11. LONGEST COMMON SUBSEQUENCE
// ==========================================

function buildLCS(first, second) {

    let m = first.length;

    let n = second.length;

    let dp = [];

    for (let i = 0; i <= m; i++) {

        dp.push(Array(n + 1).fill(null));

    }

    let table = dp;

    for (let i = 0; i <= m; i++) {

        dp[i][0] = 0;

    }

    for (let j = 0; j <= n; j++) {

        dp[0][j] = 0;

    }

    addStep(
        table,
        0,
        0,
        "Initialize the first row and column to zero."
    );

    for (let i = 1; i <= m; i++) {

        for (let j = 1; j <= n; j++) {

            if (first[i - 1] === second[j - 1]) {

                dp[i][j] = dp[i - 1][j - 1] + 1;

                addStep(
                    table,
                    i,
                    j,
                    "'" + first[i - 1] +
                    "' matches '" + second[j - 1] +
                    "'. Take diagonal + 1 = " +
                    dp[i][j] + "."
                );

            } else {

                dp[i][j] = Math.max(
                    dp[i - 1][j],
                    dp[i][j - 1]
                );

                addStep(
                    table,
                    i,
                    j,
                    "Characters do not match. Take max(" +
                    dp[i - 1][j] + ", " +
                    dp[i][j - 1] + ") = " +
                    dp[i][j] + "."
                );

            }

        }

    }

    finalResult = dp[m][n];

    resultMessage =
        "The length of the longest common subsequence is " +
        finalResult + ".";

    tableRows = m + 1;

    tableColumns = n + 1;

}


// ==========================================
// 12. 0/1 KNAPSACK
// ==========================================

function buildKnapsack(weights, values, capacity) {

    let n = weights.length;

    let dp = [];

    for (let i = 0; i <= n; i++) {

        dp.push(Array(capacity + 1).fill(null));

    }

    let table = dp;

    for (let i = 0; i <= n; i++) {

        dp[i][0] = 0;

    }

    for (let w = 0; w <= capacity; w++) {

        dp[0][w] = 0;

    }

    addStep(
        table,
        0,
        0,
        "Initialize the table. With zero items or zero capacity, the value is zero."
    );

    for (let i = 1; i <= n; i++) {

        for (let w = 1; w <= capacity; w++) {

            let skip = dp[i - 1][w];

            let take = -Infinity;

            if (weights[i - 1] <= w) {

                take =
                    values[i - 1] +
                    dp[i - 1][w - weights[i - 1]];

            }

            dp[i][w] = Math.max(skip, take);

            addStep(
                table,
                i,
                w,
                "Item " + i +
                ": skip = " + skip +
                ", take = " +
                (take === -Infinity ? "not possible" : take) +
                ". Best value = " + dp[i][w] + "."
            );

        }

    }

    finalResult = dp[n][capacity];

    resultMessage =
        "The maximum achievable value is " +
        finalResult + ".";

    tableRows = n + 1;

    tableColumns = capacity + 1;

}


// ==========================================
// 13. VALIDATE NUMBER LIST
// ==========================================

function parseNumberList(value) {

    let parts = value.split(",");

    if (parts.length === 0) {
        return null;
    }

    let numbers = [];

    for (let part of parts) {

        let clean = part.trim();

        if (clean === "" || !/^\d+$/.test(clean)) {

            return null;

        }

        let number = Number(clean);

        if (!Number.isSafeInteger(number)) {

            return null;

        }

        numbers.push(number);

    }

    return numbers;

}


// ==========================================
// 14. VALIDATE AND GENERATE
// ==========================================

function generateVisualization() {

    allSteps = [];

    stepIndex = 0;

    finalResult = null;

    resultMessage = "";

    inputError.textContent = "";

    let selected = problemSelect.value;

    let a = inputA.value.trim();

    let b = inputB.value.trim();

    if (a === "") {

        inputError.textContent = "Please enter the required input.";

        return;

    }


    // FIBONACCI

    if (selected === "fibonacci") {

        if (!/^\d+$/.test(a) || Number(a) > 20) {

            inputError.textContent =
                "Enter an integer between 0 and 20.";

            return;

        }

        buildFibonacci(Number(a));

    }


    // CLIMBING STAIRS

    else if (selected === "stairs") {

        if (!/^\d+$/.test(a) || Number(a) < 1 || Number(a) > 20) {

            inputError.textContent =
                "Enter an integer between 1 and 20.";

            return;

        }

        buildStairs(Number(a));

    }


    // HOUSE ROBBER

    else if (selected === "robber") {

        let nums = parseNumberList(a);

        if (
            nums === null ||
            nums.length === 0 ||
            nums.length > 12
        ) {

            inputError.textContent =
                "Enter up to 12 non-negative integers separated by commas.";

            return;

        }

        buildRobber(nums);

    }


    // COIN CHANGE

    else if (selected === "coin") {

        if (!/^\d+$/.test(a) || Number(a) > 30) {

            inputError.textContent =
                "Enter an amount between 0 and 30.";

            return;

        }

        let coins = parseNumberList(b);

        if (
            coins === null ||
            coins.length === 0 ||
            coins.length > 8 ||
            coins.some(coin => coin <= 0)
        ) {

            inputError.textContent =
                "Enter up to 8 positive coin values separated by commas.";

            return;

        }

        buildCoinChange(
            Number(a),
            [...new Set(coins)]
        );

    }


    // LONGEST COMMON SUBSEQUENCE

    else if (selected === "lcs") {

        if (
            !/^[a-zA-Z]{1,8}$/.test(a) ||
            !/^[a-zA-Z]{1,8}$/.test(b)
        ) {

            inputError.textContent =
                "Enter two strings containing 1 to 8 letters each.";

            return;

        }

        buildLCS(a.toUpperCase(), b.toUpperCase());

    }


    // 0/1 KNAPSACK

    else if (selected === "knapsack") {

        let weights = parseNumberList(a);

        let parts = b.split("|");

        if (parts.length !== 2) {

            inputError.textContent =
                "Use this format for the second input: 10,15,40 | 5";

            return;

        }

        let values = parseNumberList(parts[0].trim());

        let capacityText = parts[1].trim();

        if (
            weights === null ||
            values === null ||
            weights.length === 0 ||
            weights.length > 8 ||
            weights.length !== values.length ||
            weights.some(weight => weight <= 0) ||
            !/^\d+$/.test(capacityText)
        ) {

            inputError.textContent =
                "Check your weights and values. They must have equal lengths and positive weights.";

            return;

        }

        let capacity = Number(capacityText);

        if (capacity > 15) {

            inputError.textContent =
                "Capacity must be between 0 and 15.";

            return;

        }

        buildKnapsack(weights, values, capacity);

    }


    // FINISH GENERATION

    if (allSteps.length === 0) {

        inputError.textContent =
            "Could not generate the DP table.";

        return;

    }

    stepBtn.disabled = false;

    runBtn.disabled = false;

    visualStatus.textContent = "TABLE GENERATED";

    finalAnswer.textContent = "—";

    answerExplanation.textContent =
        "Move through the steps to reveal the final answer.";

    showStep(0);

}


// ==========================================
// 15. RENDER DP TABLE
// ==========================================

function renderTable(step) {

    dpTable.innerHTML = "";

    let table = step.table;

    let selected = problemSelect.value;

    for (let i = 0; i < table.length; i++) {

        let row = document.createElement("div");

        row.className = "dp-row";

        for (let j = 0; j < table[i].length; j++) {

            let cell = document.createElement("div");

            cell.className = "dp-cell";

            let value = table[i][j];

            if (i === step.row && j === step.column) {

                cell.classList.add("current-cell");

            } else if (value !== null && value !== Infinity) {

                cell.classList.add("completed-cell");

            }

            if (
                (selected === "lcs" || selected === "knapsack") &&
                (i === 0 || j === 0)
            ) {

                cell.classList.add("base-cell");

            }

            if (value === null) {

                cell.textContent = "—";

            } else if (value === Infinity) {

                cell.textContent = "∞";

            } else {

                cell.textContent = value;

            }

            cell.title = "Row " + i + ", Column " + j;

            row.appendChild(cell);

        }

        dpTable.appendChild(row);

    }

}


// ==========================================
// 16. SHOW A STEP
// ==========================================

function showStep(index) {

    if (index < 0 || index >= allSteps.length) {
        return;
    }

    stepIndex = index;

    let step = allSteps[index];

    renderTable(step);

    currentStep.textContent =
        String(index + 1).padStart(2, "0");

    stepDescription.textContent = step.description;

    let progress =
        ((index + 1) / allSteps.length) * 100;

    progressFill.style.width = progress + "%";

    visualStatus.textContent =
        "STEP " + (index + 1) + " / " + allSteps.length;

    if (index === allSteps.length - 1) {

        finalAnswer.textContent = finalResult;

        answerExplanation.textContent = resultMessage;

        visualStatus.textContent = "CALCULATION COMPLETE";

        stepBtn.disabled = true;

    } else {

        finalAnswer.textContent = "—";

        stepBtn.disabled = false;

    }

}


// ==========================================
// 17. NEXT STEP
// ==========================================

function nextStep() {

    if (stepIndex < allSteps.length - 1) {

        showStep(stepIndex + 1);

    }

}


// ==========================================
// 18. RUN ALL STEPS
// ==========================================

function runAll() {

    if (allSteps.length === 0) {
        return;
    }

    showStep(allSteps.length - 1);

}


// ==========================================
// 19. RESET VISUALIZATION
// ==========================================

function resetVisualization() {

    allSteps = [];

    stepIndex = 0;

    finalResult = null;

    resultMessage = "";

    dpTable.innerHTML = "";

    let placeholder = document.createElement("p");

    placeholder.className = "table-placeholder";

    placeholder.textContent =
        "GENERATE A TABLE TO BEGIN.";

    dpTable.appendChild(placeholder);

    currentStep.textContent = "00";

    stepDescription.textContent =
        "Your calculation explanation will appear here.";

    progressFill.style.width = "0%";

    finalAnswer.textContent = "—";

    answerExplanation.textContent =
        "Complete the visualization to reveal the answer.";

    visualStatus.textContent = "WAITING FOR INPUT";

    stepBtn.disabled = true;

    runBtn.disabled = true;

    inputError.textContent = "";

}


// ==========================================
// 20. QUIZ
// ==========================================

const quizOptions = document.querySelectorAll(".quiz-option");

const quizFeedback = document.getElementById("quiz-feedback");

const quizReset = document.getElementById("quiz-reset");

quizOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        quizOptions.forEach(function(item) {

            item.disabled = true;

        });

        if (option.dataset.answer === "correct") {

            option.classList.add("correct");

            quizFeedback.textContent =
                "CORRECT! Storing results prevents repeated calculations.";

        } else {

            option.classList.add("wrong");

            quizFeedback.textContent =
                "NOT QUITE. The main idea is to reuse previously calculated results.";

            quizOptions.forEach(function(item) {

                if (item.dataset.answer === "correct") {

                    item.classList.add("correct");

                }

            });

        }

    });

});

quizReset.addEventListener("click", function() {

    quizOptions.forEach(function(option) {

        option.disabled = false;

        option.classList.remove("correct", "wrong");

    });

    quizFeedback.textContent = "";

});


// ==========================================
// 21. EVENT LISTENERS
// ==========================================

problemSelect.addEventListener("change", updateProblemInfo);

generateBtn.addEventListener("click", generateVisualization);

stepBtn.addEventListener("click", nextStep);

runBtn.addEventListener("click", runAll);

resetBtn.addEventListener("click", resetVisualization);


// ==========================================
// 22. FOOTER YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// 23. INITIAL PAGE LOAD
// ==========================================

updateProblemInfo();


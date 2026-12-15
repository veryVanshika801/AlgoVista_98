
// ==========================================
// ALGOVISTA - RECURSION MODULE
// ==========================================


// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const exampleCards = document.querySelectorAll(".example-card");

const exampleTitle = document.getElementById("example-title");
const exampleDescription = document.getElementById("example-description");

const recursionInput = document.getElementById("recursion-input");
const arrayInput = document.getElementById("custom-array-input");
const targetInput = document.getElementById("target-input");
const applyInputBtn = document.getElementById("apply-input-btn");
const inputError = document.getElementById("input-error");

const stackContainer = document.getElementById("stack-container");
const stackCount = document.getElementById("stack-count");

const executionTitle = document.getElementById("execution-title");
const executionInfo = document.getElementById("execution-info");

const functionCalls = document.getElementById("function-calls");
const returnedCalls = document.getElementById("returned-calls");
const stackDepth = document.getElementById("stack-depth");

const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

const visualizerStatus = document.getElementById("visualizer-status");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const stepBtn = document.getElementById("step-btn");
const resetBtn = document.getElementById("reset-btn");

const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speed-value");

const finalResult = document.getElementById("final-result");
const resultDescription = document.getElementById("result-description");

const treeContainer = document.getElementById("tree-container");

const codeDisplay = document.getElementById("code-display");
const codeHeading = document.getElementById("code-heading");
const codeExplanationText = document.getElementById("code-explanation-text");
const codeLineInfo = document.getElementById("code-line-info");

const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizScore = document.getElementById("quiz-score");
const nextQuestionBtn = document.getElementById("next-question-btn");


// ==========================================
// 2. MODULE DATA
// ==========================================

const examples = {

    factorial: {
        title: "Factorial",

        description:
            "Calculate the factorial of a number using recursive multiplication.",

        code: `int factorial(int n) {

    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}`,

        explanation:
            "The base case is n <= 1. Otherwise, the function multiplies n by the factorial of n - 1.",

        inputType: "number"
    },


    sum: {
        title: "Sum of N Numbers",

        description:
            "Find the sum of numbers from 1 to n using recursion.",

        code: `int sum(int n) {

    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}`,

        explanation:
            "The function keeps adding n to the sum of the previous numbers. When n becomes 0, it returns 0.",

        inputType: "number"
    },


    fibonacci: {
        title: "Fibonacci",

        description:
            "Calculate a Fibonacci number using two recursive calls.",

        code: `int fibonacci(int n) {

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1)
         + fibonacci(n - 2);
}`,

        explanation:
            "Each Fibonacci call creates two smaller calls: fibonacci(n - 1) and fibonacci(n - 2).",

        inputType: "number"
    },


    power: {
        title: "Power of a Number",

        description:
            "Calculate a number raised to a non-negative power.",

        code: `int power(int a, int n) {

    if (n == 0) {
        return 1;
    }

    return a * power(a, n - 1);
}`,

        explanation:
            "The exponent decreases by one with every call. When the exponent becomes 0, the function returns 1.",

        inputType: "number"
    },


    reverse: {
        title: "Reverse an Array",

        description:
            "Reverse an array by swapping elements from opposite ends.",

        code: `void reverse(int arr[], int left, int right) {

    if (left >= right) {
        return;
    }

    int temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    reverse(arr, left + 1, right - 1);
}`,

        explanation:
            "The function swaps the left and right elements, then moves both pointers towards the middle.",

        inputType: "array"
    },


    binary: {
        title: "Binary Search",

        description:
            "Find an element in a sorted array by repeatedly dividing the search range.",

        code: `int binarySearch(int arr[], int low,
                  int high, int target) {

    if (low > high) {
        return -1;
    }

    int mid = (low + high) / 2;

    if (arr[mid] == target) {
        return mid;
    }

    if (arr[mid] > target) {
        return binarySearch(arr, low,
                            mid - 1, target);
    }

    return binarySearch(arr, mid + 1,
                        high, target);
}`,

        explanation:
            "Binary Search checks the middle element and searches only the half that could contain the target.",

        inputType: "array"
    }

};


// ==========================================
// 3. GLOBAL VARIABLES
// ==========================================

let currentExample = "factorial";

let steps = [];
let currentStep = 0;

let timer = null;

let isPlaying = false;
let isFinished = false;

let callCount = 0;
let returnCount = 0;

let currentResult = null;

let currentArray = [1, 2, 3, 4, 5];

let currentTarget = 4;

let quizIndex = 0;
let quizCorrect = 0;
let quizAnswered = 0;
let quizLocked = false;


// ==========================================
// 4. QUIZ QUESTIONS
// ==========================================

const questions = [

    {
        question: "What is the base case in recursion?",

        code: `int sum(int n) {

    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}`,

        options: [
            "A. return n;",
            "B. if (n == 0) return 0;",
            "C. sum(n - 1);",
            "D. int sum(int n);"
        ],

        answer: 1,

        explanation:
            "Correct! When n becomes 0, the function returns 0 and stops making recursive calls."
    },


    {
        question: "What is factorial(3)?",

        code: `factorial(3)
= 3 * factorial(2)
= 3 * 2 * factorial(1)
= 3 * 2 * 1`,

        options: [
            "A. 3",
            "B. 5",
            "C. 6",
            "D. 9"
        ],

        answer: 2,

        explanation:
            "Correct! 3 factorial is 3 × 2 × 1, which equals 6."
    },


    {
        question: "Which data structure manages recursive function calls?",

        code: `function()
    function()
        function()
        return
    return
return`,

        options: [
            "A. Queue",
            "B. Array",
            "C. Stack",
            "D. Graph"
        ],

        answer: 2,

        explanation:
            "Correct! Recursive function calls are managed using the call stack."
    },


    {
        question: "What happens if recursion has no stopping condition?",

        code: `void fun() {
    fun();
}`,

        options: [
            "A. It stops automatically",
            "B. It can cause stack overflow",
            "C. It returns 0",
            "D. It runs only once"
        ],

        answer: 1,

        explanation:
            "Correct! Without a stopping condition, calls can continue until the available call stack space is exhausted."
    },


    {
        question: "What is the time complexity of recursive Binary Search?",

        code: `binarySearch(arr, low, high)
    // Search one half at a time`,

        options: [
            "A. O(n)",
            "B. O(n²)",
            "C. O(log n)",
            "D. O(2ⁿ)"
        ],

        answer: 2,

        explanation:
            "Correct! Binary Search halves the search space after each call, giving O(log n) time."
    }

];


// ==========================================
// 5. CREATE A RECURSION STEP
// ==========================================

function addStep(type, title, info, stack, result = null) {

    steps.push({

        type: type,

        title: title,

        info: info,

        stack: stack.map(item => ({ ...item })),

        result: result

    });

}


// ==========================================
// 6. FACTORIAL
// ==========================================

function buildFactorial(n) {

    let stack = [];

    function factorial(num) {

        stack.push({
            name: "factorial",
            value: num
        });

        addStep(
            "call",
            "Calling factorial(" + num + ")",
            "A new factorial function call is added to the stack.",
            stack
        );

        if (num <= 1) {

            addStep(
                "base",
                "Base case reached!",
                "Since " + num + " <= 1, return 1.",
                stack
            );

            stack.pop();

            addStep(
                "return",
                "Returning 1",
                "The base case returns 1 to the previous function call.",
                stack,
                1
            );

            return 1;

        }

        let answer = num * factorial(num - 1);

        addStep(
            "calculate",
            "Calculating " + num + " × " + (num - 1) + "!",
            "The returned value is multiplied by " + num + ".",
            stack
        );

        stack.pop();

        addStep(
            "return",
            "Returning " + answer,
            "factorial(" + num + ") returns " + answer + ".",
            stack,
            answer
        );

        return answer;

    }

    return factorial(n);

}


// ==========================================
// 7. SUM OF N NUMBERS
// ==========================================

function buildSum(n) {

    let stack = [];

    function sum(num) {

        stack.push({
            name: "sum",
            value: num
        });

        addStep(
            "call",
            "Calling sum(" + num + ")",
            "The function is calculating the sum up to " + num + ".",
            stack
        );

        if (num <= 0) {

            addStep(
                "base",
                "Base case reached!",
                "When n becomes 0, return 0.",
                stack
            );

            stack.pop();

            addStep(
                "return",
                "Returning 0",
                "The function returns 0.",
                stack,
                0
            );

            return 0;

        }

        let answer = num + sum(num - 1);

        addStep(
            "calculate",
            "Adding " + num,
            "Add " + num + " to the result of sum(" + (num - 1) + ").",
            stack
        );

        stack.pop();

        addStep(
            "return",
            "Returning " + answer,
            "sum(" + num + ") returns " + answer + ".",
            stack,
            answer
        );

        return answer;

    }

    return sum(n);

}


// ==========================================
// 8. FIBONACCI
// ==========================================

function buildFibonacci(n) {

    let stack = [];

    function fibonacci(num) {

        stack.push({
            name: "fib",
            value: num
        });

        addStep(
            "call",
            "Calling fibonacci(" + num + ")",
            "The function starts calculating fibonacci(" + num + ").",
            stack
        );

        if (num <= 1) {

            stack.pop();

            addStep(
                "return",
                "Base case: return " + num,
                "For n = " + num + ", Fibonacci directly returns " + num + ".",
                stack,
                num
            );

            return num;

        }

        let first = fibonacci(num - 1);

        let second = fibonacci(num - 2);

        let answer = first + second;

        addStep(
            "calculate",
            first + " + " + second + " = " + answer,
            "Both smaller Fibonacci calls have returned. Now add their results.",
            stack
        );

        stack.pop();

        addStep(
            "return",
            "Returning " + answer,
            "fibonacci(" + num + ") returns " + answer + ".",
            stack,
            answer
        );

        return answer;

    }

    return fibonacci(n);

}


// ==========================================
// 9. POWER
// ==========================================

function buildPower(base, exponent) {

    let stack = [];

    function power(num, exp) {

        stack.push({
            name: "power",
            value: num + ", " + exp
        });

        addStep(
            "call",
            "Calling power(" + num + ", " + exp + ")",
            "Calculate " + num + " raised to the power " + exp + ".",
            stack
        );

        if (exp === 0) {

            stack.pop();

            addStep(
                "return",
                "Base case: return 1",
                "Any non-zero number raised to power 0 is 1.",
                stack,
                1
            );

            return 1;

        }

        let answer = num * power(num, exp - 1);

        addStep(
            "calculate",
            "Multiplying by " + num,
            "Multiply " + num + " by the result of power(" + num + ", " + (exp - 1) + ").",
            stack
        );

        stack.pop();

        addStep(
            "return",
            "Returning " + answer,
            "The current power call returns " + answer + ".",
            stack,
            answer
        );

        return answer;

    }

    return power(base, exponent);

}


// ==========================================
// 10. REVERSE ARRAY
// ==========================================

function buildReverse(array) {

    let arr = [...array];

    let stack = [];

    function reverse(left, right) {

        stack.push({
            name: "reverse",
            value: left + ", " + right
        });

        addStep(
            "call",
            "reverse(" + left + ", " + right + ")",
            "The function works on the elements at indexes " + left + " and " + right + ".",
            stack
        );

        if (left >= right) {

            stack.pop();

            addStep(
                "return",
                "Base case reached!",
                "The pointers have met or crossed. No more swapping is needed.",
                stack
            );

            return;

        }

        let temp = arr[left];

        arr[left] = arr[right];

        arr[right] = temp;

        addStep(
            "calculate",
            "Swapping " + arr[right] + " and " + arr[left],
            "The elements at indexes " + left + " and " + right + " are swapped.",
            stack
        );

        reverse(left + 1, right - 1);

        stack.pop();

        addStep(
            "return",
            "Returning from reverse",
            "The current recursive call is complete.",
            stack
        );

    }

    reverse(0, arr.length - 1);

    return arr;

}


// ==========================================
// 11. BINARY SEARCH
// ==========================================

function buildBinarySearch(array, target) {

    let arr = [...array];

    let stack = [];

    function binarySearch(low, high) {

        stack.push({
            name: "binarySearch",
            value: low + " to " + high
        });

        addStep(
            "call",
            "Searching indexes " + low + " to " + high,
            "Binary Search checks the middle of the current range.",
            stack
        );

        if (low > high) {

            stack.pop();

            addStep(
                "return",
                "Element not found",
                "The search range is empty. Return -1.",
                stack,
                -1
            );

            return -1;

        }

        let mid = Math.floor((low + high) / 2);

        addStep(
            "calculate",
            "Middle index = " + mid,
            "The middle element is " + arr[mid] + ". Compare it with " + target + ".",
            stack
        );

        if (arr[mid] === target) {

            stack.pop();

            addStep(
                "return",
                "Target found!",
                "The target " + target + " is at index " + mid + ".",
                stack,
                mid
            );

            return mid;

        }

        if (arr[mid] > target) {

            addStep(
                "calculate",
                "Searching left half",
                "The middle value is larger than the target. Search the left half.",
                stack
            );

            let answer = binarySearch(low, mid - 1);

            stack.pop();

            addStep(
                "return",
                "Returning search result",
                "Return the result from the left half.",
                stack,
                answer
            );

            return answer;

        }

        addStep(
            "calculate",
            "Searching right half",
            "The middle value is smaller than the target. Search the right half.",
            stack
        );

        let answer = binarySearch(mid + 1, high);

        stack.pop();

        addStep(
            "return",
            "Returning search result",
            "Return the result from the right half.",
            stack,
            answer
        );

        return answer;

    }

    return binarySearch(0, arr.length - 1);

}


// ==========================================
// 12. BUILD THE SELECTED EXAMPLE
// ==========================================

function buildExample() {

    steps = [];
    currentStep = 0;

    callCount = 0;
    returnCount = 0;

    currentResult = null;

    let n = Number(recursionInput.value);

    let arr = [...currentArray];

    let target = currentTarget;

    if (currentExample === "factorial") {

        currentResult = buildFactorial(n);

    }

    else if (currentExample === "sum") {

        currentResult = buildSum(n);

    }

    else if (currentExample === "fibonacci") {

        currentResult = buildFibonacci(n);

    }

    else if (currentExample === "power") {

        currentResult = buildPower(2, n);

    }

    else if (currentExample === "reverse") {

        currentResult = buildReverse(arr);

    }

    else if (currentExample === "binary") {

        currentResult = buildBinarySearch(arr, target);

    }

    if (steps.length > 0) {

        addStep(
            "finished",
            "Execution completed!",
            "All recursive calls have finished.",
            [],
            currentResult
        );

    }

    renderStep(0);

    isFinished = false;

    updateControls();

    renderTree();

}


// ==========================================
// 13. RENDER CALL STACK
// ==========================================

function renderStack(stack, type) {

    stackContainer.innerHTML = "";

    if (stack.length === 0) {

        stackContainer.innerHTML = `
            <div class="stack-empty">
                <span>STACK IS EMPTY</span>
                <p>All function calls have returned.</p>
            </div>
        `;

        stackCount.textContent = "0 FRAMES";

        return;

    }

    stackCount.textContent = stack.length + " FRAMES";

    stack.forEach((frame, index) => {

        let card = document.createElement("div");

        card.className = "stack-frame";

        if (index === stack.length - 1) {
            card.classList.add("active");
        }

        if (type === "finished") {
            card.classList.add("returned");
        }

        let name = document.createElement("span");

        name.textContent = frame.name + "(" + frame.value + ")";

        let number = document.createElement("span");

        number.textContent = "#" + (index + 1);

        card.appendChild(name);
        card.appendChild(number);

        stackContainer.appendChild(card);

    });

    stackContainer.scrollTop = stackContainer.scrollHeight;

}


// ==========================================
// 14. DISPLAY A STEP
// ==========================================

function renderStep(index) {

    if (steps.length === 0) {
        return;
    }

    if (index < 0 || index >= steps.length) {
        return;
    }

    currentStep = index;

    let step = steps[index];

    renderStack(step.stack, step.type);

    executionTitle.textContent = step.title;

    executionInfo.textContent = step.info;

    if (step.type === "call") {
        callCount++;
    }

    if (step.type === "return") {
        returnCount++;
    }

    if (step.type === "finished") {

        isFinished = true;

        finalResult.textContent = formatResult(currentResult);

        resultDescription.textContent =
            "All recursive calls have completed successfully.";

        visualizerStatus.textContent = "COMPLETED";

    }

    else {

        visualizerStatus.textContent = step.type.toUpperCase();

        finalResult.textContent = "Execution in progress...";

        resultDescription.textContent =
            "Continue stepping through the function calls to see the final result.";

    }

    functionCalls.textContent = callCount;

    returnedCalls.textContent = returnCount;

    stackDepth.textContent = step.stack.length;

    let progress = Math.round(
        ((index + 1) / steps.length) * 100
    );

    progressText.textContent = progress + "%";

    progressFill.style.width = progress + "%";

    codeLineInfo.textContent =
        "STEP " + (index + 1) + " / " + steps.length;

    updateControls();

}


// ==========================================
// 15. FORMAT RESULTS
// ==========================================

function formatResult(result) {

    if (Array.isArray(result)) {

        return "[" + result.join(", ") + "]";

    }

    if (currentExample === "binary" && result === -1) {

        return "Target not found (-1)";

    }

    if (currentExample === "binary") {

        return "Target found at index " + result;

    }

    return String(result);

}


// ==========================================
// 16. PLAY VISUALIZATION
// ==========================================

function playVisualization() {

    if (isPlaying || isFinished) {
        return;
    }

    if (steps.length === 0) {
        buildExample();
    }

    isPlaying = true;

    updateControls();

    let delay = getSpeedDelay();

    timer = setInterval(() => {

        if (currentStep >= steps.length - 1) {

            stopVisualization();

            return;

        }

        renderStep(currentStep + 1);

        if (isFinished) {

            stopVisualization();

        }

    }, delay);

}


// ==========================================
// 17. PAUSE VISUALIZATION
// ==========================================

function pauseVisualization() {

    stopVisualization();

    visualizerStatus.textContent = "PAUSED";

}


// ==========================================
// 18. STOP VISUALIZATION
// ==========================================

function stopVisualization() {

    clearInterval(timer);

    timer = null;

    isPlaying = false;

    updateControls();

}


// ==========================================
// 19. NEXT STEP
// ==========================================

function nextStep() {

    if (isPlaying) {
        pauseVisualization();
    }

    if (isFinished) {
        return;
    }

    if (currentStep < steps.length - 1) {

        renderStep(currentStep + 1);

    }

    if (isFinished) {

        stopVisualization();

    }

}


// ==========================================
// 20. RESET VISUALIZATION
// ==========================================

function resetVisualization() {

    stopVisualization();

    isFinished = false;

    buildExample();

    callCount = 0;
    returnCount = 0;

    renderStep(0);

    visualizerStatus.textContent = "READY";

    finalResult.textContent = "Waiting for execution...";

    resultDescription.textContent =
        "The result will appear here after the recursion finishes.";

    functionCalls.textContent = "0";

    returnedCalls.textContent = "0";

}


// ==========================================
// 21. SPEED CONTROL
// ==========================================

function getSpeedDelay() {

    let speed = Number(speedInput.value);

    return 1500 / speed;

}

speedInput.addEventListener("input", function () {

    speedValue.textContent = speedInput.value + "x";

    if (isPlaying) {

        pauseVisualization();

        playVisualization();

    }

});


// ==========================================
// 22. CONTROL BUTTONS
// ==========================================

startBtn.addEventListener("click", function () {

    if (isFinished) {
        resetVisualization();
    }

    playVisualization();

});

pauseBtn.addEventListener("click", pauseVisualization);

stepBtn.addEventListener("click", nextStep);

resetBtn.addEventListener("click", resetVisualization);


function updateControls() {

    startBtn.disabled = isPlaying;

    pauseBtn.disabled = !isPlaying;

    stepBtn.disabled = isFinished;

}


// ==========================================
// 23. CHANGE EXAMPLE
// ==========================================

exampleCards.forEach(card => {

    card.addEventListener("click", function () {

        let selected = card.dataset.example;

        if (!examples[selected]) {
            return;
        }

        stopVisualization();

        currentExample = selected;

        exampleCards.forEach(item => {
            item.classList.remove("active");
        });

        card.classList.add("active");

        updateExampleInfo();

        resetVisualization();

    });

});


// ==========================================
// 24. UPDATE EXAMPLE INFORMATION
// ==========================================

function updateExampleInfo() {

    let example = examples[currentExample];

    exampleTitle.textContent = example.title;

    exampleDescription.textContent = example.description;

    codeDisplay.textContent = example.code;

    codeHeading.textContent = "Understand the recursive case.";

    codeExplanationText.textContent = example.explanation;

    if (currentExample === "factorial") {

        codeHeading.textContent = "Understand the base case.";

    }

    if (currentExample === "sum") {

        codeHeading.textContent = "Break the sum into smaller parts.";

    }

    if (currentExample === "fibonacci") {

        codeHeading.textContent = "Two recursive calls.";

    }

    if (currentExample === "power") {

        codeHeading.textContent = "Reduce the exponent.";

    }

    if (currentExample === "reverse") {

        codeHeading.textContent = "Move towards the middle.";

    }

    if (currentExample === "binary") {

        codeHeading.textContent = "Divide the search space.";

    }

}


// ==========================================
// 25. APPLY CUSTOM INPUT
// ==========================================

applyInputBtn.addEventListener("click", function () {

    inputError.textContent = "";

    let n = Number(recursionInput.value);

    let arrText = arrayInput.value.trim();

    let target = Number(targetInput.value);

    if (currentExample === "factorial" ||
        currentExample === "sum" ||
        currentExample === "fibonacci" ||
        currentExample === "power") {

        if (
            recursionInput.value.trim() === "" ||
            !Number.isInteger(n) ||
            n < 0
        ) {

            inputError.textContent =
                "Enter a valid non-negative whole number.";

            return;

        }

        if (currentExample === "factorial" && n > 12) {

            inputError.textContent =
                "For this visualizer, factorial input must be 12 or less.";

            return;

        }

        if (currentExample === "sum" && n > 100) {

            inputError.textContent =
                "Enter a number between 0 and 100.";

            return;

        }

        if (currentExample === "fibonacci" && n > 10) {

            inputError.textContent =
                "Fibonacci input must be 10 or less for a clear visualization.";

            return;

        }

        if (currentExample === "power" && n > 12) {

            inputError.textContent =
                "Enter an exponent between 0 and 12.";

            return;

        }

    }


    if (currentExample === "reverse" ||
        currentExample === "binary") {

        if (arrText === "") {

            inputError.textContent =
                "Enter an array of numbers.";

            return;

        }

        let values = arrText.split(",").map(item => item.trim());

        if (
            values.some(item => item === "" || !/^-?\d+$/.test(item))
        ) {

            inputError.textContent =
                "Enter valid integers separated by commas.";

            return;

        }

        let newArray = values.map(Number);

        if (newArray.length > 10) {

            inputError.textContent =
                "Please enter no more than 10 array elements.";

            return;

        }

        if (newArray.some(item => !Number.isSafeInteger(item))) {

            inputError.textContent =
                "Please enter safe integer values.";

            return;

        }

        if (newArray.length === 0) {

            inputError.textContent =
                "The array cannot be empty.";

            return;

        }

        if (currentExample === "binary") {

            for (let i = 1; i < newArray.length; i++) {

                if (newArray[i] < newArray[i - 1]) {

                    inputError.textContent =
                        "Binary Search requires a sorted array.";

                    return;

                }

            }

            if (
                targetInput.value.trim() === "" ||
                !Number.isSafeInteger(target)
            ) {

                inputError.textContent =
                    "Enter a valid integer search target.";

                return;

            }

            currentTarget = target;

        }

        currentArray = newArray;

    }

    stopVisualization();

    resetVisualization();

});


// ==========================================
// 26. FIBONACCI RECURSION TREE
// ==========================================

function renderTree() {

    treeContainer.innerHTML = "";

    if (currentExample !== "fibonacci") {

        let message = document.createElement("div");

        message.className = "tree-placeholder";

        let title = document.createElement("span");

        title.textContent = "FIBONACCI TREE";

        let description = document.createElement("p");

        description.textContent =
            "Select Fibonacci to explore its branching recursion tree.";

        message.appendChild(title);

        message.appendChild(description);

        treeContainer.appendChild(message);

        return;

    }

    let n = Number(recursionInput.value);

    if (!Number.isInteger(n) || n < 0 || n > 5) {
        n = Math.min(Math.max(n || 0, 0), 5);
    }

    let tree = document.createElement("div");

    tree.className = "tree-visual";

    tree.style.display = "flex";

    tree.style.flexDirection = "column";

    tree.style.alignItems = "center";

    tree.style.gap = "10px";

    function createNode(num, depth) {

        let node = document.createElement("div");

        node.style.display = "flex";

        node.style.flexDirection = "column";

        node.style.alignItems = "center";

        node.style.gap = "8px";

        let label = document.createElement("div");

        label.className = "tree-node";

        if (num <= 1) {
            label.classList.add("leaf");
        }

        label.textContent = "F(" + num + ")";

        node.appendChild(label);

        if (num > 1 && depth < 5) {

            let branches = document.createElement("div");

            branches.style.display = "flex";

            branches.style.gap = "20px";

            branches.style.alignItems = "flex-start";

            branches.style.position = "relative";

            let left = createNode(num - 1, depth + 1);

            let right = createNode(num - 2, depth + 1);

            branches.appendChild(left);

            branches.appendChild(right);

            node.appendChild(branches);

        }

        return node;

    }

    tree.appendChild(createNode(n, 0));

    treeContainer.appendChild(tree);

}


// ==========================================
// 27. QUIZ SYSTEM
// ==========================================

function loadQuestion() {

    let question = questions[quizIndex];

    quizLocked = false;

    document.getElementById("question-title").textContent =
        question.question;

    document.querySelector(".question-code code").textContent =
        question.code;

    quizOptions.innerHTML = "";

    question.options.forEach((option, index) => {

        let button = document.createElement("button");

        button.className = "quiz-option";

        button.textContent = option;

        button.dataset.answer = index;

        button.addEventListener("click", function () {

            checkAnswer(index, button);

        });

        quizOptions.appendChild(button);

    });

    quizFeedback.textContent =
        "Choose your answer to check your understanding.";

    nextQuestionBtn.textContent = "NEXT QUESTION →";

    updateQuizScore();

}


function checkAnswer(selected, selectedButton) {

    if (quizLocked) {
        return;
    }

    quizLocked = true;

    quizAnswered++;

    let question = questions[quizIndex];

    let buttons = quizOptions.querySelectorAll(".quiz-option");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {

            button.classList.add("correct");

        }

    });

    if (selected === question.answer) {

        quizCorrect++;

        quizFeedback.textContent =
            "Correct! " + question.explanation;

    }

    else {

        selectedButton.classList.add("wrong");

        quizFeedback.textContent =
            "Not quite. " + question.explanation;

    }

    updateQuizScore();

}


function updateQuizScore() {

    quizScore.textContent =
        "SCORE: " + quizCorrect + " / " + quizAnswered;

}


nextQuestionBtn.addEventListener("click", function () {

    if (!quizLocked) {

        quizFeedback.textContent =
            "Choose an answer before moving to the next question.";

        return;

    }

    quizIndex++;

    if (quizIndex >= questions.length) {

        quizIndex = 0;

        quizFeedback.textContent =
            "You completed the quiz! Your score: " +
            quizCorrect + " / " + quizAnswered;

    }

    loadQuestion();

});


// ==========================================
// 28. CURRENT YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// 29. INITIALIZE MODULE
// ==========================================

updateExampleInfo();

loadQuestion();

buildExample();

visualizerStatus.textContent = "READY";

finalResult.textContent = "Waiting for execution...";

resultDescription.textContent =
    "Press START or NEXT STEP to explore recursion.";

updateControls();

speedValue.textContent = speedInput.value + "x";

console.log("AlgoVista Recursion Module Loaded!");

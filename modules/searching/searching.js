
// ==========================================
// ALGOVISTA - SEARCHING VISUALIZER
// ==========================================

// DOM ELEMENTS

const arrayInput = document.getElementById("array-input");
const targetInput = document.getElementById("target-input");

const applyInputBtn = document.getElementById("apply-input-btn");
const newArrayBtn = document.getElementById("new-array-btn");

const algorithmName = document.getElementById("algorithm-name");
const statusBadge = document.getElementById("sort-status");

const barsContainer = document.getElementById("bars-container");
const indexContainer = document.getElementById("index-container");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const stepBtn = document.getElementById("step-btn");
const resetBtn = document.getElementById("reset-btn");

const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speed-value");

const comparisonsDisplay = document.getElementById("comparisons");
const searchedRangeDisplay = document.getElementById("searched-range");
const targetDisplay = document.getElementById("target-display");
const searchResultDisplay = document.getElementById("search-result");

const stepTitle = document.getElementById("step-title");
const stepInfo = document.getElementById("step-info");
const stepProgress = document.getElementById("step-progress");

const arrayLabel = document.getElementById("array-label");
const inputHelp = document.getElementById("input-help");
const inputError = document.getElementById("input-error");

const yearDisplay = document.getElementById("year");


// ==========================================
// INITIAL DATA
// ==========================================

let originalArray = [12, 45, 23, 67, 5, 89, 34];
let array = [...originalArray];

let target = 67;

let selectedAlgorithm = "linear";

let steps = [];
let currentStep = 0;

let timer = null;
let isRunning = false;
let isFinished = false;

let comparisons = 0;

const MAX_ELEMENTS = 30;


// ==========================================
// ALGORITHM INFORMATION
// ==========================================

const algorithmInformation = {

    linear: {
        name: "Linear Search",
        description: "Checks each element one by one until the target is found.",
        help: "Works on both sorted and unsorted arrays."
    },

    binary: {
        name: "Binary Search",
        description: "Repeatedly divides the sorted search range into two halves.",
        help: "Requires a sorted array."
    },

    jump: {
        name: "Jump Search",
        description: "Jumps ahead in blocks and then searches one block linearly.",
        help: "Requires a sorted array."
    },

    interpolation: {
        name: "Interpolation Search",
        description: "Estimates the target position using the values at the range boundaries.",
        help: "Requires a sorted array. Works best with uniformly distributed values."
    },

    exponential: {
        name: "Exponential Search",
        description: "Finds a search range by doubling its size, then uses binary search.",
        help: "Requires a sorted array."
    }

};


// ==========================================
// ARRAY VALIDATION
// ==========================================

function readArrayInput() {

    const input = arrayInput.value.trim();

    if (input === "") {
        return null;
    }

    const parts = input.split(",");

    if (parts.length > MAX_ELEMENTS) {
        inputError.textContent = "Maximum 30 elements are allowed.";
        return null;
    }

    const values = [];

    for (let i = 0; i < parts.length; i++) {

        const value = parts[i].trim();

        if (value === "" || !/^-?\d+$/.test(value)) {
            inputError.textContent =
                "Enter valid integers separated by commas.";
            return null;
        }

        const number = Number(value);

        if (!Number.isSafeInteger(number)) {
            inputError.textContent =
                "Please enter safe integer values.";
            return null;
        }

        values.push(number);
    }

    return values;
}


function readTargetInput() {

    const value = targetInput.value.trim();

    if (value === "") {
        inputError.textContent = "Please enter a target value.";
        return null;
    }

    if (!/^-?\d+$/.test(value)) {
        inputError.textContent = "Target must be an integer.";
        return null;
    }

    const number = Number(value);

    if (!Number.isSafeInteger(number)) {
        inputError.textContent = "Please enter a safe integer.";
        return null;
    }

    return number;
}


// ==========================================
// ALGORITHM SELECTION
// ==========================================

const algorithmCards = document.querySelectorAll(".algorithm-card");


algorithmCards.forEach(card => {

    card.addEventListener("click", () => {

        const algorithm = card.dataset.algorithm;

        if (!algorithmInformation[algorithm]) {
            return;
        }

        stopTimer();

        selectedAlgorithm = algorithm;

        algorithmCards.forEach(item => {
            item.classList.remove("active");
        });

        card.classList.add("active");

        algorithmName.textContent =
            algorithmInformation[algorithm].name;

        inputHelp.textContent =
            algorithmInformation[algorithm].help;

        resetSearch();

    });

});


// ==========================================
// CREATE SEARCH STEPS
// ==========================================

function addStep(options = {}) {

    steps.push({

        current: options.current ?? -1,

        eliminated: options.eliminated
            ? [...options.eliminated]
            : [],

        range: options.range
            ? [...options.range]
            : [],

        comparisons: options.comparisons ?? comparisons,

        searchedRange: options.searchedRange ?? "-",

        title: options.title ?? "Searching...",

        info: options.info ?? "",

        result: options.result ?? "PENDING",

        finished: options.finished ?? false

    });

}


// ==========================================
// BUILD THE SEARCH
// ==========================================

function buildSearch() {

    steps = [];
    currentStep = 0;
    comparisons = 0;
    isFinished = false;

    let eliminated = [];

    // Sorted algorithms use a sorted copy.
    // Linear Search keeps the original order.

    if (selectedAlgorithm === "linear") {

        array = [...originalArray];

    } else {

        array = [...originalArray].sort((a, b) => a - b);

    }

    addStep({

        title: "Ready to search.",

        info: selectedAlgorithm === "linear"
            ? "Linear Search will check the elements from left to right."
            : "The array is sorted. The search can now begin."

    });


    // ======================================
    // LINEAR SEARCH
    // ======================================

    if (selectedAlgorithm === "linear") {

        for (let i = 0; i < array.length; i++) {

            comparisons++;

            const found = array[i] === target;

            addStep({

                current: i,

                eliminated: [...eliminated],

                comparisons: comparisons,

                searchedRange: `0 - ${i}`,

                title: found
                    ? "Target found!"
                    : "Checking the next element.",

                info: `Checking index ${i}: ${array[i]} ${found ? "matches" : "does not match"} target ${target}.`,

                result: found ? "FOUND" : "SEARCHING",

                finished: found

            });

            if (found) {
                break;
            }

            eliminated.push(i);

        }

        if (steps.length > 1 && !steps[steps.length - 1].finished) {

            addStep({

                eliminated: [...eliminated],

                comparisons: comparisons,

                searchedRange: `0 - ${array.length - 1}`,

                title: "Target not found.",

                info: `Every element was checked. ${target} is not present in the array.`,

                result: "NOT FOUND",

                finished: true

            });

        }

    }


    // ======================================
    // BINARY SEARCH
    // ======================================

    else if (selectedAlgorithm === "binary") {

        let low = 0;
        let high = array.length - 1;

        while (low <= high) {

            const mid = Math.floor((low + high) / 2);

            comparisons++;

            const value = array[mid];

            const found = value === target;

            const oldLow = low;
            const oldHigh = high;

            if (found) {

                addStep({

                    current: mid,

                    eliminated: eliminated,

                    range: [low, high],

                    comparisons: comparisons,

                    searchedRange: `${low} - ${high}`,

                    title: "Target found!",

                    info: `Middle index ${mid} contains ${value}, which matches the target.`,

                    result: "FOUND",

                    finished: true

                });

                break;

            }

            if (target < value) {

                high = mid - 1;

                for (let i = high + 1; i <= oldHigh; i++) {
                    eliminated.push(i);
                }

            } else {

                low = mid + 1;

                for (let i = oldLow; i < low; i++) {
                    eliminated.push(i);
                }

            }

            addStep({

                current: mid,

                eliminated: eliminated,

                range: [low, high],

                comparisons: comparisons,

                searchedRange: low <= high
                    ? `${low} - ${high}`
                    : "-",

                title: target < value
                    ? "Search the left half."
                    : "Search the right half.",

                info: `${value} is ${target < value ? "greater" : "smaller"} than ${target}. The remaining search range is ${low} to ${high}.`,

                result: "SEARCHING"

            });

        }

        if (!steps[steps.length - 1].finished) {

            addStep({

                eliminated: eliminated,

                comparisons: comparisons,

                searchedRange: "-",

                title: "Target not found.",

                info: "The search range became empty. The target is not present.",

                result: "NOT FOUND",

                finished: true

            });

        }

    }


    // ======================================
    // JUMP SEARCH
    // ======================================

    else if (selectedAlgorithm === "jump") {

        const n = array.length;

        const jumpSize = Math.max(1, Math.floor(Math.sqrt(n)));

        let previous = 0;
        let next = jumpSize;

        let found = false;

        // Find the block containing the target.

        while (previous < n) {

            const index = Math.min(next, n) - 1;

            comparisons++;

            const value = array[index];

            if (value >= target) {

                addStep({

                    current: index,

                    eliminated: eliminated,

                    range: [previous, index],

                    comparisons: comparisons,

                    searchedRange: `${previous} - ${index}`,

                    title: "Block identified.",

                    info: `The value ${value} is greater than or equal to ${target}. Now search this block one element at a time.`

                });

                break;

            }

            eliminated = [];

            for (let i = 0; i <= index; i++) {
                eliminated.push(i);
            }

            addStep({

                current: index,

                eliminated: eliminated,

                range: [next, n - 1],

                comparisons: comparisons,

                searchedRange: `${Math.min(next, n)} - ${n - 1}`,

                title: "Jump to the next block.",

                info: `${value} is smaller than ${target}. Skip this block and move forward.`

            });

            previous = next;
            next += jumpSize;

        }


        // Linear search inside the identified block.

        if (previous < n) {

            const end = Math.min(next, n);

            for (let i = previous; i < end; i++) {

                comparisons++;

                const value = array[i];

                const match = value === target;

                addStep({

                    current: i,

                    eliminated: eliminated,

                    range: [previous, end - 1],

                    comparisons: comparisons,

                    searchedRange: `${previous} - ${end - 1}`,

                    title: match
                        ? "Target found!"
                        : "Checking inside the block.",

                    info: `Checking index ${i}: ${value} ${match ? "matches" : "does not match"} ${target}.`,

                    result: match ? "FOUND" : "SEARCHING",

                    finished: match

                });

                if (match) {
                    found = true;
                    break;
                }

                eliminated.push(i);

                // Sorted order means no later value can match.

                if (value > target) {
                    break;
                }

            }

        }

        if (!found) {

            addStep({

                eliminated: eliminated,

                comparisons: comparisons,

                searchedRange: "-",

                title: "Target not found.",

                info: `${target} was not found in the possible block.`,

                result: "NOT FOUND",

                finished: true

            });

        }

    }


    // ======================================
    // INTERPOLATION SEARCH
    // ======================================

    else if (selectedAlgorithm === "interpolation") {

        let low = 0;
        let high = array.length - 1;

        let found = false;

        while (
            low <= high &&
            target >= array[low] &&
            target <= array[high]
        ) {

            // Avoid division by zero when all values
            // in the current range are identical.

            let position;

            if (array[low] === array[high]) {

                position = low;

            } else {

                position = Math.floor(
                    low +
                    ((target - array[low]) * (high - low)) /
                    (array[high] - array[low])
                );

            }

            position = Math.max(low, Math.min(position, high));

            comparisons++;

            const value = array[position];

            if (value === target) {

                addStep({

                    current: position,

                    eliminated: eliminated,

                    range: [low, high],

                    comparisons: comparisons,

                    searchedRange: `${low} - ${high}`,

                    title: "Target found!",

                    info: `The estimated position is index ${position}. Its value ${value} matches the target.`,

                    result: "FOUND",

                    finished: true

                });

                found = true;
                break;

            }

            const oldLow = low;
            const oldHigh = high;

            if (value < target) {

                low = position + 1;

                for (let i = oldLow; i < low; i++) {
                    eliminated.push(i);
                }

            } else {

                high = position - 1;

                for (let i = high + 1; i <= oldHigh; i++) {
                    eliminated.push(i);
                }

            }

            addStep({

                current: position,

                eliminated: eliminated,

                range: [low, high],

                comparisons: comparisons,

                searchedRange: low <= high
                    ? `${low} - ${high}`
                    : "-",

                title: "Estimate the next position.",

                info: `${value} is ${value < target ? "smaller" : "greater"} than ${target}. Narrow the search range.`

            });

        }

        if (!found) {

            addStep({

                eliminated: eliminated,

                comparisons: comparisons,

                searchedRange: "-",

                title: "Target not found.",

                info: "The target is outside the possible value range or is not present.",

                result: "NOT FOUND",

                finished: true

            });

        }

    }


    // ======================================
    // EXPONENTIAL SEARCH
    // ======================================

    else if (selectedAlgorithm === "exponential") {

        const n = array.length;

        let found = false;

        let low = 0;
        let high = 0;

        // First check index zero.

        comparisons++;

        if (array[0] === target) {

            addStep({

                current: 0,

                comparisons: comparisons,

                searchedRange: "0 - 0",

                title: "Target found!",

                info: `The first element is ${target}. The target is found at index 0.`,

                result: "FOUND",

                finished: true

            });

            found = true;

        } else {

            addStep({

                current: 0,

                comparisons: comparisons,

                searchedRange: "0 - 0",

                title: "Start expanding the range.",

                info: `${array[0]} does not match ${target}. Start doubling the search index.`

            });

        }


        // Double the search range.

        let bound = 1;

        while (!found && bound < n) {

            comparisons++;

            if (array[bound] >= target) {

                high = bound;
                low = Math.floor(bound / 2);

                addStep({

                    current: bound,

                    eliminated: Array.from(
                        { length: low },
                        (_, i) => i
                    ),

                    range: [low, high],

                    comparisons: comparisons,

                    searchedRange: `${low} - ${high}`,

                    title: "Search range identified.",

                    info: `The value at index ${bound} is ${array[bound]}. The target must be within the identified range.`

                });

                break;

            }

            const previousBound = bound;

            bound *= 2;

            high = Math.min(bound, n - 1);
            low = previousBound;

            addStep({

                current: previousBound,

                eliminated: Array.from(
                    { length: previousBound + 1 },
                    (_, i) => i
                ),

                range: [low, high],

                comparisons: comparisons,

                searchedRange: `${low} - ${high}`,

                title: "Double the search range.",

                info: `${array[previousBound]} is smaller than ${target}. Expand the range to find the target.`

            });

        }


        // Target is larger than all elements.

        if (!found && bound >= n) {

            high = n - 1;

            if (array[high] < target) {

                addStep({

                    eliminated: Array.from(
                        { length: n },
                        (_, i) => i
                    ),

                    comparisons: comparisons,

                    searchedRange: "-",

                    title: "Target not found.",

                    info: "The target is larger than the last array element.",

                    result: "NOT FOUND",

                    finished: true

                });

            } else {

                low = Math.floor(bound / 2);

            }

        }


        // Binary Search within the identified range.

        if (!found && steps[steps.length - 1].result !== "NOT FOUND") {

            while (low <= high) {

                const mid = Math.floor((low + high) / 2);

                comparisons++;

                const value = array[mid];

                if (value === target) {

                    addStep({

                        current: mid,

                        range: [low, high],

                        comparisons: comparisons,

                        searchedRange: `${low} - ${high}`,

                        title: "Target found!",

                        info: `Binary Search found ${target} at index ${mid}.`,

                        result: "FOUND",

                        finished: true

                    });

                    found = true;
                    break;

                }

                const oldLow = low;
                const oldHigh = high;

                if (target < value) {

                    high = mid - 1;

                } else {

                    low = mid + 1;

                }

                for (let i = oldLow; i <= oldHigh; i++) {

                    if (i < low || i > high) {

                        eliminated.push(i);

                    }

                }

                addStep({

                    current: mid,

                    eliminated: eliminated,

                    range: [low, high],

                    comparisons: comparisons,

                    searchedRange: low <= high
                        ? `${low} - ${high}`
                        : "-",

                    title: "Narrow the search range.",

                    info: `${value} is ${target < value ? "greater" : "smaller"} than ${target}. Continue with the remaining half.`

                });

            }

        }


        if (!found && steps[steps.length - 1].result !== "NOT FOUND") {

            addStep({

                eliminated: eliminated,

                comparisons: comparisons,

                searchedRange: "-",

                title: "Target not found.",

                info: "The identified range is empty. The target is not present.",

                result: "NOT FOUND",

                finished: true

            });

        }

    }


    // ======================================
    // FINAL SAFETY CHECK
    // ======================================

    if (steps.length === 1) {

        addStep({

            comparisons: comparisons,

            title: "Target not found.",

            info: "No matching element was found.",

            result: "NOT FOUND",

            finished: true

        });

    }

}


// ==========================================
// DRAW ARRAY
// ==========================================

function renderArray(step = null) {

    barsContainer.innerHTML = "";
    indexContainer.innerHTML = "";

    const maxValue = Math.max(
        1,
        ...array.map(value => Math.abs(value))
    );

    array.forEach((value, index) => {

        const bar = document.createElement("div");

        bar.className = "array-bar";

        const height = Math.max(
            35,
            (Math.abs(value) / maxValue) * 145
        );

        bar.style.height = `${height}px`;

        bar.textContent = value;

        if (step) {

            if (step.eliminated.includes(index)) {
                bar.classList.add("eliminated");
            }

            if (step.range.includes(index)) {
                bar.classList.add("range");
            }

            if (step.current === index) {
                bar.classList.add("current");
            }

            if (
                step.finished &&
                step.result === "FOUND" &&
                step.current === index
            ) {
                bar.classList.remove("current");
                bar.classList.add("found");
            }

        }

        barsContainer.appendChild(bar);


        const indexLabel = document.createElement("span");

        indexLabel.textContent = index;

        indexContainer.appendChild(indexLabel);

    });

    arrayLabel.textContent = `${array.length} ELEMENTS`;

}


// ==========================================
// DISPLAY A STEP
// ==========================================

function displayStep(index) {

    if (index < 0 || index >= steps.length) {
        return;
    }

    currentStep = index;

    const step = steps[currentStep];

    renderArray(step);

    comparisonsDisplay.textContent = step.comparisons;

    searchedRangeDisplay.textContent = step.searchedRange;

    targetDisplay.textContent = target;

    searchResultDisplay.textContent = step.result;

    stepTitle.textContent = step.title;

    stepInfo.textContent = step.info;

    statusBadge.textContent = step.finished
        ? (step.result === "FOUND" ? "TARGET FOUND" : "SEARCH COMPLETE")
        : (currentStep === 0 ? "READY TO SEARCH" : "SEARCHING");

    const progress = steps.length > 1
        ? (currentStep / (steps.length - 1)) * 100
        : 0;

    stepProgress.style.width = `${progress}%`;

    if (step.finished) {

        isFinished = true;
        stopTimer();

        statusBadge.textContent =
            step.result === "FOUND"
                ? "TARGET FOUND"
                : "TARGET NOT FOUND";

        startBtn.textContent = "SEARCH COMPLETE";

        startBtn.disabled = true;

        pauseBtn.disabled = true;

        stepBtn.disabled = true;

    } else {

        startBtn.textContent = isRunning
            ? "SEARCHING..."
            : "START SEARCH";

        startBtn.disabled = isRunning;

        pauseBtn.disabled = !isRunning;

        stepBtn.disabled = isRunning;

    }

}


// ==========================================
// TIMER CONTROLS
// ==========================================

function getSpeedDelay() {

    const speed = Number(speedInput.value);

    return 1200 / speed;

}


function stopTimer() {

    if (timer !== null) {

        clearInterval(timer);

        timer = null;

    }

    isRunning = false;

}


function startSearch() {

    if (isFinished) {
        return;
    }

    if (isRunning) {
        return;
    }

    isRunning = true;

    startBtn.disabled = true;
    startBtn.textContent = "SEARCHING...";

    pauseBtn.disabled = false;
    stepBtn.disabled = true;

    timer = setInterval(() => {

        if (currentStep < steps.length - 1) {

            displayStep(currentStep + 1);

        } else {

            stopTimer();

        }

    }, getSpeedDelay());

}


function pauseSearch() {

    stopTimer();

    startBtn.disabled = false;
    startBtn.textContent = "RESUME SEARCH";

    pauseBtn.disabled = true;
    stepBtn.disabled = false;

    statusBadge.textContent = "PAUSED";

}


function nextStep() {

    if (isRunning || isFinished) {
        return;
    }

    if (currentStep < steps.length - 1) {

        displayStep(currentStep + 1);

    }

}


// ==========================================
// RESET SEARCH
// ==========================================

function resetSearch() {

    stopTimer();

    isFinished = false;

    buildSearch();

    startBtn.disabled = false;
    startBtn.textContent = "START SEARCH";

    pauseBtn.disabled = true;
    stepBtn.disabled = false;

    displayStep(0);

}


// ==========================================
// APPLY CUSTOM INPUT
// ==========================================

function applyInput() {

    stopTimer();

    inputError.textContent = "";

    const newArray = readArrayInput();

    if (newArray === null) {
        return;
    }

    const newTarget = readTargetInput();

    if (newTarget === null) {
        return;
    }

    originalArray = [...newArray];

    target = newTarget;

    array = [...originalArray];

    resetSearch();

}


// ==========================================
// RANDOM ARRAY
// ==========================================

function generateRandomArray() {

    stopTimer();

    const size = Math.floor(Math.random() * 9) + 7;

    const randomArray = [];

    for (let i = 0; i < size; i++) {

        randomArray.push(
            Math.floor(Math.random() * 101) - 30
        );

    }

    originalArray = randomArray;

    // Sometimes choose a value already in the array.
    // This makes it easier to test successful searches.

    if (Math.random() < 0.7) {

        target = randomArray[
            Math.floor(Math.random() * randomArray.length)
        ];

    } else {

        target = Math.floor(Math.random() * 101) + 110;

    }

    arrayInput.value = originalArray.join(", ");

    targetInput.value = target;

    inputError.textContent = "";

    resetSearch();

}


// ==========================================
// SPEED CONTROL
// ==========================================

speedInput.addEventListener("input", () => {

    const speed = Number(speedInput.value);

    speedValue.textContent = `${speed}x`;

    if (isRunning) {

        stopTimer();

        startSearch();

    }

});


// ==========================================
// BUTTON EVENTS
// ==========================================

applyInputBtn.addEventListener("click", applyInput);

newArrayBtn.addEventListener("click", generateRandomArray);

startBtn.addEventListener("click", startSearch);

pauseBtn.addEventListener("click", pauseSearch);

stepBtn.addEventListener("click", nextStep);

resetBtn.addEventListener("click", resetSearch);


// ==========================================
// INITIALIZE
// ==========================================

arrayInput.value = originalArray.join(", ");

targetInput.value = target;

yearDisplay.textContent = new Date().getFullYear();

algorithmName.textContent =
    algorithmInformation[selectedAlgorithm].name;

inputHelp.textContent =
    algorithmInformation[selectedAlgorithm].help;

speedValue.textContent = `${speedInput.value}x`;

resetSearch();

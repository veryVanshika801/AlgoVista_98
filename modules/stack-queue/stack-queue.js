
/* =========================================
   ALGOVISTA — STACK & QUEUE LAB
   Interactive Visualizer
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const elementInput = document.getElementById("element-value");

const stackView = document.getElementById("stack-view");
const queueView = document.getElementById("queue-view");

const stackContainer = document.getElementById("stack-container");
const queueContainer = document.getElementById("queue-container");

const stackOperations = document.getElementById("stack-operations");
const queueOperations = document.getElementById("queue-operations");

const structureButtons = document.querySelectorAll(".structure-button");
const operationButtons = document.querySelectorAll(".operation-button");

const elementCount = document.getElementById("element-count");

const firstStatLabel = document.getElementById("first-stat-label");
const firstStatValue = document.getElementById("first-stat-value");

const secondStatLabel = document.getElementById("second-stat-label");
const secondStatValue = document.getElementById("second-stat-value");

const structureName = document.getElementById("structure-name");
const visualizerTitle = document.getElementById("visualizer-title");

const operationOutput = document.getElementById("operation-output");
const currentOperation = document.getElementById("current-operation");
const timeComplexity = document.getElementById("time-complexity");

const visualizationStatus = document.getElementById("visualization-status");
const emptyMessage = document.getElementById("empty-message");

const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");
const playButton = document.getElementById("play-btn");
const pauseButton = document.getElementById("pause-btn");

const speedInput = document.getElementById("animation-speed");
const speedValue = document.getElementById("speed-value");

const sampleButton = document.getElementById("sample-btn");
const clearButton = document.getElementById("clear-btn");

const challengeOptions = document.querySelectorAll(".challenge-option");
const challengeFeedback = document.getElementById("challenge-feedback");


/* =========================================
   2. DATA
========================================= */

// Stack and Queue use the same array.
// The selected structure decides how operations work.

let elements = [10, 20, 30];

let structure = "stack";

const MAX_ELEMENTS = 8;

let stepsHistory = [];
let currentStep = 0;

let animationTimer = null;


/* =========================================
   3. OPERATION COMPLEXITIES
========================================= */

const complexities = {
    push: "O(1)",
    pop: "O(1)",
    peek: "O(1)",
    enqueue: "O(1)",
    dequeue: "O(1)",
    front: "O(1)",
    rear: "O(1)",
    "is-empty": "O(1)",
    size: "O(1)",
    traverse: "O(n)"
};


/* =========================================
   4. STOP ANIMATION
========================================= */

function stopAnimation() {

    if (animationTimer !== null) {
        clearInterval(animationTimer);
        animationTimer = null;
    }

}


/* =========================================
   5. SHOW MESSAGE
========================================= */

function showMessage(message) {

    operationOutput.textContent = message;

}


/* =========================================
   6. UPDATE STATISTICS
========================================= */

function updateStats() {

    elementCount.textContent = elements.length;

    structureName.textContent = structure.toUpperCase();

    if (structure === "stack") {

        firstStatLabel.textContent = "TOP";
        secondStatLabel.textContent = "BOTTOM";

        firstStatValue.textContent =
            elements.length > 0
                ? elements[elements.length - 1]
                : "NULL";

        secondStatValue.textContent =
            elements.length > 0
                ? elements[0]
                : "NULL";

    } else {

        firstStatLabel.textContent = "FRONT";
        secondStatLabel.textContent = "REAR";

        firstStatValue.textContent =
            elements.length > 0
                ? elements[0]
                : "NULL";

        secondStatValue.textContent =
            elements.length > 0
                ? elements[elements.length - 1]
                : "NULL";

    }

    emptyMessage.hidden = elements.length !== 0;

}


/* =========================================
   7. RENDER STACK
========================================= */

function renderStack(values, highlightedIndex = -1) {

    stackContainer.innerHTML = "";

    values.forEach(function(value, index) {

        const element = document.createElement("div");

        element.className = "stack-element";

        if (index === highlightedIndex) {
            element.classList.add("active-element");
        }

        const valueText = document.createElement("span");
        valueText.className = "element-value";
        valueText.textContent = value;

        const indexText = document.createElement("span");
        indexText.className = "element-index";
        indexText.textContent = index;

        element.appendChild(valueText);
        element.appendChild(indexText);

        stackContainer.appendChild(element);

    });

}


/* =========================================
   8. RENDER QUEUE
========================================= */

function renderQueue(values, highlightedIndex = -1) {

    queueContainer.innerHTML = "";

    values.forEach(function(value, index) {

        const element = document.createElement("div");

        element.className = "queue-element";

        if (index === highlightedIndex) {
            element.classList.add("active-element");
        }

        const valueText = document.createElement("span");
        valueText.className = "element-value";
        valueText.textContent = value;

        const indexText = document.createElement("span");
        indexText.className = "element-index";
        indexText.textContent = index;

        element.appendChild(valueText);
        element.appendChild(indexText);

        queueContainer.appendChild(element);

    });

}


/* =========================================
   9. RENDER CURRENT STRUCTURE
========================================= */

function renderStructure(values, highlightedIndex = -1) {

    if (structure === "stack") {

        renderStack(values, highlightedIndex);

    } else {

        renderQueue(values, highlightedIndex);

    }

}


/* =========================================
   10. REFRESH DISPLAY
========================================= */

function refreshDisplay() {

    renderStructure(elements);

    updateStats();

}


/* =========================================
   11. GET INPUT VALUE
========================================= */

function getInputValue() {

    const value = elementInput.value.trim();

    if (value === "") {

        showMessage("Please enter an element value first.");

        elementInput.focus();

        return null;

    }

    const number = Number(value);

    if (!Number.isSafeInteger(number)) {

        showMessage("Please enter a valid whole number.");

        elementInput.focus();

        return null;

    }

    return number;

}


/* =========================================
   12. PREPARE OPERATION HISTORY
========================================= */

function startOperation(name, complexity, frames) {

    stopAnimation();

    currentOperation.textContent = name;

    timeComplexity.textContent = complexity;

    stepsHistory = frames.map(function(frame) {

        return {
            values: [...frame.values],
            highlight: frame.highlight ?? -1,
            message: frame.message,
            status: frame.status || "RUNNING"
        };

    });

    if (stepsHistory.length === 0) {
        return;
    }

    currentStep = 0;

    renderStep();

    showMessage("Operation prepared. Press PLAY or NEXT to begin.");

}


/* =========================================
   13. DISPLAY A STEP
========================================= */

function renderStep() {

    if (stepsHistory.length === 0) {
        return;
    }

    const frame = stepsHistory[currentStep];

    renderStructure(frame.values, frame.highlight);

    // Commit the actual data only on the final step.
    if (currentStep === stepsHistory.length - 1) {

        elements = [...frame.values];

    }

    updateStats();

    showMessage(frame.message);

    visualizationStatus.textContent = frame.status;

}


/* =========================================
   14. NEXT STEP
========================================= */

function nextStep() {

    if (stepsHistory.length === 0) {

        showMessage("Choose an operation first.");

        return;

    }

    stopAnimation();

    if (currentStep < stepsHistory.length - 1) {

        currentStep++;

        renderStep();

    } else {

        showMessage("You have reached the final step.");

    }

}


/* =========================================
   15. PREVIOUS STEP
========================================= */

function previousStep() {

    if (stepsHistory.length === 0) {

        showMessage("Choose an operation first.");

        return;

    }

    stopAnimation();

    if (currentStep > 0) {

        currentStep--;

        renderStep();

    } else {

        showMessage("You are already at the first step.");

    }

}


/* =========================================
   16. PLAY ANIMATION
========================================= */

function playAnimation() {

    if (stepsHistory.length === 0) {

        showMessage("Choose an operation first.");

        return;

    }

    if (currentStep === stepsHistory.length - 1) {

        showMessage("The operation is already complete.");

        return;

    }

    stopAnimation();

    const speed = Number(speedInput.value);

    const delay = 1500 / speed;

    animationTimer = setInterval(function() {

        if (currentStep < stepsHistory.length - 1) {

            currentStep++;

            renderStep();

        } else {

            stopAnimation();

            visualizationStatus.textContent = "COMPLETE";

            showMessage("Operation completed successfully.");

        }

    }, delay);

}


/* =========================================
   17. STACK PUSH
========================================= */

function pushElement() {

    const value = getInputValue();

    if (value === null) return;

    if (elements.length >= MAX_ELEMENTS) {

        showMessage("Stack Overflow! The stack is full.");

        visualizationStatus.textContent = "OVERFLOW";

        return;

    }

    const updated = [...elements, value];

    const frames = [

        {
            values: [...elements],
            message: "Preparing to push " + value + " onto the stack."
        },

        {
            values: updated,
            highlight: updated.length - 1,
            message: value + " has been pushed onto the TOP of the stack.",
            status: "PUSHED"
        }

    ];

    startOperation("Push", complexities.push, frames);

}


/* =========================================
   18. STACK POP
========================================= */

function popElement() {

    if (elements.length === 0) {

        showMessage("Stack Underflow! There is nothing to pop.");

        visualizationStatus.textContent = "UNDERFLOW";

        return;

    }

    const removedValue = elements[elements.length - 1];

    const updated = elements.slice(0, -1);

    const frames = [

        {
            values: [...elements],
            highlight: elements.length - 1,
            message: "The TOP element is " + removedValue + "."
        },

        {
            values: updated,
            highlight: updated.length - 1,
            message: removedValue + " has been popped from the stack.",
            status: "POPPED"
        }

    ];

    startOperation("Pop", complexities.pop, frames);

}


/* =========================================
   19. STACK PEEK
========================================= */

function peekStack() {

    if (elements.length === 0) {

        showMessage("The stack is empty. There is no TOP element.");

        return;

    }

    const topIndex = elements.length - 1;

    const topValue = elements[topIndex];

    const frames = [

        {
            values: [...elements],
            highlight: topIndex,
            message: "The TOP element is " + topValue + ". Peek does not remove it.",
            status: "PEEKED"
        }

    ];

    startOperation("Peek", complexities.peek, frames);

}


/* =========================================
   20. QUEUE ENQUEUE
========================================= */

function enqueueElement() {

    const value = getInputValue();

    if (value === null) return;

    if (elements.length >= MAX_ELEMENTS) {

        showMessage("Queue Full! No more elements can be added.");

        visualizationStatus.textContent = "FULL";

        return;

    }

    const updated = [...elements, value];

    const frames = [

        {
            values: [...elements],
            message: "Preparing to add " + value + " at the REAR of the queue."
        },

        {
            values: updated,
            highlight: updated.length - 1,
            message: value + " has been added at the REAR of the queue.",
            status: "ENQUEUED"
        }

    ];

    startOperation("Enqueue", complexities.enqueue, frames);

}


/* =========================================
   21. QUEUE DEQUEUE
========================================= */

function dequeueElement() {

    if (elements.length === 0) {

        showMessage("Queue Underflow! There is nothing to dequeue.");

        visualizationStatus.textContent = "UNDERFLOW";

        return;

    }

    const removedValue = elements[0];

    const updated = elements.slice(1);

    const frames = [

        {
            values: [...elements],
            highlight: 0,
            message: "The FRONT element is " + removedValue + "."
        },

        {
            values: updated,
            highlight: 0,
            message: removedValue + " has been removed from the FRONT of the queue.",
            status: "DEQUEUED"
        }

    ];

    startOperation("Dequeue", complexities.dequeue, frames);

}


/* =========================================
   22. QUEUE FRONT
========================================= */

function peekFront() {

    if (elements.length === 0) {

        showMessage("The queue is empty. There is no FRONT element.");

        return;

    }

    const frames = [

        {
            values: [...elements],
            highlight: 0,
            message: "The FRONT element is " + elements[0] + ". It remains in the queue.",
            status: "FRONT"
        }

    ];

    startOperation("Front", complexities.front, frames);

}


/* =========================================
   23. QUEUE REAR
========================================= */

function peekRear() {

    if (elements.length === 0) {

        showMessage("The queue is empty. There is no REAR element.");

        return;

    }

    const lastIndex = elements.length - 1;

    const frames = [

        {
            values: [...elements],
            highlight: lastIndex,
            message: "The REAR element is " + elements[lastIndex] + ". It remains in the queue.",
            status: "REAR"
        }

    ];

    startOperation("Rear", complexities.rear, frames);

}


/* =========================================
   24. IS EMPTY
========================================= */

function checkEmpty() {

    const empty = elements.length === 0;

    const name = structure === "stack" ? "Stack" : "Queue";

    showMessage(
        empty
            ? name + " is empty. The structure contains no elements."
            : name + " is not empty. It contains " + elements.length + " element(s)."
    );

    currentOperation.textContent = "Is Empty?";

    timeComplexity.textContent = complexities["is-empty"];

    visualizationStatus.textContent = empty ? "EMPTY" : "NOT EMPTY";

    refreshDisplay();

}


/* =========================================
   25. GET SIZE
========================================= */

function getSize() {

    showMessage(
        "The " + structure + " currently contains " + elements.length + " element(s)."
    );

    currentOperation.textContent = "Get Size";

    timeComplexity.textContent = complexities.size;

    visualizationStatus.textContent = "SIZE CHECKED";

    refreshDisplay();

}


/* =========================================
   26. TRAVERSE
========================================= */

function traverseStructure() {

    if (elements.length === 0) {

        showMessage("There are no elements to display.");

        return;

    }

    const frames = [];

    for (let i = 0; i < elements.length; i++) {

        frames.push({
            values: [...elements],
            highlight: i,
            message: "Visiting element " + elements[i] + " at position " + i + "."
        });

    }

    frames.push({
        values: [...elements],
        message: "Display complete. Every element has been visited.",
        status: "COMPLETE"
    });

    startOperation(
        "Display All",
        complexities.traverse,
        frames
    );

}


/* =========================================
   27. OPERATION BUTTON HANDLING
========================================= */

operationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const operation = button.dataset.operation;

        if (structure === "stack") {

            switch (operation) {

                case "push":
                    pushElement();
                    break;

                case "pop":
                    popElement();
                    break;

                case "peek":
                    peekStack();
                    break;

                case "is-empty":
                    checkEmpty();
                    break;

                case "size":
                    getSize();
                    break;

                case "traverse":
                    traverseStructure();
                    break;

            }

        } else {

            switch (operation) {

                case "enqueue":
                    enqueueElement();
                    break;

                case "dequeue":
                    dequeueElement();
                    break;

                case "front":
                    peekFront();
                    break;

                case "rear":
                    peekRear();
                    break;

                case "is-empty":
                    checkEmpty();
                    break;

                case "size":
                    getSize();
                    break;

                case "traverse":
                    traverseStructure();
                    break;

            }

        }

    });

});


/* =========================================
   28. SWITCH STRUCTURE
========================================= */

structureButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        stopAnimation();

        structureButtons.forEach(function(item) {

            item.classList.remove("active");

        });

        button.classList.add("active");

        structure = button.dataset.structure;

        stepsHistory = [];
        currentStep = 0;

        stackView.hidden = structure !== "stack";
        queueView.hidden = structure !== "queue";

        stackOperations.hidden = structure !== "stack";
        queueOperations.hidden = structure !== "queue";

        visualizerTitle.textContent =
            structure === "stack"
                ? "Stack Visualizer"
                : "Queue Visualizer";

        currentOperation.textContent = "Waiting for operation";

        timeComplexity.textContent = "O(1)";

        visualizationStatus.textContent = "READY";

        refreshDisplay();

        showMessage(
            "Switched to " + structure.toUpperCase() +
            ". Choose an operation to begin."
        );

    });

});


/* =========================================
   29. ANIMATION BUTTONS
========================================= */

nextButton.addEventListener("click", nextStep);

previousButton.addEventListener("click", previousStep);

playButton.addEventListener("click", playAnimation);

pauseButton.addEventListener("click", function() {

    stopAnimation();

    showMessage("Animation paused.");

});


/* =========================================
   30. ANIMATION SPEED
========================================= */

speedInput.addEventListener("input", function() {

    speedValue.textContent = speedInput.value + "x";

    if (animationTimer !== null) {

        playAnimation();

    }

});


/* =========================================
   31. LOAD SAMPLE DATA
========================================= */

sampleButton.addEventListener("click", function() {

    stopAnimation();

    elements = [10, 20, 30];

    stepsHistory = [];
    currentStep = 0;

    currentOperation.textContent = "Load Sample Data";

    timeComplexity.textContent = "—";

    visualizationStatus.textContent = "READY";

    refreshDisplay();

    showMessage(
        "Sample data loaded: 10, 20, 30."
    );

});


/* =========================================
   32. CLEAR STRUCTURE
========================================= */

clearButton.addEventListener("click", function() {

    stopAnimation();

    elements = [];

    stepsHistory = [];
    currentStep = 0;

    currentOperation.textContent = "Clear Structure";

    timeComplexity.textContent = "O(n)";

    visualizationStatus.textContent = "CLEARED";

    refreshDisplay();

    showMessage(
        "The " + structure + " has been cleared."
    );

});


/* =========================================
   33. CHALLENGE
========================================= */

challengeOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        challengeOptions.forEach(function(item) {

            item.classList.remove("correct-answer");
            item.classList.remove("wrong-answer");

        });

        if (option.dataset.answer === "correct") {

            option.classList.add("correct-answer");

            challengeFeedback.textContent =
                "Correct! 30 was removed by POP. The new TOP is 20.";

        } else {

            option.classList.add("wrong-answer");

            challengeFeedback.textContent =
                "Not quite. POP removes the most recently pushed element, which is 30.";

        }

    });

});


/* =========================================
   34. CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   35. INITIALIZE PAGE
========================================= */

refreshDisplay();

speedValue.textContent = speedInput.value + "x";

visualizationStatus.textContent = "READY";

currentOperation.textContent = "Waiting for operation";

timeComplexity.textContent = "O(1)";

showMessage(
    "Your stack is ready. Choose an operation to begin."
);

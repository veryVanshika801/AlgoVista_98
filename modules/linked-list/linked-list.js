
/* =========================================
   ALGOVISTA — LINKED LIST LAB
   Interactive Linked List Visualizer
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const valueInput = document.getElementById("node-value");
const positionInput = document.getElementById("node-position");

const linkedListContainer = document.getElementById("linked-list-container");

const nodeCount = document.getElementById("node-count");
const headValue = document.getElementById("head-value");
const tailValue = document.getElementById("tail-value");
const currentListType = document.getElementById("current-list-type");

const operationOutput = document.getElementById("operation-output");
const currentOperation = document.getElementById("current-operation");
const timeComplexity = document.getElementById("time-complexity");

const visualizationStatus = document.getElementById("visualization-status");
const listTypeDescription = document.getElementById("list-type-description");

const emptyListMessage = document.getElementById("empty-list-message");

const playButton = document.getElementById("play-btn");
const pauseButton = document.getElementById("pause-btn");
const previousButton = document.getElementById("previous-step-btn");
const nextButton = document.getElementById("next-step-btn");

const speedInput = document.getElementById("animation-speed");
const speedValue = document.getElementById("speed-value");

const sampleListButton = document.getElementById("sample-list-btn");
const clearListButton = document.getElementById("clear-list-btn");

const challengeOptions = document.querySelectorAll(".challenge-option");
const challengeFeedback = document.getElementById("challenge-feedback");


/* =========================================
   2. LINKED LIST DATA
========================================= */

let list = [10, 20, 30, 40];

let listType = "singly";

let history = [];
let currentStep = 0;

let animationTimer = null;


/* =========================================
   3. LIST TYPE INFORMATION
========================================= */

const listDescriptions = {
    singly:
        "Each node contains data and a pointer to the next node. The last node points to NULL.",

    doubly:
        "Each node contains data, a pointer to the previous node and a pointer to the next node.",

    circular:
        "The last node points back to the first node. There is no NULL at the end of the list."
};


/* =========================================
   4. COMPLEXITY INFORMATION
========================================= */

const operationComplexities = {
    "Insert at Beginning": "O(1)",
    "Insert at End": "O(n)",
    "Insert at Position": "O(n)",
    "Delete from Beginning": "O(1)",
    "Delete from End": "O(n)",
    "Delete at Position": "O(n)",
    "Search": "O(n)",
    "Traverse": "O(n)",
    "Reverse": "O(n)",
    "Update": "O(n)"
};


/* =========================================
   5. STOP ANIMATION
========================================= */

function stopAnimation() {

    if (animationTimer !== null) {
        clearInterval(animationTimer);
        animationTimer = null;
    }

}


/* =========================================
   6. UPDATE STATISTICS
========================================= */

function updateStats() {

    nodeCount.textContent = list.length;

    headValue.textContent =
        list.length > 0 ? list[0] : "NULL";

    tailValue.textContent =
        list.length > 0 ? list[list.length - 1] : "NULL";

    currentListType.textContent = listType.toUpperCase();

    listTypeDescription.textContent = listDescriptions[listType];

    emptyListMessage.hidden = list.length !== 0;

}


/* =========================================
   7. RENDER LINKED LIST
========================================= */

function renderList(values, highlightedIndex = -1, foundIndex = -1) {

    linkedListContainer.innerHTML = "";

    values.forEach(function(value, index) {

        const wrapper = document.createElement("div");
        wrapper.className = "node-wrapper";

        const node = document.createElement("div");
        node.className = "node-box";

        if (index === highlightedIndex) {
            node.classList.add("active-node");
        }

        if (index === foundIndex) {
            node.classList.add("found-node");
        }

        const data = document.createElement("div");
        data.className = "node-data";
        data.textContent = value;

        node.appendChild(data);

        if (listType === "doubly") {

            const pointer = document.createElement("div");
            pointer.className = "node-pointer";

            const previous = index === 0 ? "NULL" : "←";
            const next = index === values.length - 1 ? "NULL" : "→";

            pointer.textContent = previous + " | " + next;

            node.appendChild(pointer);

        } else {

            const pointer = document.createElement("div");
            pointer.className = "node-pointer";

            if (listType === "circular" && index === values.length - 1) {
                pointer.textContent = "NEXT: HEAD";
            } else if (index === values.length - 1) {
                pointer.textContent = "NEXT: NULL";
            } else {
                pointer.textContent = "NEXT: →";
            }

            node.appendChild(pointer);

        }

        wrapper.appendChild(node);

        const indexLabel = document.createElement("div");
        indexLabel.className = "node-index";
        indexLabel.textContent = "INDEX " + index;

        node.appendChild(indexLabel);

        linkedListContainer.appendChild(wrapper);

        if (index < values.length - 1) {

            const arrow = document.createElement("span");
            arrow.className = "node-arrow";
            arrow.textContent = "→";

            wrapper.appendChild(arrow);

        } else if (listType === "circular" && values.length > 0) {

            const arrow = document.createElement("span");
            arrow.className = "node-arrow";
            arrow.textContent = "↺";
            arrow.title = "Last node points to HEAD";

            wrapper.appendChild(arrow);

        } else if (listType === "singly" && values.length > 0) {

            const nullNode = document.createElement("span");
            nullNode.className = "null-node";
            nullNode.textContent = "NULL";

            wrapper.appendChild(nullNode);

        }

    });

}


/* =========================================
   8. REFRESH DISPLAY
========================================= */

function refreshDisplay() {

    renderList(list);
    updateStats();

}


/* =========================================
   9. SHOW OPERATION MESSAGE
========================================= */

function showMessage(message) {

    operationOutput.textContent = message;

}


/* =========================================
   10. INPUT VALIDATION
========================================= */

function getValue() {

    const value = valueInput.value.trim();

    if (value === "") {
        showMessage("Please enter a node value first.");
        valueInput.focus();
        return null;
    }

    const number = Number(value);

    if (!Number.isSafeInteger(number)) {
        showMessage("Please enter a valid whole number.");
        valueInput.focus();
        return null;
    }

    return number;

}


function getPosition() {

    const position = positionInput.value.trim();

    if (position === "") {
        showMessage("Please enter a position first.");
        positionInput.focus();
        return null;
    }

    const number = Number(position);

    if (!Number.isInteger(number) || number < 0) {
        showMessage("Position must be a non-negative whole number.");
        positionInput.focus();
        return null;
    }

    return number;

}


/* =========================================
   11. CREATE ANIMATION HISTORY
========================================= */

function startOperation(name, complexity, frames) {

    stopAnimation();

    currentOperation.textContent = name;
    timeComplexity.textContent = complexity;

    history = frames.map(function(frame) {

        return {
            values: [...frame.values],
            highlight: frame.highlight ?? -1,
            found: frame.found ?? -1,
            message: frame.message,
            status: frame.status || "RUNNING"
        };

    });

    if (history.length === 0) {
        return;
    }

    currentStep = 0;

    renderStep();

    showMessage(
        "Operation prepared. Use NEXT or PLAY to watch each step."
    );

}


/* =========================================
   12. DISPLAY CURRENT STEP
========================================= */

function renderStep() {

    if (history.length === 0) {
        return;
    }

    const frame = history[currentStep];

    renderList(
        frame.values,
        frame.highlight,
        frame.found
    );

    nodeCount.textContent = frame.values.length;

    headValue.textContent =
        frame.values.length > 0 ? frame.values[0] : "NULL";

    tailValue.textContent =
        frame.values.length > 0
            ? frame.values[frame.values.length - 1]
            : "NULL";

    currentListType.textContent = listType.toUpperCase();

    operationOutput.textContent = frame.message;

    visualizationStatus.textContent = frame.status;

    if (currentStep === history.length - 1) {

        list = [...frame.values];

        updateStats();

    }

}


/* =========================================
   13. NEXT STEP
========================================= */

function nextStep() {

    if (history.length === 0) {
        showMessage("Choose an operation first.");
        return;
    }

    stopAnimation();

    if (currentStep < history.length - 1) {

        currentStep++;

        renderStep();

    } else {

        showMessage("You have reached the final step.");

    }

}


/* =========================================
   14. PREVIOUS STEP
========================================= */

function previousStep() {

    if (history.length === 0) {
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
   15. PLAY ANIMATION
========================================= */

function playAnimation() {

    if (history.length === 0) {
        showMessage("Choose an operation first.");
        return;
    }

    if (currentStep === history.length - 1) {
        showMessage("Animation is already complete.");
        return;
    }

    stopAnimation();

    const speed = Number(speedInput.value);

    const delay = 1500 / speed;

    animationTimer = setInterval(function() {

        if (currentStep < history.length - 1) {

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
   16. INSERT AT BEGINNING
========================================= */

function insertBeginning() {

    const value = getValue();

    if (value === null) return;

    const frames = [];

    frames.push({
        values: [...list],
        message: "We are preparing to insert " + value + " at the beginning."
    });

    const updated = [value, ...list];

    frames.push({
        values: updated,
        highlight: 0,
        message: "New node " + value + " is now the HEAD of the list.",
        status: "INSERTED"
    });

    startOperation(
        "Insert at Beginning",
        operationComplexities["Insert at Beginning"],
        frames
    );

}


/* =========================================
   17. INSERT AT END
========================================= */

function insertEnd() {

    const value = getValue();

    if (value === null) return;

    const frames = [];

    for (let i = 0; i < list.length; i++) {

        frames.push({
            values: [...list],
            highlight: i,
            message: "Visiting node " + list[i] + " at index " + i + "."
        });

    }

    const updated = [...list, value];

    frames.push({
        values: updated,
        highlight: updated.length - 1,
        message: "Node " + value + " has been added at the end.",
        status: "INSERTED"
    });

    startOperation(
        "Insert at End",
        operationComplexities["Insert at End"],
        frames
    );

}


/* =========================================
   18. INSERT AT POSITION
========================================= */

function insertPosition() {

    const value = getValue();
    const position = getPosition();

    if (value === null || position === null) return;

    if (position > list.length) {
        showMessage("Invalid position. Use a position from 0 to " + list.length + ".");
        return;
    }

    const frames = [];

    for (let i = 0; i < position; i++) {

        frames.push({
            values: [...list],
            highlight: i,
            message: "Moving through node at index " + i + "."
        });

    }

    const updated = [...list];

    updated.splice(position, 0, value);

    frames.push({
        values: updated,
        highlight: position,
        message: "Node " + value + " has been inserted at index " + position + ".",
        status: "INSERTED"
    });

    startOperation(
        "Insert at Position",
        operationComplexities["Insert at Position"],
        frames
    );

}


/* =========================================
   19. DELETE FROM BEGINNING
========================================= */

function deleteBeginning() {

    if (list.length === 0) {
        showMessage("The list is already empty.");
        return;
    }

    const deletedValue = list[0];

    const updated = list.slice(1);

    const frames = [

        {
            values: [...list],
            highlight: 0,
            message: "The HEAD node contains " + deletedValue + "."
        },

        {
            values: updated,
            highlight: updated.length > 0 ? 0 : -1,
            message: "Node " + deletedValue + " has been removed. The next node becomes HEAD.",
            status: "DELETED"
        }

    ];

    startOperation(
        "Delete from Beginning",
        operationComplexities["Delete from Beginning"],
        frames
    );

}


/* =========================================
   20. DELETE FROM END
========================================= */

function deleteEnd() {

    if (list.length === 0) {
        showMessage("The list is already empty.");
        return;
    }

    const frames = [];

    for (let i = 0; i < list.length; i++) {

        frames.push({
            values: [...list],
            highlight: i,
            message: "Visiting node " + list[i] + "."
        });

    }

    const deletedValue = list[list.length - 1];

    const updated = list.slice(0, -1);

    frames.push({
        values: updated,
        highlight: updated.length - 1,
        message: "Last node " + deletedValue + " has been removed.",
        status: "DELETED"
    });

    startOperation(
        "Delete from End",
        operationComplexities["Delete from End"],
        frames
    );

}


/* =========================================
   21. DELETE AT POSITION
========================================= */

function deletePosition() {

    const position = getPosition();

    if (position === null) return;

    if (position >= list.length) {
        showMessage("Invalid position. Enter a position from 0 to " + (list.length - 1) + ".");
        return;
    }

    const frames = [];

    for (let i = 0; i <= position; i++) {

        frames.push({
            values: [...list],
            highlight: i,
            message: "Visiting index " + i + "."
        });

    }

    const updated = [...list];

    const deletedValue = updated.splice(position, 1)[0];

    frames.push({
        values: updated,
        highlight: position < updated.length ? position : -1,
        message: "Node " + deletedValue + " at index " + position + " has been deleted.",
        status: "DELETED"
    });

    startOperation(
        "Delete at Position",
        operationComplexities["Delete at Position"],
        frames
    );

}


/* =========================================
   22. SEARCH A VALUE
========================================= */

function searchValue() {

    const value = getValue();

    if (value === null) return;

    const frames = [];

    let foundIndex = -1;

    for (let i = 0; i < list.length; i++) {

        const found = list[i] === value;

        frames.push({
            values: [...list],
            highlight: i,
            found: found ? i : -1,
            message: "Checking node " + list[i] + " at index " + i + "."
        });

        if (found) {
            foundIndex = i;
            break;
        }

    }

    if (foundIndex === -1) {

        frames.push({
            values: [...list],
            message: "Value " + value + " was not found in the list.",
            status: "NOT FOUND"
        });

    } else {

        frames.push({
            values: [...list],
            found: foundIndex,
            message: "Found " + value + " at index " + foundIndex + ".",
            status: "FOUND"
        });

    }

    startOperation(
        "Search",
        operationComplexities["Search"],
        frames
    );

}


/* =========================================
   23. TRAVERSE LIST
========================================= */

function traverseList() {

    if (list.length === 0) {
        showMessage("There are no nodes to traverse.");
        return;
    }

    const frames = [];

    for (let i = 0; i < list.length; i++) {

        frames.push({
            values: [...list],
            highlight: i,
            message: "Traversal: visiting node " + list[i] + " at index " + i + "."
        });

    }

    frames.push({
        values: [...list],
        message: "Traversal complete. Visited every node in the list.",
        status: "COMPLETE"
    });

    startOperation(
        "Traverse",
        operationComplexities["Traverse"],
        frames
    );

}


/* =========================================
   24. REVERSE LIST
========================================= */

function reverseList() {

    if (list.length < 2) {
        showMessage("At least two nodes are needed to reverse the list.");
        return;
    }

    const frames = [];

    let updated = [...list];

    frames.push({
        values: [...updated],
        message: "We will reverse the direction of the links."
    });

    for (let i = 0; i < Math.floor(updated.length / 2); i++) {

        const opposite = updated.length - 1 - i;

        const temp = updated[i];

        updated[i] = updated[opposite];
        updated[opposite] = temp;

        frames.push({
            values: [...updated],
            highlight: i,
            message: "Rearranging the values at positions " + i + " and " + opposite + "."
        });

    }

    frames.push({
        values: updated,
        message: "The linked list has been reversed successfully.",
        status: "REVERSED"
    });

    startOperation(
        "Reverse",
        operationComplexities["Reverse"],
        frames
    );

}


/* =========================================
   25. UPDATE NODE
========================================= */

function updateNode() {

    const newValue = getValue();
    const position = getPosition();

    if (newValue === null || position === null) return;

    if (position >= list.length) {
        showMessage("Invalid position. Enter a position from 0 to " + (list.length - 1) + ".");
        return;
    }

    const oldValue = list[position];

    const updated = [...list];

    updated[position] = newValue;

    const frames = [

        {
            values: [...list],
            highlight: position,
            message: "Found node " + oldValue + " at index " + position + "."
        },

        {
            values: updated,
            highlight: position,
            message: "Node value changed from " + oldValue + " to " + newValue + ".",
            status: "UPDATED"
        }

    ];

    startOperation(
        "Update",
        operationComplexities["Update"],
        frames
    );

}


/* =========================================
   26. OPERATION BUTTONS
========================================= */

const operationButtons = document.querySelectorAll(".operation-button");

operationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const operation = button.dataset.operation;

        switch (operation) {

            case "insert-beginning":
                insertBeginning();
                break;

            case "insert-end":
                insertEnd();
                break;

            case "insert-position":
                insertPosition();
                break;

            case "delete-beginning":
                deleteBeginning();
                break;

            case "delete-end":
                deleteEnd();
                break;

            case "delete-position":
                deletePosition();
                break;

            case "search":
                searchValue();
                break;

            case "traverse":
                traverseList();
                break;

            case "reverse":
                reverseList();
                break;

            case "update":
                updateNode();
                break;

        }

    });

});


/* =========================================
   27. LIST TYPE SELECTOR
========================================= */

const typeButtons = document.querySelectorAll(".type-button");

typeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        stopAnimation();

        typeButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        listType = button.dataset.listType;

        history = [];
        currentStep = 0;

        refreshDisplay();

        currentOperation.textContent = "Waiting for operation";
        timeComplexity.textContent = "O(1) / O(n)";

        visualizationStatus.textContent = "READY";

        showMessage(
            "Switched to " + listType.toUpperCase() + " linked list."
        );

    });

});


/* =========================================
   28. ANIMATION BUTTONS
========================================= */

playButton.addEventListener("click", playAnimation);

pauseButton.addEventListener("click", function() {

    stopAnimation();

    showMessage("Animation paused.");

});

nextButton.addEventListener("click", nextStep);

previousButton.addEventListener("click", previousStep);


/* =========================================
   29. ANIMATION SPEED
========================================= */

speedInput.addEventListener("input", function() {

    speedValue.textContent = speedInput.value + "x";

    if (animationTimer !== null) {
        playAnimation();
    }

});


/* =========================================
   30. SAMPLE LIST
========================================= */

sampleListButton.addEventListener("click", function() {

    stopAnimation();

    list = [10, 20, 30, 40];

    history = [];
    currentStep = 0;

    refreshDisplay();

    currentOperation.textContent = "Sample List";
    timeComplexity.textContent = "—";

    visualizationStatus.textContent = "READY";

    showMessage("Sample linked list loaded: 10 → 20 → 30 → 40.");

});


/* =========================================
   31. CLEAR LIST
========================================= */

clearListButton.addEventListener("click", function() {

    stopAnimation();

    list = [];

    history = [];
    currentStep = 0;

    refreshDisplay();

    currentOperation.textContent = "Clear List";
    timeComplexity.textContent = "O(n)";

    visualizationStatus.textContent = "CLEARED";

    showMessage("The linked list has been cleared.");

});


/* =========================================
   32. CHALLENGE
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
                "Correct! Inserting at the beginning makes 5 the new HEAD.";

        } else {

            option.classList.add("wrong-answer");

            challengeFeedback.textContent =
                "Not quite. Insertion at the beginning places the new node before the current HEAD.";

        }

    });

});


/* =========================================
   33. CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   34. INITIALIZE PAGE
========================================= */

refreshDisplay();

speedValue.textContent = speedInput.value + "x";

currentOperation.textContent = "Waiting for operation";

timeComplexity.textContent = "O(1) / O(n)";

visualizationStatus.textContent = "READY";

showMessage(
    "Your linked list is ready. Choose an operation to begin."
);


/* ==========================================
   ALGOVISTA - HEAPS MODULE
   Min Heap + Max Heap
========================================== */

// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const heapType = document.getElementById("heap-type");

const insertInput = document.getElementById("insert-value");
const deleteInput = document.getElementById("delete-value");
const arrayInput = document.getElementById("array-input");

const insertBtn = document.getElementById("insert-btn");
const peekBtn = document.getElementById("peek-btn");
const extractBtn = document.getElementById("extract-btn");
const deleteBtn = document.getElementById("delete-btn");
const buildBtn = document.getElementById("build-btn");
const sampleBtn = document.getElementById("sample-btn");
const clearBtn = document.getElementById("clear-btn");

const heapSize = document.getElementById("heap-size");
const rootValue = document.getElementById("root-value");
const lastOperation = document.getElementById("last-operation");
const heapHeight = document.getElementById("heap-height");

const heapSvg = document.getElementById("heap-svg");
const arrayContainer = document.getElementById("array-container");

const outputTitle = document.getElementById("output-title");
const outputMessage = document.getElementById("output-message");
const stepsContainer = document.getElementById("steps-container");


// ==========================================
// 2. HEAP DATA
// ==========================================

let heap = [];
let changedIndexes = [];
let operationCount = 0;

const MAX_HEAP_SIZE = 31;


// ==========================================
// 3. CHECK HEAP ORDER
// ==========================================

function hasHigherPriority(a, b) {

    if (heapType.value === "min") {
        return a < b;
    }

    return a > b;
}


// ==========================================
// 4. GET PARENT AND CHILD INDEXES
// ==========================================

function getParent(index) {
    return Math.floor((index - 1) / 2);
}

function getLeftChild(index) {
    return (2 * index) + 1;
}

function getRightChild(index) {
    return (2 * index) + 2;
}


// ==========================================
// 5. SWAP TWO VALUES
// ==========================================

function swap(index1, index2) {

    let temp = heap[index1];

    heap[index1] = heap[index2];

    heap[index2] = temp;

    changedIndexes.push(index1);
    changedIndexes.push(index2);
}


// ==========================================
// 6. UPDATE OPERATION MESSAGE
// ==========================================

function showMessage(title, message, steps = []) {

    outputTitle.textContent = title;
    outputMessage.textContent = message;

    stepsContainer.innerHTML = "";

    if (steps.length === 0) {

        const messageElement = document.createElement("span");

        messageElement.textContent = "NO ADDITIONAL STEPS.";

        stepsContainer.appendChild(messageElement);

        return;
    }

    steps.forEach(function (step, index) {

        const item = document.createElement("div");

        item.className = "step-item";

        item.textContent = (index + 1) + ". " + step;

        stepsContainer.appendChild(item);

    });
}


// ==========================================
// 7. MOVE VALUE UPWARD
// BUBBLE UP
// ==========================================

function bubbleUp(index, steps) {

    while (index > 0) {

        let parentIndex = getParent(index);

        let parentValue = heap[parentIndex];
        let currentValue = heap[index];

        if (!hasHigherPriority(currentValue, parentValue)) {

            steps.push(
                "The parent already satisfies the heap property."
            );

            break;
        }

        steps.push(
            currentValue + " has higher priority than " +
            parentValue + ". Swap them."
        );

        swap(index, parentIndex);

        index = parentIndex;
    }

    return index;
}


// ==========================================
// 8. MOVE VALUE DOWNWARD
// BUBBLE DOWN
// ==========================================

function bubbleDown(index, steps) {

    while (true) {

        let left = getLeftChild(index);
        let right = getRightChild(index);

        let best = index;

        if (
            left < heap.length &&
            hasHigherPriority(heap[left], heap[best])
        ) {
            best = left;
        }

        if (
            right < heap.length &&
            hasHigherPriority(heap[right], heap[best])
        ) {
            best = right;
        }

        if (best === index) {

            steps.push(
                "The current node satisfies the heap property."
            );

            break;
        }

        steps.push(
            "Swap " + heap[index] + " with " + heap[best] + "."
        );

        swap(index, best);

        index = best;
    }

    return index;
}


// ==========================================
// 9. INSERT VALUE
// ==========================================

function insertValue() {

    let value = Number(insertInput.value);

    if (insertInput.value.trim() === "" || !Number.isInteger(value)) {

        showMessage(
            "INVALID INPUT",
            "Enter a valid integer before inserting."
        );

        return;
    }

    if (heap.length >= MAX_HEAP_SIZE) {

        showMessage(
            "HEAP IS FULL",
            "The visualizer supports up to " + MAX_HEAP_SIZE + " values."
        );

        return;
    }

    heap.push(value);

    changedIndexes = [heap.length - 1];

    let steps = [];

    steps.push(
        "Insert " + value + " at the end of the heap."
    );

    let finalIndex = bubbleUp(heap.length - 1, steps);

    steps.push(
        "Insertion complete. The heap property is restored."
    );

    lastOperation.textContent = "INSERT";
    operationCount++;

    showMessage(
        "INSERTION COMPLETE",
        value + " was inserted into the " +
        heapType.value.toUpperCase() + " HEAP.",
        steps
    );

    insertInput.value = "";

    renderHeap(finalIndex);
}


// ==========================================
// 10. PEEK ROOT
// ==========================================

function peekRoot() {

    if (heap.length === 0) {

        showMessage(
            "HEAP IS EMPTY",
            "Insert values before trying to peek."
        );

        return;
    }

    changedIndexes = [0];

    showMessage(
        "ROOT FOUND",
        "The root value is " + heap[0] +
        ". It is the " +
        (heapType.value === "min" ? "smallest" : "largest") +
        " value in this heap.",
        [
            "Read the value at array index 0.",
            "The root can be accessed in O(1) time.",
            "No values were removed."
        ]
    );

    lastOperation.textContent = "PEEK";

    renderHeap(0);
}


// ==========================================
// 11. EXTRACT ROOT
// ==========================================

function extractRoot() {

    if (heap.length === 0) {

        showMessage(
            "HEAP IS EMPTY",
            "There is no root value to extract."
        );

        return;
    }

    changedIndexes = [];

    let removedValue = heap[0];

    let steps = [];

    steps.push(
        "Save the root value " + removedValue + "."
    );

    if (heap.length === 1) {

        heap.pop();

        steps.push("Remove the only element.");

    } else {

        let lastValue = heap.pop();

        heap[0] = lastValue;

        changedIndexes.push(0);

        steps.push(
            "Move the last element " + lastValue + " to the root."
        );

        bubbleDown(0, steps);
    }

    steps.push(
        "The root has been extracted and the heap property is restored."
    );

    lastOperation.textContent = "EXTRACT";

    showMessage(
        "ROOT EXTRACTED",
        "Removed value: " + removedValue,
        steps
    );

    renderHeap(0);
}


// ==========================================
// 12. DELETE A PARTICULAR VALUE
// ==========================================

function deleteValue() {

    let value = Number(deleteInput.value);

    if (deleteInput.value.trim() === "" || !Number.isInteger(value)) {

        showMessage(
            "INVALID INPUT",
            "Enter an integer to delete."
        );

        return;
    }

    let index = heap.indexOf(value);

    if (index === -1) {

        showMessage(
            "VALUE NOT FOUND",
            value + " does not exist in the heap."
        );

        return;
    }

    let steps = [];

    steps.push(
        "Find " + value + " at index " + index + "."
    );

    if (index === heap.length - 1) {

        heap.pop();

        steps.push("Remove the last element directly.");

    } else {

        let lastValue = heap.pop();

        heap[index] = lastValue;

        changedIndexes = [index];

        steps.push(
            "Replace " + value + " with the last element " +
            lastValue + "."
        );

        if (
            index > 0 &&
            hasHigherPriority(heap[index], heap[getParent(index)])
        ) {

            bubbleUp(index, steps);

        } else {

            bubbleDown(index, steps);
        }
    }

    steps.push(
        "Deletion complete. The heap property is restored."
    );

    deleteInput.value = "";

    lastOperation.textContent = "DELETE";

    showMessage(
        "VALUE DELETED",
        value + " was removed from the heap.",
        steps
    );

    renderHeap();
}


// ==========================================
// 13. HEAPIFY
// ==========================================

function heapify(steps) {

    if (heap.length <= 1) {
        return;
    }

    for (
        let index = Math.floor(heap.length / 2) - 1;
        index >= 0;
        index--
    ) {

        bubbleDown(index, steps);
    }
}


// ==========================================
// 14. BUILD HEAP FROM ARRAY
// ==========================================

function buildHeap() {

    let text = arrayInput.value.trim();

    if (text === "") {

        showMessage(
            "EMPTY ARRAY",
            "Enter comma-separated integers first."
        );

        return;
    }

    let parts = text.split(",");

    if (parts.length > MAX_HEAP_SIZE) {

        showMessage(
            "TOO MANY VALUES",
            "Enter no more than " + MAX_HEAP_SIZE + " integers."
        );

        return;
    }

    let values = [];

    for (let i = 0; i < parts.length; i++) {

        let part = parts[i].trim();

        if (part === "" || !Number.isInteger(Number(part))) {

            showMessage(
                "INVALID ARRAY",
                "Every array item must be a valid integer."
            );

            return;
        }

        values.push(Number(part));
    }

    heap = values.slice();

    changedIndexes = [];

    let steps = [];

    steps.push(
        "Copy all input values into the heap array."
    );

    steps.push(
        "Start from the last non-leaf node."
    );

    heapify(steps);

    steps.push(
        "Heapify is complete. The array now satisfies the heap property."
    );

    lastOperation.textContent = "BUILD";

    showMessage(
        "HEAP BUILT",
        "Successfully built a " +
        heapType.value.toUpperCase() + " HEAP.",
        steps
    );

    renderHeap();
}


// ==========================================
// 15. LOAD SAMPLE DATA
// ==========================================

function loadSample() {

    heap = [40, 10, 60, 20, 30, 15, 80];

    changedIndexes = [];

    let steps = [];

    steps.push("Load the sample array.");

    heapify(steps);

    steps.push("Arrange all values according to the heap type.");

    arrayInput.value = "40, 10, 60, 20, 30, 15, 80";

    lastOperation.textContent = "SAMPLE";

    showMessage(
        "SAMPLE LOADED",
        "A sample heap has been created.",
        steps
    );

    renderHeap();
}


// ==========================================
// 16. CLEAR HEAP
// ==========================================

function clearHeap() {

    heap = [];

    changedIndexes = [];

    insertInput.value = "";
    deleteInput.value = "";
    arrayInput.value = "";

    lastOperation.textContent = "CLEAR";

    showMessage(
        "HEAP CLEARED",
        "All elements have been removed. Start again!"
    );

    renderHeap();
}


// ==========================================
// 17. CHANGE HEAP TYPE
// ==========================================

function changeHeapType() {

    if (heap.length === 0) {

        changedIndexes = [];

        showMessage(
            "HEAP TYPE CHANGED",
            "You are now using a " +
            heapType.value.toUpperCase() + "."
        );

        renderHeap();

        return;
    }

    let steps = [];

    steps.push(
        "Change the heap ordering rule."
    );

    heapify(steps);

    steps.push(
        "Rebuild the heap using the new ordering rule."
    );

    lastOperation.textContent = "HEAPIFY";

    showMessage(
        "HEAP REBUILT",
        "All values are now arranged as a " +
        heapType.value.toUpperCase() + ".",
        steps
    );

    renderHeap();
}


// ==========================================
// 18. UPDATE STATISTICS
// ==========================================

function updateStats() {

    heapSize.textContent = heap.length;

    if (heap.length === 0) {

        rootValue.textContent = "--";
        heapHeight.textContent = "0";

    } else {

        rootValue.textContent = heap[0];

        heapHeight.textContent =
            Math.floor(Math.log2(heap.length)) + 1;
    }
}


// ==========================================
// 19. DRAW TREE VISUALIZATION
// ==========================================

function renderTree() {

    heapSvg.innerHTML = "";

    if (heap.length === 0) {

        heapSvg.setAttribute("viewBox", "0 0 900 260");

        const emptyText = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "text"
        );

        emptyText.setAttribute("x", "450");
        emptyText.setAttribute("y", "125");
        emptyText.setAttribute("text-anchor", "middle");
        emptyText.setAttribute("fill", "#68665e");
        emptyText.setAttribute("font-size", "18");

        emptyText.textContent = "YOUR HEAP IS EMPTY";

        heapSvg.appendChild(emptyText);

        return;
    }

    const width = 900;

    const depth = Math.floor(Math.log2(heap.length));

    const height = Math.max(260, (depth + 1) * 85 + 35);

    heapSvg.setAttribute(
        "viewBox",
        "0 0 " + width + " " + height
    );

    const ns = "http://www.w3.org/2000/svg";

    let positions = [];

    // Calculate node positions

    for (let i = 0; i < heap.length; i++) {

        let level = Math.floor(Math.log2(i + 1));

        let firstIndex = Math.pow(2, level) - 1;

        let positionInLevel = i - firstIndex;

        let nodesInLevel = Math.pow(2, level);

        let x = ((positionInLevel + 0.5) / nodesInLevel) * width;

        let y = 40 + level * 85;

        positions.push({ x: x, y: y });
    }

    // Draw connections first

    for (let i = 1; i < heap.length; i++) {

        let parent = Math.floor((i - 1) / 2);

        const line = document.createElementNS(ns, "line");

        line.setAttribute("x1", positions[parent].x);
        line.setAttribute("y1", positions[parent].y);

        line.setAttribute("x2", positions[i].x);
        line.setAttribute("y2", positions[i].y);

        line.setAttribute("class", "tree-edge");

        heapSvg.appendChild(line);
    }

    // Draw nodes and values

    for (let i = 0; i < heap.length; i++) {

        let position = positions[i];

        const group = document.createElementNS(ns, "g");

        const circle = document.createElementNS(ns, "circle");

        circle.setAttribute("cx", position.x);
        circle.setAttribute("cy", position.y);
        circle.setAttribute("r", "25");

        let nodeClass = "tree-node normal";

        if (i === 0) {
            nodeClass = "tree-node root";
        }

        if (changedIndexes.includes(i)) {
            nodeClass = "tree-node changed";
        }

        if (i === 0 && changedIndexes.includes(i)) {
            nodeClass = "tree-node root";
        }

        circle.setAttribute("class", nodeClass);

        const valueText = document.createElementNS(ns, "text");

        valueText.setAttribute("x", position.x);
        valueText.setAttribute("y", position.y);
        valueText.setAttribute("class", "tree-value");

        valueText.textContent = heap[i];

        const indexText = document.createElementNS(ns, "text");

        indexText.setAttribute("x", position.x);
        indexText.setAttribute("y", position.y + 43);
        indexText.setAttribute("class", "tree-index");

        indexText.textContent = "INDEX " + i;

        group.appendChild(circle);
        group.appendChild(valueText);
        group.appendChild(indexText);

        heapSvg.appendChild(group);
    }
}


// ==========================================
// 20. DRAW ARRAY REPRESENTATION
// ==========================================

function renderArray() {

    arrayContainer.innerHTML = "";

    if (heap.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";

        message.textContent = "Your heap is empty.";

        arrayContainer.appendChild(message);

        return;
    }

    heap.forEach(function (value, index) {

        const cell = document.createElement("div");

        cell.className = "array-cell";

        if (changedIndexes.includes(index)) {
            cell.classList.add("changed");
        }

        const number = document.createElement("strong");

        number.textContent = value;

        const position = document.createElement("span");

        position.textContent = "INDEX " + index;

        cell.appendChild(number);
        cell.appendChild(position);

        arrayContainer.appendChild(cell);

    });
}


// ==========================================
// 21. RENDER EVERYTHING
// ==========================================

function renderHeap() {

    updateStats();

    renderTree();

    renderArray();
}


// ==========================================
// 22. BUTTON EVENTS
// ==========================================

insertBtn.addEventListener("click", insertValue);

peekBtn.addEventListener("click", peekRoot);

extractBtn.addEventListener("click", extractRoot);

deleteBtn.addEventListener("click", deleteValue);

buildBtn.addEventListener("click", buildHeap);

sampleBtn.addEventListener("click", loadSample);

clearBtn.addEventListener("click", clearHeap);

heapType.addEventListener("change", changeHeapType);


// ==========================================
// 23. ENTER KEY SUPPORT
// ==========================================

insertInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        insertValue();
    }

});

deleteInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        deleteValue();
    }

});

arrayInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        buildHeap();
    }

});


// ==========================================
// 24. QUIZ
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
                "CORRECT! The smallest element is always at the root of a Min Heap.";

        } else {

            option.classList.add("wrong");

            quizFeedback.textContent =
                "NOT QUITE. In a Min Heap, the smallest value is at the root.";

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
// 25. INITIAL PAGE LOAD
// ==========================================

renderHeap();

showMessage(
    "READY TO EXPLORE",
    "Choose Min Heap or Max Heap. Insert values or build a heap from your own array."
);

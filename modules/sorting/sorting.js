
/* =====================================================
   ALGOVISTA - SORTING LAB
   Bubble | Selection | Insertion
   Merge | Quick | Bucket
===================================================== */


/* =====================================================
   1. HTML ELEMENTS
===================================================== */

const algorithmCards = document.querySelectorAll(".algorithm-card");

const arrayInput = document.getElementById("array-input");
const applyArrayBtn = document.getElementById("apply-array-btn");
const newArrayBtn = document.getElementById("new-array-btn");
const arrayError = document.getElementById("array-error");
const arrayCount = document.getElementById("array-count");

const barsContainer = document.getElementById("bars-container");
const barIndexContainer = document.getElementById("bar-index-container");

const algorithmName = document.getElementById("algorithm-name");
const sortStatus = document.getElementById("sort-status");
const arrayLabel = document.getElementById("array-label");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const stepBtn = document.getElementById("step-btn");
const resetBtn = document.getElementById("reset-btn");

const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speed-value");

const comparisonsDisplay = document.getElementById("comparisons");
const swapsDisplay = document.getElementById("swaps");
const arraySizeDisplay = document.getElementById("array-size");
const stepCountDisplay = document.getElementById("step-count");
const stepProgress = document.getElementById("step-progress");

const stepInfo = document.getElementById("step-info");

const explanationTitle = document.getElementById("explanation-title");
const algorithmDescription = document.getElementById("algorithm-description");
const keyIdea = document.getElementById("key-idea");
const pseudocode = document.getElementById("pseudocode");

const visualizerDisplay = document.querySelector(".visualizer-display");


/* =====================================================
   2. ALGORITHM INFORMATION
===================================================== */

const algorithmDetails = {

    bubble: {
        name: "Bubble Sort",
        description:
            "Bubble Sort compares neighbouring elements. If they are in the wrong order, it swaps them. This continues until the array is sorted.",
        idea:
            "The largest unsorted element moves towards the end during each pass.",
        pseudocode:
`for i = 0 to n-1:

    for j = 0 to n-i-2:

        compare arr[j] and arr[j+1]

        if arr[j] > arr[j+1]:
            swap them

    mark the last element sorted`,
        time: "O(n²)"
    },

    selection: {
        name: "Selection Sort",
        description:
            "Selection Sort finds the smallest element in the unsorted section and places it at the beginning of that section.",
        idea:
            "Find the minimum element and put it in its correct position.",
        pseudocode:
`for i = 0 to n-1:

    minIndex = i

    for j = i+1 to n-1:

        if arr[j] < arr[minIndex]:
            minIndex = j

    swap arr[i] and arr[minIndex]`,
        time: "O(n²)"
    },

    insertion: {
        name: "Insertion Sort",
        description:
            "Insertion Sort takes one element at a time and inserts it into the correct position in the already sorted section.",
        idea:
            "Build the sorted section one element at a time.",
        pseudocode:
`for i = 1 to n-1:

    key = arr[i]
    j = i-1

    while j >= 0 and arr[j] > key:

        arr[j+1] = arr[j]
        j--

    arr[j+1] = key`,
        time: "O(n²)"
    },

    merge: {
        name: "Merge Sort",
        description:
            "Merge Sort divides the array into smaller parts, sorts those parts, and merges them back together in sorted order.",
        idea:
            "Divide the array, sort smaller parts, and merge them.",
        pseudocode:
`mergeSort(arr):

    divide array into two halves

    mergeSort(left)
    mergeSort(right)

    merge both sorted halves`,
        time: "O(n log n)"
    },

    quick: {
        name: "Quick Sort",
        description:
            "Quick Sort chooses a pivot element. Smaller values are moved to its left and larger values to its right. Both sections are then sorted.",
        idea:
            "Choose a pivot and arrange the array around it.",
        pseudocode:
`quickSort(arr, low, high):

    choose a pivot

    place smaller elements on its left
    place larger elements on its right

    quickSort(left section)
    quickSort(right section)`,
        time: "O(n log n) average"
    },

    bucket: {
        name: "Bucket Sort",
        description:
            "Bucket Sort distributes values into different buckets. Each bucket is sorted individually, and the buckets are combined.",
        idea:
            "Distribute values, sort each bucket, and combine them.",
        pseudocode:
`create empty buckets

for every element:
    place it in a bucket

sort every bucket

combine all buckets`,
        time: "O(n + k) average"
    }

};


/* =====================================================
   3. MAIN VARIABLES
===================================================== */

let originalArray = [45, 12, 89, 23, 5, 67, 34];

let selectedAlgorithm = "bubble";

let frames = [];

let currentFrame = 0;

let isPlaying = false;

let timer = null;

let comparisons = 0;

let movements = 0;


/* =====================================================
   4. INITIAL SETUP
===================================================== */

function initialize() {

    if (arrayInput) {
        arrayInput.value = originalArray.join(", ");
    }

    updateAlgorithmInfo();

    renderArray(originalArray);

    updateStats();

    updateButtons();

    updateSpeedLabel();

    if (sortStatus) {
        sortStatus.textContent = "READY";
    }

    if (stepInfo) {
        stepInfo.textContent =
            "Choose an algorithm and press Start to begin.";
    }

}

initialize();


/* =====================================================
   5. RENDER THE ARRAY BARS
===================================================== */

function renderArray(
    array,
    comparing = [],
    sorted = [],
    pivot = -1
) {

    if (!barsContainer || !barIndexContainer) {
        return;
    }

    barsContainer.innerHTML = "";
    barIndexContainer.innerHTML = "";

    if (array.length === 0) {
        return;
    }

    const minValue = Math.min(...array);
    const maxValue = Math.max(...array);

    const range = maxValue - minValue;

    array.forEach((value, index) => {

        const bar = document.createElement("div");

        bar.classList.add("bar");

        // Calculate a visible bar height in pixels.
        const availableHeight = 220;

        let height;

        if (range === 0) {
            height = 130;
        } else {
            height =
                35 + ((value - minValue) / range) * availableHeight;
        }

        bar.style.height = height + "px";

        if (comparing.includes(index)) {
            bar.classList.add("comparing");
        }

        if (sorted.includes(index)) {
            bar.classList.add("sorted");
        }

        if (pivot === index) {
            bar.classList.add("pivot");
        }

        const valueLabel = document.createElement("span");

        valueLabel.className = "bar-value";

        valueLabel.textContent = value;

        bar.appendChild(valueLabel);

        barsContainer.appendChild(bar);


        // Array index below the bar.
        const indexLabel = document.createElement("span");

        indexLabel.className = "bar-index";

        indexLabel.textContent = index;

        barIndexContainer.appendChild(indexLabel);

    });

    if (arrayLabel) {
        arrayLabel.textContent = "ARRAY VISUALIZATION";
    }

    if (arrayCount) {
        arrayCount.textContent = array.length + " ELEMENTS";
    }

}


/* =====================================================
   6. BUCKET VISUALIZATION
===================================================== */

function renderBuckets(buckets, currentBucket = -1) {

    let stage = document.getElementById("bucket-stage");

    if (!stage && visualizerDisplay) {

        stage = document.createElement("div");

        stage.id = "bucket-stage";

        stage.className = "bucket-stage";

        visualizerDisplay.appendChild(stage);

    }

    if (!stage) {
        return;
    }

    stage.innerHTML = "";

    const heading = document.createElement("div");

    heading.className = "bucket-stage-title";

    heading.innerHTML =
        "<span>BUCKET SORT / DISTRIBUTION</span>" +
        "<span>" + buckets.length + " BUCKETS</span>";

    stage.appendChild(heading);

    const grid = document.createElement("div");

    grid.className = "bucket-grid";

    buckets.forEach((bucket, index) => {

        const column = document.createElement("div");

        column.className = "bucket-column";

        const title = document.createElement("h4");

        title.textContent = "BUCKET " + (index + 1);

        column.appendChild(title);

        const values = document.createElement("div");

        values.className = "bucket-values";

        bucket.forEach(value => {

            const item = document.createElement("span");

            item.className = "bucket-value";

            if (index === currentBucket) {
                item.classList.add("current");
            }

            item.textContent = value;

            values.appendChild(item);

        });

        column.appendChild(values);

        grid.appendChild(column);

    });

    stage.appendChild(grid);

}


function removeBuckets() {

    const stage = document.getElementById("bucket-stage");

    if (stage) {
        stage.remove();
    }

}


/* =====================================================
   7. STATISTICS
===================================================== */

function updateStats() {

    if (comparisonsDisplay) {
        comparisonsDisplay.textContent = comparisons;
    }

    if (swapsDisplay) {
        swapsDisplay.textContent = movements;
    }

    if (arraySizeDisplay) {
        arraySizeDisplay.textContent = originalArray.length;
    }

    if (stepCountDisplay) {
        stepCountDisplay.textContent = currentFrame;
    }

    if (stepProgress) {

        const total = Math.max(0, frames.length - 1);

        stepProgress.textContent =
            currentFrame + " / " + total;

    }

}


/* =====================================================
   8. SAVE ANIMATION FRAMES
===================================================== */

function saveFrame(
    array,
    comparing = [],
    sorted = [],
    pivot = -1,
    message = "",
    bucketData = null,
    currentBucket = -1
) {

    frames.push({

        array: [...array],

        comparing: [...comparing],

        sorted: [...sorted],

        pivot: pivot,

        message: message,

        comparisons: comparisons,

        movements: movements,

        buckets: bucketData
            ? bucketData.map(bucket => [...bucket])
            : null,

        currentBucket: currentBucket

    });

}


/* =====================================================
   9. RESET FRAME DATA
===================================================== */

function prepareSorting() {

    frames = [];

    currentFrame = 0;

    comparisons = 0;

    movements = 0;

    removeBuckets();

    updateStats();

    updateButtons();

}


/* =====================================================
   10. BUBBLE SORT
===================================================== */

function bubbleSort(array) {

    const n = array.length;

    const sorted = [];

    for (let i = 0; i < n - 1; i++) {

        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {

            comparisons++;

            saveFrame(
                array,
                [j, j + 1],
                sorted,
                -1,
                "Comparing " + array[j] + " and " + array[j + 1] + "."
            );

            if (array[j] > array[j + 1]) {

                const temp = array[j];

                array[j] = array[j + 1];

                array[j + 1] = temp;

                movements++;

                swapped = true;

                saveFrame(
                    array,
                    [j, j + 1],
                    sorted,
                    -1,
                    "Swapped " + array[j + 1] + " and " + array[j] + "."
                );

            }

        }

        sorted.unshift(n - 1 - i);

        saveFrame(
            array,
            [],
            sorted,
            -1,
            "Pass " + (i + 1) + " completed. The largest remaining value is now in place."
        );

        if (!swapped) {
            break;
        }

    }

}


/* =====================================================
   11. SELECTION SORT
===================================================== */

function selectionSort(array) {

    const n = array.length;

    const sorted = [];

    for (let i = 0; i < n - 1; i++) {

        let minIndex = i;

        for (let j = i + 1; j < n; j++) {

            comparisons++;

            saveFrame(
                array,
                [minIndex, j],
                sorted,
                -1,
                "Checking whether " + array[j] +
                " is smaller than the current minimum " + array[minIndex] + "."
            );

            if (array[j] < array[minIndex]) {

                minIndex = j;

                saveFrame(
                    array,
                    [minIndex],
                    sorted,
                    -1,
                    "New minimum found: " + array[minIndex] + "."
                );

            }

        }

        if (minIndex !== i) {

            const temp = array[i];

            array[i] = array[minIndex];

            array[minIndex] = temp;

            movements++;

            saveFrame(
                array,
                [i, minIndex],
                sorted,
                -1,
                "Placed " + array[i] + " into its correct position."
            );

        }

        sorted.push(i);

        saveFrame(
            array,
            [],
            sorted,
            -1,
            "Position " + i + " is now sorted."
        );

    }

}


/* =====================================================
   12. INSERTION SORT
===================================================== */

function insertionSort(array) {

    const sorted = [0];

    for (let i = 1; i < array.length; i++) {

        const key = array[i];

        let j = i - 1;

        saveFrame(
            array,
            [i],
            sorted,
            -1,
            "Taking " + key + " as the key to insert."
        );

        while (j >= 0) {

            comparisons++;

            saveFrame(
                array,
                [j, j + 1],
                [],
                -1,
                "Comparing " + array[j] + " with key " + key + "."
            );

            if (array[j] > key) {

                array[j + 1] = array[j];

                movements++;

                saveFrame(
                    array,
                    [j, j + 1],
                    [],
                    -1,
                    "Moving " + array[j] + " one position to the right."
                );

                j--;

            } else {
                break;
            }

        }

        array[j + 1] = key;

        movements++;

        saveFrame(
            array,
            [j + 1],
            [],
            -1,
            "Inserted " + key + " at index " + (j + 1) + "."
        );

        for (let k = 0; k <= i; k++) {
            sorted.push(k);
        }

        saveFrame(
            array,
            [],
            sorted,
            -1,
            "The first " + (i + 1) + " elements are sorted."
        );

    }

}


/* =====================================================
   13. MERGE SORT
===================================================== */

function mergeSort(array, left, right) {

    if (left >= right) {
        return;
    }

    const middle = Math.floor((left + right) / 2);

    saveFrame(
        array,
        [],
        [],
        -1,
        "Dividing the section from index " + left + " to " + right + "."
    );

    mergeSort(array, left, middle);

    mergeSort(array, middle + 1, right);

    merge(array, left, middle, right);

}


function merge(array, left, middle, right) {

    const leftArray = array.slice(left, middle + 1);

    const rightArray = array.slice(middle + 1, right + 1);

    saveFrame(
        array,
        [],
        [],
        -1,
        "Merging two sorted sections."
    );

    let i = 0;

    let j = 0;

    let k = left;

    while (i < leftArray.length && j < rightArray.length) {

        comparisons++;

        saveFrame(
            array,
            [k],
            [],
            -1,
            "Comparing " + leftArray[i] + " and " + rightArray[j] + "."
        );

        if (leftArray[i] <= rightArray[j]) {

            array[k] = leftArray[i];

            i++;

        } else {

            array[k] = rightArray[j];

            j++;

        }

        movements++;

        saveFrame(
            array,
            [k],
            [],
            -1,
            "Placed " + array[k] + " at index " + k + " while merging."
        );

        k++;

    }

    while (i < leftArray.length) {

        array[k] = leftArray[i];

        i++;

        movements++;

        saveFrame(
            array,
            [k],
            [],
            -1,
            "Copying remaining value " + array[k] + " from the left section."
        );

        k++;

    }

    while (j < rightArray.length) {

        array[k] = rightArray[j];

        j++;

        movements++;

        saveFrame(
            array,
            [k],
            [],
            -1,
            "Copying remaining value " + array[k] + " from the right section."
        );

        k++;

    }

    saveFrame(
        array,
        [],
        [],
        -1,
        "The section from index " + left + " to " + right + " is merged."
    );

}


/* =====================================================
   14. QUICK SORT
===================================================== */

function quickSort(array, low, high) {

    if (low < high) {

        const pivotIndex = partition(array, low, high);

        quickSort(array, low, pivotIndex - 1);

        quickSort(array, pivotIndex + 1, high);

    }

}


function partition(array, low, high) {

    const pivot = array[high];

    let i = low - 1;

    saveFrame(
        array,
        [],
        [],
        high,
        "Choosing " + pivot + " as the pivot."
    );

    for (let j = low; j < high; j++) {

        comparisons++;

        saveFrame(
            array,
            [j],
            [],
            high,
            "Comparing " + array[j] + " with pivot " + pivot + "."
        );

        if (array[j] <= pivot) {

            i++;

            if (i !== j) {

                const temp = array[i];

                array[i] = array[j];

                array[j] = temp;

                movements++;

                saveFrame(
                    array,
                    [i, j],
                    [],
                    high,
                    "Moving " + array[i] + " to the left side of the pivot."
                );

            }

        }

    }

    if (i + 1 !== high) {

        const temp = array[i + 1];

        array[i + 1] = array[high];

        array[high] = temp;

        movements++;

    }

    saveFrame(
        array,
        [i + 1],
        [],
        i + 1,
        "Pivot " + pivot + " has reached its correct position."
    );

    return i + 1;

}


/* =====================================================
   15. BUCKET SORT
===================================================== */

function bucketSort(array) {

    const minValue = Math.min(...array);

    const maxValue = Math.max(...array);

    if (minValue === maxValue) {
        return;
    }

    const bucketCount = Math.max(
        2,
        Math.ceil(Math.sqrt(array.length))
    );

    const buckets = [];

    for (let i = 0; i < bucketCount; i++) {
        buckets.push([]);
    }

    saveFrame(
        array,
        [],
        [],
        -1,
        "Created " + bucketCount + " empty buckets.",
        buckets
    );

    // Distribute values into buckets.
    for (let i = 0; i < array.length; i++) {

        const bucketIndex = Math.min(
            bucketCount - 1,
            Math.floor(
                ((array[i] - minValue) / (maxValue - minValue)) *
                bucketCount
            )
        );

        buckets[bucketIndex].push(array[i]);

        saveFrame(
            array,
            [i],
            [],
            -1,
            "Placing " + array[i] + " into bucket " + (bucketIndex + 1) + ".",
            buckets,
            bucketIndex
        );

    }

    // Sort each bucket using insertion sort.
    for (let b = 0; b < buckets.length; b++) {

        const bucket = buckets[b];

        saveFrame(
            array,
            [],
            [],
            -1,
            "Sorting bucket " + (b + 1) + ".",
            buckets,
            b
        );

        for (let i = 1; i < bucket.length; i++) {

            const key = bucket[i];

            let j = i - 1;

            while (j >= 0) {

                comparisons++;

                if (bucket[j] > key) {

                    bucket[j + 1] = bucket[j];

                    movements++;

                    saveFrame(
                        array,
                        [],
                        [],
                        -1,
                        "Moving " + bucket[j + 1] + " inside bucket " + (b + 1) + ".",
                        buckets,
                        b
                    );

                    j--;

                } else {
                    break;
                }

            }

            bucket[j + 1] = key;

            movements++;

            saveFrame(
                array,
                [],
                [],
                -1,
                "Inserted " + key + " into its correct bucket position.",
                buckets,
                b
            );

        }

    }

    // Combine all sorted buckets.
    let index = 0;

    for (let b = 0; b < buckets.length; b++) {

        for (let j = 0; j < buckets[b].length; j++) {

            array[index] = buckets[b][j];

            movements++;

            saveFrame(
                array,
                [index],
                [],
                -1,
                "Combining bucket values. Placed " + array[index] + " at index " + index + ".",
                buckets,
                b
            );

            index++;

        }

    }

    saveFrame(
        array,
        [],
        array.map((value, index) => index),
        -1,
        "All buckets have been combined into one sorted array.",
        buckets
    );

}


/* =====================================================
   16. GENERATE FRAMES FOR SELECTED ALGORITHM
===================================================== */

function generateFrames() {

    prepareSorting();

    const array = [...originalArray];

    saveFrame(
        array,
        [],
        [],
        -1,
        "Ready to begin " + algorithmDetails[selectedAlgorithm].name + "."
    );

    if (selectedAlgorithm === "bubble") {
        bubbleSort(array);
    }

    else if (selectedAlgorithm === "selection") {
        selectionSort(array);
    }

    else if (selectedAlgorithm === "insertion") {
        insertionSort(array);
    }

    else if (selectedAlgorithm === "merge") {
        mergeSort(array, 0, array.length - 1);
    }

    else if (selectedAlgorithm === "quick") {
        quickSort(array, 0, array.length - 1);
    }

    else if (selectedAlgorithm === "bucket") {
        bucketSort(array);
    }

    // Final sorted frame.
    saveFrame(
        array,
        [],
        array.map((value, index) => index),
        -1,
        "Sorting completed! Every element is now in its correct position.",
        selectedAlgorithm === "bucket"
            ? frames[frames.length - 1].buckets
            : null
    );

}


/* =====================================================
   17. DISPLAY A FRAME
===================================================== */

function displayFrame(frame) {

    renderArray(
        frame.array,
        frame.comparing,
        frame.sorted,
        frame.pivot
    );

    if (frame.buckets) {

        renderBuckets(
            frame.buckets,
            frame.currentBucket
        );

    } else {

        removeBuckets();

    }

    comparisons = frame.comparisons;

    movements = frame.movements;

    if (stepInfo) {
        stepInfo.textContent = frame.message;
    }

    updateStats();

}


/* =====================================================
   18. PLAY NEXT FRAME
===================================================== */

function playNextFrame() {

    if (currentFrame >= frames.length - 1) {

        finishSorting();

        return;
    }

    currentFrame++;

    displayFrame(frames[currentFrame]);

    if (currentFrame >= frames.length - 1) {
        finishSorting();
    }

}


/* =====================================================
   19. START OR RESUME
===================================================== */

function startSorting() {

    if (isPlaying) {
        return;
    }

    if (frames.length === 0) {

        generateFrames();

        displayFrame(frames[0]);

    }

    if (currentFrame >= frames.length - 1) {
        return;
    }

    isPlaying = true;

    if (sortStatus) {
        sortStatus.textContent = "SORTING";
    }

    updateButtons();

    playAutomatically();

}


function playAutomatically() {

    if (!isPlaying) {
        return;
    }

    playNextFrame();

    if (isPlaying) {

        timer = setTimeout(
            playAutomatically,
            getAnimationSpeed()
        );

    }

}


/* =====================================================
   20. PAUSE
===================================================== */

function pauseSorting() {

    if (!isPlaying) {
        return;
    }

    stopPlayback();

    if (sortStatus) {
        sortStatus.textContent = "PAUSED";
    }

    if (stepInfo) {
        stepInfo.textContent =
            "Animation paused. Press Start Sorting to resume.";
    }

}


/* =====================================================
   21. STOP PLAYBACK
===================================================== */

function stopPlayback() {

    isPlaying = false;

    clearTimeout(timer);

    timer = null;

    updateButtons();

}


/* =====================================================
   22. STEP BY STEP
===================================================== */

function stepSorting() {

    if (isPlaying) {
        stopPlayback();
    }

    if (frames.length === 0) {

        generateFrames();

        displayFrame(frames[0]);

    }

    if (currentFrame >= frames.length - 1) {
        return;
    }

    if (sortStatus) {
        sortStatus.textContent = "STEP MODE";
    }

    playNextFrame();

}


/* =====================================================
   23. FINISH SORTING
===================================================== */

function finishSorting() {

    stopPlayback();

    if (sortStatus) {
        sortStatus.textContent = "COMPLETED";
    }

    if (stepInfo) {
        stepInfo.textContent =
            "Sorting completed! Your array is now sorted.";
    }

}


/* =====================================================
   24. RESET SORTING
===================================================== */

function resetSorting() {

    stopPlayback();

    prepareSorting();

    renderArray(originalArray);

    if (sortStatus) {
        sortStatus.textContent = "READY";
    }

    if (stepInfo) {
        stepInfo.textContent =
            "Array reset. Press Start Sorting to begin again.";
    }

}


/* =====================================================
   25. UPDATE ALGORITHM INFORMATION
===================================================== */

function updateAlgorithmInfo() {

    const details = algorithmDetails[selectedAlgorithm];

    if (algorithmName) {
        algorithmName.textContent = details.name;
    }

    if (explanationTitle) {
        explanationTitle.textContent = details.name;
    }

    if (algorithmDescription) {
        algorithmDescription.textContent = details.description;
    }

    if (keyIdea) {
        keyIdea.textContent = details.idea;
    }

    if (pseudocode) {
        pseudocode.textContent = details.pseudocode;
    }

}


/* =====================================================
   26. SELECT ALGORITHM
===================================================== */

algorithmCards.forEach(card => {

    card.addEventListener("click", () => {

        const algorithm = card.dataset.algorithm;

        if (!algorithmDetails[algorithm]) {
            return;
        }

        stopPlayback();

        selectedAlgorithm = algorithm;

        algorithmCards.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        card.classList.add("active");

        card.setAttribute("aria-pressed", "true");

        prepareSorting();

        updateAlgorithmInfo();

        renderArray(originalArray);

        if (sortStatus) {
            sortStatus.textContent = "READY";
        }

        if (stepInfo) {
            stepInfo.textContent =
                detailsMessage(algorithm) +
                " Press Start Sorting to watch the animation.";
        }

        document.getElementById("visualizer")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    });

});


function detailsMessage(algorithm) {

    return algorithmDetails[algorithm].name + " selected.";

}


/* =====================================================
   27. CUSTOM ARRAY VALIDATION
===================================================== */

function applyCustomArray() {

    if (!arrayInput) {
        return;
    }

    const input = arrayInput.value.trim();

    if (arrayError) {
        arrayError.textContent = "";
    }

    if (input === "") {

        showArrayError("Please enter some numbers.");

        return;
    }

    const values = input.split(/[,\s]+/);

    if (values.length < 2 || values.length > 30) {

        showArrayError("Enter between 2 and 30 numbers.");

        return;
    }

    const newArray = [];

    for (let i = 0; i < values.length; i++) {

        if (!/^-?\d+$/.test(values[i])) {

            showArrayError("Only whole numbers are allowed.");

            return;
        }

        const number = Number(values[i]);

        if (!Number.isSafeInteger(number)) {

            showArrayError("Please enter valid integer values.");

            return;
        }

        newArray.push(number);

    }

    stopPlayback();

    originalArray = [...newArray];

    prepareSorting();

    renderArray(originalArray);

    if (sortStatus) {
        sortStatus.textContent = "READY";
    }

    if (stepInfo) {
        stepInfo.textContent =
            "Your custom array is ready. Select an algorithm and press Start.";
    }

}


function showArrayError(message) {

    if (arrayError) {
        arrayError.textContent = message;
    }

}


/* =====================================================
   28. GENERATE RANDOM ARRAY
===================================================== */

function generateRandomArray() {

    stopPlayback();

    const size = Math.floor(Math.random() * 8) + 7;

    const newArray = [];

    for (let i = 0; i < size; i++) {

        newArray.push(
            Math.floor(Math.random() * 101) - 30
        );

    }

    originalArray = [...newArray];

    if (arrayInput) {
        arrayInput.value = originalArray.join(", ");
    }

    if (arrayError) {
        arrayError.textContent = "";
    }

    prepareSorting();

    renderArray(originalArray);

    if (sortStatus) {
        sortStatus.textContent = "READY";
    }

    if (stepInfo) {
        stepInfo.textContent =
            "Random array generated. Choose an algorithm to begin.";
    }

}


/* =====================================================
   29. SPEED CONTROL
===================================================== */

function getAnimationSpeed() {

    const speed = Number(speedInput?.value || 50);

    return Math.max(35, 900 - speed * 8);

}


function updateSpeedLabel() {

    if (speedInput && speedValue) {
        speedValue.textContent = speedInput.value;
    }

}


/* =====================================================
   30. BUTTON STATES
===================================================== */

function updateButtons() {

    if (startBtn) {
        startBtn.disabled = isPlaying;
    }

    if (pauseBtn) {
        pauseBtn.disabled = !isPlaying;
    }

}


/* =====================================================
   31. EVENT LISTENERS
===================================================== */

startBtn?.addEventListener("click", startSorting);

pauseBtn?.addEventListener("click", pauseSorting);

stepBtn?.addEventListener("click", stepSorting);

resetBtn?.addEventListener("click", resetSorting);

applyArrayBtn?.addEventListener("click", applyCustomArray);

newArrayBtn?.addEventListener("click", generateRandomArray);

speedInput?.addEventListener("input", updateSpeedLabel);

arrayInput?.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        applyCustomArray();
    }

});


/* =====================================================
   32. BACK TO TOP
===================================================== */

document.querySelector(".back-to-top")?.addEventListener("click", event => {

    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================================
   33. READY
===================================================== */

console.log("AlgoVista Sorting Lab is ready!");

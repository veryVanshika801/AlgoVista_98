
/* ==========================================
   ALGOVISTA - GREEDY ALGORITHMS
========================================== */


// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const algorithmSelect = document.getElementById("algorithm-select");

const inputA = document.getElementById("input-a");
const inputB = document.getElementById("input-b");

const inputALabel = document.getElementById("input-a-label");
const inputBLabel = document.getElementById("input-b-label");

const inputBGroup = document.getElementById("input-b-group");
const inputHint = document.getElementById("input-hint");
const inputError = document.getElementById("input-error");

const generateBtn = document.getElementById("generate-btn");
const sampleBtn = document.getElementById("sample-btn");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const stepBtn = document.getElementById("step-btn");
const resetBtn = document.getElementById("reset-btn");

const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speed-value");

const problemTitle = document.getElementById("problem-title");
const problemCategory = document.getElementById("problem-category");
const problemDescription = document.getElementById("problem-description");

const visualArea = document.getElementById("visual-area");
const visualStatus = document.getElementById("visual-status");

const stepTitle = document.getElementById("step-title");
const stepDescription = document.getElementById("step-description");

const stepCount = document.getElementById("step-count");
const totalSteps = document.getElementById("total-steps");
const progressFill = document.getElementById("progress-fill");

const finalResult = document.getElementById("final-result");
const resultLabel = document.getElementById("result-label");

const selectedCount = document.getElementById("selected-count");
const rejectedCount = document.getElementById("rejected-count");

const timeComplexity = document.getElementById("time-complexity");

const pseudocode = document.getElementById("pseudocode");


// ==========================================
// 2. ALGORITHM INFORMATION
// ==========================================

const algorithmInfo = {

    activity: {
        title: "ACTIVITY SELECTION",
        category: "01 / SCHEDULING",
        description: "Select the maximum number of activities that do not overlap.",
        labelA: "ACTIVITIES (start,end)",
        labelB: "",
        hint: "Enter one activity per line. Example: 1,3",
        sampleA: "1,3\n2,5\n4,6\n6,8\n5,9\n8,10",
        sampleB: "",
        complexity: "O(n log n)",
        code:
`1. Sort activities by finish time
2. Select the first activity
3. Set its finish time as the limit
4. Check each remaining activity
5. If its start >= the last finish:
       Select the activity
       Update the finish time
6. Return selected activities`
    },

    fractional: {
        title: "FRACTIONAL KNAPSACK",
        category: "02 / OPTIMIZATION",
        description: "Maximize the total value by selecting whole or fractional parts of items.",
        labelA: "ITEMS (weight,value)",
        labelB: "CAPACITY",
        hint: "Enter one item per line. Example: 10,60. Enter a positive capacity.",
        sampleA: "10,60\n20,100\n30,120",
        sampleB: "50",
        complexity: "O(n log n)",
        code:
`1. Calculate value / weight for each item
2. Sort items by ratio, highest first
3. Start with an empty bag
4. For each item:
       If the whole item fits:
           Take the whole item
       Otherwise:
           Take the remaining fraction
5. Stop when the bag is full
6. Return the total value`
    },

    jobs: {
        title: "JOB SEQUENCING",
        category: "03 / SCHEDULING",
        description: "Schedule jobs with deadlines to maximize total profit.",
        labelA: "JOBS (ID,deadline,profit)",
        labelB: "",
        hint: "Enter one job per line. Example: J1,2,100",
        sampleA: "J1,2,100\nJ2,1,19\nJ3,2,27\nJ4,1,25\nJ5,3,15",
        sampleB: "",
        complexity: "O(n²)",
        code:
`1. Sort jobs by profit, highest first
2. Create empty time slots
3. For each job:
       Find the latest free slot
       before its deadline
4. If a slot exists:
       Assign the job to it
5. Return the scheduled jobs`
    },

    coins: {
        title: "MINIMUM COINS",
        category: "04 / CHANGE MAKING",
        description: "Choose the largest available coin denomination first to make the target amount.",
        labelA: "COIN DENOMINATIONS",
        labelB: "TARGET AMOUNT",
        hint: "Enter positive coin values separated by commas. Example: 1,2,5,10",
        sampleA: "1,2,5,10",
        sampleB: "28",
        complexity: "O(n log n)",
        code:
`1. Sort denominations, largest first
2. Set remaining amount to target
3. For each denomination:
       Take as many coins as possible
       Reduce the remaining amount
4. If remaining amount is zero:
       Return the selected coins
5. Otherwise:
       Report that no solution was found`
    },

    platforms: {
        title: "MINIMUM PLATFORMS",
        category: "05 / INTERVALS",
        description: "Find the minimum number of platforms needed so that no arriving train has to wait.",
        labelA: "ARRIVAL TIMES",
        labelB: "DEPARTURE TIMES",
        hint: "Enter comma-separated times in HHMM format. Example: 900,940,950",
        sampleA: "900,940,950,1100,1500,1800",
        sampleB: "910,1200,1120,1130,1900,2000",
        complexity: "O(n log n)",
        code:
`1. Sort arrival times
2. Sort departure times
3. Compare the next arrival and departure
4. If a train arrives first:
       Increase active platforms
5. Otherwise:
       Free one platform
6. Track the maximum platforms in use`
    }

};


// ==========================================
// 3. VISUALIZATION VARIABLES
// ==========================================

let steps = [];

let currentStep = 0;

let timer = null;

let resultValue = 0;

let resultText = "";

let selectedTotal = 0;

let rejectedTotal = 0;


// ==========================================
// 4. UPDATE INPUT INFORMATION
// ==========================================

function updateAlgorithmInfo() {

    stopAnimation();

    let selected = algorithmSelect.value;

    let info = algorithmInfo[selected];

    problemTitle.textContent = info.title;

    problemCategory.textContent = info.category;

    problemDescription.textContent = info.description;

    inputALabel.textContent = info.labelA;

    inputBLabel.textContent = info.labelB;

    inputBGroup.style.display =
        info.labelB === "" ? "none" : "flex";

    inputHint.textContent = info.hint;

    timeComplexity.textContent = info.complexity;

    pseudocode.textContent = info.code;

    inputA.value = info.sampleA;

    inputB.value = info.sampleB;

    resetVisualization();

}


// ==========================================
// 5. SAVE A STEP
// ==========================================

function saveStep(items, title, description, extra) {

    steps.push({

        items: items.map(function(item) {

            return { ...item };

        }),

        title: title,

        description: description,

        extra: extra || ""

    });

}


// ==========================================
// 6. PARSE INPUT LINES
// ==========================================

function parseLines(value, expectedColumns) {

    let lines = value.trim().split(/\n/);

    if (
        lines.length === 0 ||
        lines.some(line => line.trim() === "")
    ) {
        return null;
    }

    let output = [];

    for (let line of lines) {

        let parts = line.split(",").map(part => part.trim());

        if (parts.length !== expectedColumns) {
            return null;
        }

        output.push(parts);

    }

    return output;

}


// ==========================================
// 7. PARSE NUMBER LIST
// ==========================================

function parseNumberList(value) {

    if (value.trim() === "") {
        return null;
    }

    let parts = value.split(",");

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
// 8. ACTIVITY SELECTION
// ==========================================

function buildActivitySelection() {

    let data = parseLines(inputA.value, 2);

    if (!data || data.length === 0 || data.length > 15) {
        throw new Error("Enter between 1 and 15 activities using start,end format.");
    }

    let activities = [];

    data.forEach(function(item, index) {

        let start = Number(item[0]);

        let end = Number(item[1]);

        if (
            !/^\d+$/.test(item[0]) ||
            !/^\d+$/.test(item[1]) ||
            end <= start
        ) {
            throw new Error("Every activity needs valid times, with end greater than start.");
        }

        activities.push({

            id: "A" + (index + 1),

            start: start,

            end: end,

            status: "pending"

        });

    });

    activities.sort(function(a, b) {

        return a.end - b.end;

    });

    let selected = [];

    saveStep(
        activities,
        "SORT BY FINISH TIME",
        "Sort the activities in increasing order of finishing time."
    );

    let lastFinish = -Infinity;

    for (let i = 0; i < activities.length; i++) {

        let activity = activities[i];

        if (activity.start >= lastFinish) {

            activity.status = "selected";

            selected.push(activity.id);

            lastFinish = activity.end;

            saveStep(
                activities,
                "SELECT " + activity.id,
                activity.id + " starts at " + activity.start +
                " and finishes at " + activity.end +
                ". It does not overlap the previous selected activity."
            );

        } else {

            activity.status = "rejected";

            saveStep(
                activities,
                "REJECT " + activity.id,
                activity.id + " starts before the previous selected activity finishes."
            );

        }

    }

    selectedTotal = selected.length;

    rejectedTotal = activities.length - selected.length;

    resultValue = selected.length;

    resultText =
        "Maximum number of non-overlapping activities: " +
        selected.length;

}


// ==========================================
// 9. FRACTIONAL KNAPSACK
// ==========================================

function buildFractionalKnapsack() {

    let data = parseLines(inputA.value, 2);

    let capacityText = inputB.value.trim();

    if (
        !data ||
        data.length === 0 ||
        data.length > 12 ||
        !/^\d+(\.\d+)?$/.test(capacityText)
    ) {
        throw new Error("Enter valid weight,value pairs and a positive capacity.");
    }

    let capacity = Number(capacityText);

    if (!Number.isFinite(capacity) || capacity <= 0) {
        throw new Error("Capacity must be greater than zero.");
    }

    let items = [];

    data.forEach(function(item, index) {

        let weight = Number(item[0]);

        let value = Number(item[1]);

        if (
            !/^\d+(\.\d+)?$/.test(item[0]) ||
            !/^\d+(\.\d+)?$/.test(item[1]) ||
            !Number.isFinite(weight) ||
            !Number.isFinite(value) ||
            weight <= 0 ||
            value < 0
        ) {
            throw new Error("Weights must be positive and values must be non-negative.");
        }

        items.push({

            id: "I" + (index + 1),

            weight: weight,

            value: value,

            ratio: value / weight,

            fraction: 0,

            status: "pending"

        });

    });

    items.sort(function(a, b) {

        return b.ratio - a.ratio;

    });

    saveStep(
        items,
        "SORT BY VALUE / WEIGHT",
        "Calculate each item's value-to-weight ratio and sort from highest to lowest."
    );

    let remaining = capacity;

    let totalValue = 0;

    let selected = 0;

    let rejected = 0;

    for (let item of items) {

        if (remaining <= 0) {

            item.status = "rejected";

            rejected++;

            saveStep(
                items,
                "SKIP " + item.id,
                "The bag is already full. No more weight can be added."
            );

            continue;

        }

        if (item.weight <= remaining) {

            item.fraction = 1;

            item.status = "selected";

            remaining -= item.weight;

            totalValue += item.value;

            selected++;

            saveStep(
                items,
                "TAKE " + item.id,
                "Take the whole item. It adds weight " +
                item.weight + " and value " + item.value + "."
            );

        } else {

            let fraction = remaining / item.weight;

            item.fraction = fraction;

            item.status = "selected";

            let addedValue = item.value * fraction;

            totalValue += addedValue;

            selected++;

            remaining = 0;

            saveStep(
                items,
                "TAKE PART OF " + item.id,
                "Only " + (fraction * 100).toFixed(1) +
                "% fits. Its added value is " +
                addedValue.toFixed(2) + "."
            );

        }

    }

    selectedTotal = selected;

    rejectedTotal = rejected;

    resultValue = totalValue.toFixed(2);

    resultText =
        "Maximum value in the knapsack: " + resultValue;

}


// ==========================================
// 10. JOB SEQUENCING
// ==========================================

function buildJobSequencing() {

    let data = parseLines(inputA.value, 3);

    if (!data || data.length === 0 || data.length > 10) {
        throw new Error("Enter between 1 and 10 jobs using ID,deadline,profit format.");
    }

    let jobs = [];

    let names = [];

    data.forEach(function(item, index) {

        let id = item[0];

        let deadline = Number(item[1]);

        let profit = Number(item[2]);

        if (
            id === "" ||
            !/^\d+$/.test(item[1]) ||
            !/^\d+$/.test(item[2]) ||
            deadline < 1 ||
            profit < 0 ||
            names.includes(id)
        ) {
            throw new Error("Enter unique job IDs, positive deadlines and non-negative profits.");
        }

        names.push(id);

        jobs.push({

            id: id,

            deadline: deadline,

            profit: profit,

            status: "pending",

            slot: null

        });

    });

    jobs.sort(function(a, b) {

        return b.profit - a.profit;

    });

    saveStep(
        jobs,
        "SORT BY PROFIT",
        "Sort jobs from highest profit to lowest profit."
    );

    let maxDeadline = Math.min(
        10,
        Math.max(...jobs.map(job => job.deadline))
    );

    let slots = Array(maxDeadline).fill(null);

    let totalProfit = 0;

    let selected = 0;

    for (let job of jobs) {

        let placed = false;

        for (let slot = Math.min(job.deadline, maxDeadline) - 1; slot >= 0; slot--) {

            if (slots[slot] === null) {

                slots[slot] = job.id;

                job.status = "selected";

                job.slot = slot + 1;

                totalProfit += job.profit;

                selected++;

                placed = true;

                saveStep(
                    jobs,
                    "SCHEDULE " + job.id,
                    "Place " + job.id + " in slot " +
                    (slot + 1) + ", the latest free slot before its deadline."
                );

                break;

            }

        }

        if (!placed) {

            job.status = "rejected";

            saveStep(
                jobs,
                "REJECT " + job.id,
                "No free slot is available before this job's deadline."
            );

        }

    }

    selectedTotal = selected;

    rejectedTotal = jobs.length - selected;

    resultValue = totalProfit;

    resultText =
        "Maximum profit from scheduled jobs: " + totalProfit;

}


// ==========================================
// 11. MINIMUM COINS
// ==========================================

function buildMinimumCoins() {

    let coins = parseNumberList(inputA.value);

    let amountText = inputB.value.trim();

    if (
        !coins ||
        coins.length === 0 ||
        coins.length > 15 ||
        !/^\d+$/.test(amountText)
    ) {
        throw new Error("Enter positive coin denominations and a valid target amount.");
    }

    let amount = Number(amountText);

    if (!Number.isSafeInteger(amount) || amount > 100000) {
        throw new Error("Target amount must be between 0 and 100000.");
    }

    if (coins.some(coin => coin <= 0)) {
        throw new Error("Coin denominations must be greater than zero.");
    }

    coins = [...new Set(coins)].sort(function(a, b) {

        return b - a;

    });

    let items = coins.map(function(coin, index) {

        return {

            id: "C" + (index + 1),

            value: coin,

            count: 0,

            status: "pending"

        };

    });

    saveStep(
        items,
        "SORT COINS",
        "Arrange denominations from largest to smallest."
    );

    let remaining = amount;

    let totalCoins = 0;

    let selected = 0;

    for (let item of items) {

        let count = Math.floor(remaining / item.value);

        item.count = count;

        if (count > 0) {

            item.status = "selected";

            remaining -= count * item.value;

            totalCoins += count;

            selected += count;

            saveStep(
                items,
                "SELECT " + item.value,
                "Choose " + count + " coin(s) of value " +
                item.value + ". Remaining amount: " + remaining + "."
            );

        } else {

            item.status = "rejected";

            saveStep(
                items,
                "SKIP " + item.value,
                "This denomination is too large for the remaining amount."
            );

        }

    }

    if (remaining > 0) {

        resultValue = "NO SOLUTION";

        resultText =
            "The greedy approach could not make the exact target. " +
            "Remaining amount: " + remaining + ".";

        rejectedTotal = items.filter(
            item => item.status === "rejected"
        ).length;

    } else {

        resultValue = totalCoins;

        resultText =
            "Number of coins used: " + totalCoins + ".";

        rejectedTotal = items.filter(
            item => item.status === "rejected"
        ).length;

    }

    selectedTotal = selected;

}


// ==========================================
// 12. MINIMUM PLATFORMS
// ==========================================

function buildMinimumPlatforms() {

    let arrivals = parseNumberList(inputA.value);

    let departures = parseNumberList(inputB.value);

    if (
        !arrivals ||
        !departures ||
        arrivals.length === 0 ||
        arrivals.length !== departures.length ||
        arrivals.length > 15
    ) {
        throw new Error("Enter equal numbers of arrival and departure times, with up to 15 trains.");
    }

    function validTime(time) {

        let hours = Math.floor(time / 100);

        let minutes = time % 100;

        return hours >= 0 && hours <= 23 &&
               minutes >= 0 && minutes <= 59;

    }

    for (let i = 0; i < arrivals.length; i++) {

        if (
            !validTime(arrivals[i]) ||
            !validTime(departures[i]) ||
            arrivals[i] > departures[i]
        ) {
            throw new Error("Enter valid HHMM times. Each departure must be after its arrival.");
        }

    }

    let sortedArrivals = [...arrivals].sort((a, b) => a - b);

    let sortedDepartures = [...departures].sort((a, b) => a - b);

    let items = [];

    sortedArrivals.forEach(function(time, index) {

        items.push({

            id: "T" + (index + 1),

            value: time,

            status: "pending",

            kind: "ARRIVAL"

        });

    });

    saveStep(
        items,
        "SORT ARRIVAL AND DEPARTURE TIMES",
        "Sort both lists in ascending order to process train events chronologically."
    );

    let i = 0;

    let j = 0;

    let current = 0;

    let maximum = 0;

    let eventList = [];

    while (i < sortedArrivals.length) {

        if (
            j >= sortedDepartures.length ||
            sortedArrivals[i] <= sortedDepartures[j]
        ) {

            current++;

            maximum = Math.max(maximum, current);

            eventList.push({

                id: "ARRIVAL " + (i + 1),

                value: sortedArrivals[i],

                status: "current",

                kind: "ARRIVAL"

            });

            saveStep(
                eventList,
                "TRAIN ARRIVES",
                "A train arrives at " + formatTime(sortedArrivals[i]) +
                ". A platform is needed. Active platforms: " + current + "."
            );

            i++;

        } else {

            current--;

            eventList.push({

                id: "DEPARTURE " + (j + 1),

                value: sortedDepartures[j],

                status: "rejected",

                kind: "DEPARTURE"

            });

            saveStep(
                eventList,
                "TRAIN DEPARTS",
                "A train departs at " + formatTime(sortedDepartures[j]) +
                ". One platform becomes free. Active platforms: " + current + "."
            );

            j++;

        }

    }

    selectedTotal = maximum;

    rejectedTotal = 0;

    resultValue = maximum;

    resultText =
        "Minimum platforms required: " + maximum;

}


// ==========================================
// 13. FORMAT TIME
// ==========================================

function formatTime(time) {

    let hours = Math.floor(time / 100);

    let minutes = time % 100;

    return String(hours).padStart(2, "0") +
        ":" + String(minutes).padStart(2, "0");

}


// ==========================================
// 14. GENERATE VISUALIZATION
// ==========================================

function generateVisualization() {

    stopAnimation();

    inputError.textContent = "";

    steps = [];

    currentStep = 0;

    resultValue = 0;

    resultText = "";

    selectedTotal = 0;

    rejectedTotal = 0;

    try {

        let selected = algorithmSelect.value;

        if (selected === "activity") {
            buildActivitySelection();
        }

        else if (selected === "fractional") {
            buildFractionalKnapsack();
        }

        else if (selected === "jobs") {
            buildJobSequencing();
        }

        else if (selected === "coins") {
            buildMinimumCoins();
        }

        else if (selected === "platforms") {
            buildMinimumPlatforms();
        }

        if (steps.length === 0) {
            throw new Error("No visualization steps were generated.");
        }

        startBtn.disabled = false;

        stepBtn.disabled = false;

        pauseBtn.disabled = true;

        totalSteps.textContent = steps.length;

        visualStatus.textContent = "VISUALIZATION READY";

        showStep(0);

    } catch (error) {

        inputError.textContent = error.message;

        resetVisualization();

    }

}


// ==========================================
// 15. CREATE VISUAL ITEM
// ==========================================

function createVisualItem(item) {

    let card = document.createElement("div");

    card.className = "visual-item " + item.status;

    let name = document.createElement("span");

    name.className = "item-name";

    name.textContent = item.id;

    let value = document.createElement("strong");

    let details = document.createElement("small");

    if (item.start !== undefined) {

        value.textContent = item.start + " → " + item.end;

        details.textContent = item.status.toUpperCase();

    }

    else if (item.weight !== undefined) {

        value.textContent = item.value;

        details.textContent =
            "W: " + item.weight +
            " | R: " + item.ratio.toFixed(2);

        if (item.fraction > 0) {

            let bar = document.createElement("div");

            bar.className = "fraction-bar";

            let fill = document.createElement("div");

            fill.className = "fraction-fill";

            fill.style.width = (item.fraction * 100) + "%";

            bar.appendChild(fill);

            card.appendChild(name);

            card.appendChild(value);

            card.appendChild(details);

            card.appendChild(bar);

            return card;

        }

    }

    else if (item.profit !== undefined) {

        value.textContent = item.profit;

        details.textContent =
            "DEADLINE: " + item.deadline +
            (item.slot ? " | SLOT: " + item.slot : "");

    }

    else if (item.count !== undefined) {

        value.textContent = item.value;

        details.textContent = "COUNT: " + item.count;

    }

    else if (item.kind !== undefined) {

        value.textContent = item.kind;

        details.textContent = formatTime(item.value);

    }

    else {

        value.textContent = item.value;

        details.textContent = item.status.toUpperCase();

    }

    card.appendChild(name);

    card.appendChild(value);

    card.appendChild(details);

    return card;

}


// ==========================================
// 16. RENDER VISUALIZATION
// ==========================================

function renderVisualization(step) {

    visualArea.innerHTML = "";

    if (step.items.length === 0) {

        let empty = document.createElement("p");

        empty.textContent = "NO ITEMS TO DISPLAY.";

        visualArea.appendChild(empty);

        return;

    }

    step.items.forEach(function(item) {

        visualArea.appendChild(createVisualItem(item));

    });

}


// ==========================================
// 17. SHOW CURRENT STEP
// ==========================================

function showStep(index) {

    if (index < 0 || index >= steps.length) {
        return;
    }

    currentStep = index;

    let step = steps[index];

    renderVisualization(step);

    stepTitle.textContent = step.title;

    stepDescription.textContent = step.description;

    stepCount.textContent =
        String(index + 1).padStart(2, "0");

    totalSteps.textContent = steps.length;

    progressFill.style.width =
        ((index + 1) / steps.length * 100) + "%";

    visualStatus.textContent =
        "STEP " + (index + 1) + " / " + steps.length;

    selectedCount.textContent = selectedTotal;

    rejectedCount.textContent = rejectedTotal;

    if (index === steps.length - 1) {

        finalResult.textContent = resultValue;

        resultLabel.textContent = resultText;

        visualStatus.textContent = "CALCULATION COMPLETE";

        startBtn.disabled = true;

        pauseBtn.disabled = true;

        stepBtn.disabled = true;

    } else {

        finalResult.textContent = "—";

        resultLabel.textContent = "Waiting for completion";

        startBtn.disabled = false;

        stepBtn.disabled = false;

    }

}


// ==========================================
// 18. NEXT STEP
// ==========================================

function nextStep() {

    if (currentStep < steps.length - 1) {

        showStep(currentStep + 1);

    } else {

        stopAnimation();

    }

}


// ==========================================
// 19. AUTOMATIC PLAYBACK
// ==========================================

function getSpeedDelay() {

    let speed = Number(speedInput.value);

    return 1600 - (speed * 250);

}

function startAnimation() {

    if (steps.length === 0) {
        return;
    }

    if (currentStep >= steps.length - 1) {
        showStep(0);
    }

    stopAnimation();

    startBtn.disabled = true;

    pauseBtn.disabled = false;

    stepBtn.disabled = true;

    timer = setInterval(function() {

        if (currentStep < steps.length - 1) {

            nextStep();

        } else {

            stopAnimation();

        }

    }, getSpeedDelay());

}


function stopAnimation() {

    if (timer !== null) {

        clearInterval(timer);

        timer = null;

    }

    if (pauseBtn) {
        pauseBtn.disabled = true;
    }

    if (startBtn && steps.length > 0 && currentStep < steps.length - 1) {
        startBtn.disabled = false;
    }

    if (stepBtn && steps.length > 0 && currentStep < steps.length - 1) {
        stepBtn.disabled = false;
    }

}


// ==========================================
// 20. RESET VISUALIZATION
// ==========================================

function resetVisualization() {

    stopAnimation();

    steps = [];

    currentStep = 0;

    visualArea.innerHTML = "";

    let placeholder = document.createElement("p");

    placeholder.className = "visual-placeholder";

    placeholder.textContent =
        "GENERATE A VISUALIZATION TO BEGIN.";

    visualArea.appendChild(placeholder);

    visualStatus.textContent = "WAITING FOR INPUT";

    stepTitle.textContent = "WAITING FOR INPUT";

    stepDescription.textContent =
        "Your step-by-step explanation will appear here.";

    stepCount.textContent = "00";

    totalSteps.textContent = "00";

    progressFill.style.width = "0%";

    finalResult.textContent = "—";

    resultLabel.textContent = "Waiting for completion";

    selectedCount.textContent = "0";

    rejectedCount.textContent = "0";

    startBtn.disabled = true;

    pauseBtn.disabled = true;

    stepBtn.disabled = true;

}


// ==========================================
// 21. RESTORE SAMPLE DATA
// ==========================================

function restoreSample() {

    let info = algorithmInfo[algorithmSelect.value];

    inputA.value = info.sampleA;

    inputB.value = info.sampleB;

    inputError.textContent = "";

    generateVisualization();

}


// ==========================================
// 22. QUIZ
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
                "CORRECT! A greedy algorithm makes the best available local choice.";

        } else {

            option.classList.add("wrong");

            quizFeedback.textContent =
                "NOT QUITE. Think about the best available choice at each step.";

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
// 23. EVENT LISTENERS
// ==========================================

algorithmSelect.addEventListener("change", updateAlgorithmInfo);

generateBtn.addEventListener("click", generateVisualization);

sampleBtn.addEventListener("click", restoreSample);

startBtn.addEventListener("click", startAnimation);

pauseBtn.addEventListener("click", stopAnimation);

stepBtn.addEventListener("click", function() {

    stopAnimation();

    nextStep();

});

resetBtn.addEventListener("click", function() {

    stopAnimation();

    if (steps.length > 0) {

        showStep(0);

    } else {

        resetVisualization();

    }

});

speedInput.addEventListener("input", function() {

    speedValue.textContent = speedInput.value;

    if (timer !== null) {

        startAnimation();

    }

});


// ==========================================
// 24. FOOTER YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// 25. INITIAL PAGE LOAD
// ==========================================

updateAlgorithmInfo();

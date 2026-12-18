// ==========================================
// ALGOVISTA - COMPLEXITY EXPLORER
// ==========================================


// ==========================================
// 1. COMPLEXITY REFERENCE DATA
// ==========================================

const complexities = [
    {
        name: "O(1)",
        title: "CONSTANT",
        description: "The number of operations stays approximately the same regardless of how large the input becomes.",
        analogy: "Picking the first item from a box. It takes one direct action whether the box contains 10 or 1,000 items.",
        usage: "Array access using an index, accessing a variable, and inserting into a stack.",
        code: `public int getFirst(int[] arr) {
    return arr[0];
}`,
        time: "O(1)",
        space: "O(1)",
        efficiency: "Very efficient",
        rank: 1
    },
    {
        name: "O(log n)",
        title: "LOGARITHMIC",
        description: "The input is repeatedly divided into smaller parts. The number of steps grows slowly as the input increases.",
        analogy: "Finding a word in a dictionary by repeatedly opening near the middle and eliminating half the remaining pages.",
        usage: "Binary Search and operations on balanced Binary Search Trees.",
        code: `public int binarySearch(int[] arr, int target) {
    int low = 0;
    int high = arr.length - 1;

    while (low <= high) {
        int mid = (low + high) / 2;

        if (arr[mid] == target) {
            return mid;
        }

        if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}`,
        time: "O(log n)",
        space: "O(1)",
        efficiency: "Highly efficient",
        rank: 2
    },
    {
        name: "O(n)",
        title: "LINEAR",
        description: "The number of operations increases directly with the input size. Doubling the input roughly doubles the work.",
        analogy: "Checking every student in a classroom to find one particular student.",
        usage: "Linear Search, traversing an array, and finding the maximum element.",
        code: `public int findMax(int[] arr) {
    int max = arr[0];

    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}`,
        time: "O(n)",
        space: "O(1)",
        efficiency: "Efficient",
        rank: 3
    },
    {
        name: "O(n log n)",
        title: "LINEARITHMIC",
        description: "The work combines a linear amount of processing with logarithmic levels of division.",
        analogy: "Repeatedly splitting a group into smaller groups and processing all the items at each level.",
        usage: "Merge Sort, Heap Sort and average-case Quick Sort.",
        code: `// Merge Sort
// The array is divided into halves,
// sorted recursively and then merged.

// Time: O(n log n)
// Auxiliary Space: O(n)`,
        time: "O(n log n)",
        space: "O(n)",
        efficiency: "Good for large inputs",
        rank: 4
    },
    {
        name: "O(n²)",
        title: "QUADRATIC",
        description: "The number of operations can grow proportionally to the square of the input size.",
        analogy: "Every student in a group compares their answer with every other student.",
        usage: "Bubble Sort, Selection Sort, Insertion Sort worst case and nested array traversals.",
        code: `public void printPairs(int[] arr) {
    for (int i = 0; i < arr.length; i++) {
        for (int j = 0; j < arr.length; j++) {
            System.out.println(
                arr[i] + " " + arr[j]
            );
        }
    }
}`,
        time: "O(n²)",
        space: "O(1)",
        efficiency: "Slower for large inputs",
        rank: 5
    },
    {
        name: "O(n³)",
        title: "CUBIC",
        description: "The number of operations can grow proportionally to the cube of the input size.",
        analogy: "Three nested rounds of checking every possible combination of items.",
        usage: "Some brute-force algorithms and the standard matrix multiplication algorithm.",
        code: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        for (int k = 0; k < n; k++) {
            // Constant work
        }
    }
}`,
        time: "O(n³)",
        space: "O(1)",
        efficiency: "Expensive for large inputs",
        rank: 6
    },
    {
        name: "O(2ⁿ)",
        title: "EXPONENTIAL",
        description: "The amount of work can approximately double whenever one more element is added to the input.",
        analogy: "Exploring every possible yes-or-no choice for each item.",
        usage: "Naive recursive Fibonacci and some brute-force subset problems.",
        code: `public int fibonacci(int n) {
    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1)
         + fibonacci(n - 2);
}`,
        time: "O(2ⁿ) upper bound",
        space: "O(n) for this recursive version",
        efficiency: "Very expensive",
        rank: 7
    },
    {
        name: "O(n!)",
        title: "FACTORIAL",
        description: "The number of possible arrangements grows factorially with input size.",
        analogy: "Trying every possible ordering of a group of items.",
        usage: "Generating all permutations and brute-force solutions to some arrangement problems.",
        code: `// Generating all permutations
// can produce n! arrangements.

// For example:
// 3 items = 6 arrangements
// 4 items = 24 arrangements
// 5 items = 120 arrangements`,
        time: "O(n!)",
        space: "Depends on implementation",
        efficiency: "Extremely expensive",
        rank: 8
    }
];


// ==========================================
// 2. COMPLEXITY CARD ELEMENTS
// ==========================================

const complexityGrid = document.getElementById("complexity-grid");

function showComplexityCards() {
    complexityGrid.innerHTML = "";

    complexities.forEach(function(item, index) {
        const card = document.createElement("button");

        card.className = "complexity-card";
        card.type = "button";

        card.innerHTML = `
            <span class="card-index">0${index + 1} / BIG O</span>
            <h3>${item.name}</h3>
            <p>${item.title}</p>
            <span class="efficiency">${item.efficiency} ↗</span>
        `;

        card.addEventListener("click", function() {
            showComplexityDetail(index);

            document.querySelectorAll(".complexity-card").forEach(function(other) {
                other.classList.remove("active");
            });

            card.classList.add("active");

            document.getElementById("complexity-detail").scrollIntoView({
                behavior: "smooth"
            });
        });

        complexityGrid.appendChild(card);
    });

    if (complexityGrid.firstElementChild) {
        complexityGrid.firstElementChild.classList.add("active");
    }
}


// ==========================================
// 3. COMPLEXITY DETAIL
// ==========================================

function showComplexityDetail(index) {
    const item = complexities[index];

    document.getElementById("detail-name").textContent =
        item.name + " — " + item.title;

    document.getElementById("detail-tag").textContent =
        item.efficiency;

    document.getElementById("detail-description").textContent =
        item.description;

    document.getElementById("detail-analogy").textContent =
        item.analogy;

    document.getElementById("detail-usage").textContent =
        item.usage;

    document.getElementById("detail-code").textContent =
        item.code;

    document.getElementById("detail-code-label").textContent =
        item.title + " EXAMPLE";

    document.getElementById("detail-time").textContent =
        item.time;

    document.getElementById("detail-space").textContent =
        item.space;
}


// ==========================================
// 4. GROWTH CHART
// ==========================================

const canvas = document.getElementById("growth-canvas");
const ctx = canvas.getContext("2d");

const inputSlider = document.getElementById("input-size");
const inputSizeValue = document.getElementById("input-size-value");
const chartLegend = document.getElementById("chart-legend");
const growthResults = document.getElementById("growth-results");

const chartLines = [
    {
        name: "O(1)",
        color: "#171717",
        calculate: function(n) { return 1; }
    },
    {
        name: "O(log n)",
        color: "#55c4c5",
        calculate: function(n) { return Math.log2(Math.max(n, 1)); }
    },
    {
        name: "O(n)",
        color: "#ffb45f",
        calculate: function(n) { return n; }
    },
    {
        name: "O(n log n)",
        color: "#9b7ce5",
        calculate: function(n) { return n * Math.log2(Math.max(n, 1)); }
    },
    {
        name: "O(n²)",
        color: "#e875a0",
        calculate: function(n) { return n * n; }
    },
    {
        name: "O(n³)",
        color: "#258d91",
        calculate: function(n) { return n * n * n; }
    }
];

let visibleLines = chartLines.map(function() {
    return true;
});

function createChartLegend() {
    chartLegend.innerHTML = "";

    chartLines.forEach(function(line, index) {
        const item = document.createElement("label");
        item.className = "legend-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = visibleLines[index];

        checkbox.addEventListener("change", function() {
            visibleLines[index] = checkbox.checked;
            drawChart();
        });

        const color = document.createElement("span");
        color.className = "legend-color";
        color.style.backgroundColor = line.color;

        const text = document.createElement("span");
        text.textContent = line.name;

        item.appendChild(checkbox);
        item.appendChild(color);
        item.appendChild(text);

        chartLegend.appendChild(item);
    });
}

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;

    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    drawChart();
}

function drawChart() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) {
        return;
    }

    ctx.clearRect(0, 0, width, height);

    const left = 48;
    const right = 20;
    const top = 20;
    const bottom = 35;

    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;

    const maxN = 20;

    // Use a logarithmic vertical scale so that
    // faster-growing functions do not hide all
    // the slower-growing functions.

    const maxLog = 10;

    // Horizontal and vertical grid lines.
    ctx.strokeStyle = "#dedede";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 5; i++) {
        const y = top + (plotHeight / 5) * i;

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(width - right, y);
        ctx.stroke();
    }

    for (let i = 0; i <= 4; i++) {
        const x = left + (plotWidth / 4) * i;

        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, height - bottom);
        ctx.stroke();
    }

    // Axis labels.
    ctx.fillStyle = "#171717";
    ctx.font = "10px monospace";

    for (let i = 0; i <= 5; i++) {
        const value = maxLog - i * 2;
        const y = top + (plotHeight / 5) * i;

        ctx.fillText("10^" + value, 4, y + 3);
    }

    for (let i = 0; i <= 4; i++) {
        const value = i * 5;
        const x = left + (plotWidth / 4) * i;

        ctx.fillText(value.toString(), x - 5, height - 12);
    }

    // Draw complexity lines.
    chartLines.forEach(function(line, index) {
        if (!visibleLines[index]) {
            return;
        }

        ctx.beginPath();
        ctx.strokeStyle = line.color;
        ctx.lineWidth = 2.5;

        for (let n = 1; n <= maxN; n++) {
            const operations = line.calculate(n);
            const logValue = Math.log10(Math.max(operations, 1));

            const safeValue = Math.min(logValue, maxLog);

            const x = left + (n / maxN) * plotWidth;
            const y = top + plotHeight -
                (safeValue / maxLog) * plotHeight;

            if (n === 1) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.stroke();
    });

    // Draw selected input marker.
    const selectedN = Number(inputSlider.value);
    const markerX = left + (selectedN / maxN) * plotWidth;

    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "#171717";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(markerX, top);
    ctx.lineTo(markerX, height - bottom);
    ctx.stroke();
    ctx.restore();

    updateGrowthResults(selectedN);
}

function updateGrowthResults(n) {
    growthResults.innerHTML = "";

    const selectedLines = [
        { name: "O(1)", value: 1 },
        { name: "O(log n)", value: Math.log2(Math.max(n, 1)) },
        { name: "O(n)", value: n },
        { name: "O(n log n)", value: n * Math.log2(Math.max(n, 1)) }
    ];

    selectedLines.forEach(function(item) {
        const card = document.createElement("div");
        card.className = "growth-result";

        card.innerHTML = `
            <strong>${formatNumber(item.value)}</strong>
            <span>${item.name} AT N = ${n}</span>
        `;

        growthResults.appendChild(card);
    });
}

function formatNumber(value) {
    if (Number.isInteger(value)) {
        return value.toLocaleString("en-IN");
    }

    return value.toFixed(2);
}

inputSlider.addEventListener("input", function() {
    inputSizeValue.textContent = inputSlider.value;
    drawChart();
});

document.getElementById("reset-chart").addEventListener("click", function() {
    inputSlider.value = 10;
    inputSizeValue.textContent = "10";

    visibleLines = chartLines.map(function() {
        return true;
    });

    createChartLegend();
    drawChart();
});


// ==========================================
// 5. ALGORITHM COMPLEXITY LIBRARY
// ==========================================

const algorithms = [
    {
        name: "Array Access",
        topic: "Arrays",
        best: "O(1)",
        average: "O(1)",
        worst: "O(1)",
        space: "O(1)",
        note: "Accessing an array element directly using its index."
    },
    {
        name: "Linear Search",
        topic: "Searching",
        best: "O(1)",
        average: "O(n)",
        worst: "O(n)",
        space: "O(1)",
        note: "Checks elements one by one until the target is found."
    },
    {
        name: "Binary Search",
        topic: "Searching",
        best: "O(1)",
        average: "O(log n)",
        worst: "O(log n)",
        space: "O(1)",
        note: "Requires sorted data and repeatedly divides the search range."
    },
    {
        name: "Bubble Sort",
        topic: "Sorting",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        note: "With an early-exit optimization, an already sorted array takes linear time."
    },
    {
        name: "Selection Sort",
        topic: "Sorting",
        best: "O(n²)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        note: "Repeatedly selects the smallest remaining element."
    },
    {
        name: "Insertion Sort",
        topic: "Sorting",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        note: "Efficient for small or nearly sorted arrays."
    },
    {
        name: "Merge Sort",
        topic: "Sorting",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n log n)",
        space: "O(n)",
        note: "Divides the array, sorts each half and merges the results."
    },
    {
        name: "Quick Sort",
        topic: "Sorting",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n²)",
        space: "O(log n)",
        note: "Average behaviour is efficient, but poor pivot choices can cause quadratic time."
    },
    {
        name: "Heap Sort",
        topic: "Sorting",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n log n)",
        space: "O(1)",
        note: "Uses a heap to repeatedly extract the largest or smallest element."
    },
    {
        name: "Recursive Factorial",
        topic: "Recursion",
        best: "O(n)",
        average: "O(n)",
        worst: "O(n)",
        space: "O(n)",
        note: "Makes one recursive call for each decreasing value of n."
    },
    {
        name: "Naive Fibonacci",
        topic: "Recursion",
        best: "O(2ⁿ)",
        average: "O(2ⁿ)",
        worst: "O(2ⁿ)",
        space: "O(n)",
        note: "Repeatedly calculates the same Fibonacci values."
    },
    {
        name: "Linked List Search",
        topic: "Linked Lists",
        best: "O(1)",
        average: "O(n)",
        worst: "O(n)",
        space: "O(1)",
        note: "May need to traverse the list node by node."
    },
    {
        name: "Linked List Insert at Head",
        topic: "Linked Lists",
        best: "O(1)",
        average: "O(1)",
        worst: "O(1)",
        space: "O(1)",
        note: "Creates a new node and updates the head pointer."
    },
    {
        name: "Stack Push",
        topic: "Stacks & Queues",
        best: "O(1)",
        average: "O(1)",
        worst: "O(1)",
        space: "O(1)",
        note: "Push adds an element to the top of a stack."
    },
    {
        name: "Queue Enqueue",
        topic: "Stacks & Queues",
        best: "O(1)",
        average: "O(1)",
        worst: "O(1)",
        space: "O(1)",
        note: "Assumes a queue implementation with a rear pointer."
    },
    {
        name: "Hash Table Search",
        topic: "Hashing",
        best: "O(1)",
        average: "O(1)",
        worst: "O(n)",
        space: "O(1)",
        note: "Average lookup is constant time, but collisions can affect the worst case."
    },
    {
        name: "BST Search",
        topic: "Trees",
        best: "O(1)",
        average: "O(log n)",
        worst: "O(n)",
        space: "O(1)",
        note: "A balanced tree gives logarithmic search; a skewed tree can become linear."
    },
    {
        name: "Tree Traversal",
        topic: "Trees",
        best: "O(n)",
        average: "O(n)",
        worst: "O(n)",
        space: "O(h)",
        note: "Visits every node once. Recursive stack space depends on tree height h."
    },
    {
        name: "BFS",
        topic: "Graphs",
        best: "O(V + E)",
        average: "O(V + E)",
        worst: "O(V + E)",
        space: "O(V)",
        note: "Traverses vertices and edges using a queue and visited tracking."
    },
    {
        name: "DFS",
        topic: "Graphs",
        best: "O(V + E)",
        average: "O(V + E)",
        worst: "O(V + E)",
        space: "O(V)",
        note: "Explores graph paths using recursion or an explicit stack."
    },
    {
        name: "Dijkstra's Algorithm",
        topic: "Graphs",
        best: "O((V + E) log V)",
        average: "O((V + E) log V)",
        worst: "O((V + E) log V)",
        space: "O(V)",
        note: "This bound assumes an adjacency list and a binary heap priority queue."
    },
    {
        name: "Activity Selection",
        topic: "Greedy",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n log n)",
        space: "O(1)",
        note: "Sorting activities by finish time takes O(n log n); selection then takes O(n)."
    },
    {
        name: "0/1 Knapsack DP",
        topic: "Dynamic Programming",
        best: "O(nW)",
        average: "O(nW)",
        worst: "O(nW)",
        space: "O(nW)",
        note: "W is the capacity of the knapsack. This is pseudo-polynomial time."
    },
    {
        name: "Longest Common Subsequence",
        topic: "Dynamic Programming",
        best: "O(mn)",
        average: "O(mn)",
        worst: "O(mn)",
        space: "O(mn)",
        note: "Uses a table to solve smaller overlapping subproblems."
    },
    {
        name: "N-Queens",
        topic: "Backtracking",
        best: "Varies",
        average: "Varies",
        worst: "O(n!) upper bound",
        space: "O(n)",
        note: "Backtracking explores placements while rejecting invalid arrangements."
    },
    {
        name: "Subset Generation",
        topic: "Backtracking",
        best: "O(2ⁿ)",
        average: "O(2ⁿ)",
        worst: "O(2ⁿ)",
        space: "O(n) auxiliary",
        note: "Every element can be included or excluded, producing 2ⁿ subsets."
    }
];

const algorithmGrid = document.getElementById("algorithm-grid");
const algorithmSearch = document.getElementById("algorithm-search");
const topicFilter = document.getElementById("topic-filter");
const complexityFilter = document.getElementById("complexity-filter");

function showAlgorithms() {
    const searchText = algorithmSearch.value.toLowerCase().trim();
    const selectedTopic = topicFilter.value;
    const selectedComplexity = complexityFilter.value;

    algorithmGrid.innerHTML = "";

    let count = 0;

    algorithms.forEach(function(item, index) {
        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.topic.toLowerCase().includes(searchText) ||
            item.note.toLowerCase().includes(searchText);

        const matchesTopic =
            selectedTopic === "all" || item.topic === selectedTopic;

        const allComplexities = [
            item.best,
            item.average,
            item.worst,
            item.space
        ].join(" ");

        const matchesComplexity =
            selectedComplexity === "all" ||
            allComplexities.includes(selectedComplexity);

        if (!matchesSearch || !matchesTopic || !matchesComplexity) {
            return;
        }

        count++;

        const card = document.createElement("article");
        card.className = "algorithm-card";

        card.innerHTML = `
            <span class="algorithm-topic">${item.topic}</span>
            <h3>${item.name}</h3>

            <div class="complexity-row">
                <span>Best Case</span>
                <strong>${item.best}</strong>
            </div>

            <div class="complexity-row">
                <span>Average Case</span>
                <strong>${item.average}</strong>
            </div>

            <div class="complexity-row">
                <span>Worst Case</span>
                <strong>${item.worst}</strong>
            </div>

            <div class="complexity-row">
                <span>Space</span>
                <strong>${item.space}</strong>
            </div>

            <p class="algorithm-note">${item.note}</p>
        `;

        algorithmGrid.appendChild(card);
    });

    document.getElementById("algorithm-count").textContent =
        "SHOWING " + count + " OF " + algorithms.length + " ALGORITHMS";

    document.getElementById("empty-message").hidden = count !== 0;
}

algorithmSearch.addEventListener("input", showAlgorithms);
topicFilter.addEventListener("change", showAlgorithms);
complexityFilter.addEventListener("change", showAlgorithms);


// ==========================================
// 6. ALGORITHM COMPARISON
// ==========================================

const compareOne = document.getElementById("compare-one");
const compareTwo = document.getElementById("compare-two");

function populateComparison() {
    algorithms.forEach(function(item, index) {
        const optionOne = document.createElement("option");
        optionOne.value = index;
        optionOne.textContent = item.name;

        const optionTwo = document.createElement("option");
        optionTwo.value = index;
        optionTwo.textContent = item.name;

        compareOne.appendChild(optionOne);
        compareTwo.appendChild(optionTwo);
    });

    compareOne.value = "1";
    compareTwo.value = "5";
}

function getComplexityRank(value) {
    const ranks = {
        "O(1)": 1,
        "O(log n)": 2,
        "O(n)": 3,
        "O(n log n)": 4,
        "O(n²)": 5,
        "O(n³)": 6,
        "O(2ⁿ)": 7,
        "O(n!)": 8
    };

    // Handle descriptive values and complexities
    // with extra variables separately.
    if (value.includes("O(2ⁿ)")) return 7;
    if (value.includes("O(n!)")) return 8;
    if (value.includes("O(nW)")) return 5;
    if (value.includes("O(mn)")) return 5;
    if (value.includes("O((V + E) log V)")) return 4;
    if (value.includes("O(V + E)")) return 3;
    if (value.includes("O(h)")) return 2;
    if (value.includes("O(n)")) return 3;
    if (value.includes("O(log n)")) return 2;

    return ranks[value] || null;
}

document.getElementById("compare-button").addEventListener("click", function() {
    const first = algorithms[Number(compareOne.value)];
    const second = algorithms[Number(compareTwo.value)];

    const result = document.getElementById("comparison-result");

    if (first === second) {
        result.innerHTML = `
            <h3>Choose two different algorithms.</h3>
            <p>You selected the same algorithm twice.</p>
        `;
        return;
    }

    const firstRank = getComplexityRank(first.worst);
    const secondRank = getComplexityRank(second.worst);

    let message = "Their worst-case complexities need more context to compare directly.";

    if (firstRank !== null && secondRank !== null) {
        if (firstRank < secondRank) {
            message = first.name + " has the better asymptotic worst-case growth rate.";
        } else if (secondRank < firstRank) {
            message = second.name + " has the better asymptotic worst-case growth rate.";
        } else {
            message = "Both have the same broad worst-case growth category.";
        }
    }

    result.innerHTML = `
        <h3>COMPARISON RESULT</h3>
        <p>${message}</p>

        <table class="comparison-table">
            <thead>
                <tr>
                    <th>MEASURE</th>
                    <th>${first.name}</th>
                    <th>${second.name}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Best Case</td>
                    <td>${first.best}</td>
                    <td>${second.best}</td>
                </tr>
                <tr>
                    <td>Average Case</td>
                    <td>${first.average}</td>
                    <td>${second.average}</td>
                </tr>
                <tr>
                    <td>Worst Case</td>
                    <td>${first.worst}</td>
                    <td>${second.worst}</td>
                </tr>
                <tr>
                    <td>Space</td>
                    <td>${first.space}</td>
                    <td>${second.space}</td>
                </tr>
            </tbody>
        </table>

        <p style="margin-top:15px">
            Remember: Big O compares asymptotic growth. Actual performance
            can also depend on input size, implementation and hardware.
        </p>
    `;
});


// ==========================================
// 7. COMPLEXITY QUIZ
// ==========================================

const quizQuestions = [
    {
        question: "Which complexity represents constant time?",
        options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
        answer: 1,
        explanation: "O(1) means the number of operations does not grow with input size."
    },
    {
        question: "What is the worst-case time complexity of Linear Search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 2,
        explanation: "In the worst case, Linear Search checks every element."
    },
    {
        question: "Which search algorithm requires sorted data?",
        options: ["Linear Search", "Binary Search", "DFS", "BFS"],
        answer: 1,
        explanation: "Binary Search works by repeatedly dividing a sorted search range."
    },
    {
        question: "What is the average time complexity of Merge Sort?",
        options: ["O(n²)", "O(n)", "O(n log n)", "O(2ⁿ)"],
        answer: 2,
        explanation: "Merge Sort divides the input into logarithmic levels and processes n elements at each level."
    },
    {
        question: "What does space complexity measure?",
        options: [
            "Number of comparisons only",
            "Memory usage as input grows",
            "Execution speed in seconds",
            "Number of output elements only"
        ],
        answer: 1,
        explanation: "Space complexity describes how memory requirements grow with input size."
    }
];

let currentQuestion = 0;
let quizScore = 0;
let questionAnswered = false;

const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuestionButton = document.getElementById("next-question");

function showQuestion() {
    questionAnswered = false;

    const item = quizQuestions[currentQuestion];

    document.getElementById("quiz-progress").textContent =
        "QUESTION " + (currentQuestion + 1) + " / " + quizQuestions.length;

    document.getElementById("quiz-score").textContent =
        "SCORE: " + quizScore;

    quizQuestion.textContent = item.question;
    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";

    nextQuestionButton.disabled = true;
    nextQuestionButton.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "SEE RESULTS ↗"
            : "NEXT QUESTION ↗";

    item.options.forEach(function(option, index) {
        const button = document.createElement("button");

        button.className = "quiz-option";
        button.type = "button";
        button.textContent = option;

        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        quizOptions.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    if (questionAnswered) {
        return;
    }

    questionAnswered = true;

    const item = quizQuestions[currentQuestion];
    const buttons = quizOptions.querySelectorAll(".quiz-option");

    buttons.forEach(function(button, index) {
        button.disabled = true;

        if (index === item.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== item.answer) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === item.answer) {
        quizScore++;

        quizFeedback.textContent =
            "CORRECT! " + item.explanation;
    } else {
        quizFeedback.textContent =
            "NOT QUITE. " + item.explanation;
    }

    document.getElementById("quiz-score").textContent =
        "SCORE: " + quizScore;

    nextQuestionButton.disabled = false;
}

nextQuestionButton.addEventListener("click", function() {
    if (!questionAnswered) {
        return;
    }

    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showQuizResult();
    }
});

function showQuizResult() {
    quizQuestion.textContent = "QUIZ COMPLETED!";

    quizOptions.innerHTML = `
        <div class="revision-tip">
            YOU SCORED ${quizScore} OUT OF ${quizQuestions.length}.
            ${
                quizScore === quizQuestions.length
                ? "Perfect score! You have got all the questions right."
                : "Keep revising the concepts and try again."
            }
        </div>
    `;

    document.getElementById("quiz-progress").textContent = "COMPLETED";
    document.getElementById("quiz-score").textContent =
        "FINAL SCORE: " + quizScore;

    quizFeedback.textContent = "";
    nextQuestionButton.disabled = true;
    nextQuestionButton.textContent = "COMPLETED";
}

document.getElementById("restart-quiz").addEventListener("click", function() {
    currentQuestion = 0;
    quizScore = 0;
    showQuestion();
});


// ==========================================
// 8. INITIALIZE EVERYTHING
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

showComplexityCards();
showComplexityDetail(0);

showAlgorithms();
populateComparison();

createChartLegend();
showQuestion();

inputSizeValue.textContent = inputSlider.value;

// Draw after the page has its actual dimensions.
window.addEventListener("load", resizeCanvas);
window.addEventListener("resize", resizeCanvas);
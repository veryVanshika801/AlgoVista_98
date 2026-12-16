
// ==========================================
// ALGOVISTA - DAILY CHALLENGE
// ==========================================

// ==========================================
// 1. CHALLENGE DATA
// ==========================================

const challenges = [
    {
        title: "Two Sum",
        topic: "Arrays",
        difficulty: "Easy",
        time: 10,
        points: 100,
        description: "Find two numbers that add up to a given target.",
        statement: "Given the array [2, 7, 11, 15] and target 9, find the indices of the two numbers whose sum is equal to the target.",
        input: "Array: [2, 7, 11, 15], Target: 9",
        output: "0,1",
        explanation: "The numbers 2 and 7 add up to 9. Their indices are 0 and 1.",
        answer: "0,1",
        hints: [
            "You need to find two different elements.",
            "Try adding 2 and 7.",
            "Remember that array indexing starts at 0."
        ],
        solution: "Check pairs of numbers until their sum equals the target. The numbers 2 and 7 are at indices 0 and 1.",
        code: `int[] arr = {2, 7, 11, 15};
int target = 9;

for (int i = 0; i < arr.length; i++) {
    for (int j = i + 1; j < arr.length; j++) {
        if (arr[i] + arr[j] == target) {
            System.out.println(i + "," + j);
        }
    }
}`
    },
    {
        title: "Reverse a String",
        topic: "Strings",
        difficulty: "Easy",
        time: 10,
        points: 100,
        description: "Reverse the given string without changing its characters.",
        statement: "Given the string \"HELLO\", write the reversed version of the string.",
        input: "HELLO",
        output: "OLLEH",
        explanation: "Read the characters from the last position to the first position.",
        answer: "OLLEH",
        hints: [
            "The last character should become the first.",
            "Start reading the string from the end.",
            "The reversed string begins with O."
        ],
        solution: "Traverse the string backwards and add each character to a new string.",
        code: `String str = "HELLO";
String reversed = "";

for (int i = str.length() - 1; i >= 0; i--) {
    reversed = reversed + str.charAt(i);
}

System.out.println(reversed);`
    },
    {
        title: "Binary Search",
        topic: "Searching",
        difficulty: "Easy",
        time: 10,
        points: 100,
        description: "Find the position of a target element in a sorted array.",
        statement: "Given the sorted array [2, 4, 6, 8, 10, 12, 14], find the index of the target element 10 using binary search.",
        input: "Array: [2, 4, 6, 8, 10, 12, 14], Target: 10",
        output: "4",
        explanation: "The value 10 is located at index 4. Remember that indexing begins at 0.",
        answer: "4",
        hints: [
            "Binary search works on sorted arrays.",
            "Check the middle element first.",
            "The middle index of this array is 3. Move to the right."
        ],
        solution: "The middle value is 8. Since 10 is greater than 8, search the right half. The value 10 is at index 4.",
        code: `int[] arr = {2, 4, 6, 8, 10, 12, 14};
int low = 0;
int high = arr.length - 1;
int target = 10;

while (low <= high) {
    int mid = (low + high) / 2;

    if (arr[mid] == target) {
        System.out.println(mid);
        break;
    } else if (arr[mid] < target) {
        low = mid + 1;
    } else {
        high = mid - 1;
    }
}`
    },
    {
        title: "Factorial",
        topic: "Recursion",
        difficulty: "Easy",
        time: 10,
        points: 100,
        description: "Calculate the factorial of a given number.",
        statement: "Find the factorial of 5. Factorial means multiplying all positive integers from 1 up to that number.",
        input: "5",
        output: "120",
        explanation: "5 × 4 × 3 × 2 × 1 = 120.",
        answer: "120",
        hints: [
            "Factorial is represented using the ! symbol.",
            "Multiply the number by the factorial of the previous number.",
            "5 × 24 gives the answer."
        ],
        solution: "The factorial of 5 is 5 × 4 × 3 × 2 × 1, which equals 120.",
        code: `int fact(int n) {
    if (n == 1 || n == 0) {
        return 1;
    }

    return n * fact(n - 1);
}

System.out.println(fact(5));`
    },
    {
        title: "Find the Maximum",
        topic: "Arrays",
        difficulty: "Easy",
        time: 8,
        points: 100,
        description: "Find the largest element in an array.",
        statement: "Given the array [12, 45, 7, 89, 23], find the maximum element.",
        input: "[12, 45, 7, 89, 23]",
        output: "89",
        explanation: "89 is greater than every other number in the array.",
        answer: "89",
        hints: [
            "Start by assuming the first element is the maximum.",
            "Compare every other element with your current maximum.",
            "Check the value 89."
        ],
        solution: "Traverse the array and update the maximum whenever you find a larger value.",
        code: `int[] arr = {12, 45, 7, 89, 23};
int max = arr[0];

for (int i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}

System.out.println(max);`
    },
    {
        title: "Bubble Sort",
        topic: "Sorting",
        difficulty: "Medium",
        time: 15,
        points: 150,
        description: "Arrange the given numbers in ascending order.",
        statement: "Sort the array [5, 2, 8, 1] in ascending order using bubble sort.",
        input: "[5, 2, 8, 1]",
        output: "1,2,5,8",
        explanation: "After comparing adjacent elements and swapping when necessary, the array becomes sorted.",
        answer: "1,2,5,8",
        hints: [
            "Compare neighbouring elements.",
            "Swap them when the left element is greater.",
            "The smallest element should end up at the beginning."
        ],
        solution: "Bubble sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
        code: `int[] arr = {5, 2, 8, 1};

for (int i = 0; i < arr.length - 1; i++) {
    for (int j = 0; j < arr.length - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
            int temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}`
    },
    {
        title: "Sum of Digits",
        topic: "Math",
        difficulty: "Easy",
        time: 8,
        points: 100,
        description: "Calculate the sum of all digits in a number.",
        statement: "Find the sum of the digits of the number 583.",
        input: "583",
        output: "16",
        explanation: "5 + 8 + 3 = 16.",
        answer: "16",
        hints: [
            "Separate the last digit using the remainder operator.",
            "Use division by 10 to remove the last digit.",
            "Add 5, 8 and 3."
        ],
        solution: "Repeatedly extract the last digit using % 10 and add it to the sum.",
        code: `int n = 583;
int sum = 0;

while (n > 0) {
    int digit = n % 10;
    sum = sum + digit;
    n = n / 10;
}

System.out.println(sum);`
    },
    {
        title: "Palindrome Number",
        topic: "Math",
        difficulty: "Easy",
        time: 10,
        points: 100,
        description: "Check whether a number reads the same forwards and backwards.",
        statement: "Check whether the number 121 is a palindrome. Answer YES or NO.",
        input: "121",
        output: "YES",
        explanation: "121 remains 121 when its digits are reversed.",
        answer: "YES",
        hints: [
            "Reverse the number.",
            "Compare the reversed number with the original.",
            "The reversed number is also 121."
        ],
        solution: "A number is a palindrome if its reverse is equal to the original number.",
        code: `int n = 121;
int original = n;
int reverse = 0;

while (n > 0) {
    int digit = n % 10;
    reverse = reverse * 10 + digit;
    n = n / 10;
}

if (original == reverse) {
    System.out.println("YES");
} else {
    System.out.println("NO");
}`
    }
];


// ==========================================
// 2. ELEMENTS
// ==========================================

const $ = (id) => document.getElementById(id);

const todayDate = $("today-date");
const challengeTitle = $("challenge-title");
const challengeDescription = $("challenge-description");
const problemStatement = $("problem-statement");
const problemInput = $("problem-input");
const problemOutput = $("problem-output");
const problemExplanation = $("problem-explanation");

const answerInput = $("answer-input");
const answerFeedback = $("answer-feedback");

const hintBox = $("hint-box");
const hintContent = $("hint-content");
const solutionBox = $("solution-box");


// ==========================================
// 3. DATE HELPERS
// ==========================================

function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function parseDate(key) {
    const parts = key.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
}

function getChallengeForDate(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const difference = date - start;
    const dayNumber = Math.floor(difference / 86400000);

    return challenges[(dayNumber - 1) % challenges.length];
}

function formatDate(date) {
    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

const today = new Date();
const todayKey = dateKey(today);

let activeDate = todayKey;
let activeChallenge = getChallengeForDate(today);
let isArchiveView = false;


// ==========================================
// 4. LOCAL STORAGE
// ==========================================

const STORAGE_KEY = "algovistaDailyChallenge";

function loadProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const data = JSON.parse(saved);

            return {
                records: data.records || {},
                bestStreak: data.bestStreak || 0
            };
        }
    } catch (error) {
        console.error("Could not load saved progress:", error);
    }

    return {
        records: {},
        bestStreak: 0
    };
}

let progress = loadProgress();

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.error("Could not save progress:", error);
    }
}

function getRecord(key) {
    return progress.records[key] || {
        attempted: false,
        completed: false,
        hints: 0,
        points: 0,
        seconds: 0
    };
}


// ==========================================
// 5. CHALLENGE DISPLAY
// ==========================================

function displayChallenge(key) {
    activeDate = key;
    activeChallenge = getChallengeForDate(parseDate(key));
    isArchiveView = key !== todayKey;

    const challenge = activeChallenge;
    const record = getRecord(key);

    $("challenge-number").textContent =
        `DAILY CHALLENGE / ${String(challenges.indexOf(challenge) + 1).padStart(3, "0")}`;

    $("difficulty").textContent = challenge.difficulty;
    $("difficulty").className = "difficulty";

    if (challenge.difficulty === "Medium") {
        $("difficulty").classList.add("medium");
    }

    if (challenge.difficulty === "Hard") {
        $("difficulty").classList.add("hard");
    }

    $("challenge-topic").textContent = challenge.topic.toUpperCase();
    $("challenge-time").textContent = `${challenge.time} MIN`;
    $("challenge-points").textContent = `+${challenge.points} POINTS`;

    challengeTitle.textContent = challenge.title;
    challengeDescription.textContent = challenge.description;

    problemStatement.textContent = challenge.statement;
    problemInput.textContent = challenge.input;
    problemOutput.textContent = challenge.output;
    problemExplanation.textContent = challenge.explanation;

    $("reward-points").textContent = challenge.points;

    $("attempt-status").textContent =
        record.completed ? "COMPLETED" :
        record.attempted ? "ATTEMPTED" : "NOT STARTED";

    $("hint-count").textContent = `${record.hints} / 3`;

    $("completion-status").textContent =
        record.completed ? "100%" :
        record.attempted ? "IN PROGRESS" : "0%";

    answerInput.value = "";

    answerFeedback.textContent = record.completed
        ? "You have already completed this challenge."
        : "Your result will appear here.";

    answerFeedback.className = "feedback";

    hintContent.innerHTML = "";
    hintBox.classList.add("hidden");
    solutionBox.classList.add("hidden");

    for (let i = 0; i < record.hints; i++) {
        addHint(i, false);
    }

    $("show-solution").textContent = "+ VIEW SOLUTION";
    $("show-hint").textContent =
        record.hints >= 3 ? "ALL HINTS REVEALED" : "+ REVEAL NEXT HINT";

    stopTimer();
    elapsedSeconds = record.seconds || 0;
    updateTimerDisplay();

    $("start-timer").textContent =
        record.completed ? "COMPLETED" : "START TIMER";

    $("start-timer").disabled = record.completed;

    if (isArchiveView) {
        $("today-date").textContent = `REVISITING: ${formatDate(parseDate(key))}`;
    } else {
        $("today-date").textContent = formatDate(today);
    }

    updateChallengeStats();
}


// ==========================================
// 6. ANSWER CHECKING
// ==========================================

function normalizeAnswer(answer) {
    return answer
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/[\[\]()]/g, "");
}

function submitAnswer() {
    const userAnswer = normalizeAnswer(answerInput.value);
    const correctAnswer = normalizeAnswer(activeChallenge.answer);

    if (userAnswer === "") {
        answerFeedback.textContent = "Please enter an answer first.";
        answerFeedback.className = "feedback error";
        return;
    }

    let record = getRecord(activeDate);

    record.attempted = true;

    if (userAnswer === correctAnswer) {

        if (!record.completed) {
            record.completed = true;

            const earnedPoints = Math.max(
                20,
                activeChallenge.points - (record.hints * 10)
            );

            record.points = earnedPoints;
            record.seconds = elapsedSeconds;

            answerFeedback.textContent =
                `Correct! You earned ${earnedPoints} points. Great work!`;

            answerFeedback.className = "feedback success";

            stopTimer();
            $("start-timer").disabled = true;
            $("start-timer").textContent = "COMPLETED";

        } else {
            answerFeedback.textContent =
                "Correct! This challenge is already in your completed list.";

            answerFeedback.className = "feedback success";
        }

    } else {
        answerFeedback.textContent =
            "Not quite! Review the problem and try again.";

        answerFeedback.className = "feedback error";
    }

    progress.records[activeDate] = record;

    saveProgress();
    updateAll();
    displayChallenge(activeDate);
    
    // Restore the result message after refreshing the challenge display.
    if (userAnswer === correctAnswer) {
        answerFeedback.textContent = record.completed
            ? `Correct! Challenge completed. Points earned: ${record.points}.`
            : "Correct!";

        answerFeedback.className = "feedback success";
    } else {
        answerFeedback.textContent = "Not quite! Review the problem and try again.";
        answerFeedback.className = "feedback error";
    }
}

$("submit-answer").addEventListener("click", submitAnswer);

answerInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        submitAnswer();
    }
});

$("clear-answer").addEventListener("click", function() {
    answerInput.value = "";
    answerInput.focus();
    answerFeedback.textContent = "Answer cleared.";
    answerFeedback.className = "feedback";
});


// ==========================================
// 7. HINT SYSTEM
// ==========================================

function addHint(index, updateRecord = true) {
    const hint = activeChallenge.hints[index];

    if (!hint) return;

    hintBox.classList.remove("hidden");

    const hintNumber = document.createElement("p");
    hintNumber.textContent = `HINT ${index + 1}: ${hint}`;

    hintContent.appendChild(hintNumber);

    if (updateRecord) {
        const record = getRecord(activeDate);
        record.hints = index + 1;
        progress.records[activeDate] = record;

        saveProgress();
    }

    $("hint-count").textContent = `${index + 1} / 3`;

    $("show-hint").textContent =
        index + 1 >= 3 ? "ALL HINTS REVEALED" : "+ REVEAL NEXT HINT";

    updateChallengeStats();
}

$("show-hint").addEventListener("click", function() {
    const record = getRecord(activeDate);

    if (record.hints >= activeChallenge.hints.length) {
        return;
    }

    addHint(record.hints);
});


// ==========================================
// 8. SOLUTION
// ==========================================

$("show-solution").addEventListener("click", function() {
    const isHidden = solutionBox.classList.contains("hidden");

    if (isHidden) {
        $("solution-text").textContent = activeChallenge.solution;
        $("solution-code").textContent = activeChallenge.code;

        solutionBox.classList.remove("hidden");
        $("show-solution").textContent = "- HIDE SOLUTION";

        solutionBox.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    } else {
        solutionBox.classList.add("hidden");
        $("show-solution").textContent = "+ VIEW SOLUTION";
    }
});


// ==========================================
// 9. TIMER
// ==========================================

let elapsedSeconds = 0;
let timerInterval = null;

function updateTimerDisplay() {
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;

    $("timer").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startTimer() {
    if (timerInterval !== null) return;

    if (getRecord(activeDate).completed) return;

    timerInterval = setInterval(function() {
        elapsedSeconds++;

        updateTimerDisplay();

        const record = getRecord(activeDate);
        record.seconds = elapsedSeconds;

        progress.records[activeDate] = record;
        saveProgress();

    }, 1000);

    $("start-timer").textContent = "PAUSE TIMER";
}

function stopTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    if ($("start-timer")) {
        $("start-timer").textContent = "START TIMER";
    }
}

$("start-timer").addEventListener("click", function() {
    if (timerInterval !== null) {
        stopTimer();
    } else {
        startTimer();
    }
});

$("reset-timer").addEventListener("click", function() {
    stopTimer();

    elapsedSeconds = 0;
    updateTimerDisplay();

    const record = getRecord(activeDate);
    record.seconds = 0;

    progress.records[activeDate] = record;
    saveProgress();

    if (!record.completed) {
        $("start-timer").textContent = "START TIMER";
    }
});


// ==========================================
// 10. STREAK CALCULATION
// ==========================================

function getCompletedDates() {
    return Object.keys(progress.records)
        .filter(key => progress.records[key].completed)
        .sort();
}

function getCurrentStreak() {
    const completed = getCompletedDates();

    if (completed.length === 0) return 0;

    let checkDate = new Date(today);
    const todayCompleted = completed.includes(todayKey);

    if (!todayCompleted) {
        checkDate.setDate(checkDate.getDate() - 1);
    }

    let streak = 0;

    while (completed.includes(dateKey(checkDate))) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
    }

    return streak;
}

function getLongestStreak() {
    const completed = getCompletedDates();

    let longest = 0;
    let current = 0;
    let previousDate = null;

    completed.forEach(key => {
        const currentDate = parseDate(key);

        if (previousDate) {
            const difference =
                (currentDate - previousDate) / 86400000;

            if (difference === 1) {
                current++;
            } else {
                current = 1;
            }
        } else {
            current = 1;
        }

        longest = Math.max(longest, current);
        previousDate = currentDate;
    });

    return longest;
}

function getWeekCount() {
    const currentDay = today.getDay();
    const mondayOffset = currentDay === 0 ? 6 : currentDay - 1;

    const monday = new Date(today);
    monday.setDate(today.getDate() - mondayOffset);

    let count = 0;

    for (let i = 0; i < 7; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        if (getRecord(dateKey(date)).completed) {
            count++;
        }
    }

    return count;
}


// ==========================================
// 11. CALENDAR
// ==========================================

let calendarDate = new Date(today.getFullYear(), today.getMonth(), 1);

function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    $("calendar-month").textContent =
        calendarDate.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        }).toUpperCase();

    const grid = $("calendar-grid");
    grid.innerHTML = "";

    const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

    weekdays.forEach(day => {
        const element = document.createElement("div");
        element.className = "calendar-day weekday";
        element.textContent = day;

        grid.appendChild(element);
    });

    const firstDay = new Date(year, month, 1);
    const totalDays = new Date(year, month + 1, 0).getDate();

    let startingDay = firstDay.getDay();
    startingDay = startingDay === 0 ? 6 : startingDay - 1;

    for (let i = 0; i < startingDay; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-day empty";
        grid.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {
        const date = new Date(year, month, day);
        const key = dateKey(date);

        const element = document.createElement("div");
        element.className = "calendar-day";
        element.textContent = day;

        if (getRecord(key).completed) {
            element.classList.add("completed");
        } else if (key === todayKey) {
            element.classList.add("today");
        } else if (date < today) {
            element.classList.add("missed");
        }

        element.title = formatDate(date);

        grid.appendChild(element);
    }
}

$("previous-month").addEventListener("click", function() {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
});

$("next-month").addEventListener("click", function() {
    const nextMonth = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() + 1,
        1
    );

    const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    if (nextMonth <= currentMonth) {
        calendarDate = nextMonth;
        renderCalendar();
    }
});


// ==========================================
// 12. CHALLENGE ARCHIVE
// ==========================================

function getArchiveDates() {
    const dates = [];

    for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);

        dates.push(dateKey(date));
    }

    return dates;
}

function renderArchive() {
    const topic = $("topic-filter").value;
    const difficulty = $("difficulty-filter").value;
    const status = $("status-filter").value;

    const list = $("archive-list");
    list.innerHTML = "";

    let dates = getArchiveDates();

    dates = dates.filter(key => {
        const challenge = getChallengeForDate(parseDate(key));
        const record = getRecord(key);

        const topicMatch =
            topic === "all" || challenge.topic === topic;

        const difficultyMatch =
            difficulty === "all" || challenge.difficulty === difficulty;

        const statusMatch =
            status === "all" ||
            (status === "completed" && record.completed) ||
            (status === "pending" && !record.completed);

        return topicMatch && difficultyMatch && statusMatch;
    });

    $("archive-count").textContent = `${dates.length} CHALLENGES`;

    if (dates.length === 0) {
        list.innerHTML =
            '<div class="empty-archive">No challenges match these filters.</div>';
        return;
    }

    dates.forEach(key => {
        const date = parseDate(key);
        const challenge = getChallengeForDate(date);
        const record = getRecord(key);

        const item = document.createElement("article");
        item.className = "archive-item";

        const information = document.createElement("div");

        const dateText = document.createElement("span");
        dateText.textContent = formatDate(date);

        const title = document.createElement("h3");
        title.textContent = challenge.title;

        const details = document.createElement("p");
        details.textContent =
            `${challenge.topic.toUpperCase()} · ${challenge.difficulty.toUpperCase()}`;

        information.appendChild(dateText);
        information.appendChild(title);
        information.appendChild(details);

        const actionArea = document.createElement("div");

        const statusBadge = document.createElement("span");
        statusBadge.className = "archive-status";

        if (record.completed) {
            statusBadge.classList.add("done");
            statusBadge.textContent = "COMPLETED";
        } else {
            statusBadge.textContent = "NOT DONE";
        }

        const revisit = document.createElement("button");
        revisit.className = "text-button";
        revisit.textContent = "REVISIT ↗";
        revisit.style.display = "block";
        revisit.style.marginTop = "12px";

        revisit.addEventListener("click", function() {
            displayChallenge(key);

            $("today").scrollIntoView({
                behavior: "smooth"
            });
        });

        actionArea.appendChild(statusBadge);
        actionArea.appendChild(revisit);

        item.appendChild(information);
        item.appendChild(actionArea);

        list.appendChild(item);
    });
}

$("topic-filter").addEventListener("change", renderArchive);
$("difficulty-filter").addEventListener("change", renderArchive);
$("status-filter").addEventListener("change", renderArchive);


// ==========================================
// 13. PROGRESS DASHBOARD
// ==========================================

function updateProgressDashboard() {
    const records = Object.values(progress.records);

    const attempted = records.filter(record => record.attempted).length;
    const solved = records.filter(record => record.completed).length;

    const totalPoints = records.reduce((sum, record) => {
        return sum + (record.points || 0);
    }, 0);

    const successRate = attempted === 0
        ? 0
        : Math.round((solved / attempted) * 100);

    $("total-attempted").textContent = attempted;
    $("total-solved").textContent = solved;
    $("success-rate").textContent = `${successRate}%`;
    $("total-points").textContent = totalPoints;

    $("hero-solved").textContent = solved;
    $("hero-points").textContent = totalPoints;

    $("current-streak").textContent = getCurrentStreak();
    $("hero-streak").textContent = getCurrentStreak();
    $("longest-streak").textContent = getLongestStreak();
    $("week-count").textContent = `${getWeekCount()} / 7`;

    renderActivityChart();
    renderRecentActivity();
}

function renderActivityChart() {
    const chart = $("activity-chart");
    chart.innerHTML = "";

    let total = 0;
    const values = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);

        const record = getRecord(dateKey(date));
        const completed = record.completed ? 1 : 0;

        values.push({
            day: date.toLocaleDateString("en-IN", {
                weekday: "short"
            }).toUpperCase(),
            completed: completed,
            today: i === 0
        });

        total += completed;
    }

    $("activity-total").textContent = `${total} COMPLETIONS`;

    values.forEach(item => {
        const column = document.createElement("div");
        column.className = "activity-column";

        if (item.today) {
            column.classList.add("today-column");
        }

        const bar = document.createElement("div");
        bar.className = "activity-bar";
        bar.style.height = item.completed ? "100%" : "5px";

        const label = document.createElement("span");
        label.textContent = item.day;

        column.appendChild(bar);
        column.appendChild(label);

        chart.appendChild(column);
    });
}

function renderRecentActivity() {
    const container = $("recent-activity");
    container.innerHTML = "";

    const completed = Object.keys(progress.records)
        .filter(key => progress.records[key].completed)
        .sort()
        .reverse()
        .slice(0, 5);

    if (completed.length === 0) {
        const message = document.createElement("p");
        message.className = "no-activity";
        message.textContent = "No completed challenges yet. Start with today's challenge!";
        container.appendChild(message);
        return;
    }

    completed.forEach(key => {
        const challenge = getChallengeForDate(parseDate(key));
        const record = getRecord(key);

        const item = document.createElement("div");
        item.className = "recent-item";

        const name = document.createElement("strong");
        name.textContent = challenge.title;

        const details = document.createElement("span");
        details.textContent =
            `${formatDate(parseDate(key))} · +${record.points} POINTS`;

        item.appendChild(name);
        item.appendChild(details);

        container.appendChild(item);
    });
}


// ==========================================
// 14. UPDATE CHALLENGE STATS
// ==========================================

function updateChallengeStats() {
    const record = getRecord(activeDate);

    $("attempt-status").textContent =
        record.completed ? "COMPLETED" :
        record.attempted ? "ATTEMPTED" : "NOT STARTED";

    $("hint-count").textContent =
        `${record.hints} / ${activeChallenge.hints.length}`;

    $("completion-status").textContent =
        record.completed ? "100%" :
        record.attempted ? "IN PROGRESS" : "0%";
}


// ==========================================
// 15. UPDATE EVERYTHING
// ==========================================

function updateAll() {
    saveProgress();
    updateProgressDashboard();
    renderCalendar();
    renderArchive();
}


// ==========================================
// 16. INITIALIZE
// ==========================================

function initializePage() {
    $("year").textContent = new Date().getFullYear();

    displayChallenge(todayKey);

    renderCalendar();
    renderArchive();
    updateProgressDashboard();
}

initializePage();

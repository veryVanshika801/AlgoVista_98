
const STORAGE_KEY = "algovistaProgress";

const topicData = [
    { id: "arrays", name: "Arrays", lessons: 5, link: "../modules/sorting/sorting.html" },
    { id: "linked-list", name: "Linked Lists", lessons: 5, link: "../modules/linked-list/linked-list.html" },
    { id: "stack-queue", name: "Stack & Queue", lessons: 5, link: "../modules/stack-queue/stack-queue.html" },
    { id: "searching", name: "Searching", lessons: 5, link: "../modules/searching/searching.html" },
    { id: "sorting", name: "Sorting", lessons: 5, link: "../modules/sorting/sorting.html" },
    { id: "recursion", name: "Recursion", lessons: 5, link: "../modules/recursion/recursion.html" },
    { id: "trees", name: "Trees", lessons: 5, link: "../modules/trees/trees.html" },
    { id: "graphs", name: "Graphs", lessons: 5, link: "../modules/graphs/graphs.html" },
    { id: "hashing", name: "Hashing", lessons: 5, link: "../modules/hashing/hashing.html" },
    { id: "heaps", name: "Heaps", lessons: 5, link: "../modules/heaps/heaps.html" },
    { id: "tries", name: "Tries", lessons: 5, link: "../modules/tries/tries.html" },
    { id: "greedy", name: "Greedy Algorithms", lessons: 5, link: "../modules/greedy/greedy.html" },
    { id: "dynamic-programming", name: "Dynamic Programming", lessons: 5, link: "../modules/dynamic-programming/dynamic-programming.html" },
    { id: "backtracking", name: "Backtracking", lessons: 5, link: "../modules/backtracking/backtracking.html" }
];

const achievements = [
    {
        id: "first-step",
        icon: "01",
        name: "First Step",
        description: "Complete your first DSA topic.",
        condition: data => completedTopics(data) >= 1
    },
    {
        id: "getting-started",
        icon: "05",
        name: "Getting Started",
        description: "Complete 5 DSA topics.",
        condition: data => completedTopics(data) >= 5
    },
    {
        id: "dsa-explorer",
        icon: "14",
        name: "DSA Explorer",
        description: "Complete all 14 DSA topics.",
        condition: data => completedTopics(data) >= 14
    },
    {
        id: "quiz-master",
        icon: "Q",
        name: "Quiz Master",
        description: "Get at least 80% accuracy after 5 quizzes.",
        condition: data =>
            data.quizAttempts >= 5 &&
            data.quizCorrect / data.quizQuestions >= 0.8
    },
    {
        id: "boss-slayer",
        icon: "B",
        name: "Boss Slayer",
        description: "Win your first Boss Battle.",
        condition: data => data.bossWins >= 1
    },
    {
        id: "consistent",
        icon: "7",
        name: "Consistency",
        description: "Maintain a 7-day learning streak.",
        condition: data => calculateStreak(data.activity) >= 7
    },
    {
        id: "game-player",
        icon: "G",
        name: "Game Player",
        description: "Play 10 AlgoVista games.",
        condition: data => data.gamesPlayed >= 10
    },
    {
        id: "xp-hunter",
        icon: "XP",
        name: "XP Hunter",
        description: "Earn 500 experience points.",
        condition: data => data.xp >= 500
    },
    {
        id: "daily-player",
        icon: "D",
        name: "Daily Achiever",
        description: "Complete 5 daily challenges.",
        condition: data => data.dailyCompleted >= 5
    }
];

function createDefaultData() {
    const topics = {};

    topicData.forEach(topic => {
        topics[topic.id] = {
            completedLessons: 0,
            status: "not-started"
        };
    });

    return {
        topics,
        xp: 0,
        quizAttempts: 0,
        quizCorrect: 0,
        quizQuestions: 0,
        quizBest: 0,
        gamesPlayed: 0,
        dailyCompleted: 0,
        timeTrials: 0,
        bossWins: 0,
        sessions: 0,
        activity: {}
    };
}

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return createDefaultData();
        }

        const data = JSON.parse(saved);
        const defaults = createDefaultData();

        return {
            ...defaults,
            ...data,
            topics: {
                ...defaults.topics,
                ...(data.topics || {})
            },
            activity: data.activity || {}
        };
    } catch (error) {
        console.error("Could not load progress:", error);
        return createDefaultData();
    }
}

let progressData = loadData();
let calendarDate = new Date();

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progressData));
    } catch (error) {
        console.error("Could not save progress:", error);
    }
}

function getToday() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function recordActivity() {
    const today = getToday();

    progressData.activity[today] =
        (progressData.activity[today] || 0) + 1;

    saveData();
}

function completedTopics(data = progressData) {
    return topicData.filter(topic =>
        data.topics[topic.id].status === "completed"
    ).length;
}

function getTopicPercentage(topic) {
    const topicProgress = progressData.topics[topic.id];

    return Math.round(
        (topicProgress.completedLessons / topic.lessons) * 100
    );
}

function calculateOverallProgress() {
    let totalLessons = 0;
    let completedLessons = 0;

    topicData.forEach(topic => {
        totalLessons += topic.lessons;
        completedLessons +=
            progressData.topics[topic.id].completedLessons;
    });

    return Math.round((completedLessons / totalLessons) * 100);
}

function calculateStreak(activity) {
    const activeDates = Object.keys(activity)
        .filter(date => activity[date] > 0)
        .sort()
        .reverse();

    if (activeDates.length === 0) {
        return 0;
    }

    const today = new Date();
    const todayString = getToday();

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayString = formatDate(yesterday);

    if (
        activeDates[0] !== todayString &&
        activeDates[0] !== yesterdayString
    ) {
        return 0;
    }

    let streak = 0;
    let expectedDate = new Date(activeDates[0] + "T12:00:00");

    for (const dateString of activeDates) {
        if (formatDate(expectedDate) !== dateString) {
            break;
        }

        streak++;

        expectedDate.setDate(expectedDate.getDate() - 1);
    }

    return streak;
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// UPDATE TOPIC PROGRESS

function completeLesson(topicId) {
    const topic = topicData.find(item => item.id === topicId);

    if (!topic) return;

    const current = progressData.topics[topicId];

    if (current.completedLessons >= topic.lessons) {
        return;
    }

    current.completedLessons++;

    if (current.completedLessons === topic.lessons) {
        current.status = "completed";
        progressData.xp += 50;
    } else {
        current.status = "in-progress";
        progressData.xp += 10;
    }

    progressData.sessions++;

    recordActivity();
    saveData();
    renderDashboard();
}

function completeTopic(topicId) {
    const topic = topicData.find(item => item.id === topicId);

    if (!topic) return;

    const current = progressData.topics[topicId];

    const remaining = topic.lessons - current.completedLessons;

    if (remaining <= 0) return;

    current.completedLessons = topic.lessons;
    current.status = "completed";

    progressData.xp += remaining * 10 + 50;
    progressData.sessions++;

    recordActivity();
    saveData();
    renderDashboard();
}

// QUIZ TRACKING

function recordQuiz(score, correct, total) {
    if (total <= 0) return;

    progressData.quizAttempts++;
    progressData.quizCorrect += correct;
    progressData.quizQuestions += total;

    progressData.quizBest = Math.max(
        progressData.quizBest,
        score
    );

    progressData.xp += Math.max(0, score);

    progressData.sessions++;
    recordActivity();

    saveData();
    renderDashboard();
}

// GAME TRACKING

function recordGame(gameName, won = false) {
    progressData.gamesPlayed++;

    if (gameName === "daily-challenge" && won) {
        progressData.dailyCompleted++;
    }

    if (gameName === "time-trials") {
        progressData.timeTrials++;
    }

    if (gameName === "boss-battles" && won) {
        progressData.bossWins++;
    }

    progressData.sessions++;

    recordActivity();
    saveData();
    renderDashboard();
}

// OVERVIEW

function renderOverview() {
    const percentage = calculateOverallProgress();
    const completed = completedTopics();

    document.getElementById("overall-percent").textContent =
        percentage + "%";

    document.getElementById("overall-bar").style.width =
        percentage + "%";

    document.getElementById("overall-caption").textContent =
        `${completed} of ${topicData.length} topics completed`;

    document.getElementById("topics-completed").textContent =
        `${completed}/${topicData.length}`;

    document.getElementById("total-xp").textContent =
        progressData.xp;

    document.getElementById("streak-count").textContent =
        calculateStreak(progressData.activity);

    document.getElementById("quiz-count").textContent =
        progressData.quizAttempts;

    document.getElementById("game-count").textContent =
        progressData.gamesPlayed;

    const accuracy = progressData.quizQuestions > 0
        ? Math.round(
            (progressData.quizCorrect /
             progressData.quizQuestions) * 100
        )
        : 0;

    document.getElementById("accuracy").textContent =
        accuracy + "%";

    document.getElementById("sessions-count").textContent =
        progressData.sessions;
}

// TOPIC LIST

function renderTopics() {
    const list = document.getElementById("topic-list");
    const search = document.getElementById("topic-search")
        .value.toLowerCase();

    const status = document.getElementById("status-filter").value;
    const sort = document.getElementById("sort-filter").value;

    let filteredTopics = topicData.filter(topic => {
        const matchesSearch =
            topic.name.toLowerCase().includes(search);

        const matchesStatus =
            status === "all" ||
            progressData.topics[topic.id].status === status;

        return matchesSearch && matchesStatus;
    });

    if (sort === "progress-high") {
        filteredTopics.sort((a, b) =>
            getTopicPercentage(b) - getTopicPercentage(a)
        );
    } else if (sort === "progress-low") {
        filteredTopics.sort((a, b) =>
            getTopicPercentage(a) - getTopicPercentage(b)
        );
    } else if (sort === "name") {
        filteredTopics.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    list.innerHTML = "";

    document.getElementById("empty-message").style.display =
        filteredTopics.length === 0 ? "block" : "none";

    filteredTopics.forEach((topic, index) => {
        const data = progressData.topics[topic.id];
        const percentage = getTopicPercentage(topic);

        let statusText = "NOT STARTED";

        if (data.status === "in-progress") {
            statusText = "IN PROGRESS";
        }

        if (data.status === "completed") {
            statusText = "COMPLETED";
        }

        const row = document.createElement("div");
        row.className = "topic-row";

        row.innerHTML = `
            <div class="topic-index">
                ${String(topicData.indexOf(topic) + 1).padStart(2, "0")}
            </div>

            <div>
                <div class="topic-name">${topic.name}</div>
                <div class="topic-meta">
                    ${data.completedLessons}/${topic.lessons} lessons completed
                </div>
            </div>

            <div class="topic-progress">
                <div class="topic-progress-value">${percentage}%</div>
                <div class="topic-track">
                    <div class="topic-fill"
                         style="width: ${percentage}%"></div>
                </div>
            </div>

            <span class="status ${data.status}">
                ${statusText}
            </span>

            <button class="topic-action"
                    data-topic="${topic.id}">
                ${data.status === "completed"
                    ? "REVIEW"
                    : "ADD LESSON +"}
            </button>
        `;

        const actionButton = row.querySelector(".topic-action");

        actionButton.addEventListener("click", () => {
            if (data.status === "completed") {
                window.location.href = topic.link;
            } else {
                completeLesson(topic.id);
            }
        });

        list.appendChild(row);
    });
}

// CONTINUE LEARNING

function renderContinueLearning() {
    const nextTopic =
        topicData.find(topic =>
            progressData.topics[topic.id].status === "in-progress"
        ) ||
        topicData.find(topic =>
            progressData.topics[topic.id].status === "not-started"
        );

    const description =
        document.getElementById("continue-description");

    const button =
        document.getElementById("continue-button");

    if (!nextTopic) {
        description.textContent =
            "You've completed every DSA topic. Amazing progress!";

        button.textContent = "EXPLORE AGAIN ↗";
        button.href = "../index.html";
        return;
    }

    const data = progressData.topics[nextTopic.id];

    description.textContent =
        `${nextTopic.name} — ${data.completedLessons} of ` +
        `${nextTopic.lessons} lessons completed.`;

    button.textContent =
        data.status === "in-progress"
            ? "CONTINUE LEARNING ↗"
            : "START LEARNING ↗";

    button.href = nextTopic.link;
}

// GAME STATISTICS

function renderGames() {
    document.getElementById("quiz-best").textContent =
        `Best: ${progressData.quizBest}`;

    document.getElementById("daily-completed").textContent =
        `${progressData.dailyCompleted} completed`;

    document.getElementById("time-trials").textContent =
        `${progressData.timeTrials} played`;

    document.getElementById("boss-wins").textContent =
        `${progressData.bossWins} victories`;
}

// ACTIVITY CALENDAR

function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    document.getElementById("calendar-month").textContent =
        calendarDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    const grid = document.getElementById("calendar-grid");

    grid.innerHTML = "";

    const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    dayNames.forEach(day => {
        const cell = document.createElement("div");
        cell.className = "calendar-day-name";
        cell.textContent = day;
        grid.appendChild(cell);
    });

    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-cell empty";
        grid.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {
        const date = new Date(year, month, day);
        const dateString = formatDate(date);

        const count = progressData.activity[dateString] || 0;

        let level = 0;

        if (count >= 1) level = 1;
        if (count >= 3) level = 2;
        if (count >= 5) level = 3;

        const cell = document.createElement("div");

        cell.className = `calendar-cell level-${level}`;

        if (dateString === getToday()) {
            cell.classList.add("today");
        }

        cell.textContent = day;
        cell.title = `${dateString}: ${count} activities`;

        grid.appendChild(cell);
    }
}

// ACHIEVEMENTS

function renderAchievements() {
    const grid = document.getElementById("achievement-grid");

    grid.innerHTML = "";

    achievements.forEach(achievement => {
        const unlocked = achievement.condition(progressData);

        const card = document.createElement("div");

        card.className = unlocked
            ? "achievement-card"
            : "achievement-card locked";

        card.innerHTML = `
            <div class="achievement-icon">
                ${achievement.icon}
            </div>

            <h3>${achievement.name}</h3>

            <p>${achievement.description}</p>

            <span class="achievement-state">
                ${unlocked ? "UNLOCKED" : "LOCKED"}
            </span>
        `;

        grid.appendChild(card);
    });
}

// MAIN RENDER FUNCTION

function renderDashboard() {
    renderOverview();
    renderTopics();
    renderContinueLearning();
    renderGames();
    renderCalendar();
    renderAchievements();
}

// SEARCH AND FILTER EVENTS

document.getElementById("topic-search")
    .addEventListener("input", renderTopics);

document.getElementById("status-filter")
    .addEventListener("change", renderTopics);

document.getElementById("sort-filter")
    .addEventListener("change", renderTopics);

// CALENDAR NAVIGATION

document.getElementById("prev-month")
    .addEventListener("click", () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        renderCalendar();
    });

document.getElementById("next-month")
    .addEventListener("click", () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendar();
    });

// RESET PROGRESS

document.getElementById("reset-progress")
    .addEventListener("click", () => {
        const confirmed = confirm(
            "Are you sure you want to reset all your AlgoVista progress? This cannot be undone."
        );

        if (!confirmed) return;

        progressData = createDefaultData();
        calendarDate = new Date();

        saveData();
        renderDashboard();
    });

// YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// CONNECT OTHER ALGOVISTA MODULES TO THIS TRACKER

window.AlgoVistaProgress = {
    completeLesson,
    completeTopic,
    recordQuiz,
    recordGame,
    recordActivity,

    getData: () => JSON.parse(JSON.stringify(progressData))
};

// INITIAL RENDER

renderDashboard();

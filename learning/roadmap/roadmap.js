
// ==========================================
// ALGOVISTA - LEARNING ROADMAP
// ==========================================


// ==========================================
// 1. ROADMAP TOPICS
// ==========================================

const roadmapStages = [
    {
        id: 1,
        title: "FOUNDATIONS",
        subtitle: "Build your programming and problem-solving base.",
        topics: [
            {
                id: "programming",
                name: "Programming Basics",
                description: "Understand variables, data types, operators, conditions and loops.",
                difficulty: "Beginner",
                duration: "3-4 hours",
                prerequisites: "No prerequisites.",
                concepts: ["Variables and data types", "If-else conditions", "Loops", "Methods and functions", "Basic input and output"],
                checklist: ["Understand variables and data types", "Write conditional statements", "Practice loops", "Create simple methods"]
            },
            {
                id: "arrays-intro",
                name: "Introduction to Problem Solving",
                description: "Learn how to break a problem into smaller steps and develop a logical solution.",
                difficulty: "Beginner",
                duration: "2-3 hours",
                prerequisites: "Programming Basics.",
                concepts: ["Understanding a problem", "Breaking problems into steps", "Writing pseudocode", "Dry runs", "Edge cases"],
                checklist: ["Understand problem statements", "Write pseudocode", "Perform dry runs", "Identify edge cases"]
            },
            {
                id: "time-complexity",
                name: "Time Complexity",
                description: "Understand how the running time of an algorithm changes with input size.",
                difficulty: "Beginner",
                duration: "2-3 hours",
                prerequisites: "Programming Basics.",
                concepts: ["Big O notation", "Best, average and worst cases", "Constant and linear time", "Logarithmic time", "Nested loops"],
                checklist: ["Understand Big O", "Analyze single loops", "Analyze nested loops", "Recognize common complexities"]
            },
            {
                id: "space-complexity",
                name: "Space Complexity",
                description: "Learn how much extra memory an algorithm needs.",
                difficulty: "Beginner",
                duration: "1-2 hours",
                prerequisites: "Time Complexity.",
                concepts: ["Auxiliary space", "Input space", "Variables and arrays", "Recursive stack space"],
                checklist: ["Understand auxiliary space", "Analyze extra arrays", "Understand recursion stack"]
            }
        ]
    },
    {
        id: 2,
        title: "LINEAR DATA STRUCTURES",
        subtitle: "Learn how data is stored and accessed.",
        topics: [
            {
                id: "arrays",
                name: "Arrays",
                description: "Store elements in contiguous positions and learn how to manipulate them.",
                difficulty: "Beginner",
                duration: "4-5 hours",
                prerequisites: "Programming Basics.",
                concepts: ["Array traversal", "Insertion and deletion", "Searching", "Reversing arrays", "Two-dimensional arrays"],
                checklist: ["Traverse an array", "Find minimum and maximum", "Reverse an array", "Solve 2D array problems"]
            },
            {
                id: "strings",
                name: "Strings",
                description: "Work with sequences of characters and solve common string problems.",
                difficulty: "Beginner",
                duration: "3-4 hours",
                prerequisites: "Arrays.",
                concepts: ["String traversal", "Character frequency", "Palindromes", "Anagrams", "String manipulation"],
                checklist: ["Reverse a string", "Check a palindrome", "Count character frequency", "Solve anagram problems"]
            },
            {
                id: "linked-lists",
                name: "Linked Lists",
                description: "Understand nodes, pointers and dynamic data structures.",
                difficulty: "Intermediate",
                duration: "5-6 hours",
                prerequisites: "Arrays and references.",
                concepts: ["Singly linked lists", "Doubly linked lists", "Insertion and deletion", "Reversal", "Slow and fast pointers"],
                checklist: ["Create a linked list", "Insert and delete nodes", "Reverse a linked list", "Find the middle node"]
            },
            {
                id: "stacks",
                name: "Stacks",
                description: "Understand the Last In, First Out data structure.",
                difficulty: "Beginner",
                duration: "3 hours",
                prerequisites: "Arrays or Linked Lists.",
                concepts: ["Push and pop", "Peek", "Stack implementation", "Balanced parentheses", "Monotonic stacks"],
                checklist: ["Implement a stack", "Understand LIFO", "Solve balanced parentheses", "Practice stack problems"]
            },
            {
                id: "queues",
                name: "Queues",
                description: "Learn the First In, First Out approach to storing elements.",
                difficulty: "Beginner",
                duration: "3 hours",
                prerequisites: "Arrays or Linked Lists.",
                concepts: ["Enqueue and dequeue", "Circular queues", "Deque", "Priority queues"],
                checklist: ["Implement a queue", "Understand FIFO", "Learn circular queues", "Practice queue problems"]
            }
        ]
    },
    {
        id: 3,
        title: "SEARCHING & SORTING",
        subtitle: "Find elements efficiently and organize data.",
        topics: [
            {
                id: "linear-search",
                name: "Linear Search",
                description: "Search for an element by checking each item one by one.",
                difficulty: "Beginner",
                duration: "1 hour",
                prerequisites: "Arrays.",
                concepts: ["Sequential traversal", "Target comparison", "Best and worst cases"],
                checklist: ["Implement Linear Search", "Find an element", "Analyze its complexity"]
            },
            {
                id: "binary-search",
                name: "Binary Search",
                description: "Search efficiently by repeatedly dividing a sorted search range.",
                difficulty: "Intermediate",
                duration: "3-4 hours",
                prerequisites: "Arrays and sorted data.",
                concepts: ["Low, high and mid", "Search space reduction", "Binary Search variations", "Boundary conditions"],
                checklist: ["Implement Binary Search", "Understand low and high", "Find first and last occurrence", "Practice variations"]
            },
            {
                id: "bubble-sort",
                name: "Bubble Sort",
                description: "Sort elements by repeatedly swapping adjacent elements in the wrong order.",
                difficulty: "Beginner",
                duration: "1-2 hours",
                prerequisites: "Arrays and loops.",
                concepts: ["Adjacent comparisons", "Swapping", "Passes", "Optimized Bubble Sort"],
                checklist: ["Implement Bubble Sort", "Dry run an example", "Understand its complexity"]
            },
            {
                id: "selection-sort",
                name: "Selection Sort",
                description: "Repeatedly select the smallest remaining element and place it in position.",
                difficulty: "Beginner",
                duration: "1-2 hours",
                prerequisites: "Arrays and loops.",
                concepts: ["Finding minimum", "Swapping", "Sorted and unsorted portions"],
                checklist: ["Implement Selection Sort", "Perform a dry run", "Understand its complexity"]
            },
            {
                id: "insertion-sort",
                name: "Insertion Sort",
                description: "Build a sorted portion by inserting each element into its correct position.",
                difficulty: "Beginner",
                duration: "1-2 hours",
                prerequisites: "Arrays and loops.",
                concepts: ["Sorted portion", "Shifting elements", "Key element", "Nearly sorted arrays"],
                checklist: ["Implement Insertion Sort", "Understand shifting", "Analyze best and worst cases"]
            },
            {
                id: "advanced-sorting",
                name: "Advanced Sorting",
                description: "Explore efficient sorting techniques for larger inputs.",
                difficulty: "Advanced",
                duration: "5-6 hours",
                prerequisites: "Basic sorting algorithms and recursion.",
                concepts: ["Merge Sort", "Quick Sort", "Heap Sort", "Bucket Sort", "Partitioning and merging"],
                checklist: ["Implement Merge Sort", "Understand Quick Sort partitioning", "Learn Heap Sort", "Compare sorting complexities"]
            }
        ]
    },
    {
        id: 4,
        title: "RECURSION & BACKTRACKING",
        subtitle: "Solve problems by breaking them into smaller problems.",
        topics: [
            {
                id: "recursion",
                name: "Recursion Basics",
                description: "Understand functions that solve a problem by calling themselves.",
                difficulty: "Intermediate",
                duration: "4-5 hours",
                prerequisites: "Methods, functions and conditions.",
                concepts: ["Base case", "Recursive case", "Call stack", "Recursion tree", "Recursive arrays"],
                checklist: ["Identify base cases", "Write simple recursive functions", "Dry run recursive calls", "Solve factorial and sum problems"]
            },
            {
                id: "backtracking",
                name: "Backtracking",
                description: "Explore possible choices and undo decisions when a path does not work.",
                difficulty: "Advanced",
                duration: "5-6 hours",
                prerequisites: "Recursion.",
                concepts: ["Choose and explore", "Undo choices", "Decision trees", "Permutations", "Combinations"],
                checklist: ["Understand the backtracking pattern", "Generate subsets", "Generate permutations", "Solve a maze problem"]
            }
        ]
    },
    {
        id: 5,
        title: "NON-LINEAR DATA STRUCTURES",
        subtitle: "Explore hierarchical and connected data.",
        topics: [
            {
                id: "trees",
                name: "Trees",
                description: "Learn hierarchical data structures and tree traversal techniques.",
                difficulty: "Intermediate",
                duration: "4-5 hours",
                prerequisites: "Recursion and Linked Lists.",
                concepts: ["Root and leaf nodes", "Binary trees", "Tree height and depth", "Preorder, inorder and postorder"],
                checklist: ["Understand tree terminology", "Create a binary tree", "Perform tree traversals", "Find height of a tree"]
            },
            {
                id: "bst",
                name: "Binary Search Trees",
                description: "Use an ordered binary tree for efficient searching and insertion.",
                difficulty: "Intermediate",
                duration: "3-4 hours",
                prerequisites: "Trees.",
                concepts: ["BST property", "Search", "Insertion", "Deletion", "Minimum and maximum"],
                checklist: ["Understand BST ordering", "Implement search", "Implement insertion", "Learn deletion"]
            },
            {
                id: "heaps",
                name: "Heaps",
                description: "Understand complete binary trees that follow heap ordering.",
                difficulty: "Intermediate",
                duration: "3-4 hours",
                prerequisites: "Trees and Arrays.",
                concepts: ["Min heap", "Max heap", "Heapify", "Insertion", "Heap Sort"],
                checklist: ["Understand heap properties", "Implement insertion", "Understand heapify", "Practice Heap Sort"]
            },
            {
                id: "tries",
                name: "Tries",
                description: "Store strings efficiently using a tree of characters.",
                difficulty: "Advanced",
                duration: "3 hours",
                prerequisites: "Trees and Strings.",
                concepts: ["Trie nodes", "Prefix search", "Insertion", "Search", "Word deletion"],
                checklist: ["Understand Trie structure", "Insert words", "Search for words", "Implement prefix search"]
            },
            {
                id: "graphs",
                name: "Graphs",
                description: "Represent relationships and connections between different vertices.",
                difficulty: "Advanced",
                duration: "6-8 hours",
                prerequisites: "Trees, Queues and Stacks.",
                concepts: ["Vertices and edges", "Adjacency matrix", "Adjacency list", "BFS", "DFS"],
                checklist: ["Represent a graph", "Implement BFS", "Implement DFS", "Understand directed and undirected graphs"]
            }
        ]
    },
    {
        id: 6,
        title: "PROBLEM-SOLVING TECHNIQUES",
        subtitle: "Learn patterns that make solutions more efficient.",
        topics: [
            {
                id: "hashing",
                name: "Hashing",
                description: "Use hash-based data structures for efficient lookup and frequency counting.",
                difficulty: "Intermediate",
                duration: "3-4 hours",
                prerequisites: "Arrays and basic data structures.",
                concepts: ["Hash functions", "Hash maps", "Hash sets", "Collisions", "Frequency counting"],
                checklist: ["Understand hashing", "Use a HashMap", "Use a HashSet", "Solve frequency problems"]
            },
            {
                id: "greedy",
                name: "Greedy Algorithms",
                description: "Make locally optimal choices to solve problems where the greedy strategy works.",
                difficulty: "Advanced",
                duration: "4-5 hours",
                prerequisites: "Sorting and basic problem-solving.",
                concepts: ["Greedy choice", "Activity selection", "Interval problems", "Optimal substructure"],
                checklist: ["Understand greedy choices", "Solve activity selection", "Practice interval problems", "Recognize when greedy works"]
            },
            {
                id: "dynamic-programming",
                name: "Dynamic Programming",
                description: "Reuse solutions to overlapping subproblems instead of solving them repeatedly.",
                difficulty: "Advanced",
                duration: "7-9 hours",
                prerequisites: "Recursion and arrays.",
                concepts: ["Overlapping subproblems", "Memoization", "Tabulation", "State transitions", "Knapsack and subsequences"],
                checklist: ["Identify overlapping subproblems", "Write memoization solutions", "Convert to tabulation", "Solve basic DP problems"]
            }
        ]
    },
    {
        id: 7,
        title: "ADVANCED PRACTICE",
        subtitle: "Combine your knowledge and solve challenging problems.",
        topics: [
            {
                id: "graph-algorithms",
                name: "Advanced Graph Algorithms",
                description: "Explore shortest paths, spanning trees and graph connectivity.",
                difficulty: "Advanced",
                duration: "6-8 hours",
                prerequisites: "Graphs and priority queues.",
                concepts: ["Dijkstra's algorithm", "Topological sorting", "Minimum spanning trees", "Disjoint Set Union", "Cycle detection"],
                checklist: ["Implement Dijkstra's algorithm", "Understand topological sorting", "Study minimum spanning trees", "Practice DSU"]
            },
            {
                id: "advanced-dp",
                name: "Advanced Dynamic Programming",
                description: "Solve more complex optimization and sequence problems using DP.",
                difficulty: "Advanced",
                duration: "6-8 hours",
                prerequisites: "Dynamic Programming.",
                concepts: ["Longest Common Subsequence", "Longest Increasing Subsequence", "Grid DP", "Space optimization"],
                checklist: ["Solve LCS", "Solve LIS", "Practice grid DP", "Optimize DP space"]
            },
            {
                id: "mixed-practice",
                name: "Mixed DSA Practice",
                description: "Apply your knowledge to problems that combine multiple DSA concepts.",
                difficulty: "Advanced",
                duration: "Ongoing",
                prerequisites: "Previous roadmap stages.",
                concepts: ["Pattern recognition", "Problem decomposition", "Complexity analysis", "Edge cases", "Timed practice"],
                checklist: ["Solve array and string problems", "Solve tree and graph problems", "Practice mixed questions", "Explain your solutions"]
            }
        ]
    }
];


// ==========================================
// 2. SKILL CHECKLIST
// ==========================================

const skillItems = [
    "I can dry run code without help.",
    "I can identify the base case in recursion.",
    "I can analyze time complexity.",
    "I can explain space complexity.",
    "I can implement arrays and linked lists.",
    "I can use stacks and queues.",
    "I can implement searching algorithms.",
    "I can compare sorting algorithms.",
    "I can traverse trees using DFS and BFS.",
    "I can represent and traverse graphs.",
    "I can recognize greedy problem patterns.",
    "I can identify overlapping subproblems in DP."
];


// ==========================================
// 3. SAVED PROGRESS
// ==========================================

const STORAGE_KEY = "algovistaRoadmapProgress";

function loadProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            return {
                completed: Array.isArray(parsed.completed) ? parsed.completed : [],
                skills: Array.isArray(parsed.skills) ? parsed.skills : [],
                checklists: parsed.checklists && typeof parsed.checklists === "object"
                    ? parsed.checklists
                    : {}
            };
        }
    } catch (error) {
        console.warn("Could not load roadmap progress.", error);
    }

    return {
        completed: [],
        skills: [],
        checklists: {}
    };
}

let progress = loadProgress();

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        alert("Your browser could not save progress. Check your storage settings.");
    }
}

function getAllTopics() {
    const all = [];

    roadmapStages.forEach(function(stage) {
        stage.topics.forEach(function(topic) {
            all.push({
                ...topic,
                stageId: stage.id,
                stageTitle: stage.title
            });
        });
    });

    return all;
}

const allTopics = getAllTopics();

function isCompleted(topicId) {
    return progress.completed.includes(topicId);
}

function getNextTopic() {
    return allTopics.find(function(topic) {
        return !isCompleted(topic.id);
    }) || null;
}


// ==========================================
// 4. OVERALL PROGRESS
// ==========================================

function updateProgress() {
    const total = allTopics.length;
    const completed = progress.completed.length;
    const remaining = total - completed;
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("overall-percent").textContent =
        percentage + "%";

    document.getElementById("overall-progress").style.width =
        percentage + "%";

    document.getElementById("completed-count").textContent =
        completed;

    document.getElementById("remaining-count").textContent =
        remaining;

    let startedStages = 0;

    roadmapStages.forEach(function(stage) {
        const hasProgress = stage.topics.some(function(topic) {
            return isCompleted(topic.id);
        });

        if (hasProgress) {
            startedStages++;
        }
    });

    document.getElementById("stage-count").textContent =
        startedStages + "/" + roadmapStages.length;

    updateNextTopic();
}

function updateNextTopic() {
    const next = getNextTopic();
    const name = document.getElementById("next-topic-name");
    const description = document.getElementById("next-topic-description");
    const meta = document.getElementById("next-topic-meta");
    const button = document.getElementById("next-topic-button");

    if (!next) {
        name.textContent = "ROADMAP COMPLETED!";
        description.textContent =
            "You have completed every topic in this learning path. Great work!";
        meta.textContent = "ALL STAGES COMPLETED";
        button.textContent = "REVISIT TOPICS ↗";
        button.onclick = function() {
            document.getElementById("roadmap").scrollIntoView({
                behavior: "smooth"
            });
        };

        return;
    }

    name.textContent = next.name;
    description.textContent = next.description;
    meta.textContent =
        next.stageTitle + " · " + next.difficulty.toUpperCase();

    button.textContent = "VIEW TOPIC ↗";

    button.onclick = function() {
        openTopic(next.id);
    };
}


// ==========================================
// 5. STAGE FILTER OPTIONS
// ==========================================

const stageFilter = document.getElementById("stage-filter");

roadmapStages.forEach(function(stage) {
    const option = document.createElement("option");
    option.value = stage.id;
    option.textContent = "Stage " + stage.id + " - " + stage.title;

    stageFilter.appendChild(option);
});


// ==========================================
// 6. DISPLAY ROADMAP
// ==========================================

const roadmapContainer = document.getElementById("roadmap-container");

const searchInput = document.getElementById("topic-search");
const difficultyFilter = document.getElementById("difficulty-filter");
const statusFilter = document.getElementById("status-filter");

function displayRoadmap() {
    roadmapContainer.innerHTML = "";

    const search = searchInput.value.toLowerCase().trim();
    const selectedStage = stageFilter.value;
    const selectedDifficulty = difficultyFilter.value;
    const selectedStatus = statusFilter.value;

    const nextTopic = getNextTopic();
    let visibleTopicCount = 0;

    roadmapStages.forEach(function(stage) {
        if (
            selectedStage !== "all" &&
            Number(selectedStage) !== stage.id
        ) {
            return;
        }

        const matchingTopics = stage.topics.filter(function(topic) {
            const matchesSearch =
                topic.name.toLowerCase().includes(search) ||
                topic.description.toLowerCase().includes(search) ||
                topic.concepts.join(" ").toLowerCase().includes(search);

            const matchesDifficulty =
                selectedDifficulty === "all" ||
                topic.difficulty === selectedDifficulty;

            const completed = isCompleted(topic.id);

            const matchesStatus =
                selectedStatus === "all" ||
                (selectedStatus === "completed" && completed) ||
                (selectedStatus === "pending" && !completed);

            return matchesSearch && matchesDifficulty && matchesStatus;
        });

        if (matchingTopics.length === 0) {
            return;
        }

        visibleTopicCount += matchingTopics.length;

        const completedInStage = stage.topics.filter(function(topic) {
            return isCompleted(topic.id);
        }).length;

        const stagePercentage = Math.round(
            (completedInStage / stage.topics.length) * 100
        );

        const stageCard = document.createElement("section");
        stageCard.className = "stage-card";

        stageCard.innerHTML = `
            <div class="stage-header">
                <div class="stage-heading-left">
                    <span class="stage-number">0${stage.id}</span>
                    <div>
                        <h3>${stage.title}</h3>
                        <p>${stage.subtitle}</p>
                    </div>
                </div>

                <div class="stage-progress">
                    <strong>${stagePercentage}%</strong>
                    ${completedInStage}/${stage.topics.length} DONE
                </div>
            </div>

            <div class="stage-topics"></div>
        `;

        const topicGrid = stageCard.querySelector(".stage-topics");

        matchingTopics.forEach(function(topic) {
            const completed = isCompleted(topic.id);
            const isNext = nextTopic && nextTopic.id === topic.id;

            const topicCard = document.createElement("article");

            topicCard.className = "topic-card";

            if (completed) {
                topicCard.classList.add("completed");
            }

            if (isNext) {
                topicCard.classList.add("next-up");
            }

            const originalIndex = allTopics.findIndex(function(item) {
                return item.id === topic.id;
            });

            let statusText = "PENDING";

            if (completed) {
                statusText = "COMPLETED";
            } else if (isNext) {
                statusText = "NEXT UP";
            }

            topicCard.innerHTML = `
                <div class="topic-card-top">
                    <span class="topic-number">
                        TOPIC ${String(originalIndex + 1).padStart(2, "0")}
                    </span>
                    <span class="topic-status">${statusText}</span>
                </div>

                <h4>${topic.name}</h4>

                <p>${topic.description}</p>

                <div class="topic-meta">
                    <span class="topic-difficulty">${topic.difficulty.toUpperCase()}</span>
                    <span class="topic-duration">${topic.duration.toUpperCase()}</span>
                </div>

                <div class="topic-actions">
                    <button class="details-button" type="button">
                        VIEW DETAILS ↗
                    </button>

                    <button class="mark-button" type="button">
                        ${completed ? "MARK PENDING" : "MARK DONE"}
                    </button>
                </div>
            `;

            topicCard.querySelector(".details-button").addEventListener(
                "click",
                function() {
                    openTopic(topic.id);
                }
            );

            topicCard.querySelector(".mark-button").addEventListener(
                "click",
                function() {
                    toggleComplete(topic.id);
                }
            );

            topicGrid.appendChild(topicCard);
        });

        roadmapContainer.appendChild(stageCard);
    });

    document.getElementById("no-topics").hidden =
        visibleTopicCount !== 0;
}

searchInput.addEventListener("input", displayRoadmap);
stageFilter.addEventListener("change", displayRoadmap);
difficultyFilter.addEventListener("change", displayRoadmap);
statusFilter.addEventListener("change", displayRoadmap);


// ==========================================
// 7. MARK TOPIC COMPLETED
// ==========================================

function toggleComplete(topicId) {
    if (isCompleted(topicId)) {
        progress.completed = progress.completed.filter(function(id) {
            return id !== topicId;
        });
    } else {
        progress.completed.push(topicId);
    }

    saveProgress();
    updateProgress();
    displayRoadmap();

    if (document.getElementById("topic-modal").classList.contains("open")) {
        updateModalCompleteButton(topicId);
    }
}


// ==========================================
// 8. TOPIC DETAILS MODAL
// ==========================================

const modal = document.getElementById("topic-modal");
let selectedTopicId = null;

function openTopic(topicId) {
    const topic = allTopics.find(function(item) {
        return item.id === topicId;
    });

    if (!topic) {
        return;
    }

    selectedTopicId = topicId;

    document.getElementById("modal-stage").textContent =
        "STAGE 0" + topic.stageId + " / " + topic.stageTitle;

    document.getElementById("modal-title").textContent =
        topic.name;

    document.getElementById("modal-description").textContent =
        topic.description;

    document.getElementById("modal-difficulty").textContent =
        topic.difficulty.toUpperCase();

    document.getElementById("modal-duration").textContent =
        topic.duration.toUpperCase();

    document.getElementById("modal-prerequisites").textContent =
        topic.prerequisites;

    const conceptList = document.getElementById("modal-concepts");
    conceptList.innerHTML = "";

    topic.concepts.forEach(function(concept) {
        const li = document.createElement("li");
        li.textContent = concept;
        conceptList.appendChild(li);
    });

    displayTopicChecklist(topic);
    updateModalCompleteButton(topicId);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function displayTopicChecklist(topic) {
    const container = document.getElementById("modal-checklist");
    container.innerHTML = "";

    if (!progress.checklists[topic.id]) {
        progress.checklists[topic.id] = [];
    }

    topic.checklist.forEach(function(item, index) {
        const label = document.createElement("label");
        label.className = "modal-check";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked =
            progress.checklists[topic.id].includes(index);

        const text = document.createElement("span");
        text.textContent = item;

        checkbox.addEventListener("change", function() {
            if (checkbox.checked) {
                if (!progress.checklists[topic.id].includes(index)) {
                    progress.checklists[topic.id].push(index);
                }
            } else {
                progress.checklists[topic.id] =
                    progress.checklists[topic.id].filter(function(savedIndex) {
                        return savedIndex !== index;
                    });
            }

            saveProgress();
        });

        label.appendChild(checkbox);
        label.appendChild(text);

        container.appendChild(label);
    });
}

function updateModalCompleteButton(topicId) {
    const button = document.getElementById("complete-topic");

    button.textContent = isCompleted(topicId)
        ? "MARK AS PENDING"
        : "MARK AS COMPLETED";
}

document.getElementById("complete-topic").addEventListener("click", function() {
    if (selectedTopicId) {
        toggleComplete(selectedTopicId);
    }
});

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    selectedTopicId = null;
}

document.getElementById("close-modal").addEventListener("click", closeModal);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
    }
});


// ==========================================
// 9. SKILL CHECKLIST
// ==========================================

function displaySkills() {
    const grid = document.getElementById("skills-grid");
    grid.innerHTML = "";

    skillItems.forEach(function(skill, index) {
        const label = document.createElement("label");
        label.className = "skill-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = progress.skills.includes(index);

        if (checkbox.checked) {
            label.classList.add("checked");
        }

        const text = document.createElement("span");
        text.textContent = skill;

        checkbox.addEventListener("change", function() {
            if (checkbox.checked) {
                if (!progress.skills.includes(index)) {
                    progress.skills.push(index);
                }

                label.classList.add("checked");
            } else {
                progress.skills = progress.skills.filter(function(savedIndex) {
                    return savedIndex !== index;
                });

                label.classList.remove("checked");
            }

            saveProgress();
        });

        label.appendChild(checkbox);
        label.appendChild(text);

        grid.appendChild(label);
    });
}


// ==========================================
// 10. RESET PROGRESS
// ==========================================

document.getElementById("reset-progress").addEventListener("click", function() {
    const shouldReset = confirm(
        "Are you sure you want to reset all roadmap progress and skill checklists?"
    );

    if (!shouldReset) {
        return;
    }

    progress = {
        completed: [],
        skills: [],
        checklists: {}
    };

    saveProgress();
    updateProgress();
    displayRoadmap();
    displaySkills();

    closeModal();
});


// ==========================================
// 11. INITIALIZE PAGE
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

updateProgress();
displayRoadmap();
displaySkills();

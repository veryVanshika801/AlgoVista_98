
/* ==========================================
   ALGOVISTA - TRIES MODULE
========================================== */


// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const wordInput = document.getElementById("word-input");
const searchInput = document.getElementById("search-input");
const prefixInput = document.getElementById("prefix-input");
const deleteInput = document.getElementById("delete-input");

const insertBtn = document.getElementById("insert-btn");
const searchBtn = document.getElementById("search-btn");
const prefixBtn = document.getElementById("prefix-btn");
const autocompleteBtn = document.getElementById("autocomplete-btn");
const deleteBtn = document.getElementById("delete-btn");

const sampleBtn = document.getElementById("sample-btn");
const clearBtn = document.getElementById("clear-btn");

const wordCount = document.getElementById("word-count");
const nodeCount = document.getElementById("node-count");
const maxLength = document.getElementById("max-length");
const lastOperation = document.getElementById("last-operation");

const trieVisualization = document.getElementById("trie-visualization");
const storedWords = document.getElementById("stored-words");
const storedCount = document.getElementById("stored-count");
const suggestions = document.getElementById("suggestions");

const outputTitle = document.getElementById("output-title");
const outputMessage = document.getElementById("output-message");
const stepsContainer = document.getElementById("steps-container");


// ==========================================
// 2. TRIE NODE CLASS
// ==========================================

class TrieNode {

    constructor() {

        this.children = new Map();

        this.isEndOfWord = false;

    }

}


// ==========================================
// 3. TRIE CLASS
// ==========================================

class Trie {

    constructor() {

        this.root = new TrieNode();

        this.totalWords = 0;

    }


    // ======================================
    // INSERT A WORD
    // ======================================

    insert(word) {

        let current = this.root;

        let steps = [];

        for (let i = 0; i < word.length; i++) {

            let character = word[i];

            if (!current.children.has(character)) {

                current.children.set(
                    character,
                    new TrieNode()
                );

                steps.push(
                    "Create a new node for character '" +
                    character + "'."
                );

            } else {

                steps.push(
                    "Character '" + character +
                    "' already exists. Follow the existing node."
                );

            }

            current = current.children.get(character);

        }

        if (current.isEndOfWord) {

            return {
                success: false,
                message: "This word is already stored.",
                steps: steps
            };

        }

        current.isEndOfWord = true;

        this.totalWords++;

        steps.push(
            "Mark the final node as the end of the word."
        );

        return {
            success: true,
            message: word + " was inserted successfully.",
            steps: steps
        };

    }


    // ======================================
    // SEARCH A COMPLETE WORD
    // ======================================

    search(word) {

        let current = this.root;

        let steps = [];

        for (let i = 0; i < word.length; i++) {

            let character = word[i];

            if (!current.children.has(character)) {

                steps.push(
                    "Character '" + character +
                    "' was not found. The search stops."
                );

                return {
                    found: false,
                    steps: steps
                };

            }

            steps.push(
                "Follow the node for '" + character + "'."
            );

            current = current.children.get(character);

        }

        if (current.isEndOfWord) {

            steps.push(
                "The final node has an end-of-word marker."
            );

            return {
                found: true,
                steps: steps
            };

        }

        steps.push(
            "The character path exists, but it is not a complete word."
        );

        return {
            found: false,
            steps: steps
        };

    }


    // ======================================
    // CHECK WHETHER A PREFIX EXISTS
    // ======================================

    startsWith(prefix) {

        let current = this.root;

        let steps = [];

        for (let i = 0; i < prefix.length; i++) {

            let character = prefix[i];

            if (!current.children.has(character)) {

                steps.push(
                    "Character '" + character +
                    "' was not found. The prefix does not exist."
                );

                return {
                    found: false,
                    steps: steps
                };

            }

            current = current.children.get(character);

            steps.push(
                "Follow character '" + character + "'."
            );

        }

        steps.push(
            "All prefix characters were found."
        );

        return {
            found: true,
            steps: steps
        };

    }


    // ======================================
    // DELETE A WORD
    // ======================================

    delete(word) {

        let steps = [];

        let result = this.deleteHelper(
            this.root,
            word,
            0,
            steps
        );

        if (!result.deleted) {

            return {
                success: false,
                message: result.message,
                steps: steps
            };

        }

        this.totalWords--;

        return {
            success: true,
            message: word + " was deleted successfully.",
            steps: steps
        };

    }


    // ======================================
    // RECURSIVE DELETE HELPER
    // ======================================

    deleteHelper(current, word, index, steps) {

        if (index === word.length) {

            if (!current.isEndOfWord) {

                steps.push(
                    "The path exists, but the complete word is not stored."
                );

                return {
                    deleted: false,
                    removeNode: false,
                    message: "Word not found."
                };

            }

            current.isEndOfWord = false;

            steps.push(
                "Remove the end-of-word marker."
            );

            return {
                deleted: true,
                removeNode: current.children.size === 0,
                message: "Word deleted."
            };

        }

        let character = word[index];

        if (!current.children.has(character)) {

            steps.push(
                "Character '" + character +
                "' was not found."
            );

            return {
                deleted: false,
                removeNode: false,
                message: "Word not found."
            };

        }

        steps.push(
            "Follow character '" + character + "'."
        );

        let child = current.children.get(character);

        let result = this.deleteHelper(
            child,
            word,
            index + 1,
            steps
        );

        if (!result.deleted) {

            return {
                deleted: false,
                removeNode: false,
                message: result.message
            };

        }

        if (result.removeNode) {

            current.children.delete(character);

            steps.push(
                "Remove unused node '" + character + "'."
            );

        }

        return {
            deleted: true,
            removeNode:
                current.children.size === 0 &&
                !current.isEndOfWord,
            message: "Word deleted."
        };

    }


    // ======================================
    // FIND ALL WORDS
    // ======================================

    getAllWords() {

        let words = [];

        this.collectWords(
            this.root,
            "",
            words
        );

        return words.sort();

    }


    // ======================================
    // RECURSIVE WORD COLLECTION
    // ======================================

    collectWords(current, prefix, words) {

        if (current.isEndOfWord) {

            words.push(prefix);

        }

        let characters = Array.from(
            current.children.keys()
        ).sort();

        for (let character of characters) {

            let child = current.children.get(character);

            this.collectWords(
                child,
                prefix + character,
                words
            );

        }

    }


    // ======================================
    // AUTOCOMPLETE
    // ======================================

    autocomplete(prefix) {

        let current = this.root;

        let steps = [];

        for (let i = 0; i < prefix.length; i++) {

            let character = prefix[i];

            if (!current.children.has(character)) {

                return {
                    found: false,
                    words: [],
                    steps: [
                        "The prefix '" + prefix +
                        "' does not exist in the Trie."
                    ]
                };

            }

            current = current.children.get(character);

            steps.push(
                "Follow character '" + character + "'."
            );

        }

        let words = [];

        this.collectWords(
            current,
            prefix,
            words
        );

        steps.push(
            "Collect all complete words below this prefix."
        );

        return {
            found: true,
            words: words,
            steps: steps
        };

    }


    // ======================================
    // COUNT ALL NODES
    // ======================================

    countNodes(current = this.root) {

        let count = 1;

        for (let child of current.children.values()) {

            count += this.countNodes(child);

        }

        return count;

    }


    // ======================================
    // FIND MAXIMUM WORD LENGTH
    // ======================================

    getMaximumLength() {

        let words = this.getAllWords();

        let maximum = 0;

        for (let word of words) {

            if (word.length > maximum) {

                maximum = word.length;

            }

        }

        return maximum;

    }

}


// ==========================================
// 4. CREATE TRIE
// ==========================================

let trie = new Trie();

let activePrefixes = new Set();


// ==========================================
// 5. VALIDATE WORD INPUT
// ==========================================

function getValidWord(inputElement) {

    let word = inputElement.value.trim().toLowerCase();

    if (word === "") {

        showMessage(
            "EMPTY INPUT",
            "Enter a word before performing this operation."
        );

        return null;

    }

    if (!/^[a-z]+$/.test(word)) {

        showMessage(
            "INVALID INPUT",
            "Use letters from A to Z only. Spaces, numbers and special characters are not supported."
        );

        return null;

    }

    return word;

}


// ==========================================
// 6. SHOW OPERATION MESSAGE
// ==========================================

function showMessage(title, message, steps = []) {

    outputTitle.textContent = title;

    outputMessage.textContent = message;

    stepsContainer.innerHTML = "";

    if (steps.length === 0) {

        let empty = document.createElement("span");

        empty.textContent = "NO ADDITIONAL STEPS.";

        stepsContainer.appendChild(empty);

        return;

    }

    steps.forEach(function(step, index) {

        let item = document.createElement("div");

        item.className = "step-item";

        item.textContent = (index + 1) + ". " + step;

        stepsContainer.appendChild(item);

    });

}


// ==========================================
// 7. INSERT WORD
// ==========================================

function insertWord() {

    let word = getValidWord(wordInput);

    if (word === null) {
        return;
    }

    let result = trie.insert(word);

    activePrefixes = getPrefixes(word);

    if (result.success) {

        lastOperation.textContent = "INSERT";

        showMessage(
            "WORD INSERTED",
            result.message,
            result.steps
        );

    } else {

        lastOperation.textContent = "INSERT";

        showMessage(
            "ALREADY EXISTS",
            result.message,
            result.steps
        );

    }

    wordInput.value = "";

    renderEverything();

}


// ==========================================
// 8. SEARCH WORD
// ==========================================

function searchWord() {

    let word = getValidWord(searchInput);

    if (word === null) {
        return;
    }

    let result = trie.search(word);

    activePrefixes = getPrefixes(word);

    if (result.found) {

        lastOperation.textContent = "SEARCH";

        showMessage(
            "WORD FOUND",
            word + " exists as a complete word in the Trie.",
            result.steps
        );

    } else {

        lastOperation.textContent = "SEARCH";

        showMessage(
            "WORD NOT FOUND",
            word + " is not stored as a complete word.",
            result.steps
        );

    }

    renderEverything();

}


// ==========================================
// 9. PREFIX SEARCH
// ==========================================

function searchPrefix() {

    let prefix = getValidWord(prefixInput);

    if (prefix === null) {
        return;
    }

    let result = trie.startsWith(prefix);

    activePrefixes = getPrefixes(prefix);

    if (result.found) {

        let matchingWords = trie.autocomplete(prefix).words;

        showMessage(
            "PREFIX FOUND",
            "The prefix '" + prefix +
            "' exists. Matching words: " +
            matchingWords.length + ".",
            result.steps
        );

    } else {

        showMessage(
            "PREFIX NOT FOUND",
            "No stored word begins with '" + prefix + "'.",
            result.steps
        );

    }

    lastOperation.textContent = "PREFIX";

    renderEverything();

}


// ==========================================
// 10. AUTOCOMPLETE
// ==========================================

function autocompleteWords() {

    let prefix = getValidWord(prefixInput);

    if (prefix === null) {
        return;
    }

    let result = trie.autocomplete(prefix);

    activePrefixes = getPrefixes(prefix);

    suggestions.innerHTML = "";

    if (!result.found || result.words.length === 0) {

        showMessage(
            "NO SUGGESTIONS",
            "No stored words begin with '" + prefix + "'.",
            result.steps
        );

        let empty = document.createElement("span");

        empty.className = "empty-message";

        empty.textContent = "No matching words.";

        suggestions.appendChild(empty);

    } else {

        result.words.forEach(function(word) {

            let chip = document.createElement("button");

            chip.className = "suggestion-chip";

            chip.textContent = word;

            chip.addEventListener("click", function() {

                searchInput.value = word;

                searchWord();

            });

            suggestions.appendChild(chip);

        });

        showMessage(
            "AUTOCOMPLETE RESULTS",
            result.words.length +
            " word(s) begin with '" + prefix + "'.",
            result.steps
        );

    }

    lastOperation.textContent = "AUTOCOMPLETE";

    renderEverything();

}


// ==========================================
// 11. DELETE WORD
// ==========================================

function deleteWord() {

    let word = getValidWord(deleteInput);

    if (word === null) {
        return;
    }

    let result = trie.delete(word);

    activePrefixes = new Set();

    if (result.success) {

        lastOperation.textContent = "DELETE";

        showMessage(
            "WORD DELETED",
            result.message,
            result.steps
        );

    } else {

        lastOperation.textContent = "DELETE";

        showMessage(
            "DELETE FAILED",
            result.message,
            result.steps
        );

    }

    deleteInput.value = "";

    renderEverything();

}


// ==========================================
// 12. GET PREFIXES OF A WORD
// ==========================================

function getPrefixes(word) {

    let prefixes = new Set();

    prefixes.add("");

    let current = "";

    for (let i = 0; i < word.length; i++) {

        current += word[i];

        prefixes.add(current);

    }

    return prefixes;

}


// ==========================================
// 13. RENDER ONE TRIE NODE
// ==========================================

function createTrieNode(
    current,
    character,
    prefix,
    isRoot = false
) {

    let node = document.createElement("div");

    node.className = "trie-node";

    if (isRoot) {

        node.classList.add("root-node");

    }

    if (current.isEndOfWord) {

        node.classList.add("end-node");

    }

    if (activePrefixes.has(prefix)) {

        node.classList.add("active-node");

    }


    // Node character

    let content = document.createElement("div");

    content.className = "trie-node-content";

    content.textContent = isRoot ? "ROOT" : character;

    if (isRoot) {

        content.style.width = "62px";

        content.style.borderRadius = "5px";

        content.style.fontSize = "11px";

    }

    node.appendChild(content);


    // End-of-word marker

    if (current.isEndOfWord) {

        let marker = document.createElement("span");

        marker.className = "end-marker";

        marker.textContent = "✓";

        content.appendChild(marker);

    }


    // Child nodes

    if (current.children.size > 0) {

        let childrenContainer = document.createElement("div");

        childrenContainer.className = "trie-children";

        let characters = Array.from(
            current.children.keys()
        ).sort();

        for (let nextCharacter of characters) {

            let child = current.children.get(nextCharacter);

            let childNode = createTrieNode(
                child,
                nextCharacter,
                prefix + nextCharacter,
                false
            );

            childrenContainer.appendChild(childNode);

        }

        node.appendChild(childrenContainer);

    }

    return node;

}


// ==========================================
// 14. RENDER TRIE TREE
// ==========================================

function renderTrie() {

    trieVisualization.innerHTML = "";

    let tree = document.createElement("div");

    tree.className = "trie-tree";

    let rootNode = createTrieNode(
        trie.root,
        "",
        "",
        true
    );

    tree.appendChild(rootNode);

    trieVisualization.appendChild(tree);

}


// ==========================================
// 15. RENDER STORED WORDS
// ==========================================

function renderStoredWords() {

    storedWords.innerHTML = "";

    let words = trie.getAllWords();

    storedCount.textContent = words.length + " WORDS";

    if (words.length === 0) {

        let empty = document.createElement("span");

        empty.className = "empty-message";

        empty.textContent = "No words stored yet.";

        storedWords.appendChild(empty);

        return;

    }

    words.forEach(function(word) {

        let chip = document.createElement("span");

        chip.className = "word-chip";

        chip.textContent = word;

        storedWords.appendChild(chip);

    });

}


// ==========================================
// 16. UPDATE STATISTICS
// ==========================================

function updateStats() {

    wordCount.textContent = trie.totalWords;

    nodeCount.textContent = trie.countNodes();

    maxLength.textContent = trie.getMaximumLength();

}


// ==========================================
// 17. RENDER EVERYTHING
// ==========================================

function renderEverything() {

    renderTrie();

    renderStoredWords();

    updateStats();

}


// ==========================================
// 18. LOAD SAMPLE WORDS
// ==========================================

function loadSample() {

    trie = new Trie();

    let sampleWords = [
        "car",
        "card",
        "care",
        "careful",
        "cat",
        "catalog",
        "dog",
        "door",
        "dove",
        "app",
        "apple",
        "apply"
    ];

    let steps = [];

    sampleWords.forEach(function(word) {

        trie.insert(word);

        steps.push("Insert the word '" + word + "'.");

    });

    activePrefixes = new Set();

    lastOperation.textContent = "SAMPLE";

    showMessage(
        "SAMPLE WORDS LOADED",
        "12 sample words have been inserted into the Trie.",
        steps
    );

    suggestions.innerHTML = "";

    let empty = document.createElement("span");

    empty.className = "empty-message";

    empty.textContent = "Enter a prefix to see suggestions.";

    suggestions.appendChild(empty);

    renderEverything();

}


// ==========================================
// 19. CLEAR TRIE
// ==========================================

function clearTrie() {

    trie = new Trie();

    activePrefixes = new Set();

    wordInput.value = "";

    searchInput.value = "";

    prefixInput.value = "";

    deleteInput.value = "";

    suggestions.innerHTML = "";

    let empty = document.createElement("span");

    empty.className = "empty-message";

    empty.textContent = "Suggestions will appear here.";

    suggestions.appendChild(empty);

    lastOperation.textContent = "CLEAR";

    showMessage(
        "TRIE CLEARED",
        "All words and character nodes have been removed."
    );

    renderEverything();

}


// ==========================================
// 20. BUTTON EVENTS
// ==========================================

insertBtn.addEventListener("click", insertWord);

searchBtn.addEventListener("click", searchWord);

prefixBtn.addEventListener("click", searchPrefix);

autocompleteBtn.addEventListener("click", autocompleteWords);

deleteBtn.addEventListener("click", deleteWord);

sampleBtn.addEventListener("click", loadSample);

clearBtn.addEventListener("click", clearTrie);


// ==========================================
// 21. ENTER KEY SUPPORT
// ==========================================

wordInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        insertWord();
    }

});

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchWord();
    }

});

prefixInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        autocompleteWords();
    }

});

deleteInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        deleteWord();
    }

});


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
                "CORRECT! The end marker tells us that a complete word ends at this node.";

        } else {

            option.classList.add("wrong");

            quizFeedback.textContent =
                "NOT QUITE. It marks the end of a complete stored word.";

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
// 23. FOOTER YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// 24. INITIAL PAGE LOAD
// ==========================================

renderEverything();

showMessage(
    "READY TO EXPLORE",
    "Insert your first word to begin building your Trie."
);

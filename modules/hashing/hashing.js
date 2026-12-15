
/* =========================================
   ALGOVISTA — HASHING LAB
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const tableSizeInput = document.getElementById("table-size");
const collisionMethod = document.getElementById("collision-method");

const keyInput = document.getElementById("key-input");
const valueInput = document.getElementById("value-input");

const insertBtn = document.getElementById("insert-btn");
const searchBtn = document.getElementById("search-btn");
const deleteBtn = document.getElementById("delete-btn");

const sampleBtn = document.getElementById("sample-btn");
const resetBtn = document.getElementById("reset-btn");

const hashTable = document.getElementById("hash-table");

const statSize = document.getElementById("stat-size");
const statElements = document.getElementById("stat-elements");
const statCollisions = document.getElementById("stat-collisions");
const statLoad = document.getElementById("stat-load");

const hashFormula = document.getElementById("hash-formula");

const visualizationStatus =
    document.getElementById("visualization-status");

const resultType = document.getElementById("result-type");
const resultOutput = document.getElementById("result-output");
const resultDetails = document.getElementById("result-details");

const calculationOutput =
    document.getElementById("calculation-output");

const challengeOptions =
    document.querySelectorAll(".challenge-option");

const challengeFeedback =
    document.getElementById("challenge-feedback");


/* =========================================
   2. HASH TABLE VARIABLES
========================================= */

let tableSize = 7;

let table = [];

let totalElements = 0;

let totalCollisions = 0;

let selectedIndex = -1;


/*
    Chaining:
    Each index contains an array of entries.

    Linear / Quadratic:
    Each index contains:
    - null for empty
    - an entry object for occupied
    - "DELETED" for deleted
*/


/* =========================================
   3. CREATE EMPTY TABLE
========================================= */

function createEmptyTable() {

    if (collisionMethod.value === "chaining") {

        table = [];

        for (let i = 0; i < tableSize; i++) {

            table.push([]);

        }

    } else {

        table = [];

        for (let i = 0; i < tableSize; i++) {

            table.push(null);

        }

    }

    totalElements = 0;

    totalCollisions = 0;

    selectedIndex = -1;

}


/* =========================================
   4. HASH FUNCTION
========================================= */

function hashFunction(key) {

    return ((key % tableSize) + tableSize) % tableSize;

}


/* =========================================
   5. SHOW RESULT
========================================= */

function showResult(type, output, details, status = "COMPLETE") {

    resultType.textContent = type;

    resultOutput.textContent = output;

    resultDetails.textContent = details;

    visualizationStatus.textContent = status;

}


/* =========================================
   6. SHOW CALCULATION
========================================= */

function showCalculation(key, index, details) {

    calculationOutput.textContent =
        "Key: " + key + "\n" +
        "Table size: " + tableSize + "\n" +
        "Hash function: h(key) = key % " + tableSize + "\n" +
        "Initial index: " + index + "\n\n" +
        details;

}


/* =========================================
   7. READ KEY
========================================= */

function getKey() {

    const keyText = keyInput.value.trim();

    if (keyText === "") {

        showResult(
            "INPUT REQUIRED",
            "Enter a key first.",
            "A key is required for this operation.",
            "WAITING"
        );

        keyInput.focus();

        return null;

    }

    const key = Number(keyText);

    if (!Number.isSafeInteger(key)) {

        showResult(
            "INVALID KEY",
            "Enter a valid whole-number key.",
            "Keys must be safe integers in this visualizer.",
            "INPUT ERROR"
        );

        return null;

    }

    return key;

}


/* =========================================
   8. READ VALUE
========================================= */

function getValue() {

    const value = valueInput.value.trim();

    if (value === "") {

        return "Key " + keyInput.value.trim();

    }

    return value;

}


/* =========================================
   9. FIND EXISTING KEY
========================================= */

function findKey(key) {

    const index = hashFunction(key);

    if (collisionMethod.value === "chaining") {

        const bucket = table[index];

        for (let i = 0; i < bucket.length; i++) {

            if (bucket[i].key === key) {

                return {
                    found: true,
                    index: index,
                    position: i,
                    entry: bucket[i]
                };

            }

        }

        return {
            found: false,
            index: index
        };

    }


    for (let i = 0; i < tableSize; i++) {

        const currentIndex =
            (collisionMethod.value === "linear")
                ? (index + i) % tableSize
                : (index + i * i) % tableSize;

        const entry = table[currentIndex];

        if (entry === null) {

            return {
                found: false,
                index: index
            };

        }

        if (entry === "DELETED") {

            continue;

        }

        if (entry.key === key) {

            return {
                found: true,
                index: currentIndex,
                position: currentIndex,
                entry: entry
            };

        }

    }

    return {
        found: false,
        index: index
    };

}


/* =========================================
   10. INSERT INTO CHAINING
========================================= */

function insertChaining(key, value, initialIndex) {

    const bucket = table[initialIndex];

    for (let i = 0; i < bucket.length; i++) {

        if (bucket[i].key === key) {

            bucket[i].value = value;

            selectedIndex = initialIndex;

            return {
                success: true,
                updated: true,
                index: initialIndex,
                collisions: 0
            };

        }

    }

    const collision = bucket.length > 0;

    if (collision) {

        totalCollisions++;

    }

    bucket.push({
        key: key,
        value: value
    });

    totalElements++;

    selectedIndex = initialIndex;

    return {
        success: true,
        updated: false,
        index: initialIndex,
        collisions: collision ? 1 : 0
    };

}


/* =========================================
   11. INSERT USING OPEN ADDRESSING
========================================= */

function insertOpenAddressing(key, value, initialIndex) {

    let firstDeletedIndex = -1;

    let collisions = 0;

    for (let i = 0; i < tableSize; i++) {

        let currentIndex;

        if (collisionMethod.value === "linear") {

            currentIndex = (initialIndex + i) % tableSize;

        } else {

            currentIndex = (initialIndex + i * i) % tableSize;

        }

        const currentEntry = table[currentIndex];


        // SAME KEY ALREADY EXISTS

        if (
            currentEntry !== null &&
            currentEntry !== "DELETED" &&
            currentEntry.key === key
        ) {

            currentEntry.value = value;

            selectedIndex = currentIndex;

            return {
                success: true,
                updated: true,
                index: currentIndex,
                collisions: collisions
            };

        }


        // REMEMBER FIRST DELETED SLOT

        if (currentEntry === "DELETED") {

            if (firstDeletedIndex === -1) {

                firstDeletedIndex = currentIndex;

            }

            continue;

        }


        // EMPTY SLOT FOUND

        if (currentEntry === null) {

            const insertIndex =
                firstDeletedIndex !== -1
                    ? firstDeletedIndex
                    : currentIndex;

            table[insertIndex] = {
                key: key,
                value: value
            };

            totalElements++;

            selectedIndex = insertIndex;

            return {
                success: true,
                updated: false,
                index: insertIndex,
                collisions: collisions
            };

        }


        // OCCUPIED SLOT

        collisions++;

        totalCollisions++;

    }


    // TABLE HAS NO EMPTY SLOT, BUT MAY HAVE A DELETED SLOT

    if (firstDeletedIndex !== -1) {

        table[firstDeletedIndex] = {
            key: key,
            value: value
        };

        totalElements++;

        selectedIndex = firstDeletedIndex;

        return {
            success: true,
            updated: false,
            index: firstDeletedIndex,
            collisions: collisions
        };

    }

    return {
        success: false,
        collisions: collisions
    };

}


/* =========================================
   12. INSERT KEY
========================================= */

function insertKey() {

    const key = getKey();

    if (key === null) return;

    const value = getValue();

    const initialIndex = hashFunction(key);

    const existing = findKey(key);

    if (existing.found) {

        existing.entry.value = value;

        selectedIndex = existing.index;

        renderTable();

        showCalculation(
            key,
            initialIndex,
            "The key already exists.\nIts value was updated."
        );

        showResult(
            "VALUE UPDATED",
            "Key " + key + " updated successfully.",
            "The existing entry was updated at index " + existing.index + "."
        );

        return;

    }


    let result;

    if (collisionMethod.value === "chaining") {

        result = insertChaining(key, value, initialIndex);

    } else {

        result = insertOpenAddressing(key, value, initialIndex);

    }


    if (!result.success) {

        renderTable();

        showResult(
            "TABLE FULL",
            "Could not insert key " + key + ".",
            "No available slot was found using this probing method."
        );

        return;

    }


    renderTable();

    let explanation =
        "Key " + key + " is stored at index " + result.index + ".";

    if (result.updated) {

        explanation = "Existing value updated.";

    } else if (result.collisions > 0) {

        explanation +=
            " The insertion encountered " +
            result.collisions + " collision(s).";

    } else {

        explanation += " No collision occurred.";

    }

    let calculation =
        key + " % " + tableSize + " = " + initialIndex + "\n";

    if (result.index !== initialIndex) {

        calculation +=
            "Collision handling moved the key to index " +
            result.index + ".";

    } else {

        calculation += "The original index was available.";

    }

    showCalculation(key, initialIndex, calculation);

    showResult(
        result.updated ? "VALUE UPDATED" : "INSERT SUCCESSFUL",
        key + " → " + value,
        explanation
    );

}


/* =========================================
   13. SEARCH KEY
========================================= */

function searchKey() {

    const key = getKey();

    if (key === null) return;

    const initialIndex = hashFunction(key);

    const result = findKey(key);

    if (result.found) {

        selectedIndex = result.index;

        renderTable();

        showCalculation(
            key,
            initialIndex,
            "Key found at index " + result.index + ".\n" +
            "Stored value: " + result.entry.value
        );

        showResult(
            "KEY FOUND",
            "Key " + key + " exists at index " + result.index + ".",
            "Stored value: " + result.entry.value
        );

    } else {

        selectedIndex = initialIndex;

        renderTable();

        showCalculation(
            key,
            initialIndex,
            "The key was not found after checking the required positions."
        );

        showResult(
            "KEY NOT FOUND",
            "Key " + key + " does not exist.",
            "No matching entry was found in the hash table."
        );

    }

}


/* =========================================
   14. DELETE FROM CHAINING
========================================= */

function deleteChaining(key, index) {

    const bucket = table[index];

    for (let i = 0; i < bucket.length; i++) {

        if (bucket[i].key === key) {

            bucket.splice(i, 1);

            totalElements--;

            return true;

        }

    }

    return false;

}


/* =========================================
   15. DELETE USING OPEN ADDRESSING
========================================= */

function deleteOpenAddressing(key, initialIndex) {

    for (let i = 0; i < tableSize; i++) {

        let currentIndex;

        if (collisionMethod.value === "linear") {

            currentIndex = (initialIndex + i) % tableSize;

        } else {

            currentIndex = (initialIndex + i * i) % tableSize;

        }

        const entry = table[currentIndex];

        if (entry === null) {

            return -1;

        }

        if (entry === "DELETED") {

            continue;

        }

        if (entry.key === key) {

            table[currentIndex] = "DELETED";

            totalElements--;

            return currentIndex;

        }

    }

    return -1;

}


/* =========================================
   16. DELETE KEY
========================================= */

function deleteKey() {

    const key = getKey();

    if (key === null) return;

    const initialIndex = hashFunction(key);

    let deletedIndex = -1;

    if (collisionMethod.value === "chaining") {

        const removed = deleteChaining(key, initialIndex);

        if (removed) {

            deletedIndex = initialIndex;

        }

    } else {

        deletedIndex = deleteOpenAddressing(key, initialIndex);

    }


    if (deletedIndex === -1) {

        selectedIndex = initialIndex;

        renderTable();

        showCalculation(
            key,
            initialIndex,
            "No matching key was found to delete."
        );

        showResult(
            "DELETE FAILED",
            "Key " + key + " was not found.",
            "The hash table remains unchanged."
        );

        return;

    }


    selectedIndex = deletedIndex;

    renderTable();

    showCalculation(
        key,
        initialIndex,
        "Key " + key + " was removed from index " +
        deletedIndex + "."
    );

    showResult(
        "DELETE SUCCESSFUL",
        "Key " + key + " was removed.",
        collisionMethod.value === "chaining"
            ? "The matching entry was removed from its bucket."
            : "A deleted marker was left so future searches can continue correctly."
    );

}


/* =========================================
   17. CREATE ENTRY ELEMENT
========================================= */

function createEntryElement(entry) {

    const element = document.createElement("div");

    element.className = "hash-entry";

    const keyText = document.createElement("strong");

    keyText.textContent = "K: " + entry.key;

    const valueText = document.createElement("small");

    valueText.textContent = "V: " + entry.value;

    element.appendChild(keyText);

    element.appendChild(valueText);

    return element;

}


/* =========================================
   18. RENDER HASH TABLE
========================================= */

function renderTable() {

    hashTable.innerHTML = "";

    for (let i = 0; i < tableSize; i++) {

        const row = document.createElement("div");

        row.className = "hash-row";

        if (i === selectedIndex) {

            row.classList.add("selected");

        }


        const index = document.createElement("div");

        index.className = "hash-index";

        index.textContent = "[" + i + "]";


        const entries = document.createElement("div");

        entries.className = "hash-entries";


        const status = document.createElement("div");

        status.className = "hash-status";


        if (collisionMethod.value === "chaining") {

            const bucket = table[i];

            if (bucket.length === 0) {

                row.classList.add("empty");

                status.textContent = "EMPTY";

            } else {

                row.classList.add("occupied");

                bucket.forEach(function(entry) {

                    entries.appendChild(createEntryElement(entry));

                });

                status.textContent =
                    bucket.length > 1 ? "COLLISION" : "OCCUPIED";

                if (bucket.length > 1) {

                    row.classList.add("collision-row");

                }

            }

        } else {

            const entry = table[i];

            if (entry === null) {

                row.classList.add("empty");

                status.textContent = "EMPTY";

            } else if (entry === "DELETED") {

                row.classList.add("deleted");

                status.textContent = "DELETED";

            } else {

                row.classList.add("occupied");

                entries.appendChild(createEntryElement(entry));

                status.textContent = "OCCUPIED";

            }

        }


        row.appendChild(index);

        row.appendChild(entries);

        row.appendChild(status);

        hashTable.appendChild(row);

    }


    updateStatistics();

}


/* =========================================
   19. UPDATE STATISTICS
========================================= */

function updateStatistics() {

    statSize.textContent = tableSize;

    statElements.textContent = totalElements;

    statCollisions.textContent = totalCollisions;

    const loadFactor = totalElements / tableSize;

    statLoad.textContent = loadFactor.toFixed(2);

    hashFormula.textContent =
        "h(key) = key % " + tableSize;

}


/* =========================================
   20. GET ALL ENTRIES
========================================= */

function getAllEntries() {

    const entries = [];

    if (collisionMethod.value === "chaining") {

        table.forEach(function(bucket) {

            bucket.forEach(function(entry) {

                entries.push({
                    key: entry.key,
                    value: entry.value
                });

            });

        });

    } else {

        table.forEach(function(entry) {

            if (entry !== null && entry !== "DELETED") {

                entries.push({
                    key: entry.key,
                    value: entry.value
                });

            }

        });

    }

    return entries;

}


/* =========================================
   21. REBUILD TABLE
========================================= */

function rebuildTable() {

    const oldEntries = getAllEntries();

    createEmptyTable();

    oldEntries.forEach(function(entry) {

        const index = hashFunction(entry.key);

        if (collisionMethod.value === "chaining") {

            insertChaining(entry.key, entry.value, index);

        } else {

            insertOpenAddressing(entry.key, entry.value, index);

        }

    });

    selectedIndex = -1;

    renderTable();

}


/* =========================================
   22. CHANGE TABLE SIZE
========================================= */

function changeTableSize() {

    const newSize = Number(tableSizeInput.value);

    if (
        !Number.isInteger(newSize) ||
        newSize < 3 ||
        newSize > 15
    ) {

        showResult(
            "INVALID TABLE SIZE",
            "Choose a size between 3 and 15.",
            "The existing table size has not been changed."
        );

        tableSizeInput.value = tableSize;

        return;

    }

    tableSize = newSize;

    rebuildTable();

    showResult(
        "TABLE RESIZED",
        "New table size: " + tableSize,
        "Existing entries were reinserted using the new hash function."
    );

}


/* =========================================
   23. CHANGE COLLISION METHOD
========================================= */

function changeCollisionMethod() {

    rebuildTable();

    showResult(
        "METHOD CHANGED",
        "Using " + collisionMethod.options[
            collisionMethod.selectedIndex
        ].text + ".",
        "Existing entries have been transferred into the new table structure."
    );

}


/* =========================================
   24. LOAD SAMPLE DATA
========================================= */

function loadSampleData() {

    tableSize = 7;

    tableSizeInput.value = 7;

    collisionMethod.value = "chaining";

    createEmptyTable();

    const sampleEntries = [
        { key: 10, value: "Apple" },
        { key: 17, value: "Mango" },
        { key: 24, value: "Orange" },
        { key: 5, value: "Banana" },
        { key: 12, value: "Grapes" }
    ];

    sampleEntries.forEach(function(entry) {

        insertChaining(
            entry.key,
            entry.value,
            hashFunction(entry.key)
        );

    });

    selectedIndex = 3;

    renderTable();

    showCalculation(
        10,
        hashFunction(10),
        "10 % 7 = 3\n" +
        "17 % 7 = 3\n" +
        "24 % 7 = 3\n\n" +
        "All three keys map to index 3. " +
        "Separate chaining stores them in the same bucket."
    );

    showResult(
        "SAMPLE DATA LOADED",
        "5 keys inserted successfully.",
        "Keys 10, 17, and 24 collide at index 3. Try switching collision methods."
    );

}


/* =========================================
   25. RESET TABLE
========================================= */

function resetTable() {

    tableSize = Number(tableSizeInput.value);

    if (
        !Number.isInteger(tableSize) ||
        tableSize < 3 ||
        tableSize > 15
    ) {

        tableSize = 7;

        tableSizeInput.value = 7;

    }

    createEmptyTable();

    keyInput.value = "";

    valueInput.value = "";

    renderTable();

    calculationOutput.textContent =
        "The hash calculation will appear here.";

    showResult(
        "TABLE RESET",
        "Your hash table is empty.",
        "Enter a key and value to start again.",
        "READY"
    );

}


/* =========================================
   26. CHALLENGE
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
                "Correct! 37 % 10 = 7, so the key maps to index 7.";

        } else {

            option.classList.add("wrong-answer");

            challengeFeedback.textContent =
                "Not quite. Divide 37 by 10. The remainder is 7.";

        }

    });

});


/* =========================================
   27. EVENT LISTENERS
========================================= */

insertBtn.addEventListener("click", insertKey);

searchBtn.addEventListener("click", searchKey);

deleteBtn.addEventListener("click", deleteKey);

sampleBtn.addEventListener("click", loadSampleData);

resetBtn.addEventListener("click", resetTable);

tableSizeInput.addEventListener("change", changeTableSize);

collisionMethod.addEventListener("change", changeCollisionMethod);


/* =========================================
   28. ENTER KEY SUPPORT
========================================= */

keyInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        insertKey();

    }

});

valueInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        insertKey();

    }

});


/* =========================================
   29. CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   30. INITIALIZE
========================================= */

createEmptyTable();

renderTable();

showResult(
    "WAITING",
    "Your hash table is ready.",
    "Insert a key to see how hashing works.",
    "READY"
);


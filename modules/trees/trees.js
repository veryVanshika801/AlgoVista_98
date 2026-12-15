
/* =========================================
   ALGOVISTA — TREES LAB
   Binary Search Tree Visualizer
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const nodeInput = document.getElementById("node-value");

const treeContainer = document.getElementById("tree-container");
const emptyMessage = document.getElementById("empty-message");

const operationButtons = document.querySelectorAll(".operation-button");

const nodeCount = document.getElementById("node-count");
const rootValue = document.getElementById("root-value");
const heightValue = document.getElementById("height-value");
const leafCount = document.getElementById("leaf-count");

const operationOutput = document.getElementById("operation-output");
const currentOperation = document.getElementById("current-operation");
const timeComplexity = document.getElementById("time-complexity");

const visualizationStatus = document.getElementById("visualization-status");

const traversalName = document.getElementById("traversal-name");
const traversalOutput = document.getElementById("traversal-output");

const sampleButton = document.getElementById("sample-btn");
const resetButton = document.getElementById("reset-btn");

const challengeOptions = document.querySelectorAll(".challenge-option");
const challengeFeedback = document.getElementById("challenge-feedback");


/* =========================================
   2. NODE CLASS
========================================= */

class Node {

    constructor(value) {

        this.value = value;

        this.left = null;
        this.right = null;

    }

}


/* =========================================
   3. BINARY SEARCH TREE CLASS
========================================= */

class BinarySearchTree {

    constructor() {

        this.root = null;

    }


    // INSERT

    insert(value) {

        if (this.root === null) {

            this.root = new Node(value);

            return true;

        }

        let current = this.root;

        while (current !== null) {

            if (value === current.value) {

                return false;

            }

            if (value < current.value) {

                if (current.left === null) {

                    current.left = new Node(value);

                    return true;

                }

                current = current.left;

            } else {

                if (current.right === null) {

                    current.right = new Node(value);

                    return true;

                }

                current = current.right;

            }

        }

        return false;

    }


    // SEARCH

    search(value) {

        let current = this.root;

        let path = [];

        while (current !== null) {

            path.push(current.value);

            if (value === current.value) {

                return {
                    found: true,
                    path: path
                };

            }

            if (value < current.value) {

                current = current.left;

            } else {

                current = current.right;

            }

        }

        return {
            found: false,
            path: path
        };

    }


    // FIND MINIMUM NODE

    findMinimum(node) {

        let current = node;

        while (current !== null && current.left !== null) {

            current = current.left;

        }

        return current;

    }


    // DELETE

    delete(value) {

        const result = this.search(value);

        if (!result.found) {

            return false;

        }

        this.root = this.deleteNode(this.root, value);

        return true;

    }


    deleteNode(root, value) {

        if (root === null) {

            return null;

        }

        if (value < root.value) {

            root.left = this.deleteNode(root.left, value);

        } else if (value > root.value) {

            root.right = this.deleteNode(root.right, value);

        } else {

            // CASE 1: NO CHILDREN

            if (root.left === null && root.right === null) {

                return null;

            }

            // CASE 2: ONLY RIGHT CHILD

            if (root.left === null) {

                return root.right;

            }

            // CASE 2: ONLY LEFT CHILD

            if (root.right === null) {

                return root.left;

            }

            // CASE 3: TWO CHILDREN

            const successor = this.findMinimum(root.right);

            root.value = successor.value;

            root.right = this.deleteNode(
                root.right,
                successor.value
            );

        }

        return root;

    }


    // INORDER: LEFT, ROOT, RIGHT

    inorder(node, result = []) {

        if (node === null) {

            return result;

        }

        this.inorder(node.left, result);

        result.push(node.value);

        this.inorder(node.right, result);

        return result;

    }


    // PREORDER: ROOT, LEFT, RIGHT

    preorder(node, result = []) {

        if (node === null) {

            return result;

        }

        result.push(node.value);

        this.preorder(node.left, result);

        this.preorder(node.right, result);

        return result;

    }


    // POSTORDER: LEFT, RIGHT, ROOT

    postorder(node, result = []) {

        if (node === null) {

            return result;

        }

        this.postorder(node.left, result);

        this.postorder(node.right, result);

        result.push(node.value);

        return result;

    }


    // LEVEL ORDER

    levelOrder() {

        const result = [];

        if (this.root === null) {

            return result;

        }

        let queue = [this.root];

        while (queue.length > 0) {

            const current = queue.shift();

            result.push(current.value);

            if (current.left !== null) {

                queue.push(current.left);

            }

            if (current.right !== null) {

                queue.push(current.right);

            }

        }

        return result;

    }


    // MINIMUM VALUE

    minimum() {

        if (this.root === null) {

            return null;

        }

        return this.findMinimum(this.root).value;

    }


    // MAXIMUM VALUE

    maximum() {

        if (this.root === null) {

            return null;

        }

        let current = this.root;

        while (current.right !== null) {

            current = current.right;

        }

        return current.value;

    }


    // HEIGHT

    height(node = this.root) {

        if (node === null) {

            return -1;

        }

        const leftHeight = this.height(node.left);

        const rightHeight = this.height(node.right);

        return 1 + Math.max(leftHeight, rightHeight);

    }


    // COUNT NODES

    countNodes(node = this.root) {

        if (node === null) {

            return 0;

        }

        return 1 +
            this.countNodes(node.left) +
            this.countNodes(node.right);

    }


    // COUNT LEAF NODES

    countLeaves(node = this.root) {

        if (node === null) {

            return 0;

        }

        if (node.left === null && node.right === null) {

            return 1;

        }

        return this.countLeaves(node.left) +
            this.countLeaves(node.right);

    }

}


/* =========================================
   4. CREATE TREE
========================================= */

const bst = new BinarySearchTree();


/* =========================================
   5. OPERATION COMPLEXITIES
========================================= */

const complexities = {

    insert: "O(log n) average / O(n) worst",

    search: "O(log n) average / O(n) worst",

    delete: "O(log n) average / O(n) worst",

    inorder: "O(n)",

    preorder: "O(n)",

    postorder: "O(n)",

    levelorder: "O(n)",

    minimum: "O(log n) average / O(n) worst",

    maximum: "O(log n) average / O(n) worst",

    height: "O(n)"

};


/* =========================================
   6. DISPLAY MESSAGE
========================================= */

function showMessage(message) {

    operationOutput.textContent = message;

}


/* =========================================
   7. UPDATE STATISTICS
========================================= */

function updateStats() {

    nodeCount.textContent = bst.countNodes();

    rootValue.textContent =
        bst.root === null
            ? "NULL"
            : bst.root.value;

    heightValue.textContent = bst.height();

    leafCount.textContent = bst.countLeaves();

    emptyMessage.hidden = bst.root !== null;

}


/* =========================================
   8. CREATE TREE NODE ELEMENT
========================================= */

function createTreeElement(node, highlightedValues, isRoot = false) {

    if (node === null) {

        return null;

    }

    const nodeWrapper = document.createElement("div");

    nodeWrapper.className = "tree-node";

    if (node.left === null && node.right === null) {

        nodeWrapper.classList.add("no-children");

    }

    const valueElement = document.createElement("div");

    valueElement.className = "tree-node-value";

    valueElement.textContent = node.value;

    if (isRoot) {

        valueElement.classList.add("root-node");

    }

    if (node.left === null && node.right === null) {

        valueElement.classList.add("leaf-node");

    }

    if (highlightedValues.has(node.value)) {

        valueElement.classList.add("highlight-node");

    }

    nodeWrapper.appendChild(valueElement);


    // CREATE CHILDREN CONTAINER

    if (node.left !== null || node.right !== null) {

        const children = document.createElement("div");

        children.className = "tree-children";

        // LEFT CHILD OR EMPTY SPACE

        if (node.left !== null) {

            children.appendChild(
                createTreeElement(node.left, highlightedValues)
            );

        } else {

            const emptyLeft = document.createElement("div");

            emptyLeft.className = "tree-node-placeholder";

            children.appendChild(emptyLeft);

        }


        // RIGHT CHILD OR EMPTY SPACE

        if (node.right !== null) {

            children.appendChild(
                createTreeElement(node.right, highlightedValues)
            );

        } else {

            const emptyRight = document.createElement("div");

            emptyRight.className = "tree-node-placeholder";

            children.appendChild(emptyRight);

        }

        nodeWrapper.appendChild(children);

    }

    return nodeWrapper;

}


/* =========================================
   9. RENDER TREE
========================================= */

function renderTree(highlightedValues = []) {

    treeContainer.innerHTML = "";

    const highlightedSet = new Set(highlightedValues);

    if (bst.root === null) {

        updateStats();

        return;

    }

    const treeElement = createTreeElement(
        bst.root,
        highlightedSet,
        true
    );

    treeContainer.appendChild(treeElement);

    updateStats();

}


/* =========================================
   10. GET INPUT VALUE
========================================= */

function getInputValue() {

    const value = nodeInput.value.trim();

    if (value === "") {

        showMessage("Please enter a node value first.");

        nodeInput.focus();

        return null;

    }

    const number = Number(value);

    if (!Number.isSafeInteger(number)) {

        showMessage("Please enter a valid whole number.");

        nodeInput.focus();

        return null;

    }

    return number;

}


/* =========================================
   11. UPDATE OPERATION INFORMATION
========================================= */

function updateOperation(name) {

    currentOperation.textContent = name;

    timeComplexity.textContent = complexities[name];

    visualizationStatus.textContent = "COMPLETE";

}


/* =========================================
   12. INSERT NODE
========================================= */

function insertNode() {

    const value = getInputValue();

    if (value === null) return;

    const inserted = bst.insert(value);

    updateOperation("insert");

    if (inserted) {

        renderTree([value]);

        showMessage(
            value + " was inserted successfully into the BST."
        );

        traversalName.textContent = "INSERT";

        traversalOutput.textContent =
            "New node added: " + value;

    } else {

        renderTree();

        showMessage(
            value + " already exists. Duplicate values are not allowed in this BST."
        );

        visualizationStatus.textContent = "DUPLICATE";

    }

}


/* =========================================
   13. SEARCH NODE
========================================= */

function searchNode() {

    const value = getInputValue();

    if (value === null) return;

    const result = bst.search(value);

    updateOperation("search");

    renderTree(result.path);

    if (result.found) {

        showMessage(
            value + " was found! Search path: " +
            result.path.join(" → ")
        );

        visualizationStatus.textContent = "FOUND";

    } else {

        showMessage(
            value + " was not found. Checked path: " +
            (result.path.length > 0
                ? result.path.join(" → ")
                : "Tree is empty")
        );

        visualizationStatus.textContent = "NOT FOUND";

    }

    traversalName.textContent = "SEARCH PATH";

    traversalOutput.textContent =
        result.path.length > 0
            ? result.path.join(" → ")
            : "No nodes visited.";

}


/* =========================================
   14. DELETE NODE
========================================= */

function deleteNode() {

    const value = getInputValue();

    if (value === null) return;

    const deleted = bst.delete(value);

    updateOperation("delete");

    if (deleted) {

        renderTree();

        showMessage(
            value + " was deleted. The BST has been rearranged while preserving its ordering rules."
        );

        traversalName.textContent = "DELETE";

        traversalOutput.textContent =
            "Removed node: " + value;

    } else {

        renderTree();

        showMessage(
            value + " does not exist in the tree. Nothing was deleted."
        );

        visualizationStatus.textContent = "NOT FOUND";

    }

}


/* =========================================
   15. SHOW TRAVERSAL
========================================= */

function showTraversal(name, values) {

    if (bst.root === null) {

        showMessage("The tree is empty. Insert some values first.");

        traversalName.textContent = "EMPTY";

        traversalOutput.textContent = "No traversal available.";

        return;

    }

    updateOperation(name);

    traversalName.textContent = name.toUpperCase();

    traversalOutput.textContent = values.join(" → ");

    renderTree(values.length > 0 ? [values[values.length - 1]] : []);

    showMessage(
        name.toUpperCase() + " traversal completed. Visit order: " +
        values.join(" → ")
    );

}


/* =========================================
   16. INORDER
========================================= */

function runInorder() {

    const result = bst.inorder(bst.root);

    showTraversal("inorder", result);

}


/* =========================================
   17. PREORDER
========================================= */

function runPreorder() {

    const result = bst.preorder(bst.root);

    showTraversal("preorder", result);

}


/* =========================================
   18. POSTORDER
========================================= */

function runPostorder() {

    const result = bst.postorder(bst.root);

    showTraversal("postorder", result);

}


/* =========================================
   19. LEVEL ORDER
========================================= */

function runLevelOrder() {

    const result = bst.levelOrder();

    showTraversal("levelorder", result);

}


/* =========================================
   20. FIND MINIMUM
========================================= */

function findMinimum() {

    const value = bst.minimum();

    updateOperation("minimum");

    if (value === null) {

        showMessage("The tree is empty. There is no minimum value.");

        return;

    }

    const result = bst.search(value);

    renderTree(result.path);

    showMessage(
        "Minimum value is " + value +
        ". Follow the leftmost path to find it."
    );

    traversalName.textContent = "MINIMUM PATH";

    traversalOutput.textContent =
        result.path.join(" → ");

}


/* =========================================
   21. FIND MAXIMUM
========================================= */

function findMaximum() {

    const value = bst.maximum();

    updateOperation("maximum");

    if (value === null) {

        showMessage("The tree is empty. There is no maximum value.");

        return;

    }

    const result = bst.search(value);

    renderTree(result.path);

    showMessage(
        "Maximum value is " + value +
        ". Follow the rightmost path to find it."
    );

    traversalName.textContent = "MAXIMUM PATH";

    traversalOutput.textContent =
        result.path.join(" → ");

}


/* =========================================
   22. FIND HEIGHT
========================================= */

function findHeight() {

    const height = bst.height();

    updateOperation("height");

    renderTree();

    showMessage(
        "The height of this tree is " + height +
        " edges along its longest root-to-leaf path."
    );

    traversalName.textContent = "TREE HEIGHT";

    traversalOutput.textContent =
        "Height: " + height;

}


/* =========================================
   23. OPERATION BUTTONS
========================================= */

operationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const operation = button.dataset.operation;

        switch (operation) {

            case "insert":
                insertNode();
                break;

            case "search":
                searchNode();
                break;

            case "delete":
                deleteNode();
                break;

            case "inorder":
                runInorder();
                break;

            case "preorder":
                runPreorder();
                break;

            case "postorder":
                runPostorder();
                break;

            case "levelorder":
                runLevelOrder();
                break;

            case "minimum":
                findMinimum();
                break;

            case "maximum":
                findMaximum();
                break;

            case "height":
                findHeight();
                break;

        }

    });

});


/* =========================================
   24. LOAD SAMPLE TREE
========================================= */

sampleButton.addEventListener("click", function() {

    bst.root = null;

    const sampleValues = [50, 30, 70, 20, 40, 60, 80];

    sampleValues.forEach(function(value) {

        bst.insert(value);

    });

    renderTree();

    updateOperation("insert");

    traversalName.textContent = "SAMPLE TREE";

    traversalOutput.textContent =
        sampleValues.join(" → ");

    showMessage(
        "Sample BST loaded: 50, 30, 70, 20, 40, 60, 80."
    );

});


/* =========================================
   25. RESET TREE
========================================= */

resetButton.addEventListener("click", function() {

    bst.root = null;

    renderTree();

    currentOperation.textContent = "Reset Tree";

    timeComplexity.textContent = "O(n)";

    visualizationStatus.textContent = "RESET";

    traversalName.textContent = "WAITING";

    traversalOutput.textContent =
        "Traversal results will appear here.";

    showMessage(
        "The tree has been cleared. Insert a value to begin again."
    );

});


/* =========================================
   26. ENTER KEY SUPPORT
========================================= */

nodeInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        insertNode();

    }

});


/* =========================================
   27. CHALLENGE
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
                "Correct! 40 is greater than 30, so it belongs to the right of 30.";

        } else {

            option.classList.add("wrong-answer");

            challengeFeedback.textContent =
                "Not quite. 40 is smaller than 50, so move left. It is greater than 30, so move right from 30.";

        }

    });

});


/* =========================================
   28. CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   29. INITIALIZE PAGE
========================================= */

renderTree();

currentOperation.textContent = "Waiting for operation";

timeComplexity.textContent = "O(log n)";

visualizationStatus.textContent = "READY";

traversalName.textContent = "WAITING";

showMessage(
    "Your BST is ready. Insert a value or load the sample tree."
);

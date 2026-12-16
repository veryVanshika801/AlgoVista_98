
/* ==========================================
   ALGOVISTA — REVISION VAULT
   MAIN JAVASCRIPT
========================================== */


/* ==========================================
   1. TOPIC DATABASE — ALL 51 ENTRIES
========================================== */

const topicGroups = {
    "Data Structures": [
        ["Arrays", "Store elements in indexed positions.", "Beginner"],
        ["Strings", "Sequences of characters.", "Beginner"],
        ["Linked Lists", "Nodes connected using references.", "Beginner"],
        ["Doubly Linked Lists", "Nodes connected in both directions.", "Intermediate"],
        ["Stacks", "Linear structure following LIFO.", "Beginner"],
        ["Queues", "Linear structure following FIFO.", "Beginner"],
        ["Trees", "Hierarchical non-linear data structures.", "Intermediate"],
        ["Binary Search Trees", "Ordered binary tree structure.", "Intermediate"],
        ["Graphs", "Vertices connected by edges.", "Advanced"],
        ["Hashing", "Maps keys to positions using hash functions.", "Intermediate"]
    ],

    "Algorithms": [
        ["Linear Search", "Checks elements one by one.", "Beginner"],
        ["Binary Search", "Repeatedly halves a sorted search space.", "Beginner"],
        ["Bubble Sort", "Sorts by repeatedly comparing adjacent elements.", "Beginner"],
        ["Selection Sort", "Selects the next smallest element.", "Beginner"],
        ["Insertion Sort", "Builds a sorted section one element at a time.", "Beginner"],
        ["Merge Sort", "Divides, sorts and merges arrays.", "Intermediate"],
        ["Quick Sort", "Partitions data around a pivot.", "Intermediate"],
        ["Heap Sort", "Uses a heap to arrange elements.", "Advanced"],
        ["Counting Sort", "Sorts using element frequencies.", "Intermediate"],
        ["Bucket Sort", "Distributes elements into buckets.", "Advanced"]
    ],

    "Advanced DSA": [
        ["Heaps", "Complete binary trees following heap order.", "Intermediate"],
        ["Tries", "Tree structure for storing strings and prefixes.", "Advanced"],
        ["Greedy Algorithms", "Makes locally optimal choices.", "Intermediate"],
        ["Backtracking", "Explores choices and reverses failed paths.", "Advanced"],
        ["Dynamic Programming", "Stores results of overlapping subproblems.", "Advanced"],
        ["Recursion", "A function calling itself.", "Beginner"],
        ["Divide and Conquer", "Breaks problems into smaller subproblems.", "Intermediate"],
        ["Graph Algorithms", "Algorithms for graph traversal and optimization.", "Advanced"]
    ],

    "Complexity": [
        ["Big O Notation", "Describes an upper bound on growth.", "Beginner"],
        ["Time Complexity", "Measures how running time grows.", "Beginner"],
        ["Space Complexity", "Measures memory usage as input grows.", "Beginner"],
        ["Best / Average / Worst Case", "Different performance scenarios.", "Intermediate"],
        ["Amortized Analysis", "Average cost across a sequence of operations.", "Advanced"]
    ],

    "Coding Patterns": [
        ["Two Pointers", "Uses two positions to process data.", "Beginner"],
        ["Sliding Window", "Processes a moving range of elements.", "Intermediate"],
        ["Fast & Slow Pointers", "Uses two pointers moving at different speeds.", "Intermediate"],
        ["Prefix Sum", "Stores cumulative sums for quick range queries.", "Intermediate"],
        ["Binary Search on Answer", "Searches a monotonic answer space.", "Advanced"],
        ["Frequency Counting", "Counts occurrences of elements.", "Beginner"],
        ["Monotonic Stack", "Maintains elements in sorted stack order.", "Advanced"],
        ["BFS & DFS", "Two common graph and tree traversal methods.", "Intermediate"],
        ["Topological Sorting", "Orders vertices in a directed acyclic graph.", "Advanced"],
        ["Union Find (DSU)", "Tracks connected components efficiently.", "Advanced"]
    ],

    "Java Quick Reference": [
        ["Arrays & Strings", "Java syntax for arrays and strings.", "Beginner"],
        ["ArrayList", "Resizable list in Java.", "Beginner"],
        ["HashMap", "Stores key-value pairs.", "Intermediate"],
        ["HashSet", "Stores unique elements.", "Intermediate"],
        ["Stack & Queue", "Java implementations of linear structures.", "Beginner"],
        ["PriorityQueue", "Processes elements by priority.", "Intermediate"],
        ["Collections Framework", "Java's collection interfaces and classes.", "Intermediate"],
        ["Java Recursion Templates", "Basic recursive method structures.", "Beginner"]
    ]
};

let topics = [];
let topicId = 0;

Object.entries(topicGroups).forEach(([category, items]) => {
    items.forEach(item => {
        topicId++;

        topics.push({
            id: topicId,
            name: item[0],
            description: item[1],
            difficulty: item[2],
            category: category
        });
    });
});


/* ==========================================
   2. TOPIC CONTENT DATABASE
========================================== */

const topicContent = {

    "Arrays": {
        definition: "An array is a linear data structure that stores multiple elements of the same type in contiguous memory locations.",
        properties: [
            "Elements are accessed using indexes.",
            "The first index is 0 in Java.",
            "Array size is fixed after creation.",
            "Random access takes constant time."
        ],
        uses: ["Storing lists of values", "Searching and sorting", "Matrix representation"],
        complexity: [["Access", "O(1)"], ["Search", "O(n)"], ["Insertion", "O(n)"], ["Deletion", "O(n)"]],
        code: `int[] arr = {10, 20, 30, 40};

System.out.println(arr[0]);

for (int i = 0; i < arr.length; i++) {
    System.out.println(arr[i]);
}`
    },

    "Strings": {
        definition: "A string is a sequence of characters. In Java, String objects are immutable.",
        properties: ["Strings use zero-based indexing.", "String objects are immutable.", "The length is obtained using length().", "Characters can be accessed using charAt()."],
        uses: ["Text processing", "Pattern matching", "Input validation"],
        complexity: [["Access character", "O(1)"], ["Search", "O(n)"], ["Concatenation", "Depends on implementation"]],
        code: `String name = "AlgoVista";

System.out.println(name.length());
System.out.println(name.charAt(0));`
    },

    "Linked Lists": {
        definition: "A linked list is a linear data structure made of nodes. Each node stores data and a reference to the next node.",
        properties: ["Dynamic size.", "Nodes need not be stored next to each other in memory.", "Sequential access.", "Insertion and deletion can be efficient when the position is known."],
        uses: ["Dynamic collections", "Implementing stacks and queues", "Memory management"],
        complexity: [["Access", "O(n)"], ["Search", "O(n)"], ["Insert at head", "O(1)"], ["Delete at head", "O(1)"]],
        code: `class Node {
    int data;
    Node next;

    Node(int value) {
        data = value;
        next = null;
    }
}`
    },

    "Doubly Linked Lists": {
        definition: "A doubly linked list is a linked list in which each node stores references to both the previous and next nodes.",
        properties: ["Supports forward traversal.", "Supports backward traversal.", "Uses extra memory for previous references.", "Deletion can be easier when a node is known."],
        uses: ["Browser navigation", "Undo and redo", "Deque implementation"],
        complexity: [["Access", "O(n)"], ["Search", "O(n)"], ["Insert at known node", "O(1)"], ["Delete known node", "O(1)"]],
        code: `class Node {
    int data;
    Node next;
    Node prev;

    Node(int value) {
        data = value;
        next = null;
        prev = null;
    }
}`
    },

    "Stacks": {
        definition: "A stack is a linear data structure that follows LIFO, meaning Last In, First Out.",
        properties: ["Insertion is called push.", "Removal is called pop.", "Top element is accessed using peek.", "Only the top element is directly accessible."],
        uses: ["Function calls", "Undo operations", "Expression evaluation", "Parentheses matching"],
        complexity: [["Push", "O(1)"], ["Pop", "O(1)"], ["Peek", "O(1)"], ["Search", "O(n)"]],
        code: `Stack<Integer> stack = new Stack<>();

stack.push(10);
stack.push(20);

System.out.println(stack.peek());
stack.pop();`
    },

    "Queues": {
        definition: "A queue is a linear data structure that follows FIFO, meaning First In, First Out.",
        properties: ["Insertion takes place at the rear.", "Deletion takes place at the front.", "Enqueue inserts an element.", "Dequeue removes an element."],
        uses: ["Scheduling", "BFS traversal", "Printer queues"],
        complexity: [["Enqueue", "O(1)"], ["Dequeue", "O(1)"], ["Front", "O(1)"]],
        code: `Queue<Integer> queue = new LinkedList<>();

queue.add(10);
queue.add(20);

System.out.println(queue.peek());
queue.remove();`
    },

    "Trees": {
        definition: "A tree is a hierarchical non-linear data structure consisting of nodes connected by edges.",
        properties: ["A tree has a root node.", "Nodes can have child nodes.", "A leaf has no children.", "A tree with n nodes has n - 1 edges."],
        uses: ["Hierarchical data", "File systems", "Searching", "Expression trees"],
        complexity: [["Traversal", "O(n)"], ["Balanced search", "O(log n)"], ["Unbalanced search", "O(n)"]],
        code: `class Node {
    int data;
    Node left;
    Node right;

    Node(int value) {
        data = value;
    }
}`
    },

    "Binary Search Trees": {
        definition: "A Binary Search Tree is a binary tree in which values in the left subtree are smaller than the node and values in the right subtree are larger, according to its ordering rule.",
        properties: ["Each node has at most two children.", "Inorder traversal gives sorted order when keys are distinct.", "Performance depends on tree height.", "A skewed BST can behave like a linked list."],
        uses: ["Searching", "Ordered data", "Maintaining sorted values"],
        complexity: [["Search average", "O(log n)"], ["Insert average", "O(log n)"], ["Worst case", "O(n)"]],
        code: `class Node {
    int data;
    Node left;
    Node right;
}`
    },

    "Graphs": {
        definition: "A graph is a non-linear data structure consisting of vertices and edges.",
        properties: ["Graphs can be directed or undirected.", "Graphs can be weighted or unweighted.", "Adjacency lists store neighboring vertices.", "A path connects vertices."],
        uses: ["Maps", "Social networks", "Network routing"],
        complexity: [["BFS with adjacency list", "O(V + E)"], ["DFS with adjacency list", "O(V + E)"]],
        code: `ArrayList<ArrayList<Integer>> graph =
    new ArrayList<>();

for (int i = 0; i < vertices; i++) {
    graph.add(new ArrayList<>());
}`
    },

    "Hashing": {
        definition: "Hashing uses a hash function to map a key to an index or bucket in a hash table.",
        properties: ["Uses hash functions.", "Collisions can occur.", "Collision handling may use chaining or open addressing.", "Average lookup can be O(1)."],
        uses: ["Dictionaries", "Caches", "Frequency counting"],
        complexity: [["Average search", "O(1)"], ["Average insertion", "O(1)"], ["Worst case", "O(n)"]],
        code: `HashMap<String, Integer> map =
    new HashMap<>();

map.put("Apple", 10);
map.put("Mango", 20);

System.out.println(map.get("Apple"));`
    },

    "Linear Search": {
        definition: "Linear Search checks each element one by one until the target is found or the collection ends.",
        properties: ["Works on sorted and unsorted data.", "Simple to implement.", "May inspect every element."],
        uses: ["Small arrays", "Unsorted collections"],
        complexity: [["Best", "O(1)"], ["Average", "O(n)"], ["Worst", "O(n)"]],
        code: `for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
        return i;
    }
}

return -1;`
    },

    "Binary Search": {
        definition: "Binary Search repeatedly divides a sorted search space into two halves.",
        properties: ["Requires sorted data for the standard array version.", "Uses low, high and mid.", "Eliminates half the search space each iteration."],
        uses: ["Sorted arrays", "Searching monotonic answer spaces"],
        complexity: [["Best", "O(1)"], ["Average", "O(log n)"], ["Worst", "O(log n)"]],
        code: `int low = 0;
int high = arr.length - 1;

while (low <= high) {
    int mid = low + (high - low) / 2;

    if (arr[mid] == target) {
        return mid;
    } else if (arr[mid] < target) {
        low = mid + 1;
    } else {
        high = mid - 1;
    }
}

return -1;`
    },

    "Bubble Sort": {
        definition: "Bubble Sort repeatedly compares adjacent elements and swaps them when they are in the wrong order.",
        properties: ["Simple comparison sort.", "Stable in its standard form.", "In-place.", "An optimized version stops when no swaps occur."],
        uses: ["Learning sorting fundamentals", "Very small inputs"],
        complexity: [["Best", "O(n) optimized"], ["Average", "O(n²)"], ["Worst", "O(n²)"]],
        code: `for (int i = 0; i < arr.length - 1; i++) {
    for (int j = 0; j < arr.length - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
            int temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}`
    },

    "Selection Sort": {
        definition: "Selection Sort repeatedly selects the smallest remaining element and places it in its correct position.",
        properties: ["Uses repeated minimum selection.", "Usually performs few swaps.", "In-place.", "Standard form is not stable."],
        uses: ["Small datasets", "Learning sorting"],
        complexity: [["Best", "O(n²)"], ["Average", "O(n²)"], ["Worst", "O(n²)"]],
        code: `for (int i = 0; i < arr.length - 1; i++) {
    int minIndex = i;

    for (int j = i + 1; j < arr.length; j++) {
        if (arr[j] < arr[minIndex]) {
            minIndex = j;
        }
    }

    int temp = arr[i];
    arr[i] = arr[minIndex];
    arr[minIndex] = temp;
}`
    },

    "Insertion Sort": {
        definition: "Insertion Sort builds a sorted portion by inserting each new element into its correct position.",
        properties: ["Good for small or nearly sorted data.", "Stable in its standard form.", "In-place.", "Works incrementally."],
        uses: ["Small arrays", "Nearly sorted data"],
        complexity: [["Best", "O(n)"], ["Average", "O(n²)"], ["Worst", "O(n²)"]],
        code: `for (int i = 1; i < arr.length; i++) {
    int key = arr[i];
    int j = i - 1;

    while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
    }

    arr[j + 1] = key;
}`
    },

    "Merge Sort": {
        definition: "Merge Sort divides the input into smaller parts, sorts them recursively and merges the sorted parts.",
        properties: ["Uses divide and conquer.", "Stable in its standard implementation.", "Needs extra memory for arrays.", "Predictable time complexity."],
        uses: ["Large datasets", "Linked-list sorting", "External sorting"],
        complexity: [["Best", "O(n log n)"], ["Average", "O(n log n)"], ["Worst", "O(n log n)"]],
        code: `// Divide the array into two halves.
// Recursively sort both halves.
// Merge the sorted halves.`
    },

    "Quick Sort": {
        definition: "Quick Sort selects a pivot and partitions elements around it before recursively sorting the partitions.",
        properties: ["Uses divide and conquer.", "Usually in-place apart from recursion stack.", "Performance depends on pivot selection.", "Standard version is not stable."],
        uses: ["General-purpose in-memory sorting"],
        complexity: [["Best", "O(n log n)"], ["Average", "O(n log n)"], ["Worst", "O(n²)"]],
        code: `// Choose a pivot.
// Partition smaller and larger elements.
// Recursively sort both partitions.`
    },

    "Heap Sort": {
        definition: "Heap Sort builds a heap and repeatedly moves the root element into its final position.",
        properties: ["Uses a binary heap.", "In-place in its common array implementation.", "Not stable.", "Guaranteed O(n log n) time."],
        uses: ["Sorting with bounded worst-case time"],
        complexity: [["Best", "O(n log n)"], ["Average", "O(n log n)"], ["Worst", "O(n log n)"]],
        code: `// Build a max heap.
// Swap root with the last element.
// Reduce heap size and heapify again.`
    },

    "Counting Sort": {
        definition: "Counting Sort counts occurrences of values and uses those counts to construct the sorted output.",
        properties: ["Non-comparison sort.", "Useful for bounded integer ranges.", "Can be stable when implemented with cumulative counts.", "Memory depends on value range."],
        uses: ["Small integer ranges", "Frequency-based sorting"],
        complexity: [["Time", "O(n + k)"], ["Space", "O(n + k)"]],
        code: `// Count each value.
// Calculate positions if stability is needed.
// Build the sorted output.`
    },

    "Bucket Sort": {
        definition: "Bucket Sort distributes elements into buckets, sorts each bucket and combines them.",
        properties: ["Works well when values are suitably distributed.", "Can use different sorting methods within buckets.", "Performance depends on distribution."],
        uses: ["Uniformly distributed values"],
        complexity: [["Average under assumptions", "O(n + k)"], ["Worst", "O(n²)"]],
        code: `// Create buckets.
// Distribute values into buckets.
// Sort each bucket.
// Combine the buckets.`
    },

    "Heaps": {
        definition: "A heap is a complete binary tree that follows the heap-order property.",
        properties: ["Max heap: parent is at least as large as children.", "Min heap: parent is at most as large as children.", "Commonly stored in arrays."],
        uses: ["Priority queues", "Heap Sort", "Finding top-k elements"],
        complexity: [["Peek", "O(1)"], ["Insert", "O(log n)"], ["Remove root", "O(log n)"]],
        code: `PriorityQueue<Integer> minHeap =
    new PriorityQueue<>();

minHeap.add(30);
minHeap.add(10);
minHeap.add(20);

System.out.println(minHeap.peek());`
    },

    "Tries": {
        definition: "A Trie is a tree-like data structure used to store strings by their prefixes.",
        properties: ["Nodes represent characters or positions.", "Shared prefixes share paths.", "End-of-word markers identify complete words."],
        uses: ["Autocomplete", "Prefix search", "Dictionary lookup"],
        complexity: [["Insert", "O(L)"], ["Search", "O(L)"], ["Prefix search", "O(L)"]],
        code: `// Each Trie node stores links to
// child characters and an end marker.`
    },

    "Greedy Algorithms": {
        definition: "A greedy algorithm makes a locally optimal choice at each step, aiming to produce a globally optimal solution.",
        properties: ["Makes choices step by step.", "Choices are generally not reconsidered.", "Correctness needs a suitable greedy-choice property and proof."],
        uses: ["Activity selection", "Huffman coding", "Minimum spanning trees"],
        complexity: [["Depends on algorithm", "Often O(n log n) after sorting"]],
        code: `// Sort or arrange the choices.
// Select a feasible best next choice.
// Continue until the problem is complete.`
    },

    "Backtracking": {
        definition: "Backtracking explores possible choices and reverses a choice when it cannot lead to a valid solution.",
        properties: ["Uses recursion commonly.", "Explores a search space.", "Can prune invalid paths.", "Often exponential in the worst case."],
        uses: ["N-Queens", "Sudoku solving", "Permutations"],
        complexity: [["Depends on search space", "Often exponential"]],
        code: `void solve(int index) {
    if (isComplete()) {
        return;
    }

    for (int choice : choices) {
        if (isValid(choice)) {
            makeChoice(choice);
            solve(index + 1);
            undoChoice(choice);
        }
    }
}`
    },

    "Dynamic Programming": {
        definition: "Dynamic Programming solves problems by storing results of overlapping subproblems so that they do not need to be recomputed.",
        properties: ["Uses overlapping subproblems.", "Often has optimal substructure.", "Can use memoization or tabulation.", "State design is important."],
        uses: ["Fibonacci", "Knapsack", "Longest common subsequence"],
        complexity: [["Depends on states and transitions", "Often number of states × work per state"]],
        code: `// Memoization:
// Check whether the answer is already stored.
// If not, calculate and store it.

// Tabulation:
// Fill a table from smaller states to larger states.`
    },

    "Recursion": {
        definition: "Recursion is a programming technique in which a function calls itself to solve smaller versions of a problem.",
        properties: ["Needs a base case.", "Needs progress toward the base case.", "Uses the call stack.", "Can be direct or indirect."],
        uses: ["Tree traversal", "Divide and conquer", "Backtracking"],
        complexity: [["Depends on recurrence", "Depends on recurrence"]],
        code: `int factorial(int n) {
    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}`
    },

    "Divide and Conquer": {
        definition: "Divide and Conquer divides a problem into smaller subproblems, solves them and combines their results.",
        properties: ["Divide the input.", "Solve subproblems.", "Combine results.", "Often uses recursion."],
        uses: ["Merge Sort", "Quick Sort", "Binary Search"],
        complexity: [["Depends on recurrence", "Depends on recurrence"]],
        code: `// Divide the problem.
// Solve smaller subproblems.
// Combine their answers.`
    },

    "Graph Algorithms": {
        definition: "Graph algorithms process vertices and edges to solve traversal, connectivity, shortest-path and spanning-tree problems.",
        properties: ["Can use adjacency lists or matrices.", "BFS uses a queue.", "DFS uses recursion or a stack.", "Weighted graphs need suitable algorithms."],
        uses: ["Shortest paths", "Connectivity", "Network design"],
        complexity: [["BFS", "O(V + E)"], ["DFS", "O(V + E)"]],
        code: `// BFS: use a queue.
// DFS: use recursion or a stack.
// Track visited vertices.`
    },

    "Big O Notation": {
        definition: "Big O notation describes an asymptotic upper bound on how an algorithm's resource usage grows with input size.",
        properties: ["Focuses on growth rate.", "Ignores constant factors.", "Describes an upper bound, not exact runtime."],
        uses: ["Comparing algorithms", "Analyzing scalability"],
        complexity: [["Constant", "O(1)"], ["Logarithmic", "O(log n)"], ["Linear", "O(n)"], ["Quadratic", "O(n²)"]],
        code: `// One loop over n elements: O(n)
// Two nested loops over n: O(n²)
// Repeatedly halve n: O(log n)`
    },

    "Time Complexity": {
        definition: "Time complexity describes how the number of operations grows as the input size increases.",
        properties: ["Depends on input size.", "Can be expressed using asymptotic notation.", "Analyze loops, recursion and operations."],
        uses: ["Algorithm comparison", "Performance estimation"],
        complexity: [["Single loop", "O(n)"], ["Nested loops", "Often O(n²)"], ["Halving loop", "O(log n)"]],
        code: `for (int i = 0; i < n; i++) {
    // O(n) iterations
}`
    },

    "Space Complexity": {
        definition: "Space complexity describes how memory usage grows with input size, including auxiliary memory when specified.",
        properties: ["Includes variables and data structures.", "Recursive calls use stack memory.", "Input storage and auxiliary space should be distinguished."],
        uses: ["Memory analysis", "Choosing algorithms"],
        complexity: [["Few variables", "O(1) auxiliary space"], ["Extra array of n", "O(n)"], ["Recursion depth n", "O(n) stack"]],
        code: `// A fixed number of variables: O(1)
// An extra array of n elements: O(n)`
    },

    "Best / Average / Worst Case": {
        definition: "These describe algorithm performance under the most favorable, typical or least favorable inputs of a given size.",
        properties: ["Best case is the most favorable input.", "Worst case is the least favorable input.", "Average case depends on an input distribution."],
        uses: ["Performance analysis", "Comparing algorithms"],
        complexity: [["Best", "Most favorable"], ["Average", "Expected under a model"], ["Worst", "Least favorable"]],
        code: `// Linear Search:
// Best: target at first position.
// Worst: target absent or at last position.`
    },

    "Amortized Analysis": {
        definition: "Amortized analysis studies the average cost per operation over a sequence of operations, even when some individual operations are expensive.",
        properties: ["Analyzes a sequence of operations.", "Does not require random inputs.", "Can use aggregate, accounting or potential methods."],
        uses: ["Dynamic array resizing", "Data structure operation analysis"],
        complexity: [["Dynamic array append", "O(1) amortized"]],
        code: `// Some appends may trigger resizing.
// Across many appends, the average
// cost per append is O(1) amortized.`
    },

    "Two Pointers": {
        definition: "The Two Pointers technique uses two indexes to process a sequence efficiently.",
        properties: ["Pointers can move toward each other.", "They can also move in the same direction.", "Often reduces nested loops."],
        uses: ["Pair sum in sorted arrays", "Removing duplicates", "Partitioning"],
        complexity: [["Typical traversal", "O(n)"]],
        code: `int left = 0;
int right = arr.length - 1;

while (left < right) {
    // Process arr[left] and arr[right]
    left++;
    right--;
}`
    },

    "Sliding Window": {
        definition: "Sliding Window maintains a range of elements and moves that range through a sequence.",
        properties: ["Can use fixed-size or variable-size windows.", "Often maintains a running sum or count.", "Can reduce repeated work."],
        uses: ["Maximum sum subarray of size k", "Longest valid substring"],
        complexity: [["Common pattern", "O(n)"]],
        code: `int left = 0;

for (int right = 0; right < arr.length; right++) {
    // Add current element.

    while (windowIsInvalid()) {
        // Remove arr[left].
        left++;
    }
}`
    },

    "Fast & Slow Pointers": {
        definition: "Fast and Slow Pointers uses two references that move at different speeds through a linked structure or sequence.",
        properties: ["Fast may move two steps.", "Slow may move one step.", "Their meeting can reveal a cycle."],
        uses: ["Cycle detection", "Finding the middle of a linked list"],
        complexity: [["Time", "O(n)"], ["Extra space", "O(1)"]],
        code: `Node slow = head;
Node fast = head;

while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}`
    },

    "Prefix Sum": {
        definition: "Prefix Sum stores cumulative totals so that range-sum queries can be answered efficiently.",
        properties: ["Build a cumulative array.", "Range sums use subtraction.", "Commonly uses O(n) preprocessing."],
        uses: ["Range sum queries", "Subarray sum problems"],
        complexity: [["Build", "O(n)"], ["Range query", "O(1)"]],
        code: `prefix[0] = arr[0];

for (int i = 1; i < arr.length; i++) {
    prefix[i] = prefix[i - 1] + arr[i];
}

// Inclusive range sum l to r:
// prefix[r] - prefix[l - 1]`
    },

    "Binary Search on Answer": {
        definition: "Binary Search on Answer searches a range of possible answers when feasibility is monotonic.",
        properties: ["Define a candidate answer range.", "Create a feasibility check.", "Use binary search when feasibility changes monotonically."],
        uses: ["Minimum feasible capacity", "Maximum achievable minimum distance"],
        complexity: [["Typical", "O(log R × check cost)"]],
        code: `int low = minimum;
int high = maximum;

while (low < high) {
    int mid = low + (high - low) / 2;

    if (isPossible(mid)) {
        high = mid;
    } else {
        low = mid + 1;
    }
}`
    },

    "Frequency Counting": {
        definition: "Frequency counting records how many times each value appears.",
        properties: ["Can use arrays or maps.", "Useful for duplicates.", "Can often be done in one traversal."],
        uses: ["Anagrams", "Duplicate detection", "Counting occurrences"],
        complexity: [["Using a map", "O(n) average"]],
        code: `HashMap<Integer, Integer> freq =
    new HashMap<>();

for (int value : arr) {
    freq.put(value, freq.getOrDefault(value, 0) + 1);
}`
    },

    "Monotonic Stack": {
        definition: "A monotonic stack maintains elements in increasing or decreasing order while processing a sequence.",
        properties: ["Elements are pushed and popped.", "Each element is often pushed and popped once.", "Useful for next greater or smaller element problems."],
        uses: ["Next greater element", "Stock span", "Histogram problems"],
        complexity: [["Typical", "O(n)"]],
        code: `Stack<Integer> stack = new Stack<>();

for (int value : arr) {
    while (!stack.isEmpty() && stack.peek() < value) {
        stack.pop();
    }

    stack.push(value);
}`
    },

    "BFS & DFS": {
        definition: "BFS explores a graph level by level, while DFS explores one path deeply before backtracking.",
        properties: ["BFS commonly uses a queue.", "DFS commonly uses recursion or a stack.", "Both need visited tracking for general graphs."],
        uses: ["Graph traversal", "Connected components", "Path exploration"],
        complexity: [["BFS adjacency list", "O(V + E)"], ["DFS adjacency list", "O(V + E)"]],
        code: `// BFS outline:
Queue<Integer> queue = new LinkedList<>();
boolean[] visited = new boolean[n];

queue.add(start);
visited[start] = true;`
    },

    "Topological Sorting": {
        definition: "Topological Sorting produces a linear ordering of vertices in a directed acyclic graph such that every directed edge goes from earlier to later.",
        properties: ["Only applies to DAGs.", "Can use DFS or Kahn's algorithm.", "A graph with a directed cycle has no topological ordering."],
        uses: ["Task scheduling", "Dependency resolution"],
        complexity: [["Time", "O(V + E)"]],
        code: `// Kahn's algorithm outline:
// Calculate indegrees.
// Add zero-indegree vertices to a queue.
// Remove and process vertices.
// Reduce neighboring indegrees.`
    },

    "Union Find (DSU)": {
        definition: "Disjoint Set Union maintains a collection of non-overlapping sets and supports finding and merging components.",
        properties: ["Find identifies a representative.", "Union merges two sets.", "Path compression and union by size/rank improve performance."],
        uses: ["Connectivity", "Kruskal's algorithm"],
        complexity: [["With optimizations", "Nearly O(1) amortized"]],
        code: `int find(int x) {
    if (parent[x] != x) {
        parent[x] = find(parent[x]);
    }

    return parent[x];
}`
    },

    "Arrays & Strings": {
        definition: "Java arrays store fixed-size sequences, while String stores immutable character sequences.",
        properties: ["Arrays use length.", "Strings use length().", "Arrays can store primitive values.", "String objects are immutable."],
        uses: ["Basic data processing", "Text processing"],
        complexity: [["Array access", "O(1)"], ["String character access", "O(1)"]],
        code: `int[] arr = new int[5];
String text = "Java";

System.out.println(arr.length);
System.out.println(text.length());`
    },

    "ArrayList": {
        definition: "ArrayList is a resizable-array implementation of the List interface in Java.",
        properties: ["Can grow dynamically.", "Allows indexed access.", "Allows duplicate elements.", "Insertion in the middle shifts later elements."],
        uses: ["Dynamic lists", "Storing collections"],
        complexity: [["Get", "O(1)"], ["Append", "O(1) amortized"], ["Middle insert", "O(n)"]],
        code: `ArrayList<Integer> list = new ArrayList<>();

list.add(10);
list.add(20);

System.out.println(list.get(0));
list.remove(1);`
    },

    "HashMap": {
        definition: "HashMap stores data as key-value pairs and uses hashing to locate entries.",
        properties: ["Keys are unique.", "Values may repeat.", "Allows one null key.", "Does not guarantee insertion order."],
        uses: ["Lookup tables", "Frequency maps"],
        complexity: [["Average get", "O(1)"], ["Average put", "O(1)"]],
        code: `HashMap<String, Integer> map = new HashMap<>();

map.put("A", 10);
map.put("B", 20);

System.out.println(map.get("A"));`
    },

    "HashSet": {
        definition: "HashSet stores unique elements using hashing.",
        properties: ["Duplicate values are not stored.", "Does not guarantee order.", "Allows one null element."],
        uses: ["Duplicate removal", "Membership checks"],
        complexity: [["Average add", "O(1)"], ["Average contains", "O(1)"]],
        code: `HashSet<Integer> set = new HashSet<>();

set.add(10);
set.add(20);
set.add(10);

System.out.println(set.size());`
    },

    "Stack & Queue": {
        definition: "Stack and Queue are linear data structures. A stack follows LIFO, while a queue follows FIFO.",
        properties: ["Stack uses push and pop.", "Queue uses offer and poll.", "Both can be implemented using other structures."],
        uses: ["Expression processing", "Scheduling", "Traversal"],
        complexity: [["Typical insertion", "O(1)"], ["Typical removal", "O(1)"]],
        code: `Stack<Integer> stack = new Stack<>();
Queue<Integer> queue = new LinkedList<>();

stack.push(10);
queue.offer(10);`
    },

    "PriorityQueue": {
        definition: "PriorityQueue processes elements according to priority rather than insertion order.",
        properties: ["Java PriorityQueue is a min-heap by default.", "The head is the least element by natural ordering.", "Equal-priority ordering is not guaranteed."],
        uses: ["Scheduling", "Dijkstra's algorithm", "Top-k problems"],
        complexity: [["Peek", "O(1)"], ["Offer", "O(log n)"], ["Poll", "O(log n)"]],
        code: `PriorityQueue<Integer> pq = new PriorityQueue<>();

pq.offer(30);
pq.offer(10);
pq.offer(20);

System.out.println(pq.peek());`
    },

    "Collections Framework": {
        definition: "The Java Collections Framework provides interfaces and classes for storing and manipulating groups of objects.",
        properties: ["List preserves positional order.", "Set stores unique elements.", "Queue supports processing order.", "Map stores key-value pairs."],
        uses: ["Managing collections", "Reusable data structures"],
        complexity: [["Depends on implementation", "Varies"]],
        code: `List<Integer> list = new ArrayList<>();
Set<Integer> set = new HashSet<>();
Map<String, Integer> map = new HashMap<>();`
    },

    "Java Recursion Templates": {
        definition: "A recursive Java method calls itself with a smaller or simpler input until a base case is reached.",
        properties: ["Base case stops recursion.", "Recursive call must make progress.", "Return types must match the method."],
        uses: ["Factorial", "Tree traversal", "Recursive search"],
        complexity: [["Depends on recurrence", "Depends on recurrence"]],
        code: `int sum(int n) {
    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}`
    }
};


/* ==========================================
   3. NOTES GENERATOR
========================================== */

function getTopicContent(topic) {
    return topicContent[topic.name] || {
        definition: topic.description,
        properties: [
            "Understand the basic idea.",
            "Know the important operations.",
            "Learn the conditions under which it is useful.",
            "Practice a small example."
        ],
        uses: ["Problem solving", "Algorithm design"],
        complexity: [["Depends on implementation", "Varies"]],
        code: `// Study the concept of ${topic.name}.`
    };
}

function createNote(topic) {
    const content = getTopicContent(topic);

    return {
        id: topic.id,
        name: topic.name,
        category: topic.category,
        definition: content.definition,
        properties: content.properties,
        uses: content.uses,
        complexity: content.complexity,
        short: `${content.definition} ${content.properties.slice(0, 2).join(" ")}`,
        quick: content.properties.slice(0, 2),
        detailed: content.properties
    };
}

const notes = topics.map(createNote);


/* ==========================================
   4. LOCAL STORAGE
========================================== */

const STORAGE_KEY = "algovista_revision_vault";

let saved = {};

try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
    saved = {};
}

saved.bookmarks ||= [];
saved.reviewed ||= [];
saved.recent ||= [];
saved.personalNotes ||= [];
saved.planner ||= [];
saved.examDate ||= "";

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (error) {
        console.warn("Could not save revision data.", error);
    }

    updateDashboard();
}

function isBookmarked(id) {
    return saved.bookmarks.includes(id);
}

function isReviewed(id) {
    return saved.reviewed.includes(id);
}


/* ==========================================
   5. GENERAL HELPERS
========================================== */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function showMessage(message) {
    alert(message);
}

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        showMessage("Copied successfully!");
    } catch (error) {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();

        try {
            document.execCommand("copy");
            showMessage("Copied successfully!");
        } catch (copyError) {
            showMessage("Copy is unavailable in this browser context.");
        }

        area.remove();
    }
}

function addRecent(id) {
    saved.recent = saved.recent.filter(item => item !== id);
    saved.recent.unshift(id);
    saved.recent = saved.recent.slice(0, 8);
    saveData();
}

function getTopic(id) {
    return topics.find(topic => topic.id === Number(id));
}


/* ==========================================
   6. DASHBOARD
========================================== */

function updateDashboard() {
    const total = topics.length;
    const reviewed = saved.reviewed.length;
    const bookmarks = saved.bookmarks.length;
    const percent = Math.round((reviewed / total) * 100);

    document.getElementById("total-sheets").textContent = total;
    document.getElementById("reviewed-sheets").textContent = reviewed;
    document.getElementById("bookmarked-sheets").textContent = bookmarks;
    document.getElementById("progress-percent").textContent = percent + "%";

    document.getElementById("progress-text").textContent =
        `${reviewed} / ${total} COMPLETED`;

    document.getElementById("progress-fill").style.width = percent + "%";

    document.getElementById("exam-completed-count").textContent =
        `${reviewed} / ${total}`;

    document.getElementById("exam-progress-fill").style.width =
        percent + "%";

    document.getElementById("year").textContent =
        new Date().getFullYear();
}


/* ==========================================
   7. CHEAT SHEET CARDS
========================================== */

let activeCategory = "all";
let activeDifficulty = "all";
let activeSort = "default";
let bookmarkOnly = false;
let searchText = "";

const sheetsGrid = document.getElementById("sheets-grid");

function renderSheets() {
    let filtered = topics.filter(topic => {
        const categoryMatch =
            activeCategory === "all" ||
            topic.category === activeCategory;

        const difficultyMatch =
            activeDifficulty === "all" ||
            topic.difficulty === activeDifficulty;

        const bookmarkMatch =
            !bookmarkOnly || isBookmarked(topic.id);

        const searchMatch =
            `${topic.name} ${topic.category} ${topic.description}`
                .toLowerCase()
                .includes(searchText.toLowerCase());

        return categoryMatch &&
            difficultyMatch &&
            bookmarkMatch &&
            searchMatch;
    });

    if (activeSort === "alphabetical") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (activeSort === "difficulty") {
        const order = {
            Beginner: 1,
            Intermediate: 2,
            Advanced: 3
        };

        filtered.sort((a, b) =>
            order[a.difficulty] - order[b.difficulty]
        );
    }

    if (activeSort === "recent") {
        filtered.sort((a, b) => {
            return saved.recent.indexOf(a.id) -
                saved.recent.indexOf(b.id);
        });
    }

    document.getElementById("results-count").textContent =
        `${filtered.length} TOPICS FOUND`;

    sheetsGrid.innerHTML = "";

    document.getElementById("empty-state").hidden =
        filtered.length !== 0;

    filtered.forEach(topic => {
        const card = document.createElement("article");
        card.className = "sheet-card";

        card.innerHTML = `
            <div class="sheet-card-top">
                <span class="sheet-number">
                    ${String(topic.id).padStart(2, "0")}
                </span>

                <button class="sheet-bookmark"
                    data-bookmark="${topic.id}"
                    aria-label="Bookmark ${escapeHTML(topic.name)}">
                    ${isBookmarked(topic.id) ? "★" : "☆"}
                </button>
            </div>

            <span class="sheet-category">
                ${escapeHTML(topic.category.toUpperCase())}
            </span>

            <h3>${escapeHTML(topic.name)}</h3>

            <p>${escapeHTML(topic.description)}</p>

            <div class="sheet-card-bottom">
                <span>${escapeHTML(topic.difficulty.toUpperCase())}</span>

                <button class="sheet-open"
                    data-open-topic="${topic.id}">
                    OPEN SHEET ↗
                </button>
            </div>
        `;

        sheetsGrid.appendChild(card);
    });
}

document.getElementById("category-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll(".category-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    button.classList.add("active");
    renderSheets();
});

document.getElementById("difficulty-filter").addEventListener("change", event => {
    activeDifficulty = event.target.value;
    renderSheets();
});

document.getElementById("sort-filter").addEventListener("change", event => {
    activeSort = event.target.value;
    renderSheets();
});

document.getElementById("bookmarks-filter").addEventListener("click", () => {
    bookmarkOnly = !bookmarkOnly;

    document.getElementById("bookmarks-filter").textContent =
        bookmarkOnly ? "★ SHOW ALL" : "☆ BOOKMARKS ONLY";

    renderSheets();
});

document.getElementById("global-search").addEventListener("input", event => {
    searchText = event.target.value;
    renderSheets();
});

document.getElementById("global-search-clear").addEventListener("click", () => {
    document.getElementById("global-search").value = "";
    searchText = "";
    renderSheets();
});

document.getElementById("reset-filters").addEventListener("click", () => {
    activeCategory = "all";
    activeDifficulty = "all";
    activeSort = "default";
    bookmarkOnly = false;
    searchText = "";

    document.getElementById("global-search").value = "";
    document.getElementById("difficulty-filter").value = "all";
    document.getElementById("sort-filter").value = "default";
    document.getElementById("bookmarks-filter").textContent = "☆ BOOKMARKS ONLY";

    document.querySelectorAll(".category-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.category === "all");
    });

    renderSheets();
});

document.querySelector(".quick-search-tags").addEventListener("click", event => {
    const button = event.target.closest("[data-search]");
    if (!button) return;

    const value = button.dataset.search;

    document.getElementById("global-search").value = value;
    searchText = value;

    document.getElementById("cheat-sheets").scrollIntoView();
    renderSheets();
});


/* ==========================================
   8. GLOBAL SEARCH RESULTS
========================================== */

document.getElementById("global-search").addEventListener("input", event => {
    const query = event.target.value.toLowerCase();
    const resultBox = document.getElementById("global-search-results");

    if (!query.trim()) {
        resultBox.innerHTML = "";
        return;
    }

    const results = topics.filter(topic =>
        `${topic.name} ${topic.category} ${topic.description}`
            .toLowerCase()
            .includes(query)
    ).slice(0, 6);

    resultBox.innerHTML = results.map(topic => `
        <button class="related-topic-button"
            data-open-topic="${topic.id}">
            ${escapeHTML(topic.name)} ↗
        </button>
    `).join("");
});


/* ==========================================
   9. TOPIC DETAIL VIEW
========================================== */

let currentTopic = null;

function openTopic(id) {
    const topic = getTopic(id);
    if (!topic) return;

    currentTopic = topic;

    const content = getTopicContent(topic);

    addRecent(topic.id);

    document.getElementById("sheets-grid").hidden = true;
    document.querySelector(".filter-panel").hidden = true;
    document.querySelector(".category-tabs").hidden = true;
    document.querySelector(".results-heading").hidden = true;
    document.getElementById("empty-state").hidden = true;

    document.getElementById("detail-section").hidden = false;

    document.getElementById("detail-content").innerHTML = `
        <p class="eyebrow">
            ${escapeHTML(topic.category.toUpperCase())}
            / ${escapeHTML(topic.difficulty.toUpperCase())}
        </p>

        <h2 class="detail-title">
            ${escapeHTML(topic.name.toUpperCase())}.
        </h2>

        <p class="detail-description">
            ${escapeHTML(content.definition)}
        </p>

        <div class="detail-block">
            <h3>01 / KEY PROPERTIES</h3>
            <ul>
                ${content.properties.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>
        </div>

        <div class="detail-block">
            <h3>02 / IMPORTANT APPLICATIONS</h3>
            <ul>
                ${content.uses.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>
        </div>

        <div class="detail-block">
            <h3>03 / TIME AND SPACE COMPLEXITY</h3>

            <div class="table-wrapper">
                <table class="detail-table">
                    <thead>
                        <tr>
                            <th>OPERATION / CASE</th>
                            <th>COMPLEXITY</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${content.complexity.map(item => `
                            <tr>
                                <td>${escapeHTML(item[0])}</td>
                                <td>${escapeHTML(item[1])}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="detail-block">
            <h3>04 / JAVA CODE REFERENCE</h3>

            <pre class="code-snippet">${escapeHTML(content.code)}</pre>

            <button class="copy-code" id="copy-topic-code">
                COPY CODE ↗
            </button>
        </div>

        <div class="detail-block">
            <h3>05 / QUICK REVISION</h3>
            <p>${escapeHTML(content.definition)}</p>
            <ul>
                ${content.properties.slice(0, 3).map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>
        </div>
    `;

    document.getElementById("detail-bookmark").textContent =
        isBookmarked(topic.id) ? "★ BOOKMARKED" : "☆ BOOKMARK";

    document.getElementById("review-status").textContent =
        isReviewed(topic.id) ? "REVIEWED ✓" : "NOT REVIEWED";

    const related = topics.filter(item =>
        item.category === topic.category && item.id !== topic.id
    ).slice(0, 5);

    document.getElementById("related-topics-list").innerHTML =
        related.map(item => `
            <button class="related-topic-button"
                data-open-topic="${item.id}">
                ${escapeHTML(item.name)}
            </button>
        `).join("");

    document.getElementById("detail-section").scrollIntoView();
}

document.addEventListener("click", event => {
    const openButton = event.target.closest("[data-open-topic]");

    if (openButton) {
        openTopic(openButton.dataset.openTopic);
    }

    const bookmarkButton = event.target.closest("[data-bookmark]");

    if (bookmarkButton) {
        toggleBookmark(Number(bookmarkButton.dataset.bookmark));
    }

    if (event.target.id === "copy-topic-code" && currentTopic) {
        copyText(getTopicContent(currentTopic).code);
    }
});

document.getElementById("back-to-library").addEventListener("click", () => {
    document.getElementById("detail-section").hidden = true;
    document.getElementById("sheets-grid").hidden = false;
    document.querySelector(".filter-panel").hidden = false;
    document.querySelector(".category-tabs").hidden = false;
    document.querySelector(".results-heading").hidden = false;

    renderSheets();
});

document.getElementById("detail-bookmark").addEventListener("click", () => {
    if (currentTopic) {
        toggleBookmark(currentTopic.id);
        document.getElementById("detail-bookmark").textContent =
            isBookmarked(currentTopic.id) ? "★ BOOKMARKED" : "☆ BOOKMARK";
    }
});

document.getElementById("mark-reviewed").addEventListener("click", () => {
    if (!currentTopic) return;

    if (!isReviewed(currentTopic.id)) {
        saved.reviewed.push(currentTopic.id);
    }

    saveData();

    document.getElementById("review-status").textContent = "REVIEWED ✓";
    renderSheets();
});

document.getElementById("print-sheet").addEventListener("click", () => {
    window.print();
});


/* ==========================================
   10. BOOKMARKS
========================================== */

function toggleBookmark(id) {
    if (isBookmarked(id)) {
        saved.bookmarks = saved.bookmarks.filter(item => item !== id);
    } else {
        saved.bookmarks.push(id);
    }

    saveData();
    renderSheets();
    renderSaved();
}

function renderSaved() {
    const list = document.getElementById("saved-list");

    const type =
        document.querySelector(".bookmark-tab.active").dataset.bookmarkType;

    let items = saved.bookmarks.map(id => ({
        type: "sheets",
        topic: getTopic(id)
    })).filter(item => item.topic);

    if (type === "notes") {
        items = saved.personalNotes
            .filter(note => note.bookmarked)
            .map(note => ({
                type: "notes",
                topic: note
            }));
    }

    if (type === "sheets") {
        items = items.filter(item => item.type === "sheets");
    }

    list.innerHTML = "";

    if (items.length === 0) {
        list.innerHTML = "<p>No bookmarks saved yet.</p>";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("article");
        card.className = "saved-item";

        card.innerHTML = `
            <h3>${escapeHTML(item.topic.name || item.topic.title)}</h3>
            <p>${escapeHTML(item.type === "sheets" ? item.topic.category : "PERSONAL NOTE")}</p>
            <button>${item.type === "sheets" ? "OPEN TOPIC" : "VIEW NOTE"}</button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            if (item.type === "sheets") {
                openTopic(item.topic.id);
            } else {
                showMessage(item.topic.content);
            }
        });

        list.appendChild(card);
    });
}

document.querySelector(".bookmark-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-bookmark-type]");
    if (!button) return;

    document.querySelectorAll(".bookmark-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    button.classList.add("active");
    renderSaved();
});


/* ==========================================
   11. SHORT NOTES
========================================== */

let noteLength = "all";

function renderNotes() {
    const query =
        document.getElementById("notes-search").value.toLowerCase();

    const category =
        document.getElementById("notes-category").value;

    const filtered = notes.filter(note => {
        const matchesSearch =
            `${note.name} ${note.definition}`.toLowerCase().includes(query);

        const matchesCategory =
            category === "all" || note.category === category;

        return matchesSearch && matchesCategory;
    });

    document.getElementById("notes-grid").innerHTML =
        filtered.map(note => `
            <article class="note-card">
                <span class="eyebrow">${escapeHTML(note.category)}</span>
                <h3>${escapeHTML(note.name)}</h3>
                <p>${escapeHTML(note.short)}</p>
                <button data-open-note="${note.id}">
                    READ NOTES ↗
                </button>
            </article>
        `).join("");
}

document.getElementById("notes-search").addEventListener("input", renderNotes);
document.getElementById("notes-category").addEventListener("change", renderNotes);

document.querySelector(".note-length-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-length]");
    if (!button) return;

    noteLength = button.dataset.length;

    document.querySelectorAll(".note-length").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");
    renderNotes();
});

let currentNote = null;

function openNote(id) {
    const note = notes.find(item => item.id === Number(id));
    if (!note) return;

    currentNote = note;

    document.getElementById("notes-grid").hidden = true;
    document.getElementById("note-detail").hidden = false;

    document.getElementById("note-detail-content").innerHTML = `
        <div class="note-detail-content">
            <p class="eyebrow">${escapeHTML(note.category)}</p>

            <h2>${escapeHTML(note.name)} — SHORT NOTES</h2>

            <h3>Definition</h3>
            <p>${escapeHTML(note.definition)}</p>

            <h3>Important Properties</h3>
            <ul>
                ${note.properties.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>

            <h3>Applications</h3>
            <ul>
                ${note.uses.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>

            <h3>Complexity</h3>
            <ul>
                ${note.complexity.map(item =>
                    `<li>${escapeHTML(item[0])}: ${escapeHTML(item[1])}</li>`
                ).join("")}
            </ul>

            <h3>Remember</h3>
            <p>${escapeHTML(note.quick.join(" "))}</p>
        </div>
    `;

    document.getElementById("note-detail").scrollIntoView();
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-open-note]");

    if (button) {
        openNote(button.dataset.openNote);
    }
});

document.getElementById("close-note").addEventListener("click", () => {
    document.getElementById("note-detail").hidden = true;
    document.getElementById("notes-grid").hidden = false;
});

document.getElementById("copy-note").addEventListener("click", () => {
    if (!currentNote) return;

    copyText(
        `${currentNote.name}\n\n${currentNote.definition}\n\n` +
        currentNote.properties.join("\n")
    );
});

document.getElementById("note-mark-reviewed").addEventListener("click", () => {
    if (!currentNote) return;

    if (!saved.reviewed.includes(currentNote.id)) {
        saved.reviewed.push(currentNote.id);
    }

    saveData();
    showMessage("Note marked as revised!");
});

document.getElementById("note-bookmark").addEventListener("click", () => {
    if (!currentNote) return;

    const existing = saved.personalNotes.find(
        item => item.id === "topic-" + currentNote.id
    );

    if (existing) {
        existing.bookmarked = !existing.bookmarked;
    } else {
        saved.personalNotes.push({
            id: "topic-" + currentNote.id,
            title: currentNote.name,
            content: currentNote.definition,
            bookmarked: true
        });
    }

    saveData();
    renderSaved();
});


/* ==========================================
   12. EXAM ANSWER BANK
========================================== */

const examQuestions = [
    {
        topic: "Data Structures",
        marks: 2,
        question: "Define a data structure.",
        answer: "A data structure is a way of organizing and storing data so that it can be accessed and modified efficiently."
    },
    {
        topic: "Data Structures",
        marks: 3,
        question: "Differentiate between linear and non-linear data structures.",
        answer: "Linear structures arrange elements sequentially, such as arrays and linked lists. Non-linear structures arrange elements hierarchically or as networks, such as trees and graphs."
    },
    {
        topic: "Data Structures",
        marks: 5,
        question: "Explain the advantages of linked lists.",
        answer: "Linked lists support dynamic memory allocation, do not require contiguous memory, and allow efficient insertion or deletion when the relevant node is known. Their disadvantages include sequential access and extra memory for links."
    },
    {
        topic: "Algorithms",
        marks: 2,
        question: "What is Binary Search?",
        answer: "Binary Search is a searching algorithm that repeatedly divides a sorted search space into halves until the target is found or the search range becomes empty."
    },
    {
        topic: "Algorithms",
        marks: 5,
        question: "Explain Bubble Sort.",
        answer: "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. After each pass, a largest remaining element reaches its final position. Its average and worst-case time complexity is O(n²)."
    },
    {
        topic: "Algorithms",
        marks: 5,
        question: "Explain Merge Sort using divide and conquer.",
        answer: "Merge Sort divides the array into two halves, recursively sorts each half and merges the sorted halves. Its time complexity is O(n log n) in best, average and worst cases."
    },
    {
        topic: "Advanced DSA",
        marks: 2,
        question: "What is recursion?",
        answer: "Recursion is a technique in which a function calls itself to solve smaller instances of a problem. It requires a base case to stop."
    },
    {
        topic: "Advanced DSA",
        marks: 5,
        question: "Differentiate between Greedy and Dynamic Programming.",
        answer: "Greedy algorithms make a locally optimal choice at each step and generally do not reconsider it. Dynamic Programming solves and stores overlapping subproblems and combines their results. Both need appropriate properties to guarantee an optimal solution."
    },
    {
        topic: "Complexity",
        marks: 2,
        question: "Define time complexity.",
        answer: "Time complexity describes how the number of operations performed by an algorithm grows with input size."
    },
    {
        topic: "Complexity",
        marks: 3,
        question: "What is the difference between O(n) and O(log n)?",
        answer: "O(n) grows linearly with input size. O(log n) grows logarithmically, often when the problem size is repeatedly divided by a constant factor."
    }
];

function renderAnswerBank() {
    const category = document.getElementById("answer-topic-filter").value;
    const marks = document.getElementById("answer-marks-filter").value;

    const filtered = examQuestions.filter(item =>
        (category === "all" || item.topic === category) &&
        (marks === "all" || String(item.marks) === marks)
    );

    document.getElementById("answer-bank-grid").innerHTML =
        filtered.map((item, index) => `
            <article class="answer-card">
                <span class="eyebrow">${item.topic} / ${item.marks} MARKS</span>
                <h3>${escapeHTML(item.question)}</h3>
                <button data-answer-index="${examQuestions.indexOf(item)}">
                    VIEW ANSWER ↗
                </button>
            </article>
        `).join("");
}

document.getElementById("answer-topic-filter").addEventListener("change", renderAnswerBank);
document.getElementById("answer-marks-filter").addEventListener("change", renderAnswerBank);

document.addEventListener("click", event => {
    const button = event.target.closest("[data-answer-index]");
    if (!button) return;

    const item = examQuestions[Number(button.dataset.answerIndex)];

    document.getElementById("answer-bank-grid").hidden = true;
    document.getElementById("answer-detail").hidden = false;

    document.getElementById("answer-content").innerHTML = `
        <p class="eyebrow">${item.marks} MARKS / ${item.topic}</p>
        <h2>${escapeHTML(item.question)}</h2>
        <p>${escapeHTML(item.answer)}</p>
    `;
});

document.getElementById("close-answer").addEventListener("click", () => {
    document.getElementById("answer-detail").hidden = true;
    document.getElementById("answer-bank-grid").hidden = false;
});

document.getElementById("copy-answer").addEventListener("click", () => {
    copyText(document.getElementById("answer-content").innerText);
});


/* ==========================================
   13. COMPARISON TABLES
========================================== */

const comparisons = {
    "array-linkedlist": {
        title: "Array vs Linked List",
        rows: [
            ["Memory", "Contiguous", "Nodes may be non-contiguous"],
            ["Size", "Fixed after creation", "Dynamic"],
            ["Access", "O(1) by index", "O(n)"],
            ["Insertion", "May require shifting", "O(1) at known position"],
            ["Extra memory", "Low overhead", "Stores links"]
        ]
    },

    "stack-queue": {
        title: "Stack vs Queue",
        rows: [
            ["Order", "LIFO", "FIFO"],
            ["Insertion", "Push", "Enqueue"],
            ["Removal", "Pop", "Dequeue"],
            ["Access", "Top", "Front"],
            ["Example", "Undo", "Scheduling"]
        ]
    },

    "tree-bst": {
        title: "Binary Tree vs BST",
        rows: [
            ["Structure", "At most two children", "Binary tree with ordering rule"],
            ["Ordering", "No general order", "Left smaller, right larger by convention"],
            ["Search", "May be O(n)", "Average O(log n) when balanced"],
            ["Inorder", "Not necessarily sorted", "Sorted for distinct keys"]
        ]
    },

    "bfs-dfs": {
        title: "BFS vs DFS",
        rows: [
            ["Traversal", "Level by level", "Depth first"],
            ["Main structure", "Queue", "Stack or recursion"],
            ["Shortest unweighted path", "Finds shortest path by edge count", "Not guaranteed"],
            ["Complexity", "O(V + E)", "O(V + E)"]
        ]
    },

    "linear-binary": {
        title: "Linear Search vs Binary Search",
        rows: [
            ["Method", "Checks one by one", "Repeatedly halves range"],
            ["Sorted data", "Not required", "Required for standard array version"],
            ["Worst time", "O(n)", "O(log n)"],
            ["Implementation", "Simple", "Needs boundary handling"]
        ]
    },

    "merge-quick": {
        title: "Merge Sort vs Quick Sort",
        rows: [
            ["Method", "Divide and merge", "Partition around pivot"],
            ["Average time", "O(n log n)", "O(n log n)"],
            ["Worst time", "O(n log n)", "O(n²)"],
            ["Extra memory", "O(n) for array implementation", "Usually recursion stack"],
            ["Stability", "Stable standard implementation", "Usually unstable"]
        ]
    },

    "greedy-dp": {
        title: "Greedy vs Dynamic Programming",
        rows: [
            ["Approach", "Locally optimal choice", "Solve and combine subproblems"],
            ["Stored results", "Usually not required", "Usually stored"],
            ["Reconsider choices", "Usually no", "Considers subproblem alternatives"],
            ["Examples", "Activity selection", "Knapsack"]
        ]
    },

    "recursion-iteration": {
        title: "Recursion vs Iteration",
        rows: [
            ["Method", "Function calls itself", "Uses loops"],
            ["Memory", "Call stack", "Often constant extra space"],
            ["Termination", "Base case", "Loop condition"],
            ["Examples", "Tree traversal", "Array traversal"]
        ]
    },

    "prim-kruskal": {
        title: "Prim's vs Kruskal's Algorithm",
        rows: [
            ["Approach", "Grows one tree", "Selects edges in increasing order"],
            ["Main structure", "Priority queue often used", "Disjoint Set Union often used"],
            ["Best suited", "Often useful for dense graphs", "Often useful for sparse graphs"],
            ["Goal", "Minimum spanning tree", "Minimum spanning tree"]
        ]
    }
};

function renderComparison() {
    const key = document.getElementById("comparison-select").value;
    const item = comparisons[key];

    document.getElementById("comparison-content").innerHTML = `
        <h3 style="padding:20px">${escapeHTML(item.title)}</h3>

        <table class="comparison-table">
            <thead>
                <tr>
                    <th>FEATURE</th>
                    <th>CONCEPT A</th>
                    <th>CONCEPT B</th>
                </tr>
            </thead>

            <tbody>
                ${item.rows.map(row => `
                    <tr>
                        <td><strong>${escapeHTML(row[0])}</strong></td>
                        <td>${escapeHTML(row[1])}</td>
                        <td>${escapeHTML(row[2])}</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

document.getElementById("comparison-select").addEventListener("change", renderComparison);


/* ==========================================
   14. FORMULA SHEET
========================================== */

const formulas = [
    ["Constant", "O(1)", "Does not grow with input size."],
    ["Logarithmic", "O(log n)", "Repeatedly divides the problem."],
    ["Linear", "O(n)", "One pass through the input."],
    ["Linearithmic", "O(n log n)", "Common in efficient comparison sorting."],
    ["Quadratic", "O(n²)", "Often two nested loops."],
    ["Cubic", "O(n³)", "Often three nested loops."],
    ["Factorial", "O(n!)", "Can occur when enumerating permutations."],
    ["Binary Search", "T(n) = T(n/2) + O(1)", "Repeated halving."],
    ["Merge Sort", "T(n) = 2T(n/2) + O(n)", "Divide, sort and merge."],
    ["Arithmetic Sum", "1 + 2 + ... + n = n(n + 1)/2", "Sum of the first n positive integers."]
];

function renderFormulas() {
    document.getElementById("formula-grid").innerHTML =
        formulas.map(item => `
            <article class="formula-card">
                <h3>${escapeHTML(item[0])}</h3>
                <div class="formula-value">${escapeHTML(item[1])}</div>
                <p>${escapeHTML(item[2])}</p>
            </article>
        `).join("");
}

document.getElementById("copy-all-formulas").addEventListener("click", () => {
    copyText(formulas.map(item =>
        `${item[0]}: ${item[1]} — ${item[2]}`
    ).join("\n\n"));
});


/* ==========================================
   15. COMPLEXITY TABLE
========================================== */

const complexityData = [
    ["Linear Search", "O(1)", "O(n)", "O(n)", "O(1)", "Searching"],
    ["Binary Search", "O(1)", "O(log n)", "O(log n)", "O(1)", "Searching"],
    ["Bubble Sort", "O(n)", "O(n²)", "O(n²)", "O(1)", "Sorting"],
    ["Selection Sort", "O(n²)", "O(n²)", "O(n²)", "O(1)", "Sorting"],
    ["Insertion Sort", "O(n)", "O(n²)", "O(n²)", "O(1)", "Sorting"],
    ["Merge Sort", "O(n log n)", "O(n log n)", "O(n log n)", "O(n)", "Sorting"],
    ["Quick Sort", "O(n log n)", "O(n log n)", "O(n²)", "O(log n) average stack", "Sorting"],
    ["Heap Sort", "O(n log n)", "O(n log n)", "O(n log n)", "O(1)", "Sorting"],
    ["Counting Sort", "O(n + k)", "O(n + k)", "O(n + k)", "O(n + k)", "Sorting"],
    ["BFS", "O(V + E)", "O(V + E)", "O(V + E)", "O(V)", "Graph"],
    ["DFS", "O(V + E)", "O(V + E)", "O(V + E)", "O(V)", "Graph"],
    ["BST Search", "O(1) possible", "O(log n) balanced", "O(n)", "O(h) recursive", "Data Structures"],
    ["HashMap lookup", "O(1) average", "O(1) average", "O(n) typical worst bound", "Depends", "Data Structures"],
    ["Heap insertion", "O(log n)", "O(log n)", "O(log n)", "O(1) auxiliary", "Data Structures"]
];

function renderComplexity() {
    const category = document.getElementById("complexity-category").value;

    const filtered = complexityData.filter(row =>
        category === "all" || row[5] === category
    );

    document.getElementById("complexity-table-body").innerHTML =
        filtered.map(row => `
            <tr>
                <td>${escapeHTML(row[0])}</td>
                <td>${escapeHTML(row[1])}</td>
                <td>${escapeHTML(row[2])}</td>
                <td>${escapeHTML(row[3])}</td>
                <td>${escapeHTML(row[4])}</td>
            </tr>
        `).join("");
}

document.getElementById("complexity-category").addEventListener("change", renderComplexity);


/* ==========================================
   16. FLASHCARDS
========================================== */

const flashcards = [
    ["Arrays", "What is the index of the first element in a Java array?", "0"],
    ["Stacks", "Which principle does a stack follow?", "LIFO — Last In, First Out."],
    ["Queues", "Which principle does a queue follow?", "FIFO — First In, First Out."],
    ["Trees", "How many edges does a tree with n nodes have?", "n - 1 edges."],
    ["Binary Search", "What condition is needed for standard binary search on an array?", "The array must be sorted."],
    ["Recursion", "What stops a recursive function?", "The base case."],
    ["Merge Sort", "What is its worst-case time complexity?", "O(n log n)."],
    ["Bubble Sort", "What happens during one full pass of Bubble Sort?", "The largest remaining element reaches its final position."],
    ["Graphs", "What does BFS use?", "A queue."],
    ["Graphs", "What does DFS use?", "A stack or recursion."],
    ["Hashing", "What is a collision?", "When different keys map to the same hash-table location."],
    ["Dynamic Programming", "What is memoization?", "Storing previously calculated results."],
    ["Greedy Algorithms", "Does a greedy algorithm normally reconsider previous choices?", "No."],
    ["Big O Notation", "What does O(1) mean?", "Constant growth with input size."],
    ["Linked Lists", "What does a node usually contain?", "Data and one or more links."]
];

let flashIndex = 0;
let knownCount = 0;
let flashRevealed = false;

function renderFlashcard() {
    const card = flashcards[flashIndex];

    document.getElementById("flashcard-category").textContent = card[0];
    document.getElementById("flashcard-question").textContent = card[1];
    document.getElementById("flashcard-answer").textContent = card[2];

    document.getElementById("flashcard-answer").hidden = true;
    document.getElementById("reveal-flashcard").hidden = false;

    document.getElementById("flashcard-count").textContent =
        `CARD ${flashIndex + 1} / ${flashcards.length}`;

    document.getElementById("flashcard-score").textContent =
        `KNOWN: ${knownCount}`;

    flashRevealed = false;
}

document.getElementById("open-flashcards").addEventListener("click", () => {
    closePanels();
    document.getElementById("flashcard-panel").hidden = false;
    flashIndex = 0;
    knownCount = 0;
    renderFlashcard();
});

document.getElementById("reveal-flashcard").addEventListener("click", () => {
    document.getElementById("flashcard-answer").hidden = false;
    document.getElementById("reveal-flashcard").hidden = true;
    flashRevealed = true;
});

document.getElementById("flashcard-known").addEventListener("click", () => {
    if (!flashRevealed) {
        showMessage("Reveal the answer first.");
        return;
    }

    knownCount++;
    nextFlashcard();
});

document.getElementById("flashcard-again").addEventListener("click", () => {
    nextFlashcard();
});

document.getElementById("flashcard-next").addEventListener("click", () => {
    nextFlashcard();
});

function nextFlashcard() {
    flashIndex++;

    if (flashIndex >= flashcards.length) {
        showMessage(`Flashcards completed! Known: ${knownCount}`);
        flashIndex = 0;
        knownCount = 0;
    }

    renderFlashcard();
}


/* ==========================================
   17. QUIZ
========================================== */

const quizQuestions = [
    {
        category: "Data Structures",
        question: "Which data structure follows LIFO?",
        options: ["Queue", "Stack", "Array", "Graph"],
        answer: 1,
        explanation: "A stack follows Last In, First Out."
    },
    {
        category: "Algorithms",
        question: "Which search algorithm requires sorted data in its standard array form?",
        options: ["Linear Search", "Binary Search", "DFS", "BFS"],
        answer: 1,
        explanation: "Binary Search repeatedly halves a sorted search range."
    },
    {
        category: "Algorithms",
        question: "What is the worst-case time complexity of Bubble Sort?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(n log n)"],
        answer: 2,
        explanation: "The standard Bubble Sort has quadratic worst-case time."
    },
    {
        category: "Advanced DSA",
        question: "Which technique stores results of overlapping subproblems?",
        options: ["Greedy", "Dynamic Programming", "Linear Search", "Selection Sort"],
        answer: 1,
        explanation: "Dynamic Programming stores results to avoid repeated computation."
    },
    {
        category: "Complexity",
        question: "Which complexity grows most slowly?",
        options: ["O(n²)", "O(n)", "O(log n)", "O(n³)"],
        answer: 2,
        explanation: "Logarithmic growth is slower than linear or polynomial growth."
    },
    {
        category: "Data Structures",
        question: "Which traversal visits a tree level by level?",
        options: ["DFS", "BFS", "Inorder", "Postorder"],
        answer: 1,
        explanation: "Breadth First Search explores one level at a time."
    },
    {
        category: "Algorithms",
        question: "Which sorting algorithm is stable in its standard implementation?",
        options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"],
        answer: 2,
        explanation: "The standard Merge Sort implementation is stable."
    },
    {
        category: "Advanced DSA",
        question: "Which approach is commonly used in N-Queens?",
        options: ["Backtracking", "Binary Search", "Hashing only", "Bubble Sort"],
        answer: 0,
        explanation: "Backtracking explores placements and rejects invalid paths."
    },
    {
        category: "Data Structures",
        question: "What is the average lookup complexity of a well-behaved HashMap?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: 2,
        explanation: "Hash-based lookup is O(1) on average under suitable assumptions."
    },
    {
        category: "Algorithms",
        question: "Which algorithm uses a pivot?",
        options: ["Merge Sort", "Quick Sort", "Bubble Sort", "Counting Sort"],
        answer: 1,
        explanation: "Quick Sort partitions elements around a pivot."
    },
    {
        category: "Data Structures",
        question: "A tree with n nodes has how many edges?",
        options: ["n", "n + 1", "n - 1", "2n"],
        answer: 2,
        explanation: "Every tree with n vertices has n - 1 edges."
    },
    {
        category: "Advanced DSA",
        question: "Which algorithm finds a minimum spanning tree using sorted edges and DSU?",
        options: ["Prim's", "Kruskal's", "BFS", "Binary Search"],
        answer: 1,
        explanation: "Kruskal's algorithm uses sorted edges and a disjoint-set structure."
    },
    {
        category: "Complexity",
        question: "What does O(1) represent?",
        options: ["Linear", "Constant", "Quadratic", "Logarithmic"],
        answer: 1,
        explanation: "Constant complexity does not grow with input size."
    },
    {
        category: "Data Structures",
        question: "Which structure is commonly used by BFS?",
        options: ["Stack", "Queue", "Heap", "Trie"],
        answer: 1,
        explanation: "BFS uses a queue to process vertices level by level."
    },
    {
        category: "Advanced DSA",
        question: "What is the base case in recursion?",
        options: ["A loop", "A stopping condition", "A sorting step", "A pointer"],
        answer: 1,
        explanation: "The base case stops further recursive calls."
    }
];

let quizSet = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function startQuiz() {
    const category = document.getElementById("quiz-category").value;
    const count = Number(document.getElementById("quiz-question-count").value);

    const available = quizQuestions.filter(question =>
        category === "all" || question.category === category
    );

    quizSet = available.sort(() => Math.random() - 0.5).slice(0, count);

    quizIndex = 0;
    quizScore = 0;

    if (!quizSet.length) {
        showMessage("No questions found.");
        return;
    }

    document.getElementById("quiz-result").hidden = true;
    document.getElementById("quiz-area").hidden = false;

    renderQuizQuestion();
}

function renderQuizQuestion() {
    const question = quizSet[quizIndex];

    quizAnswered = false;

    document.getElementById("quiz-progress").textContent =
        `QUESTION ${quizIndex + 1} / ${quizSet.length}`;

    document.getElementById("quiz-question").textContent =
        question.question;

    document.getElementById("quiz-feedback").textContent = "";

    document.getElementById("quiz-next").disabled = true;

    document.getElementById("quiz-options").innerHTML =
        question.options.map((option, index) => `
            <button class="quiz-option" data-option="${index}">
                ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
            </button>
        `).join("");
}

document.getElementById("open-revision-quiz").addEventListener("click", () => {
    closePanels();
    document.getElementById("revision-quiz-panel").hidden = false;
});

document.getElementById("start-quiz").addEventListener("click", startQuiz);

document.getElementById("quiz-options").addEventListener("click", event => {
    const button = event.target.closest("[data-option]");

    if (!button || quizAnswered) return;

    quizAnswered = true;

    const selected = Number(button.dataset.option);
    const question = quizSet[quizIndex];

    const buttons = document.querySelectorAll(".quiz-option");

    buttons.forEach((option, index) => {
        if (index === question.answer) {
            option.classList.add("correct");
        }

        if (index === selected && selected !== question.answer) {
            option.classList.add("wrong");
        }

        option.disabled = true;
    });

    if (selected === question.answer) {
        quizScore++;
        document.getElementById("quiz-feedback").textContent =
            "CORRECT! " + question.explanation;
    } else {
        document.getElementById("quiz-feedback").textContent =
            "NOT QUITE. " + question.explanation;
    }

    document.getElementById("quiz-next").disabled = false;
});

document.getElementById("quiz-next").addEventListener("click", () => {
    quizIndex++;

    if (quizIndex >= quizSet.length) {
        document.getElementById("quiz-area").hidden = true;
        document.getElementById("quiz-result").hidden = false;

        document.getElementById("quiz-final-score").textContent =
            `You scored ${quizScore} out of ${quizSet.length}.`;

        return;
    }

    renderQuizQuestion();
});

document.getElementById("restart-quiz").addEventListener("click", startQuiz);


/* ==========================================
   18. DRY RUN PRACTICE
========================================== */

let drySteps = [];
let dryIndex = 0;

function generateBubbleSteps(arr) {
    const steps = [];

    steps.push({
        array: [...arr],
        message: "Starting array."
    });

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            const a = arr[j];
            const b = arr[j + 1];

            if (a > b) {
                arr[j] = b;
                arr[j + 1] = a;

                steps.push({
                    array: [...arr],
                    active: [j, j + 1],
                    message: `Swap ${a} and ${b}.`
                });
            } else {
                steps.push({
                    array: [...arr],
                    active: [j, j + 1],
                    message: `No swap needed for ${a} and ${b}.`
                });
            }
        }
    }

    steps.push({
        array: [...arr],
        message: "Sorting completed."
    });

    return steps;
}

function generateLinearSteps(arr, target) {
    const steps = [];

    for (let i = 0; i < arr.length; i++) {
        steps.push({
            array: [...arr],
            active: [i],
            message: `Checking index ${i}, value ${arr[i]}.`
        });

        if (arr[i] === target) {
            steps.push({
                array: [...arr],
                active: [i],
                message: `Target ${target} found at index ${i}.`
            });

            return steps;
        }
    }

    steps.push({
        array: [...arr],
        message: `Target ${target} was not found.`
    });

    return steps;
}

function generateBinarySteps(arr, target) {
    const steps = [];
    let low = 0;
    let high = arr.length - 1;

    if (arr.some((value, index) =>
        index > 0 && value < arr[index - 1]
    )) {
        throw new Error("Binary Search needs a sorted array. Sort your input first.");
    }

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        steps.push({
            array: [...arr],
            active: [mid],
            message: `low = ${low}, high = ${high}, mid = ${mid}.`
        });

        if (arr[mid] === target) {
            steps.push({
                array: [...arr],
                active: [mid],
                message: `Target found at index ${mid}.`
            });

            return steps;
        }

        if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    steps.push({
        array: [...arr],
        message: "Target not found."
    });

    return steps;
}

function showDryStep() {
    const step = drySteps[dryIndex];

    if (!step) return;

    document.getElementById("dry-run-visual").innerHTML =
        step.array.map((value, index) => {
            let className = "dry-run-cell";

            if (step.active?.includes(index)) {
                className += " active";
            }

            return `<div class="${className}">${value}</div>`;
        }).join("");

    document.getElementById("dry-run-step").textContent =
        `STEP ${dryIndex + 1}: ${step.message}`;
}

document.getElementById("open-dry-run").addEventListener("click", () => {
    closePanels();
    document.getElementById("dry-run-panel").hidden = false;
});

document.getElementById("start-dry-run").addEventListener("click", () => {
    const arr = document.getElementById("dry-run-array").value
        .split(",")
        .map(item => Number(item.trim()));

    if (!arr.length || arr.some(value => !Number.isFinite(value))) {
        showMessage("Enter valid comma-separated numbers.");
        return;
    }

    const algorithm = document.getElementById("dry-run-algorithm").value;
    const target = Number(document.getElementById("dry-run-target").value);

    try {
        if (algorithm === "bubble") {
            drySteps = generateBubbleSteps([...arr]);
        } else if (algorithm === "linear") {
            drySteps = generateLinearSteps([...arr], target);
        } else {
            drySteps = generateBinarySteps([...arr], target);
        }

        dryIndex = 0;
        showDryStep();
    } catch (error) {
        showMessage(error.message);
    }
});

document.getElementById("dry-run-next").addEventListener("click", () => {
    if (dryIndex < drySteps.length - 1) {
        dryIndex++;
        showDryStep();
    }
});

document.getElementById("dry-run-previous").addEventListener("click", () => {
    if (dryIndex > 0) {
        dryIndex--;
        showDryStep();
    }
});

document.getElementById("dry-run-reset").addEventListener("click", () => {
    dryIndex = 0;
    showDryStep();
});


/* ==========================================
   19. GUESS THE OUTPUT
========================================== */

const outputQuestions = [
    {
        code: `int x = 5;
System.out.println(x + 3);`,
        answer: "8",
        explanation: "5 + 3 = 8."
    },
    {
        code: `int[] arr = {2, 4, 6};
System.out.println(arr[1]);`,
        answer: "4",
        explanation: "Array indexing begins at zero."
    },
    {
        code: `int sum = 0;
for (int i = 1; i <= 3; i++) {
    sum += i;
}
System.out.println(sum);`,
        answer: "6",
        explanation: "1 + 2 + 3 = 6."
    },
    {
        code: `int n = 4;
System.out.println(n * n);`,
        answer: "16",
        explanation: "4 multiplied by 4 equals 16."
    },
    {
        code: `String s = "JAVA";
System.out.println(s.length());`,
        answer: "4",
        explanation: "JAVA contains four characters."
    }
];

let outputIndex = 0;

function renderOutputQuestion() {
    const item = outputQuestions[outputIndex];

    document.getElementById("output-code").textContent = item.code;
    document.getElementById("output-answer").value = "";
    document.getElementById("output-feedback").textContent = "";
}

document.getElementById("open-output-quiz").addEventListener("click", () => {
    closePanels();
    document.getElementById("output-panel").hidden = false;
    outputIndex = 0;
    renderOutputQuestion();
});

document.getElementById("check-output").addEventListener("click", () => {
    const answer = document.getElementById("output-answer").value.trim();
    const item = outputQuestions[outputIndex];

    if (answer === item.answer) {
        document.getElementById("output-feedback").textContent =
            "CORRECT! " + item.explanation;
    } else {
        document.getElementById("output-feedback").textContent =
            `Not quite. Correct output: ${item.answer}. ${item.explanation}`;
    }
});

document.getElementById("next-output").addEventListener("click", () => {
    outputIndex = (outputIndex + 1) % outputQuestions.length;
    renderOutputQuestion();
});


/* ==========================================
   20. SPOT THE ERROR
========================================== */

const errorQuestions = [
    {
        description: "Find the problem in this loop.",
        code: `for (int i = 0; i <= arr.length; i++) {
    System.out.println(arr[i]);
}`,
        answer: "i < arr.length",
        explanation: "The loop should stop before arr.length because the last valid index is arr.length - 1."
    },
    {
        description: "Find the missing base case.",
        code: `int sum(int n) {
    return n + sum(n - 1);
}`,
        answer: "base case",
        explanation: "A recursive method needs a base case to stop making recursive calls."
    },
    {
        description: "Find the wrong condition.",
        code: `while (low < high) {
    int mid = (low + high) / 2;
    if (arr[mid] == target) {
        return mid;
    }
}`,
        answer: "update low or high",
        explanation: "The search boundaries must change when the target is not found at mid."
    }
];

let errorIndex = 0;

function renderErrorQuestion() {
    const item = errorQuestions[errorIndex];

    document.getElementById("error-description").textContent = item.description;
    document.getElementById("error-code").textContent = item.code;
    document.getElementById("error-answer").value = "";
    document.getElementById("error-feedback").textContent = "";
}

document.getElementById("open-error-practice").addEventListener("click", () => {
    closePanels();
    document.getElementById("error-panel").hidden = false;
    errorIndex = 0;
    renderErrorQuestion();
});

document.getElementById("check-error").addEventListener("click", () => {
    const answer = document.getElementById("error-answer").value.toLowerCase();
    const item = errorQuestions[errorIndex];

    if (!answer.trim()) {
        showMessage("Enter your answer first.");
        return;
    }

    document.getElementById("error-feedback").textContent =
        `Expected idea: ${item.answer}. ${item.explanation}`;
});

document.getElementById("next-error").addEventListener("click", () => {
    errorIndex = (errorIndex + 1) % errorQuestions.length;
    renderErrorQuestion();
});


/* ==========================================
   21. LAST-MINUTE REVISION
========================================== */

let lastMinuteItems = [];
let lastMinuteIndex = 0;

function startLastMinute() {
    const category = document.getElementById("last-minute-category").value;

    const selectedTopics = topics.filter(topic =>
        category === "all" || topic.category === category
    );

    lastMinuteItems = selectedTopics.map(topic => {
        const content = getTopicContent(topic);

        return {
            name: topic.name,
            definition: content.definition,
            properties: content.properties
        };
    });

    lastMinuteIndex = 0;
    renderLastMinute();
}

function renderLastMinute() {
    const item = lastMinuteItems[lastMinuteIndex];

    if (!item) return;

    document.getElementById("last-minute-content").innerHTML = `
        <article class="last-minute-item">
            <p class="eyebrow">
                TOPIC ${lastMinuteIndex + 1} / ${lastMinuteItems.length}
            </p>

            <h2>${escapeHTML(item.name)}</h2>

            <p>${escapeHTML(item.definition)}</p>

            <ul>
                ${item.properties.map(property =>
                    `<li>${escapeHTML(property)}</li>`
                ).join("")}
            </ul>
        </article>
    `;

    document.getElementById("last-minute-progress").textContent =
        `${lastMinuteIndex + 1} / ${lastMinuteItems.length}`;
}

document.getElementById("open-last-minute").addEventListener("click", () => {
    closePanels();
    document.getElementById("last-minute-panel").hidden = false;
});

document.getElementById("start-last-minute").addEventListener("click", startLastMinute);

document.getElementById("open-full-revision").addEventListener("click", () => {
    closePanels();
    document.getElementById("last-minute-panel").hidden = false;
    document.getElementById("revision-tools").scrollIntoView();
    startLastMinute();
});

document.getElementById("last-minute-next").addEventListener("click", () => {
    if (lastMinuteIndex < lastMinuteItems.length - 1) {
        lastMinuteIndex++;
        renderLastMinute();
    }
});

document.getElementById("last-minute-previous").addEventListener("click", () => {
    if (lastMinuteIndex > 0) {
        lastMinuteIndex--;
        renderLastMinute();
    }
});


/* ==========================================
   22. EXAM CHECKLIST
========================================== */

let pendingOnly = false;

function renderChecklist() {
    const category = document.getElementById("checklist-category").value;

    const filtered = topics.filter(topic =>
        (category === "all" || topic.category === category) &&
        (!pendingOnly || !isReviewed(topic.id))
    );

    document.getElementById("exam-checklist-list").innerHTML =
        filtered.map(topic => `
            <label class="checklist-item ${isReviewed(topic.id) ? "completed" : ""}">
                <input type="checkbox"
                    data-check-topic="${topic.id}"
                    ${isReviewed(topic.id) ? "checked" : ""}>
                <span>${escapeHTML(topic.name)}</span>
            </label>
        `).join("");
}

document.getElementById("checklist-category").addEventListener("change", renderChecklist);

document.getElementById("show-pending").addEventListener("click", () => {
    pendingOnly = !pendingOnly;

    document.getElementById("show-pending").textContent =
        pendingOnly ? "SHOW ALL TOPICS" : "SHOW PENDING ONLY";

    renderChecklist();
});

document.getElementById("exam-checklist-list").addEventListener("change", event => {
    const input = event.target.closest("[data-check-topic]");
    if (!input) return;

    const id = Number(input.dataset.checkTopic);

    if (input.checked && !isReviewed(id)) {
        saved.reviewed.push(id);
    } else if (!input.checked) {
        saved.reviewed = saved.reviewed.filter(item => item !== id);
    }

    saveData();
    renderChecklist();
    renderSheets();
});


/* ==========================================
   23. EXAM DATE
========================================== */

document.getElementById("exam-date").value = saved.examDate;

function updateExamCountdown() {
    const date = document.getElementById("exam-date").value;
    const output = document.getElementById("exam-countdown");

    if (!date) {
        output.textContent = "Set your exam date to begin planning.";
        return;
    }

    const exam = new Date(date + "T00:00:00");
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const difference = Math.ceil(
        (exam.getTime() - today.getTime()) / 86400000
    );

    if (difference < 0) {
        output.textContent = "That exam date has passed.";
    } else if (difference === 0) {
        output.textContent = "Your exam is today.";
    } else {
        output.textContent = `${difference} day(s) remaining.`;
    }
}

document.getElementById("exam-date").addEventListener("change", event => {
    saved.examDate = event.target.value;
    saveData();
    updateExamCountdown();
});


/* ==========================================
   24. PERSONAL NOTES
========================================== */

function renderPersonalNotes() {
    const list = document.getElementById("personal-notes-list");

    list.innerHTML = "";

    if (!saved.personalNotes.length) {
        list.innerHTML = "<p>No personal notes saved yet.</p>";
        return;
    }

    saved.personalNotes.forEach(note => {
        const card = document.createElement("article");
        card.className = "personal-note-card";

        card.innerHTML = `
            <h3>${escapeHTML(note.title)}</h3>
            <p>${escapeHTML(note.topic || "GENERAL")}</p>
            <p>${escapeHTML(note.content)}</p>

            <button data-delete-note="${escapeHTML(note.id)}">
                DELETE NOTE
            </button>

            <button data-toggle-note-bookmark="${escapeHTML(note.id)}">
                ${note.bookmarked ? "★ SAVED" : "☆ SAVE"}
            </button>
        `;

        list.appendChild(card);
    });
}

document.getElementById("save-personal-note").addEventListener("click", () => {
    const title = document.getElementById("personal-note-title").value.trim();
    const topic = document.getElementById("personal-note-topic").value;
    const content = document.getElementById("personal-note-content").value.trim();

    if (!title || !content) {
        showMessage("Enter a title and your notes.");
        return;
    }

    saved.personalNotes.push({
        id: Date.now().toString(),
        title,
        topic,
        content,
        bookmarked: false
    });

    saveData();
    renderPersonalNotes();

    document.getElementById("personal-note-title").value = "";
    document.getElementById("personal-note-content").value = "";

    showMessage("Personal note saved!");
});

document.getElementById("personal-notes-list").addEventListener("click", event => {
    const deleteButton = event.target.closest("[data-delete-note]");

    if (deleteButton) {
        saved.personalNotes = saved.personalNotes.filter(
            note => note.id !== deleteButton.dataset.deleteNote
        );

        saveData();
        renderPersonalNotes();
        renderSaved();
    }

    const bookmarkButton = event.target.closest("[data-toggle-note-bookmark]");

    if (bookmarkButton) {
        const note = saved.personalNotes.find(
            item => item.id === bookmarkButton.dataset.toggleNoteBookmark
        );

        if (note) {
            note.bookmarked = !note.bookmarked;
            saveData();
            renderPersonalNotes();
            renderSaved();
        }
    }
});


/* ==========================================
   25. RECENTLY VIEWED
========================================== */

function renderRecent() {
    const list = document.getElementById("recent-list");

    const recentTopics = saved.recent
        .map(id => getTopic(id))
        .filter(Boolean);

    if (!recentTopics.length) {
        list.innerHTML = "<p>No recently viewed topics.</p>";
        return;
    }

    list.innerHTML = recentTopics.map(topic => `
        <article class="recent-item">
            <h3>${escapeHTML(topic.name)}</h3>
            <p>${escapeHTML(topic.category)}</p>
            <button data-open-topic="${topic.id}">
                CONTINUE ↗
            </button>
        </article>
    `).join("");
}


/* ==========================================
   26. REVISION PLANNER
========================================== */

function renderPlanner() {
    const list = document.getElementById("planner-list");

    if (!saved.planner.length) {
        list.innerHTML = "<p>No revision tasks added yet.</p>";
        return;
    }

    list.innerHTML = saved.planner.map(task => `
        <article class="planner-task">
            <h3>${escapeHTML(task.topic)}</h3>
            <p>${escapeHTML(task.task)}</p>
            <p>${escapeHTML(task.date)}</p>

            <label>
                <input type="checkbox"
                    data-planner-done="${task.id}"
                    ${task.done ? "checked" : ""}>
                COMPLETED
            </label>

            <button data-delete-task="${task.id}">
                DELETE TASK
            </button>
        </article>
    `).join("");
}

document.getElementById("add-planner-task").addEventListener("click", () => {
    const date = document.getElementById("planner-date").value;
    const topic = document.getElementById("planner-topic").value;
    const task = document.getElementById("planner-task").value.trim();

    if (!date || !task) {
        showMessage("Choose a date and enter a revision task.");
        return;
    }

    saved.planner.push({
        id: Date.now().toString(),
        date,
        topic,
        task,
        done: false
    });

    saveData();
    renderPlanner();

    document.getElementById("planner-task").value = "";
});

document.getElementById("planner-list").addEventListener("change", event => {
    const checkbox = event.target.closest("[data-planner-done]");
    if (!checkbox) return;

    const task = saved.planner.find(
        item => item.id === checkbox.dataset.plannerDone
    );

    if (task) {
        task.done = checkbox.checked;
        saveData();
        renderPlanner();
    }
});

document.getElementById("planner-list").addEventListener("click", event => {
    const button = event.target.closest("[data-delete-task]");
    if (!button) return;

    saved.planner = saved.planner.filter(
        item => item.id !== button.dataset.deleteTask
    );

    saveData();
    renderPlanner();
});


/* ==========================================
   27. QUICK REFERENCE
========================================== */

const quickFacts = [
    ["Array access", "O(1)"],
    ["Linear Search", "O(n)"],
    ["Binary Search", "O(log n)"],
    ["Bubble Sort", "O(n²) worst case"],
    ["Merge Sort", "O(n log n)"],
    ["Quick Sort", "O(n log n) average"],
    ["Stack", "LIFO"],
    ["Queue", "FIFO"],
    ["BFS", "Queue"],
    ["DFS", "Stack / Recursion"],
    ["Tree edges", "n - 1"],
    ["Recursion", "Base case required"]
];

function renderQuickFacts() {
    document.getElementById("quick-reference-grid").innerHTML =
        quickFacts.map(item => `
            <article class="quick-reference-card">
                <h3>${escapeHTML(item[0])}</h3>
                <p>${escapeHTML(item[1])}</p>
            </article>
        `).join("");
}


/* ==========================================
   28. PRACTICE PANEL MANAGEMENT
========================================== */

function closePanels() {
    [
        "flashcard-panel",
        "revision-quiz-panel",
        "dry-run-panel",
        "output-panel",
        "error-panel",
        "last-minute-panel"
    ].forEach(id => {
        document.getElementById(id).hidden = true;
    });
}

document.querySelectorAll("[data-close-panel]").forEach(button => {
    button.addEventListener("click", closePanels);
});


/* ==========================================
   29. INITIALIZATION
========================================== */

function initializeRevisionVault() {
    updateDashboard();

    renderSheets();
    renderNotes();
    renderAnswerBank();
    renderComparison();
    renderFormulas();
    renderComplexity();
    renderChecklist();
    renderPersonalNotes();
    renderSaved();
    renderRecent();
    renderPlanner();
    renderQuickFacts();

    updateExamCountdown();

    document.getElementById("total-sheets").textContent = topics.length;
}

initializeRevisionVault();

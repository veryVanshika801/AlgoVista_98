
// ==========================================
// ALGOVISTA - DSA GLOSSARY
// ==========================================


// ==========================================
// 1. GLOSSARY DATABASE
// ==========================================

// Format:
// id, name, category, difficulty, definition,
// simple explanation, example, usage, complexity,
// related terms, keywords

const terms = [

    // PROGRAMMING BASICS

    {
        id: "algorithm",
        name: "Algorithm",
        category: "Programming Basics",
        difficulty: "Beginner",
        definition: "An algorithm is a finite sequence of well-defined steps used to solve a problem.",
        simple: "It is simply a step-by-step plan for solving something.",
        example: "To find the largest number: start with the first number, compare every next number, and keep the largest.",
        usage: "Used in searching, sorting, optimization and almost every programming problem.",
        complexity: "Depends on the algorithm.",
        related: ["function", "time-complexity", "problem-solving"],
        keywords: "steps solution logic procedure"
    },
    {
        id: "variable",
        name: "Variable",
        category: "Programming Basics",
        difficulty: "Beginner",
        definition: "A variable is a named storage location used to hold a value in a program.",
        simple: "Think of it as a labelled box that stores information.",
        example: "int age = 18;",
        usage: "Used to store numbers, characters, strings and other data.",
        complexity: "Accessing a variable is generally O(1).",
        related: ["data-type", "array", "function"],
        keywords: "storage value declaration"
    },
    {
        id: "data-type",
        name: "Data Type",
        category: "Programming Basics",
        difficulty: "Beginner",
        definition: "A data type specifies what kind of value a variable can store.",
        simple: "It tells the program whether something is a number, character, text or another type of value.",
        example: "int number = 10; String name = \"Alex\";",
        usage: "Used when declaring variables and designing data structures.",
        complexity: "Not applicable by itself.",
        related: ["variable", "array"],
        keywords: "int float char string boolean"
    },
    {
        id: "loop",
        name: "Loop",
        category: "Programming Basics",
        difficulty: "Beginner",
        definition: "A loop repeatedly executes a block of code while a specified condition is satisfied.",
        simple: "It helps you repeat instructions without writing them again and again.",
        example: "for (int i = 0; i < 5; i++) { System.out.println(i); }",
        usage: "Used for array traversal, repeated calculations and searching.",
        complexity: "A loop that runs n times usually takes O(n).",
        related: ["array", "iteration", "time-complexity"],
        keywords: "for while do while repetition"
    },
    {
        id: "function",
        name: "Function",
        category: "Programming Basics",
        difficulty: "Beginner",
        definition: "A function is a reusable block of code designed to perform a particular task.",
        simple: "Write the instructions once and call them whenever required.",
        example: "int add(int a, int b) { return a + b; }",
        usage: "Used to organize programs and divide problems into smaller tasks.",
        complexity: "Depends on the operations performed inside it.",
        related: ["algorithm", "recursion", "variable"],
        keywords: "method reusable code return"
    },
    {
        id: "iteration",
        name: "Iteration",
        category: "Programming Basics",
        difficulty: "Beginner",
        definition: "Iteration is the process of repeating a set of instructions using loops.",
        simple: "It means doing the same task repeatedly.",
        example: "Visiting every element of an array using a for loop.",
        usage: "Used in traversal, searching and sorting.",
        complexity: "Depends on the number of repetitions.",
        related: ["loop", "recursion", "array"],
        keywords: "repetition traversal"
    },


    // COMPLEXITY

    {
        id: "big-o",
        name: "Big O Notation",
        category: "Complexity",
        difficulty: "Beginner",
        definition: "Big O notation describes an upper bound on how an algorithm's resource usage grows with input size.",
        simple: "It helps estimate how an algorithm behaves as the input becomes larger.",
        example: "A single loop over n elements generally has O(n) time complexity.",
        usage: "Used to compare algorithm efficiency.",
        complexity: "Common classes: O(1), O(log n), O(n), O(n log n), O(n²).",
        related: ["time-complexity", "space-complexity", "worst-case"],
        keywords: "asymptotic notation efficiency growth"
    },
    {
        id: "time-complexity",
        name: "Time Complexity",
        category: "Complexity",
        difficulty: "Beginner",
        definition: "Time complexity describes how the number of operations performed by an algorithm grows with input size.",
        simple: "It estimates how the work increases when more data is given.",
        example: "Linear Search may inspect all n elements, so its worst-case time complexity is O(n).",
        usage: "Used to analyze and compare algorithms.",
        complexity: "Measured using growth classes such as O(1), O(n) and O(n²).",
        related: ["big-o", "space-complexity", "linear-search"],
        keywords: "running time operations efficiency"
    },
    {
        id: "space-complexity",
        name: "Space Complexity",
        category: "Complexity",
        difficulty: "Beginner",
        definition: "Space complexity describes how much memory an algorithm requires as input size grows.",
        simple: "It tells us how much extra memory a solution needs.",
        example: "Creating an additional array of n elements requires O(n) extra space.",
        usage: "Used to compare memory requirements of algorithms.",
        complexity: "Common classes include O(1) and O(n).",
        related: ["big-o", "time-complexity", "recursion"],
        keywords: "memory auxiliary space storage"
    },
    {
        id: "best-case",
        name: "Best Case",
        category: "Complexity",
        difficulty: "Beginner",
        definition: "The best case describes the minimum amount of work an algorithm needs for an input of a given size.",
        simple: "It is the most favourable situation for an algorithm.",
        example: "Linear Search finds the target at the first position, requiring one comparison.",
        usage: "Used to understand the most favourable algorithm behaviour.",
        complexity: "Linear Search best case: O(1).",
        related: ["worst-case", "average-case", "linear-search"],
        keywords: "minimum favourable"
    },
    {
        id: "worst-case",
        name: "Worst Case",
        category: "Complexity",
        difficulty: "Beginner",
        definition: "The worst case describes the maximum amount of work an algorithm may need for an input of a given size.",
        simple: "It is the most demanding situation for an algorithm.",
        example: "Linear Search may inspect all n elements if the target is last or absent.",
        usage: "Used to understand performance guarantees.",
        complexity: "Linear Search worst case: O(n).",
        related: ["best-case", "average-case", "big-o"],
        keywords: "maximum upper bound"
    },
    {
        id: "average-case",
        name: "Average Case",
        category: "Complexity",
        difficulty: "Intermediate",
        definition: "Average-case complexity describes the expected work over a distribution of possible inputs.",
        simple: "It estimates how much work an algorithm usually performs.",
        example: "For a uniformly positioned target in an array, Linear Search makes about (n + 1) / 2 comparisons when the target is present.",
        usage: "Used when typical input behaviour matters.",
        complexity: "Depends on the algorithm and input distribution.",
        related: ["best-case", "worst-case", "time-complexity"],
        keywords: "expected typical performance"
    },


    // ARRAYS AND STRINGS

    {
        id: "array",
        name: "Array",
        category: "Arrays & Strings",
        difficulty: "Beginner",
        definition: "An array is a data structure that stores elements of the same type in indexed positions.",
        simple: "It is like a row of numbered boxes that store values.",
        example: "int[] numbers = {10, 20, 30, 40};",
        usage: "Used to store collections of values and build other data structures.",
        complexity: "Index access: O(1). Searching an unsorted array: O(n).",
        related: ["index", "traversal", "subarray"],
        keywords: "collection elements indexed"
    },
    {
        id: "index",
        name: "Index",
        category: "Arrays & Strings",
        difficulty: "Beginner",
        definition: "An index is the position number used to access an element in an indexed collection.",
        simple: "It tells you where an element is stored.",
        example: "In [10, 20, 30], the element 20 has index 1 in a zero-based array.",
        usage: "Used to access and update array or string elements.",
        complexity: "Array index access: O(1).",
        related: ["array", "traversal", "two-pointers"],
        keywords: "position subscript"
    },
    {
        id: "traversal",
        name: "Traversal",
        category: "Arrays & Strings",
        difficulty: "Beginner",
        definition: "Traversal is the process of visiting each element of a data structure.",
        simple: "It means going through the elements one by one.",
        example: "for (int i = 0; i < arr.length; i++) { System.out.println(arr[i]); }",
        usage: "Used in arrays, linked lists, trees and graphs.",
        complexity: "Traversing n elements generally takes O(n).",
        related: ["array", "loop", "bfs", "dfs"],
        keywords: "visit iterate elements"
    },
    {
        id: "subarray",
        name: "Subarray",
        category: "Arrays & Strings",
        difficulty: "Intermediate",
        definition: "A subarray is a contiguous part of an array.",
        simple: "Its elements must be next to each other in the original array.",
        example: "For [1, 2, 3], [1, 2] and [2, 3] are subarrays.",
        usage: "Used in maximum subarray sum and sliding window problems.",
        complexity: "There are n(n + 1) / 2 non-empty subarrays in an array of length n.",
        related: ["subsequence", "sliding-window", "array"],
        keywords: "contiguous continuous segment"
    },
    {
        id: "subsequence",
        name: "Subsequence",
        category: "Arrays & Strings",
        difficulty: "Intermediate",
        definition: "A subsequence is a sequence formed by deleting zero or more elements without changing the order of the remaining elements.",
        simple: "Elements do not need to be next to each other, but their order must stay the same.",
        example: "For [1, 2, 3, 4], [1, 3, 4] is a subsequence.",
        usage: "Used in Longest Increasing Subsequence and Dynamic Programming problems.",
        complexity: "The number of possible subsequences can be exponential.",
        related: ["subarray", "dynamic-programming", "lcs"],
        keywords: "order sequence non contiguous"
    },
    {
        id: "two-pointers",
        name: "Two Pointers",
        category: "Arrays & Strings",
        difficulty: "Intermediate",
        definition: "Two Pointers is a technique that uses two positions to process a collection efficiently.",
        simple: "Use two indexes that move through the data according to certain conditions.",
        example: "Place one pointer at each end of a sorted array to search for a pair with a target sum.",
        usage: "Used in pair-sum, palindrome and sorted-array problems.",
        complexity: "Many two-pointer solutions run in O(n).",
        related: ["array", "index", "sliding-window"],
        keywords: "left right pointer pair"
    },
    {
        id: "sliding-window",
        name: "Sliding Window",
        category: "Arrays & Strings",
        difficulty: "Intermediate",
        definition: "Sliding Window is a technique that maintains a moving range of elements while processing a sequence.",
        simple: "Instead of recalculating everything, move a window across the data and update the result.",
        example: "Find the maximum sum of any three consecutive elements.",
        usage: "Used in subarray, substring and range problems.",
        complexity: "Many sliding window solutions run in O(n).",
        related: ["subarray", "two-pointers", "array"],
        keywords: "window range substring"
    },


    // LINKED LISTS

    {
        id: "node",
        name: "Node",
        category: "Linked Lists",
        difficulty: "Beginner",
        definition: "A node is an individual unit that stores data and may contain references to other nodes.",
        simple: "It is one building block of a linked list or tree.",
        example: "A linked-list node may contain an integer value and a next reference.",
        usage: "Used in linked lists, trees, tries and graphs.",
        complexity: "Access depends on the data structure.",
        related: ["linked-list", "head", "pointer"],
        keywords: "data next reference"
    },
    {
        id: "linked-list",
        name: "Linked List",
        category: "Linked Lists",
        difficulty: "Beginner",
        definition: "A linked list is a linear data structure made of nodes connected through references.",
        simple: "Each node stores data and connects to the next node.",
        example: "10 → 20 → 30 → null",
        usage: "Used when elements need flexible insertion and deletion.",
        complexity: "Access by position: O(n). Insertion at a known position: O(1) after reaching it.",
        related: ["node", "head", "doubly-linked-list"],
        keywords: "singly list dynamic nodes"
    },
    {
        id: "head",
        name: "Head",
        category: "Linked Lists",
        difficulty: "Beginner",
        definition: "The head is the reference to the first node of a linked list.",
        simple: "It tells us where the linked list starts.",
        example: "head → 10 → 20 → 30 → null",
        usage: "Used to access and traverse a linked list.",
        complexity: "Accessing the head reference: O(1).",
        related: ["node", "linked-list", "tail"],
        keywords: "first starting node"
    },
    {
        id: "tail",
        name: "Tail",
        category: "Linked Lists",
        difficulty: "Beginner",
        definition: "The tail is the last node of a linked list.",
        simple: "It is the final node in the list.",
        example: "10 → 20 → 30 → null. The node containing 30 is the tail.",
        usage: "Useful when adding elements at the end of a list.",
        complexity: "Access is O(1) when a tail reference is maintained.",
        related: ["head", "node", "linked-list"],
        keywords: "last node end"
    },
    {
        id: "doubly-linked-list",
        name: "Doubly Linked List",
        category: "Linked Lists",
        difficulty: "Intermediate",
        definition: "A doubly linked list is a linked list in which each node stores references to both the next and previous nodes.",
        simple: "You can move forward and backward through the list.",
        example: "null ← 10 ⇄ 20 ⇄ 30 → null",
        usage: "Used in navigation histories and structures that need movement in both directions.",
        complexity: "Insertion or deletion at a known node: O(1).",
        related: ["linked-list", "node", "head"],
        keywords: "previous next backward"
    },


    // STACKS AND QUEUES

    {
        id: "stack",
        name: "Stack",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "A stack is a linear data structure that follows the Last In, First Out principle.",
        simple: "The last element added is the first one removed.",
        example: "Push 10, push 20, pop removes 20 first.",
        usage: "Used in function calls, undo operations and expression evaluation.",
        complexity: "Push and pop: O(1) in a typical implementation.",
        related: ["lifo", "push", "pop", "queue"],
        keywords: "last in first out"
    },
    {
        id: "lifo",
        name: "LIFO",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "LIFO stands for Last In, First Out.",
        simple: "The most recently added item is removed first.",
        example: "A stack of plates: the top plate is taken off first.",
        usage: "Describes the behaviour of stacks.",
        complexity: "Not a complexity measure.",
        related: ["stack", "push", "pop"],
        keywords: "last first"
    },
    {
        id: "push",
        name: "Push",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "Push is the operation of adding an element to the top of a stack.",
        simple: "It means placing a new item onto the stack.",
        example: "Push(10) adds 10 to an empty stack.",
        usage: "Used in stack operations.",
        complexity: "Usually O(1).",
        related: ["stack", "pop", "lifo"],
        keywords: "insert add"
    },
    {
        id: "pop",
        name: "Pop",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "Pop is the operation of removing the top element from a stack.",
        simple: "It removes the most recently added item.",
        example: "If a stack contains [10, 20], pop removes 20.",
        usage: "Used in stack operations and expression evaluation.",
        complexity: "Usually O(1).",
        related: ["stack", "push", "lifo"],
        keywords: "remove delete"
    },
    {
        id: "queue",
        name: "Queue",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "A queue is a linear data structure that follows the First In, First Out principle.",
        simple: "The first item added is the first one removed.",
        example: "Add 10, then 20. Removing an item removes 10 first.",
        usage: "Used in scheduling, buffering and breadth-first search.",
        complexity: "Enqueue and dequeue: O(1) in a suitable implementation.",
        related: ["fifo", "enqueue", "dequeue", "stack"],
        keywords: "first in first out"
    },
    {
        id: "fifo",
        name: "FIFO",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "FIFO stands for First In, First Out.",
        simple: "The earliest added item is removed first.",
        example: "People waiting in a line are generally served in arrival order.",
        usage: "Describes the behaviour of queues.",
        complexity: "Not a complexity measure.",
        related: ["queue", "enqueue", "dequeue"],
        keywords: "first last"
    },
    {
        id: "enqueue",
        name: "Enqueue",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "Enqueue is the operation of adding an element to the rear of a queue.",
        simple: "It means joining the end of a queue.",
        example: "Enqueue(15) adds 15 to the queue.",
        usage: "Used in queue operations.",
        complexity: "Usually O(1) in a suitable implementation.",
        related: ["queue", "dequeue", "fifo"],
        keywords: "insert add rear"
    },
    {
        id: "dequeue",
        name: "Dequeue",
        category: "Stacks & Queues",
        difficulty: "Beginner",
        definition: "Dequeue is the operation of removing an element from the front of a queue.",
        simple: "It removes the item that has been waiting the longest.",
        example: "Removing from [10, 20, 30] removes 10 first.",
        usage: "Used in queue operations and BFS.",
        complexity: "Usually O(1) in a suitable implementation.",
        related: ["queue", "enqueue", "fifo"],
        keywords: "remove front"
    },


    // SEARCHING

    {
        id: "linear-search",
        name: "Linear Search",
        category: "Searching",
        difficulty: "Beginner",
        definition: "Linear Search checks elements one by one until the target is found or the collection ends.",
        simple: "Look at every element until you find what you need.",
        example: "Search for 30 in [10, 20, 30, 40] by checking each value from left to right.",
        usage: "Used for searching in unsorted collections.",
        complexity: "Best: O(1). Worst: O(n).",
        related: ["binary-search", "array", "time-complexity"],
        keywords: "sequential search"
    },
    {
        id: "binary-search",
        name: "Binary Search",
        category: "Searching",
        difficulty: "Intermediate",
        definition: "Binary Search finds a target in sorted data by repeatedly reducing the search range to half.",
        simple: "Check the middle element and eliminate half of the remaining possibilities.",
        example: "Search for 30 in [10, 20, 30, 40, 50] by checking the middle and adjusting the range.",
        usage: "Used in sorted arrays and search-space problems.",
        complexity: "O(log n) time in a sorted random-access array.",
        related: ["linear-search", "divide-and-conquer", "sorted-array"],
        keywords: "mid low high sorted logarithmic"
    },


    // SORTING

    {
        id: "sorting",
        name: "Sorting",
        category: "Sorting",
        difficulty: "Beginner",
        definition: "Sorting is the process of arranging data in a particular order, such as ascending or descending.",
        simple: "It means putting elements in order.",
        example: "[4, 2, 3, 1] becomes [1, 2, 3, 4].",
        usage: "Used in searching, ranking and organizing data.",
        complexity: "Depends on the sorting algorithm.",
        related: ["bubble-sort", "merge-sort", "quick-sort"],
        keywords: "ascending descending order"
    },
    {
        id: "bubble-sort",
        name: "Bubble Sort",
        category: "Sorting",
        difficulty: "Beginner",
        definition: "Bubble Sort repeatedly compares adjacent elements and swaps them when they are in the wrong order.",
        simple: "Compare neighbours and move larger elements toward the end.",
        example: "[4, 2, 3] → [2, 3, 4].",
        usage: "Useful for learning basic sorting and comparison operations.",
        complexity: "Average and worst: O(n²). Optimized best case: O(n).",
        related: ["selection-sort", "insertion-sort", "sorting"],
        keywords: "adjacent swap passes"
    },
    {
        id: "selection-sort",
        name: "Selection Sort",
        category: "Sorting",
        difficulty: "Beginner",
        definition: "Selection Sort repeatedly finds the smallest element in the unsorted part and places it at the next sorted position.",
        simple: "Select the smallest remaining value and put it in the correct place.",
        example: "In [4, 2, 3], select 2 first and place it at the beginning.",
        usage: "Used to understand selection-based sorting.",
        complexity: "Best, average and worst: O(n²).",
        related: ["bubble-sort", "insertion-sort", "sorting"],
        keywords: "minimum select unsorted"
    },
    {
        id: "insertion-sort",
        name: "Insertion Sort",
        category: "Sorting",
        difficulty: "Beginner",
        definition: "Insertion Sort builds a sorted section by inserting each new element into its correct position.",
        simple: "Like arranging playing cards in your hand, one card at a time.",
        example: "[3, 1, 2] becomes [1, 2, 3] by inserting each element into the sorted part.",
        usage: "Useful for small or nearly sorted arrays.",
        complexity: "Best: O(n). Average and worst: O(n²).",
        related: ["bubble-sort", "selection-sort", "sorting"],
        keywords: "shifting key sorted"
    },
    {
        id: "merge-sort",
        name: "Merge Sort",
        category: "Sorting",
        difficulty: "Advanced",
        definition: "Merge Sort divides a collection into smaller parts, sorts them and merges the sorted parts.",
        simple: "Break the array down, sort the smaller pieces, and combine them.",
        example: "[4, 1, 3, 2] is split into [4, 1] and [3, 2], sorted and merged.",
        usage: "Used for efficient sorting and linked-list sorting.",
        complexity: "O(n log n) time; typically O(n) auxiliary space for arrays.",
        related: ["quick-sort", "divide-and-conquer", "sorting"],
        keywords: "divide merge recursive"
    },
    {
        id: "quick-sort",
        name: "Quick Sort",
        category: "Sorting",
        difficulty: "Advanced",
        definition: "Quick Sort selects a pivot, partitions elements around it and recursively sorts the partitions.",
        simple: "Choose a pivot and arrange smaller and larger elements around it.",
        example: "For [4, 2, 5, 1], choose a pivot and partition the values around it.",
        usage: "Used for efficient in-memory sorting.",
        complexity: "Average: O(n log n). Worst: O(n²).",
        related: ["merge-sort", "partition", "sorting"],
        keywords: "pivot partition divide conquer"
    },
    {
        id: "stable-sorting",
        name: "Stable Sorting",
        category: "Sorting",
        difficulty: "Intermediate",
        definition: "A stable sorting algorithm preserves the relative order of elements that have equal sorting keys.",
        simple: "If two items are tied, their original order stays the same.",
        example: "Two students with equal marks remain in their original relative order after a stable sort.",
        usage: "Useful when sorting records by multiple fields.",
        complexity: "Depends on the sorting algorithm.",
        related: ["merge-sort", "insertion-sort", "sorting"],
        keywords: "equal elements relative order"
    },


    // TREES

    {
        id: "tree",
        name: "Tree",
        category: "Trees",
        difficulty: "Beginner",
        definition: "A tree is a hierarchical, non-linear data structure made of nodes connected by edges.",
        simple: "It represents information in parent-child relationships.",
        example: "A root node can have two children, and each child may have more children.",
        usage: "Used in file systems, search structures and hierarchical data.",
        complexity: "Depends on the operation and tree structure.",
        related: ["root", "leaf", "binary-tree", "bst"],
        keywords: "hierarchy parent child"
    },
    {
        id: "root",
        name: "Root",
        category: "Trees",
        difficulty: "Beginner",
        definition: "The root is the topmost node of a tree and has no parent.",
        simple: "It is where the tree begins.",
        example: "In a family tree diagram, the topmost person can represent the root.",
        usage: "Used when describing tree structure and traversal.",
        complexity: "Not a complexity measure.",
        related: ["tree", "leaf", "parent"],
        keywords: "top node"
    },
    {
        id: "leaf",
        name: "Leaf Node",
        category: "Trees",
        difficulty: "Beginner",
        definition: "A leaf node is a node that has no children.",
        simple: "It is an endpoint of a tree branch.",
        example: "A node with both left and right child references empty is a leaf in a binary tree.",
        usage: "Used in tree traversal and tree analysis.",
        complexity: "Not a complexity measure.",
        related: ["tree", "root", "binary-tree"],
        keywords: "terminal childless"
    },
    {
        id: "binary-tree",
        name: "Binary Tree",
        category: "Trees",
        difficulty: "Beginner",
        definition: "A binary tree is a tree in which each node has at most two children.",
        simple: "Each node can have a left child and a right child.",
        example: "A node with value 10 can have children 5 and 15.",
        usage: "Used in searching, expression trees and hierarchical structures.",
        complexity: "Depends on its shape and operation.",
        related: ["tree", "bst", "root"],
        keywords: "left right two children"
    },
    {
        id: "bst",
        name: "Binary Search Tree",
        category: "Trees",
        difficulty: "Intermediate",
        definition: "A Binary Search Tree is a binary tree where values in the left subtree are smaller and values in the right subtree are larger than the node, under the chosen duplicate policy.",
        simple: "Smaller values go left and larger values go right.",
        example: "For root 10, value 5 can go left and value 15 can go right.",
        usage: "Used for ordered searching, insertion and deletion.",
        complexity: "Average O(log n) for balanced trees; worst O(n).",
        related: ["binary-tree", "tree", "inorder"],
        keywords: "ordered tree search insert"
    },
    {
        id: "inorder",
        name: "Inorder Traversal",
        category: "Trees",
        difficulty: "Intermediate",
        definition: "Inorder traversal visits the left subtree, then the current node, then the right subtree.",
        simple: "Left, Root, Right.",
        example: "For a BST, inorder traversal visits values in sorted order.",
        usage: "Used to retrieve sorted values from a Binary Search Tree.",
        complexity: "O(n) time for n nodes.",
        related: ["tree", "bst", "preorder", "postorder"],
        keywords: "left root right traversal"
    },
    {
        id: "preorder",
        name: "Preorder Traversal",
        category: "Trees",
        difficulty: "Intermediate",
        definition: "Preorder traversal visits the current node, then the left subtree, then the right subtree.",
        simple: "Root, Left, Right.",
        example: "Visit the root before visiting either child.",
        usage: "Used in tree copying and prefix expression generation.",
        complexity: "O(n) time for n nodes.",
        related: ["inorder", "postorder", "tree"],
        keywords: "root left right"
    },
    {
        id: "postorder",
        name: "Postorder Traversal",
        category: "Trees",
        difficulty: "Intermediate",
        definition: "Postorder traversal visits the left subtree, then the right subtree, and finally the current node.",
        simple: "Left, Right, Root.",
        example: "Visit both children before visiting their parent.",
        usage: "Used in deleting trees and evaluating expression trees.",
        complexity: "O(n) time for n nodes.",
        related: ["inorder", "preorder", "tree"],
        keywords: "left right root"
    },


    // HEAPS AND TRIES

    {
        id: "heap",
        name: "Heap",
        category: "Heaps & Tries",
        difficulty: "Intermediate",
        definition: "A heap is a complete binary tree that satisfies a heap-order property.",
        simple: "It keeps the highest-priority element easy to access.",
        example: "A min heap keeps the smallest value at its root.",
        usage: "Used in priority queues and Heap Sort.",
        complexity: "Peek: O(1). Insert and remove root: O(log n).",
        related: ["min-heap", "max-heap", "heapify"],
        keywords: "priority complete binary tree"
    },
    {
        id: "min-heap",
        name: "Min Heap",
        category: "Heaps & Tries",
        difficulty: "Intermediate",
        definition: "A min heap is a heap in which every parent is less than or equal to its children.",
        simple: "The smallest element stays at the root.",
        example: "A min heap may have 2 at the root, with children 5 and 8.",
        usage: "Used when the smallest item must be retrieved quickly.",
        complexity: "Peek: O(1); insertion and root removal: O(log n).",
        related: ["heap", "max-heap", "priority-queue"],
        keywords: "minimum smallest"
    },
    {
        id: "max-heap",
        name: "Max Heap",
        category: "Heaps & Tries",
        difficulty: "Intermediate",
        definition: "A max heap is a heap in which every parent is greater than or equal to its children.",
        simple: "The largest element stays at the root.",
        example: "A max heap may have 90 at the root, with children 50 and 40.",
        usage: "Used when the largest item must be retrieved quickly.",
        complexity: "Peek: O(1); insertion and root removal: O(log n).",
        related: ["heap", "min-heap", "priority-queue"],
        keywords: "maximum largest"
    },
    {
        id: "heapify",
        name: "Heapify",
        category: "Heaps & Tries",
        difficulty: "Advanced",
        definition: "Heapify is the process of adjusting elements to restore the heap-order property.",
        simple: "It rearranges values so that the heap rules are followed.",
        example: "After removing the root of a min heap, heapify restores the smallest value to the root.",
        usage: "Used in heap construction, insertion, deletion and Heap Sort.",
        complexity: "A single sift-down operation is O(log n); bottom-up heap construction is O(n).",
        related: ["heap", "min-heap", "max-heap"],
        keywords: "sift down build"
    },
    {
        id: "trie",
        name: "Trie",
        category: "Heaps & Tries",
        difficulty: "Advanced",
        definition: "A Trie is a tree-like data structure used to store strings by sharing common prefixes.",
        simple: "Words are stored character by character in a tree.",
        example: "The words CAT and CAR share the prefix CA.",
        usage: "Used in autocomplete, dictionaries and prefix searching.",
        complexity: "Search and insertion are typically O(L), where L is the word length.",
        related: ["prefix", "tree", "string"],
        keywords: "prefix dictionary words"
    },
    {
        id: "prefix",
        name: "Prefix",
        category: "Heaps & Tries",
        difficulty: "Beginner",
        definition: "A prefix is the starting sequence of characters of a string.",
        simple: "It is the beginning part of a word.",
        example: "PRE is a prefix of PREFIX.",
        usage: "Used in Tries, autocomplete and string matching.",
        complexity: "Depends on the operation.",
        related: ["trie", "string"],
        keywords: "starting characters beginning"
    },


    // GRAPHS

    {
        id: "graph",
        name: "Graph",
        category: "Graphs",
        difficulty: "Intermediate",
        definition: "A graph is a non-linear data structure consisting of vertices connected by edges.",
        simple: "It represents objects and the connections between them.",
        example: "Cities can be vertices and roads between them can be edges.",
        usage: "Used in maps, networks and social connections.",
        complexity: "Depends on the graph representation and algorithm.",
        related: ["vertex", "edge", "bfs", "dfs"],
        keywords: "network connections nodes"
    },
    {
        id: "vertex",
        name: "Vertex",
        category: "Graphs",
        difficulty: "Beginner",
        definition: "A vertex is an individual node or point in a graph.",
        simple: "It represents one object in a network.",
        example: "In a road map graph, each city can be a vertex.",
        usage: "Used to represent entities in graph problems.",
        complexity: "Not a complexity measure.",
        related: ["graph", "edge", "degree"],
        keywords: "node point"
    },
    {
        id: "edge",
        name: "Edge",
        category: "Graphs",
        difficulty: "Beginner",
        definition: "An edge is a connection between two vertices in a graph.",
        simple: "It represents a relationship or connection between two points.",
        example: "A road connecting City A and City B represents an edge.",
        usage: "Used to represent relationships, routes and links.",
        complexity: "Not a complexity measure.",
        related: ["graph", "vertex", "path"],
        keywords: "connection link"
    },
    {
        id: "bfs",
        name: "BFS",
        category: "Graphs",
        difficulty: "Intermediate",
        definition: "Breadth-First Search explores a graph level by level, usually using a queue.",
        simple: "Visit nearby vertices first before moving farther away.",
        example: "Starting from A, visit all its direct neighbours before visiting the next level.",
        usage: "Used for shortest paths in unweighted graphs and level-order exploration.",
        complexity: "O(V + E) with an adjacency list.",
        related: ["dfs", "graph", "queue"],
        keywords: "breadth first search level"
    },
    {
        id: "dfs",
        name: "DFS",
        category: "Graphs",
        difficulty: "Intermediate",
        definition: "Depth-First Search explores as far as possible along a path before backtracking.",
        simple: "Go deep into one path, then return and explore another.",
        example: "Start at A, visit one neighbour, continue deeper, and backtrack when needed.",
        usage: "Used in cycle detection, connected components and path exploration.",
        complexity: "O(V + E) with an adjacency list.",
        related: ["bfs", "graph", "stack", "recursion"],
        keywords: "depth first search backtrack"
    },
    {
        id: "degree",
        name: "Degree",
        category: "Graphs",
        difficulty: "Intermediate",
        definition: "The degree of a vertex in an undirected graph is the number of edges incident to it.",
        simple: "It counts how many connections a vertex has.",
        example: "If a vertex connects to three other vertices, its degree is 3.",
        usage: "Used in graph analysis and network problems.",
        complexity: "Counting degree depends on the graph representation.",
        related: ["graph", "vertex", "edge"],
        keywords: "connections neighbours"
    },
    {
        id: "path",
        name: "Path",
        category: "Graphs",
        difficulty: "Beginner",
        definition: "A path is a sequence of vertices where consecutive vertices are connected by edges.",
        simple: "It is a route through a graph.",
        example: "A → B → C is a path if the required edges exist.",
        usage: "Used in route finding and graph traversal problems.",
        complexity: "Depends on the path-finding algorithm.",
        related: ["graph", "vertex", "edge", "bfs"],
        keywords: "route sequence"
    },


    // HASHING

    {
        id: "hashing",
        name: "Hashing",
        category: "Hashing",
        difficulty: "Intermediate",
        definition: "Hashing transforms a key into a value or index using a hash function.",
        simple: "It helps organize data so that it can be found quickly.",
        example: "A hash function maps a key to a bucket in a hash table.",
        usage: "Used in hash maps, sets, caches and lookup systems.",
        complexity: "Hash table operations are typically O(1) average, with O(n) worst cases.",
        related: ["hash-function", "hashmap", "collision"],
        keywords: "key bucket lookup"
    },
    {
        id: "hash-function",
        name: "Hash Function",
        category: "Hashing",
        difficulty: "Intermediate",
        definition: "A hash function converts a key into a hash value used to determine where data should be stored.",
        simple: "It decides which location a key should map to.",
        example: "A simple educational hash function could map an integer key to key % 10.",
        usage: "Used in hash tables and hash-based data structures.",
        complexity: "Depends on the hash function.",
        related: ["hashing", "hashmap", "collision"],
        keywords: "mapping key value"
    },
    {
        id: "hashmap",
        name: "HashMap",
        category: "Hashing",
        difficulty: "Intermediate",
        definition: "A HashMap stores key-value pairs and uses hashing to support efficient lookup.",
        simple: "It stores information as a key and its corresponding value.",
        example: "A student ID can be used as a key to find a student's name.",
        usage: "Used in frequency counting, lookup and caching.",
        complexity: "Average lookup and insertion: O(1); worst case can be O(n).",
        related: ["hashing", "hash-function", "hashset"],
        keywords: "key value map dictionary"
    },
    {
        id: "hashset",
        name: "HashSet",
        category: "Hashing",
        difficulty: "Intermediate",
        definition: "A HashSet stores unique elements using hashing.",
        simple: "It keeps elements without storing duplicates.",
        example: "Adding 10 twice to a set still leaves one occurrence of 10.",
        usage: "Used for duplicate detection and membership checking.",
        complexity: "Average add and lookup: O(1); worst case can be O(n).",
        related: ["hashing", "hashmap", "collision"],
        keywords: "unique duplicates set"
    },
    {
        id: "collision",
        name: "Collision",
        category: "Hashing",
        difficulty: "Advanced",
        definition: "A collision occurs when two different keys map to the same hash table location.",
        simple: "Two keys are assigned to the same bucket.",
        example: "With hash(key) = key % 10, keys 12 and 22 both map to bucket 2.",
        usage: "Important when designing and understanding hash tables.",
        complexity: "Handling collisions affects hash table performance.",
        related: ["hashing", "hash-function", "hashmap"],
        keywords: "same bucket keys"
    },


    // GREEDY

    {
        id: "greedy",
        name: "Greedy Algorithm",
        category: "Greedy",
        difficulty: "Advanced",
        definition: "A greedy algorithm makes a locally optimal choice at each step, aiming to reach a globally optimal solution.",
        simple: "Choose what looks best at the current step, when the problem allows this strategy.",
        example: "Activity Selection chooses compatible activities using a suitable earliest-finish-time strategy.",
        usage: "Used in scheduling, optimization and spanning tree algorithms.",
        complexity: "Depends on the problem and required sorting or data structures.",
        related: ["greedy-choice", "activity-selection", "optimal-solution"],
        keywords: "local optimal choice"
    },
    {
        id: "greedy-choice",
        name: "Greedy Choice",
        category: "Greedy",
        difficulty: "Advanced",
        definition: "A greedy choice is a locally optimal decision made at a step of a greedy algorithm.",
        simple: "It is the best-looking choice made right now.",
        example: "Selecting the compatible activity that finishes earliest in the standard activity-selection problem.",
        usage: "Used when proving that a greedy strategy can produce an optimal result.",
        complexity: "Depends on the algorithm.",
        related: ["greedy", "activity-selection", "optimal-solution"],
        keywords: "local decision"
    },
    {
        id: "activity-selection",
        name: "Activity Selection",
        category: "Greedy",
        difficulty: "Intermediate",
        definition: "Activity Selection is a problem of choosing the maximum number of non-overlapping activities.",
        simple: "Pick as many activities as possible without scheduling conflicts.",
        example: "Choose meetings that do not overlap, often by selecting the earliest finishing compatible meeting.",
        usage: "Used to understand greedy scheduling problems.",
        complexity: "O(n log n) when sorting is required; O(n) after sorting.",
        related: ["greedy", "greedy-choice", "sorting"],
        keywords: "scheduling meetings intervals"
    },
    {
        id: "optimal-solution",
        name: "Optimal Solution",
        category: "Greedy",
        difficulty: "Intermediate",
        definition: "An optimal solution is a valid solution that achieves the best possible value for the objective.",
        simple: "It is the best answer according to the problem's goal.",
        example: "A schedule that contains the maximum possible number of compatible activities.",
        usage: "Used in optimization and algorithm design.",
        complexity: "Depends on the problem.",
        related: ["greedy", "dynamic-programming"],
        keywords: "best maximum minimum"
    },


    // DYNAMIC PROGRAMMING

    {
        id: "dynamic-programming",
        name: "Dynamic Programming",
        category: "Dynamic Programming",
        difficulty: "Advanced",
        definition: "Dynamic Programming solves problems by storing and reusing results of overlapping subproblems.",
        simple: "Solve smaller problems once and reuse their answers instead of repeating the work.",
        example: "Store previously calculated Fibonacci values to avoid recalculating them.",
        usage: "Used in optimization, counting and sequence problems.",
        complexity: "Depends on the number of states and transitions.",
        related: ["memoization", "tabulation", "overlapping-subproblems"],
        keywords: "dp optimization reuse"
    },
    {
        id: "memoization",
        name: "Memoization",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        definition: "Memoization is a top-down technique that stores the results of previously solved subproblems.",
        simple: "Remember an answer when you calculate it so you can reuse it later.",
        example: "Store fib(5) after calculating it, then reuse that value whenever needed.",
        usage: "Used to optimize recursive solutions.",
        complexity: "Depends on the number of distinct states.",
        related: ["dynamic-programming", "tabulation", "recursion"],
        keywords: "top down cache store"
    },
    {
        id: "tabulation",
        name: "Tabulation",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        definition: "Tabulation is a bottom-up Dynamic Programming technique that fills a table of subproblem results.",
        simple: "Start with smaller answers and build toward the final answer.",
        example: "Calculate Fibonacci values in an array from fib(0) upward.",
        usage: "Used to implement iterative DP solutions.",
        complexity: "Depends on the number of table states.",
        related: ["dynamic-programming", "memoization"],
        keywords: "bottom up table iterative"
    },
    {
        id: "overlapping-subproblems",
        name: "Overlapping Subproblems",
        category: "Dynamic Programming",
        difficulty: "Advanced",
        definition: "Overlapping subproblems occur when a problem repeatedly requires solutions to the same smaller problems.",
        simple: "The same smaller question appears again and again.",
        example: "A basic recursive Fibonacci solution recalculates some Fibonacci values many times.",
        usage: "A key property that can make Dynamic Programming useful.",
        complexity: "Repeated work can often be reduced by storing results.",
        related: ["dynamic-programming", "memoization", "tabulation"],
        keywords: "repeated same subproblem"
    },
    {
        id: "state-transition",
        name: "State Transition",
        category: "Dynamic Programming",
        difficulty: "Advanced",
        definition: "A state transition describes how a DP state is calculated from one or more previous states.",
        simple: "It is the rule that tells us how to build the next answer from smaller answers.",
        example: "For Fibonacci, dp[i] = dp[i - 1] + dp[i - 2].",
        usage: "Used to define Dynamic Programming recurrences.",
        complexity: "Depends on the number of transitions per state.",
        related: ["dynamic-programming", "memoization", "tabulation"],
        keywords: "recurrence formula dp"
    },


    // RECURSION AND BACKTRACKING

    {
        id: "recursion",
        name: "Recursion",
        category: "Recursion & Backtracking",
        difficulty: "Intermediate",
        definition: "Recursion is a technique in which a function calls itself to solve smaller versions of a problem.",
        simple: "A function solves a smaller version of the same problem.",
        example: "factorial(n) = n * factorial(n - 1), with factorial(0) = 1.",
        usage: "Used in tree traversal, divide and conquer and backtracking.",
        complexity: "Depends on the number and cost of recursive calls.",
        related: ["base-case", "call-stack", "backtracking"],
        keywords: "self call recursive function"
    },
    {
        id: "base-case",
        name: "Base Case",
        category: "Recursion & Backtracking",
        difficulty: "Beginner",
        definition: "A base case is the condition that stops a recursive function from making further recursive calls.",
        simple: "It is the stopping condition of recursion.",
        example: "if (n == 0) return 1; in a factorial function.",
        usage: "Used in every correctly designed recursive solution.",
        complexity: "Not a complexity measure.",
        related: ["recursion", "call-stack"],
        keywords: "stop condition termination"
    },
    {
        id: "call-stack",
        name: "Call Stack",
        category: "Recursion & Backtracking",
        difficulty: "Intermediate",
        definition: "The call stack is the memory structure that tracks active function calls and their execution state.",
        simple: "It remembers which function is running and where to return afterward.",
        example: "Nested recursive calls are placed on the call stack until they return.",
        usage: "Used during function calls and recursion.",
        complexity: "Recursive stack space depends on the maximum call depth.",
        related: ["recursion", "base-case", "stack"],
        keywords: "function calls memory frames"
    },
    {
        id: "backtracking",
        name: "Backtracking",
        category: "Recursion & Backtracking",
        difficulty: "Advanced",
        definition: "Backtracking explores possible choices and reverses a choice when it cannot lead to a valid solution.",
        simple: "Try a path, and if it does not work, undo the choice and try another.",
        example: "Explore possible placements in a Sudoku puzzle while checking constraints.",
        usage: "Used in puzzles, permutations, combinations and constraint problems.",
        complexity: "Often exponential, depending on the search space and pruning.",
        related: ["recursion", "pruning", "decision-tree"],
        keywords: "undo choices explore search"
    },
    {
        id: "pruning",
        name: "Pruning",
        category: "Recursion & Backtracking",
        difficulty: "Advanced",
        definition: "Pruning means skipping parts of a search space that cannot lead to a valid or useful solution.",
        simple: "Stop exploring a path when you already know it cannot work.",
        example: "In a puzzle, reject a partial arrangement as soon as it breaks a rule.",
        usage: "Used to reduce unnecessary work in backtracking and search algorithms.",
        complexity: "Can reduce practical search time, but the worst case may remain exponential.",
        related: ["backtracking", "decision-tree", "recursion"],
        keywords: "skip branches constraints"
    },
    {
        id: "decision-tree",
        name: "Decision Tree",
        category: "Recursion & Backtracking",
        difficulty: "Advanced",
        definition: "A decision tree represents possible choices and their resulting states as branches of a tree.",
        simple: "Each branch represents one possible decision.",
        example: "For a set of choices, each level can represent choosing or not choosing an item.",
        usage: "Used in backtracking, search and decision problems.",
        complexity: "Depends on the number of choices and levels.",
        related: ["backtracking", "pruning", "recursion"],
        keywords: "branches choices state space"
    }
];


// ==========================================
// 2. CATEGORY LIST
// ==========================================

const categories = [
    "Programming Basics",
    "Complexity",
    "Arrays & Strings",
    "Linked Lists",
    "Stacks & Queues",
    "Searching",
    "Sorting",
    "Trees",
    "Heaps & Tries",
    "Graphs",
    "Hashing",
    "Greedy",
    "Dynamic Programming",
    "Recursion & Backtracking"
];


// ==========================================
// 3. SAVED DATA
// ==========================================

const STORAGE_KEY = "algovistaGlossaryData";

function loadSavedData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const data = JSON.parse(saved);

            return {
                favorites: Array.isArray(data.favorites) ? data.favorites : [],
                explored: Array.isArray(data.explored) ? data.explored : [],
                recent: Array.isArray(data.recent) ? data.recent : []
            };
        }
    } catch (error) {
        console.warn("Could not load glossary data.", error);
    }

    return {
        favorites: [],
        explored: [],
        recent: []
    };
}

let savedData = loadSavedData();

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedData));
    } catch (error) {
        console.warn("Could not save glossary data.", error);
    }
}


// ==========================================
// 4. ELEMENTS AND FILTER STATE
// ==========================================

const searchInput = document.getElementById("search-input");
const categoryList = document.getElementById("category-list");
const alphabetList = document.getElementById("alphabet-list");
const glossaryGrid = document.getElementById("glossary-grid");

let selectedCategory = "All";
let selectedLetter = "All";
let favoritesOnly = false;
let currentTermId = null;
let revisionTerms = [];
let revisionIndex = 0;

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");


// ==========================================
// 5. GENERAL HELPERS
// ==========================================

function getTerm(id) {
    return terms.find(function(term) {
        return term.id === id;
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

function getDifficultyClass(difficulty) {
    return difficulty.toLowerCase();
}

function updateStats() {
    document.getElementById("total-terms").textContent = terms.length;
    document.getElementById("total-categories").textContent = categories.length;
    document.getElementById("explored-count").textContent = savedData.explored.length;
    document.getElementById("favorite-count").textContent = savedData.favorites.length;

    const percentage = Math.round(
        (savedData.explored.length / terms.length) * 100
    );

    document.getElementById("progress-percent").textContent =
        percentage + "%";

    document.getElementById("progress-fill").style.width =
        percentage + "%";
}


// ==========================================
// 6. DISPLAY CATEGORY FILTERS
// ==========================================

function displayCategories() {
    categoryList.innerHTML = "";

    const allCategories = ["All", ...categories];

    allCategories.forEach(function(category) {
        const button = document.createElement("button");

        button.className = "category-button";

        if (selectedCategory === category) {
            button.classList.add("active");
        }

        button.textContent = category.toUpperCase();

        button.addEventListener("click", function() {
            selectedCategory = category;
            favoritesOnly = false;

            document.getElementById("results-title").textContent =
                category === "All" ? "ALL TERMS." : category.toUpperCase() + ".";

            displayCategories();
            displayTerms();
        });

        categoryList.appendChild(button);
    });
}


// ==========================================
// 7. DISPLAY ALPHABET FILTERS
// ==========================================

function displayAlphabet() {
    alphabetList.innerHTML = "";

    letters.forEach(function(letter) {
        const button = document.createElement("button");

        const hasTerms = terms.some(function(term) {
            return term.name.toUpperCase().startsWith(letter);
        });

        button.className = "letter-button";
        button.textContent = letter;
        button.disabled = !hasTerms;

        if (selectedLetter === letter) {
            button.classList.add("active");
        }

        button.addEventListener("click", function() {
            selectedLetter = selectedLetter === letter ? "All" : letter;
            displayAlphabet();
            displayTerms();
        });

        alphabetList.appendChild(button);
    });
}

document.getElementById("all-letters").addEventListener("click", function() {
    selectedLetter = "All";
    displayAlphabet();
    displayTerms();
});


// ==========================================
// 8. SEARCH AND FILTER TERMS
// ==========================================

function getFilteredTerms() {
    const search = searchInput.value.toLowerCase().trim();

    return terms.filter(function(term) {
        const matchesSearch =
            term.name.toLowerCase().includes(search) ||
            term.definition.toLowerCase().includes(search) ||
            term.simple.toLowerCase().includes(search) ||
            term.category.toLowerCase().includes(search) ||
            term.keywords.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "All" ||
            term.category === selectedCategory;

        const matchesLetter =
            selectedLetter === "All" ||
            term.name.toUpperCase().startsWith(selectedLetter);

        const matchesFavorites =
            !favoritesOnly ||
            savedData.favorites.includes(term.id);

        return matchesSearch &&
            matchesCategory &&
            matchesLetter &&
            matchesFavorites;
    });
}


// ==========================================
// 9. DISPLAY TERM CARDS
// ==========================================

function displayTerms() {
    const filteredTerms = getFilteredTerms();

    glossaryGrid.innerHTML = "";

    document.getElementById("results-count").textContent =
        filteredTerms.length;

    document.getElementById("empty-state").hidden =
        filteredTerms.length !== 0;

    document.getElementById("glossary-grid").hidden =
        filteredTerms.length === 0;

    if (favoritesOnly) {
        document.getElementById("results-title").textContent =
            "MY FAVOURITES.";
        document.getElementById("results-description").textContent =
            "Your saved revision terms.";
    } else if (searchInput.value.trim()) {
        document.getElementById("results-title").textContent =
            "SEARCH RESULTS.";
        document.getElementById("results-description").textContent =
            "Matching terms from the glossary.";
    } else if (selectedLetter !== "All") {
        document.getElementById("results-title").textContent =
            "LETTER " + selectedLetter + ".";
        document.getElementById("results-description").textContent =
            "Terms beginning with " + selectedLetter + ".";
    }

    filteredTerms.forEach(function(term, index) {
        const isFavorite = savedData.favorites.includes(term.id);

        const card = document.createElement("article");
        card.className = "term-card";

        card.innerHTML = `
            <div class="term-card-top">
                <span class="term-category">${escapeHTML(term.category.toUpperCase())}</span>
                <span class="difficulty ${getDifficultyClass(term.difficulty)}">
                    ${escapeHTML(term.difficulty.toUpperCase())}
                </span>
            </div>

            <h3>${escapeHTML(term.name)}</h3>

            <p>${escapeHTML(term.definition)}</p>

            <div class="term-card-bottom">
                <button class="view-term" type="button">
                    EXPLORE TERM ↗
                </button>

                <button
                    class="favorite-toggle ${isFavorite ? "saved" : ""}"
                    type="button"
                    aria-label="${isFavorite ? "Remove favourite" : "Save favourite"}"
                    title="${isFavorite ? "Remove favourite" : "Save favourite"}"
                >${isFavorite ? "★" : "☆"}</button>
            </div>
        `;

        card.querySelector(".view-term").addEventListener("click", function() {
            openTerm(term.id);
        });

        card.querySelector(".favorite-toggle").addEventListener("click", function() {
            toggleFavorite(term.id);
        });

        glossaryGrid.appendChild(card);
    });
}


// ==========================================
// 10. SEARCH EVENTS
// ==========================================

searchInput.addEventListener("input", function() {
    favoritesOnly = false;
    selectedLetter = "All";
    selectedCategory = "All";

    displayAlphabet();
    displayCategories();
    displayTerms();
});

document.getElementById("clear-search").addEventListener("click", function() {
    searchInput.value = "";
    favoritesOnly = false;
    selectedLetter = "All";
    selectedCategory = "All";

    displayAlphabet();
    displayCategories();
    displayTerms();
});

document.getElementById("reset-filters").addEventListener("click", function() {
    searchInput.value = "";
    selectedCategory = "All";
    selectedLetter = "All";
    favoritesOnly = false;

    displayCategories();
    displayAlphabet();
    displayTerms();
});


// ==========================================
// 11. OPEN TERM DETAILS
// ==========================================

const termModal = document.getElementById("term-modal");

function openTerm(termId) {
    const term = getTerm(termId);

    if (!term) {
        return;
    }

    currentTermId = termId;

    if (!savedData.explored.includes(termId)) {
        savedData.explored.push(termId);
    }

    savedData.recent = savedData.recent.filter(function(id) {
        return id !== termId;
    });

    savedData.recent.unshift(termId);
    savedData.recent = savedData.recent.slice(0, 8);

    saveData();

    document.getElementById("modal-category").textContent =
        term.category.toUpperCase();

    document.getElementById("modal-title").textContent =
        term.name.toUpperCase();

    document.getElementById("modal-difficulty").textContent =
        term.difficulty.toUpperCase();

    document.getElementById("modal-number").textContent =
        "TERM " + String(terms.findIndex(function(item) {
            return item.id === termId;
        }) + 1).padStart(2, "0");

    document.getElementById("modal-definition").textContent =
        term.definition;

    document.getElementById("modal-simple").textContent =
        term.simple;

    document.getElementById("modal-example").textContent =
        term.example;

    document.getElementById("modal-usage").textContent =
        term.usage;

    document.getElementById("modal-complexity").textContent =
        term.complexity;

    displayRelatedTerms(term);

    updateModalFavoriteButton();
    updateStats();
    displayRecent();

    termModal.classList.add("open");
    termModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}


// ==========================================
// 12. RELATED TERMS
// ==========================================

function displayRelatedTerms(term) {
    const container = document.getElementById("modal-related");

    container.innerHTML = "";

    term.related.forEach(function(relatedId) {
        const relatedTerm = getTerm(relatedId);

        if (!relatedTerm) {
            return;
        }

        const button = document.createElement("button");
        button.className = "related-term";
        button.textContent = relatedTerm.name;

        button.addEventListener("click", function() {
            openTerm(relatedId);
        });

        container.appendChild(button);
    });

    if (container.children.length === 0) {
        container.textContent = "No related terms available.";
    }
}


// ==========================================
// 13. CLOSE TERM MODAL
// ==========================================

function closeTermModal() {
    termModal.classList.remove("open");
    termModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentTermId = null;
}

document.getElementById("close-modal").addEventListener("click", closeTermModal);

termModal.addEventListener("click", function(event) {
    if (event.target === termModal) {
        closeTermModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeTermModal();
        closeRevision();
    }
});


// ==========================================
// 14. FAVOURITES
// ==========================================

function toggleFavorite(termId) {
    if (savedData.favorites.includes(termId)) {
        savedData.favorites = savedData.favorites.filter(function(id) {
            return id !== termId;
        });
    } else {
        savedData.favorites.push(termId);
    }

    saveData();
    updateStats();
    displayTerms();
    updateModalFavoriteButton();
}

function updateModalFavoriteButton() {
    const button = document.getElementById("modal-favorite");

    if (!currentTermId) {
        return;
    }

    const isFavorite = savedData.favorites.includes(currentTermId);

    button.textContent = isFavorite
        ? "★ REMOVE FAVOURITE"
        : "☆ SAVE FAVOURITE";
}

document.getElementById("modal-favorite").addEventListener("click", function() {
    if (currentTermId) {
        toggleFavorite(currentTermId);
    }
});

document.getElementById("favorites-button").addEventListener("click", function() {
    favoritesOnly = true;
    selectedCategory = "All";
    selectedLetter = "All";
    searchInput.value = "";

    displayCategories();
    displayAlphabet();
    displayTerms();

    document.getElementById("glossary").scrollIntoView({
        behavior: "smooth"
    });
});


// ==========================================
// 15. COPY DEFINITION
// ==========================================

document.getElementById("copy-definition").addEventListener("click", async function() {
    const term = getTerm(currentTermId);

    if (!term) {
        return;
    }

    const textToCopy =
        term.name + "\n\n" +
        term.definition + "\n\n" +
        "Example: " + term.example + "\n\n" +
        "Complexity: " + term.complexity;

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(textToCopy);
        } else {
            const textArea = document.createElement("textarea");
            textArea.value = textToCopy;
            textArea.style.position = "fixed";
            textArea.style.opacity = "0";
            document.body.appendChild(textArea);
            textArea.select();

            const copied = document.execCommand("copy");
            textArea.remove();

            if (!copied) {
                throw new Error("Copy command was unsuccessful.");
            }
        }

        this.textContent = "COPIED!";
    } catch (error) {
        this.textContent = "COPY UNAVAILABLE";
    }

    const button = this;

    setTimeout(function() {
        button.textContent = "COPY DEFINITION";
    }, 1500);
});


// ==========================================
// 16. RANDOM TERM
// ==========================================

document.getElementById("random-button").addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * terms.length);
    openTerm(terms[randomIndex].id);
});


// ==========================================
// 17. WORD OF THE DAY
// ==========================================

function displayDailyTerm() {
    const today = new Date();

    // The date determines the same daily term for everyone
    // using this local glossary database.

    const dateNumber = Math.floor(
        Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) /
        86400000
    );

    const index = dateNumber % terms.length;
    const dailyTerm = terms[index];

    document.getElementById("daily-term").textContent =
        dailyTerm.name.toUpperCase();

    document.getElementById("daily-definition").textContent =
        dailyTerm.definition;

    document.getElementById("daily-open").addEventListener("click", function() {
        openTerm(dailyTerm.id);
    });
}


// ==========================================
// 18. RECENTLY VIEWED
// ==========================================

function displayRecent() {
    const container = document.getElementById("recent-list");
    const emptyMessage = document.getElementById("recent-empty");

    container.innerHTML = "";

    const recentTerms = savedData.recent
        .map(function(id) {
            return getTerm(id);
        })
        .filter(Boolean);

    emptyMessage.hidden = recentTerms.length !== 0;

    recentTerms.forEach(function(term) {
        const button = document.createElement("button");

        button.className = "recent-term";
        button.textContent = term.name.toUpperCase();

        button.addEventListener("click", function() {
            openTerm(term.id);
        });

        container.appendChild(button);
    });
}


// ==========================================
// 19. QUICK REVISION MODE
// ==========================================

function openRevision() {
    revisionTerms = terms.slice();
    revisionIndex = 0;

    displayRevisionCard();

    document.getElementById("revision-modal").classList.add("open");
    document.getElementById("revision-modal").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeRevision() {
    const revisionModal = document.getElementById("revision-modal");

    revisionModal.classList.remove("open");
    revisionModal.setAttribute("aria-hidden", "true");

    if (!termModal.classList.contains("open")) {
        document.body.style.overflow = "";
    }
}

function displayRevisionCard() {
    if (revisionTerms.length === 0) {
        return;
    }

    const term = revisionTerms[revisionIndex];

    document.getElementById("revision-counter").textContent =
        "TERM " + (revisionIndex + 1) + " / " + revisionTerms.length;

    document.getElementById("revision-term").textContent =
        term.name.toUpperCase();

    const definition = document.getElementById("revision-definition");

    definition.textContent = term.definition;
    definition.hidden = true;

    document.getElementById("reveal-definition").textContent =
        "REVEAL DEFINITION";
}

document.getElementById("revision-button").addEventListener("click", openRevision);

document.getElementById("reveal-definition").addEventListener("click", function() {
    const definition = document.getElementById("revision-definition");

    definition.hidden = !definition.hidden;

    this.textContent = definition.hidden
        ? "REVEAL DEFINITION"
        : "HIDE DEFINITION";
});

document.getElementById("previous-revision").addEventListener("click", function() {
    revisionIndex--;

    if (revisionIndex < 0) {
        revisionIndex = revisionTerms.length - 1;
    }

    displayRevisionCard();
});

document.getElementById("next-revision").addEventListener("click", function() {
    revisionIndex++;

    if (revisionIndex >= revisionTerms.length) {
        revisionIndex = 0;
    }

    displayRevisionCard();
});

document.getElementById("close-revision").addEventListener("click", closeRevision);

document.getElementById("revision-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeRevision();
    }
});


// ==========================================
// 20. RESET PROGRESS
// ==========================================

document.getElementById("reset-progress").addEventListener("click", function() {
    const confirmed = confirm(
        "Reset explored terms, favourites and recently viewed terms?"
    );

    if (!confirmed) {
        return;
    }

    savedData = {
        favorites: [],
        explored: [],
        recent: []
    };

    saveData();

    updateStats();
    displayRecent();
    displayTerms();

    if (currentTermId) {
        updateModalFavoriteButton();
    }
});


// ==========================================
// 21. INITIALIZE PAGE
// ==========================================

function initializeGlossary() {
    document.getElementById("year").textContent =
        new Date().getFullYear();

    displayCategories();
    displayAlphabet();
    displayTerms();
    displayDailyTerm();
    displayRecent();
    updateStats();
}

initializeGlossary();

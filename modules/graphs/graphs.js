
/* =========================================
   ALGOVISTA — GRAPHS LAB
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const graphType = document.getElementById("graph-type");
const weightedToggle = document.getElementById("weighted-toggle");

const vertexInput = document.getElementById("vertex-value");
const edgeFromInput = document.getElementById("edge-from");
const edgeToInput = document.getElementById("edge-to");
const edgeWeightInput = document.getElementById("edge-weight");

const startInput = document.getElementById("start-vertex");
const destinationInput = document.getElementById("destination-vertex");

const addVertexBtn = document.getElementById("add-vertex-btn");
const removeVertexBtn = document.getElementById("remove-vertex-btn");
const addEdgeBtn = document.getElementById("add-edge-btn");
const removeEdgeBtn = document.getElementById("remove-edge-btn");

const bfsBtn = document.getElementById("bfs-btn");
const dfsBtn = document.getElementById("dfs-btn");
const dijkstraBtn = document.getElementById("dijkstra-btn");

const sampleBtn = document.getElementById("sample-btn");
const resetBtn = document.getElementById("reset-btn");

const graphSvg = document.getElementById("graph-svg");
const edgesLayer = document.getElementById("edges-layer");
const verticesLayer = document.getElementById("vertices-layer");

const emptyMessage = document.getElementById("empty-message");

const vertexCount = document.getElementById("vertex-count");
const edgeCount = document.getElementById("edge-count");
const directionStat = document.getElementById("direction-stat");
const weightStat = document.getElementById("weight-stat");

const visualizationStatus = document.getElementById("visualization-status");

const adjacencyList = document.getElementById("adjacency-list");
const adjacencyMatrix = document.getElementById("adjacency-matrix");

const resultType = document.getElementById("result-type");
const resultOutput = document.getElementById("result-output");
const resultDetails = document.getElementById("result-details");

const challengeOptions = document.querySelectorAll(".challenge-option");
const challengeFeedback = document.getElementById("challenge-feedback");


/* =========================================
   2. GRAPH DATA
========================================= */

let vertices = [];
let edges = [];

const SVG_NS = "http://www.w3.org/2000/svg";


/* =========================================
   3. GRAPH SETTINGS
========================================= */

function isDirected() {

    return graphType.value === "directed";

}

function isWeighted() {

    return weightedToggle.value === "weighted";

}

function getEdgeWeight(edge) {

    return isWeighted() ? edge.weight : 1;

}


/* =========================================
   4. FIND VERTEX
========================================= */

function findVertex(label) {

    return vertices.find(function(vertex) {

        return vertex.label === label;

    });

}


/* =========================================
   5. CREATE SVG ELEMENT
========================================= */

function createSVGElement(tag, attributes = {}) {

    const element = document.createElementNS(SVG_NS, tag);

    Object.keys(attributes).forEach(function(attribute) {

        element.setAttribute(attribute, attributes[attribute]);

    });

    return element;

}


/* =========================================
   6. SHOW RESULT
========================================= */

function showResult(type, output, details, status = "COMPLETE") {

    resultType.textContent = type;

    resultOutput.textContent = output;

    resultDetails.textContent = details;

    visualizationStatus.textContent = status;

}


/* =========================================
   7. SHOW INPUT MESSAGE
========================================= */

function showInputError(message) {

    showResult(
        "CHECK INPUT",
        message,
        "Please correct the input and try again.",
        "INPUT NEEDED"
    );

}


/* =========================================
   8. GET VERTEX LABEL
========================================= */

function getLabel(input) {

    return input.value.trim();

}


/* =========================================
   9. ADD VERTEX
========================================= */

function addVertex() {

    const label = getLabel(vertexInput);

    if (label === "") {

        showInputError("Enter a vertex label first.");

        vertexInput.focus();

        return;

    }

    if (label.length > 8) {

        showInputError("Vertex labels can contain at most 8 characters.");

        return;

    }

    if (findVertex(label)) {

        showInputError("Vertex " + label + " already exists.");

        return;

    }

    vertices.push({
        label: label,
        x: 0,
        y: 0
    });

    vertexInput.value = "";

    renderGraph();

    showResult(
        "VERTEX ADDED",
        "Added vertex: " + label,
        "Your graph now contains " + vertices.length + " vertices."
    );

}


/* =========================================
   10. REMOVE VERTEX
========================================= */

function removeVertex() {

    const label = getLabel(vertexInput);

    if (label === "") {

        showInputError("Enter the vertex label you want to remove.");

        return;

    }

    if (!findVertex(label)) {

        showInputError("Vertex " + label + " does not exist.");

        return;

    }

    vertices = vertices.filter(function(vertex) {

        return vertex.label !== label;

    });

    edges = edges.filter(function(edge) {

        return edge.from !== label && edge.to !== label;

    });

    vertexInput.value = "";

    renderGraph();

    showResult(
        "VERTEX REMOVED",
        "Removed vertex: " + label,
        "All connections attached to this vertex were also removed."
    );

}


/* =========================================
   11. ADD EDGE
========================================= */

function addEdge() {

    const from = getLabel(edgeFromInput);
    const to = getLabel(edgeToInput);

    let weight = 1;

    if (from === "" || to === "") {

        showInputError("Enter both source and destination vertices.");

        return;

    }

    if (!findVertex(from) || !findVertex(to)) {

        showInputError("Both vertices must exist before adding a connection.");

        return;

    }

    if (from === to) {

        showInputError("Self-connections are not supported in this version.");

        return;

    }

    if (isWeighted()) {

        const weightText = edgeWeightInput.value.trim();

        if (weightText === "") {

            showInputError("Enter a weight for this connection.");

            return;

        }

        weight = Number(weightText);

        if (!Number.isSafeInteger(weight) || weight < 0) {

            showInputError("Enter a non-negative whole-number weight.");

            return;

        }

    }

    const alreadyExists = edges.some(function(edge) {

        if (isDirected()) {

            return edge.from === from && edge.to === to;

        }

        return (
            (edge.from === from && edge.to === to) ||
            (edge.from === to && edge.to === from)
        );

    });

    if (alreadyExists) {

        showInputError("A connection between these vertices already exists.");

        return;

    }

    edges.push({
        from: from,
        to: to,
        weight: weight
    });

    edgeFromInput.value = "";
    edgeToInput.value = "";
    edgeWeightInput.value = "";

    renderGraph();

    showResult(
        "CONNECTION ADDED",
        from + (isDirected() ? " → " : " — ") + to,
        isWeighted()
            ? "Connection weight: " + weight
            : "An unweighted connection was added."
    );

}


/* =========================================
   12. REMOVE EDGE
========================================= */

function removeEdge() {

    const from = getLabel(edgeFromInput);
    const to = getLabel(edgeToInput);

    if (from === "" || to === "") {

        showInputError("Enter both vertices of the connection to remove.");

        return;

    }

    const oldLength = edges.length;

    edges = edges.filter(function(edge) {

        if (isDirected()) {

            return !(edge.from === from && edge.to === to);

        }

        return !(
            (edge.from === from && edge.to === to) ||
            (edge.from === to && edge.to === from)
        );

    });

    if (edges.length === oldLength) {

        showInputError("That connection does not exist.");

        return;

    }

    edgeFromInput.value = "";
    edgeToInput.value = "";

    renderGraph();

    showResult(
        "CONNECTION REMOVED",
        from + " to " + to,
        "The selected connection was removed."
    );

}


/* =========================================
   13. ASSIGN VERTEX POSITIONS
========================================= */

function assignPositions() {

    const centerX = 400;
    const centerY = 260;

    const radius = Math.min(
        175,
        75 + vertices.length * 10
    );

    vertices.forEach(function(vertex, index) {

        const angle =
            (2 * Math.PI * index / vertices.length) -
            Math.PI / 2;

        vertex.x = centerX + radius * Math.cos(angle);

        vertex.y = centerY + radius * Math.sin(angle);

    });

}


/* =========================================
   14. GET VERTEX POSITION
========================================= */

function getPosition(label) {

    return findVertex(label);

}


/* =========================================
   15. DRAW EDGES
========================================= */

function drawEdges(highlightedEdges = []) {

    edgesLayer.innerHTML = "";

    edges.forEach(function(edge) {

        const from = getPosition(edge.from);
        const to = getPosition(edge.to);

        if (!from || !to) return;

        const line = createSVGElement("line", {
            x1: from.x,
            y1: from.y,
            x2: to.x,
            y2: to.y,
            class: "graph-edge"
        });

        const isHighlighted = highlightedEdges.some(function(item) {

            return (
                (item.from === edge.from && item.to === edge.to) ||
                (!isDirected() &&
                    item.from === edge.to &&
                    item.to === edge.from)
            );

        });

        if (isHighlighted) {

            line.classList.add("highlight-edge");

        }

        if (isDirected()) {

            line.setAttribute("marker-end", "url(#arrowhead)");

        }

        edgesLayer.appendChild(line);


        // WEIGHT LABEL

        if (isWeighted()) {

            const middleX = (from.x + to.x) / 2;
            const middleY = (from.y + to.y) / 2;

            const weightText = createSVGElement("text", {
                x: middleX,
                y: middleY - 10,
                class: "edge-weight"
            });

            weightText.textContent = edge.weight;

            edgesLayer.appendChild(weightText);

        }

    });

}


/* =========================================
   16. DRAW VERTICES
========================================= */

function drawVertices(visited = [], path = []) {

    verticesLayer.innerHTML = "";

    vertices.forEach(function(vertex) {

        const group = createSVGElement("g", {
            class: "graph-vertex"
        });

        if (visited.includes(vertex.label)) {

            group.classList.add("visited");

        }

        if (path.includes(vertex.label)) {

            group.classList.add("path-vertex");

        }

        const circle = createSVGElement("circle", {
            cx: vertex.x,
            cy: vertex.y,
            r: 24
        });

        const label = createSVGElement("text", {
            x: vertex.x,
            y: vertex.y
        });

        label.textContent = vertex.label;

        group.appendChild(circle);

        group.appendChild(label);

        verticesLayer.appendChild(group);

    });

}


/* =========================================
   17. RENDER GRAPH
========================================= */

function renderGraph(visited = [], path = [], highlightedEdges = []) {

    assignPositions();

    drawEdges(highlightedEdges);

    drawVertices(visited, path);

    vertexCount.textContent = vertices.length;

    edgeCount.textContent = edges.length;

    directionStat.textContent =
        isDirected() ? "DIRECTED" : "UNDIRECTED";

    weightStat.textContent =
        isWeighted() ? "YES" : "NO";

    emptyMessage.hidden = vertices.length > 0;

    updateRepresentations();

}


/* =========================================
   18. GET NEIGHBOURS
========================================= */

function getNeighbours(label) {

    const neighbours = [];

    edges.forEach(function(edge) {

        if (edge.from === label) {

            neighbours.push({
                label: edge.to,
                weight: getEdgeWeight(edge)
            });

        }

        if (!isDirected() && edge.to === label) {

            neighbours.push({
                label: edge.from,
                weight: getEdgeWeight(edge)
            });

        }

    });

    return neighbours;

}


/* =========================================
   19. BFS
========================================= */

function runBFS() {

    const start = getLabel(startInput);

    if (!findVertex(start)) {

        showInputError("Enter a valid starting vertex.");

        return;

    }

    const visited = [];

    const queue = [start];

    visited.push(start);

    while (queue.length > 0) {

        const current = queue.shift();

        const neighbours = getNeighbours(current);

        neighbours.forEach(function(neighbour) {

            if (!visited.includes(neighbour.label)) {

                visited.push(neighbour.label);

                queue.push(neighbour.label);

            }

        });

    }

    renderGraph(visited);

    showResult(
        "BREADTH FIRST SEARCH",
        visited.join(" → "),
        "BFS explores the graph level by level using a queue. " +
        visited.length + " vertices were visited."
    );

}


/* =========================================
   20. DFS
========================================= */

function runDFS() {

    const start = getLabel(startInput);

    if (!findVertex(start)) {

        showInputError("Enter a valid starting vertex.");

        return;

    }

    const visited = [];

    function dfs(current) {

        visited.push(current);

        const neighbours = getNeighbours(current);

        neighbours.forEach(function(neighbour) {

            if (!visited.includes(neighbour.label)) {

                dfs(neighbour.label);

            }

        });

    }

    dfs(start);

    renderGraph(visited);

    showResult(
        "DEPTH FIRST SEARCH",
        visited.join(" → "),
        "DFS explores one path deeply before backtracking. " +
        visited.length + " vertices were visited."
    );

}


/* =========================================
   21. DIJKSTRA SHORTEST PATH
========================================= */

function runDijkstra() {

    if (!isWeighted()) {

        showInputError(
            "Switch Edge Weights to Weighted before running Dijkstra."
        );

        return;

    }

    const start = getLabel(startInput);

    const destination = getLabel(destinationInput);

    if (!findVertex(start) || !findVertex(destination)) {

        showInputError("Enter valid source and destination vertices.");

        return;

    }

    if (start === destination) {

        renderGraph([start], [start]);

        showResult(
            "DIJKSTRA",
            start,
            "Source and destination are the same. Total distance: 0."
        );

        return;

    }

    const distances = {};
    const previous = {};
    const visited = [];

    vertices.forEach(function(vertex) {

        distances[vertex.label] = Infinity;

        previous[vertex.label] = null;

    });

    distances[start] = 0;


    while (visited.length < vertices.length) {

        let current = null;
        let smallestDistance = Infinity;

        vertices.forEach(function(vertex) {

            const label = vertex.label;

            if (
                !visited.includes(label) &&
                distances[label] < smallestDistance
            ) {

                smallestDistance = distances[label];

                current = label;

            }

        });


        if (current === null) {

            break;

        }

        if (current === destination) {

            break;

        }

        visited.push(current);

        const neighbours = getNeighbours(current);

        neighbours.forEach(function(neighbour) {

            if (visited.includes(neighbour.label)) {

                return;

            }

            const newDistance =
                distances[current] + neighbour.weight;

            if (newDistance < distances[neighbour.label]) {

                distances[neighbour.label] = newDistance;

                previous[neighbour.label] = current;

            }

        });

    }


    // BUILD SHORTEST PATH

    if (distances[destination] === Infinity) {

        renderGraph(visited);

        showResult(
            "NO PATH FOUND",
            start + " → " + destination,
            "There is no reachable path between these vertices."
        );

        return;

    }

    const path = [];

    let current = destination;

    while (current !== null) {

        path.unshift(current);

        current = previous[current];

    }


    // BUILD PATH EDGES

    const pathEdges = [];

    for (let i = 0; i < path.length - 1; i++) {

        pathEdges.push({
            from: path[i],
            to: path[i + 1]
        });

    }

    renderGraph(visited, path, pathEdges);

    showResult(
        "DIJKSTRA SHORTEST PATH",
        path.join(" → "),
        "Shortest distance from " + start + " to " +
        destination + " is " + distances[destination] + "."
    );

}


/* =========================================
   22. UPDATE ADJACENCY LIST
========================================= */

function updateAdjacencyList() {

    if (vertices.length === 0) {

        adjacencyList.textContent = "No vertices added yet.";

        return;

    }

    const lines = [];

    vertices.forEach(function(vertex) {

        const neighbours = getNeighbours(vertex.label);

        const neighbourText = neighbours.map(function(item) {

            if (isWeighted()) {

                return item.label + "(" + item.weight + ")";

            }

            return item.label;

        });

        lines.push(
            vertex.label + " : " +
            (neighbourText.length > 0
                ? neighbourText.join(", ")
                : "No connections")
        );

    });

    adjacencyList.textContent = lines.join("\n");

}


/* =========================================
   23. UPDATE ADJACENCY MATRIX
========================================= */

function updateAdjacencyMatrix() {

    adjacencyMatrix.innerHTML = "";

    if (vertices.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.textContent = "Empty graph";

        row.appendChild(cell);

        adjacencyMatrix.appendChild(row);

        return;

    }

    const headerRow = document.createElement("tr");

    const corner = document.createElement("th");

    corner.textContent = "V";

    headerRow.appendChild(corner);

    vertices.forEach(function(vertex) {

        const cell = document.createElement("th");

        cell.textContent = vertex.label;

        headerRow.appendChild(cell);

    });

    adjacencyMatrix.appendChild(headerRow);


    vertices.forEach(function(rowVertex) {

        const row = document.createElement("tr");

        const rowHeading = document.createElement("th");

        rowHeading.textContent = rowVertex.label;

        row.appendChild(rowHeading);

        vertices.forEach(function(columnVertex) {

            const cell = document.createElement("td");

            let value = 0;

            edges.forEach(function(edge) {

                if (
                    edge.from === rowVertex.label &&
                    edge.to === columnVertex.label
                ) {

                    value = getEdgeWeight(edge);

                }

                if (
                    !isDirected() &&
                    edge.from === columnVertex.label &&
                    edge.to === rowVertex.label
                ) {

                    value = getEdgeWeight(edge);

                }

            });

            cell.textContent = value;

            row.appendChild(cell);

        });

        adjacencyMatrix.appendChild(row);

    });

}


/* =========================================
   24. UPDATE REPRESENTATIONS
========================================= */

function updateRepresentations() {

    updateAdjacencyList();

    updateAdjacencyMatrix();

}


/* =========================================
   25. LOAD SAMPLE GRAPH
========================================= */

function loadSampleGraph() {

    graphType.value = "undirected";

    weightedToggle.value = "weighted";

    vertices = [
        { label: "A", x: 0, y: 0 },
        { label: "B", x: 0, y: 0 },
        { label: "C", x: 0, y: 0 },
        { label: "D", x: 0, y: 0 },
        { label: "E", x: 0, y: 0 },
        { label: "F", x: 0, y: 0 }
    ];

    edges = [
        { from: "A", to: "B", weight: 4 },
        { from: "A", to: "C", weight: 2 },
        { from: "B", to: "D", weight: 5 },
        { from: "C", to: "D", weight: 8 },
        { from: "C", to: "E", weight: 10 },
        { from: "D", to: "E", weight: 2 },
        { from: "D", to: "F", weight: 6 },
        { from: "E", to: "F", weight: 3 }
    ];

    startInput.value = "A";

    destinationInput.value = "F";

    updateWeightInput();

    renderGraph();

    showResult(
        "SAMPLE GRAPH LOADED",
        "A — B — D — E — F",
        "Sample network contains 6 vertices and 8 weighted edges."
    );

}


/* =========================================
   26. RESET GRAPH
========================================= */

function resetGraph() {

    vertices = [];

    edges = [];

    vertexInput.value = "";
    edgeFromInput.value = "";
    edgeToInput.value = "";
    edgeWeightInput.value = "";
    startInput.value = "";
    destinationInput.value = "";

    renderGraph();

    showResult(
        "GRAPH CLEARED",
        "Your workspace is empty.",
        "Add a vertex to start building a new graph.",
        "READY"
    );

}


/* =========================================
   27. UPDATE WEIGHT INPUT
========================================= */

function updateWeightInput() {

    const weightGroup = document.getElementById("weight-input-group");

    weightGroup.hidden = !isWeighted();

}


/* =========================================
   28. EVENT LISTENERS
========================================= */

addVertexBtn.addEventListener("click", addVertex);

removeVertexBtn.addEventListener("click", removeVertex);

addEdgeBtn.addEventListener("click", addEdge);

removeEdgeBtn.addEventListener("click", removeEdge);

bfsBtn.addEventListener("click", runBFS);

dfsBtn.addEventListener("click", runDFS);

dijkstraBtn.addEventListener("click", runDijkstra);

sampleBtn.addEventListener("click", loadSampleGraph);

resetBtn.addEventListener("click", resetGraph);


graphType.addEventListener("change", function() {

    renderGraph();

    showResult(
        "GRAPH TYPE CHANGED",
        isDirected() ? "Directed graph" : "Undirected graph",
        "New connections will follow the selected direction setting."
    );

});


weightedToggle.addEventListener("change", function() {

    updateWeightInput();

    renderGraph();

    showResult(
        "EDGE SETTINGS UPDATED",
        isWeighted() ? "Weighted graph" : "Unweighted graph",
        "Existing edge weights are preserved. Unweighted algorithms treat every edge as having cost 1."
    );

});


/* =========================================
   29. ENTER KEY SUPPORT
========================================= */

vertexInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addVertex();

    }

});

edgeWeightInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addEdge();

    }

});


/* =========================================
   30. CHALLENGE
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
                "Correct! BFS uses a queue to process vertices in the order they are discovered.";

        } else {

            option.classList.add("wrong-answer");

            challengeFeedback.textContent =
                "Not quite. BFS uses a queue because it explores vertices level by level.";

        }

    });

});


/* =========================================
   31. CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   32. INITIALIZE
========================================= */

updateWeightInput();

renderGraph();

showResult(
    "WAITING",
    "Algorithm results will appear here.",
    "Add vertices and connections, or load the sample graph."
);

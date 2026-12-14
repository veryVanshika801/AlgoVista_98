
/* =========================================
   ALGOVISTA — MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

    // Close menu after clicking a navigation link

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

        });

    });

}


/* =========================================
   2. SMOOTH SCROLLING
========================================= */

const allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   3. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".section-top, .module-card, .game-card, .learning-card, .progress-panel, .about-left, .about-right"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {

        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition =
            "opacity 0.6s ease, transform 0.6s ease";

        revealObserver.observe(element);

    });

}


/* =========================================
   4. HERO SORTING ANIMATION
========================================= */

const sortingBars = document.querySelectorAll(".bar");

const startSortButton = document.getElementById("start-sort");
const resetSortButton = document.getElementById("reset-sort");

const sortStatus = document.getElementById("sort-status");
const sortStep = document.getElementById("sort-step");

let originalBarHeights = [];

let sortingInterval = null;
let sortingPosition = 0;


// Save original bar heights

sortingBars.forEach(function (bar) {

    originalBarHeights.push(bar.style.height);

});


// Update sorting status

function updateSortStatus(message) {

    if (sortStatus) {
        sortStatus.textContent = message;
    }

}


// Update sorting step

function updateSortStep(message) {

    if (sortStep) {
        sortStep.textContent = message;
    }

}


// Reset sorting bars

function resetSortingPreview() {

    clearInterval(sortingInterval);

    sortingPosition = 0;

    sortingBars.forEach(function (bar, index) {

        bar.style.height = originalBarHeights[index];
        bar.style.background = "";

        bar.classList.remove("comparing");
        bar.classList.remove("sorted");

    });

    updateSortStatus("Ready to sort");
    updateSortStep("Press start to begin");

}


// Start sorting animation

function startSortingPreview() {

    if (sortingBars.length === 0) {
        return;
    }

    clearInterval(sortingInterval);

    sortingPosition = 0;

    const barHeights = [];

    sortingBars.forEach(function (bar) {

        barHeights.push(
            parseFloat(bar.style.height) ||
            Math.floor(Math.random() * 80) + 20
        );

    });

    // Simple bubble sort demonstration

    sortingInterval = setInterval(function () {

        if (sortingPosition >= barHeights.length - 1) {

            clearInterval(sortingInterval);

            sortingBars.forEach(function (bar) {

                bar.classList.remove("comparing");
                bar.classList.add("sorted");

            });

            updateSortStatus("Sorting complete");
            updateSortStep("All bars are sorted!");

            return;

        }

        let swapped = false;

        for (let i = 0; i < barHeights.length - 1 - sortingPosition; i++) {

            if (barHeights[i] > barHeights[i + 1]) {

                let temp = barHeights[i];

                barHeights[i] = barHeights[i + 1];
                barHeights[i + 1] = temp;

                swapped = true;

            }

        }

        // Update bar heights

        sortingBars.forEach(function (bar, index) {

            bar.style.height = barHeights[index] + "%";

            bar.classList.remove("comparing");
            bar.classList.remove("sorted");

        });

        sortingBars[
            barHeights.length - 1 - sortingPosition
        ].classList.add("sorted");

        sortingPosition++;

        updateSortStatus("Sorting in progress");

        updateSortStep(
            "Pass " + sortingPosition + " completed"
        );

        if (!swapped) {

            clearInterval(sortingInterval);

            sortingBars.forEach(function (bar) {

                bar.classList.remove("comparing");
                bar.classList.add("sorted");

            });

            updateSortStatus("Sorting complete");
            updateSortStep("Array is already sorted!");

        }

    }, 500);

}


// Button events

if (startSortButton) {

    startSortButton.addEventListener("click", function () {

        startSortingPreview();

    });

}

if (resetSortButton) {

    resetSortButton.addEventListener("click", function () {

        resetSortingPreview();

    });

}


/* =========================================
   5. MODULE CARD HOVER EFFECT
========================================= */

const moduleCards = document.querySelectorAll(".module-card");

moduleCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.zIndex = "2";

    });

    card.addEventListener("mouseleave", function () {

        card.style.zIndex = "1";

    });

});


/* =========================================
   6. BACK TO TOP
========================================= */

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   7. FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   8. CONSOLE MESSAGE
========================================= */

console.log("AlgoVista is ready!");

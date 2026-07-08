// =========================================
// darkmode.js
// Weather Dashboard Theme Manager
// =========================================

const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector("i");

// =========================================
// Apply Theme
// =========================================

function applyTheme(theme) {

    document.body.classList.remove("dark-mode", "light-mode");

    document.body.classList.add(theme);

    localStorage.setItem("weatherTheme", theme);

    if (theme === "dark-mode") {

        themeIcon.className = "fa-solid fa-sun";

        themeBtn.title = "Switch to Light Mode";

    } else {

        themeIcon.className = "fa-solid fa-moon";

        themeBtn.title = "Switch to Dark Mode";

    }

}

// =========================================
// Toggle Theme
// =========================================

function toggleTheme() {

    if (document.body.classList.contains("dark-mode")) {

        applyTheme("light-mode");

    } else {

        applyTheme("dark-mode");

    }

}

// =========================================
// Button Click
// =========================================

themeBtn.addEventListener("click", toggleTheme);

// =========================================
// Load Saved Theme
// =========================================

function loadTheme() {

    const savedTheme =
        localStorage.getItem("weatherTheme") || "dark-mode";

    applyTheme(savedTheme);

}

loadTheme();

// =========================================
// Keyboard Shortcut
// Ctrl + D
// =========================================

document.addEventListener("keydown", function (event) {

    if (event.ctrlKey && event.key.toLowerCase() === "d") {

        event.preventDefault();

        toggleTheme();

    }

});

// =========================================
// Optional System Theme Detection
// (Only used if no saved preference exists)
// =========================================

if (!localStorage.getItem("weatherTheme")) {

    const prefersDark =
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    applyTheme(prefersDark ? "dark-mode" : "light-mode");

}

// =========================================
// Listen for System Theme Changes
// =========================================

window.matchMedia("(prefers-color-scheme: dark)")
.addEventListener("change", (event) => {

    if (!localStorage.getItem("weatherTheme")) {

        applyTheme(event.matches ? "dark-mode" : "light-mode");

    }

});
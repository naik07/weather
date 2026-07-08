// =========================================
// search.js
// Search & Search History
// =========================================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const historyList = document.getElementById("historyList");

// =========================================
// Search Weather
// =========================================

async function searchWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const weather = await getCurrentWeather(city);

    if (!weather) return;

    displayWeather(weather);

    saveSearch(city);

    cityInput.value = "";
}

// =========================================
// Search Button
// =========================================

searchBtn.addEventListener("click", searchWeather);

// =========================================
// Enter Key
// =========================================

cityInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        searchWeather();

    }

});

// =========================================
// Save Search
// =========================================

function saveSearch(city) {

    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    history = history.filter(item => item.toLowerCase() !== city.toLowerCase());

    history.unshift(city);

    history = history.slice(0, 10);

    localStorage.setItem("weatherHistory", JSON.stringify(history));

    loadHistory();

}

// =========================================
// Load History
// =========================================

function loadHistory() {

    historyList.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    history.forEach(city => {

        const li = document.createElement("li");

        li.textContent = city;

        li.style.cursor = "pointer";

        li.addEventListener("click", async () => {

            const weather = await getCurrentWeather(city);

            if (weather) {

                displayWeather(weather);

            }

        });

        historyList.appendChild(li);

    });

}

// =========================================
// Current Location Weather
// =========================================

async function loadCurrentLocation() {

    try {

        const location = await getUserLocation();

        const weather = await getWeatherByLocation(
            location.lat,
            location.lon
        );

        if (weather) {

            displayWeather(weather);

        }

    } catch (error) {

        console.log(error);

    }

}

// =========================================
// Clear History
// =========================================

function clearHistory() {

    localStorage.removeItem("weatherHistory");

    loadHistory();

}

// =========================================
// Initialize
// =========================================

window.addEventListener("load", () => {

    loadHistory();

    loadCurrentLocation();

});
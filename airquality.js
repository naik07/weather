// =========================================
// airquality.js
// Air Quality Index (AQI)
// =========================================

// AQI Elements
const aqiElement = document.getElementById("aqi");
const pm25Element = document.getElementById("pm25");
const pm10Element = document.getElementById("pm10");
const coElement = document.getElementById("co");
const no2Element = document.getElementById("no2");

// =========================================
// Load Air Quality
// =========================================

async function loadAirQuality(lat, lon) {

    const data = await getAirQuality(lat, lon);

    if (!data) return;

    displayAirQuality(data);

}

// =========================================
// Display AQI
// =========================================

function displayAirQuality(data) {

    const air = data.list[0];

    const aqi = air.main.aqi;

    const components = air.components;

    aqiElement.innerHTML = getAQIText(aqi);

    pm25Element.innerHTML = components.pm2_5.toFixed(1) + " µg/m³";

    pm10Element.innerHTML = components.pm10.toFixed(1) + " µg/m³";

    coElement.innerHTML = components.co.toFixed(1) + " μg/m³";

    no2Element.innerHTML = components.no2.toFixed(1) + " μg/m³";

    setAQIColor(aqi);

}

// =========================================
// AQI Text
// =========================================

function getAQIText(aqi) {

    switch (aqi) {

        case 1:
            return "1 - Good";

        case 2:
            return "2 - Fair";

        case 3:
            return "3 - Moderate";

        case 4:
            return "4 - Poor";

        case 5:
            return "5 - Very Poor";

        default:
            return "--";

    }

}

// =========================================
// AQI Color
// =========================================

function setAQIColor(aqi) {

    switch (aqi) {

        case 1:
            aqiElement.style.color = "#2ECC71";
            break;

        case 2:
            aqiElement.style.color = "#27AE60";
            break;

        case 3:
            aqiElement.style.color = "#F1C40F";
            break;

        case 4:
            aqiElement.style.color = "#E67E22";
            break;

        case 5:
            aqiElement.style.color = "#E74C3C";
            break;

        default:
            aqiElement.style.color = "#FFFFFF";

    }

}

// =========================================
// Refresh AQI
// =========================================

async function updateAirQuality(weatherData) {

    if (!weatherData || !weatherData.coord) return;

    const lat = weatherData.coord.lat;
    const lon = weatherData.coord.lon;

    await loadAirQuality(lat, lon);

}
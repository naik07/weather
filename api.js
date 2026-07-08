// =========================================
// api.js
// OpenWeatherMap API Functions
// =========================================

const API_KEY = "YOUR_API_KEY";

const BASE_URL = "https://api.openweathermap.org/data/2.5";

// =========================================
// Current Weather
// =========================================

async function getCurrentWeather(city) {

    try {

        const response = await fetch(
            `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        return await response.json();

    } catch (error) {

        console.error(error);

        alert(error.message);

        return null;
    }

}

// =========================================
// 5-Day / 3-Hour Forecast
// =========================================

async function getForecast(city) {

    try {

        const response = await fetch(
            `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("Forecast unavailable");
        }

        return await response.json();

    } catch (error) {

        console.error(error);

        return null;
    }

}

// =========================================
// Air Quality
// =========================================

async function getAirQuality(lat, lon) {

    try {

        const response = await fetch(
            `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error("AQI unavailable");
        }

        return await response.json();

    } catch (error) {

        console.error(error);

        return null;
    }

}

// =========================================
// UV Index (One Call API)
// =========================================

async function getUVIndex(lat, lon) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,daily,alerts&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("UV data unavailable");
        }

        const data = await response.json();

        return data.current.uvi;

    } catch (error) {

        console.error(error);

        return "--";
    }

}

// =========================================
// Weather By Coordinates
// =========================================

async function getWeatherByLocation(lat, lon) {

    try {

        const response = await fetch(
            `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch location weather");
        }

        return await response.json();

    } catch (error) {

        console.error(error);

        return null;
    }

}

// =========================================
// Browser Location
// =========================================

function getUserLocation() {

    return new Promise((resolve, reject) => {

        if (!navigator.geolocation) {

            reject("Geolocation not supported.");

            return;
        }

        navigator.geolocation.getCurrentPosition(

            position => {

                resolve({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                });

            },

            error => {

                reject(error.message);

            }

        );

    });

}
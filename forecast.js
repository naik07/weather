// =========================================
// forecast.js
// Hourly & Weekly Forecast
// =========================================

const hourlyContainer = document.getElementById("hourlyForecast");
const weeklyContainer = document.getElementById("weeklyForecast");

// =========================================
// Load Forecast
// =========================================

async function loadForecast(city){

    const data = await getForecast(city);

    if(!data) return;

    displayHourlyForecast(data.list);

    displayWeeklyForecast(data.list);

}

// =========================================
// Hourly Forecast
// =========================================

function displayHourlyForecast(list){

    hourlyContainer.innerHTML = "";

    const hourlyData = list.slice(0,8);

    hourlyData.forEach(item =>{

        const time = new Date(item.dt * 1000);

        const hour = time.toLocaleTimeString([],{
            hour:"2-digit",
            minute:"2-digit"
        });

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <h4>${hour}</h4>

            <img
                src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png"
                alt="Weather Icon"
            >

            <h3>${Math.round(item.main.temp)}°C</h3>

            <p>${item.weather[0].main}</p>

        `;

        hourlyContainer.appendChild(card);

    });

}

// =========================================
// Weekly Forecast
// =========================================

function displayWeeklyForecast(list){

    weeklyContainer.innerHTML = "";

    const dailyForecast = [];

    list.forEach(item=>{

        if(item.dt_txt.includes("12:00:00")){

            dailyForecast.push(item);

        }

    });

    dailyForecast.slice(0,7).forEach(item=>{

        const date = new Date(item.dt * 1000);

        const day = date.toLocaleDateString("en-US",{
            weekday:"short"
        });

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <h4>${day}</h4>

            <img
                src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png"
                alt="Weather Icon"
            >

            <h3>${Math.round(item.main.temp)}°C</h3>

            <p>${item.weather[0].description}</p>

        `;

        weeklyContainer.appendChild(card);

    });

}

// =========================================
// Refresh Forecast
// =========================================

async function updateForecast(city){

    await loadForecast(city);

}
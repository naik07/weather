// =============================
// Weather Dashboard
// =============================

const apiKey = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const uv = document.getElementById("uv");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const hourlyForecast = document.getElementById("hourlyForecast");
const weeklyForecast = document.getElementById("weeklyForecast");

const historyList = document.getElementById("historyList");

const loader = document.getElementById("loader");

// =============================
// Date & Time
// =============================

function updateDateTime() {

    const now = new Date();

    document.getElementById("date").innerHTML =
        now.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });

    document.getElementById("time").innerHTML =
        now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
}

setInterval(updateDateTime,1000);
updateDateTime();

// =============================
// Loader
// =============================

function showLoader(){
    loader.classList.remove("hidden");
}

function hideLoader(){
    loader.classList.add("hidden");
}

// =============================
// Search Weather
// =============================

async function getWeather(city){

    showLoader();

    try{

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City Not Found");
        }

        const data = await response.json();

        displayWeather(data);

        addHistory(city);

    }

    catch(error){

        alert(error.message);

    }

    hideLoader();

}

// =============================
// Display Weather
// =============================

function displayWeather(data){

    cityName.innerHTML = data.name;

    country.innerHTML = data.sys.country;

    temperature.innerHTML =
        Math.round(data.main.temp) + "°C";

    weatherCondition.innerHTML =
        data.weather[0].description;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    feelsLike.innerHTML =
        Math.round(data.main.feels_like) + "°C";

    humidity.innerHTML =
        data.main.humidity + "%";

    wind.innerHTML =
        data.wind.speed + " km/h";

    pressure.innerHTML =
        data.main.pressure + " hPa";

    visibility.innerHTML =
        (data.visibility/1000).toFixed(1) + " km";

    uv.innerHTML = "--";

    sunrise.innerHTML =
        new Date(data.sys.sunrise*1000)
        .toLocaleTimeString([],{
            hour:"2-digit",
            minute:"2-digit"
        });

    sunset.innerHTML =
        new Date(data.sys.sunset*1000)
        .toLocaleTimeString([],{
            hour:"2-digit",
            minute:"2-digit"
        });

    createHourlyForecast();

    createWeeklyForecast();

}

// =============================
// Hourly Forecast
// =============================

function createHourlyForecast(){

    hourlyForecast.innerHTML="";

    for(let i=0;i<8;i++){

        hourlyForecast.innerHTML += `

        <div class="card">

            <h4>${i+10}:00</h4>

            <img src="https://openweathermap.org/img/wn/01d.png">

            <p>${28+i%3}°C</p>

        </div>

        `;

    }

}

// =============================
// Weekly Forecast
// =============================

function createWeeklyForecast(){

    weeklyForecast.innerHTML="";

    const days=[
    "Sun","Mon","Tue","Wed","Thu","Fri","Sat"
    ];

    for(let i=0;i<7;i++){

        weeklyForecast.innerHTML +=`

        <div class="card">

            <h4>${days[(new Date().getDay()+i)%7]}</h4>

            <img src="https://openweathermap.org/img/wn/02d.png">

            <p>${26+i}°C</p>

        </div>

        `;

    }

}

// =============================
// Search History
// =============================

function addHistory(city){

    let li=document.createElement("li");

    li.innerHTML=city;

    li.onclick=()=>{

        cityInput.value=city;

        getWeather(city);

    };

    historyList.prepend(li);

}

// =============================
// Search Button
// =============================

searchBtn.addEventListener("click",()=>{

    if(cityInput.value.trim()!=""){

        getWeather(cityInput.value);

    }

});

// =============================
// Enter Key
// =============================

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        getWeather(cityInput.value);

    }

});

// =============================
// Default City
// =============================

getWeather("Bengaluru");